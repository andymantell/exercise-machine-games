"""What the ground is, and its colour, every 4 m.

usage: cover.py WORKDIR DTM.tif OUTDIR   after satellite.py and seabed.py; writes cover.png (class numbers) and ground.webp (albedo, sRGB)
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
bright = np.kron(s2.mean(0) * 1.3 + 0.01, np.ones((8 // CELL, 8 // CELL)))
low = ndimage.label(height <= 2.7)[0]               # about the top of the shore: springs reach 2.5 m above mean level
land = low != low[0, 0]                             # low fields behind a bank are land too: only what the sea can reach is shore
hollow = land & (low > 0)
shore = ~land
seabed = ndimage.zoom(np.nan_to_num(np.load(f"{WORK}/seabed.npy"), nan=-1), 8 // CELL, order=1, grid_mode=True, mode="nearest")    # how much of it is sand
seabed[seabed < 0] = np.nan
cover = np.zeros((n, n), "u1")
cover[land] = C["rough"]
cover[land & (rough > 3.2)] = C["rock"]             # broken ground this steep on Scilly is carn, not turf
cover[shore] = C["rock"]
cover[shore & (rough < 0.8) & np.where(np.isfinite(seabed), seabed > 0.42, bright > 0.12)] = C["sand"]
cover[shore & (rough >= 0.8) & (rough < 1.6) & (bright > 0.12)] = C["shingle"]
# Beds of weed on the low shore: dark from space where clean sand is bright. OpenStreetMap's beaches run over them down to low water, so they are kept
# from those. Weed gives out about 0.7 m above mean level here, and a patch smaller than a satellite's pixel is noise.
beds = shore & (height < 0.7) & (seabed <= 0.42)
beds = ndimage.binary_opening(beds, np.ones((3, 3)))
cover[beds & (rough < 0.3)] = C["weedy"]            # smooth, so stones and sand with weed on, not a reef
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
        strewn = m & beds                           # still a beach, to what grows behind it
        m &= ~beds
    cover[m] = C[name]
roads = [LineString(up(f["pts"])).buffer(w / 2) for f in feats["lines"] for w in [
    float(f["tags"].get("width", 8)) if "aeroway" in f["tags"] else 0] if w]           # other roads are lines drawn over the ground: paths.py
cover[burn(roads) & land] = C["paved"]
airfield = burn(tagged("aeroway", "aerodrome"))
cover[airfield & (cover == C["rough"])] = C["grass"]
# What grows on the open ground, from how it changes with the seasons (satellite.py). The two limits were set by eye so that the
# bracken falls where the 360 degree views show it; nobody has walked them.
summer, rise = (ndimage.zoom(ndimage.gaussian_filter(b, 0.7), 8 // CELL, order=1, grid_mode=True, mode="nearest") for b in np.load(f"{WORK}/season.npy"))
red = ndimage.zoom(ndimage.gaussian_filter(s2[0] / np.maximum(s2[1], 0.01), 0.7), 8 // CELL, order=1, grid_mode=True, mode="nearest")
wild = np.isin(cover, [C["heath"], C["rough"]])
beach = ndimage.binary_opening((cover == C["sand"]) | strewn, iterations=3)
strand = ndimage.distance_transform_edt(~beach) * CELL < 90
cover[wild & (red > 0.85) & (summer < 0.82)] = C["heath"]                  # brown in midsummer: heather
cover[wild & strand & (height < 11) & (rough < 1.6) & (red > 0.72) & (rise < 0.3)] = C["dune"]
# The top of a beach mixes marram and bare sand into the same colour as heather: photographs of Par Beach, Lower Town and Old Grimsby.
off = ndimage.distance_transform_edt(~beach) * CELL
cover[(cover == C["heath"]) & wild & (height < 9) & ((off < 22) & (rough < 1.6) | (off < 12) & (rough < 3.2))] = C["dune"]
cover[wild & (rise > 0.24) & (summer > 0.72)] = C["bracken"]
cover[(cover == C["grass"]) & (rise > 0.27) & (summer > 0.82)] = C["bracken"]   # mapped as meadow, but no field is brown in March
sea, count = ndimage.label(height > -1.6)            # the sea itself stood at about -2 m: drop its wave crests
peak = ndimage.maximum(height, sea, np.arange(count + 1))
under = (sea == 0) | (peak[sea] < -0.7)
cover[under] = 0
cover[under & (seabed > 0.6)] = C["sand"]
cover[under & (seabed <= 0.28)] = C["rock"]          # weed: the game puts it on all rock this low
cover[under & (seabed > 0.28) & (seabed <= 0.6)] = C["weedy"]

for a in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ground_traced.json")))["areas"]:
    cover[burn([Polygon([(x, -z) for x, z in a["ring"]])]) & ((cover != C["rock"]) | (a.get("over_rock", a["kind"] in ("shingle", "paved", "sand", "wood"))))] = C[a["kind"]]

# The game bares any wild ground this low to the rock, as on a shore. Behind a bank it is pasture.
cover[hollow & np.isin(cover, [C[k] for k in ("rough", "grass", "heath", "bracken", "dune", "rock")])] = C["field"]

# Colour: each class takes its share from the satellite pixels it fills most.
total, weight = np.zeros((3, n, n), "f4"), np.zeros((n, n), "f4")
k = 8 // CELL
means = {}
for name, i in C.items():
    if not i:
        continue
    m = np.isin(cover, (i, C["weedy"])) if name == "sand" else cover == i
    if not m.any() or name == "weedy":
        continue
    share = (m & (height > 1)).reshape(n // k, k, n // k, k).mean((1, 3)).astype("f4")
    broad = ndimage.uniform_filter(share, 5)
    share = ndimage.uniform_filter(share, 3) ** 4 * (share > 0)    # the pixel's neighbours count too: it is 10 m wide
    if name == "grass":
        share *= broad > 0.7                        # a lawn between roofs and a beach takes the colour of grass, not of what is round it
    pure = share > 0.6
    mean = np.median(s2[:, pure if pure.sum() > 20 else share > 0], 1)
    means[name] = mean.round(3).tolist()
    wsum = ndimage.gaussian_filter(share, 1.6) + 1e-9
    trust = np.clip(wsum / 0.12, 0, 1)
    for band in range(3):
        c = ndimage.gaussian_filter(s2[band] * share, 1.6) / wsum * trust + mean[band] * (1 - trust)
        total[band][m] = ndimage.zoom(c, k, order=1, grid_mode=True, mode="nearest")[m]
# A town garden's pixels are half roof and street: mostly the colour of grass, darker for its shrubs.
g = cover == C["garden"]
for band in range(3):
    total[band][g] = 0.25 * total[band][g] + 0.75 * 0.85 * means["grass"][band]
print({a: b for a, b in means.items()})
print({name: int((cover == i).sum()) for name, i in C.items()})
near = ndimage.distance_transform_edt(cover == 0, return_distances=False, return_indices=True)
albedo = total[:, near[0], near[1]]                 # carry the shore's colour out under the sea
# The passes come out dark beside a grey card: scaled so that roads and dry sand are the brightness they should be.
albedo = (albedo * np.array([1.45, 1.34, 1.26], "f4")[:, None, None] + np.array([0.018, 0.009, 0.008], "f4")[:, None, None]).clip(0, 1)
for a in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ground_traced.json")))["areas"]:
    if "colour" in a:                               # where a photograph shows it another colour than a 10 m pixel with sand in it
        soft = ndimage.gaussian_filter(burn([Polygon([(x, -z) for x, z in a["ring"]])]).astype("f4"), 0.8) * 0.8
        albedo = albedo * (1 - soft) + np.array(a["colour"], "f4")[:, None, None] * soft
srgb = np.where(albedo < 0.0031308, albedo * 12.92, 1.055 * albedo ** (1 / 2.4) - 0.055)
Image.fromarray((srgb.transpose(1, 2, 0) * 255).round().astype("u1")).save(f"{OUT}/ground.webp", quality=82, method=6)
Image.fromarray(cover).save(f"{OUT}/cover.png", optimize=True)
print({f: os.path.getsize(f"{OUT}/{f}") // 1024 for f in ("ground.webp", "cover.png")}, "KB")
