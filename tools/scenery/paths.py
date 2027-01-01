"""Roads and footpaths, off OpenStreetMap, and off photographs where one has been lined up with the land and traced.

usage: paths.py WORKDIR OUTDIR   writes paths.json; after cover.py
A path is [kind, half its width, x, z, x, z, ...] in decimetres. kind 0 trodden earth and turf, 1 pale granite gravel,
2 made up (concrete, paving), 3 tarmac, 4 a track of two ruts with turf between, 5 bare sand through the dunes,
6 a lane of pale concrete with crisp edges (St Martin's), 10 a yard of it with square ends, 7 as 4, but the ruts worn down to pale sand. By hand only: 11 brown earth trodden bare, 12 the same with turf along its middle (kind 11 and 12 end round), 13 the grey-brown sand and grit of a boatyard.
"""
import json
import os
import sys

import numpy as np
from PIL import Image
from shapely.geometry import LineString, MultiLineString, Point, Polygon
from shapely.ops import unary_union

from cover_grid import CELL, CLASSES, X0, Z0

WORK, OUT = sys.argv[1:3]
SURFACES = {1: ("gravel", "fine_gravel", "compacted"), 2: ("asphalt", "concrete", "paving_stones", "cobblestone", "sett", "unhewn_cobblestone", "stone")}
HALF = {"path": 0.45, "footway": 0.55, "steps": 0.6, "bridleway": 0.8, "cycleway": 0.8}  # m, by eye: hardly any have a width on the map
# Roads: half their width, by eye on the aerial photographs. The map seldom says what they are made of: St Mary's are tarmac, and the
# lanes of the other islands show pale in the photographs of Bryher and St Agnes.
ROADS = {"primary": 2.6, "tertiary": 2.4, "residential": 2.2, "unclassified": 1.8, "service": 1.7, "pedestrian": 1.7, "track": 1.3}
st_marys = lambda x, z: x > -400 and z > -3700
# St Martin's roads are one vehicle wide, of concrete, in every photograph of them from 1972 to 2019.
st_martins = lambda x, z: x > 1000 and z < -4300
# but some are narrower: a point on the lane, and half its width there. The lane below Churchtown Farm is 1.8 to 2.0 m of concrete between two walls 4 m apart (P1437, and the walls in the laser survey).
NARROW = [((2849.5, -5573.9), 1.1)]
cover = np.array(Image.open(f"{OUT}/cover.png"))
town = [CLASSES.index(c) for c in ("paved", "garden")]
traced = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "paths_traced.json")))["photos"]

# Where a photograph shows the ground, it is right about what is there and what is not; next to a traced path, the map's is the same one.
known = unary_union([Polygon(p["seen"]) for p in traced] + [LineString(t["line"]).buffer(7) for p in traced for t in p["paths"]])
roads = unary_union([LineString(t["line"]).buffer(8) for p in traced if p.get("roads") for t in p["paths"]])  # where it shows the roads too
shown = unary_union([Polygon(p["seen"]) for p in traced if p.get("roads")])  # and the ground whose tracks it shows, all of them traced
instead = unary_union([LineString(t["line"]).buffer(6, cap_style="flat") for p in traced for t in p["paths"] if t.get("instead")])  # what was there before the map's lane
lines = [LineString(t["line"]) for p in traced for t in p["paths"]]
rows = [[t["kind"], t["half"], LineString(t["line"])] for p in traced for t in p["paths"]]


def reach(line):
    """Ends cut short at the edge of what a photograph shows are carried on to the traced path they belong to."""
    p = list(line.coords)
    for at in (0, -1):
        end = Point(p[at])
        if known.boundary.distance(end) < 0.01:
            near = min(lines, key=end.distance)
            if near.distance(end) < 12:
                q = near.interpolate(near.project(end)).coords[0]
                p.insert(0, q) if at == 0 else p.append(q)
    return LineString(p)


for f in json.load(open(f"{WORK}/features.json"))["lines"]:
    tags = f["tags"]
    road = tags.get("highway")
    if road in ROADS and "bridge" not in tags and "tunnel" not in tags:
        kind = next((k for k, v in SURFACES.items() if tags.get("surface") in v and tags["surface"] != "asphalt"), None)
        if kind is None:
            kind = 0 if tags.get("surface") in ("dirt", "ground", "grass", "earth", "sand") else 4 if road == "track" else 2 if road == "pedestrian" else 3 if st_marys(*f["pts"][0]) else 1
        lane = road not in ("track", "pedestrian") and st_martins(*f["pts"][0])
        if lane:
            kind = 6
        rest = LineString(f["pts"]).difference(instead) if lane else LineString(f["pts"]).difference(roads.union(shown) if road == "track" else roads)
        for line in rest.geoms if isinstance(rest, MultiLineString) else [rest]:
            if line.length > 3:
                rows.append([kind, float(tags["width"]) / 2 if tags.get("width", "").replace(".", "").isdigit() else next((h for at, h in NARROW if line.distance(Point(at)) < 1.5), 1.5) if lane else ROADS[road], line])
    if tags.get("highway") not in HALF or "bridge" in tags or "tunnel" in tags:
        continue
    whole = LineString(f["pts"])
    left = whole.difference(known) if whole.intersects(known) else whole
    for line in left.geoms if isinstance(left, MultiLineString) else [left]:
        if line.is_empty or line.length < 3:
            continue
        kind = next((k for k, v in SURFACES.items() if tags.get("surface") in v), None)
        if kind is None:  # the map does not say: in a town or a garden made up, elsewhere trodden
            m = line.interpolate(0.5, normalized=True)
            kind = 2 if "surface" not in tags and cover[int((m.y - Z0) / CELL), int((m.x - X0) / CELL)] in town else 0
        rows.append([kind, float(tags["width"]) / 2 if tags.get("width", "").replace(".", "").isdigit() else HALF[tags["highway"]], reach(line) if left is not whole else line])

rows.sort(key=lambda r: r[0] != 6)  # where two meet the first shows: sand from a track stops at the concrete
out = [[k, round(h * 10), *(int(round(v * 10)) for p in line.simplify(0.25).coords for v in p)] for k, h, line in rows]
with open(f"{OUT}/paths.json", "w") as f:
    f.write('{"source":"Map data (c) OpenStreetMap contributors, ODbL","paths":[\n' + ",\n".join(json.dumps(r, separators=(",", ":")) for r in out) + "\n]}\n")
print(len(out), "paths,", sum(len(r) // 2 - 2 for r in out), "pieces,", round(sum(line.length for _, _, line in rows) / 1000), "km,", os.path.getsize(f"{OUT}/paths.json") // 1024, "KB; by kind", np.bincount([r[0] for r in out]).tolist())
