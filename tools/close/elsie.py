# RNLB Elsie (ON 648), St Mary's first motor lifeboat, 1919 to 1930: a 45 ft Watson, open amidships, with two masts and an engine under a teak casing. Everything above the water was read off
# photographs of a model of the class made in about 1919, at Royal Museums Greenwich. No lines of her were found: under water she has the sections of the 45 ft 6 in boat (cunard.py), which is by
# the same designer and has the same breadth. x runs from the stern to the bow, y to port, and the water is 0; metres. docs/lifeboat.md says what is judged.
import cunard as C
from cunard import *

C.SHEER = curve([(-0.05, 1.3), (0.5, 1.22), (1.5, 1.08), (3.0, 0.95), (5.0, 0.87), (6.9, 0.86), (8.6, 0.93), (10.2, 1.07), (11.6, 1.25), (12.8, 1.45), (13.6, 1.6), (13.9, 1.66)])
C.NAME, C.FEND, C.ROLL = 'R.N.L.B.  ELSIE', (0.72, 0.62), False
SHEER = C.SHEER; C._c.clear(); BEAM = lambda x: half(x, SHEER(x)); C.BEAM = BEAM
A1, F0, F1, YF = 1.95, 8.55, 11.25, 0.4  # the after deck's edge; where the fore deck's edge leaves the side, and where it meets the bulkhead by the post
FLOOR = 0.42; inn = lambda x: BEAM(x) - 0.56
camber = lambda x: 0.2 * min(1, x / 1.5 + 0.25) if x < 5 else 0.34 * min(1, (13.9 - x) / 2.6 + 0.12)
top = lambda x, y, h=0.0: V((x, y, SHEER(x) + 0.02 + camber(x) * (1 - min(1, abs(y) / max(0.2, BEAM(x))) ** 2) + h))
edge = lambda x: BEAM(F0) - 0.02 - (BEAM(F0) - 0.02 - YF) * (x - F0) / (F1 - F0)  # the V of the fore deck's edge

def decks(m):
    for q in (1, -1):
        m.sheet([[both([top(x, max(0.045, BEAM(x)) * u)], q)[0] for u in np.linspace(0, 0.998, 9)] for x in np.linspace(-0.02, A1, 26)], 'enddeck'); m.sheet([[both([top(x, max(0.045, BEAM(x)) * u)], q)[0] for u in np.linspace(0, 0.998, 9)] for x in np.linspace(F1, 13.8, 34)], 'enddeck')
        m.sheet([[both([top(x, edge(x) + (BEAM(x) * 0.998 - edge(x)) * u)], q)[0] for u in np.linspace(0, 1, 7)] for x in np.linspace(F0 + 0.01, F1, 30)], 'enddeck')
        # the varnished boards that stand along the decks' edges, and what closes the decks below them
        e = [V((x, edge(x), top(x, edge(x)).z)) for x in np.linspace(F0, F1, 16)]; m.sheet([both([p + V((0, 0, -0.16)), p + V((0, 0, 0.1)), p + V((-0.035, -0.045, 0.1)), p + V((-0.035, -0.045, -0.16))], q) for p in e], 'varnish', smooth=False); m.sheet([both([p + V((-0.01, -0.012, -0.1)), V((p.x - 0.01, p.y - 0.012, FLOOR))], q) for p in e], 'teak')
        g = lambda y: top(A1, y); ys = np.linspace(0, BEAM(A1) - 0.02, 9); m.sheet([both([g(y) + V((0.0, 0, -0.14)), g(y) + V((0, 0, 0.09)), g(y) + V((0.04, 0, 0.09)), g(y) + V((0.04, 0, -0.14))], q) for y in ys], 'varnish', smooth=False); m.sheet([both([g(y) + V((0.02, 0, -0.1)), V((A1 + 0.02, y, FLOOR))], q) for y in ys], 'teak')
        for y in np.linspace(0.12, 1.2, 7): m.box((A1 + 0.02, A1 + 0.03), sorted((q * y - 0.004, q * y + 0.004)), (FLOOR, top(A1, y).z - 0.12), 'black', 0)
        # side decks of teak slats, their varnished coaming, white below, and the capping along the gunwale
        xs = np.linspace(A1 + 0.03, 10.0, 60); lim = lambda x: min(BEAM(x) - 0.03, edge(x) if x > F0 else 9); sd = lambda x: SHEER(x) - 0.02
        m.sheet([both([V((x, min(inn(x), lim(x) - 0.01), sd(x) - 0.012)), V((x, lim(x), sd(x) - 0.012))], q) for x in xs], 'black', smooth=False)
        for k in range(8): o = 0.05 + 0.064 * k; m.sheet([both([V((x, min(BEAM(x) - o, lim(x)), sd(x))), V((x, min(BEAM(x) - o - 0.052, lim(x)), sd(x)))], q) for x in xs], 'teak', 0.008, smooth=False)
        m.sheet([both([V((x, inn(x) + 0.035, sd(x) - 0.02)), V((x, inn(x) + 0.03, sd(x) + 0.12)), V((x, inn(x) - 0.02, sd(x) + 0.12)), V((x, inn(x) - 0.02, sd(x) - 0.06))], q) for x in np.linspace(A1 + 0.03, 9.75, 50)], 'varnish', smooth=False); m.sheet([both([V((x, inn(x) - 0.012, sd(x) - 0.03)), V((x, inn(x) - 0.012, FLOOR))], q) for x in np.linspace(A1 + 0.03, 9.75, 50)], 'cream', smooth=False)
        m.sheet([both([V((x, BEAM(x) + 0.03, SHEER(x) - 0.012)), V((x, BEAM(x) + 0.032, SHEER(x) + 0.03)), V((x, max(0.0, BEAM(x) - 0.07), SHEER(x) + 0.032)), V((x, max(0.0, BEAM(x) - 0.072), SHEER(x) - 0.02))], q) for x in np.linspace(0.03, 13.78, 120)], 'varnish', smooth=False)
        for a, b in ((0.35, 1.75), (10.3, 11.7), (11.75, 12.9)):  # hand grips let up from the end decks
            p = lambda x: top(x, BEAM(x) - 0.2 - (0.05 if x > 5 else 0)); m.sheet([both([p(x) + V((0, -0.02, 0.045)), p(x) + V((0, 0.02, 0.045))], q) for x in np.linspace(a, b, 10)], 'varnish', 0.022, smooth=False); [m.box((x - 0.04, x + 0.04), sorted((q * p(x).y - 0.017, q * p(x).y + 0.017)), (p(x).z - 0.02, p(x).z + 0.03), 'varnish', 0) for x in np.linspace(a + 0.05, b - 0.05, 6)]
    wide = lambda x: min(half(x, FLOOR - 0.05) - 0.07, 1.36); m.sheet([[(x, y * wide(x), FLOOR - 0.02) for y in (-1, 0, 1)] for x in np.linspace(A1, F1, 40)], 'black')
    for y in np.arange(-1.3, 1.31, 0.105): a, b = A1 + 0.03, F1 - 0.02; xs = [x for x in np.linspace(a, b, 60) if abs(y) + 0.05 < min(wide(x), inn(x) if x < 9.75 else edge(x))]; xs and m.box((xs[0], xs[-1]), (y - 0.049, y + 0.049), (FLOOR - 0.02, FLOOR), 'teak', 0.003)
    m.sheet([[V((F1 - 0.01, y, z)) for y in (-YF - 0.03, YF + 0.03)] for z in (FLOOR, top(F1, 0.2).z)], 'teak'); m.sheet([[top(F1, y, h) + V((-0.03, 0, 0)) for y in np.linspace(-YF - 0.03, YF + 0.03, 5)] for h in (-0.12, 0.1)], 'varnish', 0.035)
    m.box((F1 - 0.03, F1 - 0.012), (-0.26, 0.26), (FLOOR + 0.06, FLOOR + 0.62), 'teak', 0.006); m.turned([(0, 0.02), (0.03, 0.02), (0.05, 0.03), (0.06, 0.01)], (F1 - 0.03, 0.2, FLOOR + 0.35), (-1, 0, 0), 'bronze', 12)

def well(m):
    # the engine casing: teak, six sided, three lids a side, the controls on a black panel at its after end
    a, b = 4.85, 7.35; sec = [(-0.6, FLOOR), (-0.6, 0.93), (-0.3, 1.17), (0.3, 1.17), (0.6, 0.93), (0.6, FLOOR)]; m.sheet([[(x, y, z) for y, z in sec] for x in (a, b)], 'teak', smooth=False); [m.slab([(x, y, z) for y, z in sec], (0.02, 0, 0), mat, 0) for x, mat in ((a - 0.01, 'panel'), (b - 0.01, 'teak'))]
    m.sheet([[(x, y * 1.03, z + 0.012) for y, z in sec[1:5]] for x in (a - 0.03, a + 0.03)], 'varnish', 0.02, smooth=False)
    for q in (1, -1):
        for k in range(3):
            x0, x1 = a + 0.1 + 0.8 * k, a + 0.1 + 0.8 * k + 0.72; at = lambda x, t, h: V((x, q * (0.6 - 0.3 * t + 0.625 * h), 0.93 + 0.24 * t + 0.78 * h)); m.slab([at(x0, 0.08, 0), at(x1, 0.08, 0), at(x1, 0.94, 0), at(x0, 0.94, 0)], at(0, 0, 0.022) - at(0, 0, 0), 'teak', 0.006); [m.tube([at(x, 0.1, 0.03), at(x, 0.9, 0.03)], 0.008, 'bronze', 6) for x in (x0 + 0.12, x1 - 0.12)]; m.tube(mitre([at(x0 + 0.3, 0.3, 0.02), at(x0 + 0.3, 0.3, 0.05), at(x0 + 0.43, 0.3, 0.05), at(x0 + 0.43, 0.3, 0.02)], 0.02), 0.007, 'bronze', 6)
            m.box((x0, x1), sorted((q * 0.6, q * 0.614)), (FLOOR + 0.1, 0.86), 'teak', 0.006)
    P = lambda y, z: V((a - 0.012, y, z)); m.sheet([[P(0.17 * math.cos(t) * r, 0.93 + 0.17 * math.sin(t) * r) for t in np.linspace(0, 6.2832, 29)] for r in (1, 0.01)], 'bronze', 0.008); [(m.turned([(0, 0.04), (0.016, 0.04), (0.02, 0.032)], P(y, z), (-1, 0, 0), 'bronze', 14), m.turned([(0, 0.032), (0.022, 0.032)], P(y, z), (-1, 0, 0), 'white', 14)) for y, z in ((-0.08, 1.01), (0.08, 1.01), (-0.09, 0.9), (0.09, 0.9), (0, 0.83))]
    for y in (-0.42, 0.42): m.turned([(0, 0.05), (0.02, 0.05), (0.05, 0.02), (0.08, 0.02)], P(y, 0.8), (-1, 0, 0), 'bronze', 14); m.tube([P(y, 0.8) + V((-0.07, 0, 0)), P(y, 0.8) + V((-0.1, 0.03, 0.2))], 0.011, 'bronze', 8)
    c = V((a - 0.2, 0.3, 1.24)); m.tube([c + V((0.13, 0, -0.06)), c], 0.012, 'bronze', 8); m.tube([c + V((0.05 * math.cos(t), 0.13 * math.cos(t + 1.5), 0.13 * math.sin(t + 1.5))) for t in np.linspace(0, 6.2832, 21)], 0.011, 'bronze', 8)
    # the thwarts the masts are stepped at, a brass capstan, the wheel on the after bulkhead, the binnacle, bitts
    for x, z in ((10.02, 0.96), (9.05, 0.9), (4.1, 0.88)): w = min(inn(x) - 0.0, edge(x) if x > F0 else 9) - 0.01; m.box((x - 0.12, x + 0.12), (-w, w), (z - 0.03, z + 0.03), 'varnish', 0.012); [m.box((x - 0.03, x + 0.03), (y - 0.03, y + 0.03), (FLOOR, z - 0.03), 'cream', 0.004) for y in (-0.7, 0.7)]
    m.turned([(0, 0.2), (0.03, 0.2), (0.05, 0.12), (0.2, 0.09), (0.32, 0.1), (0.4, 0.16), (0.44, 0.17), (0.48, 0.12), (0.49, 0.02)], (8.55, 0.25, FLOOR), (0, 0, 1), 'bronze', 28)
    c = V((A1 + 0.2, 0, 1.13)); R = 0.33; u = lambda t, r: c + V((0, math.cos(t) * r, math.sin(t) * r)); m.tube([u(t, R - 0.06) for t in np.linspace(0, 6.2832, 41)], 0.021, 'bronze', 10); m.turned([(-0.18, 0.03), (-0.05, 0.03), (-0.04, 0.05), (0.04, 0.05), (0.05, 0.02)], c, (1, 0, 0), 'bronze', 18)
    for k in range(8): t = k * math.pi / 4; m.tube([u(t, 0.03), u(t, 0.27), u(t, 0.29), u(t, 0.34), u(t, 0.4)], [0.012, 0.012, 0.011, 0.018, 0.012], 'bronze' if 0 else 'teak', 8)
    m.turned([(0, 0.15), (0.03, 0.15), (0.06, 0.1), (0.3, 0.085), (0.78, 0.085), (0.8, 0.13), (0.84, 0.13)], (3.3, 0, FLOOR), (0, 0, 1), 'teak', 24); m.turned([(0.84, 0.12), (0.88, 0.13), (0.96, 0.13), (0.99, 0.1), (1.0, 0.02)], (3.3, 0, FLOOR), (0, 0, 1), 'bronze', 24)
    post = lambda x, y, z0, h, a_, mat: m.sheet([[V((x + sx * r, y + sy * r, z0 + z)) for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1), (1, 1))] for z, r in ((0, a_), (h * 0.62, a_ * 0.88), (h - 0.03, a_ * 1.45), (h, a_ * 1.45), (h + 0.012, a_ * 1.25), (h + 0.013, 0.001))], mat, smooth=False)
    post(11.08, 0, FLOOR, 1.55, 0.1, 'varnish'); m.tube([(11.08, -0.22, 1.66), (11.08, 0.22, 1.66)], 0.02, 'galv', 10); [post(2.22, q * 0.98, FLOOR, 0.98, 0.075, 'teak') for q in (1, -1)]
    m.tube([(11.08 + 0.115 * math.cos(t), 0.115 * math.sin(t), 1.5 + 0.005 * t) for t in np.linspace(0, 25, 80)], 0.017, 'cable', 7); m.tube(mitre([(11.1, 0.1, 1.55), (13.55, 0, 1.84), (13.93, 0, 1.79), (14.16, 0, 1.3), (14.3, 0, 0.3), (14.34, 0, -0.8)], 0.14, 6), 0.022, 'cable', 8)
    for k in range(4): m.tube([(9.45 + (0.3 - 0.02 * k) * math.cos(t), -0.45 + (0.2 - 0.02 * k) * math.sin(t), FLOOR + 0.03 + 0.036 * k) for t in np.linspace(0, 6.2832, 29)], 0.019, 'cable', 7)

def rig(m):  # masts stepped, sails furled; the lug yard and its sail lashed down on the starboard side deck, sweeps on both
    a, b = V((10.12, 0, FLOOR)), V((9.08, 0, 7.75)); k = lambda s: a.lerp(b, s); m.tube([k(s) for s in np.linspace(0, 1, 10)], [0.098 - 0.03 * s for s in np.linspace(0, 1, 10)], 'spar', 18); m.turned([(0, 0.075), (0.05, 0.08), (0.07, 0.05)], b, b - a, 'bronze', 16); [m.tube([k(s), k(s + 0.006)], 0.11 - 0.03 * s, 'galv', 16) for s in (0.075, 0.93)]
    c, d = V((3.95, 0, FLOOR)), V((3.88, 0, 5.75)); n = lambda s: c.lerp(d, s); m.tube([n(s) for s in np.linspace(0, 1, 8)], [0.07 - 0.022 * s for s in np.linspace(0, 1, 8)], 'spar', 16); m.turned([(0, 0.055), (0.04, 0.06), (0.06, 0.03)], d, (0, 0, 1), 'bronze', 14)
    H = V((13.7, 0, 1.76)); ends = [(k(0.985), H)] + [(k(0.96), both([V((x, BEAM(x) - 0.13, SHEER(x) + 0.05))], q)[0]) for q in (1, -1) for x in (9.6, 9.0)] + [(n(0.98), both([V((3.45, BEAM(3.45) - 0.1, SHEER(3.45) + 0.05))], q)[0]) for q in (1, -1)]
    for e, f in ends: e, f = V(e), V(f); m.tube([e, f.lerp(e, 0.12)], 0.0065, 'galv', 5); [m.tube([f.lerp(e, 0.12) + V((0, o, 0)), f + V((0, o, 0))], 0.006, 'rope', 5) for o in (-0.02, 0.02)]; [m.turned([(-0.05, 0.02), (-0.03, 0.04), (0.03, 0.04), (0.05, 0.02)], f.lerp(e, s), e - f, 'varnish', 10) for s in (0.03, 0.12)]
    for o in (0.1, -0.09): m.tube([k(0.97), k(0.55) + V((-0.12, o, 0)), k(0.1) + V((-0.13, o, 0))], 0.0065, 'rope', 5)
    s0, s1 = k(0.13) + V((0.17, 0, 0)), k(0.5) + V((0.15, 0, 0)); furl = lambda p, q, r, w=80.0: m.tube([p.lerp(q, s) for s in np.linspace(0, 1, 34)], [r * min(1, 0.35 + 5 * s, 0.35 + 5 * (1 - s)) + 0.006 * math.sin(s * w) for s in np.linspace(0, 1, 34)], 'sail', 14); furl(s0, s1, 0.075)  # the staysail, stowed up and down the mast
    ring = lambda p, r, ax: (lambda x: (lambda y: m.tube([p + (y * math.cos(t) + x.cross(y) * math.sin(t)) * r for t in np.linspace(0, 6.2832, 15)], 0.007, 'rope', 5))(x.orthogonal().normalized()))(ax.normalized()); [ring(s0.lerp(s1, s), 0.083, s1 - s0) for s in np.linspace(0.15, 0.88, 8)]
    e0, e1 = n(0.2) + V((-0.12, 0, 0)), n(0.66) + V((-0.1, 0, 0)); furl(e0, e1, 0.062); [ring(e0.lerp(e1, s), 0.069, e1 - e0) for s in np.linspace(0.15, 0.88, 6)]
    y0, y1 = V((9.2, -1.42, 1.17)), V((2.9, -1.2, 1.2)); m.tube([y0, y0.lerp(y1, 0.5), y1], [0.045, 0.06, 0.035], 'spar', 12); g0, g1 = y0.lerp(y1, 0.06) + V((0, 0.02, 0.13)), y0.lerp(y1, 0.93) + V((0, 0.02, 0.1)); furl(g0, g1, 0.1, 110.0); [ring(g0.lerp(g1, s) - V((0, 0.01, 0.045)), 0.15, g1 - g0) for s in np.linspace(0.08, 0.93, 9)]
    m.tube([(3.8, 0.0, 1.42), (-0.55, 0.12, 1.75)], [0.036, 0.028], 'spar', 12); m.tube([(1.6, -0.35, top(1.6, 0.35).z + 0.06), (-0.75, -0.2, 1.64)], 0.034, 'varnish', 10); m.tube([(-0.55, 0.12, 1.75), (-0.2, 0.05, 1.5)], 0.006, 'rope', 5)
    for i, (mat, y) in enumerate((('navy2', 1.5), ('white', 1.44), ('navy2', 1.38))): z = SHEER(6) + 0.03 + 0.03 * (i % 2); p, q = V((9.0, y - 0.16, z + 0.05)), V((3.4, y - 0.14, z + 0.06)); m.tube([p, p.lerp(q, 0.5) + V((0, 0.08, -0.03)), q], [0.024, 0.03, 0.026], mat, 10); m.slab([q + V((0.02, -0.02, 0)), q + V((0.02, 0.02, 0)), q + V((-0.9, 0.075, 0)), q + V((-0.9, -0.075, 0))], (0, 0, 0.016), mat, 0.005)
    for q in (1, -1):  # a low rail along the waist
        S = lambda x, h: both([V((x, BEAM(x) - 0.1, SHEER(x) + 0.02 + h))], q)[0]; X = [4.5, 5.3, 6.1, 6.9, 7.7, 8.3]
        for x in X: m.tube([S(x, 0), S(x, 0.36)], 0.011, 'galv', 8); m.turned([(0, 0.03), (0.012, 0.03), (0.02, 0.015)], S(x, 0), (0, 0, 1), 'galv', 10); m.turned([(-0.015, 0.01), (0, 0.018), (0.015, 0.01)], S(x, 0.36), (0, 0, 1), 'galv', 8)
        for u, w in zip(X, X[1:]): m.tube([S(u, 0.355), S(w, 0.355)], 0.007, 'chain', 5)
        for x in (3.3, 5.0, 6.5, 8.0): m.tube([V(S(x, 0.03)) + V((0.06 * math.cos(t), 0, 0.1 + 0.06 * math.sin(t))) for t in np.linspace(-0.9, 4.04, 12)], 0.012, 'galv', 8)  # crutches for the sweeps
    for x, y in ((0.9, 0.45), (0.95, -0.55)): m.tube([top(x + 0.2 * math.cos(t) * (1 - t / 60), y + 0.15 * math.sin(t) * (1 - t / 60), 0.02) for t in np.linspace(0, 22, 80)], 0.012, 'rope', 6)

def stern(m):  # a tall rudder with a yoke, on a raking post
    m.slab([(0.0, -0.022, 1.62), (-0.24, -0.022, 1.66), (-0.27, -0.022, 1.5), (-0.17, -0.022, 1.1), (-0.13, -0.022, 0.62), (-0.3, -0.022, 0.4), (-0.56, -0.022, 0.05), (-0.72, -0.022, -0.35), (-0.7, -0.022, -0.66), (-0.54, -0.022, -0.86), (-0.3, -0.022, -0.92), (-0.08, -0.022, -0.8), (0.06, -0.022, -0.5)], (0, 0.044, 0), 'navy', 0.012)
    m.tube([(0.02, 0.04, -0.3), (-0.06, 0.04, 1.4)], 0.014, 'bronze', 8); [m.box((-0.12, 0.06), (-0.045, 0.045), (z, z + 0.05), 'bronze', 0.01) for z in (0.25, 0.8, 1.2)]; m.beam((-0.12, -0.4, 1.5), (-0.12, 0.4, 1.5), 0.05, 0.035, 'bronze'); [m.tube([(-0.12, q * 0.38, 1.52), (0.6, q * 0.42, 1.5), (1.9, q * 0.12, 1.36), (2.12, q * 0.05, 1.1)], 0.007, 'rope', 5) for q in (1, -1)]
    m.box((13.6, 13.9), (-0.06, 0.06), (1.5, 1.68), 'black', 0.03); [m.slab([(13.55, q * 0.065, 1.6), (13.94, q * 0.065, 1.62), (13.98, q * 0.065, 1.74), (13.92, q * 0.065, 1.86), (13.82, q * 0.065, 1.8), (13.62, q * 0.065, 1.72)], (0, q * 0.024, 0), 'black', 0.008) for q in (1, -1)]; m.turned([(-0.065, 0.05), (0, 0.035), (0.065, 0.05)], (13.88, 0, 1.73), (0, 1, 0), 'galv', 14)

def elsie():
    m = Model('elsie'); hullwork(m); stern(m); decks(m); well(m); rig(m); s, c, plain = paints()
    s.update({'fender': c((0.17, 0.018, 0.016), 0.24), 'red': c((0.17, 0.018, 0.016), 0.3), 'enddeck': L.gloss((0.66, 0.65, 0.6), 0.25, 0.15, 0.15, rough=0.4), 'cream': L.gloss((0.6, 0.58, 0.5), 0.3, 0.15, 0.2, rough=0.4), 'navy2': c((0.01, 0.02, 0.08), 0.3)}); return m.done(s)

VIEWS = {'side': ((6.8, 38, 2.6), (6.8, 0, 2.6), 78), 'fore': ((19, 8, 6), (8.5, 0, 1.3), 42), 'aft': ((-4.5, 5, 5.4), (3.8, 0, 1.1), 40), 'well': ((1.5, 1.0, 3.4), (5.6, -0.1, 0.8), 24), 'mid': ((8, 5.5, 4.6), (7.6, 0, 1.0), 26), 'bow': ((16.5, 4, 2.6), (12.4, 0, 1.2), 45)}
if __name__ == '__main__':  # elsie.py [look [views]]
    o = outward(elsie()); print(sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles', o.dimensions)
    if 'look' not in sys.argv: bake(o, int(os.environ.get('SIZE', 4096)))
    else:
        for v in sys.argv[2].split(',') if len(sys.argv) > 2 else VIEWS: e, t, l = VIEWS[v]; picture(o, f'/tmp/s/elsie-{v}.png', e, t, l, 1500, 900, int(os.environ.get('SAMPLES', 12)))
