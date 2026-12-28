"""Bare granite in the turf: the outlines in slabs_traced.json made into low broken slabs, with their heights off the LiDAR.

usage: slabs.py DTM.tif DSM.tif SCENERYDIR   writes slabs.json, triangles in centimetres from `at`
"""
import json
import os
import sys

import numpy as np
import rasterio
from rasterio.windows import Window
from scipy import ndimage
from scipy.spatial import Delaunay
from shapely.geometry import Point, Polygon

DTM, DSM, OUT = sys.argv[1:4]
slabs = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "slabs_traced.json")))["slabs"]
rng = np.random.default_rng(7)
points = np.concatenate([s["ring"] for s in slabs])
x0, z0 = np.floor(points.min(0)).astype(int) - 8
w, h = np.ceil(np.ptp(points, 0)).astype(int) + 18


def read(path):
    return rasterio.open(path).read(1, window=Window(x0 + 10000, z0 + 10000, w, h)).astype("f4") / 100 - 0.29


ground = read(DTM)
top = np.minimum(np.maximum(read(DSM), ground), ground + 2.5)
top = ndimage.gaussian_filter(ndimage.maximum_filter(top, 3), 0.7)
height = lambda a, p: ndimage.map_coordinates(a, [p[:, 1] - z0 - 0.5, p[:, 0] - x0 - 0.5], order=1)
at = [int(x0), 0, int(z0)]
xyz, index = [], []
for s in slabs:
    ring = Polygon(s["ring"]).buffer(0)
    ring = ring if ring.geom_type == "Polygon" else max(ring.geoms, key=lambda g: g.area)
    n = max(8, int(ring.length / 0.45))
    rim = np.array([ring.exterior.interpolate(i / n, normalized=True).coords[0] for i in range(n)])
    rim += rng.normal(0, 0.11, rim.shape) + ndimage.gaussian_filter1d(rng.normal(0, 0.3, rim.shape), 1.5, axis=0, mode="wrap")  # broken edges
    edge = Polygon(rim).buffer(0)
    edge = edge if edge.geom_type == "Polygon" else max(edge.geoms, key=lambda g: g.area)
    rim = np.array(edge.exterior.coords[:-1])
    n, proud = len(rim), s["proud"]
    u, v = np.meshgrid(np.arange(edge.bounds[0], edge.bounds[2], 0.55), np.arange(edge.bounds[1], edge.bounds[3], 0.55))
    inner = np.stack([u.ravel(), v.ravel()], 1) + rng.uniform(-0.2, 0.2, (u.size, 2))
    deep = np.array([edge.exterior.distance(Point(p)) if edge.contains(Point(p)) else 0 for p in inner])
    inner, deep = inner[deep > 0.16], deep[deep > 0.16]
    p = np.concatenate([rim, inner])
    level = height(top, p) if proud > 0.12 else np.minimum(height(top, p), height(ground, p) + 0.08)  # flush with the turf: what stands up there is something else
    # Weathered round at the edge, flat on top, with a hollow or a step here and there.
    rise = np.concatenate([np.zeros(n), 1 - np.exp(-deep / (0.12 + 0.35 * proud))])
    step = 0.16 * proud * np.sign(np.sin(p @ rng.normal(0, 1.1, 2) + rng.uniform(0, 6)))
    up = level - 0.05 + (0.1 + 0.45 * proud) * rise + step * rise + rng.uniform(-1, 1, len(p)) * (0.02 + 0.05 * proud)
    foot = height(ground, rim) - 0.5
    along = np.roll(rim, -1, 0) - np.roll(rim, 1, 0)
    out = np.stack([along[:, 1], -along[:, 0]], 1) / np.linalg.norm(along, axis=1)[:, None] * (1 if edge.exterior.is_ccw else -1)
    low_rim = rim + out * (0.06 + 0.12 * proud)
    base = sum(map(len, xyz))
    xyz.append(np.concatenate([np.column_stack([p[:, 0], up, p[:, 1]]), np.column_stack([low_rim[:, 0], np.minimum(foot, up[:n] - 0.3), low_rim[:, 1]])]))
    for a, b, c in Delaunay(p).simplices:
        if edge.contains(Point(p[[a, b, c]].mean(0))):
            (ax, az), (bx, bz), (cx, cz) = p[[a, b, c]]
            turn = (bx - ax) * (cz - az) - (bz - az) * (cx - ax)
            index += [base + int(k) for k in ((a, c, b) if turn > 0 else (a, b, c))]  # seen from above
    way = 1 if edge.exterior.is_ccw else -1
    for i in range(n):
        j, low = (i + 1) % n, len(p)
        for t in ((i, low + i, j), (j, low + i, low + j)):
            index += [base + int(k) for k in (t if way < 0 else t[::-1])]
xyz = np.round((np.concatenate(xyz) - at) * 100).astype(int)
json.dump({"at": at, "xyz": xyz.ravel().tolist(), "index": index}, open(f"{OUT}/slabs.json", "w"), separators=(",", ":"))
print(len(slabs), "slabs,", len(index) // 3, "triangles,", os.path.getsize(f"{OUT}/slabs.json") // 1024, "KB")
