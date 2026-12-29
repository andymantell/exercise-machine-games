#!/usr/bin/env python3
"""Between the photo map's store and worker.py, for the jobs on single photographs.

  photos.py submit lineup|link --photos DUMP [--links DUMP] NO ...    a job a photo
  photos.py collect lineup|link OUT --photos DUMP [--links DUMP]      files for db_write_files from what is finished

DUMP is the file that db_query (as_file) leaves of the `photos` or `links` collection: ask for it afresh before each. Pictures are looked for by
number in store/pictures (P<no>.jpg), then among what read_asset has left on this machine and in the project's folders, by size in bytes."""
import argparse, json, os, pathlib, shutil, subprocess, sys, tempfile, time

HERE = pathlib.Path(__file__).resolve().parent
STORE = pathlib.Path(os.environ.get('API_WORKER_STORE', '/mnt/project-files/api-worker/'))
LOOK = ['/tmp/claude-tool-results', '/mnt/project-files/scenery-work/flickr/', '/mnt/project-files/scenery-work/poses/andy-batch-1229/photos/']


def dump(path):
    out = {}
    for l in open(path):
        d = json.loads(l)
        if 'data' in d:
            out[d['id']] = {k: d[k] for k in ('id', 'data', 'version', 'updatedAt') if k in d}
    return out


def pictures(want):
    """want: {no: document}. Finds each picture's file."""
    from PIL import Image
    keep = STORE / 'pictures'
    keep.mkdir(parents=True, exist_ok=True)
    have, sizes = {}, {}
    for n in want:
        if (keep / f'P{n}.jpg').exists():
            have[n] = keep / f'P{n}.jpg'
        else:
            sizes.setdefault(want[n]['data'].get('bytes'), []).append(n)
    named = {want[n]['data']['name']: [n] for n in want if str(want[n]['data'].get('name')).startswith('caamp-')}
    for top in LOOK if sizes else []:
        for d, _, fs in os.walk(top):
            for f in fs:
                p = os.path.join(d, f)
                stem = os.path.splitext(f)[0]
                hit = [int(stem)] if 'andy-batch' in top and stem.isdigit() else named.get(f) or sizes.get(os.path.getsize(p), [])
                for n in hit:
                    if n in want and n not in have:
                        try:
                            im = Image.open(p)
                            a, b = im.size, (want[n]['data']['w'], want[n]['data']['h'])
                            if abs(a[0] / a[1] - b[0] / b[1]) > .01 or ('andy-batch' not in top and f not in named and a != b):
                                continue
                            im.convert('RGB').save(keep / f'P{n}.jpg', quality=95)
                            have[n] = keep / f'P{n}.jpg'
                        except Exception:
                            continue
    return have


def submit(a):
    docs = {d['data']['no']: d for d in dump(a.photos).values() if d['data'].get('no') in a.no}
    links = dump(a.links).values() if a.links else []
    pics = pictures(docs)
    with tempfile.TemporaryDirectory() as t:
        for n in a.no:
            d = docs.get(n)
            if not d:
                print(f'P{n}: not in the dump')
                continue
            if n not in pics:
                print(f"P{n}: no picture here. read_asset {d['data']['asset']} (max_bytes 4194304), then submit again")
                continue
            if not d['data'].get('view'):
                print(f'P{n}: has no view, not even a rough one, so it is left out')
                continue
            f = pathlib.Path(t) / f'P{n}.json'
            f.write_text(json.dumps(d))
            mine = [dict(l['data'], id=l['id']) for l in links if l['data'].get('photo') == d['id']]
            g = pathlib.Path(t) / 'data.json'
            g.write_text(json.dumps({'photo': n, 'note': d['data'].get('note'), 'year': d['data'].get('year') or d['data'].get('taken'), 'shot': d['data'].get('shot'),
                                     'fixes': d['data'].get('fixes'), 'links already made': mine}))
            subprocess.run([sys.executable, str(HERE / 'worker.py'), 'submit', a.kind, f'P{n}', '--file', str(pics[n]), str(f), '--data', str(g), '--brief', a.brief or ''], check=True)


def collect(a):
    docs = dump(a.photos)
    links = dump(a.links) if a.links else {}
    if a.kind == 'link' and not a.links:
        raise SystemExit('--links is needed, so no link that is there already is written over')
    taken = {(l['data']['photo'], l['data']['thing']) for l in links.values()}
    known = {t['i']: t.get('n') or '' for t in json.loads((HERE.parent / 'photomap/page/map.json').read_text())['things']}
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    w = []
    for j in sorted((STORE / 'jobs').glob(f'{a.kind}-P*')):
        if not (j / 'result.json').exists() or (j / 'collected').exists():
            continue
        r = json.loads((j / 'result.json').read_text())
        was = json.loads(next((j / 'in').glob('P*.json')).read_text())
        d, n = docs.get(was['id']), was['data']['no']
        if not d:
            print(f'P{n}: not in the dump')
            continue
        if not r['ok']:
            print(f"P{n}: left alone, not done: {r['summary'][:200]}")
            continue
        if d['data'].get('view') != was['data'].get('view'):
            print(f'P{n}: left alone, its view has changed since the job was made')
            continue
        if a.kind == 'lineup':
            q = r['result']
            if q.get('sure') != 'good':
                print(f"P{n}: left alone, only a rough fit: {r['summary'][:200]}")
                continue
            v = q['view']
            orig = pathlib.Path('/mnt/project-files/scenery-work/poses/andy-originals') / f'P{n}.json'
            if d['data']['view'].get('by') == 'you' and not orig.exists():
                orig.write_text(json.dumps(d))
            f = out / f'P{n}.json'
            f.write_text(json.dumps(dict(view=dict(eye=[round(float(x), 2) for x in v['eye']], angle=round(float(v['angle']), 2), tilt=round(float(v.get('tilt') or 0), 2), by='claude'),
                                         status=f"Lined up by Claude, within about {round(float(q.get('error_px') or 0)) or 1} pixels.")))
            w.append(dict(op='update', path=f"photos/{d['id']}", file_path=str(f), ifVersion=d['version']))
        else:
            for l in r['result']['links']:
                if l.get('sure') != 'certain' or (d['id'], l['thing']) in taken:
                    continue
                if l['thing'] not in known:
                    print(f"P{n}: no such building {l['thing']}")
                    continue
                f = out / f"{d['id']}_{l['thing'].replace(':', '~')}.json"
                f.write_text(json.dumps(dict(photo=d['id'], thing=l['thing'], label=known[l['thing']], x=round(l['x'], 5), y=round(l['y'], 5), note='', by='claude', at=int(time.time() * 1000))))
                w.append(dict(op='set', path=f"links/{d['id']}_{l['thing']}", file_path=str(f)))
        if a.done:
            (j / 'collected').touch()
    for i in range(0, len(w), 50):
        (out / f'writes{i // 50}.json').write_text(json.dumps(w[i:i + 50]))
    print(f'{len(w)} to write, in lists of 50: {out}/writes*.json. Look at each job\'s out/check.jpg first; add --done once they are saved')


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
s = p.add_subparsers(dest='do', required=True)
for c in 'submit', 'collect':
    q = s.add_parser(c)
    q.add_argument('kind', choices=['lineup', 'link'])
    if c == 'collect':
        q.add_argument('out')
        q.add_argument('--done', action='store_true')
    else:
        q.add_argument('no', type=int, nargs='+')
        q.add_argument('--brief')
    q.add_argument('--photos', required=True)
    q.add_argument('--links')
a = p.parse_args()
dict(submit=submit, collect=collect)[a.do](a)
