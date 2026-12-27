"""Which of today's buildings are on the Ordnance Survey's 25 inch map of about 1906, by the grey of its houses.

usage: survey1906.py WORKDIR OUT.json   reads features.json and ostn15.tif, fetches the map's tiles once
OUT.json: {"on": [ids there], "off": [ids of open ground then]}; what is in neither could not be told. The map is
reference only: National Library of Scotland's scan. Shifts between it and today's outlines are found near each building.
"""
import concurrent.futures as cf
import json
import math
import os
import sys
import urllib.request

import numpy as np
import pyproj
from PIL import Image
from scipy import ndimage
from shapely import contains_xy
from shapely.geometry import Polygon

WORK, OUT = sys.argv[1:3]
TILES = "https://mapseries-tilesets.s3.amazonaws.com/25_inch/cornwall/18/{}/{}.png"
N = 2 ** 18
TO_WORLD = pyproj.Transformer.from_pipeline(
    "+proj=pipeline +step +inv +proj=tmerc +lat_0=49 +lon_0=-2 +k=0.9996012717 +x_0=400000 +y_0=-100000 +ellps=airy "
    f"+step +proj=hgridshift +grids={WORK}/ostn15.tif +step +proj=unitconvert +xy_in=rad +xy_out=deg")
buildings = json.load(open(f"{WORK}/features.json"))["buildings"]
cache = f"{WORK}/survey1906"
os.makedirs(cache, exist_ok=True)


def tile_at(p):
    lon, lat = TO_WORLD.transform(90000 + p[:, 0], 10000 - p[:, 1])
    return np.stack([(lon + 180) / 360 * N, (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * N], 1) * 256


rings = [tile_at(np.array(b["rings"][0])) for b in buildings]
tiles = sorted({(int(u) // 256 + a, int(v) // 256 + c) for r in rings for u, v in r for a in (-1, 0, 1) for c in (-1, 0, 1)
                if (int(u + a * 20) // 256 == int(u) // 256 + a and int(v + c * 20) // 256 == int(v) // 256 + c)})


def fetch(t):
    path = f"{cache}/{t[0]}_{t[1]}.png"
    if not os.path.exists(path):
        try:
            with urllib.request.urlopen(TILES.format(*t), timeout=20) as r:
                data = r.read()
        except OSError:
            data = b""
        open(path, "wb").write(data)


with cf.ThreadPoolExecutor(4) as pool:
    list(pool.map(fetch, tiles))
u0, v0 = min(t[0] for t in tiles) * 256, min(t[1] for t in tiles) * 256
size = (max(t[1] for t in tiles) * 256 - v0 + 256, max(t[0] for t in tiles) * 256 - u0 + 256)
paper = np.full(size, 255, "u1")
for a, c in tiles:
    path = f"{cache}/{a}_{c}.png"
    if os.path.getsize(path):
        paper[c * 256 - v0:c * 256 - v0 + 256, a * 256 - u0:a * 256 - u0 + 256] = np.array(Image.open(path).convert("L"))
# A house is fine dots all over: it has no speck of clean paper in it, as writing, lines and glasshouses' hatching have.
house = np.zeros(size, bool)
for y in range(0, size[0], 1024):                    # in strips, for the sake of memory
    lo = max(0, y - 16)
    strip = paper[lo:y + 1040]
    used = np.nonzero((strip < 250).any(0))[0]
    if not len(used):
        continue
    x0, x1 = used[0], used[-1] + 1
    clean = ndimage.maximum_filter(ndimage.minimum_filter(strip[:, x0:x1], 4) > 228, 4)
    house[y:y + 1024, x0:x1] = ndimage.binary_opening(~clean, np.ones((11, 11)))[y - lo:y - lo + 1024]
del paper

inside = []
for r in rings:
    p = Polygon(r).buffer(0)
    x0, y0, x1, y1 = p.bounds
    gx, gy = np.meshgrid(np.arange(x0, x1, 1.5), np.arange(y0, y1, 1.5))
    k = contains_xy(p.buffer(-1), gx.ravel(), gy.ravel())
    inside.append((gx.ravel()[k] - u0, gy.ravel()[k] - v0))
centre = np.array([r.mean(0) for r in rings])
share = lambda q, a, c: house[np.clip((q[1] + c).astype(int), 0, size[0] - 1), np.clip((q[0] + a).astype(int), 0, size[1] - 1)].mean() if len(q[0]) else 0
moves = [(a, c) for a in range(-16, 17, 4) for c in range(-16, 17, 4)]
table = np.array([[share(q, a, c) for a, c in moves] for q in inside])
on, off = [], []
for i, b in enumerate(buildings):
    d = np.hypot(*(centre - centre[i]).T)
    near = d < 260                                  # about 100 m
    crowd = (table[near] ** 2).sum(0)
    best = int(crowd.argmax()) if near.sum() > 6 and crowd.max() > 2 else moves.index((0, 0))
    a, c = moves[best]
    s = max(table[i][k] for k, m in enumerate(moves) if abs(m[0] - a) <= 4 and abs(m[1] - c) <= 4)
    if Polygon(b["rings"][0]).area > 30:             # smaller than this and any blot would do
        (on if s > 0.62 else off if s < 0.35 else []).append(b["id"])
json.dump({"source": "Judged from the Ordnance Survey 25 inch map, Cornwall, about 1906, as scanned by the National Library of Scotland", "on": on, "off": off}, open(OUT, "w"), indent=0)
print(len(on), "on,", len(off), "off,", len(buildings) - len(on) - len(off), "not sure")
