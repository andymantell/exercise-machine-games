"""What the ground is, and its colour, every 4 m.

usage: cover.py WORKDIR DTM.tif OUTDIR   writes cover.png (class numbers) and ground.webp (albedo, sRGB)
Classes come from OpenStreetMap; where nothing is mapped, and between the tides, from the ground's height and
roughness (LiDAR) and how bright it is from space. Colours are Sentinel-2's, shared out among the classes in each
of its 10 m pixels.
"""
import json
import os
import sys

import numpy as np
import rasterio
from PIL import Image
from rasterio.features import rasterize
from rasterio.transform import from_origin
from rasterio.windows import Window
from scipy import ndimage
from shapely.geometry import LineString, Polygon

from cover_grid import CELL, CLASSES, SIZE, X0, Z0

WORK, DTM, OUT = sys.argv[1:4]
C = {n: i for i, n in enumerate(CLASSES)}
n = SIZE // CELL
grid = from_origin(X0, -Z0, CELL, CELL)
with rasterio.open(DTM) as r:
    raw = r.read(1, window=Window(X0 + 10000, Z0 + 10000, SIZE, SIZE)).astype("f4")
raw = np.where(raw < -30000, -300, raw - 29) / 100
cells = raw.reshape(n, CELL, n, CELL)
height, low, high = cells.mean((1, 3)), cells.min((1, 3)), cells.max((1, 3))
rough = high - low

feats = json.load(open(f"{WORK}/features.json"))
up = lambda ring: [(x, -z) for x, z in ring]
shape = lambda f: Polygon(up(f["rings"][0]), [up(r) for r in f["rings"][1:]]).buffer(0)


def burn(shapes, touched=False):
    shapes = [s for s in shapes if not s.is_empty]
    return rasterize(shapes, (n, n), transform=grid, dtype="u1", all_touched=touched) > 0 if shapes else np.zeros((n, n), bool)


def tagged(key, *values):
    return [shape(f) for f in feats["areas"] if f["tags"].get(key) in values]


s2 = np.load(f"{WORK}/s2.npy")
bright = np.kron(s2.mean(0), np.ones((8 // CELL, 8 // CELL)))
land = height > 2.7                                 # about the top of the shore: springs reach 2.5 m above mean level
shore = ~land
cover = np.zeros((n, n), "u1")
cover[land] = C["rough"]
cover[land & (rough > 3.2)] = C["rock"]             # broken ground this steep on Scilly is carn, not turf
cover[shore] = C["rock"]
cover[shore & (rough < 0.8) & (bright > 0.12)] = C["sand"]
cover[shore & (rough >= 0.8) & (rough < 1.6) & (bright > 0.12)] = C["shingle"]
for key, values, name in (
    ("landuse", ("residential",), "garden"), ("natural", ("grassland",), "rough"), ("natural", ("scrub",), "rough"),
    ("landuse", ("meadow", "grass", "recreation_ground", "cemetery"), "grass"), ("leisure", ("pitch", "golf_course", "park"), "grass"),
    ("landuse", ("farmland", "vineyard", "allotments"), "field"), ("landuse", ("orchard",), "grass"),
    ("natural", ("heath",), "heath"), ("natural", ("wood",), "wood"), ("landuse", ("forest",), "wood"),
    ("natural", ("wetland",), "marsh"), ("natural", ("sand", "beach"), "sand"), ("natural", ("shingle", "blockfield"), "shingle"),
    ("landuse", ("farmyard", "industrial", "commercial"), "paved"), ("aeroway", ("runway", "apron", "taxiway"), "paved"),
    ("natural", ("bare_rock", "rock"), "rock"), ("natural", ("water",), "pool"),
):
    m = burn(tagged(key, *values))
    if name in ("grass", "field", "garden", "wood", "rough", "heath"):
        m &= land
    if name == "sand":
        m &= rough < 2.2
    cover[m] = C[name]
roads = [LineString(up(f["pts"])).buffer(w / 2) for f in feats["lines"] for w in [
    {"primary": 5.5, "tertiary": 5, "unclassified": 4.5, "residential": 5, "service": 4, "track": 3, "pedestrian": 4}.get(f["tags"].get("highway"), 0)] if w]
cover[burn(roads) & land] = C["paved"]
sea, count = ndimage.label(height > -1.6)            # the sea itself stood at about -2 m: drop its wave crests
peak = ndimage.maximum(height, sea, np.arange(count + 1))
cover[(sea == 0) | (peak[sea] < -0.7)] = 0

# Colour: each class takes its share from the satellite pixels it fills most.
total, weight = np.zeros((3, n, n), "f4"), np.zeros((n, n), "f4")
k = 8 // CELL
means = {}
for name, i in C.items():
    if not i:
        continue
    m = cover == i
    if not m.any():
        continue
    share = (m & (height > 1)).reshape(n // k, k, n // k, k).mean((1, 3)).astype("f4")
    share = ndimage.uniform_filter(share, 3) ** 4 * (share > 0)    # the pixel's neighbours count too: it is 10 m wide
    pure = share > 0.6
    mean = np.median(s2[:, pure if pure.sum() > 20 else share > 0], 1)
    means[name] = mean.round(3).tolist()
    wsum = ndimage.gaussian_filter(share, 1.6) + 1e-9
    trust = np.clip(wsum / 0.12, 0, 1)
    for band in range(3):
        c = ndimage.gaussian_filter(s2[band] * share, 1.6) / wsum * trust + mean[band] * (1 - trust)
        total[band][m] = ndimage.zoom(c, k, order=1, grid_mode=True, mode="nearest")[m]
print({a: b for a, b in means.items()})
print({name: int((cover == i).sum()) for name, i in C.items()})
near = ndimage.distance_transform_edt(cover == 0, return_distances=False, return_indices=True)
albedo = total[:, near[0], near[1]]                 # carry the shore's colour out under the sea
albedo = (albedo * np.array([1.24, 1.12, 0.96], "f4")[:, None, None]).clip(0, 1)   # the pass has a little blue haze left in it
srgb = np.where(albedo < 0.0031308, albedo * 12.92, 1.055 * albedo ** (1 / 2.4) - 0.055)
Image.fromarray((srgb.transpose(1, 2, 0) * 255).round().astype("u1")).save(f"{OUT}/ground.webp", quality=82, method=6)
Image.fromarray(cover).save(f"{OUT}/cover.png", optimize=True)
print({f: os.path.getsize(f"{OUT}/{f}") // 1024 for f in ("ground.webp", "cover.png")}, "KB")
