"""Lines a photograph up with the land by itself, from what its file says: place, compass, lens and the hour's tide.

usage: autolineup.py PHOTO DSM.tif SHOT.json OUT [key=value ...]      writes OUT.json (the pose, `score`, and `view` for the photo map)
                                                                       and OUT.jpg (the check: pink ridges, yellow waterline)
SHOT: { "shot": as tools/photomap/read.mjs prints it, "tide": the sea's height in game metres, "horizon": about which row the sea's
edge lies on, if it shows }. It must have come from a camera with GPS, a compass and a lens. For anything else, or a photo looking nearly
straight down, use lineup.py and mark ties by hand.
Settings, for a photo that settles in the wrong place: y=40 (start near this height), height=40 (hold it there), face=130 (degrees from north, held
to 3), tip=-9 (degrees up).

The horizon fixes the tip and the roll. Then every outline of the land, and the waterline at that tide, is slid over the edges in the photo, from
several heights and headings, coarse to fine. The laser survey was flown at a very low tide, so the beach is in it down to the low water mark.
A drone's compass is up to 8 degrees out, and its height is counted from where it took off. LOOK at OUT.jpg: a high score is not proof.
"""
import json
import math
import sys

import numpy as np
import rasterio
from PIL import Image
from rasterio.windows import Window
from scipy import ndimage

PHOTO, DSM, SHOT, OUT = sys.argv[1:5]
say = {k: float(v) for k, v in (a.split("=") for a in sys.argv[5:])}
given = json.load(open(SHOT))
shot, tide = given["shot"], given["tide"]
REACH = 7000                    # m
ROUND = 6371000 / 0.87          # the earth, with the air's bending of light taken off
photo = np.array(Image.open(PHOTO).convert("RGB"))
H, W = photo.shape[:2]
soft = photo.astype("f4")
gx, gz = shot["at"]
face, tip = math.radians(say.get("face", shot["face"])), math.radians(say.get("tip", shot["tip"]))
FOCAL = shot["lens35"] * math.hypot(W, H) / 43.267 * 1.03     # px; every drone so far came out about 3% longer than it says
with rasterio.open(DSM) as r:
    c, d = max(0, int(gx) + 10000 - REACH), max(0, int(gz) + 10000 - REACH)
    raw = r.read(1, window=Window(c, d, min(r.width - c, 2 * REACH), min(r.height - d, 2 * REACH))).astype("f4")
X0, Z0 = c - 10000, d - 10000
top = np.maximum(np.where(raw < -30000, -3, raw / 100 - 0.29), tide)
CEILING = float(top.max()) + 1


def turn(p):
    return [f(a) for a in p[3:6] for f in (math.sin, math.cos)]


def project(p, X, Y, Z):
    sy, cy, sp, cp, sr, cr = turn(p)
    dx, dz = X - p[0], Z - p[2]
    dy = Y - (dx * dx + dz * dz) / (2 * ROUND) - p[1]
    ahead, u = dx * sy - dz * cy, dx * cy + dz * sy
    deep, v = ahead * cp + dy * sp, -ahead * sp + dy * cp
    deep = np.where(deep < 1, np.nan, deep)
    return W / 2 + p[6] * (u * cr + v * sr) / deep, H / 2 - p[6] * (v * cr - u * sr) / deep


def height(X, Z):
    return top[np.floor(Z - Z0).astype(int).clip(0, top.shape[0] - 1), np.floor(X - X0).astype(int).clip(0, top.shape[1] - 1)]


def look(p, step):
    """How far off the land or sea is at each pixel, and where."""
    sy, cy, sp, cp, sr, cr = turn(p)
    a, b = np.meshgrid(np.arange(0, W, step) + 0.5 - W / 2, H / 2 - np.arange(0, H, step) - 0.5)
    u, v = a * cr - b * sr, a * sr + b * cr
    ahead, up = p[6] * cp - v * sp, p[6] * sp + v * cp
    dx, dz = ahead * sy + u * cy, -ahead * cy + u * sy
    long = np.sqrt(dx * dx + dz * dz + up * up)
    x, z, s = (dx / long).ravel(), (dz / long).ravel(), (up / long).ravel()
    far = np.full(a.size, np.nan)
    t = np.where((p[1] > CEILING) & (s < 0), (CEILING - p[1]) / np.minimum(s, -1e-9), 2.0)
    live = np.flatnonzero(t < REACH)
    x, z, s, t = x[live], z[live], s[live], t[live]
    while live.size:
        ground = height(p[0] + x * t, p[2] + z * t) - t * t / (2 * ROUND)
        y = p[1] + s * t
        hit = y <= ground
        far[live[hit]] = t[hit]
        t = t + np.clip(np.maximum(t * 0.0025, (y - ground) * 0.25), 0.35, 40)
        go = ~hit & (t < REACH) & ((y < CEILING) | (s < 0))
        live, x, z, s, t = live[go], x[go], z[go], s[go], t[go]
    far = far.reshape(a.shape)
    return far, p[0] + dx / long * far, p[2] + dz / long * far


def outline(p, step, most=10 ** 9):
    """Points seen where the land stands before something further (last column 1), and along the sea's edge (0)."""
    far, X, Z = look(p, step)
    wet = np.isfinite(far) & (height(np.nan_to_num(X), np.nan_to_num(Z)) <= tide + 0.02)
    wet = ndimage.median_filter(wet.astype("u1"), 3).astype(bool)
    log = np.log(np.nan_to_num(far, nan=9e4))
    ridge = (log[:-1] - log[1:]) > np.where(far[1:] > 150, 0.25, 0.35)
    j, i = np.nonzero(ridge)
    land = np.c_[X[j + 1, i], height(np.nan_to_num(X[j + 1, i]), np.nan_to_num(Z[j + 1, i])), Z[j + 1, i], np.ones(len(j))]
    j, i = np.nonzero((wet[:-1] != wet[1:]) & ~ridge & np.isfinite(far[:-1]) & (ndimage.uniform_filter(wet.astype("f4"), 5)[:-1] > 0.2))
    sea = np.c_[(X[j, i] + X[j + 1, i]) / 2, np.full(len(j), tide), (Z[j, i] + Z[j + 1, i]) / 2, np.zeros(len(j))]
    P = np.r_[land, sea]
    P = P[np.isfinite(P).all(1)]
    P = P[np.hypot(P[:, 0] - p[0], P[:, 2] - p[2]) < 0.93 * REACH]
    return P[rng.choice(len(P), most, False)] if len(P) > most else P


def edges(s):
    g = [ndimage.gaussian_filter(soft[..., k], s) for k in range(3)]
    e = np.sqrt(sum(ndimage.sobel(q, 0) ** 2 + ndimage.sobel(q, 1) ** 2 for q in g)) / 8
    return np.minimum(e / (ndimage.uniform_filter(e, 61) + 2), 4)


def horizon(row):
    """The sea's edge near this row, as (slope, height at the left): the line most columns agree on."""
    dy = np.abs(np.diff(ndimage.gaussian_filter(soft, (1, 6, 0)), axis=0)).sum(2)
    lo, xs = max(row - 16, 0), np.arange(20, W - 20, 8)
    ys = lo + dy[lo:lo + 33, xs].argmax(0) + 1.0
    pick, most, keep = np.random.RandomState(3), 0, None
    for _ in range(3000):
        i, j = pick.choice(len(xs), 2, False)
        if abs(xs[i] - xs[j]) < W * 0.18:
            continue
        m = (ys[i] - ys[j]) / (xs[i] - xs[j])
        on = np.abs(ys - m * xs - (ys[i] - m * xs[i])) < 1.2
        if abs(m) < 0.02 and on.sum() > most:
            most, keep = on.sum(), on
    print(f"horizon: {most} of {len(xs)} columns agree")
    return np.polyfit(xs[keep], ys[keep], 1)


rng = np.random.RandomState(0)
line = horizon(int(given["horizon"])) if given.get("horizon") else None
EDGES = {s: edges(s) for s in (6, 3, 1.5)}


def level(p):
    """The same pose with its tip and roll taken from the horizon."""
    if line is None:
        return p
    p = p.copy()
    p[5] = math.atan(line[0])
    p[4] = math.atan((line[0] * W / 2 + line[1] - H / 2) * math.cos(p[5]) / p[6]) - math.sqrt(2 * max(p[1] - tide, 1) / ROUND)
    return p


def score(p, P, s):
    """How strong the photo's edges are along the outline, less a little for straying from what the file says."""
    u, v = project(p, P[:, 0], P[:, 1], P[:, 2])
    on = (u > 2) & (u < W - 3) & (v > 2) & (v < H - 3)
    if on.sum() < len(P) * 0.35 or not p[1] > tide + 3:
        return -9
    off = ((p[0] - gx) / 4) ** 2 + ((p[2] - gz) / 4) ** 2 + ((p[6] / FOCAL - 1) / 0.02) ** 2 + (math.degrees(p[3] - face) / 15) ** 2
    if line is None:
        off += math.degrees(p[4] - tip) ** 2 + (math.degrees(p[5]) / 0.4) ** 2
    if "height" in say:
        off += ((p[1] - say["height"]) / 1.2) ** 2
    return ndimage.map_coordinates(EDGES[s], [v[on], u[on]], order=1).sum() / len(P) - 0.03 * off


def climb(best, P, s, tries, stride):
    for _ in range(tries):
        q = level(best[1] + rng.normal(size=7) * STEP * stride * rng.choice([1, 0.3]))
        got = score(q, P, s)
        if got > best[0]:
            best = (got, q)
    return best


free = line is None
STEP = np.array([5, 3, 5, math.radians(1.2), math.radians(0.8) * free, math.radians(0.5) * free, FOCAL * 0.012])
if "height" in say or "y" in say:
    mid = say.get("height", say.get("y"))
    heights = mid + np.array([-1.5, 0, 1.5]) * (1 if "height" in say else 2)
else:
    heights = np.arange(max(shot["up"] - 10, 6), shot["up"] + 52, 4.0)
starts = []
for y in heights:
    p = level(np.array([gx, y, gz, face, tip, 0, FOCAL]))
    P = outline(p, 6, 900)
    if len(P) < 30:
        continue
    wide = 3 if "face" in say else 10
    turned = [p + np.eye(7)[3] * a for a in np.radians(np.arange(-wide, wide + 0.1, 0.25))]
    starts.append(climb(max(((score(q, P, 6), q) for q in turned), key=lambda b: b[0]), P, 6, 500, 0.4))
if not starts:
    sys.exit("too little of the land shows: use lineup.py")
ends = []
for _, p in sorted(starts, key=lambda b: -b[0])[:5]:
    for s, tries, stride in ((6, 300, 0.5), (6, 300, 0.4), (3, 400, 0.3), (3, 300, 0.2), (1.5, 300, 0.1)):
        P = outline(p, 4, 2500)
        p = climb((score(p, P, s), p), P, s, tries, stride)[1]
    ends.append((score(p, outline(p, 3), 1.5), p))
    print(f"{ends[-1][0]:.3f}  eye {p[:3].round(1).tolist()}  face {math.degrees(p[3]):.1f}  focal {p[6]:.0f} px")
best, p = max(ends, key=lambda b: b[0])

P = outline(p, 1)
u, v = project(p, P[:, 0], P[:, 1], P[:, 2])
on = (u > 1) & (u < W - 2) & (v > 1) & (v < H - 2)
for colour, kind in (((255, 0, 200), 1), ((255, 220, 0), 0)):
    mark = np.zeros((H, W), bool)
    mark[v[on & (P[:, 3] == kind)].astype(int), u[on & (P[:, 3] == kind)].astype(int)] = True
    photo[ndimage.binary_dilation(mark)] = colour
Image.fromarray(photo).save(OUT + ".jpg", quality=88)
p[4] = np.clip(p[4], -math.radians(89.8), math.radians(89.8))   # fitted a hair past straight down, `view` would come out turned right round
sy, cy, sp, cp, *_ = turn(p)
eye = [*p[:3], p[0] + 200 * cp * sy, p[1] + 200 * sp, p[2] - 200 * cp * cy]
json.dump({"pose": p.tolist(), "score": best, "view": {"by": "claude", "eye": np.round(eye, 2).tolist(), "angle": round(2 * math.degrees(math.atan(H / 2 / p[6])), 2)}},
          open(OUT + ".json", "w"))
