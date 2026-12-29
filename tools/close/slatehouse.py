# The slate-roofed granite house below the lane at Middle Town, St Martin's (slatehouse): two ridges side by side, the east half taller than the west, a rendered lean-to at its corner.
# x runs east and y north; the origin is where the two halves meet on the south wall, and 0 is 8.7 m above the sea. Its plan is from the map and its roofs from the laser survey. The north
# side, its red porch, green shed and chimneys are as a photograph of 1993 (P288) shows them, the south side and the lean-to as P370 and P752 (2012, 2019), good to about 30 cm.
# Judged: the west end, the ground floor behind the plants, and the western third of the north wall.
from building import *
import looks as L, json
from toilets import slate, render
CLEAR = []; OVER = 0.12
A = dict(x=(0.0, 8.4), s=0.0, ridge=(2.6, 6.2), eave=4.25, n=4.9, low=4.45)       # the tall half's south roof: ridge (y, z), its eaves, where it meets the next one
B = dict(x=(0.0, 8.4), s=4.9, ridge=(7.2, 6.25), eave=4.05, n=10.4, low=4.45)     # its north roof; the east end of it runs aslant
C = dict(x=(-9.4, 0.0), s=0.0, ridge=(2.6, 5.3), eave=3.3, n=5.1, low=3.45)       # the lower half's south roof
D = dict(x=(-7.0, 0.0), s=5.1, ridge=(7.7, 5.35), eave=2.85, n=11.4, low=3.45)    # and its north one
slant = lambda y: 8.4 - 0.42 * max(0.0, y - 5.3)

def slope(m, line, ridge, foot, seed, mat='dark'):  # slates down from the ridge (y, z) to a foot (y, z). line(y): the two ends of the roof there
    (y0, z0), (y1, z1) = ridge, foot; way = 1 if y1 > y0 else -1; long = math.hypot(y1 - y0, z1 - z0); d = V((0, y1 - y0, z1 - z0)) / long; n = V((0, -d.z * way, abs(d.y))); n = n if n.z > 0 else -n
    mid = sum(line(y0)) / 2; e = V((-way, 0, 0)); at = lambda a, u: V((mid, y0, z0)) + e * a + d * u; q = [(line(y0)[i], 0.0) if k == 0 else (line(y1)[i], long) for i, k in ((0, 0), (1, 0), (1, 1), (0, 1))]
    shape = [((x - mid) * -way, u) for x, u in q]; shape = shape if sum(p[0] * r[1] - r[0] * p[1] for p, r in zip(shape, shape[1:] + shape[:1])) > 0 else shape[::-1]
    slates(m, at, n, [shape], seed, long); m.slab([at(a * 0.995, min(max(u, 0.03), long - 0.03)) - n * 0.03 for a, u in shape], n * 0.026, mat, 0)

def stack(m, r, x, y, w, d, z0, z1, mat, pots, cap=0.05, taper=0.0, pot=(0.13, 0.45)):  # a chimney: its shaft, a course standing out at the top, clay pots set in mortar
    if mat == 'brick':
        z = z0
        while z < z1 - 0.01: g = 0.0 if z < z1 - 0.16 else 0.03; m.box((x - w / 2 - g, x + w / 2 + g), (y - d / 2 - g, y + d / 2 + g), (z, z + 0.066), 'brick', 0.004); m.box((x - w / 2 + 0.006, x + w / 2 - 0.006), (y - d / 2 + 0.006, y + d / 2 - 0.006), (z + 0.06, z + 0.078), 'mortar', 0); z += 0.076
    else:
        t = taper; m.box((x - w / 2, x + w / 2), (y - d / 2, y + d / 2), (z0, z1 - 0.2), mat, 0.02, steps=3); m.box((x - w / 2 - cap, x + w / 2 + cap), (y - d / 2 - cap, y + d / 2 + cap), (z1 - 0.2, z1 - 0.06), mat, 0.02, steps=3); m.box((x - w / 2 + 0.05, x + w / 2 - 0.05), (y - d / 2 + 0.05, y + d / 2 - 0.05), (z1 - 0.08, z1 + 0.03), mat, 0.03, steps=3)
    for dx, dy in pots:
        a, h = pot; m.turned([(-0.02, a * 1.3), (0.05, a * 1.05), (0.06, a), (h - 0.07, a * 0.92), (h - 0.06, a * 1.06), (h, a * 1.06), (h, a * 0.8), (h - 0.25, a * 0.78), (h - 0.25, 0.0)], (x + dx, y + dy, z1 + 0.0), (0, 0, 1), 'clay', 24)

def sash(w, a0, a1, z0, z1, two=True, bars=(0.5,), hung=0.0, sill='white', paint='white', part=0.5):  # a white box sash in its opening: the upper light stands before the lower. hung: the upper one pushed out at its foot so far
    w.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], -0.24, -0.23, 'room', 0)
    for a, b, c, d in ((a0, a0 + 0.055, z0, z1), (a1 - 0.055, a1, z0, z1), (a0, a1, z1 - 0.05, z1), (a0, a1, z0, z0 + 0.04)): w.plate([(a, c), (b, c), (b, d), (a, d)], -0.2, -0.055, paint, 0.004)
    zm = z0 + (z1 - z0) * part; lights = ((zm - 0.02, z1 - 0.05, -0.075, hung), (z0 + 0.04, zm + 0.02, -0.115, 0.0)) if two else ((z0 + 0.04, z1 - 0.05, -0.08, hung),)
    for c, d, off, out in lights:
        w.light(a0 + 0.055, a1 - 0.055, c, d, 0.045, paint, off, 0.036, 'pane', bars=bars, open=out); o = lambda z: off - 0.012 + out * (d - z) / (d - c); q = [w.at(a, z, o(z)) for a, z in ((a0 + 0.1, c + 0.045), (a1 - 0.1, c + 0.045), (a1 - 0.1, d - 0.045), (a0 + 0.1, d - 0.045))]; CLEAR.append([tuple(map(float, p)) for p in q])
    w.plate([(a0 - 0.04, z0 - 0.07), (a1 + 0.04, z0 - 0.07), (a1 + 0.04, z0), (a0 - 0.04, z0)], -0.14, 0.05, sill, 0.006)

def slatehouse():
    CLEAR.clear(); m = Model('slatehouse'); r = random.Random(88); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); LOW = -1.0
    K = dict(joint=0.009, flush=0.004, proud=(0.003, 0.013), rag=0.25); south, north = ((1, 0, 0), (0, -1, 0)), ((-1, 0, 0), (0, 1, 0))
    # ---- the north wall, tall half: s = -x. Brown granite in courses, two sashes above and two windows below
    N1 = [(-5.11, -4.27, 2.69, 3.97), (-1.76, -0.92, 2.62, 3.95), (-1.5, -0.6, 0.72, 1.92), (-3.3, -2.45, 0.62, 1.93)]; f = W(0, B['n'], *north, 3); f.blocks([(-slant(10.4) + 0.01, LOW), (0.3, LOW), (0.3, B['eave'] - 0.02), (-slant(10.4) + 0.01, B['eave'] - 0.02)], N1, size=(0.62, 0.30), ends=(-1,), small=0.5, **K)
    for a, b, c, d in N1: sash(f, a, b, c, d, part=0.52); f.plate([(a - 0.14, d), (b + 0.14, d), (b + 0.14, min(d + 0.2, B['eave'] - 0.03)), (a - 0.14, min(d + 0.2, B['eave'] - 0.03))], -0.2, 0.024, 'granite', 0.012)
    # ---- the lower half: a sash with its top light pushed out, a low window under it; the pair further west is judged
    N2 = [(2.22, 3.04, 1.62, 2.76), (2.22, 3.04, 0.62, 1.18), (5.0, 5.8, 1.62, 2.72)]; g = W(0, D['n'], *north, 4); g.blocks([(0, LOW), (7.0, LOW), (7.0, D['eave'] - 0.02), (0, D['eave'] - 0.02)], N2, size=(0.58, 0.28), ends=(-1, 1), small=0.5, **K)
    sash(g, *N2[0], hung=0.13, part=0.56); sash(g, *N2[1], two=False); sash(g, *N2[2]); e = W(0, B['n'], (0, 1, 0), (1, 0, 0), 5); e.blocks([(0, LOW), (1.0, LOW), (1.0, 2.8), (0, 3.45)], (), size=(0.55, 0.28), small=0.5, **K)
    # ---- the south wall: grey granite, the windows deep in it with granite sills
    S2 = [(-7.1, -6.4, 1.75, 2.95), (-5.05, -4.35, 1.8, 2.95), (-2.45, -1.75, 1.72, 2.95), (-2.45, -1.72, -0.02, 1.1), (-7.1, -6.35, -0.02, 1.08)]; s = W(0, 0, *south, 6); s.blocks([(-9.4, LOW), (0, LOW), (0, C['eave'] - 0.03), (-9.4, C['eave'] - 0.03)], S2, size=(0.58, 0.31), ends=(-1,), small=0.5, **K)
    for q in S2: sash(s, *q)
    S1 = [(1.65, 2.35, 2.35, 3.95), (3.6, 4.2, 3.2, 3.92), (5.2, 6.2, 3.1, 3.92), (3.2, 4.1, 0.55, 1.75)]; t = W(0, 0, *south, 7); t.blocks([(0, LOW), (8.39, LOW), (8.39, A['eave'] - 0.03), (0, A['eave'] - 0.03)], S1, size=(0.58, 0.31), ends=(-1, 1), small=0.5, **K)
    sash(t, *S1[0], bars=(), sill='granite'); sash(t, *S1[1], two=False, bars=(), sill='granite'); sash(t, *S1[2], two=False, bars=(), hung=0.22, sill='granite'); sash(t, *S1[3], sill='granite')
    t.plate([(0, A['eave'] - 0.24), (8.4, A['eave'] - 0.24), (8.4, A['eave'] - 0.08), (0, A['eave'] - 0.08)], 0.005, 0.03, 'green', 0.004)
    # ---- the ends: rendered gables to the east, bare stone where the tall half stands above the low one, the west end judged
    def end(x, y0, y1, prof, out, mat, seed, lo=LOW):  # prof: (y, z) of the roof line from y0 to y1
        way = 1 if out[0] > 0 else -1; w = W(x, 0, (0, way, 0), out, seed); p = [(y0, lo), (y1, lo)] + prof[::-1]; p = [(min(max(y, y0 + 0.004), y1 - 0.004), z) for y, z in p]; p = p if way > 0 else [(-y, z) for y, z in p][::-1]; w.plate(p, -0.25, 0.0, mat, 0.004)
        for (ya, za), (yb, zb) in zip(prof, prof[1:]):
            q = [(ya, za - 0.13), (yb, zb - 0.13), (yb, zb + 0.03), (ya, za + 0.03)]; w.plate(q if way > 0 else [(-y, z) for y, z in q][::-1], 0.002, 0.03, 'dark', 0.003)
        return w
    pro = lambda R: [(R['s'], R['eave'] if R['s'] == 0 else R['low']), R['ridge'], (R['n'], R['low'] if R['s'] == 0 else R['eave'])]
    end(8.4, 0, 4.9, pro(A), (1, 0, 0), 'render', 8); end(0.0, 0, 4.9, pro(A), (-1, 0, 0), 'render', 9, 3.0); end(0.0, 4.9, 10.4, pro(B), (-1, 0, 0), 'render', 10, 2.6); end(-9.4, 0, 5.1, pro(C), (-1, 0, 0), 'render', 11); end(-7.0, 5.1, 11.4, pro(D), (-1, 0, 0), 'render', 12)
    t0, t1 = V((8.4, 4.9, 0)), V((slant(10.4), 10.4, 0)); u = (t1 - t0).normalized(); lg = (t1 - t0).length; o = V((u.y, -u.x, 0)); w = W(t0.x, t0.y, u, o, 13); w.plate([(0, LOW), (lg, LOW), (lg, B['eave']), (lg * 2.3 / 5.5, B['ridge'][1]), (0, B['low'])], -0.25, 0.0, 'render', 0.004); w.plate([(0, B['low'] - 0.13), (lg * 2.3 / 5.5, B['ridge'][1] - 0.13), (lg * 2.3 / 5.5, B['ridge'][1] + 0.03), (0, B['low'] + 0.03)], 0.002, 0.03, 'dark', 0.003); w.plate([(lg * 2.3 / 5.5, B['ridge'][1] - 0.13), (lg, B['eave'] - 0.13), (lg, B['eave'] + 0.03), (lg * 2.3 / 5.5, B['ridge'][1] + 0.03)], 0.002, 0.03, 'dark', 0.003)
    W(0, 5.1, *north, 26).plate([(7.0, LOW), (9.396, LOW), (9.396, C['low'] + 0.04), (7.0, C['low'] + 0.04)], -0.25, 0.0, 'render', 0)
    # ---- the four roofs, lead in the gutters between them, clay along the ridges: crested on the north one of the tall half
    def fall(R, lo, hi, seed):
        (ry, rz) = R['ridge']; f = lambda y, z: (y + (OVER if y > ry else -OVER), z - OVER * abs(rz - z) / abs(ry - y))
        for y, z, k in ((R['s'], R['eave'] if R['s'] == 0 else R['low'], 0), (R['n'], R['low'] if R['s'] == 0 else R['eave'], 1)):
            inner = z == R['low']; slope(m, lambda q: (lo(q), hi(q)), (ry, rz), (y, z) if inner else f(y, z), seed + k)
    fall(A, lambda y: -0.05, lambda y: 8.46, 21); fall(B, lambda y: -0.05, lambda y: slant(y) + 0.06 if y > 5.3 else 8.46, 31); fall(C, lambda y: -9.47, lambda y: 0.0, 41); fall(D, lambda y: -7.07, lambda y: 0.0, 51)
    for x0, x1, y, z in ((-0.03, 8.45, 4.9, 4.45), (-9.45, 0.0, 5.1, 3.45)): m.slab([(x0, y - 0.22, z + 0.05), (x1, y - 0.22, z + 0.05), (x1, y + 0.22, z + 0.05), (x0, y + 0.22, z + 0.05)], (0, 0, 0.02), 'lead', 0.004)
    for x0, x1, R in ((0.0, 8.45, A), (0.0, slant(7.2) + 0.05, B), (-9.45, -0.02, C), (-7.05, -0.02, D)): hiptiles(m, (x0, R['ridge'][0], R['ridge'][1] + 0.03), (x1, R['ridge'][0], R['ridge'][1] + 0.03), r, half=0.12)
    for k in range(46):  # the crest: a row of small round teeth
        x = 0.42 + k * 0.128; m.slab([(x + 0.045 * math.cos(q), 7.19, 6.36 + 0.05 * math.sin(q) + 0.02) for q in np.linspace(0, 2 * math.pi, 9)[:-1]], (0, 0.02, 0), 'hip', 0.002)
    m.slab([(0.03, B['ridge'][0], B['ridge'][1] - 0.04), (0.03, B['n'], B['eave'] - 0.02), (0.03, B['n'], B['eave'] - 0.32), (0.03, B['ridge'][0], B['ridge'][1] - 0.36)], (-0.05, 0, 0), 'zincpale', 0.003)  # the flashing down the step
    for (a, b, out) in (((6.2, 10.52, 3.9), (-0.05, 10.52, 3.86), (0, 1, 0)), ((0.1, 11.52, 2.7), (-7.05, 11.52, 2.66), (0, 1, 0)), ((-9.45, -0.12, 3.14), (0.0, -0.12, 3.1), (0, -1, 0)), ((-0.05, -0.12, 4.1), (6.3, -0.12, 4.06), (0, -1, 0))): gutter(m, a, b, out)
    pipe(m, [(6.1, 10.58, 3.88), (6.1, 10.56, 3.76), (6.1, 10.46, 3.6), (6.1, 10.46, 0.3)], (3.0, 1.4)); pipe(m, [(0.12, -0.18, 4.08), (0.12, -0.18, 3.98), (0.12, -0.07, 3.8), (0.12, -0.07, -0.3)], (3.2, 1.6)); pipe(m, [(-9.3, -0.18, 3.12), (-9.3, -0.18, 3.02), (-9.3, -0.07, 2.86), (-9.3, -0.07, -0.7)], (2.3, 0.8)); m.tube([(3.05, -0.09, 0.6), (3.05, -0.09, 4.5), (3.05, -0.09, 4.95)], 0.05, 'black', 14)
    # ---- chimneys: brick with a tall pot at the north-east, rendered ones along the rest
    stack(m, r, 6.95, 7.2, 0.5, 0.44, 5.9, 6.76, 'brick', [(0, 0)], pot=(0.12, 0.5)); stack(m, r, 0.34, 7.2, 0.6, 0.62, 5.7, 6.78, 'stackgrey', [(0, 0)], cap=0.03, pot=(0.12, 0.34)); m.tube([(0.34, 7.2, 7.1), (0.34, 7.2, 7.24)], 0.03, 'dark', 8)
    stack(m, r, 7.95, 2.6, 0.6, 0.95, 5.6, 6.85, 'stackgrey', [(0, 0)], pot=(0.13, 0.5)); stack(m, r, 0.45, 2.6, 0.6, 0.8, 5.6, 6.78, 'stackgrey', [(0, 0)], pot=(0.13, 0.46)); stack(m, r, -0.75, 2.6, 0.95, 0.6, 4.8, 6.0, 'stackgrey', [(0, 0)], pot=(0.12, 0.42)); stack(m, r, -9.05, 2.6, 0.6, 0.8, 4.7, 6.05, 'stackgrey', [(0, 0)], pot=(0.13, 0.34))
    # ---- the red porch of 1993: lapped boards, a glass roof on red bars, a door with curtains
    x0, x1, y0, y1, F, E, R = -2.12, 0.02, 11.4, 12.75, -0.25, 1.5, 2.12; xm = (x0 + x1) / 2; p = W(0, y1, *north, 14); a0, a1 = -x1, -x0
    DOOR = (a0 + 0.36, a0 + 1.02); WIN = (a0 + 1.33, a0 + 1.85, 0.62, 1.36); p.plate([(a0, F), (a1, F), (a1, E), (-xm, R), (a0, E)], -0.3, -0.29, 'room', 0)
    for a, b, c, d in ((a0, DOOR[0] - 0.06, F, E), (DOOR[1] + 0.2, WIN[0] - 0.05, F, E), (WIN[1] + 0.05, a1, F, E), (WIN[0] - 0.05, WIN[1] + 0.05, F, WIN[2] - 0.06)): p.lap(a, b, c, d, 0.0, 'red'); p.plate([(a, c), (b, c), (b, d), (a, d)], -0.05, -0.004, 'red', 0)
    for a, b, c, d in ((DOOR[0] - 0.06, DOOR[0], F, E), (DOOR[1], DOOR[1] + 0.06, F, E), (a0, a1, E - 0.07, E + 0.03), (WIN[0] - 0.05, WIN[1] + 0.05, WIN[2] - 0.06, WIN[2])): p.plate([(a, c), (b, c), (b, d), (a, d)], -0.05, 0.035, 'red', 0.004)
    p.plate([(DOOR[1] + 0.06, F), (DOOR[1] + 0.2, F), (DOOR[1] + 0.2, E - 0.07), (DOOR[1] + 0.06, E - 0.07)], -0.03, 0.01, 'white', 0.003); p.light(WIN[0], WIN[1], WIN[2], WIN[3], 0.04, 'red', -0.02, 0.04, 'pane'); p.light(DOOR[0], DOOR[1], F + 0.02, E - 0.08, 0.075, 'red', -0.01, 0.045, 'pane')
    for i, (a, b) in enumerate(((DOOR[0] + 0.09, DOOR[0] + 0.27), (DOOR[1] - 0.25, DOOR[1] - 0.09))): m.sheet([[p.at((a if i else a + (b - a) * 0) + (b - a) * (k / 8) * (1 - (0.45 * math.sin(math.pi * min(1, z * 1.1)) if not i else 0.3 * z)), E - 0.14 - z * 1.35, -0.045 + 0.012 * math.cos(k * 2.4)) for k in range(9)] for z in np.linspace(0, 1, 9)], 'cloth', 0.003, smooth=True)
    p.plate([(a0 + 0.55, E + 0.05), (a1 - 0.55, E + 0.05), (-xm, R - 0.17)], -0.03, 0.012, 'white', 0.003); hs = (R - E) / (xm - x0)
    for q in (-1, 1):
        fall_ = lambda t, h=0.0: (xm + q * (xm - x0 + 0.1) * t, R - hs * (xm - x0 + 0.1) * t + h); ax, az = fall_(0); bx, bz = fall_(1); up = V((q * hs, 0, 1)).normalized()
        for y in np.linspace(y0 + 0.05, y1 + 0.06, 6): m.beam((ax, y, az), (bx, y, bz), 0.05, 0.055, 'red', up=up)
        m.beam((bx, y0, bz), (bx, y1 + 0.08, bz), 0.05, 0.05, 'red', up=up); m.slab([(ax, y0, az + 0.028), (bx, y0, bz + 0.028), (bx, y1 + 0.06, bz + 0.028), (ax, y1 + 0.06, az + 0.028)][::q], up * 0.005, 'pane', 0)
        sd = W(x0 if q < 0 else x1, 0, (0, q, 0), (q, 0, 0), 15); lo, hi = sorted((q * y0, q * y1)); sd.lap(lo, hi, F, E, 0.0, 'red'); sd.plate([(lo, F), (hi, F), (hi, E), (lo, E)], -0.05, -0.004, 'red', 0); p.plate([(-ax - 0.0, az - 0.05), (-bx, bz - 0.05), (-bx, bz + 0.05), (-ax, az + 0.05)][::(1 if q < 0 else -1)], 0.03, 0.065, 'red', 0.004)
    m.beam((xm, y0, R + 0.03), (xm, y1 + 0.1, R + 0.03), 0.08, 0.05, 'red'); m.box((x0 + 0.02, x1 - 0.02), (y0, y1 + 0.5), (F - 0.5, F), 'concrete', 0.02)
    # ---- the little green shed against the north wall, slates loose on its roof
    x0, x1, y0, y1, F, H0, H1 = 3.45, 4.95, 10.42, 11.45, -0.1, 1.82, 2.62; zt = lambda x: H0 + (H1 - H0) * (x - x0) / (x1 - x0); g = W(0, y1, *north, 16); g.boards(-x1, -x0 - 0.75, F, lambda a: zt(-a) - 0.06, 'greendark', 0.15); g.plate([(-x1, F), (-x0 - 0.75, F), (-x0 - 0.75, zt(x0 + 0.75) - 0.07), (-x1, zt(x1) - 0.07)], -0.06, -0.01, 'dark', 0); g.plate([(-x0 - 0.82, F), (-x0 - 0.75, F), (-x0 - 0.75, zt(x0) + 0.1), (-x0 - 0.82, zt(x0) + 0.1)], 0.0, 0.05, 'greendark', 0.004)
    q = W(x1, 0, (0, 1, 0), (1, 0, 0), 17); q.boards(y0, y1, F, H1 - 0.06, 'greendark', 0.15); m.box((x0, x0 + 0.08), (y1 - 0.08, y1), (F, H0 - 0.04), 'white', 0.004)
    slope_ = lambda x, y, h=0.0: V((x, y, zt(x) + h)); m.slab([slope_(x0 - 0.1, y0), slope_(x1 + 0.08, y0), slope_(x1 + 0.08, y1 + 0.12), slope_(x0 - 0.1, y1 + 0.12)], (0, 0, 0.035), 'felt', 0.004); m.box((x0 - 0.1, x1 + 0.08), (y1 + 0.12, y1 + 0.145), (H0 - 0.1, H0 - 0.02), 'greendark', 0.003) if 0 else None
    for k in range(9): c = slope_(r.uniform(x0 + 0.35, x1 - 0.3), r.uniform(y0 + 0.25, y1 - 0.2), 0.045 + 0.012 * (k % 3)); a = r.uniform(0, 3); u, v = V((math.cos(a), math.sin(a), 0.29 * math.cos(a))) * 0.2, V((-math.sin(a), math.cos(a), -0.29 * math.sin(a))) * 0.12; m.slab([c - u - v, c + u - v, c + u + v, c - u + v], (0, 0, 0.012), 'slate' if k % 3 else 'clay', 0.002)
    # ---- the lean-to at the south-east corner: rendered, one long slope of slates, a wide green window
    x0, x1, y0, y1, LE, LS = 6.3, 9.9, -2.0, 2.2, 2.72, 0.52; zt = lambda y: LE + LS * (y - y0); WIN = (7.05, 8.7, 1.52, 2.52); k = W(0, y0, *south, 18)
    for a, b, c, d in ((x0 + 0.004, WIN[0], LOW, LE), (WIN[1], x1 - 0.004, LOW, LE), (WIN[0], WIN[1], LOW, WIN[2]), (WIN[0], WIN[1], WIN[3], LE)): k.plate([(a, c), (b, c), (b, d), (a, d)], -0.25, 0.0, 'render', 0)
    k.plate([(x0 - 0.05, LE - 0.2), (x1 + 0.05, LE - 0.2), (x1 + 0.05, LE - 0.06), (x0 - 0.05, LE - 0.06)], 0.0, 0.035, 'green', 0.004); k.plate([(WIN[0] - 0.1, WIN[2] - 0.12), (WIN[1] + 0.1, WIN[2] - 0.12), (WIN[1] + 0.1, WIN[2] - 0.0), (WIN[0] - 0.1, WIN[2] - 0.0)], -0.2, 0.07, 'concrete', 0.012); k.plate([(WIN[0], WIN[2]), (WIN[1], WIN[2]), (WIN[1], WIN[3]), (WIN[0], WIN[3])], -0.24, -0.23, 'room', 0); n = 3; f = (WIN[1] - WIN[0]) / n; zm = WIN[3] - 0.36
    for i in range(n + 1): a = WIN[0] + f * i; k.plate([(max(a - 0.035, WIN[0]), WIN[2]), (min(a + 0.035, WIN[1]), WIN[2]), (min(a + 0.035, WIN[1]), WIN[3]), (max(a - 0.035, WIN[0]), WIN[3])], -0.16, -0.04, 'green', 0.004)
    for i in range(n):
        for c, d, off in ((zm, WIN[3], -0.05 if i != 1 else -0.02), (WIN[2], zm, -0.07)): a, b = WIN[0] + f * i + 0.03, WIN[0] + f * (i + 1) - 0.03; k.light(a, b, c + 0.01, d - 0.005, 0.035, 'green', off, 0.035, 'pane', bars=(0.5,)); CLEAR.append([tuple(map(float, k.at(p, z, off - 0.012))) for p, z in ((a + 0.04, c + 0.05), (b - 0.04, c + 0.05), (b - 0.04, d - 0.045), (a + 0.04, d - 0.045))])
        for j in (0, 1): c = WIN[0] + f * (i + 0.08 + 0.55 * j); m.sheet([[k.at(c + 0.22 * q / 8, z, -0.17 + 0.012 * math.cos(q * 2.6)) for q in range(9)] for z in (WIN[3] - 0.03, WIN[2] + 0.04)], 'drape', 0.003, smooth=True)
    e = W(x1, 0, (0, 1, 0), (1, 0, 0), 19); e.plate([(y0 + 0.004, LOW), (y1 - 0.004, LOW), (y1 - 0.004, zt(y1)), (y0 + 0.004, LE)], -0.25, 0.0, 'render', 0); e.plate([(y0 - 0.1, LE - 0.18), (y1, zt(y1) - 0.13), (y1, zt(y1) + 0.03), (y0 - 0.1, LE - 0.02)], 0.002, 0.03, 'dark', 0.003); q = W(x0, 0, (0, -1, 0), (-1, 0, 0), 20); q.plate([(0, LOW), (-y0 - 0.004, LOW), (-y0 - 0.004, LE), (0, zt(0))], -0.25, 0.0, 'render', 0)
    b = W(0, y1, *north, 22); b.plate([(-x1 + 0.004, LOW), (-8.4, LOW), (-8.4, zt(y1) - 0.02), (-x1 + 0.004, zt(y1) - 0.02)], -0.25, 0.0, 'render', 0); slope(m, lambda y: (x0 - 0.06, x1 + 0.06), (0.0, zt(0.0)), (y0 - 0.12, zt(y0 - 0.12)), 61); slope(m, lambda y: (8.42, x1 + 0.06), (y1 + 0.03, zt(y1 + 0.03)), (0.0, zt(0.0)), 63); m.box((8.4, x1 + 0.05), (y1 - 0.08, y1 + 0.07), (zt(y1) - 0.03, zt(y1) + 0.06), 'hip', 0.02); m.box((x0, 8.4), (-0.09, 0.02), (zt(0) - 0.02, zt(0) + 0.09), 'lead', 0.01)
    gutter(m, (x0 - 0.06, y0 - 0.12, LE - 0.16), (x1 + 0.06, y0 - 0.12, LE - 0.19), (0, -1, 0)); pipe(m, [(x0 + 0.03, y0 - 0.17, LE - 0.18), (x0 + 0.03, y0 - 0.17, LE - 0.3), (x0 + 0.03, y0 - 0.06, LE - 0.42), (x0 + 0.03, y0 - 0.06, 0.6)], (1.9,))
    c, d, nn = V((9.05, 0.35, zt(0.35))), V((0, -1, -LS)).normalized(), V((0, -LS, 1)).normalized()  # its rooflight, lying in the slates
    for (u0, u1, v0, v1) in ((-0.36, 0.36, -0.5, -0.43), (-0.36, 0.36, 0.43, 0.5), (-0.36, -0.29, -0.43, 0.43), (0.29, 0.36, -0.43, 0.43)): m.slab([c + V((u, 0, 0)) + d * v + nn * 0.02 for u, v in ((u0, v0), (u0, v1), (u1, v1), (u1, v0))], nn * 0.07, 'flash', 0.004)
    m.slab([c + V((u, 0, 0)) + d * v + nn * 0.05 for u, v in ((-0.3, -0.44), (-0.3, 0.44), (0.3, 0.44), (0.3, -0.44))], nn * 0.012, 'pane', 0)
    # ---- the south porch: white boards below glass, a brown door in its east side, a slate roof under red ridge tiles
    x0, x1, y0, F, E, R = -4.9, -3.05, -1.4, -0.45, 1.42, 1.98; xm = (x0 + x1) / 2; e = W(x1, 0, (0, 1, 0), (1, 0, 0), 23); f = W(0, y0, *south, 24); w = W(x0, 0, (0, -1, 0), (-1, 0, 0), 25); hs = (R - E) / (x1 - xm)
    e.plate([(y0, F), (-1.0, F), (-1.0, E), (y0, E)], -0.05, 0.0, 'white', 0.004); e.plate([(-1.0, F), (0, F), (0, E), (-1.0, E)], -0.06, -0.03, 'room', 0); e.light(-0.93, -0.12, F + 0.75, E - 0.12, 0.09, 'brown', 0.0, 0.05, 'pane', bars=(0.5,)); e.plate([(-0.84, 0.86), (-0.21, 0.86), (-0.21, 0.885), (-0.84, 0.885)], -0.03, 0.0, 'brown', 0.002)
    for a, b, c, d in ((-1.0, -0.93, F, E), (-0.12, 0.0, F, E), (-1.0, 0.0, E - 0.12, E), (-0.93, -0.12, F, F + 0.75)): e.plate([(a, c), (b, c), (b, d), (a, d)], -0.03, 0.02, 'brown', 0.005)
    f.boards(x0, x1, F, 0.35, 'white', 0.12); f.plate([(x0, 0.35), (x1, 0.35), (x1, E), (x0, E)], -0.3, -0.29, 'room', 0); [f.light(x0 + 0.03 + 0.6 * i, x0 + 0.61 + 0.6 * i, 0.37, E - 0.04, 0.05, 'white', 0.0, 0.045, 'pane', bars=(0.5,)) for i in range(3)]; f.plate([(x0, E - 0.03), (x1, E - 0.03), (xm, R - 0.05)], -0.05, 0.0, 'white', 0.003); w.plate([(0, F), (1.4, F), (1.4, E), (0, E)], -0.05, 0.0, 'white', 0.004)
    for q in (-1, 1):
        d = V((q, 0, -hs)).normalized(); nn = V((q * hs, 0, 1)).normalized(); long = (x1 - xm + 0.12) * math.hypot(1, hs); ee = V((0, q, 0)); at = lambda a, u: V((xm, -0.72, R)) + ee * a + d * u; h = 0.8; slates(m, at, nn, [[(-h, 0.0), (h, 0.0), (h, long), (-h, long)]], 71 + q, long); m.slab([at(a, u) - nn * 0.03 for a, u in ((-h + 0.02, 0.03), (h - 0.02, 0.03), (h - 0.02, long - 0.03), (-h + 0.02, long - 0.03))], nn * 0.026, 'dark', 0)
        a, b = xm, xm + q * (x1 - xm + 0.12); f.plate([(a, R - 0.13), (b, R - hs * abs(b - a) - 0.13), (b, R - hs * abs(b - a) + 0.02), (a, R + 0.02)][::(1 if q > 0 else -1)], 0.09, 0.115, 'brown', 0.003)
    hiptiles(m, (xm, -1.54, R + 0.03), (xm, 0.02, R + 0.03), r, half=0.1); m.box((x0 + 0.02, x1 - 0.02), (y0 - 0.25, 0), (F - 0.6, F), 'concrete', 0.02)
    # ---- what they are made of
    paint = lambda c, worn=0.35: lambda p: (lambda g: (g[0], g[1], 0.0, g[3]))(L.gloss(c, 0.3, 0.2, worn, under=(0.24, 0.2, 0.16), rough=0.4)(p))
    bed = L.lime((0.4, 0.37, 0.31)); stone = L.pointed(L.warm((0.27, 0.24, 0.2), (0.335, 0.28, 0.205), 0.25), bed, 0.26)  # browner than most of the island's, big and squared, thin pale joints (P370, P833)
    def roof(p):  # slates with orange lichen here and there
        g = slate(p); k = p.ramp(p.m('ADD', p.noise(5, 8, 0.75, (0.6, 1, 1)), p.m('MULTIPLY', p.noise(0.8, 3), 0.35)), 0.79, 0.84); return p.mix(p.m('MULTIPLY', k, 0.7), g[0], (0.42, 0.2, 0.035)), g[1], 0.0, g[3]
    def shaft(p): g = render(p); k = p.ramp(p.noise(7, 8, 0.74, shift=3), 0.45, 0.75); return p.mix(p.m('MULTIPLY', k, 0.6), g[0], (0.13, 0.14, 0.095)), g[1], 0.0, g[3]
    clay = lambda a, b: lambda p: (p.mix(p.m('MULTIPLY', p.ramp(p.noise(9, 8, 0.74), 0.55, 0.75), 0.6), p.mix(L.own(p), a, b), (0.2, 0.17, 0.12)), 0.9, 0.0, p.m('MULTIPLY', p.noise(60, 5), 0.0015))
    fabric = lambda c: lambda p: (p.mix(p.noise(6, 5), tuple(v * 0.75 for v in c), c), 0.95, 0.0, p.m('MULTIPLY', p.noise(200, 2), 0.0004))
    return m.done({'slate': roof, 'hip': clay((0.3, 0.13, 0.065), (0.42, 0.2, 0.1)), 'clay': clay((0.36, 0.13, 0.07), (0.5, 0.2, 0.11)), 'brick': clay((0.2, 0.06, 0.04), (0.34, 0.11, 0.07)), 'granite': stone, 'mortar': bed, 'render': render, 'stackgrey': shaft, 'white': L.white, 'green': paint((0.1, 0.3, 0.17), 0.5), 'greendark': paint((0.012, 0.075, 0.035), 0.3), 'red': paint((0.17, 0.018, 0.012)),
                   'brown': paint((0.16, 0.045, 0.02)), 'room': lambda p: ((0.022, 0.021, 0.02), 0.9, 0.0, 0.0), 'pane': L.pane, 'dark': L.black, 'black': L.dullblack, 'lead': L.zinc, 'zincpale': L.galv, 'flash': L.dullblack, 'concrete': L.concrete, 'felt': L.felt, 'cloth': fabric((0.6, 0.58, 0.52)), 'drape': fabric((0.3, 0.2, 0.15))})

if __name__ == '__main__':
    o = slatehouse(); os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in q] for q in CLEAR], open('/tmp/close/slatehouse_glass.json', 'w'))
    if 'look' in sys.argv:
        for i, a in enumerate((((-7.5, 24, 2.6), (0.5, 10, 2.3), 40), ((20, -7, 5.4), (3, 0, 2.6), 38), ((15, -12, 4.3), (7, 1, 3.6), 36))): (str(i) in sys.argv or not any(q in sys.argv for q in '012')) and picture(o, f'/tmp/s/sh{i}.png', *a, 1100, 700)
    else: bake(o, int(os.environ.get('SIZE', 4096))); flatten(o, slatehouse)
