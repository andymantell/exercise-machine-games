"""Hedges, trees and bushes where the LiDAR and the map put them, each with its measured height.

usage: plants.py WORKDIR DTM.tif DSM.tif OUTDIR [hedges]   writes hedges.bin, trees.bin (int16) and WORKDIR/canopy.npy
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
from shapely import STRtree
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import nearest_points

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
    if r.get("only") != "rocks":
        tall[burn([LineString(up(r["line"])).buffer(r["wide"])]) > 0] = 0
np.save(f"{WORK}/canopy.npy", (tall * 10).astype("u1"))

# Hedges: walk each mapped line, take the height the survey found beside it, and leave out what is not there now.
cell = lambda a, x, z: a[np.clip((z - Z0).astype(int), 0, N - 1), np.clip((x - X0).astype(int), 0, N - 1)]
runs, lines, found, metres = [], [], [], 0
for f in features["lines"]:
    kind = f["tags"].get("barrier")
    if f.get("id") in ("w1337986836", "w1337986837"):  # walls lost in bushes that hang over the beach below St Martin's campsite (P1021): drawn as those
        continue
    if f.get("id") in ("w992434227", "w992434228"):  # made by hand, src/scenery/made/townbeach.js
        continue
    if kind not in ("hedge", "wall") and f["tags"].get("natural") != "tree_row":
        continue
    line = LineString(f["pts"])
    count = max(3, int(line.length / 2) + 1)
    s = np.linspace(0, line.length, count)
    p = np.array([line.interpolate(d).coords[0] for d in s])
    d = np.gradient(p, axis=0)
    n = np.stack([-d[:, 1], d[:, 0]], 1) / np.maximum(np.hypot(*d.T), 1e-6)[:, None]
    # A line on the map runs a metre or two beside the hedge itself: move it to the middle of what the survey found there, evenly along its length.
    over = np.arange(-3, 3.1, 0.5)
    across = np.stack([cell(tall, *(p + n * o).T) for o in over], 1)
    body = (across - 0.5 * across.max(1, keepdims=True)).clip(0) * (across.max(1, keepdims=True) > 0.6) * np.exp(-((over / 2.2) ** 2))
    smooth = lambda v: ndimage.uniform_filter1d(v, 9, mode="nearest")
    off = (smooth(body @ over) / np.maximum(smooth(body.sum(1)), 0.05)).clip(-2, 2)
    p = p + n * off[:, None]
    across = np.stack([cell(tall, *(p + n * o).T) for o in np.arange(-2, 2.1, 0.5)], 1)
    height = np.sort(across, 1)[:, -2]
    there = height > (1.4 if kind == "wall" else 0.45)          # the map's hedges are newer than the survey: a low one then was young or just clipped
    even = np.array([np.median(height[max(0, i - 5):i + 6][there[max(0, i - 5):i + 6]]) if there[i] else 0 for i in range(count)])  # a clipped hedge has an even top
    width = ndimage.median_filter(((across > even[:, None] * 0.5).sum(1) * 0.5).clip(0.9, 4), 7, mode="nearest")
    lines.append(LineString(up(f["pts"])))
    for i, j in ((g[0], g[-1] + 1) for g in np.split(np.arange(count), np.flatnonzero(np.diff(there)) + 1) if there[g[0]]):
        if j - i >= 2:
            q = np.unique(np.append(np.arange(i, j, 2), j - 1))
            found.append(np.column_stack([p[q], even[q].clip(1.1), width[q]]))
# Fields are closed: an end near another hedge, or near its own beginning, is carried on to it if the survey shows leaves all the way. A gateway shows none.
near = STRtree([LineString(r[:, :2]) for r in found])
joined = 0
for i, r in enumerate(found):
    for last in (False, True):
        end = Point(r[-1 if last else 0, :2])
        best = None
        for j in near.query(end.buffer(7)):
            other = near.geometries[j] if j != i else LineString(r[:-3, :2] if last else r[3:, :2]) if len(r) > 5 else None
            gap = end.distance(other) if other else 0
            if 0.3 < gap < 7 and (best is None or gap < best[0]):
                best = gap, nearest_points(end, other)[1]
        if best:
            to = np.array(best[1].coords[0])
            t = np.linspace(0, 1, max(3, int(best[0] / 0.5)))[:, None]
            way = np.array(end.coords[0]) * (1 - t) + to * t
            leaves = np.max([cell(tall, way[:, 0] + a, way[:, 1] + b) for a in (-1, 0, 1) for b in (-1, 0, 1)], 0)
            if leaves.min() > 0.45:
                add = np.array([[*to, *r[-1 if last else 0, 2:]]])
                r = found[i] = np.vstack([r, add] if last else [add, r])
                joined += 1
# Newer than the photograph a place is drawn from: x from, x to, z from, z to. The hedge across the camping field, which was one open field in the older photographs the campsite is drawn from.
GONE = [(1914, 1918.5, -6048, -6019), (2086, 2093, -6179, -6167), (2066, 2078, -6191.6, -6180), (2064.5, 2066.4, -6192, -6183.5), (519, 532, -534.5, -530)]  # the last is the garden of the Bell Rock Hotel, planted by hand (src/scenery/made/bellrock.js). The three before it: Middle Town as in 1993, where gardens.json plants what a photograph shows
# (The low hedge along the lane by the campsite's entrance, from (1950, -6187) to (1931, -6179.5), was moved 1 m towards the lane and made 1.5 m high in hedges.bin itself, from P721.)
# (By Carron Farm's chalet, from P1435: the run that ends about (2832, -5376) goes on to (2836.5, -5380.5) behind the low bushes, not over them, and one of seven points from (2839, -5391) to (2863, -5391) stands behind the lawn; both put in hedges.bin itself.)
# (Inside the street wall of St Mary's Hall Hotel, from P1490: the two points at (618, -588) are now five from (617.7, -586.8) to (612.8, -601.8), a tall hedge to the north of where the map's line has it; put in hedges.bin itself.)
# Where photographs have a hedge's end elsewhere: from the first place to the second, less and less over so many metres. St Martin's campsite: the gap beside it is under 2 m in P726, P764 and P727.
GREW = [((1930.5, -6152.0), (1933.0, -6153.2), 14)]
HAND = [([1803, 1806, 1809, 1813, 1817, 1822], [-6153, -6152.5, -6152.5, -6152.5, -6152, -6152], [2.6, 2.5, 2.5, 2.5, 2.6, 2.7], 2.2),
        ([1762.5, 1768.5, 1771.5, 1777.5, 1781.5], [-6167.0, -6166.5, -6166.0, -6165.5, -6165.0], [4.4, 4.6, 4.8, 5.0, 5.2], 2.4)]  # x, z, how high, how wide: runs laid by hand in place of what the survey has there: up to the Old Stable's corner (P730, P851), and the tall one across the lane west of it (P851)
far = lambda r: ~np.any([np.hypot(r[:, 0][:, None] - np.array(h[0]), r[:, 1][:, None] - np.array(h[1])).min(1) < 2.5 for h in HAND], 0)
found = [r[far(r)] for r in found]; found = [r for r in found if len(r) > 1] + [np.column_stack([x, z, h, np.full(len(x), w)]) for x, z, h, w in HAND]
for r in found:
    for a, b, over in GREW:
        if np.hypot(*(r[0, :2] - a)) < 1: r[:, :2] += (np.array(b) - r[0, :2]) * (1 - np.hypot(*(r[:, :2] - r[0, :2]).T) / over).clip(0)[:, None]; r[:4, 3] = r[:4, 3].clip(1.8)
    r = r[~np.any([(r[:, 0] > a) & (r[:, 0] < b) & (r[:, 1] > c) & (r[:, 1] < d) for a, b, c, d in GONE], 0)]  # only ever the end of a run
    if len(r) < 2:
        continue
    runs.append(np.column_stack([r[:, :2] * 2, cell(ground, r[:, 0], r[:, 1]), r[:, 2:] * 10]).round().astype("<i2"))
    metres += LineString(r[:, :2]).length
print("ends joined", joined)
with open(f"{OUT}/hedges.bin", "wb") as out:
    for r in runs:
        out.write(np.array([len(r)], "<i2").tobytes() + r.tobytes())
print("hedges", len(runs), "runs", int(metres // 1000), "km", sum(map(len, runs)), "points; height", np.percentile(np.concatenate(runs)[:, 3] / 10, [10, 50, 90]))

if "hedges" in sys.argv[5:]:
    sys.exit()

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
traced = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "trees_traced.json")))["places"]
for p in traced:  # and those a photograph shows are not there
    if "gone" in p:
        line = LineString(p["gone"]["line"])
        rows = [r[np.array([line.distance(Point(x / 2, z / 2)) > p["gone"]["within"] for x, z in r[:, :2]], bool)] for r in rows]
later = np.array([t for p in traced for t in p["trees"]])
at = ((later[:, 1] - Z0).astype(int), (later[:, 0] - X0).astype(int))
rows.append(np.column_stack([later[:, 0] * 2, later[:, 1] * 2, ground[at], later[:, 2] * 10, later[:, 3] * 10, later[:, 4]]))
rows = np.concatenate(rows)
# Bushes that hang out over a cliff of earth are seen above the beach, but grow from its edge: they are set back on to it, as tall as their tops say.
for line in json.loads(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../src/scenery/made/earthcliffs.gen.js")).read().split("default ")[1].rstrip(";\n")).values():
    line = np.array(line)
    way = np.gradient(line[:, :2], axis=0)
    way /= np.hypot(*way.T)[:, None]
    taken, stay = [], np.ones(len(rows), bool)
    for t in np.flatnonzero((np.abs(rows[:, 0] / 2 - line[:, 0].mean()) < 200) & (np.abs(rows[:, 1] / 2 - line[:, 1].mean()) < 200)):
        x, z, foot, high, crown = rows[t, :5] / [2, 2, 10, 10, 10]
        k = np.hypot(x - line[:, 0], z - line[:, 1]).argmin()
        sea = (z - line[k, 1]) * way[k, 0] - (x - line[k, 0]) * way[k, 1]
        if not (0 < k < len(line) - 1 and -1.8 < sea < 7):
            continue
        x, z = line[k, 0] + way[k, 1] * 1.8, line[k, 1] - way[k, 0] * 1.8
        high = foot + high - line[k, 3]
        stay[t] = high > 1 and all(np.hypot(x - a, z - b) > 1.8 for a, b in taken)
        if stay[t]:
            taken.append((x, z))
            rows[t, :5] = np.array([x, z, line[k, 3], high, min(crown, max(1.3, high * 0.65))]) * [2, 2, 10, 10, 10]
    rows = rows[stay]
rows.round().astype("<i2").tofile(f"{OUT}/trees.bin")
