"""Footprint -> rectangular blocks, and the roof each block carries, fitted to the LiDAR surface."""
import math

import numpy as np
from shapely import contains_xy
from shapely.affinity import rotate
from shapely.geometry import Polygon, box


def bearing_of(poly):
    """The building's main axis (radians, mod 90 degrees): edges vote by length."""
    s = c = 0
    p = list(poly.exterior.coords)
    for (x0, y0), (x1, y1) in zip(p, p[1:]):
        length, a = math.hypot(x1 - x0, y1 - y0), math.atan2(y1 - y0, x1 - x0)
        s, c = s + length * math.sin(4 * a), c + length * math.cos(4 * a)
    return math.atan2(s, c) / 4


def lines(values, gap):
    out = []
    for v in sorted(values):
        if out and v - out[-1][-1] < gap:
            out[-1].append(v)
        else:
            out.append([v])
    return [sum(g) / len(g) for g in out]


def split(poly, gap=0.7, least=1.4):
    """Covers a footprint with the fewest large rectangles on its own axis. They may overlap: the roofs of an L
    then cross at the corner and make the valley, as they do on the building. Returns (angle, [(x0, y0, x1, y1)])
    about the centroid."""
    a, o = bearing_of(poly), poly.centroid
    p = rotate(poly, -a, origin=o, use_radians=True)
    if p.area / p.envelope.area > 0.86:
        x0, y0, x1, y1 = p.bounds
        k = math.sqrt(p.area / p.envelope.area)       # keep the area of a slightly skewed plan
        w, h, mx, my = (x1 - x0) * k, (y1 - y0) * k, (x0 + x1) / 2, (y0 + y1) / 2
        rects = [(mx - w / 2, my - h / 2, mx + w / 2, my + h / 2)]
    else:
        xs, ys = lines([q[0] for q in p.exterior.coords], gap), lines([q[1] for q in p.exterior.coords], gap)
        fill = np.array([[p.intersection(box(xs[i], ys[j], xs[i + 1], ys[j + 1])).area >
                          0.5 * (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]) for j in range(len(ys) - 1)]
                         for i in range(len(xs) - 1)]).reshape(len(xs) - 1, len(ys) - 1)
        area = np.outer(np.diff(xs), np.diff(ys))
        todo, rects = fill.copy(), []
        while todo.any() and len(rects) < 9:
            best = (0, None)
            for i0 in range(len(xs) - 1):
                for j0 in range(len(ys) - 1):
                    for i1 in range(i0 + 1, len(xs)):
                        if not fill[i0:i1, j0].all():
                            break
                        for j1 in range(j0 + 1, len(ys)):
                            if not fill[i0:i1, j0:j1].all():
                                break
                            gain = (area * todo)[i0:i1, j0:j1].sum()
                            score = gain + 0.15 * area[i0:i1, j0:j1].sum()
                            if gain > 0 and score > best[0]:
                                best = (score, (i0, j0, i1, j1))
            i0, j0, i1, j1 = best[1]
            todo[i0:i1, j0:j1] = False
            if min(xs[i1] - xs[i0], ys[j1] - ys[j0]) >= least or not rects:
                rects.append((xs[i0], ys[j0], xs[i1], ys[j1]))
    return a, (o.x, o.y), rects


ROOFS = ("flat", "gable", "hip", "lean")


def shapes(u, v, half_l, half_w):
    """Unit roof surfaces (0 at the eaves, 1 at the ridge) with the ridge along u. lean falls towards +v."""
    across = 1 - np.abs(v) / half_w
    return {
        "gable": across,
        "hip": np.minimum(across, (half_l - np.abs(u)) / half_w).clip(0),
        "lean": (half_w - v) / (2 * half_w),
    }


def fit(u, v, h, length, width):
    """Least squares roof over height samples h (above the ground) at (u, v) in a block. Tries each roof along
    both axes. Returns dict(roof, turn, eave, ridge, rms); turn is quarter turns from the block's x axis."""
    h = np.asarray(h, float)
    keep = h > max(1.2, np.percentile(h, 80) * 0.45)     # drop the samples that fell off the edge
    if keep.sum() < 6:
        return None
    u, v, h = u[keep], v[keep], h[keep]
    top = float(np.median(h))
    best = dict(roof="flat", turn=0, eave=top, ridge=top, rms=float(np.std(h)) + 0.12)
    for turn in range(4):
        a, b, la, lb = (u, v, length, width) if turn % 2 == 0 else (v, -u, width, length)
        if turn >= 2:
            a, b = -a, -b
        for name, s in shapes(a, b, la / 2, lb / 2).items():
            if turn >= 2 and name != "lean":
                continue
            if name == "hip" and la < lb:
                continue
            w = np.ones_like(h)
            for _ in range(4):                          # chimneys, trees and aerials are outliers
                m = np.stack([1 - s, s], 1)
                eave, ridge = np.linalg.lstsq(m * w[:, None], h * w, rcond=None)[0]
                r = h - m @ [eave, ridge]
                w = 1 / np.maximum(np.abs(r), 0.25)
            rms = float(np.sqrt(np.average(np.minimum(np.abs(r), 1) ** 2)))
            pitch = (ridge - eave) / (lb / 2 if name != "lean" else lb)
            penalty = 0.05 if name == "lean" else 0.02 if name == "hip" else 0
            penalty += 0.06 if name == "gable" and la < lb * 0.8 else 0
            if 0.12 < pitch < 1.7 and eave > 0.8 and rms + penalty < best["rms"]:
                best = dict(roof=name, turn=turn, eave=float(eave), ridge=float(ridge), rms=rms + penalty)
    return best
