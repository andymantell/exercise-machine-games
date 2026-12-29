# Packs scanned surfaces (Poly Haven, CC0) into the pictures src/scenery/scans.js loads: python tools/scenery/scans.py CACHE [NAME ...]
# Each comes out as two pictures, bottom row first as the shader counts. NAME-c.webp is the colour over the scan's own mean, half scale, sRGB, so
# that the looks' own colours still rule. NAME-s.webp is grey, three squares by two, because WebP blurs one channel into another: normal x, normal y,
# roughness over height, how open to the sky (AO), and nothing. scans.json holds what the shader must know of each.
import concurrent.futures as cf, io, json, os, sys, urllib.request
import numpy as np
from PIL import Image
from granite import lay

OUT, N = 'public/scenery/scans/', 1024
# Granite walls are laid by granite.py. name: scan, metres it is laid over [across, up], how deep its relief is (m), how much of its own colour it keeps, how much of its broad blotches, rows of the 2k picture to use;
# rough: where the scan has none of its own, what the darkest and the palest parts are given: bare slate shines a little, lichen does not
SCANS = {
    'rubble':   dict(laid=lay(3, 3.2, (0.13, 0.32), (0.16, 0.50), 0.42, 0.012, 0.045, 0.012, 0.018, 0.008, tones=0.24, pale=1.5), size=[3.2, 3.2], broad=0.8),
    'ashlar':   dict(laid=lay(7, 3.2, (0.26, 0.32), (0.45, 0.95), 0, 0.005, 0.006, 0.0015, 0.001, 0.0015, tones=0.12, lichen=0.03, pale=1.0), size=[3.2, 3.2], broad=0.8),
    'coursed':  dict(laid=lay(11, 3, (0.09, 0.19), (0.16, 0.55), 0.1, 0.014, 0.018, 0.005, 0.010, 0.008, tones=0.2, lichen=0.03, pale=1.5), size=[3, 3], broad=0.8),
    'squared':  dict(laid=lay(5, 3.4, (0.17, 0.32), (0.24, 0.68), 0.22, 0.010, 0.020, 0.005, 0.007, 0.005, tones=0.2, lichen=0.06, pale=1.25), size=[3.4, 3.4], broad=0.8),
    'dry':      dict(scan='broken_wall', size=[3, 3], deep=0.06, hue=0.6, broad=0.5),
    'limewash': dict(scan='broken_wall', size=[3, 3], deep=0.03, hue=0.1, broad=0.2, flat=0.75, soft=5),  # the same field stone under coats of lime
    'render':   dict(scan='painted_plaster_wall', size=[2, 2], deep=0.003, hue=0.3, broad=0.1, flat=0.35),
    'slate':    dict(scan='roof_slates_03', size=[4.2, None], deep=0.012, hue=0.8, broad=0.7, rows=[134, 1974], rough=[0.62, 0.95]),  # really 3 m: laid larger, as the slates on most Scilly roofs are. The rows leave out the ridge at its top
    'pantile':  dict(scan='ceramic_roof_01', size=[3.5, 3.5], deep=0.05, hue=0.5, broad=0.6),
    'sheet':    dict(scan='corrugated_iron_02', size=[2.7, 2.7], deep=0.015, hue=0.6, broad=0.6),
    'boards':   dict(scan='green_rough_planks', size=[1.5, 1.5], deep=0.008, hue=0.3, broad=0.6, flat=0.35),
    'concrete': dict(scan='concrete_floor_worn_001', size=[3, 3], deep=0.004, hue=0.5, broad=0.6),
    # the ground (ground.js); up is north
    'sand':     dict(scan='dense_sand', size=[1.8, 1.8], deep=0.004, hue=0.5, broad=0.2, flat=0.35),
    'turf':     dict(scan='grass_ground', size=[2.5, 2.5], deep=0.02, hue=0.35, broad=0.3),
    'tarmac':   dict(scan='asphalt_01', size=[2.08, 2.08], deep=0.003, hue=0.2, broad=0.4),
    'grit':     dict(scan='gravel_ground_01', size=[3, 3], deep=0.01, hue=0.5, broad=0.3),
    'boulder':  dict(scan='rock_boulder_dry', size=[1.9, 1.9], deep=0.05, hue=1, broad=0.8),  # these two for src/scenery/stones.js: granite above the spray,
    'shore':    dict(scan='seaside_rock', size=[1.7, 1.7], deep=0.05, hue=1, broad=0.8),  # and on the shore
}
PARTS = dict(color='Diffuse', rough='Rough', height='Displacement', normal='nor_gl', ao='AO')

def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'texture-fetch'}), timeout=120).read()
def fetch(scan, cache):
    want = {k: os.path.join(cache, f'{scan}_{k}.jpg') for k in PARTS}
    if not all(map(os.path.exists, want.values())):
        f = json.loads(get('https://api.polyhaven.com/files/' + scan))
        for k, p in want.items():
            if not os.path.exists(p): open(p, 'wb').write(get(f[PARTS[k]]['2k']['jpg']['url']))
    return want

linear = lambda s: np.where(s <= 0.04045, s / 12.92, ((s + 0.055) / 1.055) ** 2.4)
coded = lambda l: np.where(l <= 0.0031308, l * 12.92, 1.055 * np.maximum(l, 0) ** (1 / 2.4) - 0.055)
def blur(a, px):  # round the edges, as the tile repeats
    f = lambda n: np.exp(-2 * (np.pi * np.fft.fftfreq(n) * px) ** 2)
    k = f(a.shape[0])[:, None] * f(a.shape[1])[None]
    return np.stack([np.fft.ifft2(np.fft.fft2(a[..., i]) * k).real for i in range(a.shape[2])], -1)
def grid(a): return np.asarray(Image.fromarray(a.astype(np.float32)).resize((N, N), Image.BOX if a.shape == (2 * N, 2 * N) else Image.LANCZOS))
def read(p, rows):
    a = np.asarray(Image.open(p).convert('RGB'), dtype=np.float64) / 255
    if rows: a = a[rows[0]:rows[1]]
    return a
def whole(p, k):  # for granite.py, which counts upwards
    a = read(p, None)[::-1]; return linear(a) if k == 'color' else a[..., 0]

def pack(name, o, cache):
    rows = o.get('rows'); laid = o['laid'](lambda scan, k: whole(fetch(scan, cache)[k], k)) if 'laid' in o else None
    part = {k: v if v.ndim == 3 else v[..., None] for k, v in laid.items() if k != 'deep'} if laid else {k: read(p, rows) for k, p in fetch(o['scan'], cache).items()}
    tall, hue = (laid['deep'], 1) if laid else (o['deep'], o['hue'])
    size = [o['size'][0], o['size'][1] or round(o['size'][0] * (rows[1] - rows[0]) / 2048, 3)]
    c = np.stack([grid(part['color'][..., i]) for i in range(3)], -1); c = c if laid else linear(c); c = np.maximum(c, 0); c /= c.mean((0, 1))
    c /= np.maximum(blur(c, N / 7), 0.05) ** (1 - o['broad'])
    grey = c @ [0.2126, 0.7152, 0.0722]; c = grey[..., None] + (c - grey[..., None]) * hue
    c = 1 + (c - 1) * (1 - o.get('flat', 0)); c /= c.mean((0, 1))
    n = np.stack([grid(part['normal'][..., i]) for i in range(2)], -1); h = grid(part['height'][..., 0]); r = grid(part['rough'][..., 0]); a = grid(part['ao'][..., 0])
    if o.get('rough'): r = o['rough'][0] + (o['rough'][1] - o['rough'][0]) * np.clip((grey - 0.7) / 0.9, 0, 1)
    if o.get('soft'): n, h, a = blur(n, o['soft'] / 2), blur(h[..., None], o['soft'])[..., 0], a ** 0.5
    lo, hi = np.percentile(h, [0.5, 99.5]); h = np.clip((h - lo) / (hi - lo), 0, 1) if hi - lo > 0.02 else np.ones_like(h)  # some scans come without a height
    n -= n.mean((0, 1)) - 0.5
    up = 1 if laid else -1  # the laid ones are the right way up for the shader already
    byte = lambda v: (np.clip(v, 0, 1) * 255 + 0.5).astype(np.uint8)[::up]
    Image.fromarray(byte(coded(np.clip(c * 0.5, 0, 1)))).save(f'{OUT}{name}-c.webp', quality=84, method=6)
    sheet = np.zeros((2 * N, 3 * N), np.uint8)
    for i, v in enumerate([n[..., 0], n[..., 1], r, h, a]): sheet[i // 3 * N:(i // 3 + 1) * N, i % 3 * N:(i % 3 + 1) * N] = byte(v)
    Image.fromarray(sheet).save(f'{OUT}{name}-s.webp', quality=86, method=6)
    return name, dict(size=size, deep=round(tall, 4), rough=round(float(r.mean()), 3), over=round(float((c > 2).mean()), 4))

def job(name, cache): return pack(name, SCANS[name], cache)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); cache, names = sys.argv[1], sys.argv[2:] or list(SCANS); os.makedirs(cache, exist_ok=True)
    for n in names:
        if 'scan' in SCANS[n]: fetch(SCANS[n]['scan'], cache)
    for s in ('rough_concrete', 'gravel_concrete', 'rough_plasterbrick_05', 'lichen_rock'): fetch(s, cache)
    done = json.load(open(OUT + 'scans.json')) if os.path.exists(OUT + 'scans.json') else {}
    with cf.ProcessPoolExecutor(3) as pool:
        for n, facts in pool.map(job, names, [cache] * len(names)):
            print(n, facts, [os.path.getsize(f'{OUT}{n}-{k}.webp') // 1024 for k in 'cs'], 'KB'); done[n] = {k: facts[k] for k in ('size', 'deep')}
    json.dump({n: done[n] for n in SCANS if n in done}, open(OUT + 'scans.json', 'w'), indent=1)
