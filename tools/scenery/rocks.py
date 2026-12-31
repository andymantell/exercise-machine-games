"""Boulders and carns: every knob of rock the LiDAR shows standing out of the ground round it, for the game to put a
stone on, since the land's own points are 2 to 16 m apart.

usage: rocks.py DTM.tif DSM.tif SCENERYDIR   reads cover.png and quays.json there, writes rocks.bin (int16)
rocks.bin: x, z (half metres), top above mean sea level, height it stands proud, radius (decimetres) each; biggest first.
"""
import json
import os
import sys

import numpy as np
import rasterio
from PIL import Image
from rasterio.features import rasterize
from rasterio.windows import Window
from scipy import ndimage
from shapely import contains_xy
from shapely.geometry import LineString, Polygon

from cover_grid import CELL, CLASSES, SIZE, X0, Z0, leaves

DTM, DSM, OUT = sys.argv[1:4]


def read(path):
    a = rasterio.open(path).read(1, window=Window(X0 + 10000, Z0 + 10000, SIZE, SIZE)).astype("f4")
    a[a < -30000] = -300
    return a / 100 - 0.29


cover = np.kron(np.array(Image.open(f"{OUT}/cover.png")), np.ones((CELL, CELL), "u1"))
is_ = lambda *names: np.isin(cover, [CLASSES.index(n) for n in names])
rock, open_ground = is_("rock", "shingle"), is_("heath", "rough", "bracken", "dune", "none", "sand", "weedy")
# Hummocks of marram and bushes by a beach stand up like boulders. Photographs of Par Beach, Lower Town and Old Grimsby show none there.
near = lambda m, r: ndimage.distance_transform_edt(~m[::CELL, ::CELL]) * CELL < r
beach = np.zeros_like(rock)
beach[::CELL, ::CELL] = ndimage.binary_opening(is_("sand")[::CELL, ::CELL], iterations=3)
by_beach = (near(beach, 45) & ~is_("sand", "none", "weedy")[::CELL, ::CELL]) | (near(is_("dune"), 12) & is_("sand")[::CELL, ::CELL])
open_ground &= ~(is_("dune") | np.kron(by_beach, np.ones((CELL, CELL), bool)))
here = os.path.dirname(os.path.abspath(__file__))
burn = lambda rings, grow=0: rasterize([(Polygon([(p[0] - X0, p[1] - Z0) for p in r]).buffer(grow), 1) for r in rings], rock.shape, dtype="u1") > 0
rock |= burn([a["ring"] for a in json.load(open(f"{here}/ground_traced.json"))["areas"] if a.get("boulders")])
h = ground = read(DTM)
top = read(DSM)
h = np.where(rock & (top - h < 4) & ~leaves(cover, top - h), np.maximum(h, top), h)  # the ground model shaves boulders off; the surface has them
BLOCKHOUSE = [(-271.6, -5467.5), (-263, -5471.7), (-260.9, -5465), (-264.6, -5459.6), (-268.3, -5457.2), (-271.2, -5461)]  # on its crag: landmarks.js
SLIP = [(-2338.4, 1656), (-2332.9, 1657.9), (-2325.1, 1662.5), (-2316.7, 1667.2), (-2309.5, 1671.3), (-2302.9, 1675), (-2297.2, 1677.8), (-2290.6, 1680.3), (-2281, 1680.4), (-2271, 1677.9), (-2268, 1686), (-2272, 1690), (-2284, 1690.5), (-2290.8, 1688.8), (-2297, 1685.2), (-2303.5, 1681.6), (-2311, 1677.6), (-2322.5, 1671.4), (-2331, 1666.4), (-2339, 1662.2)]  # the old lifeboat slip at Periglis, St Agnes: src/scilly/shores.js
quay = burn([q["ring"] for q in json.load(open(f"{OUT}/quays.json"))["quays"]], 7) | burn([BLOCKHOUSE, SLIP])
# Nor by a house: what stands proud there is sheds, steps, walls and boats (P25 shows none of the stones that came out on Town Beach).
house = burn([[(b[3] / 10 + x / 10, b[4] / 10 + z / 10) for x, z in zip(b[11][::2], b[11][1::2])] for b in json.load(open(f"{OUT}/buildings.json"))["buildings"]], 4)
bare = rasterize([(LineString([(x - X0, z - Z0) for x, z in r["line"]]).buffer(r["wide"]), 1) for r in json.load(open(f"{here}/bare.json"))["rings"]], rock.shape, dtype="u1") > 0
traced = burn([s["ring"] for s in json.load(open(f"{here}/slabs_traced.json"))["slabs"]], 0.7)  # drawn by slabs.py

d = h - ndimage.gaussian_filter(h, 3)
peak = (d == ndimage.maximum_filter(d, 3)) & (h > -1.0) & ~quay & ~traced & ~house & ~bare
peak &= (rock & (d > np.where(h > 2.7, 0.38, 0.5))) | (open_ground & (d > 0.55))
j, i = np.nonzero(peak)
D = d[j, i]
# how wide: the first ring round it where the ground has dropped to a third of the height it stands proud
R = np.full(len(D), 4.5)
yy, xx = np.mgrid[-5:6, -5:6]
far = np.hypot(yy, xx)
done = np.zeros(len(D), bool)
for r in (1, 1.5, 2, 2.5, 3, 3.5, 4):
    w = [(a, b) for a, b in zip(*np.nonzero(np.abs(far - r) < 0.36))]
    mean = np.mean([d[np.clip(j + a - 5, 0, SIZE - 1), np.clip(i + b - 5, 0, SIZE - 1)] for a, b in w], 0)
    hit = ~done & (mean < D * 0.35)
    R[hit], done = r, done | hit
R = R.clip(0.9, 4.5)
# The laser met the sea as well as the land, and out of its reach of any land a peak at that height is the crest of a wave:
# no seabed within 24 m of any of these comes nearer the surface than 10 m.
wave = is_("none")[j, i] & (h[j, i] < 0.5) & ~near(~is_("none"), 24)[j // CELL, i // CELL]
D, R, i, j = [v[~wave] for v in (D, R, i, j)]
print(int(wave.sum()), "crests of waves left out")
# A low, wide swell by itself in turf or bracken is earth, not a slab: photographs show grass or bracken on nearly all of those in view of one.
swell = open_ground[j, i] & (R >= 2.5) & (D < 0.27 * R)
real = np.zeros((SIZE // CELL,) * 2, bool)
real[j[~swell] // CELL, i[~swell] // CELL] = True
real |= rock[::CELL, ::CELL]
swell &= (ndimage.distance_transform_edt(~real) * CELL > 12)[j // CELL, i // CELL]
# These few are rock in the photographs. x, z and, where it is small stones rather than a slab, how wide.
ROCK = [
    (4335.5, -5962), (4336, -5959), (4085, -6069), (4185, -5515),  # St Martin's Head and the south-east crag: P31, P30, P60
    (29.5, -6914.5), (47, -6930), (35, -6918), (29, -6926), (26, -6928), (38, -6924),  # St Helen's, boulders on the hill: P57
    (205.5, -7020.5), (241.5, -7029.5), (229.5, -7027.5), (237.5, -7025.5), (237.5, -7028.5),  # and its north end: P57
    (1003.5, -6532.5), (1001.5, -6533.5),  # the top of Tean: P18
    (-741, -6011), (-1104, 1380), (-1103, 1385),  # north Tresco: P620; top of Gugh: P575
    (-516, -3815, 1.2), (-516, -3812, 1.2),  # Tresco, stones by the south beach: P66
]
for x, z, *wide in ROCK:
    k = np.where(np.hypot(i + X0 + 0.5 - x, j + Z0 + 0.5 - z) < 1.6)[0]
    assert len(k), f"no stone at {x}, {z}"
    swell[k] = False
    if wide:
        R[k] = wide[0]
D, R, i, j = [v[~swell] for v in (D, R, i, j)]
print(int(swell.sum()), "swells of turf left out")
heap = burn([a["ring"] for a in json.load(open(f"{here}/ground_traced.json"))["areas"] if "stones" in a], 3)[j, i]
D, R, i, j = [v[~(heap & (D > 1.1))] for v in (D, R, i, j)]  # bushes leaning over a storm beach
NOT = [(270.5, -586.5), (1830.5, -6159.5)]  # what stood by the boat shed on Town Beach that day: P24 has no rock there; a bush on the bank across from the Old Stable (P730)
EARTH = np.array([p[:2] for line in json.loads(open(f"{here}/../../src/scenery/made/earthcliffs.gen.js").read().split("default ")[1].rstrip(";\n")).values() for p in line])  # an edge of earth is no knob of rock
keep = (np.hypot(i[:, None] + X0 + 0.5 - EARTH[:, 0], j[:, None] + Z0 + 0.5 - EARTH[:, 1]).min(1) > 2.5) & np.all([np.hypot(i + X0 + 0.5 - x, j + Z0 + 0.5 - z) > 1 for x, z in NOT], 0)
D, R, i, j = [v[keep] for v in (D, R, i, j)]
rows = np.stack([(i + X0 + 0.5) * 2, (j + Z0 + 0.5) * 2, h[j, i] * 10, D * 10, R * 10], 1)
# Storm beaches of stones too small for the survey, scattered where photographs show them: their number and size by eye, their places by chance.
loose = []
for a in json.load(open(f"{here}/ground_traced.json"))["areas"]:
    if "stones" not in a:
        continue
    many, least, most = a["stones"]
    ring, chance = Polygon(a["ring"]), np.random.default_rng(int(abs(a["ring"][0][0])))
    x0, z0, x1, z1 = ring.bounds
    P = np.stack([chance.uniform(x0, x1, int((x1 - x0) * (z1 - z0) * many)), chance.uniform(z0, z1, int((x1 - x0) * (z1 - z0) * many))], 1)
    P = P[contains_xy(ring, *P.T)]
    size = least + (most - least) * chance.random(len(P)) ** 2.5
    y = ground[(P[:, 1] - Z0).astype(int), (P[:, 0] - X0).astype(int)]
    loose.append(np.stack([P[:, 0] * 2, P[:, 1] * 2, (y + size * 0.55) * 10, size * 8, size * 10], 1))
rows = np.concatenate([rows, *loose])
rows = rows[np.argsort(-rows[:, 3] * rows[:, 4], kind="stable")]
rows.round().astype("<i2").tofile(f"{OUT}/rocks.bin")
print(len(rows), "stones; proud", np.percentile(D, [50, 90, 99]).round(2), "radius", np.percentile(R, [50, 90]))
