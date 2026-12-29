# Cyclone, the Tresco and Bryher jet boat, a Mainstay Marine "Ribworker" of 2003, as she was in July 2023: 11.2 m long, 3.9 m wide and 0.5 m deep by her sale advertisement
# (findafishingboat.com 135471). Everything between is measured: five photographs were solved together for where each was taken from and where some thirty five points of the boat are, both sides
# taken as alike: Andy's of her port side, the advertisement's three from outside and Mark Percy's from ahead (geograph.org.uk 3734605). Mostly within 2 cm of them.
# Judged: what is under water, and the cabin's inside is only hinted at. x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
SLANT = '/usr/share/fonts/truetype/liberation/LiberationSans-BoldItalic.ttf'; F, POD, W = 0.19, 0.83, 0.66  # the deck, the top of the boxes she carries her seats on, half their width
C = Curve([0.55, 1.5, 4.6, 6.1, 7.5, 8.3, 9.2, 9.9, 10.4, 10.62], [1.50, 1.56, 1.57, 1.45, 1.26, 1.09, 0.81, 0.51, 0.22, 0.0]); Z = Curve([0.55, 1.5, 4.8, 6.6, 8.3, 9.7, 10.62], [0.47, 0.49, 0.51, 0.60, 0.77, 0.99, 1.10]); R = 0.36  # the tube's middle
EDGE = Curve([4.85, 5.7, 7.0, 7.7, 8.5, 9.2, 9.9, 10.46], [1.61, 1.53, 1.35, 1.19, 1.0, 0.73, 0.40, 0.10]); DECK = Curve([4.85, 6.5, 8.45, 9.23, 10.0, 10.46], [1.03, 1.06, 1.18, 1.27, 1.40, 1.47])  # the side deck

def frame(m, c, r=0.09, glass='glass', proud=0.0):  # a window of any four corners (going round, seen from outside), its corners rounded, in a black seal and a pale metal frame
    c = [V(p) for p in c]; n = (c[1] - c[0]).cross(c[2] - c[1]).normalized(); k = len(c)
    def ring(g, z):
        off = []
        for i in range(k):
            a, b, d = c[i - 1], c[i], c[(i + 1) % k]; u, w = (b - a).normalized(), (d - b).normalized(); o1, o2 = u.cross(n), w.cross(n); off.append(b + (o1 + o2) * (g / (1 + o1.dot(o2))))
        out = []
        for i in range(k):
            a, b, d = off[i - 1], off[i], off[(i + 1) % k]; u, w = (a - b).normalized(), (d - b).normalized(); q = math.acos(max(-1, min(1, u.dot(w)))); t = min((r + g) / math.tan(q / 2), (a - b).length * 0.45, (d - b).length * 0.45); s, e = b + u * t, b + w * t
            out += [s * (1 - v) ** 2 + b * 2 * v * (1 - v) + e * v * v for v in np.linspace(0, 1, 8)]
        return [p + n * (z + proud) for p in out]
    close = lambda q: q + q[:1]; m.slab(ring(0.0, 0.003), n * 0.004, glass, 0); m.sheet([close(ring(g, z)) for g, z in ((-0.014, 0.004), (-0.014, 0.012), (-0.004, 0.016), (0.004, 0.014))], 'black'); m.sheet([close(ring(g, z)) for g, z in ((0.002, 0.006), (0.004, 0.017), (0.01, 0.021), (0.034, 0.019), (0.04, 0.013), (0.041, -0.006))], 'frame'); return n

def hull(m):
    keel = Curve([0.95, 7.0, 8.5, 9.3, 9.79, 10.2, 10.36], [-0.45, -0.5, -0.42, -0.2, 0.0, 0.34, 0.62]); cy, cz = Curve([0.95, 6.0, 7.5, 8.73, 9.6, 10.36], [1.33, 1.3, 1.17, 0.88, 0.52, 0.0]), Curve([0.95, 6.0, 7.5, 8.73, 9.6, 10.36], [0.0, 0.03, 0.14, 0.33, 0.56, 0.86])
    xs = np.concatenate([np.linspace(0.95, 8, 26), np.linspace(8.2, 10.36, 24)])
    for q in (1, -1):
        f = lambda x, y, z: (x, y * q, z)
        def rib(x): k, a, b = float(keel(x)), float(cy(x)), float(cz(x)); return [f(x, a * t, k + (b - k) * t ** 1.12) for t in np.linspace(0, 1, 9)] + [f(x + 0.02, a + 0.05 * min(1, a * 3), b + 0.015), f(x + 0.03, float(C(min(x + 0.03, 10.6))) * 0.97, float(Z(x)) - 0.2)]
        m.sheet([rib(x) for x in xs], 'hull', flip=q > 0)
        for t, a, b in ((0.42, 1.2, 9.75), (0.72, 1.2, 9.9)):  # the spray rails
            pt = lambda x: V(f(x, float(cy(x)) * t, float(keel(x)) + (float(cz(x)) - float(keel(x))) * t ** 1.12)); rail = np.linspace(a, b, 44); m.sheet([[pt(x) + V((0, q * p * s, z * s)) for p, z in ((-0.035, 0.0), (0.0, -0.035), (0.03, -0.03), (0.012, 0.03))] for x in rail for s in [min(1, (b - x) * 3 + 0.05)]], 'hull', flip=q > 0)
    m.slab([(0.95, y, z) for y, z in ((0, -0.45), (1.33, 0.0), (1.36, 0.3), (-1.36, 0.3), (-1.33, 0.0))], (0.03, 0, 0), 'hull', 0.004)

def tubes(m):
    path = [V((x, float(C(x)), float(Z(x)))) for x in np.concatenate([np.linspace(0.95, 8, 40), np.linspace(8.15, 10.62, 26)])]; n, K = 50, 22  # corners round her tube, the first K of them on its black
    reach = lambda x: (-52 - 60 * max(0, 0.93 - x), 38 + 110 * max(0, 0.93 - x))  # from where to where round it the black goes: 0 is outwards, 90 up
    for q in (1, -1):
        rows, kinds = [], []
        nose = [(0.35, 0.13), (0.36, 0.17), (0.5, 0.235), (0.66, 0.29), (0.82, 0.335)]; nose = [(x, float(np.interp(x, [a for a, b in nose], [b for a, b in nose]))) for x in np.concatenate([[0.35, 0.36], np.linspace(0.4, 0.93, 22)])]; spine = [(V((x, float(C(max(x, 0.55))), float(Z(max(x, 0.55))) - 0.035 * (0.95 - x))), r) for x, r in nose] + [(p, R - 0.05 * max(0, (p.x - 8.5) / 2.1)) for p in path]
        for i, (p, r) in enumerate(spine):
            a, b = spine[max(0, i - 1)][0], spine[min(len(spine) - 1, i + 1)][0]; t = (b - a).normalized(); t = V((0.12, -1, 0.05)).normalized() if i == len(spine) - 1 else t; side = V((-t.y, t.x, 0)).normalized(); up = t.cross(side); side = side if side.y > 0 or i > 80 else -side; up = up if up.z > 0 else -up; row = []
            lo, hi = reach(p.x)
            for j in range(n + 1):
                d = lo + (hi - lo) * j / K if j <= K else hi + (lo + 360 - hi) * (j - K) / (n - K); g = math.radians(d); worn = 0 < j < K; rib = max(0, 1 - abs(d - 18) / 7) + max(0, 1 - abs(d + 6) / 7) + max(0, 1 - abs(d + 32) / 7); e = (0.012 + 0.038 * rib) * min(1, i / 12) if worn else 0.0; w = p + (side * math.cos(g) + up * math.sin(g)) * (r + e); row.append((w.x, w.y * q, w.z))
            rows.append(row); kinds.append(p.x)
        def skin(i, j):
            x = kinds[i]; lo, hi = reach(x); d = hi + (lo + 360 - hi) * (j + 0.5 - K) / (n - K)
            if j < K: return 'rubber'
            if 2.6 < x < 3.95 and d < 178: return 'rubber'
            return 'tube' if d < 195 else 'under'
        m.sheet(rows, 'tube', face=skin, flip=q < 0); p, r = spine[0]; m.turned([(0, r), (0.02, r - 0.01), (0.03, 0.0)], (p.x, p.y * q, p.z), (-1, 0, 0), 'rubber', 32)
        m.tube([(x, q * (float(EDGE(x)) + 0.012), float(DECK(x)) - 0.11) for x in np.linspace(4.9, 10.2, 50)], 0.012, 'tube', 8)  # the bead where tube meets deck
    # the fender round her bow: a metal cradle with two loops of rubber
    arc = [V((x, 0, z)) for x, z in ((10.32, 1.48), (10.5, 1.545), (10.70, 1.545), (10.87, 1.46), (10.98, 1.30), (11.02, 1.11), (10.99, 0.93), (10.91, 0.78), (10.79, 0.68))]; k = np.linspace(0, 1, 9); fx, fz = Curve(k, [p.x for p in arc]), Curve(k, [p.z for p in arc]); fine = [V((float(fx(t)), 0, float(fz(t)))) for t in np.linspace(0, 1, 48)]; mid = V((10.62, 0, 1.08))
    m.sheet([[p + (mid - p).normalized() * d + V((0, y, 0)) for y, d in ((-0.2, 0.06), (-0.2, 0.0), (0.2, 0.0), (0.2, 0.06))] for p in fine], 'alloy', 0.008, flip=True)
    for y in (0.095, -0.095): m.tube([p - (mid - p).normalized() * 0.055 + V((0, y, 0)) for p in fine], 0.09, 'rubber', 16)
    for t in range(5, 46, 6): p = fine[t]; m.beam(p + V((0, -0.2, 0)), p + V((0, 0.2, 0)), 0.03, 0.05, 'alloy')
    m.slab([(10.2, 0, 1.47), (10.62, 0, 1.52), (10.62, 0, 0.7), (10.35, 0, 0.62)], (0, 0.02, 0), 'alloy', 0.003)

def decks(m):
    xs = np.linspace(4.85, 10.46, 50)
    for q in (1, -1):
        camber = lambda x, y: float(DECK(x)) + 0.045 * min(1, (x - 4.8) / 3) * (1 - (y / float(EDGE(x))) ** 2)
        for part, inner in ((xs[xs < 7.75], lambda x: 1.12 if x < 5.0 else SW(x, 1.06) - 0.03), (xs[xs > 7.6], lambda x: 0.0)): m.sheet([[(x, q * y, camber(x, y)) for y in np.linspace(inner(x), float(EDGE(x)), 6)] for x in part], 'grip', flip=q > 0)
        m.sheet([[(x, q * (e + o), float(DECK(x)) + h) for o, h in ((-0.035, 0.0), (-0.035, 0.028), (0.0, 0.032), (0.006, 0.026), (0.012, -0.1), (0.018, -0.19), (-0.02, -0.2))] for x in xs for e in [float(EDGE(x))]], 'alloy', smooth=False, flip=q > 0)
        for x in np.linspace(5.0, 10.0, 40): m.turned([(0, 0.008), (0.004, 0.006), (0.005, 0)], (x, q * (float(EDGE(x)) + 0.011), float(DECK(x)) - 0.06), (0.1, q, 0), 'metal', 8)
        # the well: its sides, the boarding steps with yellow edges, the box at the cabin's corner
        m.box((0.92, 5.3), sorted((q * 1.12, q * 1.15)), (F, 0.86), 'alloy', 0.004); m.box((4.83, 4.87), sorted((q * 1.0, q * 1.6)), (F, 1.03), 'alloy', 0.004); m.box((4.86, 5.3), sorted((q * 1.05, q * 1.5)), (F, 1.03), 'alloy', 0.008)
        m.box((3.92, 4.83), sorted((q * 1.12, q * 1.60)), (0.865, 0.905), 'alloy', 0.006); m.box((3.98, 4.77), sorted((q * 1.19, q * 1.53)), (0.905, 0.912), 'grit', 0.002); [m.box((3.94, 4.81), sorted((q * a, q * b)), (0.904, 0.913), 'yellow', 0.003) for a, b in ((1.13, 1.18), (1.54, 1.59))]
        m.box((4.0, 4.7), sorted((q * 0.90, q * 1.12)), (0.53, 0.565), 'alloy', 0.005); m.box((4.02, 4.68), sorted((q * 0.95, q * 1.11)), (0.565, 0.571), 'grit', 0.002); m.box((4.02, 4.68), sorted((q * 0.905, q * 0.945)), (0.564, 0.572), 'yellow', 0.002)
        # the rails along the well, bent down aft, their stays, and a white line
        z = 1.13; m.rail([(4.12, q * 1.30, 0.9), (4.12, q * 1.32, z), (1.2, q * 1.39, z - 0.02), (1.06, q * 1.36, 0.5)], 0.019, 0.16, 'steel'); m.rail([(4.12, q * 1.31, z - 0.19), (1.14, q * 1.385, z - 0.21)], 0.014, 0.1, 'steel'); [m.tube([(x, q * 1.35, 0.8), (x, q * 1.37, z - 0.01)], 0.016, 'steel', 10) for x in (3.3, 2.35, 1.6)]
        m.turned([(0, 0.045), (0.3, 0.045), (0.31, 0.0)], (4.22, q * 1.30, 0.86), (0, 0, 1), 'steel', 18); m.tube([(4.13, q * 1.30, 1.09), (4.31, q * 1.30, 1.09)], 0.014, 'steel', 8); [m.tube([(4.22 + 0.06 * math.cos(a), q * (1.30 + 0.06 * math.sin(a)), 0.95 + 0.004 * k + 0.02 * (k % 2)) for a in np.linspace(0, 6.3, 18)], 0.011, 'line', 6) for k in range(0, 28, 4)]
        lifebuoy(m, (2.62, q * 1.27, 1.06), 0.3, (0.12, q, 0.3)); m.words('CYCLONE', V((2.62, q * 1.27, 1.06)) + V((0.12, q, 0.3)).normalized() * 0.062 + V((0, -q * 0.08, 0.275)), (-q, 0, 0), (0, -0.3 * q, 1), 0.05, 'ink', wide=0.9)
        # fenders: standing at each quarter, lying on the side deck and by the step
        def fender(c, d, l, r=0.13): c, d = V(c), V(d).normalized(); m.turned([(-l / 2 - 0.05, 0.022), (-l / 2, 0.035)] + [(-l / 2 + r * (1 - math.cos(a)), 0.035 + (r - 0.035) * math.sin(a)) for a in np.linspace(0.1, 1.57, 7)] + [(l / 2 - r * (1 - math.sin(a)), 0.035 + (r - 0.035) * math.cos(a)) for a in np.linspace(0, 1.47, 7)] + [(l / 2, 0.035), (l / 2 + 0.05, 0.022)], c, d, 'fender', 26); return c + d * (l / 2 + 0.05), c - d * (l / 2 + 0.05)
        a, b = fender((0.72, q * 1.17, 0.56), (0.25, 0, 1), 0.62); m.tube([a, (1.07, q * 1.37, 0.98), (1.13, q * 1.41, 1.0)], 0.009, 'line', 6); a, b = fender((6.62, q * 1.31, 1.22), (1, -q * 0.16, 0.03), 0.5, 0.10); m.tube([b, (6.1, q * 1.5, 1.09)], 0.009, 'line', 6); fender((3.55, q * 1.42, 1.02), (1, 0, 0.2 * q), 0.5, 0.105)
    m.box((0.93, 5.35), (-1.13, 1.13), (F - 0.03, F), 'mat', 0.0)
    for x in np.arange(1.0, 5.3, 0.09): m.box((x, x + 0.045), (-1.12, 1.12), (F, F + 0.006), 'mat', 0.0)
    # the stern: a bulkhead each side of the box, a rail on it; the platform, a rubber round its edge
    for q in (1, -1): m.box((0.9, 0.93), sorted((q * W, q * 1.2)), (0.25, 0.66), 'alloy', 0.004); m.tube([(0.9, q * W, 0.67), (0.9, q * 1.22, 0.67)], 0.022, 'steel', 10)
    edge = [(0.95, 1.17), (0.35, 1.17)] + [(0.27 - 0.25 * math.sin(a) + 0.0, 0.92 + 0.25 * math.cos(a)) for a in np.linspace(0.1, 1.57, 8)]; ring = edge + [(x, -y) for x, y in edge[::-1]]; m.slab([(x, y, 0.21) for x, y in ring[::-1]], (0, 0, 0.055), 'chequer', 0.006); m.tube([(x, y, 0.2) for x, y in ring], 0.055, 'rubber', 14)
    for q in (1, -1): m.box((0.3, 0.95), sorted((q * 0.35, q * 0.95)), (-0.12, 0.2), 'hull', 0.03)
    for q in (1, -1):
        m.turned([(0, 0.075), (0.012, 0.075), (0.015, 0.05), (0.2, 0.05), (0.205, 0.068), (0.225, 0.068), (0.23, 0.0)], (0.1, q * 0.70, 0.265), (0, 0, 1), 'steel', 22); m.tube([(0.1, q * 0.58, 0.385), (0.1, q * 0.82, 0.385)], 0.013, 'steel', 10)
    m.rail([(0.08, 0.215, 0.26), (0.08, 0.215, 0.98), (0.08, -0.195, 0.98), (0.08, -0.195, 0.26)], 0.021, 0.17, 'steel')
    a, b, y, z0, z1 = 0.25, 0.77, 0.48, 0.268, 0.58
    for w in (((a, a + 0.012), (-y, y)), ((b - 0.012, b), (-y, y)), ((a, b), (-y, -y + 0.012)), ((a, b), (y - 0.012, y))): m.box(*w, (z0, z1), 'chequer', 0.002)
    r = np.random.default_rng(4)  # the rope and chain heaped in it
    for k in range(16): c = V((r.uniform(a + 0.17, b - 0.17), r.uniform(-y + 0.2, y - 0.2), 0.42 + 0.006 * k)); s = r.uniform(0.09, 0.17); u, v = r.uniform(-0.3, 0.3), r.uniform(-0.3, 0.3); p0 = r.uniform(0, 6); m.tube([c + V((s * math.cos(t + p0) * 0.85, s * math.sin(t + p0) * 1.35, s * (u * math.cos(t) + v * math.sin(t)))) for t in np.linspace(0, 5.4, 22)], 0.015, 'warp' if k % 3 else 'line', 6)
    for s in (0.2, -0.2): m.beam((-0.03, s, 0.29), (-0.12, s, 0.22), 0.03, 0.04, 'steel')
    for x, z in ((-0.03, 0.3), (-0.07, 0.27), (-0.11, 0.24)): m.tube([(x, -0.2, z), (x, 0.2, z)], 0.014, 'steel', 8)

def seats(m):
    for a, b in ((0.9, 1.80), (1.86, 3.90)): m.box((a, b), (-W, W), (F, POD - 0.035), 'alloy', 0.006); m.box((a - 0.012, b + 0.004), (-W - 0.014, W + 0.014), (POD - 0.085, POD), 'chequer', 0.008)
    m.box((3.90, 4.36), (-0.62, 0.62), (F, 0.60), 'alloy', 0.008)
    def seat(at, face):  # a moulded shell: pan and back in one
        f = V((math.cos(face), math.sin(face), 0)); s = V((-f.y, f.x, 0)); prof = [(0.41, -0.035), (0.42, 0.0), (0.38, 0.03), (0.28, 0.022), (0.14, 0.012), (0.06, 0.03), (0.015, 0.09), (-0.018, 0.17), (-0.035, 0.25), (-0.045, 0.30), (-0.065, 0.305)]
        m.sheet([[V(at) + f * d + s * (w * (1 - 0.12 * max(0, h - 0.2) / 0.17)) + V((0, 0, h + 0.03 + (0.028 * abs(w / 0.21) ** 3 if d > 0.05 else 0))) + f * (0.03 * abs(w / 0.21) ** 3 if h > 0.06 else 0) for w in (-0.21, -0.2, -0.16, -0.08, 0, 0.08, 0.16, 0.2, 0.21)] for d, h in prof], 'seat', 0.012); m.box((at[0] - 0.12, at[0] + 0.12), (at[1] + f.y * 0.2 - 0.12, at[1] + f.y * 0.2 + 0.12), (at[2], at[2] + 0.035), 'dark', 0.004)
    for q in (1, -1):
        for x in (1.31, 2.16, 2.63, 3.10, 3.57): seat((x, q * 0.27, POD), q * math.pi / 2)
        for x in (1.055, 1.565, 1.925, 2.395, 2.865, 3.335, 3.81): m.rail([(x, q * 0.19, 1.10), (x, q * 0.60, 1.12), (x, q * 0.63, POD)], 0.019, 0.14, 'steel'); m.turned([(0, 0.035), (0.006, 0.035)], (x, q * 0.63, POD), (0, 0, 1), 'steel', 14)
        seat((3.93, q * 0.32, 0.60), 0.0)
        m.rail([(1.08, q * 0.235, POD), (1.12, q * 0.225, 1.40), (1.55, q * 0.225, 1.40), (1.60, q * 0.225, POD)], 0.021, 0.18, 'steel'); m.rail([(2.36, q * 0.16, POD), (2.42, q * 0.145, 1.48), (3.42, q * 0.145, 1.48), (3.47, q * 0.16, POD)], 0.021, 0.2, 'steel'); m.tube([(2.9, q * 0.145, POD), (2.9, q * 0.145, 1.48)], 0.017, 'steel', 10)
    for x in (2.55, 2.9, 3.28): m.tube([(x, -0.145, 1.48), (x, 0.145, 1.48)], 0.017, 'steel', 10)
    m.tube([(1.34, -0.225, 1.40), (1.34, 0.225, 1.40)], 0.017, 'steel', 10)
    for x0, x1, z in ((1.90, 2.26, 1.41), (3.52, 3.80, 1.38)):  # the engine's air boxes, louvred
        m.box((x0, x1), (-0.17, 0.17), (POD, z), 'alloy', 0.012); [m.beam((x0 - 0.006, -0.14, 0.88 + 0.035 * k), (x0 - 0.006, 0.14, 0.88 + 0.035 * k), 0.028, 0.006, 'alloy', (-0.8, 0, 1)) for k in range(7)]; m.box((x0 - 0.002, x0), (-0.145, 0.145), (0.86, 1.12), 'dark', 0)
    m.turned([(0, 0.1), (0.008, 0.1), (0.01, 0.0)], (1.02, 0.0, POD), (0, 0, 1), 'dark', 28)

SW = lambda x, z: 1.36 - 0.135 * (x - 5.06) - (0.135 + 0.01 * (x - 5)) * (z - 1.06)  # half her cabin's width on its side
FX = lambda y, z: 8.32 - 0.30 * (abs(y) / 0.95) ** 1.0 - 0.725 * (z - 1.10)  # the windscreen's rake, two flats meeting on the middle line
def edge(z):  # where the side meets the windscreen
    x = 7.8
    for _ in range(20): x = FX(SW(x, z), z)
    return V((x, SW(x, z), z))
def cabin(m):
    TOP, AFT = 2.17, 5.27; ridge = lambda x: 0.66 - 0.05 * max(0, x - 6); crown = lambda x: 2.385 - 0.035 * max(0, x - 6.2)
    for q in (1, -1):
        f = lambda p: (p[0], p[1] * q, p[2]); zs = np.linspace(1.0, TOP, 7)
        m.sheet([[f((a + (b - a) * u, SW(a + (b - a) * u, z), z)) for z in zs for a, b in [(5.02 - 0.07 * (z - 1), edge(z).x)]] for u in np.linspace(0, 1, 9)], 'paint', 0.035, flip=q > 0)
        m.sheet([[f(edge(z).lerp(V((FX(0, z), 0, z)), u)) for z in np.linspace(1.08, 2.26, 7)] for u in np.linspace(0, 1, 6)], 'paint', 0.035, flip=q > 0)
        # her roof: a wide bevel from the side up to the ridge, then nearly flat; it runs out aft into a deep lip
        ex = lambda x: (x, SW(x, TOP) + 0.025, TOP - 0.005); X = np.linspace(4.9, 7.12, 14)
        m.sheet([[f(ex(x)), f((x, ex(x)[1] + 0.004, TOP + 0.035)), f((x, ex(x)[1] - 0.03, TOP + 0.06)), f((x + 0.02, ridge(x), crown(x) - 0.012)), f((x + 0.03, ridge(x) - 0.05, crown(x))), f((x + 0.05, 0, crown(x) + 0.012))] for x in X], 'paint', 0.03, flip=q < 0)
        e = edge(2.26); m.sheet([[f(p) for p in (ex(7.12), (7.12, ex(7.12)[1], TOP + 0.035), (7.12, ex(7.12)[1] - 0.03, TOP + 0.06), (7.14, ridge(7.12), crown(7.12) - 0.012), (7.15, ridge(7.12) - 0.05, crown(7.12)), (7.17, 0, crown(7.12) + 0.012))], [f(p) for p in (edge(TOP - 0.01), edge(TOP + 0.03), edge(TOP + 0.06), (FX(ridge(7), 2.27) , ridge(7), 2.27), (FX(0.5, 2.275), 0.5, 2.275), (FX(0, 2.28), 0, 2.28))]], 'paint', 0.02, flip=q < 0)
        m.slab([f(p) for p in ((4.9, 1.25, TOP - 0.03), (4.9, 1.25, TOP + 0.05), (4.92, ridge(5), crown(5) - 0.0), (4.95, 0, crown(5) + 0.012), (4.95, 0, 2.18), (4.92, 0.6, 2.18))][::q], (0.03, 0, 0), 'paint', 0.004)
        # windows
        P = lambda x, z: V(f((x, SW(x, z), z))); turn = lambda c: c if q < 0 else c[::-1]
        frame(m, turn([P(5.42, 1.335), P(6.18, 1.335), P(6.17, 2.0), P(5.40, 2.0)]), 0.1); a, b = P(6.74, 1.335), P(6.72, 2.0); n = frame(m, turn([P(6.29, 1.335), P(7.46, 1.335), P(7.05, 2.0), P(6.26, 2.0)]), 0.1); m.beam(a + n * 0.01, b + n * 0.01, 0.028, 0.014, 'frame', n)
        S = lambda u, z: V(f(edge(z).lerp(V((FX(0, z), 0, z)), u))); frame(m, turn([S(0.86, 1.32), S(0.06, 1.34), S(0.07, 1.97), S(0.86, 1.97)][::-1]), 0.09)
        A = lambda y, z: V((AFT, y, z)); frame(m, turn([A(q * 1.03, 1.39), A(q * 0.465, 1.39), A(q * 0.465, 1.96), A(q * 1.03, 1.96)][::-1]), 0.1)
        # the after wall, set forward under the roof, and what is on it
        wall = [(q * 0.33, F + 0.04), (q * 1.16, F + 0.04), (q * 1.2, 1.05), (q * 1.33, 1.05), (q * (SW(AFT, TOP) - 0.02), 2.2), (q * 0.6, 2.33), (q * 0.33, 2.33)]; m.slab([(AFT + 0.002, y, z) for y, z in wall][::-q], (0.035, 0, 0), 'paint', 0.0); m.box((AFT - 0.02, AFT + 0.03), sorted((q * 0.33, q * 0.375)), (F + 0.04, 2.14), 'paint', 0.006)
        m.rail([(AFT, q * 0.42, 1.225), (AFT - 0.06, q * 0.42, 1.225), (AFT - 0.06, q * 1.14, 1.225), (AFT, q * 1.14, 1.225)], 0.012, 0.04, 'steel'); y = 0.53 if q > 0 else 1.08; m.rail([(AFT, q * y, 0.93), (AFT - 0.07, q * y, 0.95), (AFT - 0.07, q * y, 2.05), (AFT, q * y, 2.09)], 0.015, 0.04, 'steel')
        m.sheet([[f((5.02 - 0.07 * (z - 1) + dx, SW(5, z) + dy, z)) for dx, dy in ((0.03, 0.006), (-0.012, 0.006), (-0.012, -0.04), (0.03, -0.04))] for z in np.linspace(1.0, TOP, 8)], 'alloy', smooth=False, flip=q > 0); m.rail([f((4.97, SW(5, 2.12), 2.12)), f((4.80, SW(5, 2.1) + 0.03, 2.07)), f((4.80, SW(5, 1.8) + 0.04, 1.86)), f((4.99, SW(5, 1.55) + 0.02, 1.66))], 0.015, 0.09, 'steel')
        # hand rails along the eaves, and one step lower
        m.rail([f((5.02, 1.17, 2.22)), f((5.06, 1.15, 2.30)), f((6.9, 0.93, 2.30)), f((7.05, SW(7.05, 2.1) + 0.035, 2.08)), f((7.05, SW(7.05, 2.1) + 0.0, 2.06))], 0.013, 0.08, 'steel'); [m.tube([f((x, SW(x, TOP) + 0.02, 2.23)), f((x, 1.15 - 0.12 * (x - 5.06), 2.30))], 0.009, 'steel', 8) for x in (5.6, 6.2, 6.75)]; m.tube([f((x, SW(x, 2.08) + 0.03, 2.08)) for x in np.linspace(5.25, 7.0, 8)], 0.009, 'steel', 8)
        # wipers
        a = S(0.42, 1.24); n = (S(0, 1.5) - S(1, 1.5)).cross(V((0, 0, 1))).normalized(); n = n if n.x > 0 else -n; b = S(0.55, 1.66); [m.tube([a + n * 0.05 + V((0, k, 0)), b + n * 0.05 + V((0, k, 0))], 0.006, 'black', 6) for k in (0.0, 0.03)]; m.beam(S(0.40, 1.42) + n * 0.03, S(0.66, 1.9) + n * 0.03, 0.012, 0.02, 'black', n); m.turned([(0, 0.03), (0.05, 0.03), (0.06, 0.0)], a, n, 'black', 12)
        # her name and whose she is
        at = P(6.41, 1.185); m.words('TRESCO BOAT SERVICES  01720 423373', at + V((0, q * 0.004, 0)), tuple(P(5.4, 1.2) - P(7.4, 1.2)) if q > 0 else tuple(P(7.4, 1.2) - P(5.4, 1.2)), (0, -q * 0.14, 1), 0.115, 'ink', SLANT, 1.0)
        m.words('CYCLONE', P(5.63, 2.085) + V((0, q * 0.004, 0)), tuple(P(5.4, 2.1) - P(7.4, 2.1)) if q > 0 else tuple(P(7.4, 2.1) - P(5.4, 2.1)), (0, -q * 0.14, 1), 0.112, 'ink', SLANT, 1.0)
        m.box((AFT + 0.3, 7.2), sorted((q * 0.95, q * 0.93)), (F, 1.3), 'room', 0)
    wall = m.wall()
    for text, z, h in (('TRESCO BOAT SERVICES', 2.17, 0.075), ('01720 423373', 2.06, 0.075)): m.title(((text, 0, 1),), (FX(0, z) + 0.05, 0, z), (0, 1, 0), (-0.6, 0, 1), h, 'ink', SLANT, wide={20: 1.5, 12: 0.88}[len(text)], lay=(1, 0, 0.6), on=wall)
    # the doorway, and what shows through it
    m.box((AFT, AFT + 0.04), (-0.33, 0.33), (F, F + 0.08), 'paint', 0.004); m.slab([(AFT + 0.0, y, z) for y, z in ((-0.34, 2.33), (-0.34, 2.06), (-0.28, 2.1), (0.28, 2.1), (0.34, 2.06), (0.34, 2.33))], (0.035, 0, 0), 'paint', 0); m.box((AFT, 7.5), (-0.95, 0.95), (F, F + 0.01), 'room', 0); m.box((7.5, 7.52), (-0.85, 0.85), (F, 1.25), 'room', 0); m.box((AFT + 0.05, 7.0), (-1.05, 1.05), (2.16, 2.17), 'room', 0)
    for x, y in ((6.9, 0.62), (6.0, 0.7), (6.8, -0.6), (6.0, -0.7)): m.box((x - 0.24, x + 0.24), (y - 0.25, y + 0.25), (0.72, 0.86), 'dark', 0.05); m.box((x - 0.30, x - 0.18), (y - 0.25, y + 0.25), (0.85, 1.5), 'dark', 0.05); m.box((x - 0.18, x + 0.18), (y - 0.18, y + 0.18), (F, 0.72), 'room', 0.02)
    m.box((7.25, 7.45), (-0.8, 0.8), (F, 1.22), 'room', 0.03); m.turned([(0, 0.012), (0.0, 0.0)], (7.3, 0.6, 1.2), (-1, 0, 0.4), 'dark', 12)

def swirl(m, at, across, up, high):  # the sign painters' "Cyclone": yellow letters edged in black, a blue and white swirl behind their end
    f = m.on(at, across, up)
    for k in range(4): m.sheet([[f(high * (0.7 + 2.3 * math.cos(t) * (1 - 0.1 * k) + 0.1 * k), high * (0.02 + (0.62 - 0.11 * k) * math.sin(t)) + d * high * 0.05 * math.sin(max(0.0, t + 1.5) * 1.05), 0.002 + 0.0006 * k) for d in (-1, 1)] for t in np.linspace(-1.45, 1.45, 22)], ('sky', 'marks', 'tube', 'marks')[k], flip=True)
    big, rest = m.on(f(-1.55 * high, 0), across, up), m.on(f(0.55 * high, 0), across, up)
    for mat, z, g in (('ink', 0.004, 1.16), ('gold', 0.0065, 1.0)): m.words('C', f(-1.72 * high, -0.5 * high * g, z), across, up, high * 1.0 * g, mat, SLANT, 1.35); m.words('YCLONE', f(0.42 * high, -0.36 * high * g, z), across, up, high * 0.62 * g, mat, SLANT, 1.12)

def roof(m):
    m.box((4.93, 6.16), (-0.63, 0.63), (2.405, 2.435), 'paint', 0.008)
    for y0, y1 in ((-0.62, -0.05), (-0.025, 0.545)):  # two life rafts in white cases
        a, b = (4.95, 6.12); c = 0.09
        for z0, z1, g0, g1 in ((2.44, 2.565, 0.05, 0.0), (2.58, 2.70, 0.0, 0.04)):
            lo, hi = [[(x, y, z) for x, y in ((a + g + c, y0 + g), (b - g - c, y0 + g), (b - g, y0 + g + c), (b - g, y1 - g - c), (b - g - c, y1 - g), (a + g + c, y1 - g), (a + g, y1 - g - c), (a + g, y0 + g + c))] for g, z in ((g0, z0), (g1, z1))]; m.sheet([lo + lo[:1], hi + hi[:1]], 'case', smooth=False, flip=True); m.slab([V(p) for p in hi], (0, 0, 0.004), 'case', 0); m.slab([V(p) for p in lo], (0, 0, 0.004), 'case', 0)
        m.box((a - 0.012, b + 0.012), (y0 - 0.01, y1 + 0.01), (2.56, 2.585), 'case', 0.01)
        for x in (5.2, 5.86): m.tube([(x, y0 - 0.012, 2.44), (x, y0 - 0.014, 2.585), (x, y0 + 0.07, 2.707), (x, y1 - 0.07, 2.707), (x, y1 + 0.014, 2.585), (x, y1 + 0.012, 2.44)], 0.009, 'line', 6)
        m.box((a + 0.0, a + 0.006), (y0 + 0.16, y1 - 0.2), (2.6, 2.63), 'ink', 0); m.box((a - 0.004, a + 0.006), (y0 + 0.27, y0 + 0.31), (2.52, 2.66), 'red', 0.002)
    # the fin, the mast leaning aft from it with its lamps, a whip aerial, and the black drum of the radar reflector
    m.slab([(6.02, -0.035, 2.36), (6.42, -0.035, 2.36), (6.27, -0.035, 2.73), (6.13, -0.035, 2.73)], (0, 0.07, 0), 'paint', 0.008); d = V((-0.35, 0, 1)).normalized(); m.tube([(6.24, 0, 2.55), (6.2, 0, 2.7), (5.86, 0, 3.66)], 0.034, 'black', 14)
    m.tube([(5.95, -0.17, 3.37), (5.95, 0.17, 3.37)], 0.018, 'black', 10); [m.box((5.89, 6.01), sorted((q * 0.15, q * 0.25)), (3.32, 3.43), 'black', 0.012) for q in (1, -1)]; [m.box((6.008, 6.014), sorted((q * 0.165, q * 0.235)), (3.335, 3.415), 'marks', 0.002) for q in (1, -1)]; m.turned([(0, 0.04), (0.03, 0.045), (0.04, 0.036), (0.1, 0.036), (0.11, 0.042), (0.13, 0.0)], (5.86, 0, 3.64), (0, 0, 1), 'marks', 18)
    m.turned([(0, 0.02), (0.02, 0.1), (0.05, 0.112), (0.37, 0.112), (0.4, 0.1), (0.42, 0.02)], (5.80, 0, 2.83), (0, 0, 1), 'black', 28); m.tube([(5.80, 0, 3.25), (5.93, 0, 3.4)], 0.012, 'black', 8); m.tube([(5.84, 0.02, 3.55), (5.70, 0.05, 3.64), (5.64, 0.05, 3.76)], 0.014, 'black', 8); m.turned([(0, 0.016), (0.12, 0.014), (0.14, 0.010), (1.3, 0.006)], (5.65, 0.05, 3.72), (-0.3, 0, 1), 'marks', 8)
    m.slab([(6.62, -0.07, 2.36), (6.86, -0.07, 2.36), (6.74, -0.07, 2.74), (6.62, -0.07, 2.74)], (0, 0.14, 0), 'paint', 0.01); m.box((6.5, 6.86), (-0.17, 0.17), (2.735, 2.76), 'paint', 0.01); m.turned([(0, 0.17), (0.012, 0.215), (0.05, 0.245), (0.13, 0.248), (0.17, 0.24), (0.205, 0.2), (0.22, 0.12), (0.225, 0.0)], (6.68, 0, 2.765), (0, 0, 1), 'marks', 44)
    for a in (1, -1): m.words('GARMIN', (6.68, a * 0.2492, 2.835), (-a, 0, 0), (0, 0, 1), 0.05, 'ink', wide=1.0)
    m.turned([(0, 0.075), (0.02, 0.075), (0.05, 0.045), (0.15, 0.045), (0.17, 0.06)], (7.12, 0.0, 2.365), (0, 0, 1), 'marks', 22); m.turned([(-0.12, 0.0), (-0.115, 0.05), (-0.06, 0.08), (0.08, 0.095), (0.1, 0.09), (0.09, 0.07)], (7.13, 0, 2.60), (0.95, -0.25, 0.1), 'marks', 26); m.turned([(0, 0.075), (0.004, 0.0)], (7.21, -0.02, 2.61), (0.95, -0.25, 0.1), 'glass', 20)
    for q in (1, -1): m.box((6.6, 6.94), sorted((q * 0.42, q * 0.62)), (2.355, 2.45), 'black', 0.012); m.box((6.93, 6.98), sorted((q * 0.36, q * 0.68)), (2.34, 2.47), 'paint', 0.008)
    for y, h in ((0.24, 0.14), (-0.24, 0.1)): m.turned([(0, 0.02), (h, 0.02), (h + 0.01, 0.05), (h + 0.05, 0.045), (h + 0.07, 0.0)], (6.45, y, 2.37), (0, 0, 1), 'marks', 16)
    swirl(m, (4.888, 0.0, 2.275), (0, -1, 0), (0.02, 0, 1), 0.13)

def fore(m):
    # the hand rail down the middle of the foredeck, a bollard with a mooring line round it, the bow plate and its pin
    for q in (1, -1):
        y = q * 0.13; m.rail([(9.06, y, 1.25), (9.05, y, 2.18), (7.32, y * 2, 2.10)], 0.02, 0.09, 'steel'); m.tube([(8.27, y, 1.2), (8.26, y, 2.14)], 0.02, 'steel', 12); [m.turned([(0, 0.05), (0.01, 0.05), (0.012, 0.02)], (x, y, z), (0, 0, 1), 'steel', 14) for x, z in ((9.06, 1.285), (8.27, 1.21))]
    m.tube([(9.05, -0.13, 2.17), (9.05, 0.13, 2.17)], 0.018, 'steel', 10); m.rail([(8.93, 0, 1.27), (8.93, 0, 1.92), (8.74, 0, 1.92), (8.74, 0, 1.78)], 0.014, 0.09, 'steel')
    m.turned([(0, 0.09), (0.012, 0.09), (0.014, 0.065), (0.24, 0.065), (0.245, 0.08), (0.265, 0.08), (0.27, 0.0)], (9.73, 0, 1.385), (0, 0, 1), 'steel', 26); m.tube([(9.73, -0.15, 1.53), (9.73, 0.15, 1.53)], 0.015, 'steel', 10)
    r = np.random.default_rng(2)
    for k in range(9): s = r.uniform(0.13, 0.24); cx, cy = 9.45 + r.uniform(-0.12, 0.12), r.uniform(-0.1, 0.1); m.tube([(cx + s * 1.3 * math.cos(t), cy + s * math.sin(t), 1.35 + 0.014 * k + 0.05 * (cx + s * 1.3 * math.cos(t) - 9.45) * 2.4) for t in np.linspace(0, 6.1, 30)], 0.012, 'green', 6)
    for k in range(7): s = r.uniform(0.1, 0.17); m.tube([(8.36 + s * math.cos(t), -0.42 + s * math.sin(t), 1.215 + 0.02 * k) for t in np.linspace(0, 6.1, 26)], 0.014, 'hemp', 6)
    m.slab([(10.28, y, 1.485) for y in (-0.09, 0.09)] + [(10.05, 0.3, 1.44), (10.05, -0.3, 1.44)], (0, 0, 0.012), 'alloy', 0.002); m.tube([(10.4, 0, 1.5), (10.4, 0, 1.73)], 0.013, 'steel', 8)

def cyclone():
    m = Vessel('cyclone'); hull(m); tubes(m); decks(m); seats(m); cabin(m); roof(m); fore(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0))
    swirl(m, (0.884, -0.06, 0.70), (0, -1, 0), (0, 0, 1), 0.105); m.words('SCILLY', (0.886, -0.06, 0.55), (0, -1, 0), (0, 0, 1), 0.075, 'red', FONT, 1.25)
    def bottom(p): b = L.gloss((0.50, 0.60, 0.54), 0.5, 0.2, 0.1)(p); weed = p.m('MULTIPLY', p.ramp(p.sep[2], 0.14, -0.1), p.ramp(p.noise(7, 7, 0.7), 0.35, 0.65)); return p.mix(p.m('MULTIPLY', weed, 0.55), b[0], (0.08, 0.11, 0.045)), b[1], 0.0, b[3]
    def tread(p):  # raised lozenges on bare aluminium
        a = L.galv(p); u, v = p.m('MULTIPLY', p.m('ADD', p.m('ADD', p.sep[0], p.sep[1]), p.sep[2]), 26 * math.pi), p.m('MULTIPLY', p.m('ADD', p.m('SUBTRACT', p.sep[0], p.sep[1]), p.m('MULTIPLY', p.sep[2], 0.4)), 26 * math.pi); h = p.m('MULTIPLY', p.ramp(p.m('MULTIPLY', p.m('SINE', u), p.m('SINE', v)), 0.45, 0.75), 0.0012); return p.mix(p.ramp(h, 0.0004, 0.001), (0.34, 0.345, 0.34), (0.52, 0.525, 0.52)), 0.42, 0.75, h
    return m.done({'hull': bottom, 'tube': L.gloss((0.045, 0.30, 0.86), 0.2, 0.25, 0.03, (0.1, 0.3, 0.6), rough=0.5), 'under': L.gloss((0.02, 0.10, 0.30), 0.4, 0.3, 0.03, rough=0.6), 'rubber': L.gloss((0.014, 0.014, 0.016), 0.25, 0.22, 0.02, (0.05, 0.05, 0.05), 0.42), 'black': flat((0.012, 0.012, 0.014), 0.45), 'alloy': lambda p: (p.mix(p.ramp(p.noise(4, 6), 0.35, 0.7), (0.36, 0.365, 0.36), (0.50, 0.505, 0.50)), 0.45, 0.7, p.m('MULTIPLY', p.noise(60, 3), 0.0002)), 'chequer': tread, 'steel': flat((0.58, 0.585, 0.58), 0.28, 0.9), 'metal': L.galv,
        'grip': lambda p: p.worn((0.40, 0.42, 0.42), 0.85, p.m('MULTIPLY', p.noise(260, 2), 0.001), (0.25, 0.26, 0.26), much=0.12), 'grit': flat((0.045, 0.047, 0.05), 0.95), 'yellow': L.gloss((0.62, 0.36, 0.02), 0.4, 0.4, 0.05, rough=0.6), 'paint': L.gloss((0.80, 0.43, 0.004), 0.2, 0.12, 0.05, (0.5, 0.3, 0.05), 0.15), 'gold': flat((0.80, 0.62, 0.01), 0.35), 'mat': L.gloss((0.015, 0.05, 0.25), 0.3, 0.3, 0.0, rough=0.8), 'seat': L.gloss((0.012, 0.085, 0.72), 0.12, 0.15, 0.0, rough=0.38),
        'fender': L.gloss((0.012, 0.035, 0.12), 0.2, 0.2, 0.0, rough=0.4), 'case': L.gloss((0.78, 0.79, 0.78), 0.2, 0.1, 0.05), 'marks': flat((0.78, 0.79, 0.78), 0.35), 'ink': flat((0.012, 0.012, 0.014), 0.4), 'red': flat((0.45, 0.012, 0.015), 0.4), 'sky': flat((0.12, 0.35, 0.7), 0.4), 'glass': lambda p: (p.mix(p.ramp(p.noise(1.2, 3), 0.4, 0.7), (0.014, 0.018, 0.02), (0.04, 0.048, 0.052)), 0.04, 0.0, 0.0), 'frame': flat((0.62, 0.64, 0.65), 0.35, 0.6),
        'dark': flat((0.012, 0.012, 0.013), 0.7), 'room': flat((0.06, 0.062, 0.065), 0.85), 'line': flat((0.03, 0.035, 0.04), 0.85), 'hemp': flat((0.26, 0.21, 0.13), 0.9), 'rope': L.rope, 'green': flat((0.12, 0.42, 0.3), 0.8), 'warp': flat((0.36, 0.10, 0.045), 0.85), 'orange': L.gloss((0.72, 0.08, 0.012), 0.1, 0.35, 0.05, rough=0.45), 'tape': flat((0.62, 0.64, 0.66), 0.3), 'white': flat((0.75, 0.76, 0.75), 0.5)})

# where each photograph was taken from: eye, a point looked at, log of the focal length in pixels, the picture's middle, roll; and the part of it to draw. A: Andy's. B, C, D: the advertisement's
SHOTS = [('A', [14.0315, 17.6415, 2.1505, 7.2217, 2.1445, 1.4722, 7.7753, 1023.1276, 767.8464, 0.0114], (390, 460, 1790, 980)), ('B', [10.3222, -11.8627, 2.1772, 6.3775, -0.9398, 1.7778, 7.6021, 997.1558, 667.3223, 0.0139], (80, 130, 1920, 1020)), ('C', [-9.4169, -0.7067, 2.3635, 1.9163, 0.1484, 1.1307, 8.2813, 997.8685, 667.6674, -0.0136], (320, 20, 1740, 1180)), ('D', [-1.0328, 4.7652, 3.6955, 3.4109, -0.4107, 1.2142, 7.4452, 999.769, 665.3833, 0.0435], (20, 0, 1990, 1333))]
if __name__ == '__main__':
    o = cyclone(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, 'cyclone')
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('port', (12.6, 15.5, 2.4), (5.6, 0, 1.2), 50), ('bow', (20, -5, 3.0), (6, 0, 1.2), 60), ('aft', (-7.5, 4.8, 4.8), (3.4, 0, 1.0), 50), ('well', (-1.5, 1.5, 3.2), (3.2, 0, 0.9), 32), ('star', (9.5, -14, 2.2), (5.6, 0, 1.2), 50)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/cyclone_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-5.6, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
