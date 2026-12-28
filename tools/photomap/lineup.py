"""Works out where a photograph was taken from, by fitting the land's outline to it.

usage: lineup.py PHOTO DSM.tif START.json OUT      writes OUT.json (the pose, and `view` for the photo map) and OUT.jpg (the check)
START: { "eye": [x, y, z], "face": degrees from north, "tip": degrees up, "lens35": 24, "ties": [[x, y, z, px, py], ...] }, game
metres and pixels. Ties are things seen for certain: the foot and top of a tower, the peaks of far islands. Four or more, near and
far. "horizon": [[px, py], ...] are points on the sea's edge, and "sure": 5 holds the eye to about 5 m of where the file's GPS put it.
Add "round": true for a panorama stitched as a spherical or cylindrical picture ("Transformation" in its file), where
a pixel is an angle (often stretched upwards to fill the frame: that is worked out too); the `view` then is only the nearest an ordinary camera comes. They need to be right to about 10 pixels: then every ridge and shore over 150 m off is matched to the edge nearest it.
Pink in OUT.jpg is our land's outline. Look at it: if it does not lie on the photo's own, the ties were wrong.
"""
import json
import math
import sys

import numpy as np
import rasterio
from PIL import Image
from rasterio.windows import Window
from scipy import ndimage
from scipy.optimize import least_squares

PHOTO, DSM, START, OUT = sys.argv[1:5]
REACH = 7000                    # m
ROUND = 6371000 / 0.87          # the earth, with the air's bending of light taken off
photo = np.array(Image.open(PHOTO).convert("RGB"))
H, W = photo.shape[:2]
start = json.load(open(START))
ties = np.array(start["ties"], float)
HORIZON = np.array(start.get("horizon", []), float)
ROUNDED = start.get("round", False)  # then "tip" is only where level lies in the picture
with rasterio.open(DSM) as r:
    c, d = max(0, int(start["eye"][0]) + 10000 - REACH), max(0, int(start["eye"][2]) + 10000 - REACH)
    top = r.read(1, window=Window(c, d, min(r.width - c, 2 * REACH), min(r.height - d, 2 * REACH))).astype("f4")
X0, Z0 = c - 10000, d - 10000
top = np.where(top < -30000, 0, np.maximum(top / 100 - 0.29, 0))


def turn(p):
    return [f(a) for a in p[3:6] for f in (math.sin, math.cos)]


def project(p, X, Y, Z):
    sy, cy, sp, cp, sr, cr = turn(p)
    dx, dz = X - p[0], Z - p[2]
    dy = Y - (dx * dx + dz * dz) / (2 * ROUND) - p[1]
    ahead, u = dx * sy - dz * cy, dx * cy + dz * sy
    if ROUNDED:
        u, v = np.arctan2(u, ahead), np.arctan2(dy, np.hypot(dx, dz)) - p[4]
        return W / 2 + p[6] * (u * cr + v * sr), H / 2 - p[6] * p[7] * (v * cr - u * sr)
    deep, v = ahead * cp + dy * sp, -ahead * sp + dy * cp
    return W / 2 + p[6] * (u * cr + v * sr) / deep, H / 2 - p[6] * (v * cr - u * sr) / deep


def look(p, step):
    """How far off the land is at each pixel, and where."""
    sy, cy, sp, cp, sr, cr = turn(p)
    a, b = np.meshgrid(np.arange(0, W, step) + 0.5 - W / 2, H / 2 - np.arange(0, H, step) - 0.5)
    b = b / p[7]
    u, v = a * cr - b * sr, a * sr + b * cr
    ahead, up = p[6] * cp - v * sp, p[6] * sp + v * cp
    if ROUNDED:
        u, v = u / p[6], v / p[6] + p[4]
        ahead, u, up = np.cos(u), np.sin(u), np.tan(v)
    dx, dz = ahead * sy + u * cy, -ahead * cy + u * sy
    flat = np.hypot(dx, dz)
    dx, dz, rise = dx / flat, dz / flat, up / flat
    far = np.full(a.size, np.nan)
    live = np.flatnonzero(rise.ravel() < 0.25)
    x, z, s, t = dx.ravel()[live], dz.ravel()[live], rise.ravel()[live], None
    t = np.where(s < 0, np.maximum(2, (p[1] - 80) / np.minimum(s, -1e-9) * -1), 2.0)      # no land is 80 m high: from a plane, start where the ray comes down to it
    while live.size:
        i, j = np.floor(p[0] + x * t - X0).astype(int), np.floor(p[2] + z * t - Z0).astype(int)
        on = (i >= 0) & (j >= 0) & (i < top.shape[1]) & (j < top.shape[0])
        g = np.where(on, top[j.clip(0, top.shape[0] - 1), i.clip(0, top.shape[1] - 1)], 0) - t * t / (2 * ROUND)
        hit = p[1] + s * t <= g
        far[live[hit]] = t[hit]
        t = t + np.clip(t * 0.0025, 0.35, 3)
        go = ~hit & (t < REACH) & ((p[1] + s * t < 80) | (s < 0))
        live, x, z, s, t = live[go], x[go], z[go], s[go], t[go]
    far = far.reshape(a.shape)
    return far, p[0] + dx * far, p[2] + dz * far


def height(X, Z):
    return top[np.floor(Z - Z0).astype(int).clip(0, top.shape[0] - 1), np.floor(X - X0).astype(int).clip(0, top.shape[1] - 1)]


def miss(p):
    u, v = project(p, *ties[:, :3].T)
    out = [u - ties[:, 3], v - ties[:, 4]]
    if len(HORIZON):
        off, way = math.sqrt(2 * ROUND * max(p[1], 1)), HORIZON[:, 0] - W / 2
        way = p[3] + (way / p[6] if ROUNDED else np.arctan(way / p[6]))
        out.append(project(p, p[0] + off * np.sin(way), 0, p[2] - off * np.cos(way))[1] - HORIZON[:, 1])
    if "sure" in start:
        out.append((np.array(p[:3]) - start["eye"]) / start["sure"])
    return np.concatenate(out)


SCALE = [10, 10, 10, 0.1, 0.1, 0.1, 100, 0.1]
stretch = lambda q: (q[7] - 1) * (1 if ROUNDED else 1e5)
focal = start["lens35"] * math.hypot(W, H) / 43.267
guess = [*start["eye"], math.radians(start["face"]), math.radians(start.get("tip", 0)), 0, focal]
p = least_squares(lambda q: miss([*q, focal, 1]), guess[:6], x_scale=SCALE[:6]).x
p = least_squares(lambda q: np.r_[miss(q), (q[6] / focal - 1) * (10 if ROUNDED else 100), stretch(q)], [*p, focal, 1], x_scale=SCALE).x  # a lens within a few per cent of what the file says
print("ties, pixels out:", miss(p).round(1).tolist())

soft = photo.astype("f4")
edge = np.sqrt(sum(ndimage.gaussian_filter1d(ndimage.gaussian_filter1d(soft[..., k], 1.2, axis=0, order=1), 1.5, axis=1) ** 2 for k in range(3)))
for reach in (10, 7, 5, 4):
    far, X, Z = look(p, 2)
    log = np.log(np.nan_to_num(far, nan=9e4))
    j, i = np.nonzero(log[:-1] - log[1:] > 0.25)
    X, Z, off = X[j + 1, i], Z[j + 1, i], far[j + 1, i]
    Y = height(X, Z)
    k = (off > 150) & (Y > 1)
    X, Y, Z = X[k], Y[k], Z[k]
    u, v = project(p, X, Y, Z)
    tries = v + np.arange(-reach, reach + 0.1, 0.5)[:, None]
    s = ndimage.map_coordinates(edge, [tries - 0.5, np.broadcast_to(u - 0.5, tries.shape)], order=1) - 0.3 * np.abs(tries - v)
    best = s.argmax(0)
    k = (s.max(0) > 6) & (best > 0) & (best < len(tries) - 1) & (u > 2) & (u < W - 2)
    X, Y, Z, to = X[k], Y[k], Z[k], tries[best, np.arange(len(u))][k]
    if len(to) < 100:
        print("too little of the land's outline found: ties only")
        break
    p = least_squares(lambda q: np.r_[(project(q, X, Y, Z)[1] - to) * math.sqrt(60 / len(to)), miss(q) * 0.7, stretch(q)], p, x_scale=SCALE, loss="soft_l1").x
    print(len(to), "points of outline, half within", np.median(np.abs(project(p, X, Y, Z)[1] - to)).round(2), "pixels")

far = look(p, 1)[0]
log = np.log(np.nan_to_num(far, nan=9000))
line = (np.abs(np.diff(log, axis=0, prepend=log[:1])) > 0.06) & (far < REACH * 0.92)
check = photo.copy()
check[ndimage.binary_dilation(line)] = (255, 0, 200)
Image.fromarray(check).save(f"{OUT}.jpg", quality=88)
p[4] = np.clip(p[4], -math.radians(89.8), math.radians(89.8))   # fitted a hair past straight down, `view` would come out turned right round
sy, cy, sp, cp, *_ = turn(p)
eye = [*p[:3], p[0] + 200 * cp * sy, p[1] + 200 * sp, p[2] - 200 * cp * cy]
pose = {"eye": np.round(p[:3], 2).tolist(), "face": round(math.degrees(p[3]), 3), "tip": round(math.degrees(p[4]), 3), "roll": round(math.degrees(p[5]), 3), "focal": round(p[6], 1), "stretch": round(p[7], 3),
        "view": {"by": "claude", "eye": np.round(eye, 2).tolist(), "angle": round(2 * math.degrees(math.atan(H / 2 / p[6] / p[7])), 2)}}
if abs(pose["roll"]) > 0.1 and not ROUNDED:
    pose["view"]["tilt"] = pose["roll"]
json.dump(pose, open(f"{OUT}.json", "w"), indent=1)
print(json.dumps(pose))
