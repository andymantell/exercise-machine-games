"""Hedges, trees and bushes where the LiDAR and the map put them, each with its measured height.

usage: plants.py WORKDIR DTM.tif DSM.tif OUTDIR   writes hedges.bin, trees.bin (int16) and WORKDIR/canopy.npy
hedges.bin: runs of [count, then count x (x, z, ground, height, width)], x and z in half metres, the rest in decimetres,
ground above mean sea level.
trees.bin: x, z (half metres), ground, height, crown radius (dm), kind (0 broadleaf, 1 pine, 2 bush, 3 palm) each.
"""
import json
import os
import sys

import numpy as np
import rasterio
from PIL import Image
from rasterio.features import rasterize
from rasterio.transform import from_origin
from scipy import ndimage
from shapely.geometry import LineString, Polygon

from cover_grid import CELL, CLASSES, SIZE, X0 as X0C, Z0 as Z0C

WORK, DTM, DSM, OUT = sys.argv[1:5]
X0, Z0, N = -10000, -10000, 18000                 # the rasters' corner in game metres; 1 m cells
read = lambda p: rasterio.open(p).read(1).astype("i4")
dtm, dsm = read(DTM), read(DSM)
tall = np.where((dtm > -30000) & (dsm > -30000) & (dtm > 100), dsm - dtm, 0).clip(0, 3000).astype("f4") / 100
ground = (dtm - 29) / 10                          # decimetres above mean sea level
features = json.load(open(f"{WORK}/features.json"))
grid = from_origin(X0, -Z0, 1, 1)                  # y runs up, so z is flipped going in
up = lambda ring: [(x, -z) for x, z in ring]


def burn(shapes, value=1):
    shapes = [(s, value) for s in shapes if not s.is_empty]
    return rasterize(shapes, (N, N), transform=grid, dtype="u1") if shapes else np.zeros((N, N), "u1")


polys = lambda items: [Polygon(up(f["rings"][0]), [up(r) for r in f["rings"][1:]]).buffer(0) for f in items]
built = burn([p.buffer(1.6) for p in polys(features["buildings"])])
tall[built > 0] = 0
# Cranes, boats and boulders are not plants: keep only what stands on ground that grows (cover.py runs first).
cover = np.kron(np.array(Image.open(f"{OUT}/cover.png")), np.ones((CELL, CELL), "u1"))
grows = np.zeros((N, N), bool)
grows[Z0C - Z0:Z0C - Z0 + SIZE, X0C - X0:X0C - X0 + SIZE] = np.isin(cover, [CLASSES.index(c) for c in ("heath", "rough", "grass", "field", "wood", "garden", "marsh", "bracken", "dune")])
for q in json.load(open(f"{OUT}/quays.json"))["quays"]:
    ring = [((x - X0), (z - Z0)) for x, z, _ in q["ring"]]
    grows &= rasterize([(Polygon(ring).buffer(6), 0)], (N, N), fill=1, dtype="u1") > 0
tall[~ndimage.binary_dilation(grows, iterations=3)] = 0
for r in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "bare.json")))["rings"]:  # walls and sheds the map leaves out
    tall[burn([LineString(up(r["line"])).buffer(r["wide"])]) > 0] = 0
np.save(f"{WORK}/canopy.npy", (tall * 10).astype("u1"))

# Hedges: walk each mapped line, take the height the survey found beside it, and leave out what is not there now.
cell = lambda a, x, z: a[np.clip((z - Z0).astype(int), 0, N - 1), np.clip((x - X0).astype(int), 0, N - 1)]
runs, lines, metres = [], [], 0
for f in features["lines"]:
    kind = f["tags"].get("barrier")
    if f.get("id") in ("w992434227", "w992434228"):  # made by hand, src/scenery/made/townbeach.js
        continue
    if kind not in ("hedge", "wall") and f["tags"].get("natural") != "tree_row":
        continue
    line = LineString(f["pts"])
    count = max(2, int(line.length / 4) + 1)
    s = np.linspace(0, line.length, count)
    p = np.array([line.interpolate(d).coords[0] for d in s])
    d = np.gradient(p, axis=0)
    n = np.stack([-d[:, 1], d[:, 0]], 1) / np.maximum(np.hypot(*d.T), 1e-6)[:, None]
    across = np.stack([cell(tall, *(p + n * o).T) for o in np.arange(-3, 3.1, 0.5)], 1)
    height = np.sort(across, 1)[:, -3]             # near the top, but not one stray return
    height = ndimage.median_filter(height, 3, mode="nearest")
    width = ((across > height[:, None] * 0.5).sum(1) * 0.5).clip(0.9, 4)
    keep = height > (0.9 if kind != "wall" else 1.4)
    lines.append(LineString(up(f["pts"])))
    start = None
    for i in range(count + 1):
        if i < count and keep[i]:
            start = i if start is None else start
        elif start is not None:
            if i - start >= 2:
                q = slice(start, i)
                runs.append(np.column_stack([p[q] * 2, cell(ground, *p[q].T), height[q] * 10, width[q] * 10]).round().astype("<i2"))
                metres += (i - start - 1) * 4
            start = None
with open(f"{OUT}/hedges.bin", "wb") as out:
    for r in runs:
        out.write(np.array([len(r)], "<i2").tobytes() + r.tobytes())
print("hedges", len(runs), "runs", metres // 1000, "km", sum(map(len, runs)), "points; height", np.percentile(np.concatenate(runs)[:, 3] / 10, [10, 50, 90]))

# Trees: the tops of what stands clear of the ground away from buildings and hedges.
rest = tall.copy()
rest[burn([l.buffer(2.6) for l in lines]) > 0] = 0
smooth = ndimage.gaussian_filter(rest, 0.8)
rows = []
leaves, rise = np.load(f"{WORK}/s2.npy")[1], np.load(f"{WORK}/season.npy")[1]
conifer = burn(polys([f for f in features["areas"] if f["tags"].get("leaf_type") in ("needleleaved", "mixed")]))
for low, high, gap, kind in ((6, 40, 7, 0), (2.6, 6, 5, 0), (1.5, 2.6, 5, 2)):
    band = np.where((smooth >= low) & (smooth < high), smooth, 0)
    top = (band == ndimage.maximum_filter(band, gap)) & (band > 0)
    j, i = np.nonzero(top)
    h = rest[j, i].clip(low, high)
    x, z = i + 0.5 + X0, j + 0.5 + Z0
    if kind == 0:
        # Which trees are pines: the tall ones that are darkest from space and as green in March as in July. That picks out
        # the belts of Tresco, Watermill and Pelistry, where the 360 degree views show pines; the woods of St Martin's and
        # Bryher are as dark but round-headed in them, so those are left, and Barnaby's Lane on St Agnes is added.
        a, b = ((z - Z0C) / 8).astype(int).clip(0, SIZE // 8 - 1), ((x - X0C) / 8).astype(int).clip(0, SIZE // 8 - 1)
        round_heads = ((z < -5900) & (x > 300)) | ((x < -1600) & (z < -2800))
        pine = conifer[j, i].astype(bool) | ((h > 7) & (leaves[a, b] < 0.036) & (rise[a, b] < 0.12) & ~round_heads) | ((h > 5) & (np.hypot(x + 1798, z - 1851) < 160))
        # Palms stand along the green at Porthcressa. In the town's gardens they are about, but which trees they are is not
        # known: one in eight is made one.
        town = (x > 100) & (x < 900) & (z > -900) & (z < -380) & (h < 7)
        palm = town & ((z > -500) & (x < 560) | (np.arange(len(j)) % 8 == 0))
        kinds = np.where(palm, 3, np.where(pine, 1, 0))
        print("pines", int(pine.sum()), "palms", int(palm.sum()))
    else:
        kinds = np.full(len(j), kind)
    r = (h * 0.42).clip(1.2, 5.5) if kind == 0 else (h * 1.1).clip(1.6, 2.8)
    rows.append(np.column_stack([(i + 0.5 + X0) * 2, (j + 0.5 + Z0) * 2, ground[j, i], h * 10, r * 10, kinds]))
    print("trees", low, "to", high, "m:", len(j))
np.concatenate(rows).round().astype("<i2").tofile(f"{OUT}/trees.bin")
