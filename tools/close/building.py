# Parts for buildings that any model here can use: rubble walls laid stone by stone, corrugated roofs, boards, doors. A wall is given by a foot,
# the way it runs and the way it faces; s runs along it and z up.
import random
from kit import *


class Wall:
    def __init__(s, m, foot, along, out, seed=1): s.m, s.o, s.u, s.n, s.r = m, V(foot), V(along).normalized(), V(out).normalized(), random.Random(seed)
    def at(s, a, z, off=0.0): return s.o + s.u * a + V((0, 0, z)) + s.n * off
    def plate(s, shape, back, front, mat, round=0.004): s.m.slab([s.at(a, z, back) for a, z in shape], s.n * (front - back), mat, round)  # shape: (s, z) corners

    # Stones fitted together in a region with no hollow corners, on a bed of mortar. size: middling stone, wide and high (m).
    def rubble(s, region, size=(0.36, 0.25), mat='granite', bed='mortar', proud=(0.006, 0.036), gap=0.006, wild=(0.48, 0.48, 0.09), flush=0.0):  # flush: how far the pointing stands out over the stones' edges. wild: how far stones stray along and up from even courses, and how they differ in size
        s.plate([(p[0] + (0.002 if p[0] == min(q[0] for q in region) else -0.002 if p[0] == max(q[0] for q in region) else 0), p[1]) for p in region], -0.25, flush, bed, 0); r = s.r; area = sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(region, region[1:] + region[:1])); region = region if area > 0 else region[::-1]
        lo, hi = [min(p[i] for p in region) for i in (0, 1)], [max(p[i] for p in region) for i in (0, 1)]; seeds, z, row = [], lo[1] + size[1] * 0.4, 0
        while z < hi[1] + size[1] * 0.4:
            a = lo[0] + size[0] * (0.25 + 0.5 * (row % 2) * 0.9)
            while a < hi[0] + size[0] * 0.4: seeds.append((a + r.uniform(-wild[0], wild[0]) * size[0], (z + r.uniform(-wild[1], wild[1]) * size[1]) * size[0] / size[1], r.uniform(-wild[2], wild[2]))); a += size[0]
            z += size[1]; row += 1
        k = size[0] / size[1]
        def cut(poly, nx, nz, d):  # keeps where nx * a + nz * z <= d
            out = []
            for p, q in zip(poly, poly[1:] + poly[:1]):
                e, f = nx * p[0] + nz * p[1] - d, nx * q[0] + nz * q[1] - d
                if e <= 0: out.append(p)
                if (e < 0) != (f < 0) and abs(e - f) > 1e-9: t = e / (e - f); out.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t))
            return out
        for i, (a, b, w) in enumerate(seeds):
            poly = region
            for p, q in zip(region, region[1:] + region[:1]): l = math.hypot(q[0] - p[0], q[1] - p[1]) or 1; nx, nz = (q[1] - p[1]) / l, -(q[0] - p[0]) / l; poly = cut(poly, nx, nz, nx * p[0] + nz * p[1] - gap * 0.5)
            for j, (c, d, v) in enumerate(seeds):
                if j == i or abs(c - a) > 3 * size[0] or abs(d - b) > 3 * size[0] or len(poly) < 3: continue
                nx, nz = c - a, (d - b) * k; l = math.hypot(nx, nz); mid = ((c * c + d * d - a * a - b * b) / 2 + (w - v) * size[0]) / l; poly = cut(poly, nx / l, nz / l, mid - gap * r.uniform(0.3, 2.2))
            tidy = []
            for p in poly:
                if not tidy or math.hypot(p[0] - tidy[-1][0], p[1] - tidy[-1][1]) > 0.025: tidy.append(p)
            if len(tidy) > 2 and math.hypot(tidy[0][0] - tidy[-1][0], tidy[0][1] - tidy[-1][1]) < 0.025: tidy.pop()
            if len(tidy) < 3: continue
            wide = max(p[0] for p in tidy) - min(p[0] for p in tidy); high = max(p[1] for p in tidy) - min(p[1] for p in tidy)
            if min(wide, high) < 0.05: continue
            tx, tz, h = r.uniform(-0.05, 0.05), r.uniform(-0.06, 0.06), r.uniform(*proud); cx, cz = sum(p[0] for p in tidy) / len(tidy), sum(p[1] for p in tidy) / len(tidy)
            bm = bmesh.new(); back = [bm.verts.new(s.at(x, y, -0.03)) for x, y in tidy]; front = [bm.verts.new(s.at(cx + (x - cx) * 0.94, cz + (y - cz) * 0.94, max(0.004, h + (x - cx) * tx + (y - cz) * tz))) for x, y in tidy]; top = bm.verts.new(s.at(cx, cz, h + 0.012)); n = len(tidy)
            for q in range(n): bm.faces.new((back[q], back[(q + 1) % n], front[(q + 1) % n], front[q])); bm.faces.new((front[q], front[(q + 1) % n], top))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            if sum(f.normal.dot(s.n) for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
            bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > 0.6], offset=min(0.016, min(wide, high) * 0.2), segments=2, profile=0.6, affect='EDGES', clamp_overlap=True); s.m.take(bm, mat, smooth=True)

    def boards(s, a0, a1, foot, top, mat, w=0.14, thick=0.02, off=0.0, gap=0.004):  # upright boards; foot and top are heights or functions of s
        f, g = (foot if callable(foot) else lambda a: foot), (top if callable(top) else lambda a: top); a = a0
        while a < a1 - 0.02:
            q = min(a1, a + w * s.r.uniform(0.94, 1.06)); q = a1 if a1 - q < 0.05 else q; b, c = a + gap / 2, q - gap / 2; lift = off + s.r.uniform(0, 0.005); peak = [(p, g(p)) for p in (0.0,) if b < p < c]
            s.plate([(b, f(b)), (c, f(c)), (c, g(c))] + peak + [(b, g(b))], lift, lift + thick, mat, 0.003); a = q

    def lap(s, a, b, z0, z1, off=0.0, mat='red', w=0.139):  # level boards, each lapped over the one below
        h = z0
        while h < z1 - 0.01: t = min(h + w - 0.004, z1); s.m.slab([s.at(a, h, off), s.at(b, h, off), s.at(b, t, off - 0.008), s.at(a, t, off - 0.008)], s.n * 0.02, mat, 0.003); h += w

    def door(s, a0, a1, z0, z1, mat, hinge=None, iron='rust', w=0.13, off=0.02, sheet=False):  # one leaf: boards, or a single sheet; hinge: the side it hangs on (-1 or 1), with long strap hinges
        if sheet: s.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], off, off + 0.02, mat)
        else: s.boards(a0, a1, z0, z1, mat, w, 0.022, off)
        if hinge:
            for z in (z0 + (z1 - z0) * 0.16, z1 - (z1 - z0) * 0.14):
                e = a0 if hinge < 0 else a1; long = min(0.55, (a1 - a0) * 0.7); t = e - hinge * long
                s.plate([(e, z - 0.028), (t, z - 0.012), (t, z + 0.012), (e, z + 0.028)][::(1 if hinge < 0 else -1)], off + 0.026, off + 0.034, iron, 0.002); s.m.tube([s.at(e, z - 0.05, off + 0.035), s.at(e, z + 0.05, off + 0.035)], 0.012, iron, 8)
                for k in (0.15, 0.5, 0.85): s.m.turned([(0, 0.011), (0.006, 0.009), (0.008, 0.0)], s.at(e - hinge * long * k, z, off + 0.034), s.n, iron, 8)


# Corrugated cement sheets on a pitched roof along x: Big Six's waves, 146 mm apart and 54 mm deep, in two courses, each sheet lapped over the next.
def corrugated(m, x0, x1, half, eave, ridge, over=0.2, verge=0.2, mat='sheeting', cap='ridge', edge='trim', seed=3, y=0.0, sides=(-1, 1)):
    r, P, fall = random.Random(seed), 0.146, math.hypot(half, ridge - eave); A, B = x0 - verge, x1 + verge; n = int(round((B - A) / P * 8))
    for q in sides:
        d = V((0, q * half, eave - ridge)).normalized(); up = V((0, q * -d.z, abs(d.y))).normalized(); o = V((0, y, ridge + 0.02)); at = lambda x, u, h: V((x, 0, 0)) + o + d * u + up * h; long = fall + over; lap = long * 0.52
        for c, (u0, u1, lift) in enumerate(((lap - 0.12, long, 0.0), (0.02, lap, 0.012))):
            sag = [r.uniform(-0.006, 0.006) for _ in range(40)]; rows = []
            for k in range(7):
                u = u0 + (u1 - u0) * k / 6; row = []
                for i in range(n + 1): x = A + (B - A) * i / n; s = int((x - A) / (P * 7)); f = (x - A) / (P * 7) - s; row.append(at(x, u + (sag[s] * 2 if k == 6 else 0), 0.027 + 0.027 * math.cos((x - A) / P * 2 * math.pi) + lift + sag[s] * 0.5 + 0.007 * f + 0.004 * math.sin(u * 2.1 + x * 0.7)))
                rows.append(row)
            m.sheet(rows, mat, 0.007, smooth=True, flip=q < 0)
            for i in range(int((B - A) / (P * 3))):  # the bolts, each with its cap, on the crests
                p = at(A + P * (3 * i + 1), u1 - 0.09 if c else u0 + (u1 - u0) * 0.8, 0.056 + lift); m.turned([(0, 0.016), (0.008, 0.014), (0.014, 0.004)], p, up, 'bolt', 8)
        for x, s in ((A, -1), (B, 1)):  # the edges: a flat angle over the last wave
            m.slab([at(x + s * 0.012, -0.01, 0.062), at(x - s * 0.15, -0.01, 0.062), at(x - s * 0.15, long + 0.01, 0.062), at(x + s * 0.012, long + 0.01, 0.062)], up * 0.011, edge, 0.004); m.slab([at(x + s * 0.012, -0.01, -0.07), at(x + s * 0.012, long + 0.01, -0.07), at(x + s * 0.012, long + 0.01, 0.07), at(x + s * 0.012, -0.01, 0.07)], (s * 0.011, 0, 0), edge, 0.004)
        for x in np.arange(x0 + 0.25, x1, 0.9): m.beam(at(x, fall - 0.5, -0.06), at(x, long - 0.06, -0.06), 0.06, 0.1, 'rafter', up=up)
        m.beam(at(x0 - 0.05, long - 0.16, -0.012), at(x1 + 0.05, long - 0.16, -0.012), 0.08, 0.035, 'rafter', up=up)
    pieces = max(1, round((B - A) / 1.15)); step = (B - A) / pieces
    for k in range(pieces):  # the ridge: a roll with two wings, each piece lapped over the last
        a, b, h = A + k * step - 0.01, A + (k + 1) * step + 0.05, 0.004 + 0.010 * (k % 2); t = r.uniform(-0.006, 0.006); rows = []
        for x in (a, b):
            ring = []
            for e in (-1, 1):
                d = V((0, e * half, eave - ridge)).normalized(); up = V((0, e * -d.z, abs(d.y))).normalized(); side = [V((x, y, ridge + 0.02 + t)) + d * u + up * (0.066 + h) for u in (0.24, 0.045)]; ring += side if e < 0 else side[::-1]
                if e < 0: ring += [V((x, y + 0.055 * math.sin(w), ridge + 0.115 + h + t + 0.05 * math.cos(w))) for w in np.linspace(-1.5, 1.5, 9)]
            rows.append(ring)
        m.sheet(rows, cap, 0.012, smooth=True)
    for x, s in ((A, 1), (B, -1)): m.turned([(0.0, 0.05), (0.03, 0.05)], (x + s * 0.02, y, ridge + 0.105), (s, 0, 0), cap, 16); m.box(sorted((x + s * 0.02, x + s * 0.05)), (y - 0.05, y + 0.05), (ridge - 0.12, ridge + 0.1), cap, 0)


# ---- slate roofs, gutters
def clip(poly, a, b):  # keeps what lies left of the line from a to b
    out, d = [], lambda p: (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
    for p, q in zip(poly, poly[1:] + poly[:1]):
        e, f = d(p), d(q)
        if e >= -1e-9: out.append(p)
        if (e > 1e-9 and f < -1e-9) or (e < -1e-9 and f > 1e-9): t = e / (e - f); out.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t))
    return out

def slates(m, at, n, shapes, seed, long):  # slates in courses down a slope. at(a, u): a point, a along the eaves and u down from the ridge; shapes: convex outlines in (a, u), running anticlockwise
    r, GAUGE, WIDE = random.Random(seed), 0.232, 0.31; k = 0
    while k * GAUGE < long:
        u1 = long - k * GAUGE + 0.012; u0 = u1 - GAUGE - 0.06; a = -6.2 + (k % 2) * WIDE / 2; k += 1
        while a < 6.2:
            b = a + WIDE; cut, slip, tilt = r.uniform(0.001, 0.0035), r.uniform(-0.006, 0.006), r.uniform(-0.0015, 0.0015)
            for s in shapes:
                p = [(a + cut, u0), (b - cut, u0), (b - cut, u1 + slip + tilt * 2), (a + cut, u1 + slip - tilt * 2)]
                for c, d in zip(s, s[1:] + s[:1]):
                    p = clip(p, c, d) if len(p) > 2 else p
                if len(p) < 3 or max(q[0] for q in p) - min(q[0] for q in p) < 0.015 or max(q[1] for q in p) - min(q[1] for q in p) < 0.02: continue
                tidy = [q for i, q in enumerate(p) if math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > 0.004]
                if len(tidy) > 2: m.slab([at(q[0], q[1]) + n * (0.004 + 0.011 * (q[1] - u0) / (GAUGE + 0.06)) for q in tidy], n * 0.006, 'slate', 0)
            a = b

def gutter(m, a, b, out, drop=0.0):  # half round, black, on brackets
    a, b, o = V(a), V(b), V(out); z = V((0, 0, 1)); rows = [[p + o * (0.055 + 0.055 * math.sin(t)) - z * (0.05 * math.cos(t) + 0.0) for t in np.linspace(-1.55, 1.55, 10)] for p in (a, b)]; m.sheet(rows, 'black', 0.004, smooth=True)
    for p in (a, b): m.slab([p + o * (0.055 + 0.055 * math.sin(t)) - z * 0.05 * math.cos(t) for t in np.linspace(-1.55, 1.55, 10)], (b - a).normalized() * (0.006 if p is a else -0.006), 'black', 0)
    n = max(1, int((b - a).length / 0.8))
    for k in range(n + 1): p = a.lerp(b, (k + 0.1) / (n + 0.2)); m.tube([p + o * (0.055 + 0.062 * math.sin(t)) - z * 0.057 * math.cos(t) for t in np.linspace(-1.55, 1.55, 8)], 0.006, 'black', 6)

def pipe(m, path, clips=()):
    m.tube(path, 0.034, 'black', 14)
    for z in clips: p = V((path[-2][0], path[-2][1], z)); m.tube([p - V((0, 0, 0.03)), p + V((0, 0, 0.03))], 0.042, 'black', 14)

def hiptiles(m, a, b, r, mat='hip', each=0.42, half=0.125):  # round-backed tiles along a ridge or a hip, each lapped over the last; r: a Random
    a, b = V(a), V(b); long = (b - a).length; n = max(1, round(long / each)); d = (b - a) / long; side = d.cross(V((0, 0, 1))).normalized(); up = side.cross(d).normalized()
    for k in range(n):
        h = 0.012 * (k % 2) + r.uniform(-0.004, 0.004); m.sheet([[a + d * (long * (k + s) / n) + side * half * math.sin(t) + up * (half * 0.7 * math.cos(t) - 0.02 + h + (0.012 if s > 0.5 else 0)) for t in np.linspace(-1.75, 1.75, 11)] for s in (-0.02, 1.05)], mat, 0.014, smooth=True)
