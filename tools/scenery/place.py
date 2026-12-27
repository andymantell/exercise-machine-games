"""Puts every mapped building on the ground with a roof fitted to the LiDAR, and packs it for the game.

usage: place.py WORKDIR DTM.tif DSM.tif OUT.json
The rasters are centimetres above the St Mary's Ordnance Datum; mean sea level is 0.29 m above it (tools/scilly).

A row: [id, from, to, x, z, base, foot, wall, cover, openings, stacks, outline, blocks]
  x, z, base, foot, outline and block lengths in decimetres; from/to are years (0 = not known);
  stacks: x, z, top, kind (0 granite, 1 brick, 2 as the walls) each; blocks: x, z, angle in milliradians, l, w,
  roof (0 flat, 1 gable, 2 hip, 3 lean-to), quarter turns, eave, ridge each.
"""
import json
import os
import re
import sys

import numpy as np
import rasterio
from shapely import contains_xy
from shapely.affinity import translate
from shapely.geometry import Point, Polygon

from blocks import ROOFS, fit, split

WORK, DTM, DSM, OUT = sys.argv[1:5]
HERE = os.path.dirname(os.path.abspath(__file__))
DATUM = -0.29
facts = json.load(open(f"{HERE}/facts.json"))


class Raster:
    def __init__(self, path):
        with rasterio.open(path) as r:
            self.a, self.t, self.none = r.read(1), r.transform, r.nodata

    def at(self, x, z):
        """Nearest cell to game coordinates."""
        i = np.floor((np.asarray(x) + 90000 - self.t.c) / self.t.a).astype(int)
        j = np.floor((10000 - np.asarray(z) - self.t.f) / self.t.e).astype(int)
        ok = (i >= 0) & (j >= 0) & (i < self.a.shape[1]) & (j < self.a.shape[0])
        out = np.full(np.shape(i), np.nan, "f4")
        cm = self.a[j[ok], i[ok]]
        out[ok] = np.where(cm == self.none, np.nan, cm / 100 + DATUM)
        return out


dtm, dsm = Raster(DTM), Raster(DSM)
listed = []
for f in json.load(open(f"{WORK}/listed.json"))["features"]:
    g = f["geometry"]
    x, y = (g["x"], g["y"]) if "x" in g else g["points"][0]
    listed.append((x - 90000, 10000 - y, f["attributes"]["Name"].title()))

def height_over(x, z):
    h = dsm.at(x, z) - dtm.at(x, z)
    return np.where(np.isfinite(h), h.clip(0, 4), 0)


STEPS = np.arange(-2, 2.1, 0.5)


def offset(poly):
    """How far the mapped outline sits from the building the LiDAR saw (dx, dz), or None if it saw none."""
    if poly.area < 40:
        return None
    ring = poly.buffer(2)
    x0, z0, x1, z1 = ring.bounds
    x, z = (g.ravel() for g in np.meshgrid(np.arange(x0, x1, 1.0), np.arange(z0, z1, 1.0)))
    inside = contains_xy(poly, x, z)
    out = contains_xy(ring, x, z) & ~inside
    if inside.sum() < 12:
        return None
    score = {(a, b): height_over(x[inside] + a, z[inside] + b).mean() - height_over(x[out] + a, z[out] + b).mean()
             for a in STEPS for b in STEPS}
    best = max(score, key=score.get)
    return best if score[best] > 1 else None


HOUSE = {"house", "terrace", "residential", "detached", "apartments", "hotel", "bungalow"}
SHED = {"hut", "shed", "garage", "garages", "barn", "farm_auxiliary", "warehouse", "industrial", "hangar", "boathouse", "storage_tank"}
HALL = {"retail", "public", "office", "school", "hospital"}


def looks(tags, area, tall, old, x, z):
    """Wall, roof covering and openings. Only facts.json holds what a source or a photograph shows; the rest is
    by rule from the building's use and size, and so is estimated."""
    kind = tags.get("building")
    r = abs(np.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1
    if kind == "greenhouse":
        return "glass", "glass", 0
    if kind in SHED or (kind == "yes" and area < 24):
        return ("granite" if r < 0.35 else "timber" if r < 0.6 else "render"), ("sheet" if r < 0.45 else "pantile" if r < 0.62 else "slate"), 2
    if kind in HALL:
        return ("granite" if r < 0.5 else "render"), "slate", 3
    if old:
        return ("granite" if r < 0.7 else "limewash"), ("scantle" if r < 0.5 else "slate"), 1
    if area < 45:
        return ("granite" if r < 0.5 else "render"), ("slate" if r < 0.6 else "pantile"), 2
    wall = "granite" if r < 0.34 else "limewash" if r < 0.5 else "render" if r < 0.86 else "cream"
    return wall, ("slate" if r < 0.62 else "asbestos" if r < 0.9 else "scantle"), 1


rows, stats = [], {k: 0 for k in ("measured", "guessed", "skipped", "chimneys")}
errors, roofs = [], {r: 0 for r in ROOFS}
dm = lambda v: int(round(v * 10))
buildings = json.load(open(f"{WORK}/features.json"))["buildings"]
found = [(Polygon(b["rings"][0]).centroid, offset(Polygon(b["rings"][0]).buffer(0))) for b in buildings]
known = np.array([(c.x, c.y, *o) for c, o in found if o])
for b, (centre, own) in zip(buildings, found):
    ref, tags = b["id"], b["tags"]
    fact = facts["buildings"].get(ref, {})
    if fact.get("skip") or tags.get("building") in ("tent",) or ref in facts["landmarks"]:
        stats["skipped"] += 1
        continue
    poly = Polygon(b["rings"][0]).buffer(0)
    if poly.geom_type != "Polygon" or poly.area < 3:
        stats["skipped"] += 1
        continue
    near = known[np.hypot(known[:, 0] - centre.x, known[:, 1] - centre.y) < 150]
    move = np.median(near[:, 2:4], 0) if len(near) > 4 else np.median(known[:, 2:4], 0)
    poly = translate(poly.simplify(0.15), *move)      # neighbours move together, so terraces stay joined
    own = np.array(own) - move if own and np.hypot(*(np.array(own) - move)) < 1.6 else np.zeros(2)
    ring = np.array(poly.exterior.coords[:-1])
    x0, z0, x1, z1 = poly.bounds
    around = np.array(poly.buffer(1.5).exterior.coords)
    ground = dtm.at(around[:, 0], around[:, 1])
    ground = ground[np.isfinite(ground)]
    if not len(ground):
        stats["skipped"] += 1
        continue
    foot, base = float(ground.min()), float(np.median(ground))
    angle, (ox, oz), rects = split(poly)
    ca, sa = np.cos(angle), np.sin(angle)
    blocks, samples = [], []
    old = any(poly.distance(Point(x, z)) < 3 for x, z, _ in listed)
    measured = False
    if not rects:
        stats["skipped"] += 1
        continue
    for rx0, rz0, rx1, rz1 in rects:
        length, width = rx1 - rx0, rz1 - rz0
        gx, gz = np.meshgrid(np.arange(np.floor(x0) + 0.5, x1 + 1), np.arange(np.floor(z0) + 0.5, z1 + 1))
        gx, gz = gx.ravel(), gz.ravel()
        dx, dz = gx - ox, gz - oz                      # into the footprint's frame, then the block's
        mu, mv = (rx0 + rx1) / 2 - ox, (rz0 + rz1) / 2 - oz
        u, v = dx * ca + dz * sa - mu, -dx * sa + dz * ca - mv
        inset = 0.35 if min(length, width) > 3 else 0.1
        keep = (np.abs(u) < length / 2 - inset) & (np.abs(v) < width / 2 - inset)
        h = dsm.at(gx[keep] + own[0], gz[keep] + own[1]) - base
        good = np.isfinite(h)
        roof = fit(u[keep][good], v[keep][good], h[good], length, width) if good.sum() >= 6 else None
        if roof is None or not 1.6 < roof["ridge"] < 25 or roof["eave"] < 1.2:
            turn = 0 if length >= width else 1
            half = min(length, width) / 2
            eave = 2.3 if poly.area < 45 or tags.get("building") in SHED else 4.6 if tags.get("building") in HOUSE else 2.8
            roof = dict(roof="gable", turn=turn, eave=eave, ridge=eave + half * 0.75, rms=None)
        else:
            measured = True
            errors.append(roof["rms"])
        if fact.get("roof"):
            roof["roof"] = fact["roof"]
        roofs[roof["roof"]] += 1
        cx, cz = ox + mu * ca - mv * sa, oz + mu * sa + mv * ca
        blocks.append((cx, cz, angle, length, width, roof))
        samples.append((gx[keep][good], gz[keep][good], h[good]))
    stats["measured" if measured else "guessed"] += 1
    tall = max(k[5]["ridge"] for k in blocks)
    wall, cover, opening = looks(tags, poly.area, tall, old, *ring[0])
    wall, cover, opening = fact.get("wall", wall), fact.get("cover", cover), fact.get("open", opening)
    # Chimneys: where the survey stands clear of the fitted roof at a gable or on the ridge; and on an old house whose
    # pots the survey's one metre grid missed, at its gable ends (every listed cottage here has end stacks).
    stacks = []
    if opening == 1 and not fact.get("nostacks"):
        for (cx, cz, a, length, width, roof), (sx, sz, sh) in zip(blocks, samples):
            if roof["roof"] not in ("gable", "hip") or min(length, width) < 3.5 or max(length, width) < 5:
                continue
            t = a + roof["turn"] * np.pi / 2
            half = (length if roof["turn"] % 2 == 0 else width) / 2
            for end in (-1, 0, 1):
                q = end * (half - 0.45)
                px, pz = cx + q * np.cos(t), cz + q * np.sin(t)
                near = np.hypot(sx - px, sz - pz) < 1.3
                rise = sh[near].max() - roof["ridge"] if near.any() else -9
                if 0.35 < rise < 2.5 or (end and old and len(stacks) < 2):
                    if all(np.hypot(px - s[0], pz - s[1]) > 2 for s in stacks):
                        stacks.append((px, pz, roof["ridge"] + (max(rise, 0.8) if rise < 2.5 else 0.9), 0 if old or wall == "granite" else 2))
            if len(stacks) >= 4:
                break
    stats["chimneys"] += len(stacks)
    X, Z = dm(ring[0][0]), dm(ring[0][1])
    rows.append([
        int(re.sub(r"\D", "", ref)), fact.get("from", 0), fact.get("to", 0), X, Z, dm(base), dm(foot) - 3, wall, cover, opening,
        [v for s in stacks for v in (dm(s[0]) - X, dm(s[1]) - Z, dm(s[2]), s[3])],
        [v for p in ring for v in (dm(p[0]) - X, dm(p[1]) - Z)],
        [v for cx, cz, a, l, w, r in blocks for v in
         (dm(cx) - X, dm(cz) - Z, int(round(a * 1000)), dm(l), dm(w), ROOFS.index(r["roof"]), r["turn"], dm(r["eave"]), dm(r["ridge"]))],
    ])
json.dump({"source": "Footprints (c) OpenStreetMap contributors, ODbL. Heights: Environment Agency LiDAR, OGL v3.", "buildings": rows},
          open(OUT, "w"), separators=(",", ":"))
print(len(rows), stats, roofs, "roof fit rms", np.percentile(errors, [10, 50, 90]).round(2) if errors else None, os.path.getsize(OUT) // 1024, "KB")
