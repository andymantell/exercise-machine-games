"""OpenStreetMap -> features in game metres (x east, z south of E 90000 N 10000), through OSTN15.

usage: extract.py WORKDIR   reads osm.json, ostn15.tif; writes features.json
"""
import json
import sys

import pyproj
from shapely.geometry import LineString, Polygon
from shapely.ops import polygonize, unary_union

WORK = sys.argv[1]
TO_GRID = pyproj.Transformer.from_pipeline(
    "+proj=pipeline +step +proj=unitconvert +xy_in=deg +xy_out=rad "
    f"+step +inv +proj=hgridshift +grids={WORK}/ostn15.tif "
    "+step +proj=tmerc +lat_0=49 +lon_0=-2 +k=0.9996012717 +x_0=400000 +y_0=-100000 +ellps=airy")


def local(points):
    e, n = TO_GRID.transform([p["lon"] for p in points], [p["lat"] for p in points])
    return [(round(a - 90000, 2), round(10000 - b, 2)) for a, b in zip(e, n)]


def rings(element):
    """Outer rings with their holes, as shapely polygons."""
    if element["type"] == "way":
        pts = local(element["geometry"])
        return [Polygon(pts)] if len(pts) > 3 and pts[0] == pts[-1] else []
    outer, inner = [], []
    for m in element.get("members", []):
        if m["type"] == "way" and m.get("geometry"):
            (inner if m.get("role") == "inner" else outer).append(LineString(local(m["geometry"])))
    if not outer:
        return []
    shell = unary_union(list(polygonize(unary_union(outer))))
    holes = unary_union(list(polygonize(unary_union(inner)))) if inner else Polygon()
    shape = shell.difference(holes)
    return list(getattr(shape, "geoms", [shape]))


def flat(poly):
    if not poly.is_valid:
        poly = poly.buffer(0)
    parts = [g for g in getattr(poly, "geoms", [poly]) if g.geom_type == "Polygon" and g.area > 0.5]
    return [[[list(map(float, p)) for p in r.coords[:-1]] for r in [g.exterior, *g.interiors]] for g in parts]


COVER = {"landuse", "natural", "leisure", "aeroway", "highway", "waterway", "water", "wetland"}
out = {"buildings": [], "areas": [], "lines": [], "points": []}
for el in json.load(open(f"{WORK}/osm.json"))["elements"]:
    tags = el.get("tags")
    if not tags:
        continue
    ref = el["type"][0] + str(el["id"])
    if el["type"] == "node":
        if tags.keys() & {"natural", "man_made", "seamark:type", "historic", "building", "barrier", "amenity"}:
            out["points"].append({"id": ref, "tags": tags, "p": local([el])[0]})
        continue
    if "building" in tags:
        for poly in rings(el):
            for r in flat(poly):
                out["buildings"].append({"id": ref, "tags": tags, "rings": r})
        continue
    linear = {"barrier", "man_made"} & tags.keys() or tags.get("natural") in ("tree_row", "coastline", "cliff") \
        or ("highway" in tags and tags.get("area") != "yes") or tags.get("aeroway") in ("runway", "taxiway")
    if el["type"] == "way" and linear and "landuse" not in tags:
        out["lines"].append({"id": ref, "tags": tags, "pts": local(el["geometry"])})
        if tags.keys() & {"barrier", "highway"} or tags.get("natural") == "coastline":
            continue
    if tags.keys() & (COVER | {"man_made", "place", "amenity", "tourism"}):
        for poly in rings(el):
            for r in flat(poly):
                out["areas"].append({"id": ref, "tags": tags, "rings": r})
json.dump(out, open(f"{WORK}/features.json", "w"))
print({k: len(v) for k, v in out.items()})
