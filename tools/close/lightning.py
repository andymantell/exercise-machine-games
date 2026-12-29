# Lightning, St Martin's Boat Services' jet boat, as she was from June 2010 to October 2015: a Mainstay "Ribworker" like Cyclone and Hurricane, on whose hull she is drawn (cyclone.py, measured from eight photographs).
# Three photographs were solved together for where they were taken from: her port side in October 2015 and November 2013 (flickr.com/photos/sh_johnson1980/23482975371, 108060546@N06/10760289514) and her starboard
# in June 2010 (seaslater/6198706820). Hurricane's side windows, 12 cm up as hers are, fit all three to a pixel, 1 cm; what is her own is mostly within 3 cm. Her windscreen is two flats that meet in a V.
# Judged: her stern below the rail, the well's floor, the back of the cabin and what is inside it, and what is under water. x runs from the stern to the bow, y to port, 0 is the water.
import sys
ARGS = sys.argv[:]; sys.argv = [ARGS[0], 'hurricane']  # her sister's hull
import cyclone as S
from cyclone import *
sys.argv = ARGS
SANS, UP, AFT, TOP = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', 0.12, 5.27, 2.17
FX = lambda y, z: 8.25 - 0.38 * abs(y) - 0.716 * (z - 1.10)  # her windscreen
def edge(z):  # where it meets the cabin's side
    x = 7.8
    for _ in range(20): x = FX(SW(x, z), z)
    return V((x, SW(x, z), z))

TOE = Curve([4.95, 5.6, 6.55, 7.55, 8.35, 9.1, 9.55, 10.3, 10.6], [1.04, 1.08, 1.105, 1.155, 1.232, 1.328, 1.40, 1.485, 1.51]); SEAM = Curve([4.95, 6.1, 7.7, 8.84, 9.7, 10.4, 10.6], [0.908, 0.93, 1.01, 1.125, 1.265, 1.372, 1.40]); DECK = lambda x: float(TOE(x)) - 0.085  # the top of her toe rail, the foot of the strip that holds her tube to the deck, the deck

def tubes(m):  # as cyclone.py's, but for the black round it: from 10 degrees under the middle to 24 over, in two flat bands
    C, Z, R = S.C, S.Z, S.R; path = [V((x, float(C(x)), float(Z(x)))) for x in np.concatenate([np.linspace(0.95, 8, 40), np.linspace(8.15, 10.82, 26)])]; K, n = 18, 46; lo, hi = -10, 24
    know = [(0.09, 0.09), (0.11, 0.13), (0.35, 0.2), (0.6, 0.27), (0.82, 0.335)]; nose = [(x, float(np.interp(x, *zip(*know)))) for x in np.concatenate([[0.09, 0.11], np.linspace(0.15, 0.93, 22)])]; spine = [(V((x, float(C(max(x, 0.55))), float(Z(max(x, 0.55))) - 0.035 * (0.95 - x))), r) for x, r in nose] + [(p, R - 0.05 * max(0, (p.x - 8.5) / 2.1)) for p in path]
    for q in (1, -1):
        rows = []
        for i, (p, r) in enumerate(spine):
            a, b = spine[max(0, i - 1)][0], spine[min(len(spine) - 1, i + 1)][0]; t = (b - a).normalized(); t = V((0.12, -1, 0.05)).normalized() if i == len(spine) - 1 else t; side = V((-t.y, t.x, 0)).normalized(); up = t.cross(side); side = side if side.y > 0 or i > 80 else -side; up = up if up.z > 0 else -up; row = []; ends = min(1, i / 12) * min(1, (len(spine) - 1 - i) / 7)
            for j in range(n + 1):
                d = lo + (hi - lo) * j / K if j <= K else hi + (lo + 360 - hi) * (j - K) / (n - K); g = math.radians(d); e = 0.0
                if 0 < j < K: e = (0.022 + 0.014 * min(1, abs(d - 9) / 3)) * ends if abs(d - 9) < 3 else 0.036 * ends  # a groove between the two bands
                w = p + (side * math.cos(g) + up * math.sin(g)) * (r + e); row.append((w.x, w.y * q, w.z))
            rows.append(row)
        m.sheet(rows, 'tube', face=lambda i, j: 'rubber' if j < K else 'tube' if hi + (lo + 360 - hi) * (j + 0.5 - K) / (n - K) < 195 else 'under', flip=q < 0); p, r = spine[0]; m.turned([(0, r), (0.02, r - 0.01), (0.03, 0.0)], (p.x, p.y * q, p.z), (-1, 0, 0), 'rubber', 32)
        for a, b, mat, o in ((-60, -49, 'alloy', 0.008), (-72, -62, 'hull', 0.022)): m.sheet([[place(x, d, q, oo) for d, oo in ((a, -0.01), (a + 0.5, o), (b - 0.5, o), (b, -0.01))] for x in np.linspace(1.3, 10.38, 72)], mat, smooth=False, flip=q < 0)  # the strip that holds her tube to the hull, and the ledge under it

def pane(m, c, mat, r=0.09):  # a window, its frame of another colour than grey
    k = len(m.parts); frame(m, c, r)
    if mat != 'frame':
        a, b = m.mats['frame'], m.mats.setdefault(mat, len(m.mats))
        for me in m.parts[k:]:
            for p in me.polygons: p.material_index = b if p.material_index == a else p.material_index

def bow(m):  # the box her bow ends in, narrower than Hurricane's: rubbers down its face and round its sides, two horns of plate with a roller between, a bollard
    for q in (1, -1):
        m.slab([(10.36, q * 0.21, 1.45), (11.12, q * 0.15, 1.455), (11.12, q * 0.15, 0.82), (10.42, q * 0.21, 0.64)][::-q], (0, -q * 0.012, 0), 'alloy', 0.003); m.box((10.965, 11.165), sorted((q * 0.15, q * 0.20)), (0.80, 1.455), 'rubber', 0.02); m.box((11.12, 11.18), sorted((q * 0.045, q * 0.155)), (0.80, 1.455), 'rubber', 0.02)
        for x in (11.02, 11.11): m.box((x, x + 0.018), sorted((q * 0.198, q * 0.204)), (0.82, 1.44), 'black', 0.002)
        [m.turned([(0, 0.016), (0.005, 0.013), (0.006, 0)], (11.18, q * 0.10, z), (1, 0, 0), 'black', 12) for z in (0.88, 1.12, 1.30)]
        m.slab([(10.80, q * 0.08, 1.43), (11.10, q * 0.08, 1.43), (11.10, q * 0.08, 1.56), (11.05, q * 0.08, 1.61), (10.95, q * 0.08, 1.60)][::-q], (0, q * 0.02, 0), 'alloy', 0.004)
    m.slab([(10.3, -0.21, 1.445), (11.12, -0.15, 1.45), (11.12, 0.15, 1.45), (10.3, 0.21, 1.445)], (0, 0, 0.012), 'alloy', 0.003); m.slab([(11.12, -0.15, 0.82), (11.12, 0.15, 0.82), (11.12, 0.15, 1.45), (11.12, -0.15, 1.45)], (-0.012, 0, 0), 'alloy', 0.002); m.slab([(10.42, -0.21, 0.64), (10.42, 0.21, 0.64), (11.12, 0.15, 0.82), (11.12, -0.15, 0.82)], (0, 0, 0.012), 'alloy', 0.002)
    m.slab([(10.15, -0.012, 0.2), (10.4, -0.012, 0.23), (10.48, -0.012, 0.27), (10.49, -0.012, 0.34), (10.44, -0.012, 0.43), (10.2, -0.012, 0.3)], (0, 0.024, 0), 'hull', 0.004); m.turned([(-0.016, 0.026), (0.016, 0.026)], (10.44, 0, 0.32), (0, 1, 0), 'dark', 14)  # the towing eye
    m.turned([(-0.075, 0.05), (-0.045, 0.035), (0.045, 0.035), (0.075, 0.05)], (11.05, 0, 1.53), (0, 1, 0), 'steel', 20); m.slab([(11.16, -0.045, 1.22), (11.16, 0.045, 1.22), (11.16, 0.045, 1.46), (11.16, -0.045, 1.46)], (0.006, 0, 0), 'alloy', 0.002)
    m.box((11.1, 11.15), (-0.045, 0.045), (0.79, 1.22), 'black', 0.01)
    m.turned([(0, 0.09), (0.012, 0.09), (0.014, 0.055), (0.17, 0.055), (0.175, 0.085), (0.28, 0.085), (0.285, 0.0)], (9.77, 0, 1.365), (0, 0, 1), 'steel', 26)
    # the rail over the foredeck: one post forward, two further aft that part to join the rails to the cabin's eaves; a hose hangs between them
    m.rail([(8.88, 0, 1.22), (8.90, 0, 2.23), (9.05, 0, 2.245)], 0.021, 0.09, 'steel'); m.turned([(0, 0.05), (0.01, 0.05), (0.012, 0.02)], (8.88, 0, 1.235), (0, 0, 1), 'steel', 14)
    for q in (1, -1):
        m.tube([(9.06, q * 0.02, 2.245), (8.95, q * 0.05, 2.245), (8.4, q * 0.30, 2.243), (7.30, q * 0.80, 2.238)], 0.019, 'steel', 10); m.rail([(8.37, q * 0.085, 1.18), (8.37, q * 0.085, 2.22), (8.37, q * 0.31, 2.243)], 0.021, 0.09, 'steel'); m.turned([(0, 0.05), (0.01, 0.05), (0.012, 0.02)], (8.37, q * 0.085, 1.225), (0, 0, 1), 'steel', 14)
    m.tube([(8.37, 0, 1.2), (8.37, 0, 1.75)], 0.032, 'marks', 12); m.tube([(8.39, 0.0, 2.1), (8.41, 0.02, 1.8), (8.40, 0.0, 1.5), (8.42, -0.01, 1.25)], 0.014, 'hose', 8)
    for z in (2.08, 2.0, 1.62): m.tube([(8.37 + 0.03 * math.cos(a), 0.11 * math.sin(a), z) for a in np.linspace(0, 6.28, 20)], 0.009, 'line', 6)

def decks(m):
    xs = np.linspace(4.85, 10.46, 50); F = S.F; EDGE = S.EDGE
    for q in (1, -1):
        camber = lambda x, y: float(DECK(x)) + 0.045 * min(1, (x - 4.8) / 3) * (1 - (y / float(EDGE(x))) ** 2)
        for part, inner in ((xs[xs < 7.95], lambda x: 1.12 if x < 5.0 else SW(x, 1.06) - 0.06), (xs[xs > 7.6], lambda x: 0.0)): m.sheet([[(x, q * y, camber(x, y)) for y in np.linspace(inner(x), float(EDGE(x)), 6)] for x in part], 'grip', flip=q > 0)
        m.sheet([[(x, q * (e + o), float(DECK(x)) + h) for o, h in ((-0.035, 0.0), (-0.035, 0.028), (0.0, 0.032), (0.006, 0.026), (0.012, (float(SEAM(x)) - DECK(x)) * 0.45), (0.018, float(SEAM(x)) - DECK(x)), (-0.02, float(SEAM(x)) - DECK(x) - 0.01))] for x in xs for e in [float(EDGE(x))]], 'alloy', smooth=False, flip=q > 0)
        for x in np.linspace(5.0, 10.0, 40): m.turned([(0, 0.008), (0.004, 0.006), (0.005, 0)], (x, q * (float(EDGE(x)) + 0.011), (DECK(x) + float(SEAM(x)) * 2) / 3), (0.1, q, 0), 'metal', 8)
        # the toe rail, cut through with slots, higher towards the bow
        X = np.linspace(4.95, 10.42, 56); E = lambda x, h: V((x, q * (float(EDGE(x)) - 0.03), float(DECK(x)) + h)); m.sheet([[E(x, 0.05), E(x, 0.08)] for x in X], 'alloy', 0.006, smooth=False, flip=q > 0); m.tube([E(x, 0.08) for x in X], 0.011, 'alloy', 8); [m.slab([E(x, -0.01), E(x + 0.12, -0.01), E(x + 0.14, 0.06), E(x - 0.02, 0.06)][::-q], (0, -q * 0.006, 0), 'alloy', 0) for x in np.arange(5.0, 10.3, 0.24)]
        m.sheet([[place(x, d, q, 0.004) for d in np.linspace(51, 62, 4)] for x in np.linspace(3.12, 4.72, 14)], 'rubber', 0.006, flip=q < 0)  # the tread on her tube
        for x in (5.75, 7.75): m.tube([E(x, 0.095) + V((0.09 * math.cos(a), 0, 0.02 * math.sin(3 * a))) + V((0, q * 0.02 * math.sin(a), 0)) for a in np.linspace(0, 6.1, 16)], 0.012, 'hemp', 6)
        # the well: its sides, the side deck aft of the cabin, the box at the cabin's corner
        m.box((0.92, 5.3), sorted((q * 1.12, q * 1.15)), (F, 0.86), 'alloy', 0.004); m.box((4.83, 4.87), sorted((q * 1.0, q * 1.6)), (F, 0.95), 'alloy', 0.004); m.box((4.86, 5.3), sorted((q * 1.05, q * 1.5)), (F, 0.95), 'alloy', 0.008)
        m.box((3.5, 4.83), sorted((q * 1.12, q * 1.58)), (0.865, 0.905), 'alloy', 0.006); m.box((3.94, 4.77), sorted((q * 1.19, q * 1.53)), (0.905, 0.912), 'grit', 0.002)
        # the rails along the well: two bars bent down forward, posts that lean, a third bar low down aft
        y = 1.30; m.rail([(3.56, q * y, 0.88), (3.36, q * y, 1.25), (0.90, q * y, 1.258)], 0.021, 0.22, 'steel'); m.tube([(3.46, q * y, 1.05), (0.98, q * y, 1.05)], 0.016, 'steel', 10); m.tube([(2.3, q * y, 0.89), (0.8, q * y, 0.885)], 0.015, 'steel', 10)
        for x in (2.42, 1.86, 1.34): m.tube([(x, q * y, 1.25), (x + 0.24, q * (y - 0.01), 0.80)], 0.017, 'steel', 10)
        m.rail([(0.93, q * y, 1.25), (1.06, q * y, 1.02), (1.10, q * y, 0.88)], 0.017, 0.05, 'steel'); m.rail([(0.98, q * 0.62, 0.83), (0.62, q * 0.62, 1.175), (0.62, q * (y - 0.1), 1.175), (0.84, q * (y - 0.02), 0.885)], 0.017, 0.1, 'steel')
        coil(m, V((3.72, q * 1.40, 0.99)), 0.12, 7, (0.2, q * 1, 0.25), 0.9, 'hemp')
        # the hoop to hold on to at the cabin's corner
        m.rail([(4.42, q * 1.2, 0.9), (4.40, q * 1.2, 1.53), (4.95, q * 1.2, 1.56), (5.2, q * 1.2, 1.56)], 0.021, 0.12, 'steel'); m.tube([(4.62, q * 1.2, 0.9), (4.62, q * 1.2, 1.54)], 0.016, 'steel', 10)
        lifebuoy(m, (2.18, q * 1.19, 1.09), 0.3, (-0.2, q, 0.12)); m.words('LIGHTNING', V((2.18, q * 1.19, 1.09)) + V((-0.2, q, 0.12)).normalized() * 0.062 + V((0, 0, 0.29)), (-q, -0.2, 0), (0, -0.12 * q, 1), 0.045, 'ink', wide=0.9)
    # a fender along her side deck
        c, d, l, r = V((6.55, q * 1.33, 1.12)), V((1, -q * 0.13, 0.02)).normalized(), 0.62, 0.095
        for k in (0.0, -0.98): cc = c + d * k; m.turned([(-l / 2 - 0.05, 0.022), (-l / 2, 0.035)] + [(-l / 2 + r * (1 - math.cos(a)), 0.035 + (r - 0.035) * math.sin(a)) for a in np.linspace(0.1, 1.57, 7)] + [(l / 2 - r * (1 - math.sin(a)), 0.035 + (r - 0.035) * math.cos(a)) for a in np.linspace(0, 1.47, 7)] + [(l / 2, 0.035), (l / 2 + 0.05, 0.022)], cc, d, 'fender', 26); m.tube([cc + d * (l / 2 + 0.04), cc + d * (l / 2 + 0.2) + V((0, q * 0.08, 0.02))], 0.009, 'line', 6)
    m.box((0.93, 5.35), (-1.13, 1.13), (F - 0.03, F), 'mat', 0.0)
    for x in np.arange(1.0, 5.3, 0.09): m.box((x, x + 0.045), (-1.12, 1.12), (F, F + 0.006), 'mat', 0.0)
    for q in (1, -1): m.box((0.9, 0.93), sorted((q * S.W, q * 1.2)), (0.25, 0.66), 'alloy', 0.004)

def seats(m):
    F, POD, W = S.F, S.POD, S.W
    for a, b in ((0.9, 1.80), (1.86, 3.90)): m.box((a, b), (-W, W), (F, POD - 0.035), 'alloy', 0.006); m.box((a - 0.012, b + 0.004), (-W - 0.014, W + 0.014), (POD - 0.085, POD), 'chequer', 0.008)
    m.box((3.90, 4.36), (-0.62, 0.62), (F, 0.60), 'alloy', 0.008)
    # five places a side, facing out: a black pad to sit on, a hoop at each arm, and pads at the head on a bar down the middle
    for q in (1, -1):
        for x in (1.12, 1.62, 2.37, 2.86, 3.42):
            m.box((x - 0.215, x + 0.215), sorted((q * 0.17, q * 0.63)), (POD + 0.02, POD + 0.115), 'seat', 0.04, steps=3); m.box((x - 0.20, x + 0.20), sorted((q * 0.10, q * 0.17)), (POD + 0.10, POD + 0.32), 'seat', 0.03, steps=3)
        for x in (0.90, 1.37, 1.86, 2.12, 2.615, 3.14, 3.68): m.rail([(x, q * 0.17, 1.10), (x, q * 0.56, 1.11), (x, q * 0.64, POD)], 0.018, 0.16, 'steel')
    for x in (1.05, 1.52, 2.38, 2.86, 3.43): m.box((x - 0.155, x + 0.155), (-0.10, 0.10), (1.29, 1.46), 'seat', 0.045, steps=3); [m.tube([(x + s, 0, POD), (x + s, 0, 1.37)], 0.018, 'steel', 10) for s in (-0.19, 0.19)]; m.tube([(x - 0.19, 0, 1.37), (x + 0.19, 0, 1.37)], 0.018, 'steel', 10)
    m.box((1.64, 1.97), (-0.17, 0.17), (POD, 1.47), 'black', 0.012); [m.beam((1.635, -0.14, 0.95 + 0.05 * k), (1.635, 0.14, 0.95 + 0.05 * k), 0.03, 0.006, 'black', (-0.8, 0, 1)) for k in range(9)]  # the engine's air box
    for q in (1, -1): m.box((3.94, 4.32), sorted((q * 0.12, q * 0.56)), (0.60, 0.69), 'seat', 0.04, steps=3); m.box((3.90, 3.97), sorted((q * 0.12, q * 0.56)), (0.69, 1.16), 'seat', 0.03, steps=3)
    m.rail([(3.90, -0.58, 0.6), (3.88, -0.58, 1.42), (3.88, 0.58, 1.42), (3.90, 0.58, 0.6)], 0.019, 0.12, 'steel')

def cabin(m):
    ridge = lambda x: 0.66 - 0.05 * max(0, x - 6); crown = lambda x: 2.385 - 0.035 * max(0, x - 6.2); F = S.F; first = len(m.parts)
    for q in (1, -1):
        f = lambda p: (p[0], p[1] * q, p[2]); zs = [0.88, 1.0, 1.14, 1.27, 1.298, 1.5, 1.75, 1.95, 2.03, 2.1, TOP]
        fronts = lambda z: 7.56 - 0.646 * (min(2.03, max(1.3, z)) - 1.35); m.sheet([[f((x, SW(x, z), z)) for z in zs for x in [(5.02 - 0.07 * (z - 1), 5.12, 5.24, 5.345, 5.75, 6.05, 6.205, 6.6, 6.9, fronts(z), (fronts(z) + edge(z).x) / 2, edge(z).x)[u]]] for u in range(12)], 'paint', 0.035, flip=q > 0)
        m.sheet([[f(edge(z).lerp(V((FX(0, z), 0, z)), u)) for z in zs + [2.215, 2.26]] for u in (0, 0.07, 0.145, 0.35, 0.55, 0.75, 0.915, 1)], 'paint', 0.035, flip=q > 0)
        ex = lambda x: (x, SW(x, TOP) + 0.012, TOP - 0.005); X = np.linspace(4.86, 7.05, 14)
        m.sheet([[f(ex(x)), f((x, ex(x)[1] + 0.004, TOP + 0.035)), f((x, ex(x)[1] - 0.03, TOP + 0.06)), f((x + 0.02, ridge(x), crown(x) - 0.012)), f((x + 0.03, ridge(x) - 0.05, crown(x))), f((x + 0.05, 0, crown(x) + 0.012))] for x in X], 'paint', 0.03, flip=q < 0)
        m.sheet([[f(p) for p in (ex(7.05), (7.05, ex(7.05)[1], TOP + 0.035), (7.05, ex(7.05)[1] - 0.03, TOP + 0.06), (7.07, ridge(7.05), crown(7.05) - 0.012), (7.08, ridge(7.05) - 0.05, crown(7.05)), (7.10, 0, crown(7.05) + 0.012))], [f(p) for p in (edge(TOP - 0.01), edge(TOP + 0.03), edge(TOP + 0.06), (FX(ridge(7), 2.27), ridge(7), 2.27), (FX(0.5, 2.275), 0.5, 2.275), (FX(0, 2.28), 0, 2.28))]], 'paint', 0.02, flip=q < 0)
        m.slab([f(p) for p in ((4.86, 1.235, TOP - 0.065), (4.86, 1.235, TOP + 0.035), (4.88, ridge(5), crown(5) - 0.0), (4.91, 0, crown(5) + 0.012), (4.91, 0, 2.18), (4.88, 0.6, 2.18))][::q], (0.03, 0, 0), 'paint', 0.004); m.slab([f((x, y, TOP - 0.065)) for x, y in ((4.86, 0.6), (4.86, 1.235), (5.3, SW(5.3, TOP)), (5.3, 0.6))][::q], (0, 0, 0.02), 'paint', 0)
        P = lambda x, z, o=0.0: V(f((x, SW(x, z) + o, z))); turn = lambda c: c if q < 0 else c[::-1]; T_ = lambda u, z: V(f(edge(z).lerp(V((FX(0, z), 0, z)), u)))
        pane(m, turn([P(5.425, 1.35), P(6.14, 1.35), P(6.118, 1.977), P(5.405, 1.977)]), 'paint', 0.08); a, b = P(6.72, 1.35), P(6.70, 1.977); k = len(m.parts); pane(m, turn([P(6.285, 1.35), P(7.49, 1.35), P(7.085, 1.977), P(6.272, 1.977)]), 'frame' if q > 0 else 'black', 0.08); n = V((0.13, q, 0.15)).normalized(); m.beam(a + n * 0.012, b + n * 0.012, 0.035, 0.014, 'frame' if q > 0 else 'black', n)
        pane(m, turn([T_(0.86, 1.34), T_(0.20, 1.34), T_(0.20, 1.972), T_(0.84, 1.972)][::-1]), 'black', 0.07)
        # her name and whose she is
        way = tuple(P(5.4, 1.2) - P(7.4, 1.2)) if q > 0 else tuple(P(7.4, 1.2) - P(5.4, 1.2))
        for text, x0, x1, z, h in (('LIGHTNING', 5.06, 6.13, 1.185, 0.155), ("St. Martins Boat Services", 6.26, 7.69, 1.195, 0.088), ('Mobile 07831 585 365', 6.35, 7.57, 1.075, 0.088)):
            m.title(((text, 0, 1),), P((x0 + x1) / 2, z - h / 2, 0.012), way, (0, -q * 0.14, 1), h, 'marks', SANS, wide=(x1 - x0))
        # on the brow: "St. Martins" to starboard of the middle, "Boat Services" to port
        a, b = T_(0.0, 2.08), T_(1.0, 2.08); d = (a - b) if q > 0 else (b - a); nn = V((0.716, 0, 1)); m.title((('Boat Services' if q > 0 else 'St. Martins', 0, 1),), T_(0.50, 2.045) + V((0.006, 0, 0.004)), tuple(d), (-0.716, 0, 1), 0.075, 'marks', SANS, wide=0.72 if q > 0 else 0.62)
        # the after wall
        A = lambda y, z: V((AFT, y, z)); pane(m, turn([A(q * 1.03, 1.39), A(q * 0.465, 1.39), A(q * 0.465, 1.96), A(q * 1.03, 1.96)][::-1]), 'black', 0.1)
        wall = [(q * 0.33, F - UP + 0.04), (q * 1.16, F - UP + 0.04), (q * 1.2, 1.05), (q * 1.29, 1.05), (q * (SW(AFT, TOP) - 0.045), 2.2), (q * 0.6, 2.33), (q * 0.33, 2.33)]; m.slab([(AFT + 0.002, y, z) for y, z in wall][::-q], (0.035, 0, 0), 'paint', 0.0); m.box((AFT - 0.02, AFT + 0.03), sorted((q * 0.33, q * 0.375)), (F - UP + 0.04, 2.14), 'paint', 0.006)
        m.tube([f((4.99, SW(5, 2.1) - 0.02, 2.10)), f((4.985, SW(5, 1.1) - 0.0, 1.0))], 0.016, 'black', 8)  # the drain from the roof
        # hand rails: along the roof's edge and lower under the eaves
        m.rail([f((7.22, 0.85, 2.12)), f((7.18, 0.94, 2.25)), f((5.21, 1.05, 2.25)), f((5.20, 1.185, 2.155))], 0.013, 0.08, 'steel'); [m.tube([f((x, SW(x, TOP) - 0.03, 2.22)), f((x, 1.04 - 0.055 * (x - 5.2), 2.25))], 0.009, 'steel', 8) for x in (5.9, 6.75)]; m.tube([f((x, SW(x, 2.115) + 0.03, 2.115)) for x in np.linspace(4.95, 6.97, 8)], 0.010, 'steel', 8)
        n = (T_(0, 1.5) - T_(1, 1.5)).cross(V((0, 0, 1))).normalized(); n = n if n.x > 0 else -n; a, b = T_(0.62, 1.15), T_(0.55, 1.60); [m.tube([a + n * 0.05 + V((0, k, 0)), b + n * 0.05 + V((0, k, 0))], 0.006, 'black', 6) for k in (0.0, 0.03)]; m.beam(T_(0.62, 1.38) + n * 0.03, T_(0.42, 1.88) + n * 0.03, 0.012, 0.02, 'black', n); m.turned([(0, 0.03), (0.05, 0.03), (0.06, 0.0)], a, n, 'black', 12)
        m.box((AFT + 0.3, 7.2), sorted((q * 0.95, q * 0.93)), (F, 1.25), 'room', 0)
    m.box((AFT, AFT + 0.04), (-0.33, 0.33), (F - UP, F - UP + 0.08), 'paint', 0.004); m.slab([(AFT + 0.0, y, z) for y, z in ((-0.34, 2.33), (-0.34, 2.06), (-0.28, 2.1), (0.28, 2.1), (0.34, 2.06), (0.34, 2.33))], (0.035, 0, 0), 'paint', 0); m.box((AFT, 7.8), (-0.95, 0.95), (F - UP, F - UP + 0.01), 'room', 0); m.box((7.6, 7.62), (-0.85, 0.85), (F, 1.2), 'room', 0); m.box((AFT + 0.05, 7.0), (-1.0, 1.0), (2.16, 2.17), 'room', 0)
    for x, y in ((6.9, 0.62), (6.0, 0.7), (6.8, -0.6), (6.0, -0.7)): m.box((x - 0.24, x + 0.24), (y - 0.25, y + 0.25), (0.72, 0.86), 'dark', 0.05); m.box((x - 0.30, x - 0.18), (y - 0.25, y + 0.25), (0.85, 1.5), 'dark', 0.05); m.box((x - 0.18, x + 0.18), (y - 0.18, y + 0.18), (F - UP, 0.72), 'room', 0.02)
    m.box((7.3, 7.6), (-0.8, 0.8), (F, 1.2), 'room', 0.03); m.turned([(-0.012, 0.17), (0.0, 0.185), (0.012, 0.17)], (7.25, 0.55, 1.2), (-1, 0, 0.5), 'dark', 24)
    # the green round the foot of her cabin
    line = lambda p: p.z - 1.27; m.cut('paint', line, only=m.parts[first:], into='band', where=lambda p: p.z < 1.27 and p.x > 4.9 and (abs(p.y) > 1.0 or p.x > 7.0))

def roof(m):  # heights over the water here
    # the raft across her roof on its cradle
    k = len(m.parts); a, b, y0, y1 = 5.02, 5.62, -0.42, 0.42
    m.box((a, b), (y0, y1), (2.515, 2.69), 'case', 0.085, steps=5); m.box((a, b), (y0, y1), (2.695, 2.865), 'case', 0.085, steps=5); m.box((a + 0.015, b - 0.015), (y0 + 0.015, y1 - 0.015), (2.675, 2.71), 'ink', 0.01)
    for y in (-0.16, -0.02): m.rail([(a - 0.008, y, 2.5), (a - 0.008, y, 2.872), (b + 0.008, y, 2.872), (b + 0.008, y, 2.5)], 0.013, 0.085, 'line')
    for q in (1, -1): m.rail([(5.2, q * 0.435, 2.5), (5.2, q * 0.435, 2.64), (5.44, q * 0.435, 2.64), (5.44, q * 0.435, 2.5)], 0.011, 0.03, 'case')
    for x in (5.12, 5.5): m.box((x - 0.025, x + 0.025), (-0.45, 0.45), (2.48, 2.52), 'paint', 0.005)
    # the fin and the mast that leans aft from it, with its lamps and a tall whip
    m.slab([(5.88, -0.045, 2.46), (6.155, -0.045, 2.46), (6.065, -0.045, 2.835), (5.90, -0.045, 2.835)], (0, 0.09, 0), 'paint', 0.01); m.tube([(5.985, 0, 2.7), (5.97, 0, 2.86), (5.71, 0, 3.72)], 0.036, 'mast', 16); m.beam((5.79, -0.17, 3.45), (5.79, 0.17, 3.45), 0.03, 0.03, 'black')
    for q in (1, -1): m.turned([(0, 0.056), (0.022, 0.056), (0.024, 0.047), (0.09, 0.047), (0.092, 0.056), (0.116, 0.054), (0.12, 0)], (5.79, q * 0.19, 3.455), (0, 0, 1), 'marks', 20); m.box((5.72, 5.80), sorted((q * 0.17, q * 0.25)), (3.45, 3.585), 'black', 0.012)
    m.rail([(5.79, 0, 3.75), (5.71, 0, 3.73), (5.59, 0, 3.75)], 0.016, 0.03, 'black'); m.turned([(0, 0.05), (0.03, 0.05), (0.032, 0.042), (0.085, 0.042), (0.087, 0.05), (0.108, 0.048), (0.112, 0)], (5.59, 0, 3.76), (0, 0, 1), 'marks', 20); m.turned([(0, 0.052), (0.028, 0.052), (0.03, 0)], (5.59, 0, 3.76), (0, 0, 1), 'black', 20); m.turned([(0, 0.054), (0.02, 0.05), (0.022, 0)], (5.59, 0, 3.855), (0, 0, 1), 'black', 20)
    for p, d, l in (((5.78, 0, 3.75), (-0.17, 0, 1), 2.3), ((4.95, 0.43, 2.5), (-0.16, 0, 1), 1.78), ((5.0, -0.43, 2.5), (-0.16, 0, 1), 1.75)): m.turned([(0, 0.022), (0.05, 0.022), (0.06, 0.014), (0.16, 0.014), (0.17, 0.010), (l * 0.6, 0.008), (l, 0.004)], p, d, 'marks', 8)
    # two radars, one over the other: on a pedestal, and on a bracket round it
    lo, hi = [[(6.60 + a * sx + e, b * sy, z) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for a, b, e, z in ((0.24, 0.23, 0.05, 2.45), (0.17, 0.19, -0.02, 2.755))]; m.sheet([lo + lo[:1], hi + hi[:1]], 'paint', smooth=False, flip=True); m.slab([V(p) for p in hi], (0, 0, 0.012), 'paint', 0.003)
    m.turned([(0, 0.2), (0.012, 0.215), (0.05, 0.245), (0.11, 0.30), (0.17, 0.322), (0.195, 0.322), (0.215, 0.31), (0.23, 0.26), (0.24, 0)], (6.54, 0, 2.765), (0, 0, 1), 'marks', 48); m.turned([(0, 0.18), (0.008, 0.20), (0.03, 0.218), (0.08, 0.238), (0.13, 0.244), (0.185, 0.242), (0.212, 0.23), (0.226, 0.19), (0.23, 0)], (6.445, 0, 3.12), (0, 0, 1), 'marks', 44)
    for q in (1, -1):
        for x, z, r, h in ((6.54, 2.925, 0.320, 0.072), (6.445, 3.265, 0.2445, 0.052)): k = len(m.parts); m.words('Raymarine', (x, q * r, z), (-q, 0, 0), (0, 0, 1), h, 'ink', SANS, 1.0); m.bend(k, lambda p, q=q, x=x, r=r: V((x + abs(p.y) * math.sin((p.x - x) / r), q * abs(p.y) * math.cos((p.x - x) / r), p.z)))
        m.rail([(6.40, q * 0.20, 2.60), (6.26, q * 0.27, 2.72), (6.19, q * 0.27, 3.0), (6.38, q * 0.13, 3.118)], 0.014, 0.05, 'marks')
    m.tube([(6.21, 0.12, 3.0), (6.15, 0.14, 3.12), (6.22, 0.12, 3.2), (6.3, 0.08, 3.14)], 0.009, 'marks', 6); m.slab([(6.3, -0.16, 3.108), (6.58, -0.16, 3.108), (6.58, 0.16, 3.108), (6.3, 0.16, 3.108)], (0, 0, 0.012), 'marks', 0.003)
    m.turned([(-0.17, 0.02), (0.0, 0.028), (0.13, 0.035), (0.2, 0.06), (0.215, 0.06)], (6.59, 0.30, 2.615), (1, 0, 0), 'marks', 20); m.tube([(6.5, 0.30, 2.6), (6.5, 0.30, 2.47)], 0.012, 'marks', 8); m.turned([(-0.2, 0.02), (-0.17, 0.042), (-0.12, 0.04), (-0.1, 0.02)], (6.55, 0.30, 2.615), (1, 0, 0), 'marks', 16)
    m.box((6.90, 7.05), (0.30, 0.42), (2.44, 2.56), 'black', 0.02); m.box((6.90, 7.05), (-0.42, -0.30), (2.44, 2.56), 'black', 0.02)
    # the searchlight under its green cover, between two boxed lamps
    m.turned([(0, 0.07), (0.03, 0.06), (0.05, 0.035), (0.13, 0.035)], (7.17, 0, 2.47), (0, 0, 1), 'paint', 20)
    ring = lambda x, w, z0, z1, c=0.05: [(x, y, z) for y, z in ((-w + c, z0), (w - c, z0), (w, z0 + c), (w, z1 - c), (w - c, z1), (-w + c, z1), (-w, z1 - c), (-w, z0 + c))]; rs = [ring(7.0, 0.10, 2.62, 2.77), ring(7.03, 0.15, 2.58, 2.82), ring(7.24, 0.165, 2.575, 2.835), ring(7.345, 0.16, 2.60, 2.83)]; m.sheet([r + r[:1] for r in rs], 'cover', flip=True); m.slab([V(p) for p in rs[0]], (0.004, 0, 0), 'cover', 0); m.slab([V(p) for p in ring(7.335, 0.158, 2.60, 2.825)], (0.004, 0, 0), 'black', 0); [m.turned([(0, 0.055), (0.012, 0.055), (0.02, 0.045), (0.022, 0)], (7.335, y, 2.70), (1, 0, 0), 'marks', 22) for y in (-0.075, 0.075)]
    for q in (1, -1): m.box((7.14, 7.40), sorted((q * 0.24, q * 0.50)), (2.40, 2.545), 'paint', 0.01); m.box((7.396, 7.404), sorted((q * 0.27, q * 0.47)), (2.43, 2.525), 'black', 0.003)

def lightning():
    m = Vessel('lightning'); S.hull(m); tubes(m); decks(m); seats(m); k = len(m.parts); cabin(m); [me.transform(Matrix.Translation((0, 0, UP))) for me in m.parts[k:]]; roof(m); bow(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); black = L.gloss((0.014, 0.014, 0.016), 0.25, 0.22, 0.02, (0.05, 0.05, 0.05), 0.42)
    def bottom(p): b = L.gloss((0.40, 0.58, 0.51), 0.5, 0.2, 0.1)(p); weed = p.m('MULTIPLY', p.ramp(p.sep[2], 0.12, -0.1), p.ramp(p.noise(7, 7, 0.7), 0.35, 0.65)); return p.mix(p.m('MULTIPLY', weed, 0.55), b[0], (0.10, 0.11, 0.045)), b[1], 0.0, b[3]
    def tread(p): a = L.galv(p); u, v = p.m('MULTIPLY', p.m('ADD', p.m('ADD', p.sep[0], p.sep[1]), p.sep[2]), 26 * math.pi), p.m('MULTIPLY', p.m('ADD', p.m('SUBTRACT', p.sep[0], p.sep[1]), p.m('MULTIPLY', p.sep[2], 0.4)), 26 * math.pi); h = p.m('MULTIPLY', p.ramp(p.m('MULTIPLY', p.m('SINE', u), p.m('SINE', v)), 0.45, 0.75), 0.0012); return p.mix(p.ramp(h, 0.0004, 0.001), (0.34, 0.345, 0.34), (0.52, 0.525, 0.52)), 0.42, 0.75, h
    green = (0.021, 0.100, 0.092)
    return m.done({'hull': bottom, 'tube': L.gloss(green, 0.35, 0.3, 0.03, rough=0.55), 'under': L.gloss((0.012, 0.055, 0.050), 0.4, 0.3, 0.03, rough=0.6), 'rubber': black, 'black': flat((0.012, 0.012, 0.014), 0.45), 'alloy': lambda p: (p.mix(p.ramp(p.noise(4, 6), 0.35, 0.7), (0.40, 0.405, 0.38), (0.54, 0.54, 0.51)), 0.5, 0.6, p.m('MULTIPLY', p.noise(60, 3), 0.0002)), 'chequer': tread, 'steel': flat((0.58, 0.585, 0.58), 0.28, 0.9), 'metal': L.galv, 'frame': flat((0.50, 0.52, 0.53), 0.4, 0.5),
        'grip': lambda p: p.worn((0.40, 0.42, 0.42), 0.85, p.m('MULTIPLY', p.noise(260, 2), 0.001), (0.25, 0.26, 0.26), much=0.12), 'grit': flat((0.045, 0.047, 0.05), 0.95), 'paint': L.gloss((0.80, 0.32, 0.006), 0.2, 0.12, 0.05, (0.5, 0.2, 0.05), 0.15), 'band': L.gloss((0.036, 0.135, 0.125), 0.2, 0.14, 0.04, rough=0.2), 'mast': flat((0.30, 0.31, 0.32), 0.4), 'cover': L.gloss((0.006, 0.085, 0.055), 0.3, 0.3, 0.0, rough=0.75), 'hose': flat((0.05, 0.33, 0.20), 0.5),
        'mat': flat((0.045, 0.047, 0.05), 0.85), 'seat': L.gloss((0.013, 0.013, 0.018), 0.12, 0.15, 0.0, rough=0.42), 'fender': L.gloss((0.016, 0.017, 0.03), 0.2, 0.2, 0.0, rough=0.4), 'case': L.gloss((0.78, 0.79, 0.78), 0.2, 0.1, 0.05), 'marks': flat((0.78, 0.79, 0.78), 0.35), 'ink': flat((0.10, 0.012, 0.014), 0.4), 'glass': lambda p: (p.mix(p.ramp(p.noise(1.2, 3), 0.4, 0.7), (0.014, 0.018, 0.02), (0.04, 0.048, 0.052)), 0.04, 0.0, 0.0),
        'dark': flat((0.012, 0.012, 0.013), 0.7), 'room': flat((0.06, 0.062, 0.065), 0.85), 'line': flat((0.03, 0.035, 0.04), 0.85), 'hemp': flat((0.40, 0.35, 0.24), 0.9), 'orange': L.gloss((0.72, 0.08, 0.012), 0.1, 0.35, 0.05, rough=0.45), 'tape': flat((0.62, 0.64, 0.66), 0.3), 'white': flat((0.75, 0.76, 0.75), 0.5)})

SHOTS = [('A', [14.9663, 16.8258, 1.9154, 5.8324, 0.0077, 1.4921, 7.5373, 540.7424, 438.4816, 0.0188], (5, 90, 1085, 610)), ('B', [121.7364, 137.6419, -6.071, 6.3581, -0.0217, 2.2743, 9.9399, 619.3459, 420.3046, -0.0242], (165, 80, 1228, 710)), ('D', [59.7508, -51.0337, 3.4972, 7.7713, 0.0824, 3.6298, 8.7449, 584.7363, 425.068, 0.0407], (50, 330, 820, 750))]
if __name__ == '__main__':
    o = lightning(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('port', (12.6, 15.5, 3.0), (5.6, 0, 1.3), 48), ('bow', (20, -5, 3.6), (6, 0, 1.5), 60), ('aft', (-7.5, 4.8, 4.8), (3.4, 0, 1.0), 50), ('well', (-1.5, 1.5, 3.2), (3.2, 0, 0.9), 32), ('fore', (13.5, 4.0, 3.6), (9, 0, 1.5), 45)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-5.6, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
