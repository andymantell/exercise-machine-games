"""prepare.py KIND FOLDER: puts what a job needs in its folder before the worker starts. Photographs come as in/P<no>.jpg (or .png), and what the
photo map holds of each as in/P<no>.json, a document as db_get gives it. The photo tools go in w/, with their paths turned to that folder,
so jobs side by side do not write over each other."""
import json, os, pathlib, re, shutil, sys
from PIL import Image

kind, folder = sys.argv[1], pathlib.Path(sys.argv[2])
here = pathlib.Path(__file__).resolve().parent
repo = here.parents[1]
tools = pathlib.Path('/mnt/project-files/scenery-work/photo-tools')
w = folder / 'w'

live = {}
for f in sorted((folder / 'in').iterdir()):
    m = re.fullmatch(r'P(\d+)\.(jpe?g|png|webp|json)', f.name, re.I)
    if not m:
        continue
    n = int(m[1])
    if m[2].lower() != 'json':
        im = Image.open(f).convert('RGB')
        im.save(w / f'p{n}.jpg', quality=95)
        continue
    d = json.loads(f.read_text())
    live[str(n)] = d
    shutil.copyfile(f, w / f.name)
    v = d['data'].get('view')
    if v and v.get('eye'):
        (w / f'v{n}.json').write_text(json.dumps(dict(no=n, w=d['data']['w'], h=d['data']['h'], view=dict(v, tilt=v.get('tilt') or 0))))
(w / 'live.json').write_text(json.dumps(live))

for n in 'ds', 'dt':
    os.symlink(f'/home/apiworker/survey/{n}.npy', w / f'{n}.npy')
turn = [('/mnt/project-files/scenery-work/poses/andy-originals/', f'{w}/'), ('/mnt/project-files/scenery-work/photo-tools', str(w)), ('/home/user/live.json', f'{w}/live.json'),
        ('/home/user/u/{n}.jpg', f'{w}/p{{n}}.jpg'), ('/home/user/im/{n}.jpg', f'{w}/p{{n}}.jpg'), ('/tmp/n/', f'{w}/'), ("'/tmp/n'", f"'{w}'"),
        ('/home/user/exercise-machine-games', str(repo))]
for f in tools.glob('*.py'):
    s = f.read_text(errors='replace')
    for a, b in turn:
        s = s.replace(a, b)
    (w / f.name).write_text(s)
for f in (here / 'helpers').iterdir():
    if f.is_file():
        shutil.copyfile(f, w / f.name)
