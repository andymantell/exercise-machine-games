# Gallos, SC177, a fishing boat of St Mary's: 7.36 m, built in plastic in 2005 (the government's list of fishing vessels, January 2017). From two photographs of the spring of 2011: her port side on her mooring with her riding sail set (Peter Copeland, flickr.com/photos/95392666@N00/5731772992) and her port bow, dried out (Jeremy Pearson, flickr.com/photos/jeremy73/5522982061).
# Both places they were taken from were worked out together with the boat from the corners of her cabin, its windows and roof, her rail and lettering, her length, and the lens of the second: 1 to 2 pixels off, 2 to 4 cm.
# Measured: hull above the water, the raised foredeck, cabin, windows, roof and what is on it, davit, net hauler, gantry, mast, sail, the cage over her stern, buoys. Judged: her starboard side (taken as the port), the after face of the cabin, the deck and what lies on it, her stern, and what is under water. x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
SERIF = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
flip = lambda p, q: V((p[0], p[1] * q, p[2])); lerp = lambda a, b, t: a + (b - a) * t

class Shape:  # a small round-bilged working boat, by the lines on her side: boot (the top of her white band), line (where the dark band begins), gun (the top of her side)
    def __init__(s, X, line, lz, gun, gz, bx, boot, bz, stem, kx, keel, bx2, body):  # stem: x of her stem at the boot, the line and the top
        c = lambda y, tip: Curve(list(X) + [tip], list(y) + [0.0]); s.stem = stem; s.ly, s.gy, s.lz, s.gz = c(line, stem[1]), c(gun, stem[2]), Curve(list(X) + [stem[1]], lz), Curve(list(X) + [stem[2]], gz); s.by, s.bz = Curve(list(bx) + [stem[0]], list(boot) + [0.0]), Curve([bx[0], stem[0]], bz); s.keel, s.body = Curve(kx, keel), Curve(bx2, body); s.aft = bx[0]
    def side(s, u, t):  # u: 0 at her stern to 1 at her stem; t: 0 at the boot, 1 at the line
        xb, xl = lerp(s.aft, s.stem[0], u), lerp(0.0, s.stem[1], u); a, b = V((xb, s.by(xb), s.bz(xb))), V((xl, s.ly(xl), s.lz(xl))); k = math.sin(math.pi * t); return a.lerp(b, t) + V((0, 0.035 * k * min(1, (1 - u) * 14), 0))
    def belly(s, u, a):  # a: 0 on the middle line to 1 at the boot
        x = lerp(s.aft, s.stem[0], u); y, z, k = float(s.by(x)), float(s.bz(x)), float(s.body(x)); w = soft(u, 0.55, 0.97); h = a * math.pi / 2; return V((x, y * lerp(math.sin(h), a, w), z - (z - k) * lerp(math.cos(h), (1 - a) ** 1.15, w)))
    def top(s, u, o=0.0): x = lerp(0.0, s.stem[2], u); return V((x, max(0.0, float(s.gy(x)) + o * min(1, (1 - u) * 14)), float(s.gz(x))))
U = np.concatenate([np.linspace(0, 0.75, 40), np.linspace(0.76, 0.96, 24), 1 - 0.04 * np.linspace(0.92, 0, 14) ** 1.6])

def within(s, x, z, most=9.0):  # how far out something may reach inside her at this height without coming through her side
    c = [s.side(min(1, max(0, (x - s.aft * (1 - t)) / ((s.stem[0] - s.aft) * (1 - t) + s.stem[1] * t))), t) for t in np.linspace(0, 1, 15)]; return max(0.01, min(most, float(np.interp(z, [p.z for p in c], [p.y for p in c])) - 0.03))

def shell(m, s, band=0.09, belt=0.03, thick=0.06, floor=0.33, fore=4.2, colours=('hull', 'boot', 'foul', 'belt', 'trim'), snug=False):  # her sides, bottom, keel, the dark band along her top and the inside of her bulwark
    paint, white, foul, dark, trim = colours
    for q in (1, -1):
        m.sheet([[flip(s.side(u, t), q) for t in np.linspace(0, 1, 9)] for u in U], paint, flip=q > 0)
        drop = lambda u: (lambda k: k)(1 - min(0.5, band / max(0.05, float(s.bz(lerp(s.aft, s.stem[0], u)) - s.body(lerp(s.aft, s.stem[0], u))))) * 0.72)
        m.sheet([[flip(s.belly(u, a), q) for a in np.linspace(drop(u), 1, 3)] for u in U], white, flip=q > 0); m.sheet([[flip(s.belly(u, a * drop(u)), q) for a in np.linspace(0, 1, 13)] for u in U], foul, flip=q > 0)
        ln = lambda u, o, z=0.0: flip(s.side(u, 1) + V((0, o * min(1, (1 - u) * 14 + 0.12), z)), q)
        m.sheet([[ln(u, 0.0, -0.012), ln(u, 0.02, -0.01), ln(u, 0.024, 0.0), ln(u, 0.02, 0.012), ln(u, 0.004, 0.014)] for u in U], trim, flip=q > 0)
        m.sheet([[ln(u, 0.004, 0.012), ln(u, belt * 0.9, 0.016), flip(s.top(u, belt) + V((0, 0, -0.012)), q), flip(s.top(u, belt - 0.012), q)] for u in U], dark, flip=q > 0)
        cap = [u for u in U if u * s.stem[2] < fore + 0.05] + [(fore + 0.06) / s.stem[2]]; m.sheet([[flip(s.top(u, o) + V((0, 0, h)), q) for o, h in ((belt + 0.006, -0.02), (belt + 0.006, 0.006), (belt - 0.004, 0.016), (-thick + 0.004, 0.016), (-thick - 0.006, 0.006), (-thick - 0.006, -0.02))] for u in cap], trim, flip=q > 0); m.sheet([[flip(s.top(u, -thick), q), *([flip(V((s.top(u).x, within(s, s.top(u).x, h, s.top(u, -thick - 0.03).y), h)), q) for h in np.linspace(s.top(u).z - 0.1, floor, 5)] if snug else [flip(s.top(u, -thick - 0.03) + V((0, 0, floor - s.top(u).z)), q)])] for u in cap], 'inside', flip=q > 0)
    # her transom
    e = [s.belly(0, a) for a in np.linspace(0, 1, 10)] + [s.side(0, t) for t in np.linspace(0.15, 1, 7)] + [s.top(0)]; z = lambda p: p.z
    lo, hi = float(s.bz(s.aft)) - band, float(s.bz(s.aft)); wide = lambda h: float(np.interp(h, [p.z for p in e], [p.y for p in e])); at = lambda h: float(np.interp(h, [p.z for p in e], [p.x for p in e])); T = float(s.gz(0)); zl = float(s.lz(0))
    for a, b, n, c in ((e[0].z, lo, 7, foul), (lo, hi, 3, white), (hi, zl, 7, paint), (zl, T, 3, dark)): m.sheet([[(at(h) - 0.004, wide(h) * w, h) for w in np.linspace(-1, 1, 13)] for h in np.linspace(a, b, n)], c, smooth=False)
    m.box((-0.012, thick), (-float(s.gy(0)), float(s.gy(0))), (T - 0.004, T + 0.016), trim, 0.006); m.slab([(thick, y, h) for y, h in ((-wide(T) + 0.05, floor), (wide(T) - 0.05, floor), (wide(T) - 0.04, T), (-wide(T) + 0.04, T))], (-0.02, 0, 0), 'inside', 0); m.tube([(-0.02, -wide(zl), zl), (-0.02, wide(zl), zl)], 0.016, trim, 8)
    # keel, with the propeller and rudder behind it
    xs = np.linspace(0.75, s.stem[0] - 0.01, 40); w = 0.045
    for q in (1, -1): m.sheet([[(x, 0, float(s.keel(x)) - 0.004), (x, q * w, float(s.keel(x))), (x, q * (w + 0.01), min(float(s.body(x)) + 0.05, float(s.bz(x)) - 0.02))] for x in xs], foul, flip=q > 0)
    m.slab([(0.75, -w, float(s.keel(0.75))), (0.75, w, float(s.keel(0.75))), (0.75, w, float(s.body(0.75)) + 0.05), (0.75, -w, float(s.body(0.75)) + 0.05)], (0.01, 0, 0), foul, 0); K = float(s.keel(0.75)); m.slab([(0.36, -0.02, K + 0.05), (0.62, -0.02, K + 0.05), (0.56, -0.02, -0.06), (0.38, -0.02, -0.06)], (0, 0.04, 0), foul, 0.012); m.tube([(0.74, 0, K + 0.3), (0.63, 0, K + 0.3)], 0.022, 'steel', 12)
    for k in range(3): a = k * 2.094; m.slab([(0.68, 0.03 * math.cos(a), K + 0.3 + 0.03 * math.sin(a)), (0.70, 0.19 * math.cos(a - 0.35), K + 0.3 + 0.19 * math.sin(a - 0.35)), (0.67, 0.21 * math.cos(a), K + 0.3 + 0.21 * math.sin(a)), (0.65, 0.18 * math.cos(a + 0.35), K + 0.3 + 0.18 * math.sin(a + 0.35))], (0.008, 0, 0), 'bronze', 0.002)
    # her deck
    m.sheet([[(x, y * (within(s, x, floor, float(s.gy(max(0.02, x))) - thick - 0.02) if snug else float(s.gy(max(0.02, x))) - thick - 0.055), floor) for y in np.linspace(-1, 1, 9)] for x in np.linspace(0.03, fore + 0.05, 24)], 'deck', smooth=False)

def buoy(m, at, r, mat='pink', axis=(0, 0, 1), cap='navy'):  # a blown-up buoy with its eye at the top
    a = V(axis).normalized(); m.turned([(-r, 0.0)] + [(-r * math.cos(t), r * math.sin(t)) for t in np.linspace(0.2, 2.75, 16)] + [(r * 0.98, r * 0.30), (r * 1.12, r * 0.26)], at, a, mat, 30); m.turned([(r * 1.06, r * 0.27), (r * 1.2, r * 0.24), (r * 1.26, r * 0.12), (r * 1.27, 0)], at, a, cap, 18)

def cone(m, top, mid, low, r, mat='black'):  # the two black shapes, point to point, that say she is fishing
    for a, b in ((top, mid), (low, mid)): d = V(b) - V(a); m.turned([(0, 0.0), (0.001, r), (d.length, 0.006)], a, d, mat, 28)

def hose(m, path, r, mat, n=60):  # a hose laid smoothly through these points
    from scipy.interpolate import CubicSpline
    p = np.array(path, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; m.tube([V(q) for q in CubicSpline(t, p)(np.linspace(0, t[-1], n))], r, mat, 10)

def lamp(m, at, axis, r=0.07, long=0.12, mat='marks'): m.turned([(-long, 0.0), (-long, r * 0.5), (-long * 0.3, r * 0.92), (0, r), (0.012, r), (0.012, r * 0.9)], at, axis, mat, 22); m.turned([(0.006, r * 0.9), (0.012, 0.0)], at, axis, 'glass', 22)

GX = [0.0, 0.8, 1.6, 2.6, 3.6, 4.5, 5.3, 6.0, 6.5, 7.0, 7.2]
S = Shape(GX, [1.168, 1.353, 1.487, 1.56, 1.547, 1.438, 1.315, 1.148, 0.899, 0.471, 0.26], [0.751, 0.70, 0.65, 0.638, 0.707, 0.824, 0.946, 1.064, 1.178, 1.318, 1.385, 1.424], [1.179, 1.365, 1.497, 1.572, 1.559, 1.45, 1.328, 1.165, 0.918, 0.49, 0.275], [0.925, 0.865, 0.815, 0.82, 0.904, 1.006, 1.111, 1.225, 1.345, 1.479, 1.54, 1.596],
    [0.05, 0.8, 1.6, 2.6, 3.6, 4.5, 5.3, 6.0, 6.5], [1.09, 1.27, 1.40, 1.47, 1.45, 1.32, 1.05, 0.70, 0.36], [0.066, 0.062], (6.842, 7.326, 7.36), [0.0, 0.75, 3.0, 5.5, 6.3, 6.7, 6.842], [-0.62, -0.62, -0.60, -0.55, -0.50, -0.42, 0.05], [0.0, 1.0, 2.6, 4.0, 5.3, 6.2, 6.7, 6.842], [-0.03, -0.16, -0.32, -0.36, -0.36, -0.34, -0.25, 0.05])
F, D, AFT = 0.33, 1.555, 4.22  # the working deck; the raised foredeck; its after end
CW = lambda x, z: 0.755 + 0.007 * (x - 4.8) - 0.055 * (z - 2.0); CF = lambda z: 5.63 + 0.165 * (z - 1.835) / 0.455  # her cabin's side; the front of it at the edge of the middle window
FX = lambda y, z: 5.72 + 0.20 * (z - 1.835) - 0.24 * max(0, abs(y) - 0.2)

def foredeck(m):  # raised, with a white side leaning in from her rail to just before the stem
    xs = np.concatenate([np.linspace(AFT, 6.4, 26), np.linspace(6.48, 7.27, 18)]); hi = lambda x: max(D, float(S.gz(x)) + 0.008); y0, y1 = lambda x: max(0.02, float(S.gy(x)) - 0.045), lambda x: max(0.0, float(S.gy(x)) - 0.045 - 0.10 * min(1, (hi(x) - float(S.gz(x))) / 0.5))
    for q in (1, -1):
        r = lambda x: [(y0(x), float(S.gz(x)) - 0.02), (lerp(y0(x), y1(x), 0.5), lerp(float(S.gz(x)), hi(x), 0.5)), (y1(x), hi(x) - 0.02), (max(0, y1(x) - 0.008), hi(x) - 0.005), (max(0, y1(x) - 0.025), hi(x))]; m.sheet([[(x, q * y, z) for y, z in r(x)] for x in xs], 'white', flip=q > 0); m.sheet([[(x, q * max(0, y1(x) - 0.025) * t, hi(x) + 0.03 * (1 - t * t) * min(1, y1(x) * 2)) for t in np.linspace(0, 1, 6)] for x in xs], 'grey', flip=q < 0)
        m.sheet([[(x, q * lerp(0.0, float(S.gy(x)) + 0.01, t), float(S.gz(x)) + 0.012) for t in (0, 0.5, 1)] for x in np.linspace(7.0, 7.355, 12)], 'trim', flip=q < 0)
        m.slab([(AFT, q * y, z) for y, z in ((0.33, F), (y0(AFT), F), (y0(AFT), float(S.gz(AFT))), (y1(AFT), D), (0.33, D))][::-q], (0.03, 0, 0), 'white', 0.004)
    m.box((AFT + 0.01, 5.0), (-0.34, 0.34), (F, F + 0.01), 'deck', 0); [m.box((AFT, 5.2), (y - 0.01, y + 0.01), (F, D), 'grey', 0) for y in (-0.35, 0.35)]
    # a bollard with a bar through it, her anchor rope and chain, a lamp on the foredeck, fairleads
    m.box((6.68, 6.79), (-0.055, 0.055), (D, 1.76), 'alloy', 0.012); m.tube([(6.735, -0.15, 1.70), (6.735, 0.15, 1.70)], 0.017, 'steel', 12)
    for q in (1, -1): m.rail([(7.13, q * 0.13, 1.56), (7.13, q * 0.15, 1.64), (7.0, q * 0.22, 1.63), (6.98, q * 0.23, 1.54)], 0.013, 0.04, 'steel')
    m.tube([(6.735, 0.0, 1.68), (6.95, -0.06, 1.63), (7.18, -0.12, 1.61), (7.37, -0.15, 1.52), (7.42, -0.16, 1.30)], 0.014, 'line', 8); m.tube([(6.72, 0.04, 1.68), (7.0, 0.1, 1.64), (7.26, 0.2, 1.60), (7.35, 0.22, 1.45), (7.31, 0.215, 1.15), (7.30, 0.21, 0.95)], 0.012, 'hemp', 8)
    lamp(m, (6.09, -0.30, 1.70), (1, 0.25, -0.1), 0.085, 0.13, 'alloy'); m.tube([(6.05, -0.3, 1.55), (6.05, -0.3, 1.66)], 0.018, 'alloy', 8)
    r = np.random.default_rng(3)
    for k in range(26): c = V((5.62 + r.normal() * 0.13, -0.93 + r.normal() * 0.09, 1.60 + abs(r.normal()) * 0.045)); a = r.uniform(0, 3.14); R = r.uniform(0.09, 0.17); q = V((0, 0, 1)).rotation_difference(V((r.normal() * 0.35, r.normal() * 0.35, 1))).to_matrix(); m.tube([c + q @ V((R * math.cos(t), R * 0.75 * math.sin(t + a * 0.1), 0.01 * math.sin(3 * t))) for t in np.linspace(0, 6.2, 20)], 0.011, 'line' if k % 3 else 'hemp', 6)
    # the davit over her starboard side, and the snatch block that hangs from it
    m.rail([(5.1, -1.170, D - 0.02), (5.1, -1.170, 2.375), (5.1, -1.640, 2.375)], 0.045, 0.12, 'alloy'); m.turned([(0, 0.09), (0.012, 0.09), (0.014, 0.05)], (5.1, -1.170, D), (0, 0, 1), 'alloy', 20); m.tube([(5.1, -1.500, 2.335), (5.1, -1.500, 2.22)], 0.012, 'steel', 8)
    m.turned([(-0.035, 0.02), (-0.034, 0.075), (-0.012, 0.055), (0.012, 0.055), (0.034, 0.075), (0.035, 0.02)], (5.1, -1.475, 2.0), (1, 0, 0), 'steel', 22)
    for x in (-0.045, 0.045): m.slab([(5.1 + x, y, z) for y, z in ((-1.540, 1.92), (-1.410, 1.92), (-1.400, 2.03), (-1.440, 2.07), (-1.480, 2.05), (-1.515, 2.09), (-1.485, 2.16), (-1.470, 2.22), (-1.530, 2.22), (-1.565, 2.10))], (0.008 if x > 0 else -0.008, 0, 0), 'dark', 0.002)

def cabin(m):
    E0, E1, T = 1.80, 2.325, 2.44; ax = lambda z: 4.225 - 0.10 * (z - 1.6)
    for q in (1, -1):
        P = lambda x, z, o=0.0: flip((x, CW(x, z) + o, z), q); r = (lambda c: c) if q < 0 else (lambda c: [c[1], c[0], c[3], c[2]]); fx = lambda z: FX(CW(5.5, z), z); g = lambda f0, f1, zs, n=5: m.sheet([[P(lerp(f0(z), f1(z), u), z) for z in zs] for u in np.linspace(0, 1, n)], 'white', 0.03, flip=q > 0, smooth=False)
        # her side: a window forward of her door and one in it
        g(ax, fx, (D - 0.01, D + 0.034, E0), 9); g(ax, fx, (E1, T), 9); wall(m, r([P(fx(E0), E0), P(4.88, E0), P(4.88, E1), P(fx(E1), E1)]), r([P(5.46, 1.825), P(5.0, 1.82), P(4.965, 2.30), P(5.50, 2.318)]), 0.055, 0.03); wall(m, r([P(4.88, E0), P(ax(E0), E0), P(ax(E1), E1), P(4.88, E1)]), r([P(4.80, 1.812), P(4.39, 1.805), P(4.355, 2.292), P(4.775, 2.297)]), 0.055, 0.03)
        m.beam(P(4.375, 2.045, 0.0), P(4.79, 2.052, 0.0), 0.03, 0.02, 'marks', P(5, 2, 1) - P(5, 2)); [m.beam(P(x0, 1.83, -0.01), P(x0 - 0.015, 2.29, -0.01), 0.022, 0.012, 'frame', P(5, 2, 1) - P(5, 2)) for x0 in (5.26, 4.60)]
        # the front: half the middle window, then one on each side of it, the wall bent back between them
        W = lambda y, z: flip((FX(y, z), y, z), q); yc = lambda z: CW(5.5, z); o = lambda a, b: [W(a(E0), E0), W(b(E0), E0), W(b(E1), E1), W(a(E1), E1)]; c = lambda y0, y1, y2, y3, z0=1.82, z1=2.31: [W(y0, z0), W(y1, z0), W(y2, z1), W(y3, z1)]; k = (lambda l: l) if q > 0 else r
        wall(m, k(o(lambda z: 0.30, yc)), k(c(0.40, 0.655, 0.665, 0.40)), 0.06, 0.03); [m.sheet([[W(y, z) for z in zs] for y in ys], 'white', 0.03, flip=q < 0, smooth=False) for zs in ((D - 0.01, D + 0.034, E0), (E1, T)) for ys in ((0.0, 0.2, 0.3), (0.3, yc(2.0)))]; m.sheet([[W(y, z) for z in (E0, E1)] for y in (0.265, 0.30)], 'white', 0.03, flip=q < 0, smooth=False)
        # the wide roof with its sloping edge
    wall(m, [(FX(0, 1.80), -0.265, 1.80), (FX(0, 1.80), 0.265, 1.80), (FX(0, 2.325), 0.265, 2.325), (FX(0, 2.325), -0.265, 2.325)], [(FX(0, 1.82), -0.205, 1.82), (FX(0, 1.82), 0.205, 1.82), (FX(0, 2.31), 0.21, 2.31), (FX(0, 2.31), -0.21, 2.31)], 0.06, 0.03)
    # her cabin's foot is sealed with a dark line
    for q in (1, -1): m.tube([flip((FX(y, D), y + 0.004, D + 0.012), q) for y in (0, 0.2, 0.5, CW(5.5, D))] + [flip((x, CW(x, D) + 0.006, D + 0.012), q) for x in (5.4, 4.8, 4.25)], 0.014, 'black', 8)
    lo = [(5.86, 0.0, 2.455), (5.855, 0.35, 2.455), (5.735, 0.79, 2.455), (4.9, 0.80, 2.44), (3.89, 0.775, 2.425), (3.86, 0.4, 2.425), (3.855, 0.0, 2.425)]; hi = [(5.79, 0.0, 2.62), (5.785, 0.34, 2.62), (5.665, 0.745, 2.615), (4.9, 0.75, 2.60), (4.12, 0.72, 2.56), (4.08, 0.4, 2.565), (4.08, 0.0, 2.565)]
    for q in (1, -1): m.sheet([[flip(p, q) for p in lo], [flip(p, q) for p in hi]], 'roof', smooth=False, flip=q < 0); m.sheet([[flip(p, q) for p in hi], [(p[0], 0, p[2] + 0.03) for p in hi]], 'roof', smooth=False, flip=q < 0); m.sheet([[flip(p, q) for p in lo], [(p[0], 0, p[2] + 0.003) for p in lo]], 'white', smooth=False, flip=q > 0); m.tube([flip(p, q) for p in hi], 0.012, 'roof', 8); m.tube([flip(p, q) for p in lo], 0.009, 'roof', 8)
    a, b = V((5.86, 0, 2.455)), V((5.79, 0, 2.62)); m.words('GALLOS', a.lerp(b, 0.17) + V((0.004, 0, 0.002)), (0, 1, 0), tuple(b - a), 0.115, 'ink', SERIF, 1.0); k = len(m.parts) - 1; m.bend(k, lambda p: V((p.x, p.y * 1.32, p.z)))
    for q in (1, -1): m.box((4.86, 4.95), sorted((q * 0.752, q * 0.83)), (2.33, 2.415), 'black', 0.012); m.turned([(0, 0.03), (0.01, 0.028)], (4.905, q * 0.83, 2.37), (0, q, 0), 'red' if q > 0 else 'green', 16)
    # the after face, with the doorway to starboard, and the inside
    m.slab([(ax(z), y, z) for y, z in ((0.72, D), (0.70, T), (-0.02, T), (-0.02, D))], (0.03, 0, 0), 'white', 0); m.slab([(ax(z), y, z) for y, z in ((-0.56, D), (-0.56, T), (-0.70, T), (-0.72, D))], (0.03, 0, 0), 'white', 0); m.box((ax(T), ax(T) + 0.03), (-0.6, 0.02), (2.28, T), 'white', 0); frame(m, [V((ax(z), y, z)) for y, z in ((0.58, 1.85), (0.14, 1.85), (0.14, 2.27), (0.58, 2.27))], 0.05)
    m.box((4.27, 5.6), (-0.70, 0.70), (D - 0.62, D - 0.60), 'dark', 0); m.box((5.15, 5.62), (-0.68, 0.68), (D - 0.2, 1.80), 'grey', 0.02); m.box((5.25, 5.42), (-0.5, -0.12), (1.80, 2.02), 'dark', 0.02); m.box((5.25, 5.4), (0.28, 0.58), (1.80, 1.98), 'dark', 0.02); m.turned([(-0.01, 0.16), (0.0, 0.175), (0.01, 0.16)], (5.07, 0.2, 1.80), (-1, 0, 0.35), 'dark', 24); m.sheet([[(x, y, 2.41) for y in (-0.68, 0, 0.68)] for x in (4.2, 5.75)], 'white', smooth=False)

def roof(m):
    # the radar on its stool, a floodlight and a horn before it, the raft behind, a mast that leans aft with a bar across it
    m.box((5.05, 5.33), (-0.13, 0.13), (2.60, 2.635), 'alloy', 0.006); m.turned([(0.0, 0.10), (0.02, 0.13), (0.10, 0.155), (0.12, 0.20)], (5.19, 0, 2.69), (0, 0, 1), 'dark', 30); [m.beam((5.19 + x, y, 2.62), (5.19 + x, y, 2.74), 0.03, 0.03, 'dark') for x in (-0.1, 0.1) for y in (-0.1, 0.1)]; m.turned([(0, 0.19), (0.03, 0.235), (0.1, 0.25), (0.105, 0.253), (0.11, 0.25), (0.19, 0.235), (0.235, 0.20), (0.25, 0.12), (0.253, 0.0)], (5.19, 0, 2.80), (0, 0, 1), 'marks', 44)
    m.turned([(0, 0.04), (0.012, 0.04), (0.014, 0.02), (0.05, 0.02)], (5.66, 0.05, 2.625), (0, 0, 1), 'marks', 16); m.box((5.58, 5.76), (-0.07, 0.15), (2.67, 2.80), 'marks', 0.025); m.box((5.76, 5.768), (-0.05, 0.13), (2.685, 2.785), 'glass', 0.002); m.turned([(0, 0.03), (0.10, 0.034), (0.16, 0.055), (0.165, 0.045)], (5.45, 0.22, 2.68), (1, 0.05, 0), 'steel', 18); m.turned([(0, 0.035), (0.05, 0.035), (0.06, 0.05), (0.1, 0.045), (0.12, 0.0)], (5.42, -0.22, 2.62), (0, 0, 1), 'marks', 18)
    a, b = V((4.98, 0, 2.58)), V((4.42, 0, 3.55)); m.tube([a, b], 0.036, 'dark', 16); d = (b - a).normalized(); at = lambda z: a + d * ((z - a.z) / d.z)
    c = at(3.215); m.tube([c + V((0, -0.33, 0.01)), c + V((0, 0.32, -0.01))], 0.012, 'dark', 8); m.box((c.x - 0.02, c.x + 0.10), (-0.33, -0.17), (3.24, 3.32), 'marks', 0.02); m.turned([(0, 0.025), (0.03, 0.03), (0.09, 0.03), (0.10, 0.0)], b - V((0, 0, 0.01)), (0, 0, 1), 'marks', 14); m.turned([(0, 0.035), (0.02, 0.045), (0.09, 0.045), (0.11, 0.0)], at(3.32) + V((0.10, 0, 0)), (0, 0, 1), 'marks', 16); m.box((c.x + 0.02, c.x + 0.07), (-0.03, 0.03), (3.08, 3.2), 'dark', 0.01)
    p = at(3.40) + V((0.14, 0, 0)); m.tube([at(3.37), p], 0.012, 'dark', 8)
    for foot, tip in (((4.655, -0.02, 3.42), (4.55, -0.05, 5.1)), ((4.33, 0.5, 2.58), (4.13, 0.5, 4.75))): u = V(tip) - V(foot); l = u.length; m.turned([(0, 0.018), (0.16, 0.018), (0.17, 0.012), (0.3, 0.011), (l * 0.6, 0.007), (l, 0.004)], foot, u, 'marks', 8)
    c = V((4.17, 0.02, 2.755)); R, h = 0.165, 0.36; m.turned([(-h, 0.0), (-h + 0.004, 0.10), (-h + 0.025, 0.14), (-h + 0.07, R), (-0.012, R), (-0.01, R + 0.008), (0.01, R + 0.008), (0.012, R), (h - 0.07, R), (h - 0.025, 0.14), (h - 0.004, 0.10), (h, 0.0)], c, (0, 1, 0), 'marks', 40)
    for y in (-0.19, 0.0, 0.17): m.tube([c + V(((R + 0.006) * math.cos(t), y, (R + 0.006) * math.sin(t))) for t in np.linspace(0, 2 * math.pi, 34)], 0.008, 'black', 6)
    for y in (-0.24, 0.24): m.slab([(4.02, y - 0.02, 2.57), (4.32, y - 0.02, 2.585), (4.27, y - 0.02, 2.63), (4.07, y - 0.02, 2.63)], (0, 0.04, 0), 'white', 0.004)

def gear(m):
    # the net hauler: a drum across the boat to port, full of net, between narrow hoops, on a post
    c = V((3.70, 0, 1.72)); A, B = 0.56, 1.60; m.turned([(A, 0.0), (A, 0.05), (B, 0.05), (B, 0)], c, (0, 1, 0), 'steel', 20); rng = np.random.default_rng(8); prof = [(A + 0.05, 0.05)] + [(y, 0.19 + 0.035 * math.sin(y * 21) * math.sin(y * 7)) for y in np.linspace(A + 0.06, B - 0.06, 34)] + [(B - 0.05, 0.05)]; m.turned(prof, c, (0, 1, 0), 'net', 36)
    for k in range(60): y = rng.uniform(A + 0.1, B - 0.1); t0 = rng.uniform(0, 6.28); m.tube([c + V(((0.205 + 0.02 * math.sin(5 * t + k)) * math.cos(t0 + t), y + 0.05 * t * (1 if k % 2 else -1) * 0.6, (0.205 + 0.02 * math.sin(5 * t + k)) * math.sin(t0 + t))) for t in np.linspace(0, 1.8, 9)], 0.007, 'netline' if k % 4 else 'line', 5)
    for y, mat in ((A, 'dark'), (0.86, 'steel'), (1.18, 'marks'), (1.57, 'steel')): m.tube([c + V((0.13 * math.cos(t), y - 0.015, 0.29 * math.sin(t) + (0.12 if math.sin(t) > 0 else -0.05) * 0 )) for t in np.linspace(0, 2 * math.pi, 33)], 0.022, mat, 10); m.beam(c + V((0, y - 0.015, -0.29)), c + V((0, y - 0.015, 0.29)), 0.05, 0.022, mat, (0, 1, 0))
    m.beam((3.70, 1.08, F), (3.70, 1.08, 1.48), 0.09, 0.09, 'marks', (1, 0, 0)); m.box((3.62, 3.78), (0.5, 1.60), (1.40, 1.45), 'steel', 0.006); m.box((3.6, 3.8), (0.98, 1.18), (F, F + 0.02), 'steel', 0.004)
    hose(m, [(3.70, 1.56, 1.98), (3.56, 1.60, 1.87), (3.43, 1.66, 1.55), (3.40, 1.70, 1.2), (3.44, 1.71, 0.95), (3.60, 1.70, 0.76), (3.80, 1.66, 0.68)], 0.022, 'greenhose'); hose(m, [(3.7, 0.6, 1.95), (3.55, 0.5, 1.9), (3.52, 0.45, 1.4), (3.6, 0.45, F + 0.05)], 0.018, 'greenhose')
    # tubs, boxes and nets on the deck
    def tub(x, y, w, l, h, mat, z=F): m.sheet([[(x + sx * (l / 2 - 0.04 * (1 - t) + o), y + sy * (w / 2 - 0.04 * (1 - t) + o), z + h * t) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))] for t, o in ((0, -0.2), (0, 0), (1, 0), (1, 0.02), (0.96, 0.02), (0.96, -0.012), (0.03, -0.02), (0.03, -0.2))], mat, smooth=False)
    tub(2.68, 0.72, 0.62, 0.52, 1.0, 'bluetub'); m.box((2.41, 2.95), (0.40, 1.04), (1.325, 1.35), 'marks', 0.01); tub(1.5, -0.55, 0.6, 0.8, 0.4, 'redtub'); tub(2.6, -0.8, 0.6, 0.8, 0.38, 'bluetub')
    for k in range(70): c2 = V((1.5 + rng.normal() * 0.17, -0.55 + rng.normal() * 0.11, F + 0.36 + abs(rng.normal()) * 0.05)); m.tube([c2 + V((0.11 * math.cos(t + k), 0.09 * math.sin(t * 1.3 + k), 0.02 * math.sin(2 * t))) for t in np.linspace(0, 5, 14)], 0.007, 'netline' if k % 3 else 'hemp', 5)
    for k in range(5): m.box((0.9 + 0.0 * k, 1.5), (0.28, 0.78), (F + 0.02 + 0.13 * k, F + 0.14 + 0.13 * k), 'redtub' if k % 2 else 'bluetub', 0.012) if k < 2 else None
    # two pink buoys over her port side, and white ones by the gantry
    for x, z, r in ((2.35, 0.56, 0.19), (1.70, 0.79, 0.17)): y = float(S.gy(x)) + 0.03 + r * 0.98; buoy(m, (x, y, z), r, 'pink', (0, -0.25, 1), 'pink'); m.tube([(x, y - 0.25 * r * 1.2, z + r * 1.2), (x, float(S.gy(x)) + 0.03, float(S.gz(x)) + 0.03), (x, float(S.gy(x)) - 0.09, float(S.gz(x)) - 0.05)], 0.009, 'line', 6)
    buoy(m, (1.32, 1.18, 0.98), 0.13, 'marks', (0.3, 0, 1), 'marks'); buoy(m, (1.55, 1.05, 1.08), 0.13, 'marks', (0.7, 0, 0.7), 'marks'); buoy(m, (0.95, 0.75, 1.08), 0.15, 'pink', (0, 0.3, 1), 'pink')
    for x in (2.646, 2.048, 1.541):  # the flaps over her scuppers
        n = min(np.linspace(0, 1, 80), key=lambda t: abs(S.side(x / 7.326, t).z - 0.30)); p, a, b = S.side(x / 7.326, n), S.side((x + 0.05) / 7.326, n), S.side((x - 0.05) / 7.326, n)
        for q in (1, -1): m.slab([flip(v + V((0, 0.004, h)), q) for v, h in ((b, -0.035), (a, -0.035), (a, 0.035), (b, 0.035))][::-q], (0, q * 0.012, 0), 'marks', 0.004)

def stern(m):
    z, X0, X1 = 2.345, 0.64, 0.05
    for q in (1, -1):  # the gantry: two legs a side, bars between them
        m.tube([(X0, q * 1.125, z), (X0, q * 1.30, 0.80)], 0.035, 'gantry', 14); m.tube([(X1, q * 1.07, z), (X1 + 0.02, q * 1.13, 0.84)], 0.035, 'gantry', 14); m.tube([(X0, q * 1.125, z), (X1, q * 1.07, z)], 0.03, 'gantry', 12); m.box((X0 - 0.07, X0 + 0.07), sorted((q * 1.26, q * 1.40)), (0.845, 0.86), 'marks', 0.003)
        m.slab([flip(v, q) for v in ((X0 - 0.05, 1.392, 0.63), (X0 + 0.05, 1.402, 0.63), (X0 + 0.05, 1.402, 0.86), (X0 - 0.05, 1.392, 0.86))][::-q], (0, q * 0.012, 0), 'marks', 0.003)
    for x, w in ((X0, 1.15), (X1, 1.1)): m.tube([(x, -w, z), (x, w, z)], 0.037, 'gantry', 14)
    m.beam((X0, -0.02, z + 0.02), (X1, -0.02, z + 0.02), 0.08, 0.05, 'gantry'); m.box((0.36, 0.48), (-0.42, 0.42), (2.245, 2.30), 'steel', 0.02); m.turned([(-0.40, 0.022), (0.40, 0.022)], (0.42, 0, 2.235), (0, 1, 0), 'marks', 12)
    # the mast, the tan sail that keeps her head to the wind, its white yard, and the cones on their halyard
    m.tube([(0.44, 0, z), (0.435, 0, 3.74)], 0.034, 'alloy', 16); m.tube([(0.435, 0, 3.6), (0.385, 0, 4.29)], 0.026, 'alloy', 14); m.box((0.38, 0.50), (-0.05, 0.05), (3.70, 3.79), 'black', 0.012); m.rail([(0.385, 0, 4.27), (0.34, 0, 4.30), (0.28, 0, 4.20)], 0.014, 0.04, 'alloy')
    lo, hi = [V((0.355, 0, 2.43)), V((-0.875, 0, 2.44))], [V((0.27, 0, 3.80)), V((-0.80, 0, 4.235))]; out = lambda u, v: V((0, 0.07 * math.sin(math.pi * u) * math.sin(math.pi * v) + 0.035 * math.sin(9 * (u - v * 0.5)) * u * (1 - v) + 0.02 * math.sin(16 * u - 5 * v) * u * (1 - v), 0)); sail = lambda u, v, o=0.0: lo[0].lerp(lo[1], u).lerp(hi[0].lerp(hi[1], u), v) + out(u, v) + V((0, o, 0))
    for o, f in ((0.003, False), (-0.003, True)): m.sheet([[sail(u, v, o) for v in np.linspace(0, 1, 25)] for u in np.linspace(0, 1, 27)], 'sail', flip=f)
    m.tube([sail(u, 0) for u in np.linspace(0, 1, 27)] + [sail(1, v) for v in np.linspace(0.05, 1, 20)], 0.007, 'sail', 6); m.tube([V((0.31, 0, 3.815)), V((-0.90, 0, 4.33))], 0.034, 'marks', 14); [m.tube([V((0.435, 0, 2.45 + v * 1.25)), sail(0, v * 0.95 + 0.02)], 0.005, 'line', 5) for v in np.linspace(0, 1, 7)]
    m.tube([(0.44, 0, 2.44), (-0.89, 0, 2.425)], 0.02, 'alloy', 10); at = sail(0.40, 0.70)
    for q in (1, -1): k = len(m.parts); m.words('SC 177', (0, 0, 0), (-q, 0, 0), (0, 0, 1), 0.215, 'sailmarks', FONT, 1.08); ax = lambda p, q=q: V((p.x + -0.37, 0, p.z + 3.44)); m.bend(k, lambda p, q=q: (lambda s: V((s.x, sail(min(1, max(0, (0.32 - s.x) / 1.15)), min(1, max(0, (s.z - 2.44) / 1.6))).y + q * (abs(p.y) + 0.006), s.z)))(ax(p)))
    cone(m, (0.33, 0.17, 3.92), (0.385, 0.36, 3.50), (0.45, 0.56, 3.10), 0.13); m.tube([(0.39, 0.03, 4.22), (0.33, 0.17, 3.93)], 0.004, 'line', 5); m.tube([(0.45, 0.56, 3.10), (0.62, 1.10, 2.38)], 0.004, 'line', 5)
    for q in (1, -1): m.tube([(0.39, 0, 4.20), (0.62, q * 1.12, 2.36)], 0.004, 'line', 5)
    m.tube([(0.41, 0, 3.75), (3.9, 0.0, 2.58)], 0.004, 'line', 5)
    # buoys on the port corner, a blue hose arched over her stern
    buoy(m, (0.30, 1.07, 2.02), 0.165, 'pink', (0, 0, 1), 'black'); m.tube([(0.30, 1.07, 2.2), (0.30, 1.09, 2.33)], 0.008, 'line', 6); buoy(m, (0.42, 0.72, 2.12), 0.10, 'orangebuoy', (0, 0, 1), 'black'); m.tube([(0.42, 0.72, 2.24), (0.60, 0.75, 2.33)], 0.006, 'line', 6)
    hose(m, [p for p in ((-0.15, 0.22, 0.95), (-0.35, 0.22, 1.5), (-0.55, 0.26, 1.95), (-0.72, 0.36, 2.22), (-0.86, 0.50, 2.32), (-0.92, 0.68, 2.26), (-0.86, 0.86, 1.98), (-0.72, 0.96, 1.6), (-0.62, 1.0, 1.4))], 0.022, 'bluehose')
    # a cage of mesh on a frame that stands out over the stern, with a bucket in it
    x1 = -0.60; Y = 1.20; tp, bt = 1.42, 0.965; c = [(0.06, -Y), (x1, -Y), (x1, Y), (0.06, Y)]
    for h, r in ((tp, 0.02), (bt, 0.022)): m.rail([(x, y, h) for x, y in c], r, 0.06, 'marks')
    for a, b in zip(c, c[1:]):
        n = max(2, round(math.dist(a, b) / 0.6)); [m.tube([(lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n), bt), (lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n), tp)], 0.013, 'marks', 8) for k in range(n + 1)]; N = round(math.dist(a, b) / 0.055)
        for k in range(1, N): t = k / N; m.tube([(lerp(a[0], b[0], t), lerp(a[1], b[1], t), bt), (lerp(a[0], b[0], t), lerp(a[1], b[1], t), tp)], 0.003, 'steel', 4, False)
        for k in range(1, 9): m.tube([(*a, lerp(bt, tp, k / 9)), (*b, lerp(bt, tp, k / 9))], 0.003, 'steel', 4, False)
    [m.beam((x, -Y, bt - 0.01), (x, Y, bt - 0.01), 0.09, 0.02, 'steel') for x in np.arange(-0.55, 0.05, 0.12)]; [m.tube([(x1 + 0.05, q * 0.9, bt), (0.0, q * 0.9, 0.45)], 0.02, 'marks', 10) for q in (1, -1)]
    m.turned([(0, 0.0), (0, 0.14), (0.30, 0.19), (0.31, 0.2), (0.32, 0.185), (0.02, 0.13), (0.02, 0)], (-0.33, 0.93, bt + 0.01), (0, 0, 1), 'orange', 30)
    m.rail([(0.45, 1.3, 1.15), (0.9, 1.32, 1.16), (1.02, 1.33, 0.86)], 0.013, 0.04, 'marks')

def numbers(m):
    for q in (1, -1):
        tree = m.wall()
        for x0, x1, z, dz, high in ((6.53, 5.47, 0.905, -0.12, 0.265), (1.33, 0.40, 0.495, 0.10, 0.25)):
            k = len(m.parts); c = V(((x0 + x1) / 2, 0, z)); a = V((-q * 1.0, 0, q * dz)).normalized(); m.words('SC 177', c + V((0, 0, -high / 2)), tuple(a), (0, 0, 1), high, 'marks', FONT, 1.0); vs = [v.co.dot(a) for o in m.parts[k:] for v in o.vertices]; w = max(vs) - min(vs); mid = (max(vs) + min(vs)) / 2; want = abs(x0 - x1)
            def laid(p): d = abs(p.y); e = p.dot(a) - mid; s = p + a * (e * (want / w - 1)) + a * (c.dot(a) - mid); h = tree.ray_cast(V((s.x, q * 3, s.z)), V((0, -q, 0)))[0]; return h + V((0, q * (d + 0.004), 0))
            m.bend(k, laid)

def gallos():
    m = Vessel('gallos'); shell(m, S, floor=F, fore=AFT); numbers(m); [f(m) for f in (foredeck, cabin, roof, gear, stern)]
    return m.done(looks())

def looks(): 
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); alloy = lambda p: (p.mix(p.ramp(p.noise(4, 6), 0.35, 0.7), (0.36, 0.365, 0.36), (0.50, 0.505, 0.50)), 0.45, 0.7, p.m('MULTIPLY', p.noise(60, 3), 0.0002)); net = lambda p: (p.mix(p.ramp(p.noise(26, 5), 0.38, 0.66), (0.012, 0.03, 0.028), (0.05, 0.085, 0.075)), 0.85, 0.0, p.m('MULTIPLY', p.noise(90, 3), 0.004))
    return {'hull': L.gloss((0.012, 0.017, 0.060), 0.25, 0.25, 0.04, (0.05, 0.06, 0.09), 0.25), 'boot': L.gloss((0.62, 0.62, 0.58), 0.3, 0.35, 0.05, rough=0.4), 'foul': L.gloss((0.20, 0.030, 0.022), 0.4, 0.5, 0.05, (0.10, 0.08, 0.05), 0.8), 'belt': L.gloss((0.030, 0.026, 0.022), 0.3, 0.35, 0.05, (0.10, 0.09, 0.075), 0.5), 'trim': L.gloss((0.60, 0.59, 0.55), 0.3, 0.3, 0.05, rough=0.4), 'inside': L.gloss((0.55, 0.56, 0.55), 0.4, 0.35, 0.05, rough=0.5), 'white': L.gloss((0.74, 0.74, 0.72), 0.2, 0.22, 0.03, rough=0.3), 'grey': L.gloss((0.36, 0.40, 0.44), 0.3, 0.25, 0.03, rough=0.7), 'deck': L.gloss((0.26, 0.28, 0.29), 0.4, 0.45, 0.04, rough=0.8),
        'roof': L.gloss((0.60, 0.16, 0.055), 0.25, 0.2, 0.05, (0.62, 0.30, 0.16), 0.4), 'gantry': L.gloss((0.42, 0.42, 0.39), 0.35, 0.4, 0.1, (0.24, 0.12, 0.06), 0.5), 'alloy': alloy, 'steel': flat((0.50, 0.505, 0.50), 0.35, 0.8), 'bronze': flat((0.45, 0.30, 0.12), 0.35, 0.8), 'marks': flat((0.76, 0.77, 0.75), 0.4), 'frame': flat((0.05, 0.055, 0.06), 0.5), 'black': flat((0.012, 0.012, 0.014), 0.5), 'dark': flat((0.022, 0.024, 0.028), 0.55), 'ink': flat((0.03, 0.014, 0.010), 0.5), 'red': flat((0.45, 0.012, 0.015), 0.3), 'green': flat((0.01, 0.25, 0.07), 0.3),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.2, 3), 0.4, 0.7), (0.014, 0.018, 0.02), (0.04, 0.048, 0.052)), 0.04, 0.0, 0.0), 'net': net, 'netline': flat((0.03, 0.10, 0.085), 0.8), 'line': flat((0.05, 0.055, 0.055), 0.85), 'hemp': flat((0.42, 0.38, 0.28), 0.9), 'pink': L.gloss((0.80, 0.075, 0.10), 0.2, 0.3, 0.0, rough=0.4), 'orangebuoy': L.gloss((0.72, 0.19, 0.03), 0.2, 0.3, 0.0, rough=0.4), 'orange': L.gloss((0.70, 0.11, 0.025), 0.2, 0.3, 0.03, rough=0.5), 'navy': flat((0.012, 0.02, 0.09), 0.5),
        'bluetub': L.gloss((0.025, 0.09, 0.25), 0.3, 0.3, 0.03, rough=0.5), 'redtub': L.gloss((0.34, 0.022, 0.03), 0.3, 0.3, 0.03, rough=0.5), 'greenhose': flat((0.05, 0.42, 0.30), 0.5), 'bluehose': flat((0.03, 0.13, 0.24), 0.5), 'sail': lambda p: (p.mix(p.ramp(p.noise(2.2, 5), 0.35, 0.7), (0.56, 0.225, 0.095), (0.66, 0.30, 0.14)), 0.85, 0.0, p.m('MULTIPLY', p.noise(5, 4), 0.004)), 'sailmarks': flat((0.76, 0.66, 0.50), 0.8)}

SHOTS = [('A', [33.7327, 45.5779, 1.2505, 1.6345, 1.4516, 2.6446, 7.9905, 614.0, 409.5, 0.0021], (290, 290, 715, 590)), ('B', [44.2621, 15.4357, 8.0993, 3.7379, -0.5932, 2.1994, 7.9794, 583.0, 409.5, -0.1064], (450, 250, 800, 640))]
if __name__ == '__main__':
    o = gallos(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('port', (8.6, 10.5, 2.8), (3.4, 0, 1.7), 45), ('bow', (15, -5, 3.4), (3.6, 0, 1.6), 55), ('aft', (-6.0, 5.8, 4.2), (2.6, 0, 1.4), 46), ('well', (-1.6, 2.6, 3.6), (3.0, 0, 0.9), 34), ('low', (9, 6, -1.2), (3.4, 0, 0.3), 45)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-3.68, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
