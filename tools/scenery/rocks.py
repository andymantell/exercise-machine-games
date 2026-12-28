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
from shapely.geometry import Polygon

from cover_grid import CELL, CLASSES, SIZE, X0, Z0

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
h = read(DTM)
top = read(DSM)
h = np.where(rock & (top - h < 4), np.maximum(h, top), h)  # the ground model shaves boulders off; the surface has them
ring = [(Polygon([(p[0] - X0, p[1] - Z0) for p in q["ring"]]).buffer(7), 1) for q in json.load(open(f"{OUT}/quays.json"))["quays"]]
quay = rasterize(ring, h.shape, dtype="u1") > 0
traced = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "slabs_traced.json")))["slabs"]  # drawn by slabs.py
traced = rasterize([(Polygon([(p[0] - X0, p[1] - Z0) for p in s["ring"]]).buffer(0.7), 1) for s in traced], h.shape, dtype="u1") > 0

d = h - ndimage.gaussian_filter(h, 3)
peak = (d == ndimage.maximum_filter(d, 3)) & (h > -1.0) & ~quay & ~traced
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
o = np.argsort(-D * R)
rows = np.stack([(i + X0 + 0.5) * 2, (j + Z0 + 0.5) * 2, h[j, i] * 10, D * 10, R * 10], 1)[o]
rows.round().astype("<i2").tofile(f"{OUT}/rocks.bin")
print(len(rows), "stones; proud", np.percentile(D, [50, 90, 99]).round(2), "radius", np.percentile(R, [50, 90]))
