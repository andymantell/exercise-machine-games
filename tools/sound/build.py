# Cuts the game's sounds out of freely licensed recordings: public/sound/*.mp3 and the list of them, src/sound/made.gen.js. Sources and licences: docs/assets.md. How they are used: docs/sound.md.
#   python3 tools/sound/build.py CACHE      CACHE: a folder for the recordings as fetched. Needs numpy, scipy, ffmpeg and curl.
# Freesound's originals need an account, so what is fetched is its own full-length mp3 of each.
# The places to cut were found from pictures of the recordings (spectrograms) and their loudness, and not by ear.
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from scipy.signal import butter, fftconvolve, sosfiltfilt

SR = 32000
cache, out = Path(sys.argv[1]), Path(__file__).resolve().parents[2]

# One sound after another in a file, any of which will do when it is wanted. cuts: recording, from and to in seconds. low and high: what is let through, Hz. fade: seconds at either end.
SHOTS = {
    'lap': dict(cuts=[(352356, 12.9, 15.7), (352356, 29.5, 31.5), (352356, 49.8, 52.3), (352356, 63.2, 66.6), (352356, 80.1, 83.3), (459813, 14.7, 18.0), (459813, 22.3, 25.2)], low=60, fade=(0.25, 0.8)),
    'sand': dict(cuts=[(459813, 30.0, 33.7), (459813, 37.6, 41.4), (459813, 43.5, 47.6), (459813, 48.4, 52.4), (459813, 54.5, 59.2)], low=40, fade=(0.3, 1.2)),
    'shingle': dict(cuts=[(501132, 3.5, 7.0), (501132, 14.0, 17.0), (501132, 20.2, 24.2), (501132, 47.6, 50.1), (501132, 52.3, 56.6), (501132, 63.4, 67.2)], low=60, fade=(0.3, 1.0)),
    'rock': dict(cuts=[(574542, 2.4, 7.6), (574542, 46.0, 50.6), (574542, 71.4, 75.9), (574542, 82.6, 87.2), (574542, 88.1, 92.9), (574542, 122.6, 127.0), (131276, 53.4, 58.2), (131276, 64.0, 69.0)], low=30, fade=(0.25, 1.5)),
    'slap': dict(cuts=[(838025, 0.6, 4.4), (838025, 10.5, 13.3), (838025, 17.6, 20.8), (838025, 26.0, 29.8), (838025, 50.0, 53.5), (838025, 58.8, 62.5), (838025, 65.0, 68.3), (838025, 76.1, 79.0)], low=70, fade=(0.15, 0.8)),
    'halyard': dict(cuts=[(538010, t - 0.03, t + 0.6) for t in (25.14, 28.0, 43.38, 43.88, 44.39, 51.87, 69.07, 120.13, 214.91, 226.12)], low=700, fade=(0.01, 0.35)),
    'herring': dict(cuts=[(538016, 8.25, 12.75), (538016, 14.4, 19.1), (538016, 13.6, 14.35), (538015, 0.2, 1.75), (538015, 2.55, 4.0), (538015, 19.0, 20.6)], low=500, fade=(0.03, 0.15)),
    'lesser': dict(cuts=[(773617, 5.7, 12.0), (773617, 3.8, 5.6)], low=500, high=6000, fade=(0.1, 0.6)),
    'blackback': dict(cuts=[('xc671334', 23.9, 28.6), ('xc671334', 42.6, 45.2), ('xc671334', 51.0, 52.2), ('xc903032', 0.72, 1.16)], low=350, high=7000, fade=(0.06, 0.3)),
    'oystercatcher': dict(cuts=[(437035, 5.5, 8.4), (437035, 10.5, 15.1), (437035, 15.7, 17.8), (797983, 2.0, 5.6), (797983, 7.5, 11.5)], low=1500, fade=(0.05, 0.2)),
    'turnstone': dict(cuts=[('xc943483', 0.3, 1.9), ('xc943483', 15.0, 17.2), ('xc943483', 18.5, 21.5)], low=3200, high=9000, fade=(0.1, 0.3)),
    'cow': dict(cuts=[(163727, 0.15, 2.4), (513565, 3.1, 4.95), (513565, 7.1, 9.5)], low=90, high=3200, fade=(0.1, 0.15)),
    'horse': dict(cuts=[(347036, 1.3, 3.9), (149024, 3.4, 5.6)], low=250, fade=(0.03, 0.3)),
    'seal': dict(cuts=[(638047, 17.9, 20.2), (638047, 21.3, 23.6), (638047, 24.5, 27.4), (638047, 46.4, 49.6)], low=120, high=1800, fade=(0.15, 0.3)),
}
# A stretch that goes round and round, its end laid over its beginning. even: seconds over which its loudness is evened out. join: seconds of overlap.
LOOPS = {
    'surf': dict(cut=(868874, 150, 172), channels=2, low=60, even=6, join=2.5),
    'roar': dict(cut=(870558, 60, 74), channels=2, low=35, even=2, join=2),
    'ripple': dict(cut=(838667, 4, 25), channels=2, low=120, even=3, join=2),
    'grass': dict(cut=(768410, 22, 36), channels=2, low=150, even=1.5, join=2),
    'rigging': dict(cut=(463373, 36, 50), channels=2, low=250, even=2, join=2),
    'colony': dict(cut=(377107, 58, 92), channels=2, low=500, even=None, join=3),
    'launch': dict(cut=(90337, 20, 27), channels=1, low=35, even=1, join=0.6),
    'fishing': dict(cut=(451401, 62, 69), channels=1, low=35, even=1, join=0.6),
    'outboard': dict(cut=(102827, 50, 56), channels=1, low=50, even=0.6, join=0.6),
    'ship': dict(cut=(258369, 2, 11), channels=1, low=30, even=1, join=1),
    'islander': dict(cut=(515293, 10.5, 15.5), channels=1, low=50, even=0.5, join=0.6),
    'twinotter': dict(cut=(610271, 41, 48), channels=1, low=50, even=0.6, join=0.8),
    'helicopter': dict(cut=(479511, 3, 11), channels=1, low=50, even=1.5, join=0.8),
}
run = lambda *a: subprocess.run(a, check=True, capture_output=True).stdout


def fetch(i):
    p = cache / f'{i}.mp3'
    if p.exists(): return
    if str(i).startswith('xc'): p.write_bytes(run('curl', '-sSLf', f'https://xeno-canto.org/{i[2:]}/download')); return
    page = run('curl', '-sSLf', f'https://freesound.org/s/{i}/').decode('utf8', 'ignore')
    p.write_bytes(run('curl', '-sSLf', re.search(rf'data-mp3="(https://cdn[^"]*/{i}_[^"]*)-lq\.mp3"', page)[1] + '-hq.mp3'))


def read(i, a, b, channels, o):
    p = 0.5 if a > 0.5 else 0  # a little more either side, for the filters to settle in
    d = np.frombuffer(run('ffmpeg', '-v', 'error', '-i', str(cache / f'{i}.mp3'), '-ss', str(a - p), '-t', str(b - a + 2 * p), '-ac', str(channels), '-ar', str(SR), '-f', 'f32le', '-'), np.float32).reshape(-1, channels).astype(float)
    d = sosfiltfilt(butter(2, o['low'], 'high', fs=SR, output='sos'), d, axis=0)
    if 'high' in o: d = sosfiltfilt(butter(3, o['high'], 'low', fs=SR, output='sos'), d, axis=0)
    return d[int(p * SR):int((b - a + p) * SR)]


def loud(d, seconds):  # running loudness
    n = max(1, int(seconds * SR)); w = np.hanning(n + 2)[1:-1]; w /= w.sum(); e = (d ** 2).mean(1)
    return np.sqrt(np.maximum(0, fftconvolve(np.pad(e, n, 'reflect'), w, 'same')[n:-n])) + 1e-9 if len(e) > n else np.full(len(e), np.sqrt(e.mean()) + 1e-9)


def write(name, d, rate):
    p = out / 'public/sound' / f'{name}.mp3'; p.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(d.shape[1]), '-i', '-', '-map_metadata', '-1', '-b:a', rate, str(p)], input=d.astype(np.float32).tobytes(), check=True)
    back = np.frombuffer(run('ffmpeg', '-v', 'error', '-i', str(p), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'), np.float32); assert abs(len(back) - len(d)) < SR * 0.2, name
    return p.stat().st_size


def shots(name, o):
    gap = np.zeros((int(0.15 * SR), 1)); parts, cues, at = [gap], [], 0.15
    for i, a, b in o['cuts']:
        d = read(i, a, b, 1, o); n, (up, down) = len(d), (int(f * SR) for f in o['fade'])
        d[:up, 0] *= np.sin(np.linspace(0, np.pi / 2, up)) ** 2; d[-down:, 0] *= np.cos(np.linspace(0, np.pi / 2, down)) ** 2
        e = loud(d, 0.15); d *= 0.16 / e.max(); top = np.abs(d).max(); d = np.tanh(d / 0.5) * 0.5 if top > 0.5 else d  # the loudest 0.15 s of each alike
        cues.append([round(at, 3), round(n / SR, 3), round(float(np.argmax(e)) / SR, 2)]); parts += [d, gap]; at += n / SR + 0.15
    return cues, write(name, np.concatenate(parts), '80k')


def loops(name, o):
    i, a, b = o['cut']; d = read(i, a, b, o['channels'], o); j = int(o['join'] * SR)
    if o['even']: d /= loud(d, o['even'])[:, None]
    # An engine's beat has to carry on over the join: start where the beginning is most like the end.
    if o['channels'] == 1:
        tail = d[-j:, 0]; c = [float((tail * d[k:k + j, 0]).sum()) for k in range(0, SR // 2, 8)]; d = d[int(np.argmax(c)) * 8:]
    t = np.linspace(0, np.pi / 2, j)[:, None]; body = d[:-j].copy(); body[:j] = d[:j] * np.sin(t) + d[-j:] * np.cos(t)
    body *= 0.1 / np.sqrt((body ** 2).mean()); body = np.tanh(body / 0.6) * 0.6; n = len(body); w = int(0.1 * SR)
    return [0.1, round(n / SR, 4)], write(name, np.concatenate([body[-w:], body, body[:w]]), '112k' if o['channels'] == 2 else '80k')  # a little over at each end, as an mp3 begins and ends with a few hundredths of silence


cache.mkdir(parents=True, exist_ok=True)
with ThreadPoolExecutor(6) as ex:
    list(ex.map(fetch, {c[0] for o in SHOTS.values() for c in o['cuts']} | {o['cut'][0] for o in LOOPS.values()}))
    did = {n: ex.submit(shots, n, o) for n, o in SHOTS.items()} | {n: ex.submit(loops, n, o) for n, o in LOOPS.items()}
made = {n: f.result() for n, f in did.items()}
for n, (c, size) in made.items(): print(f'{n:14} {size / 1024:5.0f} KB  {c}')
print(f'{sum(s for _, s in made.values()) / 1024:.0f} KB')
(out / 'src/sound/made.gen.js').write_text('// Made by tools/sound/build.py. SHOTS: where each sound in a file begins, how long it is and how far in it is loudest, s. LOOPS: where the loop begins and how long it is, s.\n'
    + 'export const SHOTS = {\n' + ''.join(f'  {n}: {json.dumps(made[n][0])},\n' for n in SHOTS) + '};\nexport const LOOPS = {\n' + ''.join(f'  {n}: {json.dumps(made[n][0])},\n' for n in LOOPS) + '};\n')
