"""Walls: field walls, sea walls and the Garrison's, off OpenStreetMap, with their heights off the LiDAR.

usage: walls.py WORKDIR DTM.tif DSM.tif QUAYS.json OUT.json
A wall is [kind, x, z, top, foot, width, ...], five numbers a post, in decimetres; kind 0 field, 1 faced (sea wall,
retaining wall, fortress), where the land behind is higher than in front. A faced wall stands where the slope the
survey drew across it has reached the bottom, so that its face is in front of the land.
"""
import json
import sys

import numpy as np
import rasterio
from shapely import contains_xy, prepare
from shapely.geometry import LineString, Polygon
from shapely.ops import unary_union

WORK, DTM, DSM, QUAYS, OUT = sys.argv[1:6]
load = lambda p: rasterio.open(p).read(1).astype("f4") / 100 - 0.29
ground, surface = load(DTM), load(DSM)

# Sea walls the map lacks, traced by eye on the LiDAR.
MORE = [
    [(412, -591), (440, -599.5), (480, -611.5), (492, -611), (505, -620), (530, -630), (550, -642), (570, -654), (588, -669), (600, -686), (605, -701), (607, -715)],  # Town Beach
]

# Field walls read off photographs, as they are written: 0, then x, z, top, foot, width (decimetres) a post.
READ = [[0, 14650, -61813, 54, 40, 6, 14690, -61797, 64, 48, 6, 14750, -61796, 69, 54, 6, 14810, -61796, 73, 58, 6]]  # up the side of Lower Town Quay's head, with the lifebuoy on it (P78)

# Stretches the survey drew where there is none: (x0, z0, x1, z1) in decimetres; a wall is opened between the posts that fall inside.
OPEN = [(-9265, -53560, -9055, -53315)]  # behind Dolphin House, Tresco, and across its drive: made/dolphinhouse.js builds its own (P1206)
MODELLED = [(18955, -60530)]  # where a wall starts (dm) that stands as boulders in src/scenery/close.js: west of St Martin's campsite
BY_HAND = ("w1329040092", "w1329040093", "w1329040094",  # the ruin by the Daymark: landmarks.js
           "w992434227", "w992434228",  # the garden of the Customs House: made/townbeach.js
           "w991175110",  # the gate pier of the quay: made/westfront.js
           "w992434144", "w992434145", "w992434146",  # the garden wall on Hugh Street: made/hughstreet.js
           "w1337986816", "w1337986836")  # the boulders by the telephone box at Middle Town, St Martin's: src/scenery/close.js; one lost in the bushes over Campsite beach (P1021)


def at(a, x, z):
    """Heights between the metre squares, bilinear."""
    u, v = np.asarray(x) + 10000 - 0.5, np.asarray(z) + 10000 - 0.5
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    s, t = u - i, v - j
    return (a[j, i] * (1 - s) + a[j, i + 1] * s) * (1 - t) + (a[j + 1, i] * (1 - s) + a[j + 1, i + 1] * s) * t


def posts(line, step):
    out = []
    for (x0, z0), (x1, z1) in zip(line, line[1:]):
        n = max(1, int(np.ceil(np.hypot(x1 - x0, z1 - z0) / step)))
        out += [(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n) for i in range(n)]
    return np.array(out + [line[-1]], float)


def smooth(v, k=2, f=np.median):
    return np.array([f(v[max(0, i - k):i + k + 1]) for i in range(len(v))])


def thin(P, tol):
    """Leaves out posts that lie on the line between those kept (all five numbers, scaled by tol)."""
    keep, todo = {0, len(P) - 1}, [(0, len(P) - 1)]
    s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P[:, :2], axis=0).T))])
    while todo:
        a, b = todo.pop()
        if b - a < 2:
            continue
        t = ((s[a + 1:b] - s[a]) / max(1e-6, s[b] - s[a]))[:, None]
        off = np.abs(P[a + 1:b] - P[a] - (P[b] - P[a]) * t) / tol
        k = int(off.max(1).argmax())
        if off.max() > 1:
            keep.add(a + 1 + k)
            todo += [(a, a + 1 + k), (a + 1 + k, b)]
    return P[sorted(keep)]


features = json.load(open(f"{WORK}/features.json"))
solid = [Polygon(f["rings"][0]).buffer(0.2) for f in features["buildings"] if len(f.get("rings") or [[]]) and len(f["rings"][0]) > 3]
solid += [Polygon([p[:2] for p in q["ring"]]).buffer(1.5) for q in json.load(open(QUAYS))["quays"]]
solid = unary_union([g.buffer(0) for g in solid])
prepare(solid)

T = np.arange(-6, 6.01, 0.5)
walls, count = [], [0, 0]


def build(line, faced):
    P = posts(line, 2.5)
    D = np.gradient(P, axis=0)
    D /= np.maximum(1e-6, np.hypot(*D.T))[:, None]
    N = np.stack([-D[:, 1], D[:, 0]], 1)
    X, Z = P[:, :1] + N[:, :1] * T, P[:, 1:] + N[:, 1:] * T
    G, S = at(ground, X, Z), at(surface, X, Z)
    near = np.abs(T) <= 1.2
    left, right = np.median(G[:, (T <= -2) & (T >= -3.5)], 1), np.median(G[:, (T >= 2) & (T <= 3.5)], 1)
    crest = smooth(S[:, near].max(1))
    if not faced:
        base = np.maximum(at(ground, *P.T), (left + right) / 2)
        h = crest - base
        h = smooth(np.where((h > 0.5) & (h < 2.4), h, 1.15), 3)
        rows = np.stack([P[:, 0], P[:, 1], base + h, np.minimum(np.minimum(left, right), base) - 0.4, np.full(len(P), 0.55)], 1)
    else:
        side = 1 if np.median(right - left) < 0 else -1  # the low side
        prof = G if side > 0 else G[:, ::-1]
        out = T >= -1
        q = T[out]
        prof = prof[:, out]
        low = np.array([p[q <= 5].min() for p in prof])
        low = np.maximum(low, prof[:, (q >= 3) & (q <= 4)].mean(1) - 1.0)
        toe = np.array([q[np.argmax(p <= l + 0.35)] for p, l in zip(prof, low)])
        toe = np.clip(smooth(toe, 3), 0.3, 4)
        high = np.maximum(left, right)
        top = np.maximum(crest, high + 0.1)
        top = smooth(np.minimum(top, high + 1.6), 3)
        inner = -0.7
        mid, w = (toe + inner) / 2, toe - inner
        C = P + N * (side * mid)[:, None]
        rows = np.stack([C[:, 0], C[:, 1], top, low - 1.2, w], 1)
        # what looks out to the low side is on the right of the way it runs
        if side < 0:
            rows = rows[::-1]
    clear = ~contains_xy(solid, P[:, 0], P[:, 1])
    if faced and side < 0:
        clear = clear[::-1]
    i = 0
    while i < len(rows):
        j = i
        while j < len(rows) and clear[j]:
            j += 1
        if j - i > 1:
            r = thin(rows[i:j], np.array([0.15, 0.15, 0.18, 0.4, 0.4]))
            walls.append([int(faced)] + [int(round(v * 10)) for v in r.ravel()])
            count[faced] += len(r)
        i = j + 1


for f in features["lines"]:
    kind, line = f["tags"].get("barrier"), f["pts"]
    if len(line) < 2 or LineString(line).length < 4 or f.get("id") in BY_HAND:
        continue
    if kind == "wall":
        build(line, 0)
    elif kind in ("retaining_wall", "city_wall"):
        build(line, 1)
for line in MORE:
    build(line, 1)
walls = [w for w in walls if tuple(w[1:3]) not in MODELLED] + READ
for box in OPEN:
    x0, z0, x1, z1 = box
    out = []
    for w in walls:
        posts, run = [w[i : i + 5] for i in range(1, len(w), 5)], []
        for q in posts + [None]:
            if q and not (x0 < q[0] < x1 and z0 < q[1] < z1):
                run.append(q)
            elif run:
                if len(run) > 1 or len(posts) == 1:
                    out.append([w[0]] + [v for r in run for v in r])
                run = []
    walls = out
json.dump({"source": "Lines (c) OpenStreetMap contributors, ODbL. Heights: Environment Agency LiDAR, OGL v3.", "walls": walls}, open(OUT, "w"), separators=(",", ":"))
print(len(walls), "walls,", count, "posts")
