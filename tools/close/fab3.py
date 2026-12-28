# Fast Afloat Boat 3, 17-01 (ON 1179): the RNLI's prototype of the Severn class, launched in February 1991, as she lay in St Mary's harbour: blue below, yellow above.
# x runs from the stern to the bow, y to port, and the water is 0. P(px, py) turns the pixels of the RNLI's livery drawing (at 2576 wide) into metres; G does so for the
# profile drawing. What was altered as she was built is from photographs. docs/lifeboat.md lists them and what is judged. Helpers and the mast come from lifeboat.py.
import lifeboat as B
from lifeboat import *

P = lambda px, py: ((px - 62) / 142.5, (1360 - py) / 142.5)
G = lambda px, py: ((px - 75) / 100, (1003 - (px - 22) * 0.0061 - py) / 100)
gline = lambda pts: curve([G(*p) for p in pts])
SHEER = gline([(75, 922), (300, 930), (500, 930), (600, 924), (700, 908), (800, 888), (900, 868), (1000, 843), (1100, 822), (1200, 810), (1400, 797), (1600, 790), (1775, 787)])
TOP = gline([(75, 817), (300, 822), (420, 824), (1775, 824)])
BREADTH = curve([(0, 2.6), (2, 2.68), (4.3, 2.73), (6, 2.75), (8, 2.745), (10.2, 2.69), (11.02, 2.65), (11.85, 2.575), (12.7, 2.47), (13.53, 2.32), (14.37, 2.09), (15.2, 1.76), (16.0, 1.25), (16.4, 0.94), (16.7, 0.66), (16.9, 0.42), (17.0, 0.0)])
CHINE = gline([(75, 1042), (650, 1030), (1100, 1003), (1400, 980), (1655, 958), (1690, 953)])
KEEL = gline([(75, 1045), (300, 1060), (650, 1085), (850, 1098), (1100, 1108), (1350, 1114), (1480, 1110), (1560, 1085)])
B.SHEER, B.TOP, B.BREADTH, B.CHINE, B.KEEL, B.QUARTER = SHEER, TOP, BREADTH, CHINE, KEEL, 3.45
B.CHINE_B = curve([(0, 2.45), (5, 2.57), (8, 2.5), (10, 2.27), (12, 1.82), (13.5, 1.29), (15, 0.62), (15.8, 0.2), (G(1682, 953)[0], 0.0)])
B.BOW, B.CHIN, B.FOOT = 17.0, G(1682, 953)[0], G(1560, 1085)[0]
B.STEM = (lambda f: lambda z: -f(z))(curve([(G(*p)[1], -G(*p)[0]) for p in ((1775, 787), (1682, 953), (1655, 995), (1620, 1040), (1560, 1085))]))
LIFT = 0.075; deck = lambda x, y=0.0: SHEER(x) + LIFT + 0.06 * (1 - (y / max(0.3, BREADTH(x))) ** 2); ZA = TOP(1.0) + 0.06
Q0, Q1 = 3.4, 4.45  # the raised quarter ends on a slant: from here at its head to here at its foot
back = lambda y, z, o=0.0: V((aft(0, y, z, 2.65) - o, y, z))

def hullwork(m):
    n = 110; ts = [1 - (1 - k / n) ** 1.2 for k in range(n + 1)]; band = [0.0, 0.13, 0.2]
    def col(t): h = side(t, 0).z - side(t, 1).z; vs = [d / h for d in band]; return vs + [vs[-1] + (1 - vs[-1]) * k / 14 for k in range(1, 15)] + [1 + k / 8 for k in range(1, 9)]
    for q in (1, -1): m.sheet([[both([side(t, v)], q)[0] for v in col(t)] for t in ts], 'navy', face=lambda i, j: ('black', 'red')[j] if j < 2 else 'navy')
    # the quarters: a flat panel framed in rubber, a red line inside the frame at its head and along the slant
    end = lambda k: Q1 + (Q0 - Q1) * k; q_at = lambda u, k, o=0.0: (lambda x: V((aft(x, BREADTH(x), 1, 2.65), BREADTH(x) - 0.08 * k + o, SHEER(x) + (TOP(x) - SHEER(x)) * k)))(0.02 + (end(k) - 0.02) * u)
    us = [k / 40 for k in range(35)] + [0.9, 0.925, 0.95, 0.975, 1.0]; ks = [0, 0.2, 0.4, 0.6, 0.74, 0.86, 0.93, 1.0]
    for q in (1, -1): m.sheet([[both([q_at(u, k)], q)[0] for k in ks] for u in us], 'navy', face=lambda i, j: 'red' if (j == 5 and us[i] < 0.94) or (us[i] in (0.9, 0.925) and j < 6) else 'navy')
    def across(b, z, u): return tuple(back(max(b, 1e-3) * u, z))
    head = TOP(0); foot = side(0, 1); rows = [(2.52, head), (2.53, head - 0.13), (2.53, head - 0.25)] + [(2.53 + (foot.y - 2.53) * k / 8, head - 0.25 + (foot.z - head + 0.25) * k / 8) for k in range(1, 9)] + [(side(0, 1 + k / 6).y, side(0, 1 + k / 6).z) for k in range(1, 7)]
    m.sheet([[across(b, z, u) for u in np.linspace(-1, 1, 33)] for b, z in rows], 'navy', face=lambda i, j: ('black', 'red')[i] if i < 2 else 'navy')
    corner = [(q_at(0, k), V(across(2.53, SHEER(0) + (head - SHEER(0)) * k, 1))) for k in (1, 0.5, 0)] + [(side(0, v), V(across(2.53 + (foot.y - 2.53) * max(0, (head - 0.2 - side(0, v).z) / (head - 0.2 - foot.z)), side(0, v).z, 1))) for v in (0.1, 0.3, 0.5, 0.75, 1, 1.4, 2)]
    for q in (1, -1): m.sheet([[both([a], q)[0], both([a.lerp(b, 0.5) + V((-0.004, 0.004, 0))], q)[0], both([b], q)[0]] for a, b in corner], 'navy')  # closes the corner between the side and the transom
    rub = lambda path, r: m.tube(path, r, 'black', 14); low = [side(t, 0.0) + V((0, 0.02, 0)) for t in 1 - (1 - np.linspace(0, 1, 140)) ** 1.7 - 0.0008 * np.linspace(0, 1, 140)]
    for q in (1, -1):
        rub(both(low, q), 0.125); hi = [q_at(u, 1, 0.03) for u in np.linspace(0.0, 1, 30)]; rub(both([V(across(2.52, head, u)) + V((-0.03, 0, 0)) for u in (0, 0.2, 0.4, 0.6, 0.8, 0.96)] + hi, q), 0.13)
        rub(both([hi[-1] + V((-0.04, 0, 0)), q_at(1, 0.5, 0.04), q_at(1, 0, 0.03)], q), 0.12); m.beam(both([hi[0]], q)[0], both([low[0]], q)[0], 0.13, 0.1, 'black', round=0.03)
        for x in np.arange(1.9, 16.3, 2.4): p, e = side(x / 17, 0) + V((0, 0.02, 0)), side(x / 17 + 0.002, 0) - side(x / 17 - 0.002, 0); m.turned([(-0.012, 0.126), (-0.012, 0.132), (0.012, 0.132), (0.012, 0.126)], (p.x, p.y * q, p.z), (e.x, e.y * q, e.z), 'black', 16)
        # freeing ports low in the topside, and one drain
        for x in (5.3, 5.95, 6.4, 7.05): p = hull_at(x, 0.34, 0.004); m.box((x - 0.1, x + 0.1), sorted((q * (p.y - 0.05), q * (p.y + 0.006))), (0.31, 0.37), 'dark', 0.008)
        p = hull_at(1.3, 0.3, 0.0); m.turned([(0, 0.045), (0.02, 0.045), (0.02, 0.03), (0, 0.03)], (p.x, p.y * q, p.z), (0, q, 0), 'alloy', 14)
        # below: the keels that guard the propellers, a rudder
        m.slab([(G(px, py)[0], q * 1.15, G(px, py)[1]) for px, py in ((232, 1048), (236, 1108), (250, 1118), (580, 1110), (640, 1085), (678, 1055))], (0, q * 0.09, 0), 'bottom', 0.02); m.slab([(G(px, py)[0], q * 1.17, G(px, py)[1]) for px, py in ((152, 1045), (163, 1115), (198, 1115), (203, 1047))], (0, q * 0.05, 0), 'bottom', 0.01)
        for t, z in (('4', 0.05), ('5', 0.25), ('6', 0.45)): letters(m, t, 'BarlowSemiCondensedwght600', 0.1, onhull(B.STEM(z) - 0.27, z - 0.05, q, 0.008), 'white')
    # on the transom: two exhausts with white flaps, their brackets, a square mark each side of the middle, plates that ran down to the trim tabs
    nn = V((-1, 0, 0.12)).normalized()
    for q in (1, -1):
        c = back(q * 0.98, 0.72); m.turned([(0, 0.2), (0.05, 0.2), (0.06, 0.17)], c, nn, 'black', 26); m.turned([(0.06, 0.175), (0.075, 0.175), (0.08, 0.16)], c, nn, 'white', 26); [m.beam(back(q * 0.98 + d, 0.56, 0.09), back(q * 0.98 + d, 0.97, 0.05), 0.02, 0.02, 'steel') for d in (-0.04, 0.04)]; m.turned([(0, 0.05), (0.05, 0.05)], back(q * 0.8, 1.14), nn, 'steel', 12)
        for y0, y1 in ((0.5, 0.5), (1.6, 1.68)): a, b = back(q * y0, 0.34, 0.03), back(q * y1, -0.08, 0.14); m.box((a.x - 0.03, a.x + 0.05), sorted((a.y - 0.06, a.y + 0.06)), (a.z - 0.07, a.z + 0.07), 'steel', 0.01); m.tube([a, b], 0.03, 'steel', 10)
        for s in (0, 1, 2, 3): a, b = [(-0.1, -0.08), (0.1, -0.08), (0.1, 0.08), (-0.1, 0.08)][s], [(0.1, -0.08), (0.1, 0.08), (-0.1, 0.08), (-0.1, -0.08)][s]; m.beam(back(q * 0.19 + a[0], 0.62 + a[1], 0.006), back(q * 0.19 + b[0], 0.62 + b[1], 0.006), 0.035, 0.008, 'alloy')
    m.sheet([[(16.98 - 0.07 * abs(y / 0.3) ** 1.7 + 0.15 * math.cos(a), y, SHEER(16.9) + 0.0 + 0.15 * math.sin(a)) for a in np.linspace(-1.1, 1.9, 9)] for y in np.linspace(-0.3, 0.3, 13)], 'black', 0.008)

def decks(m):
    xs = np.linspace(3.6, 16.85, 80); m.sheet([[(x, y * max(0.03, BREADTH(x) - 0.05), deck(x, y * BREADTH(x))) for y in np.linspace(-1, 1, 25)] for x in xs], 'deck')
    m.sheet([[(aft(x, y * (BREADTH(x) - 0.14), ZA, 2.65), y * (BREADTH(x) - 0.14), ZA + 0.02 * (1 - y * y)) for y in np.linspace(-1, 1, 17)] for x in np.linspace(0.0, Q0, 16)], 'deck')
    for q in (1, -1):
        for k in range(4): x = Q0 + 0.24 * k; h = ZA - (ZA - deck(4.3, 2.3)) * k / 4; m.box((x - (0.02 if k else 0.3), x + 0.26), sorted((q * 1.82, q * (BREADTH(x) - 0.1))), (h - 0.34, h - 0.004), 'deck', 0.02)
        for a, b in ((4.55, 5.0), (5.6, 7.55), (7.75, 9.7), (10.2, 15.6)):  # pale margin plates, in lengths, that the stanchions stand on
            m.sheet([[(x, q * (BREADTH(x) - w), SHEER(x) + LIFT + dz) for w, dz in ((0.0, 0.03), (0.02, 0.06), (0.2, 0.075), (0.22, 0.01))] for x in np.linspace(a, b, max(4, int((b - a) * 5)))], 'grey', smooth=False)
            for x in np.arange(a + 0.12, b, 0.3): stud(m, (x, q * (BREADTH(x) - 0.1), SHEER(x) + LIFT + 0.066), (0, 0, 1), 0.012, 'steel')
        m.sheet([[(aft(x, BREADTH(x), TOP(x), 2.65), q * (BREADTH(x) - 0.12 - w), TOP(x) + dz) for w, dz in ((-0.02, 0.1), (0.0, 0.135), (0.15, 0.135), (0.17, 0.06))] for x in np.linspace(0.35, 3.1, 24)], 'grey', smooth=False)
        for x, y0 in ((14.4, 0.32), (11.9, 0.3), (1.7, 0.5)):  # pairs of bollards
            b = BREADTH(x) - y0; h = deck(x, b) if x > 4 else ZA; a = math.atan2(BREADTH(x + 0.3) - BREADTH(x - 0.3), 0.6); m.box((x - 0.26, x + 0.26), sorted((q * (b - 0.075), q * (b + 0.075))), (h, h + 0.035), 'grey', 0.01, Matrix.Rotation(q * a, 4, 'Z'))
            for e in (-0.15, 0.15): m.turned([(0, 0.055), (0.14, 0.05), (0.15, 0.085), (0.18, 0.085), (0.19, 0.05)], (x + e * math.cos(a), q * (b + e * math.sin(a)), h + 0.03), (0, 0, 1), 'grey', 16)
        for x in (9.95, 15.75): b = BREADTH(x) - 0.1; m.turned([(0, 0.05), (0.03, 0.05), (0.05, 0.075), (0.09, 0.075), (0.11, 0.04)], (x - 0.08, q * b, SHEER(x) + LIFT), (0, 0, 1), 'gold', 14); m.turned([(0, 0.05), (0.03, 0.05), (0.05, 0.075), (0.09, 0.075), (0.11, 0.04)], (x + 0.08, q * b, SHEER(x) + LIFT), (0, 0, 1), 'gold', 14)  # brass fairleads

ROOF = lambda x: 3.96 + (x - 5) * 0.028
HALF = lambda z: 1.83 - 0.05 * min(1, max(0, (z - 1.9) / 1.0)) - 0.13 * max(0, (z - 2.9) / 1.2)  # half the house's breadth: a slight lean, more above the lockers
FEET = lambda x: 1.82 + max(0, x - 3) * 0.0215
def wall(x, z, o=0.0): return V((x, HALF(z) + o, z))
def crown(x, u): return V((x, u * 1.42, ROOF(x) + 0.1 + 0.02 * (1 - u * u)))

def house(m):
    for q in (1, -1):
        W = lambda x, z, o=0.0: (lambda p: (p.x, p.y * q, p.z))(wall(x, z, o)); rect = lambda a, b, c, d, o=0.0: [W(b, c, o), W(a, c, o), W(a, d, o), W(b, d, o)] if q > 0 else [W(a, c, o), W(b, c, o), W(b, d, o), W(a, d, o)]
        # the blue foot of the house, down to the side deck, then the yellow side; the open bay is left out of it
        xs = [2.16, 2.9, 3.6, 4.55, 5.5, 6.72, 7.74, 9, 10, 11.1, 11.3]; m.sheet([[W(x, (deck(x, 1.8) - 0.03 if x > 4 else ZA - 0.05) + (FEET(x) - (deck(x, 1.8) - 0.03 if x > 4 else ZA - 0.05)) * k) for k in (0, 0.5, 1)] for x in xs], 'coam', smooth=False)
        fr = lambda k: 11.15 + 0.4 * max(0, (k - 0.5) / 0.5); bk = lambda k: 4.55 + 0.4 * max(0, (k - 0.51) / 0.49); hs = [0, 0.02, 0.27, 0.32, 0.51, 0.75, 1]
        def pt(u, k): x = bk(k) + (fr(k) - bk(k)) * u; return W(x, FEET(x) + (ROOF(x) - 0.03 - FEET(x)) * k)
        us = [0, 0.15, (6.72 - 4.55) / 6.6, (7.74 - 4.55) / 6.6, 0.65, 0.85, 1]; m.sheet([[pt(u, k) for k in hs] for u in us], 'yellow', smooth=False, face=lambda i, j: None if i == 2 and j == 1 else 'yellow')
        a, b, c, d = 6.72, 7.74, 1.93, 2.52; y = HALF(2.2); m.box((a - 0.05, b + 0.05), sorted((q * (y - 0.42), q * (y - 0.36))), (c - 0.05, d + 0.1), 'yellow', 0); [m.box((x - 0.03, x), sorted((q * (y - 0.4), q * y)), (c, d + 0.05), 'yellow', 0) for x in (a, b + 0.03)]; [m.box((a, b), sorted((q * (y - 0.4), q * (y - 0.005))), (z - 0.02, z), 'yellow', 0) for z in (c, d + 0.02)]
        m.tube([(6.95, q * (y - 0.18), c), (6.95, q * (y - 0.18), d)], 0.045, 'white', 10); m.tube(mitre([(7.12, q * (y - 0.2), c), (7.12, q * (y - 0.2), c + 0.35), (7.35, q * (y - 0.2), c + 0.35)], 0.08), 0.03, 'steel', 10); m.turned([(-0.03, 0.09), (0.03, 0.09)], (7.35, q * (y - 0.15), c + 0.35), (0, 1, 0), 'red', 16); [m.beam((x, q * (y - 0.12), c + 0.12), (x, q * (y - 0.12), c + 0.42), 0.05, 0.03, 'yellow') for x in (7.5, 7.6)]
        # panels riveted along the foot, red flaps on them, each over four square holes
        for a, b in ((4.95 + 0.6, 6.72), (7.74, 9.45), (9.45, 11.0)):
            z0, z1 = FEET(a) + 0.02, FEET(a) + 0.62; m.sheet([[W(x, z, 0.008) for z in (z0, z1)] for x in np.linspace(a, b, 6)], 'yellow', 0.004, smooth=False); [stud(m, W(x, z, 0.01), (0, q, 0), 0.008, 'gold') for x in np.arange(a + 0.03, b, 0.075) for z in (z0 + 0.03, z1 - 0.03)]; [stud(m, W(x, z, 0.01), (0, q, 0), 0.008, 'gold') for z in np.arange(z0 + 0.08, z1, 0.075) for x in (a + 0.03, b - 0.03)]
        for px in (642, 705, 744, 901, 965, 1003, 1195):
            x = P(1668 - (px - 637) * 1.284, 0)[0]; z = FEET(x); flat(m, lambda u, v: wall(u, v, 0.03 + (0.012 if v < z + 0.35 else 0)), (x - 0.11, x + 0.11), (z + 0.31, z + 0.55), 'red', q); m.tube([W(x - 0.08, z + 0.555, 0.035), W(x + 0.08, z + 0.555, 0.035)], 0.012, 'dark', 6)
            for dx in (-0.1, 0.015):
                for dz in (0.06, 0.17): flat(m, lambda u, v: wall(u, v, 0.0135), (x + dx, x + dx + 0.085), (z + dz, z + dz + 0.085), 'hole', q)
        x = 6.55; m.box((x - 0.1, x + 0.1), sorted((W(x, 2.1)[1], W(x, 2.1, 0.03)[1])), (FEET(x) + 0.12, FEET(x) + 0.34), 'red', 0.01); flat(m, lambda u, v: wall(u, v, 0.033), (x - 0.045, x + 0.045), (FEET(x) + 0.19, FEET(x) + 0.27), 'white', q)
        flat(m, lambda u, v: wall(u, v, 0.004), (4.72, 4.92), (FEET(4.8) + 0.08, FEET(4.8) + 0.6), 'hole', q); m.beam(W(5.2, FEET(5) - 0.13, 0.03), W(8.6, FEET(8) - 0.17, 0.03), 0.045, 0.045, 'grey'); m.turned([(0, 0.07), (0.05, 0.07), (0.06, 0.05)], W(8.7, FEET(8.7) - 0.42), (0, q, 0), 'black', 16); m.box((11.2 - 0.07, 11.2 + 0.07), sorted((W(11.1, 1.8)[1], W(11.1, 1.8, 0.015)[1])), (1.72, 1.86), 'white', 0.004)
        # windows: the foremost cut to the slope, a blind box over it; one alone; a pair; two tall ones aft
        top, sill = 3.71, 3.29; c4 = lambda a, b, z0=sill, z1=top, e=0.0, f=0.0: [W(b + e, z0), W(a, z0), W(a, z1), W(b + f, z1)] if q > 0 else [W(a, z0), W(b + e, z0), W(b + f, z1), W(a, z1)]
        window(m, c4(10.86, 11.16, e=0.0, f=0.12), 0.09); window(m, c4(10.17, 10.5), 0.09)
        for a in (9.35, 8.79): window(m, c4(a, a + 0.36), 0.09)
        for px in (1063, 958): a = P(px, 0)[0]; window(m, c4(a, a + 0.33, 3.05, 3.66), 0.1)
        s, e = V(W(10.8, 3.86, 0.05)), V(W(11.3, 3.86, 0.05)); m.beam(s, e, 0.13, 0.12, 'white', round=0.02); m.turned([(0, 0.05), (0.04, 0.05), (0.05, 0.03)], W(8.15, 3.8), (0, q, 0), 'alloy', 14)
        p = V(W(5.35, 3.86, 0.05)); m.turned([(-0.08, 0.03), (-0.06, 0.07), (0.05, 0.085), (0.06, 0.08)], p + V((0, q * 0.08, 0.02)), (-0.4, q, -0.5), 'jet', 18); m.tube([p, p + V((0, q * 0.08, 0.02))], 0.02, 'jet', 8)
        # the roof's bevelled edge
        m.sheet([[W(x, ROOF(x) - 0.03), (x, q * (HALF(4) - 0.04), ROOF(x) + 0.05), both([crown(min(x, 11.2), 1)], q)[0]] for x in (4.95, 6, 7, 8, 9, 10, 11, 11.55)], 'yellow', smooth=False)
    # the trunk ahead of the windows: eight sided, its lid sloping up to them, three hatches let into it
    foot = [(11.15, 1.78), (12.05, 1.42), (12.52, 0.85)]; ring = lambda f: [V((x, -y, f(x))) for x, y in foot] + [V((x, y, f(x))) for x, y in foot[::-1]]; lo = ring(lambda x: deck(x, 1.2) - 0.04); mid = ring(FEET); lid = lambda x: 2.98 - max(0, x - 11.2) * 0.19; hi = ring(lid)
    m.sheet([lo, mid], 'coam', smooth=False); m.sheet([mid, hi], 'yellow', smooth=False)
    m.sheet([[V((x, u * y, lid(x) + 0.05 * (1 - u * u) * (x < 12.5))) for u in np.linspace(-1, 1, 11)] for x, y in foot], 'yellow', smooth=False)
    for y in (-0.62, 0, 0.62):
        x = 12.2; m.turned([(0, 0.17), (0.02, 0.17), (0.026, 0.14)], (x - abs(y) * 0.25, y, lid(x - abs(y) * 0.25) + 0.045), (0.18, 0, 1), 'yellow', 24); m.tube([(x - abs(y) * 0.25 + 0.09 * math.cos(a), y + 0.09 * math.sin(a), lid(x - abs(y) * 0.25) + 0.1) for a in np.linspace(0, 6.283, 17)], 0.008, 'alloy', 6)
        for dy in (-0.26, 0.26): m.box((x - 0.28, x - 0.22), (y + dy - 0.02, y + dy + 0.02), (lid(x) + 0.06, lid(x) + 0.12), 'jet', 0.004)
    # the front: five panes that lean out under a brow
    tier = lambda pts, z: [V((x, -y, z)) for x, y in pts[::-1]] + [V((x, y, z)) for x, y in pts]
    base, sill, head, brow = tier([(11.93, 0.56), (11.62, 1.2), (11.15, 1.78)], 2.94), tier([(11.86, 0.56), (11.58, 1.2), (11.15, 1.76)], 3.14), tier([(12.1, 0.56), (11.86, 1.2), (11.48, 1.64)], 4.0), tier([(12.14, 0.56), (11.9, 1.2), (11.55, 1.63)], 4.12)
    for a, b in ((base, sill), (sill, head), (head, brow)): m.sheet([a, b], 'yellow', smooth=False)
    for k in range(5):
        a, b, c, d = sill[k], sill[k + 1], head[k + 1], head[k]; at = lambda s, t: a.lerp(b, s).lerp(d.lerp(c, s), t); w = window(m, [at(0.1, 0.12), at(0.9, 0.12), at(0.9, 0.9), at(0.1, 0.9)], 0.09, lift=0.01)[0]
        p, r = at(0.0, 1.05) + w * 0.06, at(1.0, 1.05) + w * 0.06; m.beam(p, r, 0.13, 0.12, 'white', up=(0, 0, 1), round=0.02); m.tube([at(0.72, 0.95) + w * 0.05, at(0.66, 0.3) + w * 0.035], 0.009, 'black', 6); m.beam(at(0.66, 0.72) + w * 0.032, at(0.66, 0.16) + w * 0.03, 0.012, 0.022, 'black')
    cf = [crown(11.2, u) for u in (-1, -0.45, 0.45, 1)]; m.sheet([[brow[0], cf[0]], [brow[1], cf[0].lerp(cf[1], 0.4)], [brow[2], cf[1]], [brow[3], cf[2]], [brow[4], cf[3].lerp(cf[2], 0.4)], [brow[5], cf[3]]], 'yellow', smooth=False)
    m.sheet([[crown(x, u) for u in np.linspace(-1, 1, 13)] for x in (4.95, 6, 7, 8, 9.3, 11.2)], 'yellow'); m.sheet([[(x, y, ROOF(x) + 0.112) for y in (0.9, 1.38)] for x in (5.0, 7, 8.9)], 'deck', smooth=False)

def stern(m):  # the open well between two lockers, the door at the back of it, steps up to port, the crane to starboard
    W, X0, zr = 0.74, 5.3, lambda x: ROOF(x) + 0.1; m.box((X0, X0 + 0.05), (-W - 0.35, W + 0.2), (ZA - 0.05, zr(X0) - 0.02), 'yellow', 0.004); m.sheet([[(x, y, zr(x) - 0.07) for y in (-W, W)] for x in (X0, 4.95)], 'yellow', smooth=False)
    d = lambda y, h, o=0.0: V((X0 - o, y, ZA + h)); m.slab([d(y, h) for y, h in ((0.12, 0.13), (-0.5, 0.13), (-0.56, 0.19), (-0.56, 1.86), (-0.5, 1.92), (0.12, 1.92), (0.18, 1.86), (0.18, 0.19))], (-0.05, 0, 0), 'yellow', 0.012)
    for h in (0.33, 0.85, 1.36): window(m, [d(0.02, h, 0.05), d(-0.32, h, 0.05), d(-0.32, h + 0.33, 0.05), d(0.02, h + 0.33, 0.05)], 0.02, 0.03, 'dark', 9, 'yellow')
    m.box((X0 - 0.054, X0 - 0.05), (-0.3, 0.02), (ZA + 1.24, ZA + 1.32), 'blue', 0); window(m, [d(0.72, 1.12), d(0.32, 1.12), d(0.32, 1.7), d(0.72, 1.7)], 0.09); window(m, [d(-0.68, 1.12), d(-0.98, 1.12), d(-0.98, 1.7), d(-0.68, 1.7)], 0.09)
    m.tube(mitre([d(0.66, 0.86), d(0.66, 0.86, 0.06), d(0.26, 0.86, 0.06), d(0.26, 0.86)], 0.04), 0.013, 'yellow', 8); [m.turned([(0, 0.03), (0.08, 0.03)], d(-0.56, h, 0.05), (0, 0, 1), 'steel', 10) for h in (0.35, 0.95, 1.6)]
    m.turned([(0, 0.27), (0.02, 0.3), (0.5, 0.33), (0.52, 0.34), (0.55, 0.32), (0.56, 0.05)], (4.85, 0.36, ZA + 0.02), (0, 0, 1), 'redcloth', 28); m.tube([(4.85 + 0.31 * math.cos(a), 0.36 + 0.31 * math.sin(a), ZA + 0.42) for a in np.linspace(0, 6.283, 25)], 0.01, 'dark', 6)
    m.turned([(0, 0.035), (0.35, 0.035), (0.38, 0.02), (0.44, 0.02)], d(0.58, 0.5, 0.07), (0, 0, 1), 'red', 12); m.turned([(0, 0.12), (0.45, 0.1), (0.62, 0.06), (0.64, 0.02)], (3.9, -0.52, ZA + 0.02), (0, 0, 1), 'yellowcloth', 16)
    for q in (1, -1):
        a, b = W, HALF(2.6); top = lambda x: 2.84 + (x - 2.32) * 0.085; lk = [(4.95, 3.06), (2.42, top(2.42)), (2.16, 2.6), (2.16, 1.8)]
        m.sheet([[V((x, y * q, z)) for x, z in lk] for y in (a, b)], 'yellow', smooth=False); out = lambda x, z: V((x, HALF(z) * q, z))
        m.sheet([[out(x, z), out(x, max(1.8, FEET(x)))] for x, z in ((4.62, 3.03),) + tuple(lk[1:3])], 'yellow', smooth=False); m.sheet([[V((x, a * q, z)), V((x, a * q, ZA - 0.03))] for x, z in ((5.3, 3.08),) + tuple(lk[1:3])], 'yellow', smooth=False)
        m.sheet([[V((x, y * q, z)) for x, z in ((4.545, 2.9), (4.945, ROOF(4.95) - 0.02), (4.95, zr(4.95)))] for y in (W, 1.42)] + [[V((x, (HALF(z) + 0.004) * q, z)) for x, z in ((4.545, 2.9), (4.945, ROOF(4.95) - 0.02))] + [V((4.95, 1.42 * q, zr(4.95)))]], 'yellow', smooth=False); m.slab([(x, q * (W + 0.004), z) for x, z in ((X0, ZA), (4.5, ZA), (4.5, 3.0), (4.95, zr(5)), (X0, zr(5)))], (0, q * 0.04, 0), 'yellow', 0)
        # rivets round the lockers' ends and doors, a step rail, dark scuppers, a rail along the top
        e = lambda t: V((2.42 - 0.26 * t, 0, top(2.42) + (2.6 - top(2.42)) * t)); en = V((-0.5, 0, 0.6)).normalized()
        for y in np.arange(a + 0.06, b - 0.02, 0.07): stud(m, e(0.12) + V((0, q * y, 0)), en, 0.011, 'gold'); stud(m, (2.155, q * y, 2.12), (-1, 0, 0), 0.011, 'gold')
        for z in np.arange(2.0, 2.56, 0.07): [stud(m, (2.155, q * y, z), (-1, 0, 0), 0.011, 'gold') for y in (a + 0.06, b - 0.05)]
        for y in (a + 0.22, a + 0.5, a + 0.78): m.tube(mitre([(2.15, q * y, 2.32), (2.03, q * y, 2.28), (2.03, q * y, ZA + 0.03)], 0.06), 0.014, 'yellow', 8)
        for z in (2.28, 2.1): m.tube([(2.03, q * (a + 0.22), z), (2.03, q * (a + 0.78), z)], 0.014, 'yellow', 8)
        m.box((2.145, 2.165), sorted((q * (a + 0.1), q * (b - 0.12))), (ZA + 0.02, ZA + 0.15), 'dark', 0.004); m.turned([(0, 0.035), (0.3, 0.035), (0.33, 0.015)], (2.1, q * (a + 0.4), ZA + 0.06), (0, 0, 1), 'red', 12); m.sheet([[out(x, z) + V((0, q * 0.004, 0)) for z in (1.85, 1.98)] for x in (2.24, 2.6)], 'dark', smooth=False)
        for x0, x1 in ((2.75, 3.5),):
            for x in np.arange(x0, x1 + 0.01, 0.075): [stud(m, (x, q * (HALF(z) + 0.002), z), (0, q, 0), 0.01, 'gold') for z in (1.9, 2.52)]; [stud(m, (x, q * (a - 0.002), z), (0, -q, 0), 0.01, 'gold') for z in (1.98, 2.66)]
            for z in np.arange(1.97, 2.5, 0.075): [stud(m, (x, q * (HALF(z) + 0.002), z), (0, q, 0), 0.01, 'gold') for x in (x0, x1)]; [stud(m, (x, q * (a - 0.002), z + 0.08), (0, -q, 0), 0.01, 'gold') for x in (x0, x1)]
        r = [(4.4, q * (b - 0.09), top(4.4) + 0.09), (2.5, q * (b - 0.09), top(2.5) + 0.09), (2.5, q * (a + 0.08), top(2.5) + 0.09), (3.6, q * (a + 0.08), top(3.6) + 0.09)]; m.tube(mitre(r, 0.1, 5), 0.014, 'yellow', 8); [m.tube([(x, y, top(x)), (x, y, top(x) + 0.09)], 0.011, 'yellow', 6) for x, y in ((4.3, q * (b - 0.09)), (3.6, q * (b - 0.09)), (2.9, q * (b - 0.09)), (2.5, q * 1.3), (3.0, q * (a + 0.08)), (3.55, q * (a + 0.08)))]
        # a raft in its white shell, strapped down
        x0, x1, y0, y1, zc = 2.68, 3.5, 0.98, 1.6, top(3.0) + 0.07; m.box((x0, x1), sorted((q * y0, q * y1)), (zc, zc + 0.2), 'shell', 0.06, steps=3); m.box((x0 + 0.005, x1 - 0.005), sorted((q * (y0 + 0.005), q * (y1 - 0.005))), (zc + 0.21, zc + 0.42), 'shell', 0.06, steps=3); m.box((x0 - 0.004, x1 + 0.004), sorted((q * (y0 - 0.004), q * (y1 + 0.004))), (zc + 0.19, zc + 0.215), 'black', 0.003)
        for y in (y0 + 0.02, y1 - 0.02): m.box((x0 - 0.08, x1 + 0.08), sorted((q * (y - 0.03), q * (y + 0.03))), (zc - 0.06, zc - 0.005), 'yellow', 0.01)
        ym = (y0 + y1) / 2; xm = (x0 + x1) / 2; m.sheet([[(x, q * (ym + w), z) for w in (-0.025, 0.025)] for x, z in ((x0 - 0.008, zc - 0.03), (x0 - 0.008, zc + 0.37), (x0 + 0.05, zc + 0.43), (x1 - 0.05, zc + 0.43), (x1 + 0.008, zc + 0.37), (x1 + 0.008, zc - 0.03))], 'strap', 0.004, smooth=False); m.sheet([[(xm + w, q * y, z) for w in (-0.025, 0.025)] for y, z in ((y0 - 0.008, zc - 0.03), (y0 - 0.008, zc + 0.37), (y0 + 0.05, zc + 0.432), (y1 - 0.05, zc + 0.432), (y1 + 0.008, zc + 0.37), (y1 + 0.008, zc - 0.03))], 'strap', 0.004, smooth=False)
    # the steps, let into the port side, with black treads; three more down to the deck of the well; the platform between them
    for k in range(5): t = (k + 0.5) / 5; x, h = 4.42 + 0.5 * t, 3.05 + (zr(5) - 3.05) * t; m.box((x - 0.1, x + 0.16), (0.86, 1.36), (h, h + 0.03), 'deck', 0.006); m.box((x + 0.12, x + 0.16), (0.86, 1.36), (h, h + 0.22), 'yellow', 0)
    for y in (0.82, 1.38): m.slab([(4.25, y, 3.04), (4.5, y, 3.04), (5.0, y, zr(5) + 0.01), (4.78, y, zr(5) + 0.01)], (0, 0.03, 0), 'yellow', 0.004)
    m.box((3.72, 4.36), (0.76, 1.5), (top(4.05) + 0.004, top(4.05) + 0.03), 'deck', 0.004); [m.box((3.9, 4.3), (0.6, 0.76), (ZA + h, ZA + h + 0.03), 'deck', 0.005) for h in (0.24, 0.5, 0.76)]; [m.box((x - 0.02, x + 0.02), (0.57, 0.76), (ZA, ZA + 1.02), 'yellow', 0.01) for x in (3.88, 4.32)]
    # the crane: a round foot, a boxed post that leans forward, a square jib laid along the roof
    y = -1.22; m.turned([(0, 0.3), (0.04, 0.3), (0.06, 0.22), (0.42, 0.22), (0.45, 0.19)], (4.32, y, 3.0), (0, 0, 1), 'yellow', 28); [m.slab([(4.32 + 0.2 * math.cos(a), y + 0.2 * math.sin(a), 3.03), (4.32 + 0.3 * math.cos(a), y + 0.3 * math.sin(a), 3.03), (4.32 + 0.2 * math.cos(a), y + 0.2 * math.sin(a), 3.25)], (0.012 * math.sin(a), -0.012 * math.cos(a), 0), 'yellow', 0) for a in np.arange(0, 6.2, 0.785)]
    def arm(a, b, w, h0, h1): u = (b - a).normalized(); u = V((-u.z, 0, u.x)); o = V((0, -w / 2, 0)); m.slab([a + u * h0 / 2 + o, b + u * h1 / 2 + o, b - u * h1 / 2 + o, a - u * h0 / 2 + o], (0, w, 0), 'yellow', 0.012)
    a, b, c = V((4.34, y, 3.35)), V((4.98, y, 4.62)), V((7.7, y + 0.1, 4.6)); arm(a, b + (b - a).normalized() * 0.1, 0.3, 0.42, 0.24); arm(b + V((0.05, 0, 0)), c, 0.22, 0.24, 0.2); m.tube([a.lerp(b, 0.6) + V((0.2, 0, 0)), b.lerp(c, 0.28) + V((0, 0, -0.1))], 0.04, 'steel', 12); m.tube([b.lerp(c, 0.2) + V((0, 0, -0.17)), b.lerp(c, 0.42) + V((0, 0, -0.15))], 0.028, 'steel', 10); [m.box((x - 0.05, x + 0.05), (y + dy - 0.02, y + dy + 0.02), (ROOF(7) + 0.1, 4.52), 'yellow', 0.006) for x in (7.35, 7.55) for dy in (-0.1, 0.24)]
    m.slab([(4.55, -1.0, 3.0), (5.0, -1.0, zr(5)), (5.0, -1.5, zr(5)), (4.55, -1.5, 3.0)], (0.02, 0, -0.01), 'yellow', 0)

def boat(m):  # the inflatable on her cradle, uncovered: grey tubes with red tops, a transom of red ply, the outboard tipped up over the stern
    x0, y0, z0 = 5.55, 0.02, ROOF(6.5) + 0.52; L_, w, r = 3.1, 0.52, 0.235; path = lambda q: [(x0 - 0.1 + t * (L_ - 0.62), y0 + q * w, z0 + 0.015 * t) for t in np.linspace(0, 1, 10)] + [(x0 - 0.1 + L_ - 0.62 + 0.62 * math.sin(a), y0 + q * w * math.cos(a), z0 + 0.015 + 0.16 * math.sin(a)) for a in np.linspace(0.15, 1.57, 12)]
    for q in (1, -1):
        p = path(q); rr = [0.03, 0.12, 0.19] + [r] * (len(p) + 0); m.tube([(x0 - 0.52, y0 + q * w, z0), (x0 - 0.36, y0 + q * w, z0), (x0 - 0.22, y0 + q * w, z0)] + p, rr, 'hypalon', 20)
        m.sheet([[V(a) + V((0, q * 0.0 + (r + 0.004) * math.cos(g), (r + 0.004) * math.sin(g))) for g in np.linspace(0.75, 2.4, 9)] for a in p[1:10]], 'cover'); m.tube([V(a) + V((0, q * (r + 0.02), 0.03 - 0.03 * (i % 2))) for i, a in enumerate(p[:11])], 0.009, 'rope', 6)
        for x in (x0 + 0.35, x0 + 1.75): m.box((x - 0.14, x + 0.14), sorted((q * 0.24, q * 0.62)), (ROOF(x) + 0.1, z0 - 0.17), 'yellow', 0.03)
    m.sheet([[(x, y0 + u * w * 0.85, z0 - 0.12 + 0.05 * (x - x0 > 2.3)) for u in np.linspace(-1, 1, 5)] for x in np.linspace(x0, x0 + 2.7, 6)], 'dark'); m.box((x0 - 0.02, x0 + 0.03), (y0 - w + 0.12, y0 + w - 0.12), (z0 - 0.2, z0 + 0.2), 'cover', 0.01)
    n = 14; m.sheet([[(x0 + 1.55 + 1.45 * i / n, y0 + u * (0.62 if i < 9 else 0.62 - 0.045 * (i - 9) ** 1.4), z0 + 0.2 + 0.13 * (1 - u * u) * (0.5 + 0.5 * math.sin(i * 1.3 + u * 2)) + 0.05) for u in np.linspace(-1, 1, 11)] for i in range(n + 1)], 'cover', 0.006); m.box((x0 + 0.75, x0 + 1.25), (y0 - 0.22, y0 + 0.24), (z0 + 0.02, z0 + 0.24), 'shell', 0.03)
    # the outboard: cowl, leg, propeller
    a = V((x0 - 0.13, y0 + 0.02, z0 + 0.26)); m.box((a.x - 0.24, a.x + 0.14), (a.y - 0.13, a.y + 0.13), (a.z + 0.1, a.z + 0.48), 'jet', 0.11, steps=4); [m.box((a.x - 0.13, a.x + 0.04), sorted((a.y + q * 0.12, a.y + q * 0.133)), (a.z + 0.26, a.z + 0.32), 'red', 0.0) for q in (1, -1)]; m.box((a.x - 0.12, a.x + 0.05), (a.y - 0.06, a.y + 0.06), (a.z - 0.42, a.z + 0.12), 'jet', 0.03); m.slab([(a.x - 0.2, a.y - 0.015, a.z - 0.4), (a.x + 0.06, a.y - 0.015, a.z - 0.4), (a.x + 0.02, a.y - 0.015, a.z - 0.72), (a.x - 0.08, a.y - 0.015, a.z - 0.74)], (0, 0.03, 0), 'jet', 0.004); m.turned([(-0.14, 0.02), (-0.08, 0.05), (0.12, 0.045), (0.18, 0.01)], a + V((-0.06, 0, -0.56)), (1, 0, 0), 'jet', 14)
    for k in range(3): g = k * 2.094 + 0.4; c = a + V((-0.18, 0, -0.56)); d = V((0, math.cos(g), math.sin(g))); m.turned([(0, 0.055), (0.012, 0.05)], c + d * 0.085, (1, d.y * 0.4, d.z * 0.4), 'white', 14)
    pipe = lambda pts, rr=0.021: m.tube(mitre(pts, 0.14, 5), rr, 'whitepipe', 10); hi = 1.0; f = lambda x: ROOF(x) + 0.11
    for y in (1.4, 0.8):  # the rails to port and down the steps
        pipe([(8.95, y, f(8.95) + hi), (4.95, y, f(4.95) + hi), (4.0, y, 3.86)] + ([(3.42, y, 3.86), (3.42, 0.95, 3.86), (3.62, 0.8, 3.86), (3.62, 0.8, 2.98)] if y > 1 else [(4.0, y, 2.98)])); pipe([(8.95, y, f(8.95) + 0.5), (5.1, y, f(5) + 0.5), (4.35, y, 3.42)] + ([(3.42, y, 3.42), (3.42, 0.95, 3.42), (3.62, 0.8, 3.42)] if y > 1 else [(4.0, y, 3.1)]))
        for x in (5.05, 6.3, 7.5, 8.6): m.tube([(x, y, f(x)), (x, y, f(x) + hi)], 0.019, 'whitepipe', 8); m.turned([(0, 0.05), (0.015, 0.05), (0.02, 0.025)], (x, y, f(x)), (0, 0, 1), 'whitepipe', 12)
        m.tube([(4.0, y, 3.0), (4.0, y, 3.86)], 0.019, 'whitepipe', 8)
    pipe([(8.85, 0.8, f(9)), (8.85, 0.8, f(9) + hi), (8.85, -0.75, f(9) + hi), (8.95, -1.1, f(9) + 0.5), (8.95, -1.1, f(9))]); pipe([(8.85, 0.8, f(9) + 0.5), (8.85, -0.75, f(9) + 0.5), (8.95, -1.1, f(9) + 0.5)]); m.tube(mitre([(5.4, -1.38, f(5)), (5.4, -1.38, f(5) + 0.12), (8.7, -1.38, f(8.7) + 0.12), (8.7, -1.38, f(8.7))], 0.08), 0.012, 'yellow', 8); m.turned([(0, 0.15), (0.14, 0.15), (0.16, 0.12), (0.17, 0.02)], (4.05, 1.62, 3.0), (0, 0, 1), 'red', 20)

def bridge(m):  # the upper steering position: eight sided, green inside, its clear screen held by a row of posts
    zb = lambda x: ROOF(min(x, 11.9)) + (0.08 if x < 11 else 0.02); z1 = lambda x: 5.09 + (x - 9.17) * 0.095; lo2 = [(8.95, 1.44), (11.5, 1.42), (11.86, 0.9), (12.0, 0.5)]; hi2 = [(9.12, 1.18), (10.85, 1.16), (11.28, 0.72), (11.4, 0.42)]
    ring = lambda p, f: [V((x, -y, f(x))) for x, y in p] + [V((x, y, f(x))) for x, y in p[::-1]]; lo, hi = ring(lo2, zb), ring(hi2, z1); m.sheet([lo, hi], 'yellow', smooth=False)
    inn = [V((p.x - 0.05 * (p.x > 10), p.y * 0.95, p.z)) for p in hi]; bot = [V((p.x - 0.1 * (p.x > 10), p.y * 0.94, 4.2)) for p in hi]; m.sheet([hi, inn], 'yellow', smooth=False); m.sheet([inn, bot], 'green', smooth=False); m.sheet([[(x, y, 4.22) for y in (-1.12, 1.12)] for x in (8.95, 11.2)], 'deck', smooth=False)
    for q in (1, -1): m.slab([(8.95, q * 1.44, zb(8.95)), (9.12, q * 1.18, z1(9.12)), (9.12, q * 0.82, z1(9.12)), (8.95, q * 0.82, zb(8.95))], (0.05, 0, 0), 'yellow', 0)
    # the screen: clear plastic between yellow posts, its glass drawn as a pale edge only
    for a, b in zip(hi, hi[1:]):
        n = max(1, round((b - a).length / 0.5))
        for k in range(n + 1): p = a.lerp(b, k / n); o = V((p.x - 10, p.y * 0.7, 0)).normalized() * 0.07; m.beam(p + V((0, 0, -0.1)), p + o + V((0, 0, 0.3)), 0.06, 0.014, 'yellow', up=(o.x, o.y, 0.01))
        o0, o1 = [V((p.x - 10, p.y * 0.7, 0)).normalized() * 0.065 + V((0, 0, 0.27)) for p in (a, b)]; m.tube([a + o0, b + o1], 0.006, 'shell', 5)
    m.box((10.75, 11.1), (-0.92, 0.92), (4.25, 5.08), 'green', 0.04); m.slab([(10.72, -0.85, 4.86), (10.72, 0.85, 4.86), (10.98, 0.85, 5.2), (10.98, -0.85, 5.2)], (0.03, 0, 0.0), 'jet', 0.01); m.turned([(-0.02, 0.2), (0.0, 0.215), (0.02, 0.2)], (10.55, -0.35, 4.98), (1, 0, 0.5), 'jet', 24)
    for y in (-0.42, 0.42): m.box((9.75, 9.85), (y - 0.3, y + 0.3), (4.78, 5.42), 'jet', 0.04); m.box((9.8, 10.2), (y - 0.26, y + 0.26), (4.68, 4.8), 'jet', 0.03); m.tube([(10, y, 4.2), (10, y, 4.7)], 0.05, 'whitepipe')
    pipe = lambda pts: m.tube(mitre(pts, 0.1, 5), 0.018, 'whitepipe', 8); pipe([(9.68, -0.75, 4.25), (9.68, -0.75, 5.48), (9.68, 0.75, 5.48), (9.68, 0.75, 4.25)]); [pipe([(9.68, y, 4.8), (9.68, y, 5.48)]) for y in (-0.12, 0.12)]; pipe([(9.68, -0.75, 5.05), (9.68, 0.75, 5.05)])
    for q in (1, -1):  # a slot for the side light, a louvre in a rounded hood, the whip aerial's foot, a horn
        ch = lambda x, z, o=0.0: (lambda t: V((x, q * (1.43 - 0.26 * t + o), z)))((z - zb(x)) / (z1(x) - zb(x))); a, b = ch(9.98, 4.74, 0.02), ch(10.72, 4.76, 0.02); m.beam(a, b, 0.1, 0.15, 'dark'); m.turned([(-0.055, 0.05), (0.055, 0.05)], a.lerp(b, 0.85) + V((0, q * 0.03, 0)), (0, 0, 1), 'port' if q > 0 else 'starboard', 12)
        hood = [ch(10.35 + 0.36 * math.cos(t), 4.21 + 0.24 * math.sin(t) ** 0.6, 0.012) for t in np.linspace(0.02, 3.12, 14)]; m.slab(hood, (0, q * 0.012, 0), 'dark', 0); m.tube(hood, 0.014, 'yellow', 6); [m.beam(ch(10.35 - 0.3 + k * 0.1, 4.22, 0.03), ch(10.35 - 0.3 + k * 0.1, 4.36, 0.03), 0.012, 0.01, 'yellow') for k in range(7)]
        f = ch(9.55, 4.6, 0.0); m.turned([(0, 0.1), (0.03, 0.1), (0.05, 0.07)], f, (0, q, 0.2), 'white', 20); f = f + V((0, q * 0.08, 0)); t = V((9.2, q * 1.72, 8.9)); j = f.lerp(t, 0.42); m.turned([(0, 0.06), (0.1, 0.05), (0.14, 0.03)], f, (0, 0, 1), 'black', 12); m.tube([f, j], 0.02, 'black', 8); m.tube([j, t], [0.012, 0.005], 'white', 6)
        p = V((11.75, q * 0.95, 4.42)); m.turned([(0, 0.02), (0.18, 0.02), (0.26, 0.055), (0.265, 0.03)], p, (1, q * 0.5, 0.05), 'jet', 12)

def flags(m):  # four rods round the head of the mast; the red ensign and the flag of St Piran, hanging
    x, z = 9.02, 8.42; m.tube([(x, -0.2, z), (x, 0.2, z)], 0.018, 'whitepipe', 8); m.tube([(x - 0.2, 0, z), (x + 0.2, 0, z)], 0.018, 'whitepipe', 8)
    for dx, dy in ((0.2, 0), (-0.2, 0), (0, 0.2), (0, -0.2)): m.tube([(x + dx, dy, z - 0.44), (x + dx, dy, z + 0.46)], 0.01, 'whitepipe', 8); m.turned([(-0.03, 0.02), (0.03, 0.02)], (x + dx, dy, z), (0, 0, 1), 'jet', 8)
    def hang(x, y, z, w, h, col): m.sheet([[(x - 0.05 - u * w * 0.42 + 0.03 * math.sin(v * 5 + u * 7), y + 0.09 * math.sin(u * 13 + v * 1.5) * (0.4 + u), z - v * h - u * 0.28 * w - 0.05 * math.sin(u * 5)) for v in np.linspace(0, 1, 13)] for u in np.linspace(0, 1, 19)], 'red', 0.004, face=col)
    hang(8.75, 0.45, 7.0, 0.95, 0.62, lambda i, j: 'red' if i > 8 or j > 5 else 'red' if i == 4 or j == 2 else 'white' if i in (3, 5) or j in (1, 3) else 'ink'); hang(8.8, -0.5, 7.5, 0.42, 0.3, lambda i, j: 'white' if 7 <= i <= 9 or 5 <= j <= 6 else 'jet')
    m.tube([(8.75, 0.45, 6.2), (8.75, 0.45, 7.75)], 0.004, 'rope', 5); m.tube([(8.8, -0.5, 6.2), (8.8, -0.5, 7.75)], 0.004, 'rope', 5)

def rails(m):
    st = [P(px, 0)[0] for px in (1000, 1160, 1340, 1480, 1620)]; fw = [P(px, 0)[0] for px in (1760, 1905, 2050, 2190)]; H = 0.95; wire = []
    for q in (1, -1):
        foot = lambda x: V((x, q * (BREADTH(x) - 0.12), SHEER(x) + LIFT + 0.06)); tops = []
        for x in [4.55] + st + fw: p = foot(x); mat = 'jet' if x > 11.5 else 'grey'; m.turned([(0, 0.05), (0.03, 0.045), (0.06, 0.026), (0.12, 0.022)], p, (0, 0, 1), mat, 12); m.tube([p, p + V((0, 0, H))], 0.019, mat, 8); tops.append(p)
        for x, d in ((st[0], 0.32), (fw[3], -0.32)): p = foot(x); m.tube([p + V((0, 0, H * 0.62)), p + V((d, 0, 0.02))], 0.016, 'grey' if d > 0 else 'jet', 8)
        for k in (H * 0.52, H - 0.02): m.tube([a.lerp(b, t) + V((0, 0, k - 0.035 * math.sin(math.pi * t) * (b - a).length / 1.2)) for a, b in zip(tops, tops[1:]) for t in (0, 0.25, 0.5, 0.75)] + [tops[-1] + V((0, 0, k))], 0.008, 'jet', 6)
        # pipe rails from the foot of the steps round the stern
        e = lambda x, z: V((aft(x, BREADTH(x) - 0.18, 1.6, 2.65), q * (BREADTH(x) - 0.19), z)); low, up = SHEER(4.5) + 0.12, TOP(1.0) + 0.13
        for k, r in ((1, 0.022), (0.5, 0.019)): m.tube(mitre([e(4.55, low + k * H), e(3.95, low + k * H), e(3.3, up + k * H), e(2.4, up + k * H), e(1.4, up + k * H), e(0.5, up + k * H), e(0.12, up + k * H)], 0.18, 5), r, 'grey', 10)
        m.tube([e(4.55, low), e(4.55, low + H)], 0.02, 'grey', 8); m.tube([e(3.95, SHEER(4) + 0.3), e(3.95, low + H)], 0.02, 'grey', 8); [m.tube([e(x, up - 0.01), e(x, up + H)], 0.02, 'grey', 8) for x in (3.3, 2.35, 1.4, 0.5)]
        m.tube(mitre([(0.75, q * 0.95, ZA), (0.75, q * 0.95, ZA + 0.95), (0.75, q * 1.95, ZA + 0.95), (0.75, q * 1.95, ZA)], 0.2, 6), 0.022, 'grey', 10); m.tube([(0.75, q * 0.95, ZA + 0.5), (0.75, q * 1.95, ZA + 0.5)], 0.019, 'grey', 8)
    sr = lambda y, k, o=0.0: V((aft(0, y, 1.6, 2.65) + 0.14 + o, y, TOP(0) + 0.13 + 0.95 * k)); ys = np.linspace(-2.42, 2.42, 21)
    m.tube([sr(y, 1) for y in ys], 0.022, 'grey', 10); [m.tube([sr(y, 0.5) for y in ys if q * y >= 0.95], 0.019, 'grey', 8) for q in (1, -1)]; [m.tube([sr(y, 0), sr(y, 1)], 0.02, 'grey', 8) for y in (-2.42, -1.75, -1.05, -0.35, 0.35, 1.05, 1.75, 2.42)]; m.sheet([[sr(y, 0.0, o) + V((0, 0, dz)) for o, dz in ((-0.09, -0.02), (-0.07, 0.02), (0.08, 0.02), (0.1, -0.04))] for y in np.linspace(-2.4, 2.4, 13)], 'grey', smooth=False)
    for q in (1, -1): m.slab([sr(q * y, k) for y, k in ((1.2, 0.5), (0.74, 0.5), (0.62, 0.38), (0.62, 0.2), (0.74, 0.05), (1.0, 0.05), (1.1, 0.3))], (0.012, 0, 0), 'grey', 0.003)
    m.tube([sr(y, 0.5) for y in np.linspace(-0.76, 0.76, 7)], 0.024, 'grey', 10); m.tube([sr(y, 0.07) for y in np.linspace(-0.76, 0.76, 7)], 0.024, 'grey', 10); buoy(m, sr(-1.7, 0.62, -0.1), (-1, 0, 0), 0.33, 0.075); buoy(m, sr(1.75, 0.62, -0.1), (-1, 0, 0), 0.33, 0.075)
    # what lies on the after deck: two long fenders with blue ends, the orange buoy, the towing post, a scuttle
    for zf, k in ((ZA + 0.2, 0), (ZA + 0.58, 0.05)): c = V((0.62 + k, 0.15, zf)); m.turned([(-0.72, 0.03), (-0.7, 0.1), (-0.62, 0.175), (-0.5, 0.19), (0.5, 0.19), (0.52, 0.19)], c, (0.03, -1, 0), 'fender', 24); m.turned([(0.52, 0.191), (0.62, 0.176), (0.7, 0.1), (0.73, 0.03)], c, (0.03, -1, 0), 'blue', 24); m.tube([c + V((0, 0.72, 0)), sr(0.9, 1)], 0.009, 'rope', 6)
    c = V((0.75, -2.02, ZA + 0.38)); prof = [(-0.34 * math.cos(a), max(0.04, 0.34 * math.sin(a))) for a in np.linspace(0.05, 3.0, 18)]; m.turned(prof, c, (-0.2, 0.3, 1), 'fluo', 30); m.tube([c + V((-0.07, 0.1, 0.32)), sr(-2.2, 1)], 0.01, 'rope', 6)
    x = 2.0; m.box((x - 0.24, x + 0.24), (-0.24, 0.24), (ZA + 0.01, ZA + 0.035), 'grey', 0.008); m.turned([(0, 0.115), (0.72, 0.115), (0.735, 0.1)], (x, 0, ZA + 0.03), (0, 0, 1), 'galv', 24); m.tube([(x, -0.27, ZA + 0.5), (x, 0.27, ZA + 0.5)], 0.035, 'galv', 12); m.box((1.0, 1.7), (-0.38, 0.38), (ZA + 0.015, ZA + 0.05), 'grey', 0.05)
    # the bow: a pulpit of pale pipe that rises to a point over the stem, samson post, capstan under a yellow cover, vents, a hatch, the anchor
    d = lambda x, y, h: (x, y, deck(x, y) + h); g = [d(13.15, 1.35, 0), d(13.15, 1.35, 1.02), d(14.6, 1.05, 1.02), d(16.0, 0.42, 1.04), d(16.5, 0.1, 1.05)]; m.tube(mitre(g + [(a, -b, c) for a, b, c in g[::-1]], 0.16, 5), 0.023, 'grey', 10)
    for q in (1, -1): m.tube(both([d(13.15, 1.35, 0.52), d(15.3, 0.76, 0.56), d(16.45, 0.12, 1.02)], q), 0.019, 'grey', 8); [m.tube(both([d(x, y, 0), d(x, y, 1.02)], q), 0.02, 'grey', 8) for x, y in ((14.0, 1.2), (14.7, 1.02), (15.4, 0.72))]
    x = 15.85; h = deck(x); m.box((x - 0.26, x + 0.26), (-0.24, 0.24), (h - 0.03, h + 0.02), 'grey', 0.01); m.turned([(0, 0.11), (0.62, 0.105), (0.635, 0.12), (0.66, 0.12), (0.67, 0.09)], (x, 0, h), (0, 0, 1), 'galv', 24); m.tube([(x, -0.23, h + 0.36), (x, 0.23, h + 0.36)], 0.038, 'galv', 12)
    m.turned([(0, 0.19), (0.05, 0.18), (0.45, 0.12), (0.7, 0.1), (0.74, 0.06), (0.75, 0.01)], d(14.75, 0.35, 0), (0, 0, 1), 'yellowcloth', 20); m.turned([(0, 0.17), (0.08, 0.16), (0.14, 0.1), (0.36, 0.09), (0.44, 0.13), (0.47, 0.13), (0.5, 0.07)], d(14.75, -0.45, 0), (0, 0, 1), 'jet', 22)
    m.box((13.6, 14.3), (-0.34, 0.34), (deck(14) - 0.02, deck(14) + 0.05), 'grey', 0.1); [m.tube([(13.62 + dx, -0.2 + dy, deck(14) + 0.055), (13.72 + dx, -0.2 + dy, deck(14) + 0.055)], 0.012, 'steel', 6) for dx in (0, 0.55) for dy in (0, 0.4)]
    for q in (1, -1): p = V(d(14.6, q * 0.75, 0)); m.tube(mitre([p, p + V((0, 0, 0.6)), p + V((0.14, 0, 0.6)), p + V((0.14, 0, 0.48))], 0.05), 0.02, 'grey', 8); m.turned([(0, 0.05), (0.13, 0.05), (0.14, 0.03)], p + V((0.14, 0, 0.36)), (0, 0, 1), 'red', 12)
    a = V(d(15.2, 0.62, 0.05)); m.beam(a + V((-0.45, 0.1, 0.02)), a + V((0.45, -0.1, 0.05)), 0.05, 0.07, 'galv'); m.slab([a + V((-0.62, 0.36, 0)), a + V((-0.2, 0.26, 0)), a + V((-0.34, 0.06, 0.02)), a + V((-0.6, -0.12, 0))], (0, 0, 0.025), 'galv', 0.004); x = 16.55; h = deck(x); [m.slab([(x - 0.3, q * 0.13, h - 0.02), (x + 0.24, q * 0.13, h - 0.02), (x + 0.28, q * 0.13, h + 0.1), (x + 0.12, q * 0.13, h + 0.22), (x - 0.12, q * 0.13, h + 0.18)], (0, q * 0.018, 0), 'jet', 0.004) for q in (1, -1)]; m.turned([(-0.12, 0.075), (-0.1, 0.06), (0, 0.045), (0.1, 0.06), (0.12, 0.075)], (x + 0.12, 0, h + 0.13), (0, 1, 0), 'steel', 18)
    c = V((15.9, -1.62, 1.35)); m.turned([(-0.27 * math.cos(a), max(0.03, 0.27 * math.sin(a))) for a in np.linspace(0.05, 3.0, 16)], c, (0, 0.1, 1), 'fluo', 26); m.tube([c + V((0, 0, 0.27)), (15.7, -(BREADTH(15.7) - 0.1), SHEER(15.7) + 0.2)], 0.01, 'rope', 6)  # a buoy over the starboard bow
    for q, mat in ((0.03, 'rope'), (-0.03, 'bluerope')): m.tube(mitre([(15.85, q, deck(15.85) + 0.3), (16.57, q, deck(16.5) + 0.2), (16.78, q, deck(16.5) + 0.17), (17.2 + q, q * 2, 1.2), (17.55 + q * 3, q * 4, 0.1), (17.75 + q * 3, q * 5, -0.7)], 0.12, 5), 0.02, mat, 8)

def fab3():
    m = Model('fab3'); hullwork(m); decks(m); house(m); stern(m); boat(m); bridge(m); flags(m); rails(m)
    slot = m.slot; m.slot = lambda n: slot('whitepipe' if n == 'grey' else n); m.at = Matrix.Translation((1.32, 0, -0.12)); mast(m, lambda px, u: V((X(px), u, 5.0)), dome=False); m.at = Matrix(); m.slot = slot
    look = B.LOOKS(); c, plain = look['clean'], look['plain']; s = look['looks']; yellow = (0.86, 0.62, 0.012)
    def sea(p):  # blue to the water: the photographs show no line there. Red below it, judged
        n, w, b = c((0.008, 0.02, 0.1), 0.18)(p), c((0.72, 0.73, 0.7), 0.35)(p), L.gloss((0.2, 0.03, 0.02), 0.1, 0.3, 0.2, rough=0.55)(p); z = p.sep[2]; f, g = p.ramp(z, -0.064, -0.06), p.ramp(z, 0.9, 0.904); weed = p.m('MULTIPLY', p.ramp(p.m('SUBTRACT', 0.1, p.m('ADD', z, p.m('MULTIPLY', p.noise(4, 6), 0.1))), 0.0, 0.1), 0.5)
        k = p.mix(f, p.mix(weed, p.mix(g, b[0], w[0]), (0.09, 0.085, 0.03)), n[0]); return k, p.lerp(f, 0.5, n[1]), 0.0, p.lerp(f, b[3], n[3])
    s.update({'navy': sea, 'coam': c((0.01, 0.022, 0.11), 0.24), 'yellow': c(yellow, 0.3), 'bottom': L.gloss((0.2, 0.03, 0.02), 0.1, 0.3, 0.2, rough=0.55), 'green': c((0.11, 0.24, 0.07), 0.5), 'whitepipe': c((0.76, 0.77, 0.75), 0.3), 'hole': plain((0.16, 0.1, 0.006), 0.6), 'gold': plain((0.42, 0.26, 0.02), 0.45), 'strap': plain((0.2, 0.012, 0.02), 0.7), 'hypalon': c((0.1, 0.11, 0.125), 0.5), 'fluo': c((0.95, 0.09, 0.01), 0.45, 0.03), 'yellowcloth': L.cloth((0.6, 0.36, 0.02)), 'red': c((0.55, 0.02, 0.025), 0.3, 0.05), 'deck': look['deck']})
    return m.done(s)

VIEWS = {'dad': ((-16.8, -19.9, 1.9), (-16.8 + 14.9, -19.9 + 13.4, 2.95), 53.9), 'side': ((7, -40, 3.0), (8.4, 0, 2.9), 72), 'stern': ((-10, -5, 6.5), (4, 0, 2.6), 40), 'high': ((24, 26, 16), (8, 0, 2.2), 62), 'fore': ((22, 8, 6), (11, 0, 2.4), 42), 'house': ((8, -10, 4), (8, 0, 3), 34)}
if __name__ == '__main__':  # fab3.py [look [views]]
    o = outward(fab3()); print(sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles', o.dimensions)
    if 'look' not in sys.argv: bake(o, int(os.environ.get('SIZE', 4096)))
    else:
        for v in sys.argv[2].split(',') if len(sys.argv) > 2 else VIEWS: e, t, l = VIEWS[v]; picture(o, f'/tmp/s/fab3-{v}.png', e, t, l, 1500, 900, int(os.environ.get('SAMPLES', 12)))
