# Spirit of St Agnes, the St Agnes ferry: a catamaran of 1994, 13.41 m by 5.79 m (vesselfinder.com). Everything else is read off photographs by John Luxton
# (April 2003, two of April 2026), Nicholas Kaye (July 2012) and Andrew Abbott (geograph.org.uk: 2011, two of 2013, and her stern in May 2019), and is as she was in 2026.
# Judged: what is under water, what stands inside the porch, and that her stern was still in 2026 as in 2019.
# x runs from the stern to the bow, y to port, 0 is the water.
from vessel import *
import looks as L
LONG, HALF, SHEER, WET, FORE, MID, F = 13.32, 2.895, 1.42, 0.72, 9.4, 1.95, 0.83  # F: the decks people walk on, sunk a good half metre below her sides (the rails then come to 1.03 m over them, and a hand stands so in 2003); WET: the underside between the hulls; FORE: the front of the deck that joins them; MID: the middle of each hull
STEM = [(-0.85, 9.9), (-0.6, 10.75), (0.0, 11.38), (0.85, 12.08), (1.42, 12.68), (2.06, 13.32)]
OUT = [(-0.85, 0.03), (-0.5, 0.6), (0.0, 0.8), (0.27, 0.85), (0.3, 0.885), (0.7, 0.93), (1.42, HALF - MID)]; IN = [(-0.85, 0.03), (-0.5, 0.5), (0.0, 0.84), (WET, 0.93), (1.42, 1.45)]
CAMERAS = [('2026a', (2006, 720), [10.6521, 28.2765, 2.7982, 6.889, -2.1647, 1.5659, 8.1838, 862.9562, 338.9606, -0.0008]), ('2026b', (1800, 700), [-0.6131, 27.236, 3.2718, 5.0763, 5.586, 3.3378, 8.0729, 892.0176, 159.0035, 0.007]), ('2003', (1840, 1160), [30.9461, -11.5732, 2.7219, 7.7044, -0.5448, 1.9378, 8.3929, 831.9853, 699.0384, -0.0221]), ('2012', (1944, 1770), [36.0717, -10.5783, 6.5467, 11.2016, -4.3005, 2.1481, 8.8885, 102.0166, 1078.5021, -0.0136])]
def along(t, x):
    for (a, p), (b, q) in zip(t, t[1:]):
        if x <= b: return p + (q - p) * (x - a) / (b - a)
    return t[-1][1]
sheer = lambda x: SHEER + (0.64 * ((x - 9.3) / (LONG - 9.3)) ** 1.5 if x > 9.3 else 0.05 * max(0, 1 - x / 5) ** 2)
def side(s, v, way, off=0.0):  # s: stern to stem, v: keel to sheer; way 1 outside, -1 inside. The top of a hull rises to the bow, and everything above the strake with it
    z = -0.85 + (SHEER + 0.85) * v; x = s * along(STEM, z)
    if z > 0.7: top = sheer(s * LONG); k = (z - 0.7) / (SHEER - 0.7); z = 0.7 + (top - 0.7) * k; x = s * (along(STEM, 0.7) + (LONG - along(STEM, 0.7)) * k)
    base = z if z <= 0.7 else 0.7 + (SHEER - 0.7) * k; hi = min(1, max(0, base / SHEER)); far = along(STEM, 0.7) + (LONG - along(STEM, 0.7)) * k if z > 0.7 else along(STEM, z)
    x0 = 6.2 + 1.9 * hi if way > 0 else (6.2 if base <= WET else 6.2 + 3.0 * (base - WET) / (SHEER - WET)); p = 1.7 + 0.55 * hi if way > 0 else 1.7 - 0.45 * hi
    w = along(OUT if way > 0 else IN, base) * (1 - min(1, max(0, (x - x0) / (far - x0))) ** p); aft = 1 - 0.05 * max(0, 1 - x / 2.5) ** 2
    return V((x, MID + way * (w * aft + off), z))

def hulls(m):
    ss = [1 - (1 - k / 70) ** 1.3 for k in range(71)]; vs = sorted({*np.linspace(0, 1, 40), (0.27 + 0.85) / 2.27, (0.3 + 0.85) / 2.27, (0.7 + 0.85) / 2.27})
    for q in (1, -1):
        f = lambda p: (p.x, p.y * q, p.z)
        m.sheet([[f(side(s, v, 1)) for v in vs] for s in ss], 'hull', flip=q > 0)
        low = lambda p: V((p.x, p.y, min(p.z, F - 0.03))) if p.x < 9.5 else p; m.sheet([[f(low(side(s, v, -1))) for v in vs] for s in ss], 'hull', flip=q < 0)
        # the bulwark: its flat top and its inner face, down to the deck; the wall that closes the bow
        top = [side(x / LONG, 1, 1) for x in np.linspace(0.02, 9.56, 40)]; m.sheet([[f(p + V((0, 0, 0.004))), f(p + V((0, -0.075, 0.004))), f(p + V((0, -0.08, -0.004))), f(V((p.x, p.y - 0.085, F)))] for p in top], 'hull', flip=q < 0, smooth=False)
        a, b = side(9.52 / LONG, 1, 1), side(9.52 / LONG, 1, -1); m.box((9.5, 9.54), sorted((q * (a.y - 0.03), q * (b.y - 0.02))), (WET, a.z + 0.01), 'hull', 0.004)
        m.box((AFT, CORNER + 0.32), sorted((q * (WIDE - 0.06), q * (HALF - 0.05))), (SHEER - 0.03, SHEER + 0.008), 'deck', 0.004)
        # the strakes: the main one with its rubber, a finer one along the chine, and the stem's guard
        def strake(v, a, b, wide, high, mat, rise=0.0): rows = [[f(side(s, v + rise * (1 - s), 1) + V((0, y, z))) for y, z in ((-0.02, -high * 0.8), (wide * 0.7, -high * 0.7), (wide, -high * 0.3), (wide, high * 0.3), (wide * 0.7, high * 0.7), (-0.02, high * 0.8))] for s in np.linspace(a, b, 60)]; m.sheet(rows, mat, flip=q < 0); [m.slab(r, (0.004, 0, 0), mat, 0) for r in (rows[0], rows[-1])]
        strake(0.645, 0.0, 0.985, 0.045, 0.036, 'black', 0.05); strake(0.51, 0.0, 0.72, 0.03, 0.026, 'black', 0.05)
        m.tube([f(side(1, v, 1) + V((0.012, 0, 0))) for v in np.linspace(0.25, 0.92, 20)], 0.035, 'black', 10)
        # the step under the gate, the slot over the strake, the frame let into the quarter
        for a, b, v, w, h, mat in ((8.9, 9.7, 0.66, 0.085, 0.045, 'step'), (7.2, 7.8, 0.705, 0.022, 0.026, 'black'), (0.35, 0.95, 0.83, 0.02, 0.045, 'metal')): p, r = side(a / 12.2, v, 1), side(b / 12.2, v, 1); m.beam(f(p), f(r), w * 2, h * 2, mat)
        p = side(8.42 / 12.2, 0.72, 1); m.tube([f(p + V((0.075 * math.cos(a), 0.012, 0.075 * math.sin(a)))) for a in np.linspace(0, 2 * math.pi, 20)], 0.016, 'galv', 8)
        # the bow's fender, round its point and part of the way back inside, and the four strips below it
        outer = [side(s, 1, 1) + V((0, 0.02, -0.055)) for s in np.linspace(9.5 / LONG, 1.0, 40)]; inner = [side(s, 1, -1) + V((0, -0.02, -0.055)) for s in np.linspace(1.0, 11.7 / LONG, 14)][1:]; tip = [outer[-1] + V((-0.02, 0, 0))]
        m.tube([f(p) for p in outer[:-1] + tip + inner], [0.085] * (len(outer) + len(inner)), 'fender', 14)
        for a, b in ((12.62, 12.0), (11.9, 11.2), (11.1, 10.47), (10.35, 9.78)): m.tube([f(side(a / LONG + (b / 12.2 - a / LONG) * k, 0.965 - 0.3 * k, 1) + V((0, 0.012, 0))) for k in np.linspace(0, 1, 14)], 0.024, 'black', 8)
        # the bow's deck, sunk a hand below its edge
        ds = np.linspace(9.5 / LONG, 0.985, 30); m.sheet([[f(side(s, 1, 1).lerp(side(s, 1, -1), w) + V((0, 0, 0.012))) for w in np.linspace(0, 1, 7)] for s in ds], 'deck', 0.02, flip=q < 0)
        for x in (9.75, 10.9): p = side(x / LONG, 1, 1); c = V((p.x, p.y - 0.28, p.z)); m.box((c.x - 0.1, c.x + 0.1), sorted((q * (c.y - 0.05), q * (c.y + 0.05))), (c.z, c.z + 0.03), 'galv'); [m.turned([(0, 0.028), (0.11, 0.026), (0.12, 0.036), (0.145, 0.03)], (c.x + e, q * c.y, c.z + 0.02), (0, 0, 1), 'galv', 14) for e in (-0.06, 0.06)]
        # the gate in the topsides: its two seams; the uprights that fend off at the stern
        for x in (8.62, 9.42): m.tube([f(side(x / (12.2 + 0.9 * k), 0.7 + 0.29 * k, 1) + V((0, 0.0, 0))) for k in np.linspace(0, 1, 8)], 0.007, 'black', 6)
        m.beam((0.02, q * 2.71, 0.12), (0.02, q * 2.8, SHEER - 0.2), 0.13, 0.12, 'black', round=0.025)
        # draught marks, fore and aft
        for x in (10.05, 0.55): p = side(x / 11.5, 0.47, 1); m.words('1M2', (p.x, q * (p.y + 0.004), 0.13), (-q, 0, 0), (0, 0, 1), 0.09, 'marks'); p = side(x / 11.4, 0.39, 1); m.words('1M', (p.x, q * (p.y + 0.012), 0.0), (-q, 0, 0), (0, 0, 1), 0.09, 'marks')
    # the stern: one flat plate right across, notched between the hulls. Her name, four slots for the lines, two fairleads, the exhausts
    o, i = [side(0, v, 1) for v in vs], [side(0, v, -1) for v in vs if side(0, v, -1).z < WET]; half = o[::-1] + i + [V((0, i[-1].y, WET))]
    m.slab([(-0.006, p.y, p.z) for p in half] + [(-0.006, -p.y, p.z) for p in half[::-1]], (0.036, 0, 0), 'hull', 0.006)
    for text, y, z, h, font in (('SPIRIT', 0.39, 1.2, 0.09, FONT), ('of', 0.115, 1.2, 0.1, FONT.replace('Sans-Bold', 'Serif-Italic')), ('ST.AGNES', -0.3, 1.2, 0.09, FONT), ('SCILLY', 0.0, 1.02, 0.08, FONT)): m.words(text, (-0.008, y, z - h / 2), (0, -1, 0), (0, 0, 1), h, 'marks', font)
    for y in (1.96, 0.94, -0.98, -2.0): m.box((-0.014, 0.0), (y - 0.235, y + 0.235), (0.8, 0.9), 'black', 0.004)
    for y in (2.42, -2.42): m.tube([(-0.014, y + 0.085 * math.cos(a), 0.86 + 0.048 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 24)], 0.014, 'white', 8); m.box((-0.012, 0.0), (y - 0.075, y + 0.075), (0.825, 0.895), 'black', 0.002); m.box((-0.016, 0.0), (y - 0.08, y + 0.08), (0.16, 0.28), 'black', 0.01)
    m.box((0.05, FORE), (-1.45, 1.45), (WET, F - 0.02), 'hull', 0.01); m.box((0.03, 9.52), (-HALF + 0.14, HALF - 0.14), (F - 0.03, F), 'deck', 0.004); m.box((0.02, 0.09), (-HALF + 0.12, HALF - 0.12), (F - 0.02, 1.47), 'hull', 0.008); m.box((FORE - 0.06, FORE), (-1.5, 1.5), (WET, SHEER), 'hull', 0.01)
    # the roller on the port bow's inner edge, on its plate
    p = side(10.3 / LONG, 1, -1); m.box((p.x - 0.45, p.x + 0.45), (p.y - 0.03, p.y + 0.25), (p.z - 0.06, p.z + 0.025), 'metal', 0.006)
    for e in (-0.2, 0.2): m.slab([(p.x + e, p.y - 0.07, p.z), (p.x + e, p.y + 0.2, p.z), (p.x + e, p.y + 0.13, p.z + 0.26), (p.x + e, p.y - 0.02, p.z + 0.26)], (0.015, 0, 0), 'metal')
    m.turned([(-0.19, 0.07), (-0.17, 0.07), (0, 0.04), (0.17, 0.07), (0.19, 0.07)], (p.x, p.y + 0.04, p.z + 0.14), (1, 0, 0), 'metal', 20)

AFT, DOORS, NOSE, CORNER, EAVE = 2.45, 7.1, 7.62, 6.72, 2.62; WIDE = 2.63; WALL = 3.32; Z0 = SHEER + 0.01  # the cabin: its after end, the wall with the doors in it, the middle block, where its rounded corners start
def cabin(m):
    lean = 0.05; T = EAVE - Z0
    plan = [(AFT, WIDE), (CORNER, WIDE)] + [(CORNER + (DOORS - CORNER) * math.sin(a), WIDE - 0.36 + 0.36 * math.cos(a)) for a in np.linspace(0.15, math.pi / 2, 8)] + [(DOORS, 0.95)]
    back = lambda z: AFT + 0.02 + 0.18 * (z - Z0) / T
    for q in (1, -1): m.sheet([[(back(Z0 + T * k) if x == AFT else x, q * (y - lean * k), Z0 + T * k) for k in np.linspace(0, 1, 5)] for x, y in (plan if q > 0 else plan[:-1])], 'white', 0.04, flip=q > 0)
    for q in (1, -1):  # below the level of her sides, down to the deck
        m.box((AFT, WALL + 0.02), sorted((q * (WIDE - 0.05), q * WIDE)), (F, Z0 + 0.01), 'white', 0.002); m.sheet([[(x, q * y, z) for z in (F, Z0 + 0.005)] for x, y in plan[1:]], 'white', 0.03, flip=q > 0) if q > 0 else m.sheet([[(x, q * y, z) for z in (F, Z0 + 0.005)] for x, y in plan[1:-1]], 'white', 0.03)
    y0, y1, top, deep = -1.82, -1.14, 2.52, 5.2  # the doorway to starboard, and the cabin seen through it: lining, floor, benches, the light of the after window
    m.box((DOORS - 0.04, DOORS), (-WIDE + 0.32, y0), (F, EAVE), 'white', 0.004); m.box((DOORS - 0.04, DOORS), (y1, -0.95), (F, EAVE), 'white', 0.004); m.box((DOORS - 0.04, DOORS), (y0, y1), (top, EAVE), 'white', 0.004)
    for y in (y0 - 0.45, y1 + 0.12): m.box((deep, DOORS - 0.04), (y - 0.01, y + 0.01), (F, 2.56), 'lining', 0)
    m.box((deep, DOORS), (y0 - 0.45, y1 + 0.12), (F - 0.0, F + 0.02), 'deck', 0); m.box((deep, DOORS), (y0 - 0.45, y1 + 0.12), (2.54, 2.56), 'lining', 0); m.box((deep - 0.02, deep), (y0 - 0.45, y1 + 0.12), (F, 2.56), 'lining', 0); m.window((deep, (y0 + y1) / 2 - 0.1, 2.1), (0, 1, 0), (0, 0, 1), 0.62, 0.5)
    m.box((deep, deep + 0.45), (y0 - 0.43, y1 + 0.1), (F + 0.36, F + 0.44), 'seat', 0.02); m.box((deep, deep + 0.08), (y0 - 0.43, y1 + 0.1), (F + 0.44, F + 0.85), 'seat', 0.02); m.box((deep + 0.05, deep + 0.4), (y0 - 0.43, y1 + 0.1), (F, F + 0.36), 'lining', 0)
    for s in ((y0 + 0.012, 1), (y1 - 0.012, 1)): m.beam((DOORS + 0.01, s[0], F), (DOORS + 0.01, s[0], top), 0.024, 0.05, 'frame')
    y = y1 + 0.03; m.box((DOORS + 0.03, DOORS + 0.78), (y, y + 0.04), (F + 0.06, 2.5), 'white', 0.012); [m.window((DOORS + 0.42, y + (0.041 if s > 0 else -0.001), 2.0), (-s, 0, 0), (0, 0, 1), 0.5, 0.66, 0.08) for s in (1, -1)]; [m.tube([(DOORS + 0.62, y + 0.02 + s * 0.02, 1.9), (DOORS + 0.62, y + 0.02 + s * 0.07, 1.9), (DOORS + 0.5, y + 0.02 + s * 0.07, 1.96)], 0.011, 'galv', 8) for s in (1, -1)]
    m.box((DOORS - 0.3, NOSE), (-0.97, 0.97), (F, EAVE + 0.1), 'white', 0.03, steps=3)
    # the porch: her sides and roof run on past the wall that closes the cabin, which has a doorway each side and a dark window. Two posts hold the roof's edge
    for q in (1, -1): m.slab([(back(Z0) - 0.0, q * (WIDE - 0.05), Z0), (WALL, q * (WIDE - 0.05), Z0), (WALL, q * (WIDE - lean - 0.05), EAVE), (back(EAVE), q * (WIDE - lean - 0.05), EAVE)], (0, q * 0.045, 0), 'white', 0.004); m.window(((2.71 + 3.09) / 2, q * (WIDE - 0.052 - lean * 0.46), 1.96), (q, 0, 0), (0, -q * lean / T, 1), 0.38, 0.65)
    gaps = [(1.24, 1.86, 2.46, F + 0.06), (-1.08, -0.42, 2.46, F + 0.06)]; edges = [-WIDE + 0.06] + sorted(y for g in gaps for y in g[:2]) + [WIDE - 0.06]
    for a, b in zip(edges[::2], edges[1::2]): m.box((WALL, WALL + 0.04), (a, b), (F, EAVE), 'white', 0.004)
    for a, b, hi, lo in gaps:
        m.box((WALL, WALL + 0.04), (a, b), (hi, EAVE), 'white', 0.004); m.box((WALL + 0.6, WALL + 0.62), (a - 0.3, b + 0.3), (F, EAVE), 'dim', 0); m.box((WALL + 0.02, WALL + 0.62), (a - 0.3, b + 0.3), (F, F + 0.02), 'deck', 0)
        for y in (a, b): m.beam((WALL - 0.005, y, F), (WALL - 0.005, y, hi), 0.05, 0.03, 'frame')
        for y in (a - 0.3, b + 0.3): m.box((WALL + 0.04, WALL + 0.62), (y - 0.01, y + 0.01), (F, EAVE), 'dim', 0)
        m.box((WALL + 0.04, WALL + 0.62), (a - 0.3, b + 0.3), (EAVE - 0.05, EAVE - 0.03), 'dim', 0)
    for y, w in ((-1.72, 0.7), (0.4, 0.9)): m.window((WALL - 0.002, y, 2.02), (0, -1, 0), (0, 0, 1), w, 0.62, 0.08)
    m.box((WALL - 0.42, WALL - 0.02), (-0.36, 1.16), (F, F + 0.42), 'white', 0.02)  # a locker to sit on, against it
    for y in (0.3, -1.3): m.tube([(AFT + 0.3, y, F), (AFT + 0.3, y, EAVE)], 0.022, 'white', 12); m.turned([(0, 0.06), (0.01, 0.06), (0.014, 0.03)], (AFT + 0.3, y, F), (0, 0, 1), 'galv', 14)
    m.box((AFT + 0.32, WALL), (-WIDE + 0.12, WIDE - 0.12), (EAVE - 0.03, EAVE - 0.018), 'white', 0); m.box((AFT + 0.22, AFT + 0.3), (-0.12, 0.02), (EAVE - 0.1, EAVE - 0.02), 'black', 0.01)
    # the roof: a slab with a lip that overhangs, a low coaming rail along each side
    out = [(AFT + 0.14, WIDE + 0.03), (CORNER + 0.1, WIDE + 0.03), (DOORS + 0.12, WIDE - 0.3), (DOORS + 0.12, -WIDE + 0.3), (CORNER + 0.1, -WIDE - 0.03), (AFT + 0.14, -WIDE - 0.03)]
    m.slab([(x, y, EAVE - 0.05) for x, y in out], (0, 0, 0.13), 'white', 0.02); R = EAVE + 0.08
    for q in (1, -1):
        m.rail([(AFT + 0.3, q * (WIDE - 0.06), R), (AFT + 0.3, q * (WIDE - 0.06), R + 0.07), (6.3, q * (WIDE - 0.06), R + 0.07), (6.3, q * (WIDE - 0.06), R)], 0.013); [m.tube([(x, q * (WIDE - 0.06), R), (x, q * (WIDE - 0.06), R + 0.07)], 0.01, 'white', 8) for x in np.linspace(3.2, 5.6, 4)]
        # side windows, two wide and one narrow; the narrow one round the corner; the door beside the middle block
        z = 1.96; y = lambda z: q * (WIDE - lean * (z - Z0) / T); up = (0, -q * lean / T, 1); acr = (-q, 0, 0)
        for x0, x1, h in ((5.23, 6.41, 0.66), (3.8, 5.0, 0.66), (2.71, 3.09, 0.65)): m.window(((x0 + x1) / 2, y(z), z), acr, up, x1 - x0, h, 0.09)
        a = 0.72; m.window((CORNER + (DOORS - CORNER) * math.sin(a), q * (WIDE - 0.36 + 0.36 * math.cos(a) - lean * 0.45 + 0.003), 1.99), (-q * math.cos(a) if q > 0 else math.cos(a), math.sin(a) * 1.0, 0), (0, 0, 1), 0.27, 0.68, 0.1)
        if q > 0:
            c = q * 1.5; m.box((DOORS - 0.01, DOORS + 0.035), sorted((c - 0.35, c + 0.35)), (F + 0.06, 2.56), 'white', 0.015); m.window((DOORS + 0.036, c, 2.0), (0, 1, 0), (0, 0, 1), 0.5, 0.66, 0.08)
            for z1 in (1.7, 2.3): m.box((DOORS + 0.03, DOORS + 0.055), sorted((c + 0.29 * q, c + 0.36 * q)), (z1, z1 + 0.11), 'galv', 0.004)
            for s in (-1, 1): m.tube([(DOORS + 0.04, c + s * 0.27, 1.92), (DOORS + 0.075, c + s * 0.27, 1.92), (DOORS + 0.08, c + s * 0.16, 1.96)], 0.011, 'galv', 8)
        m.rail([(DOORS + 0.05, q * 2.36, F + 0.3), (DOORS + 0.16, q * 2.36, F + 0.5), (DOORS + 0.16, q * 2.36, 2.3), (DOORS + 0.02, q * 2.36, 2.5)], 0.014)
        # the intakes on the roof, sloping up to a louvred face that looks forward
        b = q * 1.95; m.slab([(3.0, b - 0.34, R), (3.78, b - 0.34, R), (4.08, b - 0.34, R + 0.3), (3.98, b - 0.34, R + 0.35), (3.12, b - 0.34, R + 0.3)], (0, 0.68, 0), 'white', 0.015)
        for k in range(6): u = 0.14 + k * 0.145; px = 3.78 + 0.3 * u; m.box((px - 0.01, px + 0.016), (b - 0.27, b + 0.27), (R + 0.3 * u - 0.012, R + 0.3 * u + 0.012), 'grille', 0.002)
        # two lifebuoys, one on another, by the wheelhouse
        for k in range(2): lifebuoy(m, (6.4, q * 2.17, R + 0.055 + 0.105 * k), k * 0.4)
        m.turned([(0, 0.02), (0.05, 0.03), (0.08, 0.025)], (5.15, q * (WIDE - 0.03), 2.5), (0, q, 0), 'red', 12)
        m.words('ST.AGNES BOATING', (4.36, q * (WIDE - lean * 0.9 + 0.001), 2.45), acr, up, 0.105, wide=1.1)
        for x in (3.3, 3.55): [m.turned([(0, 0.008), (0.004, 0.005)], (x, y(zz), zz), (0, q, 0), 'galv', 8) for zz in np.arange(1.55, 2.5, 0.07)]
    # on the front of the middle block: a deck lamp, a vent, a horn
    m.box((NOSE, NOSE + 0.09), (-0.72, -0.62), (2.42, 2.63), 'metal', 0.01); m.box((NOSE, NOSE + 0.012), (-0.18, 0.02), (2.36, 2.4), 'black', 0.003); m.turned([(0, 0.035), (0.13, 0.04), (0.16, 0.075), (0.24, 0.08), (0.25, 0.07)], (NOSE + 0.08, 0.42, 2.52), (0.62, 0, -0.55), 'cream', 20); m.beam((NOSE, 0.42, 2.55), (NOSE + 0.1, 0.42, 2.5), 0.05, 0.05, 'white')

def lifebuoy(m, at, turn):
    c = V(at); R, r = 0.29, 0.056; n = 48
    m.sheet([[c + V((math.cos(a) * (R + r * 1.25 * math.cos(b)), math.sin(a) * (R + r * 1.25 * math.cos(b)), r * math.sin(b))) for b in np.linspace(0, 2 * math.pi, 15)] for a in np.linspace(0, 2 * math.pi, n + 1)], 'orange', face=lambda i, j: 'tape' if (i + 3) % 12 < 2 else 'orange', flip=True)
    m.tube([c + V((math.cos(a) * (R + 0.085 + 0.02 * abs(math.sin(2 * a))), math.sin(a) * (R + 0.085 + 0.02 * abs(math.sin(2 * a))), 0.0)) for a in np.linspace(0, 2 * math.pi, 40)], 0.006, 'white', 6)

def wheelhouse(m):
    B, T = EAVE + 0.06, 3.42  # sill of its walls, underside of its brow
    # plan at the foot and at the top, port side from aft: the after corner, the front corner, the middle of the front. It widens and leans out as it rises
    foot = [(5.62, 1.42), (7.5, 1.46), (7.72, 0.0)]; head = [(5.5, 1.56), (7.72, 1.66), (7.98, 0.0)]
    def wall(a, q, k, u): p, r = V((*foot[a], B)), V((*foot[a + 1], B)); s, t = V((*head[a], T)), V((*head[a + 1], T)); v = p.lerp(r, u).lerp(s.lerp(t, u), k); return V((v.x, v.y * q, v.z))
    def put(a, q, u, k, w, h, r=0.09, bar=None):
        d = wall(a, q, k, min(1, u + 0.05)) - wall(a, q, k, max(0, u - 0.05)); d = -d if q > 0 else d; up = wall(a, q, min(1, k + 0.1), u) - wall(a, q, k - 0.1, u); m.window(wall(a, q, k, u) + d.normalized().cross(up).normalized() * 0.006, d, up, w, h, r, bar)
    for q in (1, -1):
        for a in (0, 1): m.sheet([[wall(a, q, k, u) for k in np.linspace(0, 1, 7)] for u in np.linspace(0, 1, 9)], 'white', 0.04, flip=q > 0)
        m.tube([wall(0, q, k, 1) for k in (0, 1)], 0.03, 'white', 10)
        put(0, q, 0.7, 0.5, 0.9, 0.54, 0.09, 0.1 * q); put(0, q, 0.19, 0.5, 0.53, 0.54); put(1, q, 0.33, 0.5, 0.8, 0.55, 0.1)
    p, u = wall(1, 1, 0.5, 1), wall(1, 1, 0.9, 1) - wall(1, 1, 0.1, 1); m.window(p + V((0.02, 0, 0)), (0, 1, 0), u, 1.02, 0.55, 0.1); front = lambda y, k: wall(1, 1, k, 1 - abs(y) / 1.56)
    m.slab([(x, y, B - 0.0) for x, y in foot] + [(x, -y, B) for x, y in foot[-2::-1]], (0, 0, 0.03), 'white', 0.004)
    for y in (-0.7, 0.18, 1.05):  # wipers
        a, b = front(y - 0.12, 0.96) + V((0.05, 0, 0)), front(y + 0.06, 0.42) + V((0.045, 0, 0)); [m.tube([a + V((0, e, 0)), b + V((0, e, 0))], 0.007, 'black', 6) for e in (-0.018, 0.018)]; m.beam(b + V((-0.012, -0.05, 0.2)), b + V((-0.012, 0.05, -0.2)), 0.014, 0.02, 'black')
    m.slab([(5.62, -1.42, B), (5.62, 1.42, B), (5.5, 1.56, T), (5.5, -1.56, T)], (0.05, 0, 0), 'white', 0); [m.window((5.554, y, 3.06), (0, -1, 0), (-0.12, 0, T - B), 0.95, 0.58) for y in (-0.75, 0.75)]
    # the brow: a deep fascia that leans back as it rises, a roof cambered to the middle
    low = [(5.46, 1.66), (7.79, 1.71), (8.24, 0.62)]; top = [(5.5, 1.6), (7.56, 1.61), (7.98, 0.6)]
    ring = lambda pts, z: [(x, y, z) for x, y in pts] + [(x, -y, z) for x, y in pts[::-1]]
    a, b, c = ring(low, T), ring(low, T + 0.04), ring(top, T + 0.29); m.sheet([p + p[:1] for p in (a, b, c)], 'white', smooth=False, flip=True); m.slab([(6.7 + (x - 6.7) * 0.997, y * 0.997, z + 0.004) for x, y, z in a], (0, 0, 0.02), 'white', 0); m.sheet([[V(p).lerp(V((6.7, 0, T + 0.36)), k) for p in c + c[:1]] for k in (0, 0.35, 0.7, 1)], 'white', flip=True)
    up = V((-0.26, 0, 0.25)); on = lambda k: (8.24 - 0.26 * k + 0.001, T + 0.04 + 0.25 * k)
    for text, y, k, h, font in (('SPIRIT', -0.31, 0.52, 0.1, FONT), ('of', 0.012, 0.52, 0.11, FONT.replace('Sans-Bold', 'Serif-Italic')), ('ST.AGNES', 0.42, 0.52, 0.1, FONT), ('SCILLY', 0.0, 0.05, 0.085, FONT)): x, zz = on(k); m.words(text, (x, y, zz), (0, 1, 0), up, h, font=font)
    # aloft: the radar on its post, the tripod mast with its crosstree and light, whips, a satellite dome, a searchlight
    z = T + 0.34; m.turned([(0, 0.09), (0.02, 0.09), (0.03, 0.06), (0.36, 0.055), (0.4, 0.12), (0.42, 0.12)], (7.45, 0.0, z - 0.02), (0, 0, 1), 'white', 24); m.turned([(0, 0.2), (0.02, 0.235), (0.07, 0.25), (0.13, 0.25), (0.2, 0.225), (0.225, 0.17), (0.232, 0.0)], (7.45, 0.0, z + 0.4), (0, 0, 1), 'white', 40)
    m.tube([(5.72, 0, z - 0.03), (5.72, 0, z + 1.95)], 0.032, 'white', 14); [m.tube([(5.72 + dx, dy, z - 0.05), (5.72, 0, z + 0.85)], 0.019, 'white', 10) for dx, dy in ((0.7, 0.75), (0.7, -0.75))]
    m.tube([(5.72, 0, z + 0.92), (5.72, 0.42, z + 0.92)], 0.016, 'white', 10); m.tube([(5.72, 0.22, z + 0.92), (5.72, 0.22, z + 1.18)], 0.012, 'white', 8); m.turned([(0, 0.02), (0.05, 0.02)], (5.72, 0.22, z + 1.18), (0, 0, 1), 'black', 12); m.tube([(5.72, 0.4, z + 0.92), (5.87, 0.46, z + 0.52)], 0.012, 'white', 8)
    for h, r in ((1.6, 0.045), (1.95, 0.055)): m.turned([(0, r * 0.8), (0.02, r), (0.03, r * 0.9), (0.1, r * 0.9), (0.11, r), (0.13, r * 0.7)], (5.72 + (0.07 if h < 1.7 else 0), 0, z + h), (0, 0, 1), 'black', 16); m.box((5.72, 5.8), (-0.02, 0.02), (z + h - 0.02, z + h), 'white', 0.003)
    m.box((5.76, 5.84), (-0.05, 0.05), (z + 1.5, z + 1.7), 'white', 0.02)
    for x, y, h in ((5.6, 1.2, 1.9), (5.6, -1.25, 1.7), (6.6, -0.95, 1.5), (5.72, 0.05, 2.6)): m.turned([(0, 0.025), (0.12, 0.018), (0.16, 0.007), (h, 0.003)], (x, y, z - 0.1 if x != 5.72 else z + 0.9), (0, 0, 1), 'white', 8)
    for x, y in ((7.3, 1.12), (7.0, -1.25)): m.turned([(0, 0.012), (0.12, 0.012), (0.13, 0.05), (0.17, 0.055), (0.21, 0.035), (0.22, 0.0)], (x, y, z - 0.08), (0, 0, 1), 'white', 18)
    m.turned([(-0.1, 0.06), (-0.04, 0.085), (0.08, 0.09), (0.1, 0.08)], (7.6, 0.8, z + 0.12), (1, 0, 0), 'cream', 20); m.tube([(7.58, 0.8, z - 0.06), (7.58, 0.8, z + 0.05)], 0.02, 'black', 10)

def fittings(m):
    S = SHEER + 0.01
    for q in (1, -1):
        y = q * (HALF - 0.07)
        m.rail([(8.7, y, S), (8.7, y, S + 0.2), (9.45, y, S + 0.2), (9.55, y, S)], 0.016); m.rail([(8.55, y, S), (8.55, y, S + 0.22), (7.3, y, S + 0.22), (6.3, q * (WIDE + 0.02), S + 0.3)], 0.016); [m.tube([(x, y, S), (x, y, S + 0.22)], 0.013, 'white', 8) for x in (8.0, 7.4)]
        # the after deck's rails: two bars, falling away to the cabin
        m.rail([(AFT + 0.05, y, S + 0.29), (0.9, y, S + 0.29), (0.8, y, S)], 0.017); [m.tube([(x, y, S), (x, y, S + 0.29)], 0.015, 'white', 8) for x in (2.0, 1.45)]
        end = 1.05 if q > 0 else 0.06  # to port they stop at the raft
        for h in (0.43, 0.22): m.rail([(AFT + 0.05 if h < 0.3 else 0.8, y, S + h * 0.98), (0.09, y, S + h), (0.09, q * end, S + h)], 0.018, 0.2)
        m.tube([(0.8, y, S), (0.8, y, S + 0.42)], 0.018, 'white', 10)
        for x, yy in ((0.3, y), (0.09, q * 2.2), (0.09, q * 1.1)) + (((0.09, q * end),) if q < 0 else ()): m.tube([(x, yy, S), (x, yy, S + 0.43)], 0.018, 'white', 10); m.turned([(0, 0.045), (0.008, 0.045), (0.012, 0.02)], (x, yy, S), (0, 0, 1), 'galv', 12)
        [(m.box((a, b), sorted((q * 2.3, q * 2.74)), (F, F + 0.45), 'white', 0.02), m.box((a, b), sorted((q * 2.70, q * 2.735)), (S + 0.0, S + 0.29), 'white', 0.01)) for a, b in ((0.96, 1.68), (1.72, 2.4))]; m.box((0.12, 0.56), sorted((q * 0.02, q * 2.24)), (F, F + 0.45), 'white', 0.02)  # lockers to sit on, and the panels behind them
        # the bridge deck's steps and grab handle by the bow, fenders, mooring lines
        for x, mat, r, l in ((3.55, 'buff', 0.105, 0.56), (2.35, 'navy', 0.12, 0.62)): c = side(x / 12.2, 0.72, 1); m.turned([(-l / 2 - 0.05, 0.03), (-l / 2, 0.045), (-l / 2 + 0.06, r * 0.9), (-l / 2 + 0.12, r), (l / 2 - 0.12, r), (l / 2 - 0.06, r * 0.9), (l / 2, 0.045), (l / 2 + 0.05, 0.03)], (c.x, q * (c.y + r + 0.02), 0.86), (1, 0, 0), mat, 24); [m.tube([(c.x + e, q * (c.y + 0.05), 0.88), (c.x + e * 0.8, q * (HALF + 0.015), 1.3), (c.x + e * 0.7, y, S + 0.05)], 0.008, 'rope', 6) for e in (-l / 2, l / 2)]
        c = side(0.35 / 12, 0.6, 1); m.turned([(-0.34, 0.03), (-0.3, 0.05), (-0.24, 0.13), (-0.12, 0.165), (0.12, 0.165), (0.24, 0.13), (0.3, 0.05), (0.36, 0.03)], (c.x, q * (HALF + 0.19), 0.45), (0, 0, 1), 'buoy', 28); m.tube([(c.x, q * (HALF + 0.19), 0.8), (c.x, q * (HALF + 0.02), S), (c.x, y, S + 0.32)], 0.009, 'rope', 6)
    # the life raft in its white drum on the port quarter
    a = V((-0.06, 0.5, S + 0.54)); d = V((-0.17, 1, 0)).normalized(); m.turned([(-0.48, 0.06), (-0.47, 0.2), (-0.41, 0.28), (-0.35, 0.305), (-0.03, 0.315), (-0.02, 0.335), (0.02, 0.335), (0.03, 0.315), (0.35, 0.305), (0.41, 0.28), (0.47, 0.2), (0.48, 0.06)], a, d, 'white', 40)
    for e in (-0.22, 0.22): m.turned([(-0.02, 0.322), (0.02, 0.322)], a + d * e, d, 'black', 40); c = a + d * e; m.rail([(c.x + 0.26, c.y, S), (c.x + 0.26, c.y, S + 0.3), (c.x - 0.1, c.y, S + 0.2), (c.x + 0.12, c.y, S)], 0.018, 0.06, 'galv')
    ensign(m, V((0.05, -0.16, S)))
    # on the foredeck: a gate's box, coiled line, the bridge between the bows
    m.slab([(9.9, -2.4, S + 0.04), (10.45, -2.4, S + 0.08), (10.45, -2.4, S + 0.32), (10.15, -2.4, S + 0.48), (9.9, -2.4, S + 0.48)], (0, 0.5, 0), 'white', 0.02); m.tube([(8.7 + 0.2 * math.cos(a) * (1 + 0.07 * math.sin(3.7 * a)), -1.75 + 0.2 * math.sin(a), F + 0.02 + a * 0.003) for a in np.linspace(0, 32, 200)], 0.013, 'rope', 6)
    m.tube([(9.7, -2.7, S), (9.7, -2.7, S + 0.62)], 0.05, 'white', 18); m.turned([(0, 0.07), (0.03, 0.07)], (9.7, -2.7, S + 0.62), (0, 0, 1), 'white', 18)

def paint(p):  # blue, then the grey band at the water that steps up towards the stem, then black
    b, g, k = L.gloss((0.006, 0.022, 0.185), 0.3, 0.12, 0.08, (0.25, 0.26, 0.27), 0.16)(p), L.gloss((0.36, 0.38, 0.4), 0.5, 0.2, 0.1)(p), L.gloss((0.016, 0.018, 0.021), 0.2, 0.5, 0.15, rough=0.6)(p)
    top = p.m('ADD', 0.2, p.m('MULTIPLY', p.ramp(p.sep[0], 11.02, 11.24), 0.24)); u, v = p.ramp(p.m('SUBTRACT', p.sep[2], top), -0.003, 0.003), p.ramp(p.sep[2], 0.077, 0.083); weed = p.m('MULTIPLY', p.ramp(p.sep[2], 0.14, 0.0), p.ramp(p.noise(8, 7, 0.7), 0.35, 0.6))
    return p.mix(p.m('MULTIPLY', weed, 0.5), p.mix(v, k[0], p.mix(u, g[0], b[0])), (0.03, 0.045, 0.012)), p.lerp(v, k[1], p.lerp(u, g[1], b[1])), 0.0, p.lerp(u, g[3], b[3])

def spirit():
    m = Vessel('spirit'); hulls(m); m.bend(0, lambda p: V((p.x - 0.06 * (1 - p.z / 1.47) if p.x < 0.1 else p.x, p.y, p.z)))  # her stern leans out as it goes down
    n = len(m.parts); cabin(m); wide = lambda p: 0.3 * (1.85 - min(2.27, abs(p.y))) * min(1, max(0, (p.x - 6.5) / 0.55))  # the wall with the doors in slopes back from the middle block to the sides
    m.bend(n, lambda p: V((p.x + wide(p), p.y, p.z)) if abs(p.y) > 0.94 and p.z < 2.76 else p, lambda me: max(abs(v.co.y) for v in me.vertices) < 1.0 and min(v.co.y for v in me.vertices) < 0); wheelhouse(m); fittings(m); W = (0.74, 0.75, 0.74)
    m.cut('hull', lambda p: p.z - 0.2 - soft(p.x, 11.02, 11.24) * 0.24, lambda p: p.z - 0.08)
    return m.done({'hull': paint, 'white': L.gloss(W, 0.22, 0.06, 0.06, (0.4, 0.4, 0.38)), 'deck': lambda p: p.worn((0.33, 0.35, 0.36), 0.8, p.m('MULTIPLY', p.noise(220, 2), 0.0009), (0.22, 0.23, 0.23), much=0.1), 'glass': lambda p: (p.mix(p.ramp(p.noise(1.2, 3), 0.4, 0.7), (0.012, 0.016, 0.018), (0.035, 0.042, 0.045)), 0.04, 0.0, 0.0),
        'frame': lambda p: ((0.42, 0.44, 0.45), 0.4, 0.7, 0.0), 'black': L.rubber, 'fender': L.rubber, 'metal': L.galv, 'step': L.grey, 'lining': L.gloss((0.5, 0.5, 0.47), 0.1, 0.1, 0.05), 'dim': L.inside((0.05, 0.055, 0.06), 0.1), 'seat': L.inside((0.03, 0.05, 0.12), 0.2), 'galv': L.galv, 'grille': lambda p: ((0.1, 0.11, 0.12), 0.5, 0.0, 0.0), 'orange': L.gloss((0.72, 0.06, 0.012), 0.1, 0.35, 0.05, rough=0.45), 'tape': lambda p: ((0.7, 0.71, 0.7), 0.25, 0.0, 0.0), 'buoy': L.gloss((0.75, 0.07, 0.02), 0.2, 0.3, 0.0, rough=0.35),
        'red': L.gloss((0.5, 0.01, 0.01)), 'ink': lambda p: ((0.015, 0.016, 0.02), 0.35, 0.0, 0.0), 'marks': lambda p: ((0.75, 0.76, 0.75), 0.4, 0.0, 0.0), 'cream': L.gloss((0.62, 0.58, 0.47), 0.2, 0.2, 0.1), 'buff': L.gloss((0.6, 0.58, 0.5), 0.3, 0.3, 0.0, rough=0.5), 'navy': L.gloss((0.01, 0.018, 0.09), 0.2, 0.3, 0.0, rough=0.45), 'rope': L.rope, 'timber': L.timber})

if __name__ == '__main__':
    o = spirit(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv:  # from where each photograph was taken: eye, a point it looks at, log of the focal length in pixels, the picture's middle, roll; solved from marks on it
        for name, (w, h), c in CAMERAS:
            eye, to, f = V(c[:3]), V(c[3:6]), math.exp(c[6]); picture(o, f'/tmp/s/photo_{name}.png', eye, to, 50, w, h, 1) if not bpy.context.scene.world else None
            k = bpy.context.scene.camera; k.data.sensor_width = 36; k.data.lens = f / w * 36; k.data.shift_x, k.data.shift_y = (w / 2 - c[7]) / w, (c[8] - h / 2) / w; k.location = eye; k.matrix_world = Matrix.Translation(eye) @ ((to - eye).to_track_quat('-Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(-c[9], 4, 'Z'))
            r = bpy.context.scene.render; r.resolution_x, r.resolution_y = w, h; bpy.context.scene.cycles.samples = 10; r.filepath = f'/tmp/s/photo_{name}.png'; bpy.ops.render.render(write_still=True)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (6.6, 26, 3.0), (6.6, 0, 1.9), 62), ('bow', (22, -9, 3.0), (7, 0, 1.8), 55), ('top', (17, -7, 7.5), (6.5, 0, 1.8), 45), ('aft', (-8, 9, 5), (4, 0, 1.6), 42), ('fore', (15, 5, 5), (8, 0, 1.4), 50), ('porch', (-3.5, 2.5, 3.6), (3, -0.3, 1.5), 32), ('stern', (-13, -1.0, 3.4), (0, 0, 1.7), 75)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/spirit_{n}.png', eye, to, lens, *((1500, 850, 12) if 'big' in sys.argv else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get("SIZE", 4096)))
        # the game wants a boat's bow along its z, and her middle at the origin
        o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-6.7, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
