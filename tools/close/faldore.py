# Faldore, Tresco Boat Services' passenger launch: an Aquastar 38 of 1981, as she was after her refit of 2021. Nine photographs in her sale advert (findafishingboat.com/faldore/ad-132970) show her from
# the port bow, the port side, astern, and all round her inside. Seven of them were solved together for where each was taken from and where seventy points of her are, her two sides taken as alike:
# mostly within 1 cm along her port side and 3 cm inside. Her length is the advert's, 11.58 m; that makes her radar 50 cm across, as its maker has it, and her lifebuoys 75 cm.
# The advert's beam is 3.59 m; she measures 3.95 m over the rubbers. Judged: under water, her starboard side outside, and what is in the cuddy.
# x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
F = 0.24  # her deck
SERIF = '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'; PLAIN = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
LEVELS = [([(0, 0.05), (9.6, 0.05), (10.0, 0.0)], [(0, -0.62), (5, -0.75), (10.0, -0.62)]), ([(0, 1.1), (3, 1.3), (6, 1.2), (8, 0.75), (9.6, 0.2), (10.4, 0.0)], [(0, -0.28), (6, -0.36), (10.4, -0.32)]),
    ([(0, 1.36), (2, 1.46), (3.5, 1.51), (5.7, 1.56), (7.2, 1.5), (8.36, 1.25), (9.23, 0.9), (10, 0.47), (10.64, 0.08), (10.72, 0.0)], [(0, 0), (10.72, 0)]),
    ([(0, 1.47), (1.48, 1.67), (2.67, 1.74), (3.74, 1.8), (4.7, 1.84), (5.5, 1.84), (6.3, 1.83), (7.06, 1.75), (7.87, 1.66), (8.28, 1.56), (9.1, 1.25), (10, 0.76), (10.6, 0.33), (10.95, 0.0)], [(0, 0.373), (1.5, 0.378), (3.7, 0.384), (5.5, 0.4), (7, 0.45), (8.3, 0.47), (10.95, 0.41)]),
    ([(0, 1.56), (1.83, 1.79), (3, 1.86), (4.04, 1.88), (5.03, 1.91), (5.8, 1.91), (6.6, 1.87), (7.44, 1.84), (8.24, 1.76), (8.8, 1.66), (9.34, 1.53), (9.82, 1.36), (10.22, 1.17), (10.55, 0.96), (10.85, 0.72), (11.1, 0.48), (11.28, 0.27), (11.4, 0.08), (11.42, 0.0)], [(0, 0.95), (1.83, 0.89), (4, 0.885), (5.0, 0.91), (5.8, 0.925), (6.6, 0.955), (7.44, 0.995), (8.24, 1.04), (9.8, 1.115), (11.42, 1.2)])]
HULL = [(Curve(*zip(*a)), Curve(*zip(*b)), a[-1][0]) for a, b in LEVELS]
def shell(s, t):  # s: along her, 0 to 1; t: 0 keel, 1 bilge, 2 water, 3 the lower rubber, 4 the foot of the upper one
    i = min(3, int(t)); p = [V((s * e, float(y(s * e)), float(z(s * e)))) for y, z, e in HULL[i:i + 2]]; k = t - i; q = p[0].lerp(p[1], k); q.y += (0.05 if i < 3 else 0.02) * math.sin(math.pi * k) * min(1, (1 - s) * 5) * (i > 0); q.x -= max(0, q.z) * 0.06 * max(0, 1 - q.x / 1.5) ** 2; return q
def on(x, h):  # on her side at a true x, h of the way from the lower rubber to the upper
    lo, hi = 0.0, 1.0
    for _ in range(26): s = (lo + hi) / 2; lo, hi = (s, hi) if shell(s, 3 + h).x < x else (lo, s)
    return shell(lo, 3 + h)
def high(x, z):
    lo, hi = -1.0, 1.0
    for _ in range(22): h = (lo + hi) / 2; lo, hi = (h, hi) if on(x, h).z < z else (lo, h)
    return on(x, lo)
flip = lambda p, q: V((p[0], p[1] * q, p[2]))
S = 1 - (1 - np.linspace(0, 1, 96)) ** 1.6
rub = lambda x: on(min(x, 11.4), 1.0); TOE = Curve([0, 5.5, 6.6, 7.4, 8.1, 8.8, 9.5, 10.2, 11.42], [1.2, 1.17, 1.18, 1.2, 1.24, 1.29, 1.33, 1.38, 1.43])  # the white edge above the rubber
bow = lambda y: -0.2 * (1 - min(1, abs(y) / 1.5) ** 2)  # her stern is bowed out
def loop(m, prof, path, mat, close=False): m.sheet([[p + n * o + V((0, 0, z)) for o, z in prof] for p, n in path], mat)

def hull(m):
    ts = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.33, 2.66, 3, 3.25, 3.5, 3.75, 4, 4.001]
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f(shell(s, t)) for t in ts[:-1]] for s in S], 'hull', flip=q > 0)
        def side(prof, mat, xs, foot=rub): m.sheet([[f((lambda p, n: p + n * o + V((0, 0, z)))(foot(x), out(x))) for o, z in prof] for x in xs], mat, flip=q > 0)
        def out(x): a, b = rub(max(0, x - 0.05)), rub(min(11.4, x + 0.05)); d = (b - a); d.z = 0; d.normalize(); return V((-d.y, d.x, 0))
        X = [shell(s, 4).x for s in S]; X = [x for x in X if x < 11.4] + [11.4]
        d = lambda r, c, n=9, a0=-90, a1=90: [(c[0] + r[0] * math.cos(a), c[1] + r[1] * math.sin(a)) for a in np.radians(np.linspace(a0, a1, n))]
        side([(0, 0)] + d((0.075, 0.062), (0.0, 0.062)) + [(0, 0.125)], 'rubber', X)  # the upper rubber, a D of 12 cm
        def white(x): t = float(TOE(x)) - rub(x).z; return [(-0.005, 0.12), (0.018, 0.124), (0.02, 0.12 + (t - 0.12) * 0.42), (-0.005, 0.12 + (t - 0.12) * 0.5), (-0.012, t - 0.012), (-0.024, t), (-0.075, t), (-0.085, t - 0.01), (-0.085, t - 0.09)]
        m.sheet([[f(rub(x) + out(x) * o + V((0, 0, z))) for o, z in white(x)] for x in X if x > 0.41], 'white', flip=q > 0)
        # the lower rubber: from the stern to 8.28, then up to meet the upper one, with eight ribs between them
        low = lambda x: on(x, 0.0); path = [low(x) for x in np.linspace(0.02, 8.2, 60)] + [on(8.28 + (9.75 - 8.28) * t, 0.02 + 1.0 * t) for t in np.linspace(0, 0.97, 22)]; m.tube([f(p + V((0, 0.012, 0))) for p in path], 0.052, 'rubber', 12)
        for a, b in ((8.241, 7.875), (7.44, 7.056), (6.594, 6.307), (5.817, 5.494), (5.035, 4.701), (4.044, 3.742), (3.011, 2.666), (1.826, 1.483)): m.tube([f(on(b + (a - b) * t, t) + V((0, 0.008, 0))) for t in np.linspace(0.02, 1.02, 9)], 0.05, 'rubber', 10)
        m.tube([f(shell(0, 3 + t) + V((0.03, -0.012, 0))) for t in np.linspace(0, 1.05, 8)], 0.058, 'rubber', 12)
        for x, z in (((6.68, 0.55),) if q > 0 else ()) + ((3.33, 0.53), (3.03, 0.55)): m.turned([(0, 0.032), (0.01, 0.032), (0.012, 0.02), (0.002, 0.018)], f(high(x, z)), (0, q, 0), 'steel', 16)
        a, b = high(4.73, 0.08), high(4.42, 0.08); m.beam(f(a + V((0, 0.004, 0))), f(b + V((0, 0.004, 0))), 0.024, 0.006, 'letter', (0, q, 0), 0)
        # inside, up to the coaming
        inner = lambda x: min(1.575, high(x, 0.9).y - 0.2) - 0.0
        m.sheet([[f((x, high(x, z).y - 0.09, z)) for z in np.linspace(F - 0.02, 1.05, 6)] for x in np.linspace(0.01, 8.2, 42)], 'inside', flip=q < 0)
    # her stern
    lo = [(shell(0, t)) for t in np.linspace(0, 4, 24)]; m.sheet([[V((p.x + bow(p.y * k) * min(1, p.y / 1.2), p.y * k, p.z)) for k in np.linspace(-1, 1, 21)] for p in lo], 'hull', flip=True)
    X = lambda y, z: bow(y) - 0.06 * max(0, z)
    ys = np.linspace(-1.56, 1.56, 25); m.sheet([[(X(y, 1.0) - o, y, 0.95 + z) for o, z in [(0, 0)] + [(0.075 * math.cos(a), 0.062 + 0.062 * math.sin(a)) for a in np.radians(np.linspace(-90, 90, 9))] + [(0, 0.125)]] for y in ys], 'rubber'); m.tube([(X(y, 0.37) - 0.015, y, 0.373) for y in np.linspace(-1.47, 1.47, 22)], 0.055, 'rubber', 12)
    for q in (1, -1):  # the white deck at her quarters, rising from the rubber to the coaming
        out = [(0.42, rub(0.42).y), (0.25, rub(0.25).y), (0.12, rub(0.12).y), (0.03, 1.575), (-0.02, 1.52), (-0.05, 1.44)] + [(X(y, 1.0), y) for y in (1.3, 1.1, 0.85, 0.55, 0.25, 0)]; into = [(0.42, inn(0.42) + 0.04), (0.33, inn(0.33) + 0.045), (0.24, inn(0.24) + 0.05), (0.15, inn(0.15) + 0.05), (0.08, inn(0.08) + 0.05), (0.0, 1.04)] + [(-0.06 - 0.13 * (1 - (y / 1.05) ** 2), y) for y in (0.95, 0.82, 0.66, 0.44, 0.2, 0)]
        m.sheet([[flip((a + (c - a) * t, b + (d - b) * t, z), q) for t, z in ((0, 1.06), (0.01, 1.095), (0.08, 1.105), (0.6, 1.15), (0.9, 1.2), (1, 1.226))] for (a, b), (c, d) in zip(out, into)], 'white', flip=q > 0)
    for q in (1, -1): m.turned([(-0.075, 0.03), (-0.06, 0.06), (0, 0.075), (0.06, 0.06), (0.065, 0.0)], (0.0, q * 1.565, 1.012), (0, 0, 1), 'rubber', 16)
    up = (-0.06, 0, 1); m.title([('FALDORE', 0, 1)], (X(0, 0.8) - 0.005, 0.02, 0.775), (0, -1, 0), up, 0.15, 'letter', SERIF, 1.03, lay=(-1, 0, 0)); m.title([('SCILLY', 0, 1)], (X(0, 0.6) - 0.005, 0.02, 0.525), (0, -1, 0), up, 0.13, 'letter', SERIF, 0.61, lay=(-1, 0, 0))
    for z in (0.88, 0.67, 0.47, 0.26, 0.06): m.rail([(X(0.9, z) + 0.01, 1.05, z), (X(0.9, z) - 0.075, 1.05, z), (X(0.9, z) - 0.075, 0.75, z), (X(0.9, z) + 0.01, 0.75, z)], 0.012, 0.03, 'steel')
    m.turned([(0, 0.1), (0.03, 0.1), (0.035, 0.085), (0.025, 0.07), (0.03, 0.0)], (X(0.75, 0.05) - 0.0, -0.75, 0.05), (-1, 0, 0), 'steel', 24)

T = lambda x, y=0.0: float(np.interp(x, [8.3, 9.2, 9.5], [1.70, 1.715, 1.735])) + 0.05 * (1 - (y / 1.2) ** 2)  # the top of the cuddy
SIDE = lambda x, z: float(np.interp(x, [5.85, 8.34, 9.2], [1.155 + (2.45 - z) * 0.225, 1.155 + (2.45 - z) * 0.118, 1.13 + (1.72 - z) * 0.2]))

C0, C1, C2 = ((8.2, 0.33, 2.455), (8.72, 0.35, 1.72)), ((7.72, 1.155, 2.45), (8.34, 1.245, 1.69)), ((5.86, 1.155, 2.45), (5.85, 1.33, 1.69))
def cabin(m):
    for q in (1, -1):
        f = lambda p: flip(p, q); turn = lambda c: c if q > 0 else [c[1], c[0], c[3], c[2]]; go = lambda o, c, **k: wall(m, turn([f(p) for p in o]), turn([f(p) for p in c]), **k)
        a, b = V(C1[1]), V(C1[0]); c, d = V(C2[1]), V(C2[0]); mid = lambda h: V((6.735, 0, 0)) + V((0, SIDE(6.735, 1.69 + 0.76 * h), 1.69 + 0.76 * h))
        P = lambda x, z: (x, SIDE(x, z), z)
        go([a, mid(0), mid(1), b], [P(8.075, 1.78), P(6.905, 1.78), P(6.885, 2.265), P(7.825, 2.29)]); go([mid(0), c, d, mid(1)], [P(6.59, 1.765), P(6.005, 1.76), P(5.975, 2.243), P(6.57, 2.26)], r=0.07)
        go([C0[1], a, b, C0[0]], [(8.50, 0.43, 1.955), (8.125, 1.045, 1.89), (7.92, 0.99, 2.30), (8.235, 0.42, 2.345)], r=0.08)
        for i, (x, y) in enumerate(((C0[1], C0[0]), (C1[1], C1[0]))): m.tube([f(V(x) - V((0.018, 0.012, 0))), f(V(y) - V((0.018, 0.012, 0)))], 0.02, 'white', 10)
        # the side goes on down to the gunwale and forward along the cuddy
        xs = list(np.linspace(5.85, 8.34, 12)); m.sheet([[f(P(x, z)) for z in np.linspace(float(TOE(x)) - 0.07, 1.69, 5)] for x in xs], 'white', 0.03, flip=q > 0)
        # a raised panel on it, and her name, trade and telephone number
        edge = [(8.27, 1.72), (8.03, 1.33), (7.05, 1.27)]; m.tube([f(V(P(x, z)) + V((0, 0.0, 0))) for x, z in edge], 0.004, 'shade', 6)
        g = lambda t, x, z, h, w, font=PLAIN: m.title([(t, 0, 1)], f(V(P(x, z)) + V((0, 0.004, 0))), (-q, 0, 0), (0, -q * 0.15, 1), h, 'ink', font, w, lay=(0, q, 0))
        g('FALDORE', 7.46, 1.6, 0.062, 0.33); g('TRESCO BOAT SERVICES', 7.44, 1.505, 0.062, 0.83); g('01720 423373', 7.42, 1.405, 0.062, 0.52)
        o = V(P(7.95, 1.5)) + V((0, 0.006, 0)); k = lambda a, b: f(o + V((a, 0, b))); m.tube([k(0, 0.09), k(0, -0.06)], 0.004, 'ink', 5); m.tube([k(0.032 * math.cos(t), 0.0 - 0.02 + 0.045 * math.sin(t)) for t in np.linspace(math.pi * 1.02, math.pi * 1.98, 12)], 0.004, 'ink', 5); m.tube([k(-0.02, 0.06), k(0.02, 0.06)], 0.004, 'ink', 5)
        # the after edge: a black strip from the roof to the gunwale, a long steel handle, another over the windows
        p, r = V((5.845, 1.17, 2.44)), V((5.835, 1.49, 1.25)); m.beam(f(p), f(r), 0.05, 0.04, 'rubber', (1, 0, 0)); m.sheet([[f((x, SIDE(5.88, z) + (0.0 if x > 5.86 else 0.03), z)) for z in np.linspace(1.2, 2.44, 8)] for x in (5.95, 5.85)], 'white', 0.05, flip=q > 0)
        h = lambda t, o: f(p.lerp(r, t) + V((o, 0.02, 0.0))); m.rail([h(0.1, 0.02), h(0.1, -0.08), h(0.85, -0.08), h(0.85, 0.02)], 0.013, 0.06, 'steel')
        m.rail([f((7.8, 1.16, 2.375)), f((7.8, 1.235, 2.385)), f((5.99, 1.235, 2.355)), f((5.99, 1.16, 2.345))], 0.013, 0.05, 'steel'); [m.turned([(0, 0.035), (0.012, 0.033), (0.016, 0.015)], f((x, 1.162, z)), (0, q, 0), 'steel', 14) for x, z in ((7.8, 2.375), (5.99, 2.345))]
        m.rail([f((7.86, 1.1, 2.33)), f((7.96, 1.12, 2.35)), f((8.935, 1.09, T(8.9, 1.09)))], 0.013, 0.05, 'steel'); m.turned([(0, 0.035), (0.01, 0.033), (0.014, 0.015)], f((8.935, 1.09, T(8.9, 1.09))), (0, 0, 1), 'steel', 14)
        for x in (9.08, 8.68 + 0.2): m.box((x - 0.03, x + 0.03), sorted((q * 0.98, q * 1.03)), (T(x, 1) - 0.01, T(x, 1) + 0.045), 'white', 0.008)
        m.beam(f((9.27, 0.98, T(9.2, 1) + 0.06)), f((8.72, 1.02, T(8.8, 1) + 0.06)), 0.035, 0.03, 'white', round=0.01)
        m.turned([(0, 0.02), (0.02, 0.02), (0.03, 0.03), (0.05, 0.03)], f((8.2, SIDE(8.2, 1.6), 1.62)), (0, q, 0), 'steel', 10)
        # wipers
        for y, z in ((0.72, 2.4),): w = f((8.02, y, z)); t = f((8.2, y - 0.02, 2.02)); m.box((w.x - 0.03, w.x + 0.03), (w.y - 0.03, w.y + 0.03), (z - 0.04, z + 0.02), 'black', 0.01); m.tube([w + V((0.04, 0, 0)), t + V((0.07, 0, 0))], 0.006, 'black', 6); m.beam(w.lerp(t, 0.5) + V((0.06, 0, 0)), t.lerp(w, -0.35) + V((0.065, 0, 0)), 0.014, 0.012, 'black')
    wall(m, [(C0[1][0], -0.35, 1.72), (C0[1][0], 0.35, 1.72), (C0[0][0], 0.33, 2.455), (C0[0][0], -0.33, 2.455)], [(8.56, -0.257, 1.975), (8.56, 0.257, 1.975), (8.3, 0.239, 2.35), (8.3, -0.239, 2.35)], r=0.08)
    m.title([('FALDORE', 0, 1)], (8.24, 0.0, 2.385), (0, 1, 0), (-0.7, 0, 1), 0.05, 'ink', SERIF, 0.36); w, t = V((8.3, -0.13, 2.38)), V((8.55, -0.2, 2.02)); m.tube([w, t + V((0.02, 0, 0.02))], 0.006, 'black', 6); m.beam(w.lerp(t, 0.35) + V((0.03, 0, 0)), t + V((0.03, 0, 0)), 0.014, 0.012, 'black')
    # the roof: cambered, a rounded edge, open below at the after end where it arches down to the sides
    ring = [(5.8, 1.165), (6.5, 1.165), (7.1, 1.165), (7.7, 1.165), (7.95, 0.76), (8.2, 0.34)]; Z = lambda x, k: 2.45 + 0.085 * (1 - k * k) * min(1, (8.5 - x) / 0.9)
    rows = [[(x + (0.02 if x > 8.1 else 0), y * k, Z(x, k) + (0.0 if abs(k) < 0.98 else -0.012)) for k in np.linspace(-1, 1, 17)] for x, y in ring]; m.sheet(rows, 'white', 0.0); m.sheet([[V(p) - V((0.02 if p[0] > 8 else 0, 0, 0.045)) for p in r] for r in rows], 'inside', flip=True)
    m.sheet([[(5.8 + o, 1.165 * k, Z(5.8, k) + z) for o, z in ((0, 0), (-0.02, -0.015), (-0.012, -0.075 - 0.06 * k * k), (0.12, -0.085 - 0.11 * abs(k) ** 6))] for k in np.linspace(-1, 1, 25)], 'white', flip=False)
    m.title([('FALDORE', 0, 1)], (5.775, 0.0, 2.47), (0, -1, 0), (0, 0, 1), 0.052, 'ink', SERIF, 0.44, lay=(-1, 0, 0))
    for q in (1, -1): h = lambda k, o=0.0, z=0.0: V((5.78 - o, q * 1.165 * k, Z(5.8, k) - 0.045 + z)); m.rail([h(0.94, -0.01), h(0.94, 0.06), h(0.52, 0.06), h(0.52, -0.01)], 0.012, 0.04, 'steel')
    # what is on it: a black gutter, two stacks of four lifebuoys on pegs, the mast, the lamp and the radar
    k = lambda y: Z(6, y / 1.165)
    for a, b in (((5.92, 1.0), (5.87, 0.0)), ((5.87, 0.0), (5.92, -1.0)), ((5.92, 1.03), (6.68, 1.09)), ((5.92, -1.03), (6.68, -1.09))): m.beam((*a, k(a[1]) + 0.025), (*b, k(b[1]) + 0.025), 0.012, 0.085, 'black', (0, 0, 1))
    for q in (1, -1):
        first = len(m.parts); [lifebuoy(m, (6.53 + 0.012 * (i % 2), q * (0.53 + 0.01 * ((i * 7) % 3 - 1)), k(0.53) + 0.07 + 0.128 * i), 0.5 * i + q) or m.parts.pop() for i in range(4)]; base = k(0.53); m.bend(first, lambda p: V((p.x, p.y, base + (p.z - base) * 0.98 + 0.012 * math.sin((p.z - base) / 0.128 * 6.283 - 3.4 + 3.14))))
        top = max(v.co.z for v in m.parts[-1].vertices)
        for i in range(4): m.tube([(6.53 + 0.012 * (i % 2) + e * math.cos(a), q * (0.53 + 0.01 * ((i * 7) % 3 - 1)) + e * math.sin(a), top - 0.056 - 0.126 * (3 - i) + z) for a in np.linspace(0, 2 * math.pi, 49) for h in (abs(math.sin(2 * a + i)),) for e, z in ((0.366 + 0.022 * h, 0.03 - 0.075 * h ** 0.7),)], 0.006, 'line', 6)
        c = V((6.53 + 0.012, q * 0.53, top + 0.001))  # her name and port on the top one of each
        for word, mid in (('FALDORE', 0.5 * math.pi), ('SCILLY', 1.5 * math.pi)):
            for i, ch in enumerate(word): a = mid + math.pi + ((len(word) - 1) / 2 - i) * 0.155; d = V((math.cos(a), math.sin(a), 0)); m.words(ch, c + d * 0.262 - V((0, 0, 0.0015)), (d.y, -d.x, 0), d, 0.052, 'black', PLAIN, 1.0)
        for a in np.radians((40, 130, 220, 310)): x, y = 6.53 + 0.17 * math.cos(a), q * 0.53 + 0.17 * math.sin(a); m.box((x - 0.022, x + 0.022), (y - 0.022, y + 0.022), (k(0.5) - 0.01, 3.17), 'black', 0.004)
        m.tube([(6.18, q * 0.16, k(0.1) - 0.01), (6.18, q * 0.16, k(0) + 0.16)], 0.035, 'black', 12); m.turned([(0, 0.03), (0.02, 0.045), (0.07, 0.045), (0.09, 0.03), (0.28, 0.026), (0.3, 0.015)], (6.18, q * 0.16, 2.72), (0, 0, 1), 'orange', 14)
        x0 = 6.93; m.box((x0, x0 + 0.42), sorted((q * 0.86, q * 1.02)), (k(0.95) - 0.01, k(0.95) + 0.14), 'black' if q > 0 else 'tub', 0.01)  # the loud hailers' boxes on her roof edge
    m.tube([(6.1, 0, 2.5), (6.0, 0, 4.08)], 0.045, 'mast', 14); m.turned([(0, 0.05), (0.05, 0.055), (0.15, 0.055), (0.17, 0.03)], (5.98, 0, 4.36), (0, 0, 1), 'black', 14); m.tube([(6.0, 0, 4.05), (5.98, 0, 4.36)], 0.028, 'mast', 10)
    m.tube([(6.04, 0, 3.27), (5.66, 0, 3.78)], 0.024, 'mast', 10); m.beam((6.02, -0.32, 3.62), (6.02, 0.32, 3.62), 0.03, 0.03, 'mast'); m.box((6.05, 6.22), (-0.07, 0.07), (3.66, 3.68), 'mast', 0.003); m.turned([(0, 0.055), (0.03, 0.06), (0.05, 0.045), (0.13, 0.045), (0.14, 0.06), (0.17, 0.05), (0.175, 0)], (6.14, 0, 3.68), (0, 0, 1), 'black', 18)
    m.tube([(6.02, 0.2, 3.3), (6.0, 0.2, 3.75), (5.95, 0.2, 5.2)], [0.016, 0.014, 0.005], 'tub', 8); m.tube([(5.66, 0, 3.78), (5.86, 0.0, k(0))], 0.004, 'black', 5)
    m.turned([(0, 0.1), (0.01, 0.118), (0.3, 0.12), (0.31, 0.124), (0.32, 0.12), (0.6, 0.118), (0.65, 0.09), (0.66, 0.02)], (6.4, 0.05, 3.02), (0, 0, 1), 'tub', 32); m.tube([(6.4, 0.05, k(0)), (6.4, 0.05, 3.02)], 0.03, 'tub', 12)
    m.turned([(0, 0.2), (0.012, 0.235), (0.05, 0.25), (0.13, 0.252), (0.2, 0.24), (0.235, 0.2), (0.245, 0.08), (0.246, 0)], (7.75, 0.22, 2.83), (0, 0, 1), 'tub', 40)
    for a in np.radians((45, 135, 225, 315)): m.tube([(7.75 + 0.24 * math.cos(a), 0.22 + 0.2 * math.sin(a), Z(7.7, 0.2) - 0.01), (7.75 + 0.13 * math.cos(a), 0.22 + 0.13 * math.sin(a), 2.835)], 0.012, 'tub', 8)
    m.title([('GARMIN', 0, 1)], (7.75 + 0.2, 0.22 + 0.16, 2.93), (-0.62, 0.78, 0), (0, 0, 1), 0.05, 'ink', PLAIN, 0.27, lay=(0.78, 0.62, 0))
    m.tube([(7.97, 0.42, Z(7.9, 0.5) - 0.02), (7.97, 0.42, 2.68)], 0.018, 'steel', 8); m.turned([(-0.09, 0.05), (-0.06, 0.08), (0.05, 0.09), (0.07, 0.09), (0.07, 0.075), (0.05, 0.02)], (7.97, 0.42, 2.76), (1, 0, 0.05), 'tub', 20)
    for y in (-0.1, -0.35): m.turned([(-0.1, 0.02), (0.0, 0.025), (0.08, 0.05), (0.082, 0.04)], (8.0, y, 2.56), (1, 0, 0), 'steel', 14)
    m.slab([(7.25, 0.32, 2.5), (7.25, 0.62, 2.5), (7.1, 0.62, 2.72), (7.1, 0.32, 2.72)], (0.025, 0, 0.018), 'frame', 0.006); m.slab([(7.275, 0.35, 2.53), (7.275, 0.59, 2.53), (7.145, 0.59, 2.72), (7.145, 0.35, 2.72)], (0.012, 0, 0.009), 'black', 0.002)

def cuddy(m):  # the low cabin before the wheelhouse, its front raked and round-cornered
    top = [(8.3, 1.245), (8.75, 1.2), (9.05, 1.16), (9.2, 1.1), (9.32, 0.98), (9.42, 0.8), (9.48, 0.55), (9.52, 0.28), (9.53, 0.0)]; foot = [(8.3, 1.3), (8.8, 1.3), (9.2, 1.22), (9.46, 1.12), (9.65, 0.96), (9.76, 0.78), (9.84, 0.52), (9.88, 0.26), (9.89, 0.0)]
    t = top + [(x, -y) for x, y in top[-2::-1]]; b = foot + [(x, -y) for x, y in foot[-2::-1]]; D = lambda x: float(TOE(x)) - 0.08
    def P(i, h): (x, y), (u, v) = b[i], t[i]; k = max(0, h - 0.92) / 0.08; q = V((x, y, D(x))).lerp(V((u, v, T(u, v))), h); return q + V(((8.9 - u) * 0.02, -v * 0.03, -0.012 * 0)) * k ** 2
    m.sheet([[P(i, h) for h in (0, 0.03, 0.25, 0.5, 0.75, 0.92, 0.95, 0.975, 1.0)] for i in range(len(t))], 'white', flip=True)
    m.sheet([[(lambda e: V((e.x * k + 8.7 * (1 - k) if abs(e.x - 8.3) > 0.01 else 8.3, e.y * k, T(e.x * k + 8.7 * (1 - k), e.y * k) - 0.0)))(P(i, 1.0)) for k in np.linspace(0, 1, 7)] for i in range(len(t))], 'top', flip=True)
    c = V((9.14, 0.0, T(9.14) + 0.0)); m.box((8.84, 9.44), (-0.3, 0.3), (c.z - 0.03, c.z + 0.035), 'white', 0.02); m.box((8.89, 9.39), (-0.25, 0.25), (c.z + 0.03, c.z + 0.05), 'smoke', 0.015); [m.box((8.86, 8.92), (y - 0.03, y + 0.03), (c.z + 0.03, c.z + 0.065), 'steel', 0.008) for y in (-0.18, 0.18)]
    # decks: round the cuddy and on the bow
    m.sheet([[(x, (rub(x).y - 0.07) * k, float(TOE(x)) - 0.075 + 0.02 * (1 - k * k)) for k in np.linspace(-1, 1, 15)] for x in np.linspace(8.3, 11.3, 34)], 'foredeck')
    for q in (1, -1): m.sheet([[flip((x, y, float(TOE(x)) - 0.075), q) for y in (SIDE(x, 1.2) - 0.02, rub(x).y - 0.07)] for x in np.linspace(5.9, 8.32, 14)], 'foredeck', flip=q > 0)
    # the bow: a post, two cleats a side, the anchor roller in its white cheeks, plates round the stem
    m.box((10.14, 10.27), (-0.055, 0.055), (1.3, 1.55), 'steel', 0.008); m.tube([(10.2, -0.13, 1.5), (10.2, 0.13, 1.5)], 0.016, 'steel', 10)
    for q in (1, -1):
        for x, y in ((9.35, 1.42), (6.9 + 0.0, 9)):
            if y > 2: continue
            p = V((x, q * y, float(TOE(x)) - 0.0)); m.box((x - 0.05, x + 0.05), (p.y - 0.045, p.y + 0.045), (p.z - 0.05, p.z + 0.14), 'white', 0.012); m.tube([p + V((-0.13, 0, 0.07)), p + V((0.13, 0, 0.07))], 0.018, 'white', 10); m.sheet([[p + V((0.062 * math.cos(a), 0.058 * math.sin(a), 0.03 + 0.014 * j + 0.004 * math.sin(3 * a))) for j in range(3)] for a in np.linspace(0, 2 * math.pi, 17)], 'line', 0.01)
        m.beam((11.35, q * 0.09 - 0.1, 1.42), (10.45, q * 0.075 - 0.1, 1.45), 0.02, 0.09, 'frame')
        pl = []
        for x in list(np.linspace(11.16, 11.37, 9)) + [11.41]: p, k = rub(x), (x - 11.16) / 0.25; o = V((0.35, 0.94, 0)).lerp(V((1, 0.3, 0)), k ** 2).normalized() * 0.09; pl.append([flip(V((p.x, p.y, 0)) + o + V((0, 0, z)), q) for z in (1.36 - 0.15 * k ** 0.7, 1.38 + 0.02 * k, 1.4 + 0.1 * math.sin(math.pi * min(1, k * 1.1) / 2))])
        pl.append([V((11.515 - 0.03 * (z > 1.45), 0, z)) for z in (1.205, 1.4, 1.495)]); m.sheet(pl, 'plate', 0.012, flip=q > 0)
    m.turned([(-0.06, 0.05), (0, 0.035), (0.06, 0.05)], (11.38, -0.1, 1.5), (0, 1, 0), 'frame', 16)
    m.beam((10.5, -0.12, 1.5), (10.95, -0.1, 1.52), 0.13, 0.02, 'frame'); m.slab([(10.75, -0.35, 1.52), (10.75, -0.12, 1.52), (10.98, -0.12, 1.66), (10.98, -0.35, 1.66)], (0.01, 0, -0.016), 'frame', 0.003); m.tube([(10.95, -0.2, 1.55), (10.3, -0.14, 1.42)], 0.02, 'frame', 8)
    coil(m, V((10.3, 0.5, 1.33)), 0.22, 5, (0, 0, 1), 0.7); 

inn = lambda x: 1.6 - 0.62 * max(0, (0.62 - x) / 0.62) ** 2.2 if x < 0.62 else 1.6 - 0.02 * abs(x - 3.4) / 2.8  # the inner face of the coaming
def well(m):
    m.sheet([[(x, (high(x, F).y - 0.06) * k, F) for k in np.linspace(-1, 1, 9)] for x in np.linspace(0.05, 8.2, 24)], 'deck', flip=False)
    for q in (1, -1):
        f = lambda p: flip(p, q)
        m.beam(f((2.0, 0.41, F + 0.003)), f((8.0, 0.36, F + 0.003)), 0.035, 0.008, 'pale', round=0); m.sheet([[f((x, y, F + 0.004)) for y in (0.98, high(x, F).y - 0.07)] for x in np.linspace(0.3, 5.0, 12)], 'pale', flip=q < 0)
        m.beam(f((2.0, 0.455, F + 0.003)), f((8.0, 0.405, F + 0.003)), 0.012, 0.007, 'black', round=0)
        # tread plate on top of the bulwark, black below its edge, a white lip and the coaming within it
        xs = list(np.linspace(0.42, 6.1, 40)); o = lambda x: rub(x).y + 0.005; Zt = lambda x: 1.225 + 0.02 * ((x - 3) / 3) ** 2
        m.sheet([[f((x, y, Zt(x))) for y in (inn(x) + 0.03, (inn(x) + o(x)) / 2, o(x))] for x in xs], 'tread', flip=q < 0); m.sheet([[f((x, o(x) + a, Zt(x) + z)) for a, z in ((0, 0), (0.004, -0.004), (0.004, -0.06), (-0.03, -0.065))] for x in xs], 'rubber', flip=q < 0); m.slab([f((x, y, Zt(0.42))) for x, y in ((0.42, o(0.42)), (0.42, inn(0.42) + 0.03))] + [f((0.42, inn(0.42) + 0.03, 1.1)), f((0.42, o(0.42), 1.1))], (0.006, 0, 0), 'rubber', 0)
        m.slab([f((x, o(6) + 0.0, z)) for x, z in ((6.33, 1.24), (5.6, 1.18), (5.85, 1.17), (5.99, 1.08), (6.18, 1.08))], (0, q * 0.02, 0), 'rubber', 0.004)
        X = [-0.0] + list(np.linspace(0.06, 0.6, 10)) + list(np.linspace(0.8, 5.85, 26)); m.sheet([[f((x, inn(x) + a, z)) for a, z in ((0.05, 1.225), (0.02, 1.235), (0.0, 1.225), (-0.01, 1.13))] for x in X], 'white', flip=q < 0); m.sheet([[f((x, inn(x) + a, z)) for a, z in ((-0.008, 1.13), (-0.008, 0.87), (0.02, 0.86))] for x in X], 'grey', 0.0, flip=q < 0)
        for x in (0.99, 1.75, 2.55, 3.53, 4.35, 5.0): m.box((x - 0.012, x + 0.012), sorted((q * (inn(x) - 0.0), q * (inn(x) + 0.12))), (0.66, 1.12), 'grey', 0.003)
        # benches on brackets
        E = lambda x: 1.22 - 0.16 * max(0, (2 - x) / 2) ** 1.5; bx = np.linspace(0.36, 4.98, 24); m.sheet([[f((x, y, 0.67)) for y in (E(x), inn(x) - 0.02)] for x in bx], 'grey', 0.03, smooth=False, flip=q > 0); m.sheet([[f((x, E(x), z)) for z in (0.62, 0.67)] for x in bx], 'grey', 0.02, flip=q > 0)
        for x in (0.7, 1.35, 2.2, 3.1, 4.0, 4.75): m.slab([f((x, E(x) + 0.02, 0.65)), f((x, min(inn(x), high(x, 0.65).y - 0.08), 0.65)), f((x, min(inn(x), high(x, F).y - 0.08), F)), f((x, min(inn(x), high(x, F).y - 0.08) - 0.12, F))], (0.02, 0, 0), 'grey', 0.003)
        m.box((5.9, 7.2), sorted((q * 0.95, q * 1.4)), (0.64, 0.67), 'grey', 0.006); m.box((5.9, 5.93), sorted((q * 1.0, q * 1.4)), (F, 0.64), 'grey', 0.004)
        # steps
        for x in (5.02, 5.76): m.slab([f((x, y, z)) for y, z in ((1.6, 1.2), (1.6, 0.98), (0.97, F), (0.79, F), (0.79, 0.4), (1.47, 1.2))], (0.03, 0, 0), 'grey', 0.004)
        for y, z in ((0.95, 0.42), (1.17, 0.68), (1.39, 0.94)): m.box((5.04, 5.77), sorted((q * (y - 0.09), q * (y + 0.12))), (z - 0.03, z), 'grey', 0.005); [m.box((5.09, 5.72), sorted((q * (y - 0.075 + 0.065 * i), q * (y - 0.03 + 0.065 * i))), (z, z + 0.004), 'grip', 0) for i in range(3)]
        # a cleat on the plate, one at the stern corner
        p = V((4.5, q * 1.76, 1.235)); m.box((4.42, 4.58), (p.y - 0.03, p.y + 0.03), (1.23, 1.25), 'steel', 0.005); m.tube([p, p + V((0, 0, 0.08))], 0.018, 'steel', 10); m.tube([p + V((-0.13, 0, 0.09)), p + V((0.13, 0, 0.09))], 0.013, 'steel', 10); m.tube([p + V((0.03, 0, 0.06)), p + V((0.0, -q * 0.12, 0.05)), p + V((0, -q * 0.2, -0.04)), p + V((0.02, -q * 0.2, -0.4))], 0.014, 'line', 7)
        m.tube([(0.09, q * 1.38, 1.15), (0.09, q * 1.38, 1.36)], 0.028, 'steel', 14); m.tube([(0.09, q * 1.38 - 0.07, 1.3), (0.09, q * 1.38 + 0.07, 1.3)], 0.01, 'steel', 8); m.tube([(0.09 + 0.045 * math.cos(a), q * 1.38 + 0.045 * math.sin(a), 1.23 + 0.0016 * a) for a in np.linspace(0, 18, 50)], 0.008, 'line', 6)
        # helm seats on their lockers
        m.box((7.22, 7.72), sorted((q * 0.46, q * 1.26)), (F, 1.03), 'white', 0.025); m.box((7.2, 7.225), sorted((q * 0.58, q * 0.98)), (0.4, 0.92), 'white', 0.012); m.box((7.2, 7.75), sorted((q * 0.45, q * 1.27)), (F, F + 0.1), 'grey', 0.01); [m.turned([(0, 0.03), (0.006, 0.03), (0.008, 0.02)], (7.2, q * 0.62, z), (-1, 0, 0), 'frame', 12) for z in (0.55, 0.78)]
        c = V((7.42, q * 0.7, 1.03)); m.box((c.x - 0.12, c.x + 0.12), (c.y - 0.1, c.y + 0.1), (1.03, 1.22), 'dark', 0.01); m.box((c.x - 0.2, c.x + 0.24), (c.y - 0.22, c.y + 0.22), (1.22, 1.33), 'black', 0.05); m.box((c.x - 0.2, c.x - 0.1), (c.y - 0.2, c.y + 0.2), (1.36, 1.72), 'black', 0.045); m.box((c.x - 0.215, c.x - 0.195), (c.y - 0.09, c.y + 0.09), (1.1, 1.52), 'dark', 0.005)
        for s in (1, -1): m.box((c.x - 0.18, c.x + 0.12), sorted((c.y + s * 0.215, c.y + s * 0.27)), (1.45, 1.53), 'black', 0.022)
    # the after coaming and bench, following her stern
    ys = np.linspace(-1.02, 1.02, 21); g = lambda y: 0.0 - 0.13 * (1 - (y / 1.05) ** 2); m.sheet([[(g(y) - a, y, z) for a, z in ((0.06, 1.215), (0.02, 1.235), (0.0, 1.225), (-0.01, 1.13))] for y in ys], 'white', flip=True); m.sheet([[(g(y) + 0.008, y, z) for z in (1.13, 0.87)] for y in ys], 'grey', flip=True); m.sheet([[(x, y, 0.67) for x in (g(y), 0.36)] for y in np.linspace(-1.2, 1.2, 15)], 'grey', 0.03, smooth=False, flip=False); m.box((0.35, 0.38), (-1.1, 1.1), (0.62, 0.675), 'grey', 0.004); [m.slab([(0.34, y, 0.65), (-0.05, y, 0.65), (-0.05, y, F), (0.08, y, F)], (0, 0.02, 0), 'grey', 0.003) for y in (-0.8, -0.27, 0.27, 0.8)]; m.sheet([[(g(y) - 0.05, y, z) for z in (F, 1.1)] for y in np.linspace(-1.38, 1.38, 11)], 'inside')
    # the engine box, and a float lashed under a lid behind it
    m.box((2.1, 4.52), (-0.54, 0.54), (F, F + 0.05), 'grey', 0.006); m.box((2.12, 4.41), (-0.47, 0.47), (F, 0.5), 'grey', 0.012); m.box((2.52, 4.42), (-0.48, 0.48), (0.5, 0.64), 'grey', 0.012); m.box((2.5, 4.44), (-0.5, 0.5), (0.645, 0.755), 'grey', 0.014)
    for x in (2.8, 4.25): [m.box((x - 0.05, x + 0.05), sorted((q * 0.497, q * 0.51)), (0.55, 0.74), 'steel', 0.003) for q in (1, -1)]
    [m.turned([(0, 0.009), (0.004, 0.007)], (x, q * 0.472, z), (0, q, 0), 'dark', 8) for q in (1, -1) for x in np.linspace(2.3, 4.3, 9) for z in (0.33, 0.47)]
    m.box((0.93, 2.1), (-0.36, 0.36), (F + 0.1, 0.665), 'orange', 0.03); m.box((0.9, 2.13), (-0.385, 0.385), (0.665, 0.725), 'grey', 0.012); m.box((0.95, 2.1), (-0.32, 0.32), (F, F + 0.1), 'grey', 0.01)
    for z in (0.43, 0.58): m.tube([(x, y, z + 0.02 * math.sin(i * 1.9)) for i, (x, y) in enumerate([(0.92 + 1.19 * t, 0.385) for t in np.linspace(0, 1, 9)] + [(2.11, 0.385 - 0.77 * t) for t in np.linspace(0.2, 0.8, 4)] + [(2.11 - 1.19 * t, -0.385) for t in np.linspace(0, 1, 9)] + [(0.91, -0.385 + 0.77 * t) for t in np.linspace(0.2, 1, 5)])], 0.008, 'line', 6)
    for q in (1, -1): m.sheet([[flip((x, y, z), q) for y, z in ((SIDE(x, 1.3) - 0.03, 1.25), (SIDE(x, 1.2) - 0.02, 1.08), (high(x, 0.8).y - 0.08, 0.95))] for x in np.linspace(5.86, 8.1, 10)], 'inside', 0.0, flip=q < 0)
    for q in (1, -1): m.slab([(8.0, q * y, z) for y, z in ((1.2, F), (high(8, F).y - 0.06, F), (high(8, 0.6).y - 0.07, 0.6), (high(8, 0.95).y - 0.08, 1.12), (1.2, 1.12))], (0.03, 0, 0), 'white', 0.004)
    m.beam((5.83, -0.41, F + 0.003), (5.83, 0.41, F + 0.003), 0.05, 0.008, 'pale', round=0); [m.turned([(0, 0.045), (0.004, 0.045), (0.006, 0.03), (0.002, 0.012)], (x, 0, F + 0.001), (0, 0, 1), 'pale', 16) for x in (5.62, 6.05, 7.8)]
    m.box((7.99, 8.02), (-0.31, 0.15), (F + 0.03, 1.2), 'white', 0.008)
    # the bulkhead before the wheel, the shelf over it, the dark of the cuddy, the wheel
    for a, b, z0, z1 in ((-1.27, -0.33, F, 1.66), (0.17, 1.27, F, 1.66), (-0.33, 0.17, 1.58, 1.66)): m.box((8.0, 8.03), (a, b), (z0, z1), 'white', 0.004)
    for y in (-0.33, 0.17): m.box((7.985, 8.04), (y - 0.025, y + 0.025), (F, 1.62), 'slate', 0.004)
    m.sheet([[(8.45, y, z) for y in (-0.5, 0.4)] for z in (F, 1.65)], 'cave', flip=False); m.box((8.1, 8.4), (-0.3, 0.12), (F + 0.35, 1.2), 'oilskin', 0.08); m.sheet([[(7.86, y, 1.62), (7.85, y, 1.735), (8.32 + 0.28 * (1 - min(1, max(0, abs(y) - 0.3) / 0.95)), y, 1.745)] for y in np.linspace(-1.24, 1.24, 13)], 'slate', smooth=False, flip=True)
    m.box((7.96, 8.26), (0.36, 0.75), (1.735, 1.8), 'frame', 0.008); m.box((8.12, 8.17), (0.01, 0.31), (1.75, 1.95), 'dark', 0.012); m.box((8.1, 8.15), (-0.34, -0.05), (1.75, 1.95), 'dark', 0.012); m.turned([(0, 0.075), (0.04, 0.07), (0.075, 0.03), (0.08, 0)], (8.12, 0.92, 1.74), (0, 0, 1), 'dark', 20)
    m.box((7.95, 8.01), (0.22, 0.26), (1.74, 1.95), 'steel', 0.008); m.turned([(0, 0.02), (0.02, 0.028), (0.045, 0.02)], (7.98, 0.24, 1.95), (0, 0, 1), 'red', 12); m.pane([(7.99, -0.4, 1.02), (7.99, -0.75, 1.02), (7.99, -0.75, 1.6), (7.99, -0.4, 1.6)], (0.12, 0.88, 0.08, 0.92), 0.02, 'frame'); m.box((7.985, 7.995), (-0.7, -0.45), (1.07, 1.55), 'notice', 0)
    c = V((7.88, 0.6, 1.42)); m.sheet([[c + V((0.02 * math.sin(b), (0.2 + 0.024 * math.cos(b)) * math.cos(a), (0.2 + 0.024 * math.cos(b)) * math.sin(a))) for b in np.linspace(0, 2 * math.pi, 9)] for a in np.linspace(0, 2 * math.pi, 37)], 'varnish'); m.tube([c, c + V((0.14, 0, 0))], 0.035, 'steel', 14)
    for a in np.linspace(0, 2 * math.pi, 7)[:-1]: d = V((0, math.cos(a), math.sin(a))); m.tube([c + d * t for t in (0, 0.18, 0.225, 0.25, 0.3, 0.325)], [0.013, 0.013, 0.012, 0.018, 0.018, 0.008], 'varnish', 8)
    m.turned([(0, 0.15), (0.38, 0.2), (0.4, 0.21), (0.385, 0.19), (0.02, 0.14), (0.015, 0)], (6.3, -0.95, F), (0, 0, 1), 'yellow', 24)

def outside(m):
    # the life raft in its white case on brackets over the stern
    x0, x1 = -0.66, -0.1; m.box((x0 + 0.03, x1 - 0.03), (-0.585, 0.585), (1.27, 1.485), 'tub', 0.04); m.box((x0, x1), (-0.625, 0.625), (1.485, 1.515), 'tub', 0.01); m.sheet([[V((x0 + 0.02 + (x1 - x0 - 0.04) * u, 0.6 * v, 1.51 + 0.145 * (1 - max(0, abs(2 * u - 1) - 0.72) / 0.28 * 0.55) * (1 - max(0, abs(v) - 0.88) / 0.12 * 0.5) * (0 if u in (0, 1) or abs(v) == 1 else 1))) for v in (-1, -0.97, -0.88, -0.45, -0.42, 0, 0.42, 0.45, 0.88, 0.97, 1)] for u in (0, 0.04, 0.14, 0.5, 0.86, 0.96, 1)], 'tub', flip=False)
    for y in (0.42, 0.28, -0.3, -0.42): m.tube([(x0 - 0.008, y, 1.27), (x0 - 0.008, y, 1.6), (x0 + 0.06, y, 1.665), (x1 - 0.06, y, 1.665), (x1 + 0.008, y, 1.6), (x1 + 0.008, y, 1.27), (x0 - 0.008, y, 1.26)], 0.008, 'dark', 6)
    m.words('RFD', (x0 + 0.027, 0.0 - 0.05, 1.35), (0, -1, 0), (0, 0, 1), 0.06, 'ink')
    for y in (0.24, -0.3): X = bow(y); m.beam((X - 0.1, y, 0.68), (X - 0.14, y, 1.42), 0.035, 0.03, 'dark', (0, 1, 0)); m.beam((X - 0.02, y, 0.7), (X - 0.12, y, 0.7), 0.035, 0.02, 'dark'); m.beam((x0 + 0.05, y, 1.255), (x1 + 0.05, y, 1.255), 0.035, 0.03, 'dark'); m.beam((X - 0.12, y, 0.9), (x0 + 0.08, y, 1.25), 0.03, 0.02, 'dark', (0, 1, 0))
    # fenders
    def fender(x, z, q, l=0.34, r=0.12, mat='navy'):
        c = flip(high(x, min(z, 0.88)), q) + V((0, q * (r + 0.05), 0)); c.z = z; d = (flip(high(x + 0.2, 0.7), q) - flip(high(x - 0.2, 0.7), q)).normalized(); m.turned([(-l, 0.02), (-l + 0.01, 0.035), (-l + 0.05, 0.04), (-l + 0.07, r * 0.72), (-l + 0.13, r), (l - 0.13, r), (l - 0.07, r * 0.72), (l - 0.05, 0.04), (l - 0.01, 0.035), (l, 0.02)], c, d, mat, 24); return c, d
    for q in (1, -1):
        c, d = fender(8.98, 0.83, q); p = V((9.35, q * 1.42, float(TOE(9.35)) + 0.05))
        for s in (1, -1): e = c + d * s * 0.34; b = V((e.x, q * (rub(e.x).y + 0.09), float(TOE(e.x)) - 0.1)); m.tube([p, V((b.x, b.y - q * 0.1, float(TOE(e.x)) + 0.02)), b, e], 0.007, 'line', 6)
        c, d = fender(0.42, 0.78, q, 0.27, 0.115); m.tube([(0.09, q * 1.4, 1.22), (0.1, q * 1.68, 1.1), c - d * 0.27], 0.008, 'line', 6); m.tube([(0.7, q * (rub(0.7).y - 0.02), 1.24), (0.7, q * (rub(0.7).y + 0.09), 1.1), c + d * 0.27], 0.008, 'rope', 6)
        m.turned([(-0.3, 0.02), (-0.29, 0.1), (-0.25, 0.115), (0.25, 0.115), (0.29, 0.1), (0.3, 0.02)], (6.78, q * 1.55, 1.23), (1, 0.05, 0), 'grey', 24)
        # green lines over the side windows
        o = lambda x, z, k=0.02: V((x, q * (SIDE(x, z) + k), z)); [m.tube([o(6.72, 2.38, 0.07), o(6.72 - 0.02 * i, 2.2, 0.03), o(6.68 - 0.03 * i, 2.02 - 0.03 * i, 0.02), o(6.62 - 0.02 * i, 2.18, 0.03), o(6.7, 2.38, 0.07)], 0.008, 'rope', 6) for i in range(3)]; m.tube([o(6.71, 2.36, 0.07), o(6.62, 2.0), o(6.58, 1.7), o(6.68, 1.45), o(6.9, 1.27, 0.06)], 0.008, 'rope', 6)
    c = V((0.5, -1.55, 1.1)); [m.tube([c + V((0.17 * k * math.cos(a), 0.02 * i - 0.06 + 0.03 * math.cos(2 * a + i), 0.02 - (0.24 * k) * (1 - math.sin(a)) + 0.16)) for a in np.linspace(0, 2 * math.pi, 25)], 0.012, 'rope', 6) for i, k in enumerate((1, 0.9, 1.08, 0.96, 0.85, 1.12, 0.93, 1.03, 0.88, 0.98))]

def faldore():
    m = Vessel('faldore'); hull(m); cabin(m); cuddy(m); well(m); outside(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss
    foot = lambda p: 0.07 * (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (9 - p.x) / 8)))
    m.cut('hull', lambda p: p.z - foot(p), lambda p: p.z - max(foot(p), 0.02 + 0.0254 * max(0, p.x - 7.6) ** 2))
    def body(p):  # blue, a white wedge at the bow, red below
        a, b, c = g((0.008, 0.062, 0.15), 0.25, 0.12, 0.05, (0.2, 0.22, 0.25), 0.22)(p), g((0.66, 0.68, 0.66), 0.4, 0.2, 0.05, (0.3, 0.25, 0.2), 0.35)(p), g((0.16, 0.028, 0.018), 0.4, 0.5, 0.2, (0.05, 0.05, 0.04), 0.7)(p); x, z = p.sep[0], p.sep[2]
        far = p.m('MAXIMUM', p.m('SUBTRACT', x, 7.6), 0.0); top = p.m('ADD', 0.02, p.m('MULTIPLY', p.m('MULTIPLY', far, far), 0.0254)); w = p.m('MULTIPLY', p.ramp(x, 9.0, 1.0), 0.07); top = p.m('MAXIMUM', top, w); u, v = p.ramp(p.m('SUBTRACT', z, w), -0.004, 0.004), p.ramp(p.m('SUBTRACT', z, top), -0.004, 0.004)
        return p.mix(v, p.mix(u, c[0], b[0]), a[0]), p.lerp(v, p.lerp(u, c[1], b[1]), a[1]), 0.0, p.lerp(v, p.lerp(u, c[3], b[3]), a[3])
    def tread(p):  # aluminium plate, raised in short bars set in pairs, crosswise
        k = 0.05; u, v = p.m('DIVIDE', p.sep[0], k), p.m('DIVIDE', p.sep[1], k); odd = p.m('MODULO', p.m('ADD', p.m('FLOOR', u), p.m('FLOOR', p.m('ADD', v, 100.0))), 2.0); fu, fv = p.m('FRACT', u), p.m('FRACT', p.m('ADD', v, 100.0)); a = p.lerp(p.m('GREATER_THAN', odd, 0.5), fu, fv); bars = p.ramp(p.m('PINGPONG', p.m('MULTIPLY', a, 3.0), 0.5), 0.2, 0.34)
        d = p.noise(5, 6, 0.7); return p.mix(p.m('MULTIPLY', bars, 0.6), p.mix(d, (0.17, 0.175, 0.19), (0.28, 0.285, 0.3)), (0.5, 0.51, 0.53)), p.lerp(bars, 0.5, 0.3), 0.55, p.m('MULTIPLY', bars, 0.0015)
    deck = lambda c: (lambda p: p.worn(p.mix(p.m('MULTIPLY', p.ramp(p.noise(3, 8, 0.7), 0.45, 0.8), 0.35), c, tuple(k * 1.35 for k in c)), 0.8, p.m('MULTIPLY', p.noise(200, 2), 0.001), (0.4, 0.4, 0.38), much=0.12))
    grey = g((0.47, 0.48, 0.46), 0.2, 0.2, 0.05, (0.35, 0.35, 0.32), 0.32); white = g((0.74, 0.76, 0.77), 0.25, 0.1, 0.03, (0.5, 0.48, 0.44), 0.2); lineof = lambda c: (lambda p: (p.mix(p.noise(30, 3), c, tuple(k * 0.6 for k in c)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    return m.done({'hull': body, 'white': white, 'top': g((0.66, 0.67, 0.67), 0.15, 0.2, 0.03, rough=0.55), 'shade': flat((0.4, 0.42, 0.44)), 'inside': g((0.62, 0.64, 0.64), 0.2, 0.2, 0.03, rough=0.35), 'grey': grey, 'pale': g((0.5, 0.5, 0.46), 0.1, 0.3, 0.1, rough=0.6), 'deck': deck((0.15, 0.155, 0.16)), 'foredeck': deck((0.4, 0.41, 0.41)), 'grip': flat((0.12, 0.13, 0.135), 0.85), 'tread': tread,
        'rubber': lambda p: (lambda d: (p.mix(d, (0.014, 0.014, 0.016), (0.05, 0.05, 0.05)), p.lerp(d, 0.42, 0.7), 0.0, p.m('MULTIPLY', p.noise(90, 2), 0.0004)))(p.ramp(p.noise(6, 8, 0.7), 0.4, 0.8)), 'black': flat((0.015, 0.016, 0.018), 0.5), 'dark': flat((0.022, 0.022, 0.025), 0.5), 'frame': flat((0.5, 0.52, 0.53), 0.35, 0.5), 'steel': L.steel, 'plate': lambda p: (p.mix(p.noise(8, 8, 0.7), (0.09, 0.075, 0.055), (0.26, 0.235, 0.19)), 0.5, 0.6, p.m('MULTIPLY', p.noise(20, 5), 0.002)),
        'ink': flat((0.03, 0.055, 0.2), 0.35), 'letter': flat((0.72, 0.76, 0.76), 0.35), 'mast': g((0.01, 0.022, 0.1), 0.2, 0.3, 0.1), 'tub': g((0.76, 0.77, 0.77), 0.2, 0.12, 0.02, rough=0.3), 'smoke': flat((0.06, 0.065, 0.07), 0.12), 'slate': g((0.075, 0.115, 0.15), 0.1, 0.2, 0.04, rough=0.4), 'cave': flat((0.008, 0.008, 0.008), 0.9), 'oilskin': g((0.42, 0.24, 0.01), 0.3, 0.2, 0.0, rough=0.5), 'notice': flat((0.5, 0.42, 0.2), 0.4), 'red': flat((0.4, 0.01, 0.01), 0.3), 'yellow': flat((0.75, 0.42, 0.01), 0.4),
        'varnish': g((0.36, 0.1, 0.02), 0.2, 0.2, 0.05, rough=0.2), 'orange': g((0.74, 0.085, 0.012), 0.12, 0.2, 0.03, rough=0.42), 'tape': flat((0.62, 0.64, 0.66), 0.35), 'navy': g((0.012, 0.018, 0.065), 0.2, 0.3, 0.02, rough=0.35), 'rope': lineof((0.05, 0.3, 0.24)), 'line': lineof((0.5, 0.48, 0.36))})

# where each photograph was taken from (eye, a point it looks at, log of the focal length, centre and tilt, in its own pixels), and the part of it drawn
SHOTS = (
    ('A', (24.5431, 15.1588, 4.4577, 4.9827, -0.9156, 1.0407, 8.5084, 1000.5436, 665.0648, -0.0285), (60, 200, 2000, 1130)),
    ('B', (19.7779, 49.6564, 5.5305, 5.1303, -0.7149, 0.4943, 8.8539, 999.9128, 666.6126, -0.019), (100, 130, 1900, 850)),
    ('C', (-20.3518, 2.1749, 4.8054, 4.9882, 0.0435, 0.9184, 8.4136, 1000.7439, 665.7814, -0.0336), (580, 60, 1560, 1100)),
    ('D', (2.313, 0.0882, 2.3077, 6.8698, 0.0212, 0.9673, 7.5067, 1006.3898, 663.0529, -0.0111), (0, 0, 2000, 1333)),
    ('E', (0.5092, 1.2136, 1.9095, 6.939, 0.4548, 0.7328, 7.5011, 1019.5389, 663.1023, -0.0078), (0, 0, 2000, 1333)),
    ('F', (0.0679, 3.0279, 5.0323, 3.292, -0.4434, 0.9722, 7.4163, 979.7617, 644.1488, -0.0554), (0, 0, 2000, 1333)),
    ('G', (6.593, 3.3296, 5.1557, 3.4551, -0.4018, 1.0701, 7.4027, 1062.7158, 667.2274, -0.1286), (0, 0, 2000, 1333)))
if __name__ == '__main__':
    o = faldore(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, 'faldore')
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (5.7, 22, 3), (5.7, 0, 1.4), 50), ('bow', (19, 9, 4), (6.5, 0, 1.3), 45), ('aft', (-7, 7, 4.5), (5, 0, 1.2), 40), ('deck', (-2, -3, 5), (4.5, 0, 0.8), 32), ('star', (-3, -13, 3), (6, 0, 1.4), 45), ('nose', (15, 5, 3.5), (9.5, 0, 1.3), 50)):
            if n in sys.argv: picture(o, f'/tmp/s/faldore_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 560, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-5.75, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
