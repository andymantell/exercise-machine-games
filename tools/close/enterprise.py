# Enterprise, built in 1986: at St Martin's from 1993 to 2007 and then at St Agnes, as she was in May 2019. Two photographs were solved together for where each was taken from and where
# some twenty points of the boat are, her two sides taken as alike: her whole port side in May 2019 (geograph.org.uk 6141571) and her starboard quarter in November 2012 (3241664), mostly within
# 2 cm of one another. The photographs give her shape but not her size. Ship trackers have her as 10 m by 4 m in whole metres (MMSI 235050799); 10.9 m by 3.7 m agrees with that, and makes the man at her
# wheel 1.75 m, the draught marks 10 cm high and the buoys 44 cm. So all of her may be 5 % too big or too small. Written at 12.2 m and brought to size at the end (SIZE).
# `old`: the blue canvas of 2012. `martins`: at St Martin's, for which no photograph has been found. Andy remembers her blue and brown and
# asked for her to be painted like the brown Commodore: blue hull, white along the top, a thin red line between, brown wood. Then there is no St Agnes on her stern. Judged: under water, and inside her.
# x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
MARTINS = 'martins' in sys.argv; OLD = MARTINS or 'old' in sys.argv; F = 0.3  # F: her deck
SIZE = 10.9 / 12.2
LEVELS = [([(0, 0.05), (10.4, 0.05), (10.9, 0.0)], [(0, -0.7), (6, -0.82), (10.9, -0.7)]), ([(0, 1.2), (4, 1.5), (7, 1.2), (9, 0.6), (10.6, 0.12), (11.1, 0.0)], [(0, -0.32), (6, -0.42), (11.1, -0.35)]),
    ([(0, 1.42), (2, 1.72), (4, 1.86), (6, 1.78), (7.75, 1.5), (8.7, 1.22), (9.7, 0.84), (10.6, 0.4), (11.28, 0.0)], [(0, 0), (11.28, 0)]),
    ([(0, 1.46), (2, 1.76), (4, 1.9), (6, 1.83), (7.75, 1.57), (8.7, 1.31), (9.7, 0.95), (10.6, 0.52), (11.36, 0.0)], [(0, 0.08), (7, 0.11), (9.5, 0.17), (11.36, 0.32)]),
    ([(0, 1.62), (2, 1.9), (4, 2.02), (6, 1.97), (7.75, 1.8), (8.7, 1.63), (9.7, 1.4), (10.65, 1.05), (11.35, 0.65), (11.8, 0.32), (12.12, 0.0)], [(0, 0.97), (3, 1.02), (5.8, 1.07), (7.75, 1.13), (9.7, 1.25), (12.12, 1.44)]),
    ([(0, 1.66), (2, 1.94), (4, 2.06), (6, 2.01), (7.75, 1.87), (8.7, 1.73), (9.7, 1.54), (10.65, 1.22), (11.4, 0.8), (11.9, 0.42), (12.22, 0.0)], [(0, 1.21), (3, 1.26), (5.8, 1.31), (7.75, 1.38), (9.7, 1.5), (10.65, 1.56), (12.22, 1.74)])]
HULL = [(Curve(*zip(*a)), Curve(*zip(*b)), a[-1][0]) for a, b in LEVELS]
def shell(s, t):  # s: along her, 0 to 1; t: 0 keel, 1 bilge, 2 water, 3 the top of the dark paint, 4 the foot of her rail, 5 its top
    i = min(4, int(t)); p = [V((s * e, float(y(s * e)), float(z(s * e)))) for y, z, e in HULL[i:i + 2]]; p = p[0].lerp(p[1], t - i); p.x += 0.1 * (1 - p.z / 1.21) * max(0, 1 - p.x / 1.0) ** 2; return p
def over(x, h):  # on her side at a true x, h of the way from the paint line to the foot of the rail
    lo, hi = 0.0, 1.0
    for _ in range(30): s = (lo + hi) / 2; lo, hi = (s, hi) if shell(s, 3 + h).x < x else (lo, s)
    return shell(lo, 3 + h)
def high(x, z):  # the same by height
    lo, hi = 0.0, 1.0
    for _ in range(24): h = (lo + hi) / 2; lo, hi = (h, hi) if over(x, h).z < z else (lo, h)
    return over(x, lo)
edge = lambda x: V((x, float(HULL[5][0](min(x, 12.21))), float(HULL[5][1](x))))
flip = lambda p, q: V((p[0], p[1] * q, p[2]))
S = 1 - (1 - np.linspace(0, 1, 90)) ** 1.4

def hull(m):
    ts = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.02, 3.2, 3.4, 3.6, 3.8, 4, 4.5, 5]
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f(shell(s, t)) for t in ts] for s in S], 'hull', flip=q > 0)
        # the rail: brown wood above and below, a black rubber between, a flat cap on top
        def strip(prof, mat): m.sheet([[f(shell(s, t) + V((0.0 if s < 0.97 else 0.02 * (s - 0.97) / 0.03, o, z))) for t, o, z in prof] for s in S], mat, flip=q > 0)
        strip([(4.0, 0, 0), (4.0, 0.035, 0.005), (4.08, 0.045, 0), (4.36, 0.045, 0), (4.38, 0.02, 0)], 'wood'); strip([(4.38, 0.02, 0), (4.4, 0.06, 0), (4.5, 0.085, 0), (4.6, 0.085, 0), (4.7, 0.06, 0), (4.72, 0.02, 0)], 'black')
        strip([(4.72, 0.02, 0), (4.74, 0.045, 0), (4.98, 0.045, 0), (5, 0.035, 0.012), (5, 0.0, 0.02), (5, -0.09, 0.02), (5, -0.11, 0.008), (5, -0.11, -0.04)], 'wood')
        inner = [s for s in S if s < 0.62]; m.sheet([[f((lambda p: V((max(p.x, 0.05), p.y - 0.08, p.z)))(shell(s, 3 + 2 * k))) for k in np.linspace(0.1, 0.98, 6)] for s in inner], 'inside', flip=q < 0)
        for x in np.arange(0.6, 7.3, 0.62): a, b = high(x, 0.5), edge(x); m.beam(f(V((x, a.y - 0.1, F))), f(V((x, b.y - 0.11, b.z - 0.03))), 0.05, 0.05, 'inside', (1, 0, 0))
        # two strakes along her side, two slanting pieces between the upper one and the rail
        for z0, z1 in ((0.535, 0.71), (0.32, 0.5)): m.sheet([[f(high(x, z0 + (z1 - z0) * (x / 8.0) ** 2.6 + dz) + V((0, o, 0))) for dz, o in ((-0.035, 0), (-0.03, 0.035), (0.03, 0.035), (0.035, 0))] for x in np.linspace(0.02, 8.0, 50)], 'wood', flip=q > 0); p = [f(high(8.0, z1 + dz) + V((0, o, 0))) for dz, o in ((-0.035, 0), (-0.03, 0.035), (0.03, 0.035), (0.035, 0))]; m.slab(p, (0.004, 0, 0), 'wood', 0)
        for a, b in ((7.09, 6.97), (6.61, 6.46)): m.beam(f(high(a, 1.06) + V((0, 0.012, 0))), f(high(b, 0.7) + V((0, 0.012, 0))), 0.07, 0.03, 'wood', (0, q, 0))
        m.tube([f(shell(0.0, t) + V((0.02, 0, 0))) for t in np.linspace(2.2, 5, 8)], 0.035, 'wood', 8)
        for x in (1.2, 3.4, 5.6): p = f(high(x, 0.9)); m.turned([(0, 0.03), (0.012, 0.03), (0.012, 0.018), (0, 0.016)], p, (0, q, 0), 'dark', 14)
    # her stern
    n = 26; o = [shell(0, t) for t in np.linspace(0, 5, n)]; m.slab([(p.x - 0.003, p.y, p.z) for p in o[::-1]] + [(p.x - 0.003, -p.y, p.z) for p in o], (0.04, 0, 0), 'hull', 0.004); at = lambda z: 0.1 * (1 - z / 1.21)
    for z, h, d, mat in ((1.15, 0.12, 0.05, 'wood'), (1.03, 0.09, 0.05, 'wood'), (1.09, 0.05, 0.07, 'black'), (0.55, 0.07, 0.035, 'wood')): m.box((at(z) - d, at(z)), (-1.66, 1.66), (z - h / 2, z + h / 2), mat, 0.008)
    m.box((-0.04, 0.12), (-1.68, 1.68), (1.21, 1.235), 'wood', 0.006); m.box((0.07, 0.1), (-1.58, 1.58), (F, 1.2), 'inside', 0.004); up = (-0.1 / 1.21, 0, 1)
    m.title([('ENTERPRISE' if MARTINS else 'ENTERPRISE OF ST AGNES', 0, 1)], (at(0.86) - 0.004, 0.08, 0.86), (0, -1, 0), up, 0.095, 'ink', wide=0.95 if MARTINS else 2.05); m.words('SCILLY', (at(0.7) - 0.004, 0.08, 0.68), (0, -1, 0), up, 0.09, 'ink', wide=1.1); m.words('1.0M', (at(0.12) - 0.004, 0.3, 0.14), (0, -1, 0), up, 0.07, 'ink', wide=1)
    # the deck, and the one round her cabin
    ins = lambda x, z=0.6: high(x, z).y - 0.08; m.sheet([[(x, ins(x) * k, F) for k in np.linspace(-1, 1, 7)] for x in np.linspace(0.1, 7.6, 30)], 'deck', 0.03)
    m.sheet([[(p.x, (p.y - 0.05) * k, p.z - 0.02 + 0.03 * (1 - k * k)) for k in np.linspace(-1, 1, 9)] for p in (edge(x) for x in np.linspace(7.5, 12.1, 30))], 'deck')
    # what she is tied up by: a post on the bow with its rope, a pair of bollards, a ring each side
    m.beam((11.45, 0, 1.62), (11.45, 0, 1.8), 0.12, 0.12, 'wood', (1, 0, 0), 0.015); m.tube([(11.45, -0.14, 1.75), (11.45, 0.14, 1.75)], 0.02, 'steel', 10); m.box((12.0, 12.3), (-0.08, 0.08), (1.7, 1.76), 'steel', 0.02); m.turned([(-0.05, 0.05), (0, 0.035), (0.05, 0.05)], (12.24, 0, 1.8), (0, 1, 0), 'steel', 16)
    for q in (1, -1): p = flip(edge(11.6), q); m.beam(p + V((-0.13, -q * 0.04, 0.05)), p + V((0.13, -q * 0.12, 0.05)), 0.035, 0.03, 'steel'); m.box((p.x - 0.03, p.x + 0.03), sorted((p.y - q * 0.05, p.y - q * 0.1)), (p.z, p.z + 0.05), 'steel')

# the cabin: straight sides leaning in, a facet each side, and a narrow front, all raked. z: 0 at the deck, 1 at the roof
FOOT = [(7.67, 1.68), (8.7, 1.62), (10.17, 1.44), (10.85, 0.46)]; HEAD = [(7.56, 1.48), (8.68, 1.45), (9.98, 1.33), (10.6, 0.42)]
foot = lambda x: edge(x).z - 0.03; TOPZ = 2.39
def frame(m, c, r, bar=None, mat='frame'):  # a window of any four corners, bottom left first as seen from outside: glass, seal, and a pale frame
    c = [V(p) for p in c]; n = (c[1] - c[0]).cross(c[3] - c[0]).normalized(); mid = sum(c, V((0, 0, 0))) / 4
    def ring(g, z):
        out = []
        for i in range(4):
            p, a, b = c[i], (c[i - 1] - c[i]).normalized(), (c[(i + 1) % 4] - c[i]).normalized(); k = p - (a + b) * g; rr = max(0.005, r + g); s, e = k + a * rr, k + b * rr; out += [s * (1 - t) ** 2 + k * 2 * t * (1 - t) + e * t * t + n * z for t in np.linspace(0, 1, 6)]
        return out
    close = lambda q: q + q[:1]; m.slab(ring(0.004, 0.003), n * 0.004, 'glass', 0); m.sheet([close(ring(g, z)) for g, z in ((-0.01, 0.006), (-0.01, 0.012), (0.004, 0.014))], 'black'); m.sheet([close(ring(g, z)) for g, z in ((0.0, 0.008), (0.002, 0.02), (0.012, 0.024), (0.03, 0.022), (0.036, 0.0))], mat)
    if bar: a, b = c[0].lerp(c[1], bar), c[3].lerp(c[2], bar); m.beam(a + n * 0.014, b + n * 0.014, 0.035, 0.02, mat, n)
def cabin(m):
    for q in (1, -1):
        lo = [V((x, q * y, foot(x))) for x, y in FOOT]; hi = [V((x, q * y, TOPZ)) for x, y in HEAD]
        for i in range(3): m.sheet([[lo[i].lerp(lo[i + 1], u).lerp(hi[i].lerp(hi[i + 1], u), h) for h in np.linspace(0, 1, 5)] for u in np.linspace(0, 1, 6)], 'paint', 0.02, smooth=False, flip=q > 0)
        for i in (1, 2, 3): m.tube([lo[i], hi[i]], 0.02 if i > 1 else 0.012, 'paint', 10)
        m.beam(lo[0], hi[0], 0.05, 0.05, 'paint', (1, 0, 0)); m.tube([lo[2].lerp(hi[2], h) + V((-0.03, q * 0.02, 0)) for h in (0, 1)], 0.009, 'trim', 6)
        
        def P(x, z):  # on the wall itself
            for a, b, c, d in ((lo[0], lo[1], hi[1], hi[0]), (lo[1], lo[2], hi[2], hi[1])):
                u = h = 0.5
                for _ in range(20): e, k = a.lerp(b, u), d.lerp(c, u); h = (z - e.z) / (k.z - e.z); p, w = a.lerp(d, h), b.lerp(c, h); u = (x - p.x) / (w.x - p.x)
                if u <= 1: break
            return p.lerp(w, u) + V((0, q * 0.006, 0))
        turn = lambda c: c if q < 0 else [c[1], c[0], c[3], c[2]]
        frame(m, turn([P(7.74, 1.6), P(8.62, 1.61), P(8.55, 2.23), P(7.7, 2.215)]), 0.09); frame(m, turn([P(8.8, 1.62), P(9.97, 1.66), P(9.78, 2.27), P(8.77, 2.24)]), 0.09, 0.5)
        at = P(8.72, 2.325); on = lambda o: at + V((0, q * o, 0)); m.slab([on(0.0) + V((x, 0, z)) for x, z in rounded(0.68, 0.1, 0.02)], (0, q * 0.018, 0), 'white', 0.003); m.words('ENTERPRISE', at + V((0, q * 0.02, -0.022)), (-q, 0, 0), (0, 0, 1), 0.048, 'ink', wide=1.15)  # her name board
        a, b, c, d = lo[2], lo[3], hi[3], hi[2]; fp = lambda u, h: a.lerp(b, u).lerp(d.lerp(c, u), h) + V((0.86 * 0.004, q * 0.004, 0)); frame(m, turn([fp(0.12, 0.17), fp(0.86, 0.14), fp(0.85, 0.87), fp(0.11, 0.87)]), 0.08, mat='bronze')
    lo = [V((FOOT[3][0], y, foot(10.85))) for y in (-0.46, 0.46)]; hi = [V((HEAD[3][0], y, TOPZ)) for y in (-0.42, 0.42)]; m.sheet([[lo[k].lerp(hi[k], h) for h in np.linspace(0, 1, 5)] for k in (0, 1)], 'paint', 0.0, smooth=False, flip=True); g = lambda u, h: lo[0].lerp(lo[1], u).lerp(hi[0].lerp(hi[1], u), h) + V((0.005, 0, 0)); frame(m, [g(0.09, 0.14), g(0.91, 0.14), g(0.91, 0.87), g(0.09, 0.87)], 0.04, mat='dark')
    m.tube([g(0.5, 0.12) + V((0.02, 0, 0)), g(0.36, 0.55) + V((0.03, 0, 0))], 0.007, 'black', 6); m.beam(g(0.33, 0.3) + V((0.03, 0, 0)), g(0.4, 0.8) + V((0.03, 0, 0)), 0.015, 0.012, 'black')
    # the roof, cambered, with a brown edge and a varnished line under it; the canvas goes on aft at the same height
    ring = [(5.7, 1.5)] + [(7.56, 1.53), (8.68, 1.5), (10.0, 1.38), (10.68, 0.46)]; wide = lambda x: float(np.interp(x, *zip(*ring))) if x <= 10.68 else 0.44
    rows = [[(x, wide(x) * k, TOPZ + 0.045 + 0.075 * (1 - k * k) * min(1, (10.9 - x) / 0.9)) for k in np.linspace(-1, 1, 13)] for x in list(np.linspace(7.56, 10.0, 12)) + [10.2, 10.45, 10.68]]; m.sheet(rows, 'roof'); m.sheet([[(p[0], p[1] * 0.97, TOPZ) for p in r] for r in rows], 'inside', flip=True)
    out = [V((x, y, TOPZ)) for x, y in ring[1:]]; path = out + [flip(p, -1) for p in out[::-1]]
    m.sheet([[p + V((0, 0, z)) for z in (0.012, 0.05)] for p in path], 'paint', 0.015, smooth=False, flip=False); m.sheet([[p + V((0, 0, z)) for z in (-0.016, 0.012)] for p in path], 'varnish', 0.012, smooth=False, flip=False)
    # the bulkhead at its after end: a door and a window each side
    m.slab([(7.62, -1.62, F), (7.62, 1.62, F), (7.58, 1.47, TOPZ), (7.58, -1.47, TOPZ)], (0.03, 0, 0), 'paint', 0); m.box((7.57, 7.61), (-0.38, 0.38), (F + 0.04, 2.2), 'inside', 0.01); frame(m, [(7.565, 0.27, 1.45), (7.565, -0.27, 1.45), (7.56, -0.27, 2.1), (7.56, 0.27, 2.1)], 0.05)
    for y in (1.0, -1.0): frame(m, [(7.59, y + 0.45, 1.5), (7.59, y - 0.45, 1.5), (7.56, y - 0.42, 2.2), (7.56, y + 0.42, 2.2)], 0.06)
    m.box((7.3, 7.6), (-1.15, -0.5), (F, 1.35), 'paint', 0.015); m.sheet([[V((7.24 - 0.012 * math.cos(b) * 1, -0.82, 1.22)) + V((0.018 * math.sin(b) - 0.03, (0.23 + 0.018 * math.cos(b)) * math.cos(a), (0.23 + 0.018 * math.cos(b)) * math.sin(a))) for b in np.linspace(0, 2 * math.pi, 9)] for a in np.linspace(0, 2 * math.pi, 33)], 'varnish'); [m.tube([(7.22, -0.82, 1.22), (7.22, -0.82 + 0.3 * math.cos(a), 1.22 + 0.3 * math.sin(a))], [0.016, 0.011], 'varnish', 8) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; m.tube([(7.3, -0.82, 1.22), (7.2, -0.82, 1.22)], 0.03, 'steel', 12)
    m.box((7.35, 7.56), (-1.1, -0.55), (1.35, 1.45), 'dark', 0.02)

def shelter(m):  # canvas on hoops over the after end of the cabin, a clear window each side
    H = TOPZ + 0.02; y0, y1 = 1.66, 1.485
    for q in (1, -1):
        g = lambda u, h, o=0.0: V((7.62 - 0.06 * h - u * (2.09 - 0.17 * h), q * (y0 + (y1 - y0) * h + 0.008 * math.sin(u * 19) * math.sin(math.pi * h) + o), (edge(6.6).z + 0.02) * (1 - h) + H * h))
        hole = lambda u, h: 0.39 < u < 0.76 and 0.12 < h < 0.67
        us, hs = np.linspace(0, 1, 28), np.linspace(0, 0.86, 20); m.sheet([[g(u, h) for h in hs] for u in us], 'canvas', flip=q < 0, face=lambda i, j: None if hole((us[i] + us[i + 1]) / 2, (hs[j] + hs[j + 1]) / 2) else 'canvas'); m.sheet([[g(u, h, -0.01) for h in hs] for u in us], 'lining', flip=q > 0, face=lambda i, j: None if hole((us[i] + us[i + 1]) / 2, (hs[j] + hs[j + 1]) / 2) else 'lining')
        m.sheet([[g(u, h, 0.004) for h in (0.84, 0.92, 1.0)] for u in us], 'edge', flip=q < 0); m.sheet([[g(u, h, -0.012) for h in (0.84, 1.0)] for u in us], 'lining', flip=q > 0)
        w = [(0.37, 0.1), (0.78, 0.1), (0.76, 0.69), (0.37, 0.69)]; m.slab([g(u, h, 0.002) for u, h in w], (0, -q * 0.004, 0), 'clear', 0)
        for (a, b), (c, d) in zip(w, w[1:] + w[:1]): m.tube([g(a + (c - a) * t, b + (d - b) * t, 0.006) for t in np.linspace(0, 1, 8)], 0.012, 'canvas', 6)
        m.tube([g(1, h, -0.02) for h in np.linspace(0, 1, 8)], 0.018, 'steel', 10); m.tube([g(0.5, h, -0.025) for h in np.linspace(0, 1, 8)], 0.014, 'steel', 8)
        for u in np.linspace(0.04, 0.96, 9): m.turned([(0, 0.012), (0.006, 0.012), (0.009, 0.004)], g(u, 0.03, 0.006), (0, q, 0), 'steel', 10)
    top = [[V((7.56 - u * 1.92, k * y1, H + 0.02 + 0.075 * (1 - k * k) - 0.01 * abs(math.sin(u * 9.4)))) for k in np.linspace(-1, 1, 13)] for u in np.linspace(0, 1, 14)]; m.sheet(top, 'canvas', flip=True); m.sheet([[p - V((0, 0, 0.012)) for p in r] for r in top], 'lining')
    m.sheet([[p + V((-0.004, 0, z)) for z in (0.006, -0.09)] for p in top[-1]], 'edge', 0.004, flip=True); m.tube([p - V((-0.01, 0, 0.03)) for p in top[-1]], 0.018, 'steel', 10); m.tube([p - V((0, 0, 0.03)) for p in top[7]], 0.014, 'steel', 8)

def aloft(m):
    R = lambda x, y=0.0: TOPZ + 0.045 + 0.075 * (1 - min(1, abs(y) / 1.45) ** 2)
    m.beam((9.82, 0, R(9.8)), (9.24, 0, 3.72), 0.1, 0.09, 'wood', (0, 1, 0)); m.beam((9.3, -0.3, 3.5), (9.3, 0.3, 3.5), 0.05, 0.05, 'wood')
    m.turned([(0, 0.05), (0.02, 0.055), (0.03, 0.045), (0.13, 0.045), (0.14, 0.055), (0.17, 0.02)], (9.22, 0, 3.72), (0, 0, 1), 'dark', 16); m.turned([(0, 0.04), (0.1, 0.04), (0.12, 0.015)], (9.3, 0.27, 3.525), (0, 0, 1), 'tub', 12); m.turned([(0, 0.04), (0.1, 0.04), (0.12, 0.015)], (9.3, -0.27, 3.525), (0, 0, 1), 'tub', 12)
    m.box((8.88, 9.06), (-0.09, 0.09), (R(9) - 0.02, 2.84), 'wood', 0.01); m.tube([(8.96, 0, 2.84), (8.87, 0, 3.32)], 0.032, 'steel', 12)
    m.turned([(0, 0.2), (0.012, 0.28), (0.05, 0.305), (0.16, 0.308), (0.22, 0.29), (0.25, 0.24), (0.265, 0.1), (0.268, 0.0)], (8.86, 0, 3.32), (0, 0, 1), 'tub', 40)
    m.turned([(0, 0.09), (0.03, 0.1), (0.2, 0.1), (0.29, 0.085), (0.3, 0.0)], (8.72, 0.12, R(8.7)), (0, 0, 1), 'tub', 24)  # white domes and lamps
    for x, y, h, r in ((7.95, 0.3, 0.16, 0.05), (7.62, 0.45, 0.14, 0.04)): m.tube([(x, y, R(x, y) - 0.01), (x, y, R(x, y) + h)], 0.012, 'steel', 8); m.turned([(0, r), (0.04, r * 1.1), (0.08, r * 0.8), (0.1, 0)], (x, y, R(x, y) + h), (0, 0, 1), 'tub', 16)
    m.tube([(10.42, 0.4, R(10.4, 0.4) - 0.01), (10.42, 0.4, 2.6)], 0.015, 'steel', 8); m.turned([(-0.1, 0.06), (-0.06, 0.09), (0.05, 0.1), (0.07, 0.1), (0.07, 0.085), (0.05, 0.02)], (10.42, 0.4, 2.67), (1, 0, 0.1), 'tub', 20)
    m.tube([(7.62, -0.25, R(7.6)), (7.58, -0.26, 3.92)], [0.014, 0.005], 'tub', 8); m.tube([(7.5, 0.05, R(7.6)), (7.47, 0.05, 3.3)], [0.01, 0.004], 'tub', 8)
    # two buoyant floats: oval rings with a grab line looped round
    for x, y, z in ((9.3, -0.45, 0.1), (8.55, 0.55, 0.09), (8.55, -0.55, 0.09)):
        c = V((x, y, R(x, y) + z)); el = lambda a, r: V((math.copysign(abs(math.cos(a)) ** 0.7, math.cos(a)) * (0.42 + r), math.copysign(abs(math.sin(a)) ** 0.7, math.sin(a)) * (0.26 + r), 0)); m.sheet([[c + el(a, 0.075 * math.cos(b)) + V((0, 0, 0.065 * math.sin(b))) for b in np.linspace(0, 2 * math.pi, 13)] for a in np.linspace(0, 2 * math.pi, 45)], 'orange', flip=True); m.tube([c + el(a, 0.09 + 0.025 * abs(math.sin(4 * a))) for a in np.linspace(0, 2 * math.pi, 65)], 0.006, 'rope', 6); m.sheet([[c + V((u * 0.36, v * 0.2, -0.03)) for v in (-1, 1)] for u in (-1, 1)], 'black', 0.004)
    m.tube([(9.24, 0, 3.6), (7.62, 0.0, R(7.6))], 0.004, 'black', 5)

def aboard(m):
    # benches down each side and across, a box amidships over the engine, the raft on its cradle at the port quarter
    for q in (1, -1):
        ins = lambda x: high(x, 0.75).y - 0.1; m.sheet([[flip((x, ins(x) - w, F + 0.42), q) for w in (0, 0.4)] for x in np.linspace(0.55, 5.3, 16)], 'varnish', 0.03, smooth=False, flip=q > 0); m.sheet([[flip((x, ins(x) - 0.38, z), q) for z in (F, F + 0.4)] for x in np.linspace(0.55, 5.3, 16)], 'inside', flip=q > 0)
    m.box((2.6, 4.7), (-0.5, 0.5), (F, F + 0.5), 'inside', 0.02); m.box((2.55, 4.75), (-0.55, 0.55), (F + 0.5, F + 0.54), 'varnish', 0.01); [m.box((2.56 + k * 0.275, 2.575 + k * 0.275), (-0.55, 0.55), (F + 0.538, F + 0.543), 'dark', 0) for k in range(1, 8)]
    r, y0 = 0.365, 1.0; c = V((0.26, y0, 1.68)); m.turned([(-0.7, 0.12), (-0.69, 0.26), (-0.62, 0.335), (-0.5, r), (-0.24, r), (-0.225, r + 0.012), (-0.2, r), (-0.02, r), (0, r + 0.02), (0.02, r), (0.2, r), (0.225, r + 0.012), (0.24, r), (0.5, r), (0.62, 0.335), (0.69, 0.26), (0.7, 0.12), (0.7, 0)], c, (0, 1, 0), 'tub', 40)
    for d in (-0.42, -0.36, 0.36, 0.42): m.tube([c + V((r * 1.02 * math.cos(a), d, r * 1.02 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 33)], 0.008, 'dark', 6)
    m.sheet([[c + V((s * (r + 0.008) * math.cos(a), t, (r + 0.008) * math.sin(a))) for t in (-0.6, 0.6)] for s in (1,) for a in (-0.03, 0.03)], 'dark')
    for y in (y0 - 0.42, y0 + 0.42): m.tube([(-0.02, y, 1.23), (-0.1, y, 1.42)], 0.018, 'steel', 8); m.tube([(0.55, y, 1.0), (0.6, y, 1.44)], 0.018, 'steel', 8); m.tube([c + V(((r + 0.02) * math.cos(a), y - y0, (r + 0.02) * math.sin(a))) for a in np.linspace(math.radians(215), math.radians(325), 9)], 0.018, 'steel', 8)
    [m.tube([(-0.07, y, 1.24), (-0.075, y - 0.02, 1.0), (0.03, y - 0.4, 0.62)], 0.014, 'dark', 8) for y in (1.62, 1.28)]
    for q, x in ((1, 4.15), (1, 2.75), (-1, 1.3), (-1, 4.15)):  # posts on the rail, one with a coil of rope
        p = flip(edge(x), q) - V((0, q * 0.06, 0)); m.box((p.x - 0.05, p.x + 0.05), (p.y - 0.05, p.y + 0.05), (p.z, p.z + 0.13), 'wood', 0.012); m.tube([p + V((-0.1, 0, 0.08)), p + V((0.1, 0, 0.08))], 0.014, 'steel', 8)
        if x == 2.75: [m.tube([p + V((0.15 * math.cos(a) * k, 0.02 * i - q * 0.05, 0.05 + 0.17 * math.sin(a) * k)) for a in np.linspace(0, 2 * math.pi, 25)], 0.012, 'rope', 6) for i, k in enumerate((1, 0.92, 1.05, 0.97, 0.85))]
    # fenders on lines from her rail
    def line(x0, p, q): e = flip(edge(x0), q); m.tube([e + V((0, -q * 0.09, 0.03)), e + V((0, q * 0.05, 0.03)), e + V((0, q * 0.1, -0.12)), p], 0.007, 'rope', 6)
    def sausage(x, z, q, mat, l=0.42, r=0.115, tilt=0.03):
        c = flip(high(x, z), q) + V((0, q * (r + 0.02), 0)); d = (flip(high(x + 0.3, z), q) - flip(high(x - 0.3, z), q)).normalized() + V((0, 0, tilt)); m.turned([(-l, 0.02), (-l + 0.01, 0.05), (-l + 0.06, 0.055), (-l + 0.1, r * 0.8), (-l + 0.18, r), (l - 0.18, r), (l - 0.1, r * 0.8), (l - 0.06, 0.055), (l - 0.01, 0.05), (l, 0.02)], c, d, mat, 22); d.normalize(); line(x - l - 0.25, c - d * l, q); line(x + l + 0.25, c + d * l, q)
    def ball(x, z, q, mat, r=0.25, top='same'):
        c = flip(high(x, z), q) + V((0, q * (r + 0.05), 0)); m.turned([(-r * math.cos(a), max(0.001, r * math.sin(a))) for a in np.linspace(0, math.pi * 0.88, 18)], c, (0, 0, 1), mat, 28); m.turned([(r * 0.86, r * 0.5), (r * 1.02, r * 0.3), (r * 1.25, r * 0.22), (r * 1.3, r * 0.1)], c, (0, 0, 1), top if top != 'same' else mat, 16); line(x, c + V((0, 0, r * 1.25)), q)
    for x, z, mat in ((11.0 - 0.55, 1.03, 'white'), (2.6, 0.72, 'grey'), (1.0, 0.72, 'grey')): sausage(x, z, 1, mat)
    sausage(7.45, 0.92, 1, 'navy', 0.4, 0.17); ball(9.62, 0.93, 1, 'pink'); ball(5.45, 0.78, 1, 'orange', 0.22, 'navy')
    for x, z in ((1.0, 0.9), (2.3, 0.78), (4.6, 0.85), (8.3, 1.0), (9.9, 1.15)): sausage(x, z, -1, 'grey')
    ball(0.75, 0.72, -1, 'orange')

def enterprise():
    m = Vessel('enterprise-martins' if MARTINS else 'enterprise-blue' if OLD else 'enterprise'); hull(m); cabin(m); shelter(m); aloft(m); aboard(m)
    for me in m.parts: me.transform(Matrix.Scale(SIZE, 4))
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss
    def body(p):
        a, b = g((0.74, 0.74, 0.69), 0.55, 0.25, 0.12, (0.28, 0.2, 0.1), 0.35)(p), g((0.035, 0.035, 0.03), 0.4, 0.4, 0.2, (0.1, 0.09, 0.05), 0.8)(p)
        z = p.m('ADD', 0.1 * SIZE, p.m('ADD', p.m('MULTIPLY', p.ramp(p.sep[0], 7.5 * SIZE, 10.0 * SIZE), 0.09 * SIZE), p.m('MULTIPLY', p.ramp(p.sep[0], 9.6 * SIZE, 11.6 * SIZE), 0.14 * SIZE))); u = p.ramp(p.m('SUBTRACT', p.sep[2], z), -0.012, 0.012); weed = p.m('MULTIPLY', p.ramp(p.noise(5, 8, 0.7), 0.4, 0.65), 0.7)
        if MARTINS:
            c, d = g((0.025, 0.17, 0.42), 0.5, 0.25, 0.1, (0.2, 0.2, 0.18), 0.35)(p), g((0.55, 0.025, 0.02), 0.3, 0.2, 0.05, rough=0.35)(p); add = lambda *k: k[0] if len(k) == 1 else p.m('ADD', k[0], add(*k[1:]))
            h = p.m('SUBTRACT', p.sep[2], add(0.72 * SIZE, p.m('MULTIPLY', p.ramp(p.sep[0], 3 * SIZE, 8 * SIZE), 0.1 * SIZE), p.m('MULTIPLY', p.ramp(p.sep[0], 8 * SIZE, 12.2 * SIZE), 0.3 * SIZE))); lo, hi = p.ramp(h, -0.002, 0.002), p.ramp(h, 0.038, 0.042); a = (p.mix(hi, p.mix(lo, c[0], d[0]), a[0]),) + tuple(a[1:])
        return p.mix(u, p.mix(weed, b[0], (0.03, 0.045, 0.012)), a[0]), p.lerp(u, b[1], a[1]), 0.0, p.lerp(u, b[3], a[3])
    wood = lambda p: p.worn((0.12, 0.042, 0.02) if MARTINS else (0.055, 0.017, 0.013), 0.5, p.m('MULTIPLY', p.noise(14, 6, 0.6, (0.08, 1, 1)), 0.0015), (0.2, 0.12, 0.075), much=0.6); cloth = (0.012, 0.022, 0.09) if OLD else (0.7, 0.71, 0.7)
    m.cut('hull', lambda p: p.z / SIZE - 0.1 - soft(p.x / SIZE, 7.5, 10) * 0.09 - soft(p.x / SIZE, 9.6, 11.6) * 0.14)
    if MARTINS: band = lambda q: 0.72 + 0.1 * min(1, max(0, (q.x / SIZE - 3) / 5)) + 0.3 * min(1, max(0, (q.x / SIZE - 8) / 4.2)); m.cut('hull', lambda q: q.z - band(q) * SIZE, lambda q: q.z - band(q) * SIZE - 0.04)
    return m.done({'hull': body, 'wood': wood, 'paint': g((0.1, 0.038, 0.022) if MARTINS else (0.05, 0.013, 0.014), 0.3, 0.3, 0.1, (0.2, 0.11, 0.07), 0.3), 'trim': flat((0.3, 0.2, 0.17), 0.5), 'varnish': g((0.33, 0.12, 0.03), 0.3, 0.3, 0.2, (0.22, 0.15, 0.09), 0.35), 'roof': g((0.34, 0.33, 0.31), 0.4, 0.3, 0.1, rough=0.6), 'inside': g((0.075, 0.03, 0.02), 0.3, 0.3, 0.15, (0.2, 0.12, 0.08), 0.5),
        'deck': lambda p: p.worn((0.2, 0.2, 0.19), 0.8, p.m('MULTIPLY', p.noise(180, 2), 0.001), (0.12, 0.1, 0.08), much=0.4), 'canvas': L.cloth(cloth), 'lining': L.cloth(tuple(k * 0.75 for k in cloth)), 'edge': L.cloth((0.68, 0.1, 0.012) if not OLD else cloth), 'clear': lambda p: (p.mix(p.ramp(p.noise(2, 4), 0.35, 0.7), (0.05, 0.07, 0.1), (0.13, 0.15, 0.17)), 0.1, 0.0, p.m('MULTIPLY', p.noise(5, 3), 0.004)),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.012, 0.016, 0.02), (0.045, 0.055, 0.06)), 0.05, 0.0, 0.0), 'frame': flat((0.66, 0.67, 0.68), 0.35, 0.3), 'bronze': flat((0.2, 0.16, 0.13), 0.35, 0.6), 'dark': flat((0.02, 0.02, 0.022), 0.55), 'black': L.rubber, 'steel': L.steel, 'tub': g((0.76, 0.77, 0.76), 0.15, 0.12, 0.02), 'white': g((0.7, 0.71, 0.7), 0.3, 0.3, 0.02), 'grey': g((0.42, 0.42, 0.4), 0.4, 0.4, 0.03),
        'orange': g((0.7, 0.055, 0.012), 0.15, 0.4, 0.05, rough=0.45), 'pink': g((0.75, 0.09, 0.09), 0.15, 0.3, 0.02, rough=0.4), 'navy': g((0.012, 0.018, 0.09), 0.2, 0.3, 0.02), 'rope': L.rope, 'ink': flat((0.02, 0.02, 0.022), 0.5)})

if __name__ == '__main__':
    o = enterprise(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv:
        # where each photograph was taken from, which way, how long a lens (share of the picture's width), and its size
        A = dict(cam=(33.991, 39.197, 2.739, -2.139, -0.0351, -0.0157, 2.2765), size=(640, 427)); B = dict(cam=(-8.375, -12.381, 1.802, 0.8213, -0.0009, -0.0034, 1.1528), size=(640, 478))
        for name, q in (('A', A), ('B', B)):
            if len(sys.argv) > 2 and not (name in sys.argv): continue
            px, py, pz, yaw, pit, roll, f = q['cam']; w, h = q['size']; F_ = V((math.cos(yaw) * math.cos(pit), math.sin(yaw) * math.cos(pit), math.sin(pit))); r = V((math.sin(yaw), -math.cos(yaw), 0)); u = r.cross(F_); r, u = r * math.cos(roll) + u * math.sin(roll), u * math.cos(roll) - r * math.sin(roll)
            picture(o, f'/tmp/s/enterprise_{name}.png', (2, -2, 1), (0, 0, 0), w=64, h=32, samples=1); s = bpy.context.scene; c = s.camera; c.data.sensor_width = 36; c.data.lens = f * 36; c.data.clip_end = 2000; mat = Matrix((r, u, -F_)).transposed().to_4x4(); mat.translation = V((px, py, pz)) * SIZE; c.matrix_world = mat; s.render.resolution_x, s.render.resolution_y = w * 3, h * 3; s.render.use_border = s.render.use_crop_to_border = False; s.cycles.samples = 6; bpy.ops.render.render(write_still=True)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (6, 22, 3), (6.1, 0, 1.4), 50), ('bow', (20, 9, 4), (7, 0, 1.3), 45), ('aft', (-7, 7, 4.5), (5, 0, 1.2), 40), ('deck', (-2, -3, 5), (4.5, 0, 0.8), 32), ('star', (-3, -13, 3), (6, 0, 1.4), 45)):
            if n in sys.argv: picture(o, f'/tmp/s/enterprise_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 560, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-6.1 * SIZE, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
