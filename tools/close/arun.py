# 52-18 Robert Edgar (ON 1073), the 52 ft Arun class lifeboat that lay at St Mary's from 1981 to 1997, and with NAME=arun25 her sister 52-25 of the relief fleet, seen there in a photograph.
# x runs from the stern to the bow, y to port, and the water is 0; metres. Lengths and heights were read off that photograph, solved for where it was taken from, and off a side
# elevation of the class; breadths and fittings from photographs of sister boats. docs/lifeboat.md lists them and what is judged. Helpers come from lifeboat.py.
import lifeboat as B
from lifeboat import *

L_ = 15.85
SHEER = curve([(0, 0.69), (3.8, 0.69), (5.22, 0.75), (6.18, 0.84), (7.16, 0.99), (8.15, 1.17), (9.13, 1.34), (10.36, 1.45), (11.4, 1.48), (13, 1.48), (15.9, 1.45)])
BEAM = curve([(0, 2.33), (1.5, 2.44), (4, 2.53), (7, 2.54), (9, 2.5), (10.5, 2.38), (12, 2.13), (13.2, 1.77), (14.2, 1.38), (14.9, 1.0), (15.4, 0.67), (15.7, 0.37), (15.82, 0.14), (15.85, 0.0)])  # at the sheer
WET = curve([(0, 2.12), (3, 2.24), (6, 2.22), (8, 2.03), (10, 1.6), (12, 0.98), (13.5, 0.47), (15, 0.08), (15.85, 0.0)])  # at the water, along the same rays
KEEL = curve([(0, -0.62), (1.4, -0.95), (1.9, -1.45), (13.0, -1.42), (13.8, -1.25), (15.85, -1.2)])
STEM = curve([(-1.42, 13.62), (-1.2, 14.0), (0.0, 14.84), (0.65, 15.3), (1.45, 15.85), (1.6, 15.93)])
STERN = lambda z: 0.52 - 0.34 * (z / 0.69) if z < 0.69 else 0.18 - 0.25 * (z - 0.69)
HEAD = 1.32; DECK = 1.4; TOE = 0.13; Q0, Q1 = 1.95, 2.86  # the raised quarter ends on a curve: x at its head and at its foot
deck = lambda x, y=0.0: SHEER(x) + 0.03 + 0.05 * (1 - min(1, abs(y) / max(0.3, BEAM(x))) ** 2)

def level(x, z):  # half the breadth on the ray x (as at the sheer) at height z
    b, w, s = BEAM(x), WET(x), SHEER(x)
    if z >= 0: k = min(1.25, z / s); return w + (b - w) * k ** (1.0 + 1.1 * max(0, (x - 7) / 8.85))
    k = min(1, z / KEEL(x)); n = 2.6 - 1.4 * max(0, (x - 5) / 10.85); return w * max(0, 1 - k ** n) ** (1 / n)
def side(t, v):  # t from stern to bow; v from the sheer (0) to the water (1) to the keel (2)
    x = t * L_; z = SHEER(x) * (1 - v) if v <= 1 else KEEL(x) * (v - 1); a, b = STERN(z), STEM(z); return V((a + (b - a) * t, level(x, z), z))
def hull_at(x, z, off=0.0):
    t = x / L_
    for _ in range(12): t = min(0.9995, max(0, (x - STERN(z)) / (STEM(z) - STERN(z)))); 
    at = lambda s, h: V((STERN(h) + (STEM(h) - STERN(h)) * s, level(s * L_, h), h)); p = at(t, z); n = (at(min(1, t + 0.002), z) - at(t - 0.002, z)).cross(at(t, z + 0.01) - at(t, z - 0.01)); n = n if n.y > 0 else -n; return p + n.normalized() * off
B.hull_at = hull_at
T0 = 0.36 / L_
def round_stern(z, b, a):  # a line round the stern at height z, half breadth b: from the port side by the corner to the middle; a from 0 to 1
    x, b = STERN(z), max(b, 0.02); R = (STEM(z) - x) * T0; bow = lambda y: x - 0.2 * (1 - (y / b) ** 2)
    if a < 0.4: g = a / 0.4 * math.pi / 2; return V((x + R - R * math.sin(g), b - R * 0.8 * (1 - math.cos(g)), z))
    y = (b - R * 0.8) * (1 - (a - 0.4) / 0.6); return V((bow(y) + 0.2 * (1 - ((b - R * 0.8) / b) ** 2) * (y / (b - R * 0.8)) ** 4, y, z))
AS = [k / 20 for k in range(9)] + [0.4 + 0.6 * k / 10 for k in range(1, 11)]
sterns = lambda z, b, o=0.0: [(lambda p: V((p.x - o * min(1, a / 0.4), p.y + o * (1 - min(1, a / 0.4)), z)))(round_stern(z, b, a)) for a in AS]
whole = lambda half: half + [V((p.x, -p.y, p.z)) for p in half[-2::-1]]

def hullwork(m):
    R = 0.36; ts = [T0 + (1 - T0) * (1 - (1 - k / 90) ** 1.5) for k in range(91)]; vs = [0, 0.065, 0.125] + [0.125 + 0.875 * k / 12 for k in range(1, 13)] + [1 + k / 9 for k in range(1, 10)]
    paint = lambda i, j: 'black' if j == 0 else 'red' if j == 1 else 'navy'
    for q in (1, -1): m.sheet([[both([side(t, v)], q)[0] for v in vs] for t in ts], 'navy', face=paint)
    rows = [whole(sterns(side(T0, v).z, side(T0, v).y)) for v in vs]; m.sheet(rows, 'navy', face=lambda i, j: paint(j, i))
    # the raised quarters and the head of the transom: one band round the stern, a rubbing strake at its foot and at its head, a red line below the head that runs down the curve
    sl = curve([(0, Q1), (0.05, Q1 - 0.16), (0.2, 2.52), (0.5, 2.24), (0.8, 2.08), (1, Q0)]); H0 = SHEER(0); hz = lambda k: H0 + (HEAD - H0) * k; br = lambda x, k: BEAM(x) + 0.03 * k
    ks = [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.8, 0.9, 1]; end = lambda k: sl(k); us = [k / 30 for k in range(27)] + [0.9, 0.93, 0.965, 1.0]
    P = lambda u, k: V((STERN(hz(k)) + R + (end(k) - STERN(hz(k)) - R) * u, br(end(k) * u, k), hz(k)))
    for q in (1, -1): m.sheet([[both([P(u, k)], q)[0] for k in ks] for u in us], 'navy', face=lambda i, j: 'red' if j == 6 or us[i] >= 0.9 else 'navy')
    m.sheet([whole(sterns(hz(k), P(0, k).y)) for k in ks], 'navy', face=lambda i, j: 'red' if i == 6 else 'navy')
    ring = lambda z, b, o: whole(sterns(z, b, o))
    m.tube(ring(H0, side(T0, 0).y, 0.02), 0.055, 'black', 10); m.tube(ring(HEAD, P(0, 1).y, 0.015), 0.06, 'black', 10)
    for q in (1, -1):
        m.tube(both([side(t, 0) + V((0, 0.015, 0)) for t in ts[:-1]] + [side(0.9999, 0) + V((0.02, 0, 0))], q), 0.05, 'black', 10); m.tube(both([P(u, 1) + V((0, 0.012, 0)) for u in us] + [P(1, k) + V((0, 0.012, 0)) for k in (0.9, 0.8, 0.7, 0.55, 0.4, 0.25, 0.12, 0.05, 0)], q), 0.055, 'black', 10)
        # the spray rail: from the water amidships up to the bow
        ra = [hull_at(x, -0.05 + 0.7 * max(0, (x - 7.5) / 7.7) ** 1.6, 0.0) for x in np.linspace(7.5, 15.1, 34)]; m.sheet([both([p + V((0, 0, 0.05)), p + V((0, 0.09 * min(1, (len(ra) - 1 - i) / 6 + 0.1), 0.0)), p + V((0, 0, -0.035))], q) for i, p in enumerate(ra)], 'navy', 0.004)
        for t, z in (('4', 0.06), ('5', 0.32), ('6', 0.58)): letters(m, t, 'BarlowSemiCondensedwght600', 0.1, onhull(STEM(z) - 0.3, z - 0.05, q, 0.008), 'white')
        for x in (3.9, 4.7, 6.1): p = hull_at(x, 0.27, 0.0); m.turned([(0, 0.05), (0.02, 0.05), (0.02, 0.033), (0, 0.033)], both([p], q)[0], (0, q, 0), 'alloy', 14)
        c = V((STERN(0.2) - 0.16, q * 1.25, 0.24)); n = V((-1, q * 0.13, -0.3)).normalized(); m.turned([(0, 0.17), (0.05, 0.17), (0.06, 0.13)], c, n, 'dark', 24); m.turned([(0.055, 0.15), (0.075, 0.15), (0.08, 0.13)], c, n, 'galv', 24); m.beam(c + V((-0.07, 0, 0.2)), c + V((-0.09, 0, 0.02)), 0.04, 0.02, 'galv')
        m.slab([(1.1, q * 1.15, -0.35), (0.75, q * 1.15, -0.35), (0.62, q * 1.15, -1.1), (1.15, q * 1.15, -1.1)], (0, q * 0.05, 0), 'bottom', 0.01)

def toe(m, a, b, q, f, h=TOE): xs = np.linspace(a, b, max(4, int((b - a) * 4))); m.sheet([both([f(x, -0.0) + V((0, 0, 0.03)), f(x, 0.0) + V((0, -0.015, h)), f(x, 0) + V((0, -0.06, h)), f(x, 0) + V((0, -0.17, 0.045))], q) for x in xs], 'pale', 0.012, smooth=False)
def decks(m):
    m.sheet([[(x * 0.9999 + 0, y * max(0.02, BEAM(x) - 0.04), deck(x, y * BEAM(x))) for y in np.linspace(-1, 1, 25)] for x in np.linspace(2.0, 15.7, 80)], 'deck')
    rim = whole(sterns(DECK - 0.03, BEAM(0.5) + 0.0)); m.sheet([[p.lerp(V((1.2, 0, DECK)), k) for k in (0.02, 0.2, 0.6, 1)] for p in rim], 'deck'); m.sheet([[(x, y * (BEAM(x) - 0.03), DECK - 0.03 * abs(y)) for y in np.linspace(-1, 1, 13)] for x in (0.5, 1.0, 1.6, Q0 + 0.05)], 'deck')
    m.box((Q0, 2.64), (-1.8, 1.8), (0.9, DECK - 0.004), 'deck', 0.01)
    on = lambda x, _: V((x, BEAM(x) + 0.0, SHEER(x)))
    for q in (1, -1):
        for a, b in ((2.95, 6.6), (6.66, 10.1), (10.16, 12.6), (12.66, 14.7)): toe(m, a, b, q, on)
        toe(m, 0.4, Q0 - 0.05, q, lambda x, _: V((x, BEAM(x) + 0.02, HEAD)), 0.15)
        for k in range(3): x = Q0 + 0.03 + 0.24 * k; h = DECK - (DECK - deck(3, 2.2)) * (k + 0.6) / 3.4; m.box((x, x + 0.27), sorted((q * 1.8, q * (BEAM(x) - 0.12))), (h - 0.3, h), 'deck', 0.015)
        for x, y0 in ((14.05, 0.42), (10.9, 0.3), (1.2, 0.36)):  # bollards in pairs
            b = BEAM(x) - y0; h = deck(x, b) if x > 3 else DECK - 0.03; a = math.atan2(BEAM(x + 0.3) - BEAM(x - 0.3), 0.6); m.box((x - 0.24, x + 0.24), sorted((q * (b - 0.07), q * (b + 0.07))), (h - 0.02, h + 0.03), 'pale', 0.01, Matrix.Rotation(q * a, 4, 'Z'))
            for e in (-0.14, 0.14): m.turned([(0, 0.05), (0.13, 0.045), (0.14, 0.075), (0.17, 0.075), (0.18, 0.04)], (x + e * math.cos(a), q * (b + e * math.sin(a)), h + 0.02), (0, 0, 1), 'pale', 16)
        for x in (15.0, 9.2): m.turned([(0, 0.05), (0.03, 0.05), (0.05, 0.07), (0.08, 0.07), (0.1, 0.04)], (x, q * (BEAM(x) - 0.08), SHEER(x) + 0.1), (0, 0, 1), 'gold', 14)
    inw = lambda p, k, h: p + (V((1.6, 0, p.z)) - p).normalized() * k + V((0, 0, h)); m.sheet([[inw(p, 0, 0.03), inw(p, 0.015, 0.15), inw(p, 0.06, 0.15), inw(p, 0.19, 0.06)] for p in whole(sterns(HEAD, BEAM(0.4) + 0.02))], 'pale', 0.01, smooth=False)

HALF = curve([(0.6, 1.82), (1.55, 1.81), (2.6, 1.76), (3.3, 1.69), (3.75, 1.63)]); ROOF = lambda x: 3.62 + 0.012 * (x - 3.5); BLUE = 1.55
wall = lambda x, z, o=0.0: V((x, HALF(z) + o, z))
AFT = lambda z: 2.58 if z < 2.72 else 2.58 + (z - 2.72) * 1.04  # the after edge of the house's side
crown = lambda x, y: ROOF(x) + 0.09 * (1 - (y / 1.65) ** 2)
FRONT = [(9.22, 1.0), (9.5, 0.62), (9.62, 0.22)]  # x at the sill, share of the half breadth: five panes
STROKE = {'5': [(1, 1), (0, 1), (0, 0.56), (0.8, 0.56), (1, 0.42), (1, 0.14), (0.8, 0), (0, 0)], '2': [(0, 1), (0.8, 1), (1, 0.86), (1, 0.6), (0.8, 0.5), (0.2, 0.44), (0, 0.32), (0, 0), (1, 0)], '1': [(0.25, 0.8), (0.55, 1), (0.55, 0)], '8': [(0.2, 1), (0.8, 1), (1, 0.88), (1, 0.62), (0.85, 0.52), (1, 0.42), (1, 0.12), (0.8, 0), (0.2, 0), (0, 0.12), (0, 0.42), (0.15, 0.52), (0, 0.62), (0, 0.88), (0.2, 1), (0.8, 1)], '-': [(0, 0.5), (1, 0.5)]}
def number(m, text, f, h=0.72, w=0.5, s=0.105, gap=0.14):  # the class's square cut figures, painted: strokes of one width
    wide = {'-': 0.2, '1': 0.36}; tot = sum(wide.get(c, w) + gap for c in text) - gap; x = -tot / 2
    for c in text:
        cw = wide.get(c, w); pts = [V((x + s / 2 + (cw - s) * a, s / 2 + (h - s) * b, 0)) for a, b in STROKE[c]]; x += cw + gap; off = []
        for i, p in enumerate(pts):
            d0 = (p - pts[i - 1]).normalized() if i else (pts[1] - p).normalized(); d1 = (pts[i + 1] - p).normalized() if i + 1 < len(pts) else d0; n = V((-d0.y - d1.y, d0.x + d1.x, 0)); n = n.normalized() / max(0.5, math.sqrt((1 + d0.dot(d1)) / 2)) * s / 2; e = (-d0 * s / 2 if i == 0 else d0 * s / 2 if i + 1 == len(pts) else V((0, 0, 0))); off.append((p + n + e, p - n + e))
        for (a, b), (c2, d) in zip(off, off[1:]): shape(m, [(a.x, a.y), (b.x, b.y), (d.x, d.y), (c2.x, c2.y)], f, 'ink')

def house(m, no, name):
    for q in (1, -1):
        W = lambda x, z, o=0.0: both([wall(x, z, o)], q)[0]; fx = lambda z: 9.22 + 0.27 * max(0, (z - 2.6) / 1.05); hs = [BLUE, 2.0, 2.4, 2.62, 2.72, 2.95, 3.2, 3.45, 3.6]
        xs = np.linspace(2.58, 9.22, 24); m.sheet([[W(x, deck(x, 1.7) - 0.05 if x > 2.66 else 1.0), W(x, BLUE)] for x in xs], 'coam', smooth=False)
        m.sheet([[W(AFT(z) + (fx(z) - AFT(z)) * u, z) for z in hs] for u in np.linspace(0, 1, 15)], 'orange'); m.sheet([[both([V((AFT(z), HALF(z) - o, z))], q)[0] for o in (0, 0.05)] for z in hs], 'orange', smooth=False); m.sheet([[both([V((AFT(z), HALF(z) - 0.05, z))], q)[0], both([V((3.52, HALF(z) - 0.05, z))], q)[0]] for z in hs], 'orange', smooth=False)
        m.sheet([[W(x, 3.6), both([V((x, HALF(3.6) - 0.02, 3.65 + 0.01 * (x - 3.5)))], q)[0], (x, q * 1.5, crown(x, 1.5))] for x in np.linspace(3.5, 9.49, 10)], 'orange', smooth=False)
        m.sheet([[W(x, BLUE - 0.02, 0.004), W(x, BLUE + 0.07, 0.012), W(x, BLUE + 0.075, 0.0)] for x in (2.6, 5, 7, 9.2)], 'orange', smooth=False); [stud(m, W(x, BLUE + 0.03, 0.01), (0, q, 0), 0.011, 'crane') for x in np.arange(2.7, 9.2, 0.11)]
        c4 = lambda a, b, z0, z1, e=0.0, f=0.0: [W(b + e, z0), W(a, z0), W(a, z1), W(b + f, z1)] if q > 0 else [W(a, z0), W(b + e, z0), W(b + f, z1), W(a, z1)]
        for a in (4.03, 5.25, 7.16, 7.82): window(m, c4(a, a + 0.41, 2.95, 3.4), 0.1)
        window(m, c4(8.7, 9.04, 2.97, 3.42, e=0.0, f=0.12), 0.1)
        rd = lambda x, z, off: (lambda u, v, l=0.0: W(x - q * u, z + v, off + l)); number(m, no, rd(6.13, 1.87, 0.006)); flag(m, lambda u, v, o: rd(6.42, 3.03, 0.005 + o)(u, v), 0.3)
        m.box((5.1, 7.18), sorted((W(6, 2.77)[1] - q * 0.02, W(6, 2.77, 0.03)[1])), (2.69, 2.84), 'plate', 0.01); letters(m, name, 'Cabinwght600', 0.085, rd(6.14, 2.725, 0.034), 'gold' if no == '52-18' else 'ink', 1.15)
        for z0, z1 in ((2.24, 2.55), (1.85, 2.11)):  # two louvred vents: slots pressed in the plate
            for x in np.arange(7.78, 8.36, 0.075): m.box((x - 0.012, x + 0.018), sorted((W(x, z0)[1] - q * 0.01, W(x, z0, 0.004)[1])), (z0, z1), 'dark', 0); m.beam(W(x - 0.02, z0, 0.012), W(x - 0.02, z1, 0.012), 0.012, 0.03, 'orange', up=(0, q, 0))
        for x, z in ((8.77, 2.35), (4.05, 1.93)): m.box((x - 0.1, x + 0.1), sorted((W(x, z)[1], W(x, z, 0.045)[1])), (z - 0.08, z + 0.08), 'white', 0.015); [m.box((x + e - 0.012, x + e + 0.012), sorted((W(x, z, 0.04)[1], W(x, z, 0.049)[1])), (z - 0.05, z + 0.03), 'dark', 0.002) for e in (-0.05, 0, 0.05)]
        flat(m, lambda u, v: wall(u, v, 0.012), (4.36, 4.71), (1.83, 2.18), 'grey', q); m.tube([W(4.36, 1.83, 0.012), W(4.71, 1.83, 0.012), W(4.71, 2.18, 0.012), W(4.36, 2.18, 0.012), W(4.36, 1.83, 0.012)], 0.012, 'orange', 6)
        m.tube(mitre([W(3.0, 1.74), W(3.0, 1.74, 0.07), W(5.9, 1.74, 0.07), W(5.9, 1.74)], 0.04), 0.014, 'crane', 8); m.tube([W(6.12, 1.72, 0.05), W(6.12, 2.32, 0.05)], 0.035, 'orange', 10); m.box((6.05, 6.55), sorted((W(6.2, 1.7)[1], W(6.2, 1.7, 0.08)[1])), (1.66, 1.75), 'red', 0.02); m.tube(mitre([W(6.6, 1.78), W(6.6, 1.78, 0.07), W(9.1, 1.78, 0.07), W(9.1, 1.78)], 0.04), 0.014, 'crane', 8)
        # the trunk ahead of the windows
        fr = [(9.22, 1.0), (10.0, 0.88)] + [(10.0 + 0.36 * math.sin(a), 0.88 - 0.2 * (1 - math.cos(a))) for a in np.linspace(0.35, 1.57, 6)]; lid = lambda x: 2.62 - 0.17 * max(0, x - 9.3)
        S = lambda x, s, z: V((x, q * HALF(z) * s, z)); m.sheet([[S(x, s, deck(x, 1.2) - 0.04), S(x, s, BLUE + 0.02)] for x, s in fr], 'coam'); m.sheet([[S(x, s, z) for z in (BLUE + 0.02, 2.0, lid(x) - 0.05)] for x, s in fr], 'orange'); m.sheet([[S(x, s, lid(x) - 0.05), S(x, s * 0.98, lid(x))] for x, s in fr], 'orange')
        [stud(m, S(x, s, BLUE + 0.05) + V((0.004, q * 0.004, 0)), (0.5, q * 0.6, 0), 0.011, 'crane') for (x0, s0), (x1, s1) in zip(fr, fr[1:]) for k in np.arange(0, 1, 0.12 / max(0.12, math.hypot(x1 - x0, (s1 - s0) * 1.8))) for x, s in ((x0 + (x1 - x0) * k, s0 + (s1 - s0) * k),)]
        m.box((10.36, 10.4), sorted((q * 0.62, q * 0.86)), (2.05, 2.21), 'white', 0.012); [m.box((10.395, 10.404), sorted((q * (0.68 + e), q * (0.7 + e))), (2.08, 2.16), 'dark', 0.001) for e in (0, 0.05, 0.1)]
    lid = lambda x: 2.62 - 0.17 * max(0, x - 9.3); m.sheet([[(x, u * HALF(2.5) * s * 0.98, lid(x) + 0.03 * (1 - u * u) * (x < 10.3)) for u in np.linspace(-1, 1, 15)] for x, s in ((9.22, 1.0), (9.6, 0.94), (10.0, 0.88), (10.22, 0.83), (10.36, 0.68))], 'orange')
    yb = 0.68 * HALF(2.0); m.sheet([[(10.362, y, z) for z in (deck(10.36) - 0.04, BLUE + 0.02)] for y in (-yb, yb)], 'coam', smooth=False); m.sheet([[(10.36, u * 0.68 * HALF(z), z) for z in (BLUE + 0.02, 2.0, lid(10.36) - 0.05, lid(10.36))] for u in (-1, 0, 1)], 'orange', smooth=False)
    for y in (-0.72, 0.72):  # two hatches in the lid, each on hinges, with a bar to lift it
        m.slab([(x, y + e, lid(x) + 0.028) for x, e in ((9.75, -0.42), (10.2, -0.42), (10.2, 0.42), (9.75, 0.42))], (0, 0, 0.022), 'orange', 0.006); [m.box((9.68, 9.84), (y + e - 0.025, y + e + 0.025), (lid(9.76) + 0.045, lid(9.76) + 0.07), 'orange', 0.006) for e in (-0.28, 0.28)]; m.tube(mitre([(10.12, y - 0.12, lid(10.1) + 0.05), (10.12, y - 0.12, lid(10.1) + 0.1), (10.12, y + 0.12, lid(10.1) + 0.1), (10.12, y + 0.12, lid(10.1) + 0.05)], 0.03), 0.009, 'orange', 6)
    # the front: five panes under white boxes that hold the blinds, the roof's edge carried forward over them
    tier = lambda z, lean, o=0.0: (lambda h: [V((x + lean, y, z)) for x, y in [(x, -s * h) for x, s in FRONT] + [(x, s * h) for x, s in FRONT[::-1]]])(HALF(z) + o); lo, sill, head, brow = tier(2.55, 0), tier(2.9, 0.075), tier(3.5, 0.23), tier(3.62, 0.27); lo2 = tier(2.55, -0.01)
    for a, b in ((lo, sill), (sill, head), (head, brow)): m.sheet([a, b], 'orange', smooth=False)
    for k in range(5):
        a, b, c, d = sill[k], sill[k + 1], head[k + 1], head[k]; at = lambda s, t: a.lerp(b, s).lerp(d.lerp(c, s), t); w = window(m, [at(0.1, 0.05), at(0.9, 0.05), at(0.9, 0.86), at(0.1, 0.86)], 0.1, lift=0.008)[0]
        p, r = at(0.02, 1.08) + w * 0.06, at(0.98, 1.08) + w * 0.06; m.beam(p, r, 0.13, 0.11, 'white', up=(0, 0, 1), round=0.015); m.box((p.lerp(r, 0.8).x - 0.05, p.lerp(r, 0.8).x + 0.05), (p.lerp(r, 0.8).y - 0.05, p.lerp(r, 0.8).y + 0.05), (p.z + 0.06, p.z + 0.1), 'white', 0.01)
        m.tube([at(0.72, 0.9) + w * 0.05, at(0.66, 0.3) + w * 0.035], 0.008, 'black', 6); m.beam(at(0.66, 0.7) + w * 0.032, at(0.66, 0.14) + w * 0.03, 0.012, 0.022, 'black')
    top = lambda p: V((p.x - 0.06, p.y * 0.94, crown(9.4, p.y) + 0.0)); m.sheet([brow, [top(p) for p in brow]], 'orange', smooth=False); m.sheet([[top(p), V((8.6, p.y * 0.92, crown(8.6, p.y * 0.92)))] for p in brow], 'orange')
    for q in (1, -1): p = both([brow[-1]], 1)[0]; m.sheet([[both([V(p)], q)[0], both([V((9.49, HALF(3.6), 3.6))], q)[0]], [both([top(V(p))], q)[0], both([V((9.49, 1.5, crown(9.49, 1.5)))], q)[0]]], 'orange', smooth=False)
    m.sheet([[(x, y, crown(x, y)) for y in np.linspace(-1.5, 1.5, 15)] for x in np.linspace(3.5, 9.3, 8)], 'orange'); m.sheet([[(x, y, crown(x, y) + 0.008) for y in (0.85, 1.42)] for x in (3.75, 5, 7.0)], 'deck', smooth=False)
    for y in (-1.5, 1.5): m.turned([(-0.1, 0.03), (-0.07, 0.07), (0.05, 0.09), (0.06, 0.08)], (9.45, y, 2.78) if y < 0 else (9.45, y, 2.78), (1, y * 0.15, 0.05), 'jet', 18)  # a lamp each side under the panes

def stern(m):
    X0 = 3.5; m.sheet([[(X0, y, z) for z in (DECK - 0.06, 1.9, 2.4, 2.9, 3.3, crown(X0, y))] for y in np.linspace(-1.6, 1.6, 9)], 'orange', smooth=False); d = lambda y, h, o=0.0: V((X0 - o, y, DECK + h))
    m.sheet([[(x, y, 0.88 + 0.52) for y in (-1.76, 1.76)] for x in (2.5, X0)], 'deck', smooth=False)
    # the door, oval at head and foot, dogged; a window to starboard of it, a louvre under that; the raft in its shell on a locker, a lifebuoy
    oval = lambda w, h0, h1, o, y0: [d(y0 + s * (w / 2), h, o) for s, h in ((1, h0 + w / 2),)] + [d(y0 + w / 2 * math.cos(a), h1 - w / 2 + w / 2 * math.sin(a), o) for a in np.linspace(0, math.pi, 13)] + [d(y0 + w / 2 * math.cos(a), h0 + w / 2 + w / 2 * math.sin(a), o) for a in np.linspace(math.pi, 2 * math.pi, 13)[:-1]]
    m.slab(oval(0.8, 0.16, 1.98, 0.0, 0.02), (-0.02, 0, 0), 'orange', 0.004); m.slab(oval(0.7, 0.21, 1.93, 0.02, 0.02), (-0.035, 0, 0), 'orange', 0.01); window(m, [d(0.2, 1.2, 0.056), d(-0.16, 1.2, 0.056), d(-0.16, 1.7, 0.056), d(0.2, 1.7, 0.056)], 0.1); m.tube([d(-0.22, 0.95, 0.07), d(-0.08, 1.02, 0.07)], 0.014, 'steel', 8); [m.beam(d(0.4, h, 0.04), d(0.24, h, 0.06), 0.04, 0.02, 'orange') for h in (0.5, 1.1, 1.6)]
    window(m, [d(-0.62, 0.98), d(-1.12, 0.98), d(-1.12, 1.78), d(-0.62, 1.78)], 0.18); m.box((X0 - 0.03, X0), (-1.15, -0.62), (DECK + 0.12, DECK + 0.8), 'orange', 0.01); [m.beam(d(-0.67, h, 0.034), d(-1.1, h, 0.034), 0.012, 0.03, 'dark') for h in np.arange(0.2, 0.76, 0.05)]
    m.turned([(0, 0.07), (0.05, 0.075), (0.07, 0.06)], d(-0.35, 2.06), (-1, 0, -0.2), 'white', 16); m.turned([(0, 0.05), (0.1, 0.05), (0.16, 0.1), (0.165, 0.09)], d(-0.55, 2.0), (-1, 0, 0), 'jet', 16); m.turned([(0, 0.08), (0.06, 0.09), (0.065, 0.07)], d(0.55, 2.05), (-1, 0, -0.3), 'alloy', 16)
    m.box((2.72, 3.3), (-1.62, -1.02), (DECK - 0.02, DECK + 0.5), 'orange', 0.02); c = V((3.0, -1.32, DECK + 0.78)); m.turned([(-0.5, 0.1), (-0.48, 0.2), (-0.42, 0.25), (-0.02, 0.255), (-0.018, 0.27), (0.018, 0.27), (0.02, 0.255), (0.42, 0.25), (0.48, 0.2), (0.5, 0.1)], c, (1, 0, 0), 'shell', 28); [m.tube([c + V((x, 0.262 * math.cos(a), 0.262 * math.sin(a))) for a in np.linspace(0, 6.283, 25)], 0.012, 'jet', 5) for x in (-0.22, 0.22)]
    # steps to port, let into a sloping case, with treads; the platform at their foot
    f, t = V((2.62, 0, DECK + 0.32)), V((3.62, 0, ROOF(3.6) + 0.05)); y0, y1 = 0.82, 1.42
    for y in (y0 - 0.03, y1 + 0.03): m.slab([(f.x - 0.1, y, f.z - 0.1), (f.x + 0.2, y, f.z - 0.1), (t.x + 0.12, y, t.z - 0.05), (t.x - 0.16, y, t.z + 0.02)], (0, 0.03, 0), 'orange', 0.004)
    m.sheet([[(f.x + 0.18, y, f.z - 0.1), (t.x + 0.1, y, t.z - 0.06)] for y in (y0, y1)], 'orange', smooth=False)
    for k in range(6): p = f.lerp(t, (k + 0.5) / 6); m.box((p.x - 0.12, p.x + 0.13), (y0, y1), (p.z - 0.012, p.z + 0.014), 'orange', 0.005); m.box((p.x - 0.115, p.x - 0.03), (y0 + 0.02, y1 - 0.02), (p.z + 0.012, p.z + 0.018), 'pale', 0.0)
    m.box((2.02, 2.66), (0.72, 1.62), (DECK - 0.02, DECK + 0.3), 'orange', 0.02); m.box((2.04, 2.64), (0.75, 1.58), (DECK + 0.3, DECK + 0.306), 'deck', 0.0)
    # the frame to starboard that lifts the inflatable: two orange poles that meet above the roof, a boom, tackle
    y = -1.78; apex = V((3.68, y + 0.12, 4.2)); a, b = V((3.36, y - 0.08, 1.66)), V((4.28, y - 0.03, 2.32)); m.tube([a, apex], 0.038, 'crane', 12); m.tube([b, apex], 0.032, 'crane', 12); m.tube([apex + V((0, 0, -0.05)), V((3.6, -1.35, 4.35)), V((3.72, -0.5, 4.62))], 0.04, 'crane', 12)
    for p in (a, b): m.box((p.x - 0.08, p.x + 0.08), (p.y - 0.03, p.y + 0.09), (p.z - 0.08, p.z + 0.08), 'crane', 0.01)
    e = apex + V((-0.05, -0.06, -0.08)); [m.tube([e + V((k * 0.03, 0, -0.1)), a + V((0.12 + k * 0.03, -0.03, 0.75))], 0.007, 'rope', 5) for k in (-1, 0, 1)]; [m.box((c.x - 0.03, c.x + 0.03), (c.y - 0.025, c.y + 0.025), (c.z - 0.08, c.z + 0.08), 'jet', 0.012) for c in (e + V((0, 0, -0.08)), a + V((0.12, -0.03, 0.72)))]; m.turned([(0, 0.09), (0.12, 0.12), (0.25, 0.06), (0.4, 0.03)], a + V((0.1, -0.1, 0.05)), (0, 0, 1), 'buoy', 12)
    m.tube([(3.1, y - 0.06, 1.95), (3.1, y - 0.06, 2.5)], 0.06, 'orange', 14)
    # on the after deck: the towing post, a reel of white rope, the red buoy, two lifebuoys, fenders
    x = 1.75; m.box((x - 0.24, x + 0.24), (-0.24, 0.24), (DECK - 0.01, DECK + 0.025), 'pale', 0.008); m.turned([(0, 0.1), (0.6, 0.1), (0.615, 0.115), (0.64, 0.11), (0.65, 0.08)], (x, 0, DECK + 0.02), (0, 0, 1), 'galv', 24); m.tube([(x, -0.26, DECK + 0.42), (x, 0.26, DECK + 0.42)], 0.032, 'galv', 12)
    c = V((2.25, -0.95, DECK + 0.42)); m.turned([(-0.34, 0.36), (-0.32, 0.36), (-0.32, 0.12), (0.32, 0.12), (0.32, 0.36), (0.34, 0.36)], c, (0.0, 1, 0), 'pale', 28); m.turned([(-0.31, 0.27), (0.31, 0.27)], c, (0, 1, 0), 'shell', 28); [m.tube([c + V((0.275 * math.cos(a), s, 0.275 * math.sin(a))) for a in np.linspace(0, 6.283, 21)], 0.013, 'rope', 5) for s in np.arange(-0.29, 0.3, 0.03)]; [m.beam(c + V((dx, s, 0)), c + V((dx * 3, s, -0.42)), 0.05, 0.03, 'pale') for dx in (-0.08, 0.08) for s in (-0.38, 0.38)]
    c = V((0.62, -1.7, DECK + 0.36)); m.turned([(-0.3 * math.cos(a), max(0.035, 0.3 * math.sin(a))) for a in np.linspace(0.05, 3.0, 18)], c, (-0.2, 0.2, 1), 'fluo', 28); buoy(m, (1.94, 1.72, DECK + 1.2), (-1, 0, 0.0), 0.3, 0.065); buoy(m, (0.42, 1.55, DECK + 0.6), (-1, 0, 0), 0.3, 0.065)
    for k, zf in ((0, 0.17), (0.02, 0.5)): c = V((1.0 + k, 0.55, DECK + zf)); m.turned([(-0.5, 0.03), (-0.48, 0.09), (-0.42, 0.145), (0.42, 0.145), (0.48, 0.09), (0.5, 0.03)], c, (0.08, 1, 0), 'fender', 20)

def roofdeck(m):  # the inflatable under its cover, rails
    x0, x1, z0 = 4.05, 7.0, 3.98; n = 22
    for q in (1, -1): m.tube([(x0 - 0.1, q * 0.46, z0 - 0.05), (x0 + 0.1, q * 0.46, z0 - 0.05)] + [(x, q * 0.46, z0 - 0.05) for x in np.linspace(x0 + 0.3, x1 - 0.8, 6)] + [(x1 - 0.8 + 0.7 * math.sin(a), q * 0.46 * math.cos(a), z0 - 0.05 + 0.1 * math.sin(a)) for a in np.linspace(0.3, 1.57, 7)], [0.06, 0.17] + [0.2] * 13, 'hypalon', 18); [m.box((x - 0.05, x + 0.05), sorted((q * 0.15, q * 0.62)), (crown(x, 0.4) - 0.02, z0 - 0.2), 'galv', 0.01) for x in (4.5, 6.2)]
    hump = lambda t: 0.36 + 0.22 * math.exp(-((t - 0.4) / 0.16) ** 2) - 0.1 * t
    m.sheet([[(x0 - 0.12 + (x1 - x0 + 0.15) * t, math.cos(a) * (0.7 - 0.62 * max(0, (t - 0.72) / 0.28) ** 2), z0 - 0.02 + (math.sin(min(1, t / 0.07) * 1.5708) * hump(t) * abs(math.sin(a)) ** 0.7 + 0.02 * math.sin(t * 31 + a * 3) * math.sin(a)) if 0.02 < a < 3.12 else z0 - 0.06) for a in np.linspace(0, math.pi, 19)] for t in np.linspace(0, 1, n * 2)], 'cover', 0.005)
    c = V((x0 + 0.02, 0.05, z0 + 0.36)); m.sheet([[(c.x + 0.24 * math.cos(b) * math.cos(a) ** 0.6 if math.cos(a) > 0 else c.x, c.y + 0.2 * math.sin(b) * max(0, math.cos(a)) ** 0.6, c.z + 0.28 * math.sin(a) + 0.01 * math.sin(b * 5)) for b in np.linspace(0, 6.283, 21)] for a in np.linspace(-1.57, 1.57, 13)], 'cover', 0.004); m.box((c.x - 0.07, c.x + 0.05), (-0.03, 0.13), (3.76, c.z), 'jet', 0.03)
    pipe = lambda pts, r=0.021: m.tube(mitre(pts, 0.13, 5), r, 'whitepipe', 10); f = lambda x: ROOF(x) + 0.03; hi, md = 0.93, 0.48
    for y in (1.48, 0.78):  # the rails of the steps, on along the roof to the tower
        pipe([(7.2, y, f(7) + hi), (3.45, y, f(3.45) + hi), (2.45, y, 3.4)] + ([(2.02, y, 3.38), (2.02, y, DECK)] if y > 1 else [(2.4, y, 2.6)])); pipe([(7.2, y, f(7) + md), (3.55, y, f(3.5) + md), (2.55, y, 2.88)] + ([(2.02, y, 2.86)] if y > 1 else []), 0.018)
        for x in (3.75, 4.7, 5.65, 6.6): m.tube([(x, y, f(x)), (x, y, f(x) + hi)], 0.018, 'whitepipe', 8); m.turned([(0, 0.045), (0.015, 0.045), (0.02, 0.024)], (x, y, crown(x, y)), (0, 0, 1), 'whitepipe', 12)
    pipe([(7.2, -1.46, f(7) + hi), (4.62, -1.46, f(4.6) + hi), (4.62, -1.46, f(4.6))]); pipe([(7.2, -1.46, f(7) + md), (4.62, -1.46, f(4.6) + md)], 0.018); [m.tube([(x, -1.46, f(x)), (x, -1.46, f(x) + hi)], 0.018, 'whitepipe', 8) for x in (5.65, 6.6)]
    pipe([(3.62, 0.7, f(3.6)), (3.62, 0.7, f(3.6) + 0.2), (3.62, -1.4, f(3.6) + 0.2), (3.62, -1.4, f(3.6))]); buoy(m, (6.95, -1.38, f(7) + 0.62), (0, -1, 0), 0.29, 0.062)

def bridge(m):  # the upper steering position: a tower with a round, sloping front, open aft
    zt = lambda x: 4.64; plan = lambda b, x1, r, x0: [(x0, b)] + [(x1 - r + r * math.sin(a), b * (math.cos(a) ** 0.75)) for a in np.linspace(0, 1.5707, 11)]; lo, hi = plan(1.12, 9.2, 1.0, 7.0), plan(0.98, 9.08, 0.95, 7.2); loop = lambda p, f: [V((x, y, f(x, y))) for x, y in p] + [V((x, -y, f(x, y))) for x, y in p[-2::-1]]
    a, b = loop(lo, lambda x, y: crown(min(x, 9.2), y) - 0.01), loop(hi, lambda x, y: zt(x)); m.sheet([[p.lerp(q, k) for k in (0, 0.3, 0.7, 1)] for p, q in zip(a, b)], 'orange'); inn = [V((p.x - 0.05 * (p.x > 8), p.y * 0.94, p.z)) for p in b]; m.sheet([b, inn], 'orange', smooth=False); m.sheet([inn, [V((p.x - 0.06, p.y * 0.97, 3.75)) for p in inn]], 'orange'); m.tube([p + V((0, 0, 0.0)) for p in b], 0.022, 'orange', 8)
    m.sheet([[p.lerp(V((8, 0, a[0].z)), 0) + V((0.0, 0, 0)), p + V((0.035 if p.x > 8 else 0, p.y * 0.03, -0.03))] for p in a], 'orange', smooth=False); m.sheet([[(x, y, 3.76) for y in (-0.9, 0.9)] for x in (7.0, 8.7)], 'deck', smooth=False)
    for q in (1, -1): m.slab([(7.0, q * 1.12, 3.72), (7.2, q * 0.98, 4.64), (7.2, q * 0.74, 4.64), (7.0, q * 0.82, 3.72)], (0.04, 0, 0), 'orange', 0.0); m.slab([(7.2, q * 0.95, 4.62), (7.75, q * 0.95, 4.62), (7.62, q * 0.95, 5.08)], (0, q * 0.03, 0), 'orange', 0.004)
    # posts that hold a clear screen, whose upper edge alone is drawn
    pp = [i for i in range(len(b)) if b[i].x > 7.9]; tops = []
    for i in pp[::3]: p = b[i]; o = V((p.x - 7.9, p.y, 0)).normalized() * 0.02; m.beam(p + o + V((0, 0, -0.16)), p + o * 2.5 + V((0, 0, 0.68)), 0.055, 0.014, 'orange', up=(o.x, o.y, 0.001)); tops.append(p + o * 2.2 + V((0, 0, 0.66)))
    m.tube(tops, 0.006, 'shell', 5); m.tube([p + V((0, 0, -0.3)) for p in tops], 0.005, 'shell', 5)
    # inside: a sloping console with compass, wheel, dials; two seats
    m.box((8.35, 8.6), (-0.7, 0.7), (3.76, 4.42), 'orange', 0.03); m.slab([(8.32, -0.72, 4.4), (8.32, 0.72, 4.4), (8.72, 0.6, 4.66), (8.72, -0.6, 4.66)], (0.02, 0, -0.03), 'orange', 0.006); m.turned([(0, 0.12), (0.1, 0.13), (0.16, 0.11), (0.22, 0.05)], (8.58, 0.3, 4.58), (0, 0, 1), 'jet', 20); m.box((8.48, 8.7), (-0.18, 0.18), (4.6, 4.86), 'jet', 0.03)
    w = V((8.2, -0.3, 4.5)); ax = V((-1, 0, 0.55)).normalized(); e1 = V((0, 1, 0)); e2 = ax.cross(e1); m.tube([w + (e1 * math.cos(g) + e2 * math.sin(g)) * 0.21 for g in np.linspace(0, 6.283, 25)], 0.013, 'jet', 8); [m.tube([w, w + (e1 * math.cos(g) + e2 * math.sin(g)) * 0.21], 0.01, 'jet', 6) for g in (0.785, 2.356, 3.927, 5.498)]; m.tube([w, w - ax * 0.15], 0.03, 'jet', 10)
    for y in (-0.4, 0.4): m.box((7.68, 7.8), (y - 0.24, y + 0.24), (4.5, 5.08), 'jet', 0.05); m.box((7.72, 8.08), (y - 0.23, y + 0.23), (4.36, 4.48), 'jet', 0.04); m.tube([(7.88, y, 3.76), (7.88, y, 4.38)], 0.05, 'whitepipe')
    for q in (1, -1):
        s = lambda x, z, o=0.0: (lambda t: V((x, q * (1.12 - 0.14 * t + o) * (1 - 0.02 * (x > 8.4)), z)))((z - 3.7) / 0.94); m.beam(s(7.95, 4.0, 0.02), s(8.4, 4.0, 0.01), 0.1, 0.13, 'jet', up=(0, 0, 1)); m.turned([(-0.05, 0.045), (0.05, 0.045)], s(8.36, 4.0, 0.05), (0, 0, 1), 'port' if q > 0 else 'starboard', 12)
        f = V((7.42, q * 1.36, 3.72)); m.turned([(0, 0.07), (0.03, 0.07), (0.07, 0.045), (0.12, 0.03)], f, (0, 0, 1), 'white', 16); m.tube([f + V((0, 0, 0.1)), f + V((-0.02, q * 0.03, 2.35))], 0.016, 'black', 8); m.tube([f + V((-0.02, q * 0.03, 2.35)), f + V((-0.08, q * 0.08, 4.2))], [0.009, 0.004], 'white', 6); m.tube([f + V((0, 0, 0.85)), s(7.42, 4.55)], 0.012, 'whitepipe', 6)
    p = V((9.12, 0.2, 3.98)); m.tube([V((8.98, 0.2, 3.98)), p + V((0.05, 0, 0))], 0.02, 'jet', 8); m.turned([(0, 0.02), (0.2, 0.025), (0.28, 0.065), (0.285, 0.04)], p, (1, 0, 0.03), 'jet', 14); m.turned([(0, 0.05), (0.42, 0.055), (0.46, 0.03)], (9.0, -0.95, 3.82), (0.9, 0.1, 0.0), 'red', 14)
    # two hoops of white pipe over the tower's after part, a platform across them, the radar, a mast that leans aft with a loop and four rods at its head
    zp = 5.72; G = 'whitepipe'
    for xa, xb in ((7.12, 7.35), (7.95, 7.85)): pts = [(xa, 0.84, 3.76), (xb, 0.8, zp - 0.35), (xb, 0.5, zp), (xb, 0.0, zp)]; m.tube(mitre(pts + [(x, -y, z) for x, y, z in pts[-2::-1]], 0.36, 8), 0.034, G, 12)
    for q in (1, -1):
        for k in (0.3, 0.5, 0.7, 0.9): z = 3.76 + (zp - 0.35 - 3.76) * k; m.tube([(7.12 + 0.23 * k, q * (0.84 - 0.04 * k), z), (7.95 - 0.1 * k, q * (0.84 - 0.04 * k), z)], 0.018, G, 8)
        m.tube([(7.35, q * 0.5, zp), (7.6, q * 0.95, zp + 0.08), (7.85, q * 0.5, zp)], 0.014, G, 8); m.turned([(0, 0.04), (0.1, 0.045), (0.12, 0.02)], (7.6, q * 0.95, zp + 0.08), (0, 0, 1), 'shell', 12)
    m.box((7.3, 8.35), (-0.22, 0.22), (zp - 0.01, zp + 0.03), G, 0.008); m.turned([(0, 0.2), (0.05, 0.22), (0.2, 0.22), (0.27, 0.1), (0.3, 0.1)], (8.1, 0, zp + 0.03), (0, 0, 1), 'shell', 24); t = V((0.55, 0.835, 0)); c = V((8.1, 0, zp + 0.42)); m.beam(c - t * 0.62, c + t * 0.62, 0.1, 0.11, 'shell', round=0.03); m.box((7.98, 8.22), (-0.12, 0.12), (zp + 0.3, zp + 0.37), 'shell', 0.02)
    a, b, h = V((7.3, 0, 3.8)), V((7.22, 0, 6.5)), V((6.95, 0, 8.6)); m.tube([a, b], 0.05, G, 14); m.tube([b, h], [0.036, 0.022], G, 12); m.tube([V((7.85, 0, zp)), b + V((0, 0, -0.1))], 0.018, G, 8); m.beam(b + V((-0.04, 0, 0)), b + V((0.36, 0, 0.05)), 0.12, 0.03, G)
    c = V((7.5, 0, 6.93)); m.tube([c + V((0.3 * math.cos(g) * 0.98, 0.06 * math.cos(g), 0.3 * math.sin(g))) for g in np.linspace(0, 6.283, 41)], 0.012, 'shell', 8); m.tube([c - V((0, 0, 0.42)), c + V((0, 0, 0.3))], 0.014, 'shell', 8); m.turned([(0, 0.05), (0.1, 0.06), (0.12, 0.03)], c - V((0, 0, 0.42)), (0, 0, 1), 'shell', 14)
    z = 8.16; mx = lambda z: b.x + (h.x - b.x) * (z - b.z) / (h.z - b.z); x = mx(z); m.tube([(x, -0.2, z), (x, 0.2, z)], 0.016, G, 8); m.tube([(x - 0.2, 0, z), (x + 0.2, 0, z)], 0.016, G, 8)
    for dx, dy in ((0.2, 0), (-0.2, 0), (0, 0.2), (0, -0.2)): m.tube([(x + dx, dy, z - 0.42), (x + dx, dy, z + 0.44)], 0.009, G, 8); m.turned([(-0.03, 0.02), (0.03, 0.02)], (x + dx, dy, z), (0, 0, 1), 'jet', 8)
    z = 7.05; x = mx(z); m.tube([(x + 0.06, 0, z - 0.42), (x - 0.4, 0.0, z)], 0.014, G, 8); m.turned([(0, 0.055), (0.03, 0.06), (0.17, 0.05), (0.19, 0.03)], (x - 0.28, 0, z - 0.02), (0, 0, 1), 'beacon', 14); m.tube([(x - 0.4, 0, z - 0.12), (x - 0.4, 0, z + 0.14)], 0.016, 'jet', 8); m.turned([(0, 0.04), (0.1, 0.045), (0.12, 0.02)], (x + 0.12, 0, 7.4), (0, 0, 1), 'shell', 12); m.tube([(x, 0, 7.4), (x + 0.12, 0, 7.4)], 0.012, G, 6)
    for q in (1, -1): m.tube([(7.3, q * 0.55, zp), (mx(7.6), 0, 7.6)], 0.004, 'grey', 4)

def rails(m):
    top = lambda x, q: V((x, q * (BEAM(x) - 0.1), SHEER(x) + 0.06)); H = 0.93
    for q in (1, -1):
        pts = [top(x, q) for x in (2.9, 3.3, 4.25, 5.22, 6.18, 7.15, 8.17, 9.14, 10.08, 10.95)]
        for i, p in enumerate(pts[1:]): m.turned([(0, 0.05), (0.03, 0.045), (0.06, 0.026), (0.12, 0.022)], p, (0, 0, 1), 'pale', 12); m.tube([p, p + V((0, 0, H))], 0.018, 'pale', 8); m.turned([(0, 0.0), (0, 0.026), (0.03, 0.02), (0.04, 0.0)], p + V((0, 0, H)), (0, 0, 1), 'pale', 8)
        for i, dx in ((2, 0.32), (8, -0.34)): m.tube([pts[i] + V((0, 0, H * 0.75)), top(pts[i].x + dx, q)], 0.015, 'pale', 8)
        for k in (H * 0.5, H - 0.03): m.tube([a.lerp(b, t) + V((0, 0, k - 0.03 * math.sin(math.pi * t))) for a, b in zip(pts[1:], pts[2:]) for t in (0, 0.25, 0.5, 0.75)] + [pts[-1] + V((0, 0, k))], 0.007, 'jet', 6)
        # pipe rails down from the quarter deck and round the stern
        e = lambda x, z: V((x, q * (BEAM(x) - 0.14), z)); lo, up = SHEER(2.4) + 0.1, HEAD + 0.12; low = [e(2.47, lo), e(2.47, lo + 0.92), e(1.8, up + 0.88), e(0.62, up + 0.88)]; mid = [e(2.47, lo + 0.45), e(1.8, up + 0.45), e(0.62, up + 0.45)]
        sr = lambda k: [V((p.x + 0.13, p.y * 0.945, up + k)) for p in sterns(HEAD, BEAM(0.4))]; m.tube(mitre(low, 0.1, 4) + both(sr(0.88)[4:], q), 0.021, 'pale', 10); m.tube(mitre(mid, 0.1, 4) + both(sr(0.45)[4:], q), 0.018, 'pale', 8)
        for p in [e(x, up - 0.05) for x in (1.8, 1.25, 0.62)] + [V(w) for w in both([sr(-0.05)[10], sr(-0.05)[14]], q)]: m.tube([p, p + V((0, 0, 0.93))], 0.019, 'pale', 8); m.turned([(0, 0.045), (0.02, 0.045), (0.03, 0.024)], p, (0, 0, 1), 'pale', 12)
        for x in (1.95, 1.2): m.tube(mitre([(x, q * 1.15, DECK), (x, q * 1.15, DECK + 0.86), (x, q * 1.95, DECK + 0.86), (x, q * 1.95, DECK)], 0.14, 5), 0.019, 'pale', 8) if x == 1.2 else None
    # the bow: a pulpit in two halves that meet in a point ahead, samson post, capstan under a cover, the swan necked vent, anchor, a pink buoy
    d = lambda x, y, h: V((x, y, deck(x, y) + h)); hz = 1.0
    for q in (1, -1):
        P = lambda x, y, h: d(x, q * y, h); m.tube(mitre([P(11.1, 1.72, 0), P(11.1, 1.72, hz), P(12.6, 1.52, hz), P(13.9, 1.12, hz), P(14.9, 0.55, hz), P(15.15, 0.02, hz)], 0.16, 5), 0.022, 'pale', 10); m.tube([P(11.1, 1.72, 0.5), P(12.6, 1.52, 0.5), P(13.6, 1.22, 0.5), P(15.0, 0.35, hz - 0.05)], 0.018, 'pale', 8)
        for x, y in ((11.85, 1.63), (12.6, 1.52), (13.3, 1.32), (13.9, 1.12)): m.tube([P(x, y, 0), P(x, y, hz)], 0.019, 'pale', 8); m.turned([(0, 0.045), (0.02, 0.045), (0.03, 0.024)], P(x, y, 0), (0, 0, 1), 'pale', 12)
        m.tube([P(13.9, 1.12, 0), P(14.9, 0.5, hz - 0.02)], 0.018, 'pale', 8)
    p = d(11.35, -1.0, 0); m.turned([(0, 0.17), (0.02, 0.17), (0.03, 0.105)], p, (0, 0, 1), 'pale', 22); m.tube(mitre([p, p + V((0, 0, 0.95)), p + V((-0.34, 0, 0.95)), p + V((-0.34, 0, 0.42))], 0.17, 9), 0.1, 'pale', 20); [m.turned([(-0.02, 0.118), (0.02, 0.118)], p + V((-0.34, 0, z)), (0, 0, 1), 'galv', 20) for z in (0.45, 0.55, 0.65)]; m.tube(mitre([d(11.0, -0.72, 0), d(11.0, -0.72, 0.85), d(11.75, -0.72, 0.85), d(11.75, -0.72, 0)], 0.15, 5), 0.02, 'pale', 8)
    x = 14.0; m.box((x - 0.25, x + 0.25), (-0.23, 0.23), (deck(x) - 0.03, deck(x) + 0.02), 'pale', 0.01); m.turned([(0, 0.1), (0.62, 0.095), (0.635, 0.11), (0.66, 0.11), (0.67, 0.08)], (x, 0, deck(x)), (0, 0, 1), 'galv', 24); m.tube([(x, -0.24, deck(x) + 0.4), (x, 0.24, deck(x) + 0.4)], 0.034, 'galv', 12)
    c = d(12.75, 0.1, 0); m.sheet([[c + V((math.cos(a) * (0.36 - 0.24 * k ** 1.3) * (1 + 0.09 * math.sin(a * 5 + k * 4)), math.sin(a) * (0.3 - 0.19 * k ** 1.3) * (1 + 0.09 * math.cos(a * 4)), 0.62 * k)) for a in np.linspace(0, 6.283, 29)] for k in np.linspace(0, 1, 9)], 'cover', 0.004); m.turned([(0, 0.13), (0.03, 0.1), (0.05, 0.02)], c + V((0, 0, 0.6)), (0, 0, 1), 'cover', 16)
    c = d(13.35, -0.55, 0.27); m.turned([(-0.27 * math.cos(a), max(0.03, 0.27 * math.sin(a))) for a in np.linspace(0.05, 3.0, 16)], c, (0.3, 0.2, 1), 'fluo', 26)
    m.box((11.6, 12.2), (-0.32, 0.32), (deck(12) - 0.02, deck(12) + 0.05), 'pale', 0.1); a = d(12.0, 0.95, 0.07); m.beam(a + V((-0.6, 0.12, 0)), a + V((0.55, -0.12, 0.05)), 0.055, 0.075, 'galv'); m.slab([a + V((-0.82, 0.44, 0)), a + V((-0.35, 0.32, 0)), a + V((-0.5, 0.1, 0.02)), a + V((-0.8, -0.14, 0))], (0, 0, 0.03), 'galv', 0.004); m.box((a.x - 0.25, a.x - 0.13), (a.y - 0.12, a.y + 0.2), (deck(12) - 0.02, deck(12) + 0.13), 'pale', 0.01)
    x = 15.42; h = deck(x); [m.slab([(x - 0.25, q * 0.12, h - 0.02), (x + 0.24, q * 0.12, h - 0.02), (x + 0.28, q * 0.12, h + 0.1), (x + 0.12, q * 0.12, h + 0.24), (x - 0.1, q * 0.12, h + 0.2)], (0, q * 0.018, 0), 'pale', 0.004) for q in (1, -1)]; m.turned([(-0.11, 0.075), (-0.09, 0.06), (0, 0.045), (0.09, 0.06), (0.11, 0.075)], (x + 0.12, 0, h + 0.13), (0, 1, 0), 'steel', 18); m.sheet([[(x + 0.42 - 0.35 * abs(y / 0.42) ** 2 + dx, y, h + 0.012 - 0.05 * abs(y / 0.42) ** 2) for dx in (0, -0.35)] for y in np.linspace(-0.42, 0.42, 13)], 'pale', 0.01)
    for q, mat in ((0.03, 'rope'), (-0.03, 'bluerope')): m.tube(mitre([(14.0, q, deck(14) + 0.36), (15.42, q, h + 0.2), (15.66, q, h + 0.19), (16.05 + q, q * 2, 1.1), (16.4 + q * 3, q * 4, 0.1), (16.6 + q * 3, q * 5, -0.7)], 0.12, 5), 0.02, mat, 8)

def arun(which='arun'):
    no, name = {'arun': ('52-18', 'R.N.L.B. ROBERT EDGAR'), 'arun25': ('52-25', 'R.N.L.B. A.J.R. & L.G. URIDGE')}[which]
    m = Model(which); hullwork(m); decks(m); house(m, no, name); stern(m); roofdeck(m); bridge(m); rails(m); look = B.LOOKS(); c, plain = look['clean'], look['plain']; s = look['looks']
    def sea(p):  # blue to a hand above the water, a thin pale line, red below; a tide mark
        n, w, b = c((0.008, 0.02, 0.1), 0.2)(p), c((0.66, 0.7, 0.66), 0.4)(p), L.gloss((0.2, 0.03, 0.02), 0.1, 0.3, 0.2, rough=0.55)(p); z = p.sep[2]; f, g = p.ramp(z, 0.056, 0.06), p.ramp(z, 0.0, 0.004); weed = p.m('MULTIPLY', p.ramp(p.m('SUBTRACT', 0.09, p.m('ADD', z, p.m('MULTIPLY', p.noise(4, 6), 0.1))), 0.0, 0.1), 0.6)
        k = p.mix(f, p.mix(weed, p.mix(g, b[0], w[0]), (0.09, 0.085, 0.03)), n[0]); return k, p.lerp(f, 0.5, n[1]), 0.0, p.lerp(f, b[3], n[3])
    s.update({'navy': sea, 'coam': c((0.01, 0.022, 0.11), 0.24), 'orange': c((0.8, 0.13, 0.008), 0.28), 'crane': c((0.74, 0.1, 0.008), 0.32), 'bottom': L.gloss((0.2, 0.03, 0.02), 0.1, 0.3, 0.2, rough=0.55), 'whitepipe': c((0.74, 0.75, 0.74), 0.3), 'pale': c((0.5, 0.52, 0.53), 0.42), 'plate': plain((0.012, 0.018, 0.08) if which == 'arun' else (0.3, 0.3, 0.32), 0.4), 'ink': plain((0.006, 0.009, 0.05), 0.4), 'hypalon': c((0.05, 0.053, 0.06), 0.5), 'fluo': c((0.9, 0.09, 0.03), 0.45, 0.03), 'cover': (lambda f: lambda p: f(p))(L.cloth((0.8, 0.13, 0.012)))})
    return m.done(s)

VIEWS = {'dad': ((-9.77, -63.37, 1.97), (7.59, 0.1, 3.0), 132), 'side': ((8, -40, 3.0), (7.95, 0, 3.4), 78), 'stern': ((-9, -7, 5.5), (4.5, 0, 2.4), 42), 'high': ((24, 20, 14), (7.6, 0, 2.2), 60), 'fore': ((21, -8, 5), (10.5, 0, 2.6), 42), 'aft': ((-7, 4, 5.0), (3, 0, 2.6), 42)}
if __name__ == '__main__':  # arun.py [look [views]]
    o = outward(arun(os.environ.get('NAME', 'arun'))); print(sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles', o.dimensions)
    if 'look' not in sys.argv: bake(o, int(os.environ.get('SIZE', 4096)))
    else:
        for v in sys.argv[2].split(',') if len(sys.argv) > 2 else VIEWS: e, t, l = VIEWS[v]; picture(o, f"/tmp/s/{os.environ.get('NAME', 'arun')}-{v}.png", e, t, l, 1500, 900, int(os.environ.get('SAMPLES', 12)))
