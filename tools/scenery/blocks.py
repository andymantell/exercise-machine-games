"""Footprint -> rectangular blocks, and the roof each block carries, fitted to the LiDAR surface."""
import math

import numpy as np
from shapely import contains_xy
from shapely.affinity import rotate
from shapely.geometry import Polygon, box
from shapely.ops import unary_union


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


def bends(poly, slack=math.radians(6)):
    """The bearings a footprint is laid out on, the longest first: a building that turns as it goes has several."""
    found, p = [], list(poly.exterior.coords)
    for (x0, y0), (x1, y1) in sorted(zip(p, p[1:]), key=lambda e: -math.dist(*e)):
        a, length = math.atan2(y1 - y0, x1 - x0), math.hypot(x1 - x0, y1 - y0)
        for g in found:
            off = (a - g[0] + math.pi / 4) % (math.pi / 2) - math.pi / 4
            if abs(off) < slack:
                g[1] += length
                g[0] += off * length / g[1]
                break
        else:
            found.append([a, length])
    return [g[0] for g in sorted(found, key=lambda g: -g[1]) if g[1] > max(6, 0.08 * poly.length)][:5]


def turned(poly, most=12, least=2.2):
    """Covers a footprint that turns as it goes: rectangles as split() makes, each on whichever of the footprint's
    bearings covers most. Returns [(angle, (ox, oz), (x0, y0, x1, y1))]."""
    o, left, out, grids = poly.centroid, poly, [], []
    for a in bends(poly):
        p = rotate(poly, -a, origin=o, use_radians=True)
        xs, ys = lines([q[0] for q in p.exterior.coords], 0.9), lines([q[1] for q in p.exterior.coords], 0.9)
        cells = [[box(xs[i], ys[j], xs[i + 1], ys[j + 1]) for j in range(len(ys) - 1)] for i in range(len(xs) - 1)]
        inside = np.array([[p.intersection(c).area for c in row] for row in cells])
        grids.append((a, xs, ys, cells, inside, np.outer(np.diff(xs), np.diff(ys))))
    while len(out) < most and left.area > 0.03 * poly.area:
        best = (0, None)
        for a, xs, ys, cells, inside, area in grids:
            p = rotate(left, -a, origin=o, use_radians=True)
            todo = np.array([[p.intersection(c).area for c in row] for row in cells])
            # what a rectangle newly covers, less what it covers outside the walls
            I, T, A = (np.pad(m.cumsum(0).cumsum(1), ((1, 0), (1, 0))) for m in (inside, todo, area))
            for i0 in range(len(xs) - 1):
                for i1 in range(i0 + 1, len(xs)):
                    if xs[i1] - xs[i0] < least:
                        continue
                    for j0 in range(len(ys) - 1):
                        i, t, s = (m[i1, j0 + 1:] - m[i0, j0 + 1:] - m[i1, j0] + m[i0, j0] for m in (I, T, A))
                        ok = (i > 0.9 * s) & (np.array(ys[j0 + 1:]) - ys[j0] >= least)
                        score = np.where(ok, t + 0.15 * i - 2 * (s - i), 0)
                        k = int(score.argmax())
                        if score[k] > best[0] and t[k] > 2:
                            best = (score[k], (a, (xs[i0], ys[j0], xs[i1], ys[j0 + 1 + k])))
        if best[1] is None:
            break
        a, r = best[1]
        out.append((a, (o.x, o.y), r))
        left = left.difference(rotate(box(*r), a, origin=o, use_radians=True).buffer(0.01))
    return out


def missed(poly, plan):
    """How much of a footprint and its blocks do not lie on each other, as a share of the footprint."""
    roof = unary_union([rotate(box(*r), a, origin=o, use_radians=True) for a, o, r in plan])
    return poly.symmetric_difference(roof).area / poly.area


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
        while todo.any() and len(rects) < 14:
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


def glazed(cx, cz, angle, length, width, roof):
    """A glasshouse's roof. The survey's laser goes through glass and comes back off the plants and the floor, so what fit() makes of it is a box or a
    low hip. A glasshouse is a run of gables along its longer side: low walls, slopes near 28 degrees (P224 and P54 show both at Higher Town), and more
    than one ridge side by side when it is wide. What the survey did find of that shape is kept. Returns blocks as place.py keeps them."""
    odd = roof["turn"] % 2 == 1
    along, across = (width, length) if odd else (length, width)
    pitch = (roof["ridge"] - roof["eave"]) / (across / 2)
    if roof["roof"] == "gable" and along >= across * 0.95 and across < 10 and 0.3 < pitch < 0.62 and 1.2 < roof["eave"] < 2.75:
        return [(cx, cz, angle, length, width, roof)]
    odd = width > length
    along, across = max(length, width), min(length, width)
    spans = 1 if across < 10 else round(across / 6.4)
    w = across / spans
    eave = 2.0 if w > 5 else 1.8 if w > 3 else 1.6
    new = dict(roof="gable", turn=1 if odd else 0, eave=eave, ridge=eave + w / 2 * 0.54, rms=roof.get("rms"))
    out = []
    for k in range(spans):
        s = (k - (spans - 1) / 2) * w                       # along the short side, which is the block's u when it is odd
        du, dv = (s, 0) if odd else (0, s)
        x, z = cx + du * np.cos(angle) - dv * np.sin(angle), cz + du * np.sin(angle) + dv * np.cos(angle)
        out.append((x, z, angle, w if odd else length, width if odd else w, new))
    return out
