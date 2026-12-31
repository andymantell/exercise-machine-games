"""The names of the roads and lanes, from OpenStreetMap, for the photo map to write along them.

usage: roads.py FEATURES.json page/map.json page/roads.json    FEATURES.json is what tools/scenery/extract.py writes (game metres)

Each row: [name, 1 for a road or 0 for a lane, track or path, x, z, x, z, ...]. The pieces of a road are joined up where they meet.
"""
import json
import sys

FEATURES, MAP, OUT = sys.argv[1:4]
ROAD = {"primary", "secondary", "tertiary", "unclassified", "residential", "pedestrian"}


def far(p, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz or 1)))
    return ((a[0] + t * dx - p[0]) ** 2 + (a[1] + t * dz - p[1]) ** 2) ** 0.5


def thin(pts, off=1):
    if len(pts) < 3:
        return pts
    d, i = max((far(p, pts[0], pts[-1]), i) for i, p in enumerate(pts[1:-1], 1))
    return thin(pts[:i + 1], off)[:-1] + thin(pts[i:], off) if d > off else [pts[0], pts[-1]]


def joined(lines):
    lines = [list(l) for l in lines]
    near = lambda a, b: abs(a[0] - b[0]) < 0.5 and abs(a[1] - b[1]) < 0.5
    i = 0
    while i < len(lines):
        for j in range(i + 1, len(lines)):
            a, b = lines[i], lines[j]
            for p, q in ((a, b), (a, b[::-1]), (a[::-1], b), (b, a)):
                if near(p[-1], q[0]):
                    lines[i] = p + q[1:]
                    del lines[j]
                    break
            else:
                continue
            break
        else:
            i += 1
    return lines


data = json.load(open(FEATURES, encoding="utf-8"))
taken = {p["n"].lower() for p in json.load(open(MAP, encoding="utf-8"))["places"]}  # quays and slips that the map names already
roads = {}
for f in data["lines"] if isinstance(data, dict) else data:
    tags = f.get("tags") or {}
    if "highway" in tags and tags.get("name") and tags["name"].lower() not in taken and len(f.get("pts") or []) > 1:
        r = roads.setdefault(tags["name"], [0, []])
        r[0] |= tags["highway"] in ROAD
        r[1].append(f["pts"])
rows = [[name, int(big), *[round(v) for p in thin(l) for v in p]] for name, (big, ls) in sorted(roads.items()) for l in joined(ls)]
json.dump({"source": "Map data (c) OpenStreetMap contributors, ODbL", "roads": rows}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(roads), "names,", len(rows), "lines")
print(sorted(roads))
