#!/usr/bin/env python3
"""The rocky ground at the laser survey's full 1 m, for close to (public/scilly/close/): cliffs, ledges and carns.

  python3 tools/scilly/build_close.py DTM.tif DSM.tif PUBLIC      after build_terrain.py, and cover.py, quays.py and place.py of tools/scenery

One file for each 256 m square of the land's mesh (src/scilly/mesh.js) that has enough steep or bare rock, named by its
column and row from the map's corner: 258 x 258 cells of 1 m, one spare all round, a cell's height standing at its middle. How they
are packed: pack() here, unpackClose() in src/scilly/close-build.js. Heights above mean sea level."""
import glob, gzip, json, os, subprocess, sys
import numpy as np
import rasterio
from PIL import Image
from rasterio.features import rasterize
from rasterio.windows import Window
from scipy import ndimage
from shapely.geometry import LineString, Point, Polygon

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, f'{HERE}/../scenery')
from cover_grid import CELL, CLASSES, SIZE, X0, Z0, leaves  # noqa: E402

DTM, DSM, OUT = sys.argv[1:4]
MSL = 0.29     # m above the survey's zero
STEP = 0.04    # m, one unit of the stored heights: the survey itself is good to 0.1 or so
PATCH = 256    # m
LEAST = 400    # m2 of rock or steep ground for a square to be worth it
FEW = 30       # m2 of rock showing, which is enough by itself: one good boulder
STEEP = 0.7    # rise over run
EARTH = list(json.loads(open(f'{HERE}/../../src/scenery/made/earthcliffs.gen.js').read().split('default ')[1].rstrip(';\n')).values())   # x, z, foot and top along low cliffs of earth, a metre apart (earth.py)
BANKS = [[(1816, -6162), (1846, -6163)]]   # steep but no rock: the bank across the lane from the Old Stable, St Martin's: turf, ferns and bushes (P730, P851)
SEA = -1.9     # m: at and below this the 1 m survey may be showing waves; the game's 2 m map takes over, fully 0.8 m above it


def read(path):
    a = rasterio.open(path).read(1, window=Window(X0 + 10000, Z0 + 10000, SIZE, SIZE)).astype('f4')
    a[a < -30000] = -30000
    return a / 100 - MSL


def two_metre():
    """The game's 2 m map over the same square, at the middles of the 1 m cells."""
    m = json.load(open(f'{OUT}/scilly/map.json'))
    n = m['size'] // m['fine'] + 1
    y = np.full((n, n), -60, 'f4')
    k = m['tile'] // m['fine']
    for i, j in m['tiles']:
        b = np.frombuffer(gzip.open(f'{OUT}/scilly/fine/{i}_{j}.bin').read(), 'u1').reshape(2, k + 1, k + 1)
        d = (b[0].astype('u2') | b[1].astype('u2') << 8).astype('i2')
        y[j * k:j * k + k + 1, i * k:i * k + k + 1] = np.cumsum(d, 1).astype('i2') * m['step']
    c = (np.arange(SIZE) + 0.5)
    u, v = (c + X0 - m['x0']) / m['fine'], (c + Z0 - m['z0']) / m['fine']
    i, j, s, t = u.astype(int), v.astype(int), (u % 1).astype('f4'), (v % 1).astype('f4')[:, None]
    row = lambda r: y[r][:, i] * (1 - s) + y[r][:, i + 1] * s
    return row(j) * (1 - t) + row(j + 1) * t, m


def landmarks():
    js = "import('./src/scenery/landmarks.js').then((m) => console.log(JSON.stringify(m.LANDMARKS.map((l) => l.at))))"
    return json.loads(subprocess.run(['node', '-e', js], cwd=f'{HERE}/../..', capture_output=True, check=True).stdout)


def pack(q, stony):
    """Each cell against a guess from the three before it (the median of west, north and west + north - north-west),
    folded so that small changes either way are small numbers; low bytes, then high bytes,
    then a bit a cell for where rock shows, gzipped."""
    a, c, d = np.zeros_like(q), np.zeros_like(q), np.zeros_like(q)
    a[:, 1:], c[1:], d[1:, 1:] = q[:, :-1], q[:-1], q[:-1, :-1]
    p = np.maximum(np.minimum(a, c), np.minimum(np.maximum(a, c), a + c - d))
    p[0], p[1:, 0] = a[0], c[1:, 0]
    e = q - p
    z = np.where(e < 0, -2 * e - 1, 2 * e).astype('<u2')
    return gzip.compress((z & 255).astype('u1').tobytes() + (z >> 8).astype('u1').tobytes() + np.packbits(stony).tobytes(), 9, mtime=0)


def near_rock(m, r=6):
    return np.kron(ndimage.distance_transform_edt(~m[::2, ::2]) * 2 < r, np.ones((2, 2), bool))


cover = np.kron(np.isin(np.array(Image.open(f'{OUT}/scenery/cover.png')), [CLASSES.index('rock'), CLASSES.index('shingle')]), np.ones((CELL, CELL), 'u1')) > 0
burn = lambda shapes: rasterize([(s, 1) for s in shapes], cover.shape, dtype='u1') > 0
ring = lambda pts: Polygon([(x - X0, z - Z0) for x, z, *_ in pts])
quays = [ring(q['ring']) for q in json.load(open(f'{OUT}/scenery/quays.json'))['quays']]
built = []
for r in json.load(open(f'{OUT}/scenery/buildings.json'))['buildings']:
    built.append(ring([((r[3] + r[11][k]) / 10, (r[4] + r[11][k + 1]) / 10) for k in range(0, len(r[11]), 2)]).buffer(2))
sites = landmarks()
built += [Point(x - X0, z - Z0).buffer(25) for x, z in sites]
h, top = read(DTM), read(DSM)
# The ground model shaves boulders and small tors off. The surface has them, and buildings too.
rock = cover & ~burn(built)
top[-960 - Z0:-585 - Z0, 195 - X0:620 - X0] = -99   # St Mary's harbour: what stands on the bed there is boats
earth = burn([LineString([(x - X0, z - Z0) for x, z, *_ in line]).buffer(6) for line in EARTH])
h = np.where(rock & (top - h < 4) & ~earth & ~leaves(np.kron(np.array(Image.open(f'{OUT}/scenery/cover.png')), np.ones((CELL, CELL), 'u1')), top - h), np.maximum(h, top), h)
# A cliff of earth is modelled (scenery/close.js). The land steps down 1.6 m behind its edge, out of sight under the model's turf, and lies level with its foot in front.
for line in map(np.array, EARTH):
    j, i = np.nonzero(burn([LineString(line[:, :2] - [X0, Z0]).buffer(4.5)]))
    x, z = i + X0 + 0.5, j + Z0 + 0.5
    k = np.hypot(x[:, None] - line[:, 0], z[:, None] - line[:, 1]).argmin(1); d = np.gradient(line[:, :2], axis=0)[k]
    sea = ((z - line[k, 1]) * d[:, 0] - (x - line[k, 0]) * d[:, 1]) / np.hypot(*d.T)
    on = (k > 0) & (k < len(line) - 1); j, i, k, sea, was = j[on], i[on], k[on], sea[on], h[j[on], i[on]]
    cut = np.where(sea > 2.6, was, np.where(sea > -1.6, np.minimum(was, line[k, 2]), np.maximum(was, line[k, 3] - 0.3)))
    h[j, i] = was + (cut - was) * np.clip((np.minimum(k, len(line) - 1 - k) - 1) / 5, 0, 1)  # it dies away into the natural slope at its ends
del top
# Where rock shows, to the metre (src/scilly/blocks.js builds it up in blocks there). The cover map only knows it to 4 m, and calls sand between
# reefs rock too: there the ground must also be rough. Inland it is the knobs that rocks.py found, and whatever is too steep for soil.
fine_h = np.where(h > -90, h, -90)
rough = np.sqrt(np.maximum(0, ndimage.uniform_filter((fine_h - ndimage.gaussian_filter(fine_h, 2)) ** 2, 5)))
gz, gx = np.gradient(ndimage.uniform_filter(fine_h, 3))
weedy = np.kron(np.array(Image.open(f'{OUT}/scenery/cover.png')) == CLASSES.index('weedy'), np.ones((CELL, CELL), bool))
near = (ndimage.gaussian_filter(rock.astype('f4'), 1.5) > 0.5) | (weedy & near_rock(rock, 25))
low = np.clip((6 - fine_h) / 3, 0, 1); high = np.clip((fine_h - 12) / 8, 0, 1)  # above the spray turf grows on whatever is smooth enough to hold it (photographs of Round Island show it)
stony = near & ((rough > 0.035 + 0.12 * (1 - low) + 0.15 * high) | (np.hypot(gx, gz) > 0.3 + 0.6 * (1 - low) + 0.3 * high))
del low, high
stony |= (np.hypot(gx, gz) > 0.45 + 0.75 * np.clip((fine_h - 3) / 3, 0, 1)) & near_rock(rock, 10)
stony = ndimage.binary_opening(ndimage.binary_closing(stony, iterations=2), iterations=1)
# One boulder may be a single metre of the survey, which that lost: bare, it would be drawn as a pointed cone of ground.
knob = near_rock(rock, 12) & (fine_h - ndimage.uniform_filter(fine_h, 5) > 0.6) & (fine_h == ndimage.maximum_filter(fine_h, 3)) & ~stony
print(int(knob.sum()), 'single boulders')
stony |= ndimage.binary_dilation(knob, np.ones((3, 3)))
del knob
yy, xx = np.mgrid[-5:6, -5:6]
for x, z, y, proud, r in np.fromfile(f'{OUT}/scenery/rocks.bin', '<i2').reshape(-1, 5):
    i, j = int(np.floor(x / 2 - X0)), int(np.floor(z / 2 - Z0))
    if r >= 9 and 5 <= i < SIZE - 5 and 5 <= j < SIZE - 5 and not rock[j, i]:
        part = h[j - 5:j + 6, i - 5:i + 6]
        stony[j - 5:j + 6, i - 5:i + 6] |= (np.hypot(yy, xx) < r / 10 + 0.6) & (part > (y - proud * 0.75) / 10)
stony |= ndimage.binary_dilation(stony) & (np.hypot(gx, gz) > 0.6)
stony &= ~burn(built[:-len(sites)] + [Point(x - X0, z - Z0).buffer(11) for x, z in sites]) & (h > SEA)
del fine_h, rough, near, gx, gz
low, m = two_metre()
w = np.clip((h - SEA) / 0.8, 0, 1)
# The laser saw waves too. The 2 m map kept only what two flights agree is ground, so nothing stands where it has water.
w *= ndimage.maximum_filter(low, 5) > SEA
w = w * w * (3 - 2 * w)
h = low * (1 - w) + np.maximum(h, -3) * w
del w, low
gz, gx = np.gradient(h)
stony |= (np.hypot(gx, gz) > 0.45) & (h > SEA + 0.1) & near_rock(stony) & (h < 4) & ~burn(built)  # the rim that comes from the 2 m map
stony &= h > SEA
# Beside a quay the survey smears its wall over the beach, which looks like steep rock. The land there is drawn as it is 4 m out (src/scilly/carve.js), so is the rock.
wall = burn([q.buffer(4) for q in quays])
out = ndimage.distance_transform_edt(wall, return_distances=False, return_indices=True)
stony = stony[out[0], out[1]] & ~burn([q.buffer(0.3) for q in quays])
del wall, out
# Cliffs of earth, by photographs: no rock shows in them or for 5 m behind these lines. Boulders lie at their feet.
for line in EARTH:
    line = LineString([(x - X0, z - Z0) for x, z, *_ in line])
    stony &= ~(burn([line.buffer(-5, single_sided=True), line.buffer(1.6)]) & (h > 2.8))
stony &= ~(burn([LineString([(x - X0, z - Z0) for x, z in line]).buffer(5) for line in BANKS]) & (h > 2.8))
# Sand, by photographs, whatever the survey has (src/scilly/shores.js).
stony &= ~burn([ring(s['clear']) for s in json.loads(open(f'{HERE}/../../src/scilly/shores.js').read().split('default ')[1].strip().rstrip(';'))])
craggy = (h > -1) & (cover | weedy | (np.hypot(gx, gz) > STEEP))  # beds of weed on a beach are drawn frond by frond too
del gx, gz, weedy
os.makedirs(f'{OUT}/scilly/close', exist_ok=True)
for f in glob.glob(f'{OUT}/scilly/close/*'):
    os.remove(f)
kept, total = [], 0
for j in range(SIZE // PATCH):
    for i in range(SIZE // PATCH):
        a, b = j * PATCH, i * PATCH
        if not (a and b and a + PATCH < SIZE and b + PATCH < SIZE) or (craggy[a:a + PATCH, b:b + PATCH].sum() < LEAST and stony[a:a + PATCH, b:b + PATCH].sum() < FEW):
            continue
        c, r = i + (X0 - m['x0']) // PATCH, j + (Z0 - m['z0']) // PATCH
        data = pack(np.round(h[a - 1:a + PATCH + 1, b - 1:b + PATCH + 1] / STEP).astype('i4'), stony[a - 1:a + PATCH + 1, b - 1:b + PATCH + 1])
        open(f'{OUT}/scilly/close/{c}_{r}.bin', 'wb').write(data)
        kept.append([c, r]); total += len(data)
json.dump({'step': STEP, 'patch': PATCH, 'patches': kept}, open(f'{OUT}/scilly/close.json', 'w'), separators=(',', ':'))
print(len(kept), 'squares', total // 1024, 'KB')
