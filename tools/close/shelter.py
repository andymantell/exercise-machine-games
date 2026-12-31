# Small things at St Martin's campsite: the stone shelter at the edge of the lower field with a pale roof sitting low inside its walls and a slatted gate (shelter), the
# red boarded hut with a flat roof beside the toilet block (redhut), the bench on the bank between them (bench) and the end of old wall by the path (stub); and
# lengths of the low wall of boulders round the camping field (fieldwall), from two old photographs. x points east and y north, the ground is 0.
# Sizes from five photographs of about 2003 to 2019 and the mapped outlines, good to 20 cm. What is inside the shelter, and its south and east sides, have not been seen.
from building import *
import looks as L

brown = L.warm((0.31, 0.29, 0.25), (0.37, 0.31, 0.235), 0.25)  # the shelter's stones (P727): the granite browner and duller, no two alike
def pale(p):  # the field walls' (P960, P961): bleached grey, with lichen
    g = L.granite(p); return p.mix(p.ramp(p.noise(7, 7, 0.75, shift=5), 0.42, 0.66), p.mix(1.0, g[0], (1.12, 1.14, 1.16), 'MULTIPLY'), (0.40, 0.40, 0.36)), *g[1:]
gaps = lambda p: (p.mix(p.noise(8, 5), (0.12, 0.108, 0.085), (0.24, 0.215, 0.17)), 0.97, 0.0, 0.0)  # the dark between the stones

def lump(m, r, at, size, mat='granite', hard=0.0):  # one loose stone, knocked about, its flattest side down
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0); f = [V((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized() for _ in range(9)]; k = [r.uniform(0.62 - hard, 0.9 - hard) for _ in f]; a = r.uniform(0, 6.3); c, s = math.cos(a), math.sin(a)
    for v in bm.verts:
        p = v.co.copy()
        for q, h in zip(f, k):
            d = p.dot(q) - h
            if d > 0: p -= q * d * (0.93 + 0.4 * hard)
        x, y, z = p.x * size[0], p.y * size[1], p.z * size[2]; v.co = V(at) + V((x, y, z)) if len(size) == 3 else V(at) + V((x * c - y * s, x * s + y * c, z))
    m.take(bm, mat, smooth=True)

def drywall(m, r, a, b, high, thick=0.5, low=-0.35, seed=1, ends=(True, True)):  # laid without mortar from a to b, both faces, its top left rough
    a, b = V((*a, 0)), V((*b, 0)); u = (b - a).normalized(); n = V((-u.y, u.x, 0)); long = (b - a).length; kw = dict(size=(0.36, 0.15), cell=0.05, bed='gaps', proud=(0.012, 0.036), joint=0.008, small=0.95, flush=-0.012, rag=0.7)
    for q, o in ((1, a + n * thick / 2), (-1, a - n * thick / 2)):
        w = Wall(m, o if q < 0 else o + u * long, u if q < 0 else -u, n * q, seed + q); w.blocks([(0, low), (long, low), (long, high - 0.05), (0, high - 0.05)], ends=(-1, 1), **kw)
    for on, o, d in ((ends[0], a, -u), (ends[1], b, u)):
        if on: side = V((-d.y, d.x, 0)); w = Wall(m, o - side * thick / 2, side, d, seed + 7); w.blocks([(0, low), (thick, low), (thick, high - 0.05), (0, high - 0.05)], ends=(-1, 1), **kw)
    s = 0.0
    while s < long:  # what lies along the top
        wide = r.choice((0.15, 0.2, 0.26, 0.34, 0.44)) * r.uniform(0.85, 1.15)
        for o in (-0.14, 0.13): p = a + u * min(long - 0.08, s + wide / 2 + r.uniform(-0.04, 0.04)) + n * (o + r.uniform(-0.03, 0.03)); h = r.uniform(0.06, 0.1) + wide * 0.12; lump(m, r, (p.x, p.y, high - 0.05 + h * 0.45), (wide * 0.6 * abs(u.x) + 0.17 * abs(u.y), wide * 0.6 * abs(u.y) + 0.17 * abs(u.x), h))
        s += wide * 0.95

def shelter():  # the origin is its north-west corner, nearest the road
    m = Model('shelter'); r = random.Random(6); W, D, H, T = 4.1, 5.2, 1.36, 0.5; t = T / 2
    drywall(m, r, (0.0, -t), (W, -t), H, T, seed=3); drywall(m, r, (W - t, -T), (W - t, -D), H, T, seed=13, ends=(False, True)); drywall(m, r, (t, -T), (t, -3.45), H, T, seed=23, ends=(False, True)); drywall(m, r, (t, -4.62), (t, -D), H + 0.04, T, seed=33, ends=(True, True)); drywall(m, r, (T, -D + t), (W - T, -D + t), H, T, seed=43, ends=(False, False))
    # the slatted gate, grey and bare, tied between the two ends of wall
    g = Wall(m, (0.12, 0, 0), (0, -1, 0), (-1, 0, 0), 9)
    for a in (3.5, 4.0, 4.5): g.plate([(a, 0.06), (a + 0.075, 0.06), (a + 0.075, 1.52), (a, 1.5)], -0.045, 0.0, 'bare', 0.004)
    for k in range(8): z = 0.12 + k * 0.185; j = r.uniform(-0.008, 0.008); g.plate([(3.46, z + j), (4.61, z - j), (4.61, z + 0.092 - j), (3.46, z + 0.092 + j)], 0.0, 0.02, 'bare', 0.003)
    for z in (0.4, 1.2): m.tube([g.at(3.52, z, -0.03), g.at(3.45, z + 0.02, 0.05), g.at(3.4, z, -0.02), g.at(3.5, z - 0.02, -0.05)], 0.007, 'cord', 6)
    # what it stands round: a low block-built housing under a shallow hipped lid of white sheet, streaked and green at the laps
    x0, x1, y0, y1, E, P = 1.2, 3.4, -4.4, -0.72, 1.56, 1.96; m.box((x0 + 0.12, x1 - 0.12), (y0 + 0.12, y1 - 0.12), (-0.2, E - 0.05), 'render', 0.01)
    m.box((x0 + 0.05, x1 - 0.05), (y0 + 0.05, y1 - 0.05), (E - 0.14, E - 0.02), 'fascia', 0.004)
    rx, ry0, ry1 = (x0 + x1) / 2, y0 + 1.15, y1 - 1.15; k = 0.16; c = [V((x0, y0, E)), V((x1, y0, E)), V((x1, y1, E)), V((x0, y1, E))]; top = [V((rx - k, ry0, P)), V((rx + k, ry0, P)), V((rx + k, ry1, P)), V((rx - k, ry1, P))]
    for i in range(4):
        a, b, d, e = c[i], c[(i + 1) % 4], top[(i + 1) % 4], top[i]; n = (b - a).cross(e - a).normalized(); long = (b - a).length; N = max(1, round(long / 1.1))
        m.slab([a, b, d, e], n * 0.022, 'lid', 0.004)
        out = V((n.x, n.y, 0)).normalized(); m.slab([a + out * 0.004, b + out * 0.004, b + out * 0.004 - V((0, 0, 0.075)), a + out * 0.004 - V((0, 0, 0.075))], out * 0.018, 'lid', 0.004)
        m.tube([a + n * 0.024, e + n * 0.024], 0.022, 'lid', 8)
        for j in range(1, N): q = j / N; p = a.lerp(b, q); l = e.lerp(d, min(1, max(0, (p - e).dot((d - e).normalized()) / max(0.01, (d - e).length)))); m.beam(p + n * 0.026, l + n * 0.026, 0.035, 0.01, 'lid', up=n)
    m.box((rx - k - 0.03, rx + k + 0.03), (ry0 - 0.03, ry1 + 0.03), (P - 0.004, P + 0.026), 'lid', 0.006)
    # the mast behind it, stayed to the wall
    m.tube([(2.9, -5.36, -0.4), (2.9, -5.36, 2.4)], 0.03, 'galv', 12); m.tube([(2.9, -5.36, 2.3), (2.91, -5.35, 5.3)], 0.017, 'galv', 10); m.box((2.86, 2.94), (-5.4, -5.32), (2.28, 2.42), 'galv', 0.006); m.turned([(0, 0.0), (0.0, 0.03), (0.05, 0.03), (0.07, 0.0)], (2.91, -5.35, 5.29), (0, 0, 1), 'galv', 10)
    # a few stones that have come down, along the foot
    for x, y, q in ((0.5, 0.3, 0.13), (1.25, 0.22, 0.1), (3.1, 0.34, 0.15), (-0.28, -1.3, 0.12), (-0.24, -5.0, 0.16), (4.4, -2.2, 0.14)): lump(m, r, (x, y, q * 0.3), (q * 1.3, q, q * 0.75))
    def lid(p): n = p.noise(5, 8, 0.72); run = p.ramp(p.noise(9, 6, 0.7), 0.45, 0.8); return p.mix(L.grime(p, 0.55), p.mix(p.m('MULTIPLY', run, 0.5), p.mix(n, (0.5, 0.5, 0.47), (0.68, 0.68, 0.65)), (0.3, 0.31, 0.25)), (0.12, 0.13, 0.09)), 0.6, 0.0, p.m('MULTIPLY', n, 0.003)
    return m.done({'granite': brown, 'gaps': gaps, 'bare': L.silver(0.45), 'cord': L.twine((0.03, 0.16, 0.35), (0.08, 0.25, 0.4)), 'render': L.concrete, 'fascia': L.silver(0.3), 'lid': lid, 'galv': L.galv})

def redhut():  # the origin is on the ground under its middle; its door is in the south wall by the west corner, up three concrete steps with a rail beside them (P1044, P1045, about 2015). The north and east walls are judged.
    m = Model('redhut'); X, Y, HI, LO, FL = 1.45, 2.1, 2.66, 2.5, 0.44; r = random.Random(4); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); top = lambda x: LO + (HI - LO) * (X - x) / (2 * X)
    D0, D1, DT = -X + 0.13, -X + 0.89, FL + 1.93; win = (-Y + 0.3, -Y + 1.2, 1.58, 2.24)
    sides = [(W(0, -Y, (1, 0, 0), (0, -1, 0), 1), X, lambda a: top(a), (D0, D1, FL - 0.02, DT)), (W(-X, 0, (0, -1, 0), (-1, 0, 0), 2), Y, lambda a: HI, (-win[1], -win[0], win[2], win[3])), (W(0, Y, (-1, 0, 0), (0, 1, 0), 3), X, lambda a: top(-a), None), (W(X, 0, (0, 1, 0), (1, 0, 0), 4), Y, lambda a: LO, None)]
    for i, (w, H, t, hole) in enumerate(sides):  # upright boards with a dark line between them, cut round the door and the window
        def back(a0, a1, z0, z1=None): w.plate([(a0, z0), (a1, z0), (a1, z1 or t(a1) - 0.03), (a0, z1 or t(a0) - 0.03)], -0.05, -0.012, 'dark', 0)
        if hole: a0, a1, z0, z1 = hole; back(-H + 0.02, a0, 0.3); back(a1, H - 0.02, 0.3); back(a0, a1, z1); back(a0, a1, 0.3, z0)
        else: back(-H + 0.02, H - 0.02, 0.3)
        n = round(2 * H / 0.142); step = 2 * H / n
        for k in range(n):
            a, b, o = -H + k * step + 0.003, -H + (k + 1) * step - 0.003, 0.004 + 0.003 * r.random()
            pieces = [(a, b, FL - 0.1, None)]
            if hole and b > hole[0] and a < hole[1]: pieces = [(max(a, hole[0]), min(b, hole[1]), FL - 0.1, hole[2]), (max(a, hole[0]), min(b, hole[1]), hole[3], None)] + [q for q in ((a, hole[0], FL - 0.1, None), (hole[1], b, FL - 0.1, None)) if q[1] - q[0] > 0.012]
            for p, q, z0, z1 in pieces:
                if q - p > 0.012 and (z1 is None or z1 - z0 > 0.03): w.plate([(p, z0), (q, z0), (q, z1 or t(q) - 0.02), (p, z1 or t(p) - 0.02)], -0.012, o, 'red', 0.003)
        for a, b in ((-H - (0.03 if i in (0, 2) else -0.001), 0.09 - H), (H - 0.09, H + (0.03 if i in (0, 2) else -0.001))): w.plate([(a, FL - 0.1), (b, FL - 0.1), (b, t(H if b > 0 else -H) - 0.02), (a, t(H if b > 0 else -H) - 0.02)], -0.02, 0.03, 'red', 0.004)
        o = 0.12; w.plate([(-H - o, t(-H) - 0.07), (H + o, t(H) - 0.07), (H + o, t(H) + 0.07), (-H - o, t(-H) + 0.07)], o - 0.024, o, 'red', 0.004)
        w.plate([(-H - o, t(-H) - 0.075), (H + o, t(H) - 0.075), (H + o, t(H) - 0.05), (-H - o, t(-H) - 0.05)], 0.0, o, 'red', 0)
    m.box((-X - 0.02, X + 0.02), (-Y - 0.02, Y + 0.02), (-0.3, FL - 0.09), 'blocks', 0.01); s, w = sides[0][0], sides[1][0]
    for k in range(5): a = D0 + 0.05 + k * 0.132; s.plate([(a, FL + 0.03), (a + 0.128, FL + 0.03), (a + 0.128, DT - 0.05), (a, DT - 0.05)], -0.05, -0.028 + 0.002 * r.random(), 'red', 0.003)  # the door, its frame, sill, latch and mat
    for a0, a1, z0, z1 in ((D0, D0 + 0.05, FL, DT), (D1 - 0.05, D1, FL, DT), (D0, D1, DT - 0.05, DT), (D0 - 0.02, D1 + 0.02, FL - 0.04, FL + 0.03)): s.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], -0.05, 0.022, 'red', 0.004)
    s.plate([(D1 - 0.13, FL + 0.9), (D1 - 0.09, FL + 0.9), (D1 - 0.09, FL + 1.05), (D1 - 0.13, FL + 1.05)], -0.03, -0.018, 'dark', 0.002); m.beam((*s.at(D1 - 0.11, FL + 1.0, 0.0)[:2], FL + 1.0), (*s.at(D1 - 0.21, FL + 1.0, 0.0)[:2], FL + 1.0), 0.016, 0.016, 'dark')
    a = D1 + 0.06; s.plate([(a, 1.98), (a + 0.24, 1.98), (a + 0.24, 2.11), (a, 2.11)], 0.004, 0.012, 'white', 0.001); s.plate([(a, 1.42), (a + 0.24, 1.42), (a + 0.24, 1.82), (a, 1.82)], 0.004, 0.09, 'galv', 0.006); s.plate([(a + 0.02, 1.72), (a + 0.22, 1.72), (a + 0.22, 1.75), (a + 0.02, 1.75)], 0.09, 0.094, 'dark', 0)  # a small board, left blank, and the letter box
    a0, a1, z0, z1 = -win[1], -win[0], win[2], win[3]; c = [w.at(a, z, -0.02) for a, z in ((a0, z0), (a1, z0), (a1, z1), (a0, z1))]; m.pane(c, (0.07, 0.93, 0.09, 0.91), 0.05, 'red', 0.004, 'glass'); w.plate([(a0 - 0.05, z0 - 0.05), (a1 + 0.05, z0 - 0.05), (a1 + 0.05, z0), (a0 - 0.05, z0)], -0.02, 0.065, 'red', 0.006)
    for b0, b1, y0, y1 in ((a0 - 0.05, a0 + 0.01, z0, z1 + 0.05), (a1 - 0.01, a1 + 0.05, z0, z1 + 0.05), (a0 - 0.05, a1 + 0.05, z1 - 0.01, z1 + 0.05)): w.plate([(b0, y0), (b1, y0), (b1, y1), (b0, y1)], -0.02, 0.026, 'red', 0.004)
    for k, (deep, z) in enumerate(((0.5, FL - 0.05), (0.92, FL - 0.2), (1.34, FL - 0.33))): m.box((D0 - 0.1 - 0.02 * k, D1 + 0.12 + 0.03 * k), (-Y - deep, -Y - 0.02), (-0.25, z), 'blocks', 0.012)
    m.box((D0 + 0.08, D1 - 0.08), (-Y - 0.4, -Y - 0.08), (FL - 0.05, FL - 0.035), 'dark', 0.003)
    x = D0 - 0.19; m.beam((x, -Y - 0.08, -0.2), (x, -Y - 0.08, FL + 0.93), 0.1, 0.1, 'red'); m.beam((x, -Y - 1.42, -0.25), (x, -Y - 1.42, 0.93), 0.1, 0.1, 'red'); m.beam((x, -Y + 0.0, FL + 0.93), (x, -Y - 1.54, 0.93), 0.11, 0.1, 'red')
    for q, z, l in ((0.02, 0.0, 0.2), (0.03, 0.15, 0.19), (0.0, 0.3, 0.2), (0.02, 0.43, 0.2), (-0.3, 0.0, 0.17), (-0.48, 0.0, 0.14), (-0.42, 0.14, 0.13), (0.3, 0.0, 0.2)): m.box((0.42 + q - l / 2, 0.42 + q + l / 2), (-Y - 0.23 - 0.02 * r.random(), -Y - 0.09), (z, z + 0.135), 'white', 0.016)  # white stones stood against the wall
    o = 0.1; m.slab([(-X - o, -Y - o, HI + 0.05), (X + o, -Y - o, LO + 0.05), (X + o, Y + o, LO + 0.05), (-X - o, Y + o, HI + 0.05)], (0, 0, 0.03), 'roof', 0.004)
    for k in (-1, 1): m.beam((-X - o, k * 0.7, HI + 0.082), (X + o, k * 0.7, LO + 0.082), 0.09, 0.006, 'roof')
    def roof(p): n = p.noise(4, 9, 0.75); g = p.ramp(p.noise(2.2, 7, 0.7, shift=4), 0.5, 0.68); return p.mix(p.m('MULTIPLY', g, 0.5), p.mix(n, (0.2, 0.205, 0.2), (0.36, 0.365, 0.355)), (0.1, 0.12, 0.07)), 0.93, 0.0, p.m('MULTIPLY', p.noise(130, 3), 0.002)
    return m.done({'red': L.gloss((0.26, 0.05, 0.018), 0.25, 0.1, 0.25, rough=0.45), 'white': L.gloss((0.62, 0.61, 0.57), 0.4, 0.2, 0.3, rough=0.8), 'dark': L.black, 'blocks': L.concrete, 'galv': L.galv, 'glass': L.pane, 'roof': roof})

def bench():  # a park bench gone silver: the origin on the ground under its middle, facing north
    m = Model('bench'); r = random.Random(2); L2 = 0.76
    for x in (-L2, L2):
        m.beam((x, 0.27, -0.2), (x, 0.27, 0.62), 0.065, 0.065, 'bare'); m.beam((x, -0.22, -0.2), (x, -0.24, 0.45), 0.065, 0.065, 'bare', up=(0, 1, 0)); m.beam((x, -0.24, 0.44), (x, -0.35, 0.95), 0.065, 0.06, 'bare', up=(0, 1, 0)); m.beam((x, 0.27, 0.36), (x, -0.23, 0.33), 0.05, 0.075, 'bare'); m.beam((x, 0.31, 0.635), (x, -0.27, 0.61), 0.075, 0.03, 'bare'); m.beam((x, 0.27, 0.13), (x, -0.22, 0.13), 0.04, 0.05, 'bare')
    m.beam((-L2, 0.02, 0.13), (L2, 0.02, 0.13), 0.04, 0.05, 'bare'); m.beam((-L2, 0.27, 0.36), (L2, 0.27, 0.36), 0.03, 0.075, 'bare')
    for k in range(6): y = 0.29 - k * 0.095; z = 0.415 - k * 0.006 + r.uniform(-0.002, 0.002); m.beam((-L2 + 0.034, y, z), (L2 - 0.034, y, z), 0.068, 0.022, 'bare')
    m.beam((-L2, -0.342, 0.93), (L2, -0.342, 0.93), 0.035, 0.085, 'bare'); m.beam((-L2, -0.262, 0.53), (L2, -0.262, 0.53), 0.03, 0.055, 'bare')
    for k in range(13): x = -L2 + 0.115 + k * 0.1145; m.beam((x, -0.264, 0.54), (x, -0.336, 0.9), 0.052, 0.016, 'bare', up=(0, 1, 0))
    m.box((-0.07, 0.07), (-0.327, -0.32), (0.905, 0.95), 'brass', 0.001)
    return m.done({'bare': L.silver(0.42), 'brass': lambda p: ((0.35, 0.27, 0.12), 0.45, 0.8, 0.0)})

def stub():  # the end of old wall where the path comes in from the toilet block, a stone post at its end and the green flagpole beside it: the origin is the post's foot, the wall runs east
    m = Model('stub'); r = random.Random(12); drywall(m, r, (0.24, 0.0), (3.2, 0.0), 0.86, 0.5, seed=53)
    m.box((-0.11, 0.12), (-0.1, 0.11), (-0.4, 1.16), 'granite', 0.03, turn=None); X = -0.75
    m.tube([(X, 0.1, -0.4), (X, 0.1, 2.6)], 0.034, 'green', 12); m.tube([(X, 0.1, 2.55), (X, 0.1, 4.9)], 0.024, 'green', 12); m.turned([(0, 0.0), (0.0, 0.03), (0.03, 0.045), (0.07, 0.03), (0.085, 0.0)], (X, 0.1, 4.89), (0, 0, 1), 'green', 12)
    m.beam((X + 0.03, 0.1, 1.05), (X + 0.1, 0.1, 1.05), 0.02, 0.02, 'green'); m.tube([(X + 0.045, 0.1, 1.05), (X + 0.05, 0.12, 2.6), (X + 0.035, 0.1, 4.82)], 0.005, 'cord', 5); m.tube([(X + 0.07, 0.09, 1.07), (X + 0.06, 0.075, 2.6), (X + 0.035, 0.09, 4.82)], 0.005, 'cord', 5)
    return m.done({'granite': brown, 'gaps': gaps, 'green': L.gloss((0.03, 0.12, 0.07), 0.3, 0.25, 0.3, rough=0.4), 'cord': L.twine((0.5, 0.5, 0.47), (0.65, 0.64, 0.6))})

def fieldwall(name='fieldwall', seed=31, gaps_at=(), courses=(((0.17, 0.3), 1), ((0.14, 0.27), 1), ((0.12, 0.22), 0.9), ((0.08, 0.12), 0.0)), high=0.86, wide=0.2, taper=0.035, hard=0.1, look=None):  # four metres of the low field wall: angular stones piled two and three high, some on end, the lowest half in the ground (P960, P961). It runs along x, its foot is 0
    m = Model(name); r = random.Random(seed); laid = []  # stones already down, (x, y, z, half width, half depth, half height)
    def rests(x, y, w):  # how high the stones under this one reach, and whether they hold it under its middle as well as at an edge
        tops = []
        for u in (-0.55, 0, 0.55):
            tops.append(0.0)
            for a, b, c, p, q, h in laid:
                d = ((x + u * w - a) / p) ** 2 + ((y - b) / q) ** 2
                if d < 0.8: tops[-1] = max(tops[-1], c + h * (1 - d) ** 0.5)
        return max(tops), max(tops) - tops[1] < 0.07 and max(tops) - min(tops) < 0.3
    for course, (big, most) in enumerate(courses):
        for side in (-1, 1):
            x = -2.05 + r.uniform(0, 0.15)
            while x < 2.0:
                w = r.uniform(*big); h = w * r.uniform(0.5, 0.95); w, h = (h * 0.8, w * 1.05) if r.random() < 0.16 else (w, h); y = side * (wide - course * taper) + r.uniform(-0.04, 0.04)
                low, held = rests(x + w, y, w); z = low + h * (0.02 if low else 0.4)
                if held and r.random() < most and z + h < high and not (course > 1 and any(a < x + w < b for a, b in gaps_at)):
                    size = (w * 1.12, max(0.15, w * 0.85), h); lump(m, r, (x + w, y, z), (size[0] * 1.12, size[1] * 1.12, h * 1.14), hard=hard); laid.append((x + w, y, z, *size))
                x += w * 1.75
    m.box((-1.95, 1.95), (-0.1, 0.1), (-0.3, high * 0.35 if high < 1 else high * 0.62), 'gaps', 0.05)
    return m.done({'granite': look or pale, 'gaps': gaps})
def fieldwall2(): return fieldwall('fieldwall2', 57, ((-1.3, -0.5), (0.9, 1.4)))
grey = L.warm((0.27, 0.27, 0.255), (0.36, 0.31, 0.25), 0.15)  # rounded and grey with lichen, a few brown or pink
def lanewall(name='lanewall', seed=71, high=1.0):  # four metres of the wall by the lane at the campsite: boulders worn round, laid dry five and six high, its face upright (P721). Each stone goes down in the lowest gap there is
    m = Model(name); r = random.Random(seed)
    for side in (-1, 1):
        laid = []; top = lambda x: max([0.0] + [c + h * (1 - ((x - a) / w) ** 2) ** 0.5 for a, c, w, h in laid if abs(x - a) < w])
        for _ in range(400):
            big = 0.62 + 0.38 * r.random(); best = None
            for _ in range(14):  # x: its middle, z: as low as it goes there without entering what lies under it
                w = 0.225 * big * r.uniform(0.75, 1.2); h = w * r.uniform(0.62, 0.95); x = r.uniform(-1.95 + w * 0.6, 1.95 - w * 0.6)
                z = max(top(x + u * w) + h * (1 - u * u) ** 0.5 for u in (-0.9, -0.7, -0.45, -0.2, 0, 0.2, 0.45, 0.7, 0.9)) - 0.28 * h; z = max(z, h * 0.35)
                if best is None or z + h * 0.6 < best[0]: best = (z + h * 0.6, x, z, w, h)
            _, x, z, w, h = best; limit = high + 0.1 * math.sin(x * 2.3 + seed)
            if z + h > limit + 0.08: 
                if z - h > limit - 0.12: break
                continue
            laid.append((x, z, w, h)); d = max(0.16, w * r.uniform(0.8, 1.0)); lump(m, r, (x, side * (0.24 - 0.05 * z - (d - 0.18)) + r.uniform(-0.03, 0.03), z), (w * 1.3, d * 1.25, h * 1.3), hard=0.03)
    m.box((-1.85, 1.85), (-0.12, 0.12), (-0.3, high * 0.72), 'gaps', 0.05)
    return m.done({'granite': grey, 'gaps': gaps})
def lanewall2(): return lanewall('lanewall2', 77)

if __name__ == '__main__':
    n = next(a for a in sys.argv if a in ('shelter', 'redhut', 'bench', 'stub', 'fieldwall', 'fieldwall2', 'lanewall', 'lanewall2')); o = globals()[n]()
    if 'look' in sys.argv:
        eye, to, lens = {'shelter': ((-7.5, 7, 2.6), (1.6, -2.2, 0.8), 42), 'redhut': ((1.9, -7.4, 1.5), (-0.6, -2, 1.3), 45), 'bench': ((-1.6, 2.6, 1.3), (0, 0, 0.45), 45), 'stub': ((-1.5, 7, 1.7), (1, 0, 1.4), 40), 'fieldwall': ((-1.2, -5, 1.7), (0, 0, 0.35), 38), 'fieldwall2': ((-1.2, -5, 1.7), (0, 0, 0.35), 38), 'lanewall': ((-1.2, -5, 1.7), (0, 0, 0.5), 38), 'lanewall2': ((-1.2, -5, 1.7), (0, 0, 0.5), 38)}[n]; picture(o, f'/tmp/s/{n}.png', eye, to, lens, 900, 560)
    else: bake(o, int(os.environ.get('SIZE', 2048)))
