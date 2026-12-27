"""Makes the photo map's data: every building and quay with its area, and whether it can be seen from the water.

usage: build_map.py WORKDIR DSM.tif OUT.json     (WORKDIR from tools/scenery: fetch.sh, then extract.py)

Buildings keep their OpenStreetMap id with its letter (w123), as in tools/scenery/facts.json. Metres, x east, z south.
"""
import gzip
import json
import os
import re
import sys

import contourpy
import numpy as np
import rasterio
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import polygonize
from shapely.prepared import prep

WORK, DSM, OUT = sys.argv[1:4]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
at = lambda *p: os.path.join(ROOT, *p)
F = json.load(open(f"{WORK}/features.json"))
MSL = 0.29                      # mean sea level above the survey's datum
CELL, SIZE = 2, 9000            # the grid the lines of sight run over

# Areas: key, name, island, rank (what the scenery needs first), the wanted-list numbers it answers, seeds (x, z).
# A building goes to the nearest seed on its island, except in Hugh Town, where the shoreline decides (`town`).
AREAS = [
    ("harbour", "Hugh Town harbour front", "St Mary's", 1, ["I3", "I9"], []),
    ("quay", "St Mary's Quay and Rat Island", "St Mary's", 2, ["I3"], []),
    ("higher", "Higher Town, St Martin's", "St Martin's", 3, ["I1"], [(2964, -5510), (2803, -5679)]),
    ("parbeach", "Higher Town Quay and Par Beach", "St Martin's", 4, ["I1"], [(3035, -5190), (3262, -5400)]),
    ("lower", "Lower Town, St Martin's", "St Martin's", 5, ["I2"], [(1617, -6168), (1494, -6236)]),
    ("newgrimsby", "New Grimsby", "Tresco", 6, ["I7"], [(-1056, -5122), (-1200, -5300), (-1110, -5425), (-1030, -4985)]),
    ("oldgrimsby", "Old Grimsby", "Tresco", 7, ["I6"], [(-675, -5655), (-700, -5890), (-330, -5400)]),
    ("bryher", "The Town, Bryher", "Bryher", 8, ["I5"], [(-2000, -5200), (-1870, -5240)]),
    ("conger", "Porth Conger and the Turk's Head", "St Agnes", 9, ["I4"], [(-1640, 1510)]),
    ("porthcressa", "Porthcressa front", "St Mary's", 10, [], []),
    ("oldtown", "Old Town", "St Mary's", 11, [], [(1414, -246), (1150, -60)]),
    ("porthloo", "Porthloo and Newford", "St Mary's", 12, [], [(934, -1358), (1000, -950), (1080, -1600)]),
    ("mellon", "Porthmellon", "St Mary's", 13, [], []),
    ("garrison", "The Garrison", "St Mary's", 14, [], []),
    ("bryhersouth", "Bryher church and the south", "Bryher", 15, [], [(-2050, -4700), (-2010, -4910)]),
    ("hellbay", "The Pool and Hell Bay, Bryher", "Bryher", 16, [], [(-2480, -4900)]),
    ("abbey", "Tresco Abbey and the gardens", "Tresco", 17, ["I8"], [(-475, -4282), (-730, -4150)]),
    ("abbeyfarm", "Abbey Farm shore, Tresco", "Tresco", 18, [], [(-1050, -4870)]),
    ("agneslower", "Lower Town and Periglis, St Agnes", "St Agnes", 19, [], [(-2230, 1660)]),
    ("agnesmiddle", "Middle Town and the lighthouse, St Agnes", "St Agnes", 20, [], [(-1960, 1830)]),
    ("agneshigher", "Higher Town, St Agnes", "St Agnes", 21, [], [(-1643, 1759)]),
    ("troytown", "Troy Town, St Agnes", "St Agnes", 22, [], [(-2381, 1949)]),
    ("middletown", "Middle Town, St Martin's", "St Martin's", 23, [], [(2050, -6170), (2420, -5950)]),
    ("pentle", "Borough and Pentle Bay, Tresco", "Tresco", 24, [], [(-190, -4920), (-120, -4580)]),
    ("dolphin", "Dolphin Town, Tresco", "Tresco", 25, [], [(-850, -5395)]),
    ("inner", "Hugh Town, behind the fronts", "St Mary's", 26, [], []),
    ("buzza", "Buzza, the hospital and Peninnis", "St Mary's", 27, [], [(760, -330), (930, -190), (1106, 628)]),
    ("telegraph", "Telegraph and Bar Point", "St Mary's", 28, [], [(1246, -2153), (1118, -2589), (1827, -2400), (1621, -2028)]),
    ("pelistry", "Pelistry and Holy Vale", "St Mary's", 29, [], [(2438, -1779), (2008, -1524), (2023, -1922), (2766, -1454)]),
    ("east", "Longstone, Normandy and the airport", "St Mary's", 30, [], [(2699, -1269), (1710, -1131), (2107, -617), (1534, -829), (2476, -1087), (1297, -1061)]),
    ("lights", "Lighthouses, daymark and the empty islands", "Out of the way", 31, [], []),
]
KEYS = [a[0] for a in AREAS]

wanted = {}                     # the wording of the wanted list itself, so the map and the list say one thing
for line in open(at("docs", "photos-wanted.md"), encoding="utf-8"):
    m = re.match(r"\| \[(.)\] \| (\w+) \| (.+?) \|", line)
    if m and m[1] != "x":
        wanted[m[2]] = re.sub(r"\*\*|\[(.*?)\]\(.*?\)", lambda k: k[1] or "", m[3])

lines = [f for f in F["lines"] if len(f["pts"]) > 1]
coast = [LineString(f["pts"]) for f in lines if f["tags"].get("natural") == "coastline"]
land = [p for p in polygonize(coast) if p.area > 30]
islands = [(f["tags"]["name"], prep(Polygon(f["rings"][0]).simplify(3).buffer(30, 4))) for f in F["areas"]
           if f["tags"].get("place") == "island" and f["tags"].get("name")]
shore = next(p for p in land if p.contains(Point(652, -583))).exterior


def town(p):
    """Hugh Town, split by which shore a building stands on."""
    x, z = p.x, p.y
    if not (x < 1000 and z > -930 and z < -340 or x < 125 and z > -930):
        return None
    if 125 < x < 300 and z < -690:
        return "quay"
    if x < 125:
        return "garrison"
    if x > 725:
        return "mellon" if z < -560 else None
    near = shore.interpolate(shore.project(p))
    if near.distance(p) < 62:
        return "harbour" if near.y < -560 else "porthcressa"
    return "inner" if z < -400 else None


def area(p):
    home = next((n for n, g in islands if g.contains(p)), None)
    seeds = [(np.hypot(s[0] - p.x, s[1] - p.y), a[0]) for a in AREAS if a[2] == home for s in a[5]]
    key = home == "St Mary's" and town(p) or (min(seeds)[1] if seeds else "lights")
    return "lights" if home == "St Martin's" and p.x > 3900 else key


# Lines of sight. From near the top of each building, out over the survey's surface (roofs and trees too), to someone
# sitting in a boat, eyes 1.5 m up, at mean tide, no more than 1.5 km off.
with rasterio.open(DSM) as r:
    top = r.read(1).reshape(SIZE, CELL, SIZE, CELL).max((1, 3))      # the highest of each 2 m; no data stays far below
top = np.where(top < -5000, -5, top / 100 - MSL).astype("float32")
to_grid = Affine(CELL, 0, -10000, 0, CELL, -10000)
dry = rasterize([(p, 1) for p in land], (SIZE, SIZE), transform=to_grid, dtype="uint8")
water = (dry == 0) & (top < 0)
RAYS, REACH = 48, 1500
steps = np.arange(6, REACH, CELL)
ways = np.arange(RAYS) * 2 * np.pi / RAYS


def seen(poly):
    """The share of the compass, 0 to 100, that has water this can be seen from."""
    c = poly.centroid
    r = np.sqrt(poly.area / np.pi) + 2
    x0, z0, x1, z1 = [int((v + 10000) / CELL) for v in poly.bounds]
    height = top[z0:z1 + 1, x0:x1 + 1].max() - 0.5
    d = steps + r
    i = ((c.x + np.outer(np.cos(ways), d) + 10000) / CELL).astype(int)
    j = ((c.y + np.outer(np.sin(ways), d) + 10000) / CELL).astype(int)
    slope = np.maximum.accumulate((top[j, i] - height) / d, 1)
    clear = water[j, i] & ((1.5 - height) / d >= slope) & (d > 25)
    return int(round(100 * (clear.sum(1) >= 5).mean()))


facts = json.load(open(at("tools", "scenery", "facts.json")))
known = facts["buildings"].keys() | facts["landmarks"].keys()
dm = lambda pts: [int(round(v * 10)) for p in pts for v in p]
things = {}


def add(ref, name, kind, poly):
    if ref in things:
        things[ref]["r"].append(dm(poly.simplify(0.25).exterior.coords[:-1]))
        return
    p = poly.representative_point()
    things[ref] = {"i": ref, "n": name, "k": kind, "a": KEYS.index(area(p)), "s": seen(poly), "c": [round(p.x), round(p.y)],
                   "r": [dm(poly.simplify(0.25).exterior.coords[:-1])], **({"d": 1} if ref in known else {})}


for q in json.load(open(at("public", "scenery", "quays.json")))["quays"]:
    if q.get("to") is None:
        add("quay:" + re.sub(r"[^a-z]+", "-", q["name"].lower().replace("'", "")), q["name"], "quay", Polygon([p[:2] for p in q["ring"]]).buffer(0))
for b in F["buildings"]:
    t = b["tags"]
    poly = Polygon(b["rings"][0]).buffer(0)
    if poly.geom_type != "Polygon" or poly.area < 6:
        continue
    street = " ".join(v for v in (t.get("addr:housenumber"), t.get("addr:street")) if v) if t.get("addr:housenumber") else ""
    add(b["id"], t.get("name") or t.get("addr:housename") or street, "" if t["building"] == "yes" else t["building"].replace("_", " "), poly)

# The chart: drying line (chart datum) and the 5 m depth line, from the game's own 8 m heights.
info = json.load(open(at("public", "scilly", "map.json")))
n = info["size"] // info["base"] + 1
raw = open(at("public", "scilly", "base.bin"), "rb").read()
raw = np.frombuffer(gzip.decompress(raw) if raw[:2] == b"\x1f\x8b" else raw, "uint8").astype("uint16")
heights = np.cumsum((raw[:n * n] | raw[n * n:] << 8).reshape(n, n).view("int16"), 1, dtype="int16") * info["step"]
axis = info["x0"] + np.arange(n) * info["base"], info["z0"] + np.arange(n) * info["base"]
chart = contourpy.contour_generator(*axis, heights, fill_type="OuterOffset")


def above(level):
    out = []
    for pts, cuts in zip(*chart.filled(level, 1e4)):
        rings = [pts[a:b] for a, b in zip(cuts, cuts[1:])]
        shape = Polygon(rings[0], [r for r in rings[1:] if Polygon(r).area > 1500])
        if shape.area > 600:
            shape = shape.simplify(4)
            out += [[int(round(v)) for p in r.coords[:-1] for v in p] for g in getattr(shape, "geoms", [shape]) for r in [g.exterior, *g.interiors]]
    return out


roads = [[int(f["tags"]["highway"] in ("secondary", "tertiary", "unclassified", "residential", "primary")),
          *[int(round(v)) for p in LineString(f["pts"]).simplify(1).coords for v in p]]
         for f in lines if "highway" in f["tags"] and f["tags"]["highway"] not in ("steps", "corridor")]
json.dump({
    "source": "Map data (c) OpenStreetMap contributors, ODbL. Heights: Environment Agency LiDAR, OGL v3.",
    "areas": [{"key": a[0], "name": a[1], "island": a[2], "wanted": [[w, wanted[w]] for w in a[4] if w in wanted]} for a in AREAS],
    "things": list(things.values()),
    "land": [dm(p.simplify(1).exterior.coords[:-1]) for p in land if p.area > 150],
    "dry": above(-3.2), "shoal": above(-8.2), "roads": roads,
}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
for k, a in enumerate(AREAS):
    own = [t for t in things.values() if t["a"] == k]
    print(f"{a[1]:46}{len(own):5}{sum(t['s'] >= 4 for t in own):5} seen from the water")
print(len(things), "in all,", os.path.getsize(OUT) // 1024, "KB; wanted:", list(wanted))
