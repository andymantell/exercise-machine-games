# Pegasus, the pilot boat of St Mary's Harbour from May 2007: a Mustang Marine "RIBworker", 11.5 m by 3.81 m (Maritime Journal, June 2007, which counts six seats inside besides the two for her crew, and six on a frame that lifts out), of the same make as Cyclone and Hurricane (cyclone.py). From one photograph of her port side at sea, and from ahead as she lies far off on her mooring in Andrew Abbott's of November 2013 (flickr.com/photos/108060546@N06/10760289514), which gives her two aerials and the radar reflector their sides.
# Where it was taken from was worked out from the slots of her toe rail, which show on both sides of the bow, her posts and rubbers, her length and beam, and the tube of her sisters: 1 pixel off, about 1 cm. Her cabin's wall then falls within 5 cm of Cyclone's.
# Measured: the tube, rail, bow, cabin, windows, roof, mast, lamps, raft, rails and seats. Judged: her starboard side (taken as the port), the after face of the cabin, her stern, the inside, and what is under water. x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
SERIF = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
C = Curve([0, 0.68, 1.5, 4.6, 6.1, 7.5, 8.34, 9.06, 9.75, 10.4, 10.77, 11.27], [1.53, 1.55, 1.56, 1.56, 1.46, 1.28, 1.15, 1.04, 0.84, 0.57, 0.42, 0.29]); Z = Curve([0, 0.68, 1.7, 4.8, 6.6, 8.34, 9.7, 10.4, 10.77, 11.27], [0.48, 0.47, 0.49, 0.53, 0.63, 0.82, 1.0, 1.09, 1.13, 1.165])  # the middle of her tube
RR = Curve([0.0, 0.03, 0.4, 0.62, 0.95, 8.5, 11.27], [0.09, 0.1, 0.225, 0.295, 0.335, 0.335, 0.285])
EDGE = Curve([3.85, 4.85, 5.7, 7.0, 8.34, 8.82, 9.3, 9.75, 10.19, 10.59, 10.77], [1.62, 1.61, 1.53, 1.36, 1.14, 1.06, 0.925, 0.75, 0.54, 0.30, 0.18]); DECK = Curve([3.85, 4.85, 5.2, 7.0, 8.34, 8.82, 9.3, 9.75, 10.19, 10.59, 10.77], [0.93, 0.99, 1.0, 1.07, 1.13, 1.17, 1.225, 1.29, 1.37, 1.45, 1.485])  # her side deck
SW = lambda x, z: 1.315 - 0.135 * (x - 5.157) - 0.11 * (z - 1); FX = lambda y, z: 8.765 - 0.742 * (z - 1.213) - 0.70 * abs(y)  # her cabin's side; its windscreen, two flats that meet on the middle line
flip = lambda p, q: V((p[0], p[1] * q, p[2])); lerp = lambda a, b, t: a + (b - a) * t; F = 0.19; AFT = 5.16; E0, E1 = 1.42, 2.17  # the well's floor; the black band her windows are in
def edge(z):
    x = 7.9
    for _ in range(40): x = 0.5 * x + 0.5 * FX(SW(x, z), z)
    return V((x, SW(x, z), z))
def place(x, d, q, o=0.0): t = V((1, float(C(x, 1)), float(Z(x, 1)))).normalized(); s = V((-t.y, t.x, 0)).normalized(); u = t.cross(s); g = math.radians(d); p = V((x, float(C(x)), float(Z(x)))) + (s * math.cos(g) + u * math.sin(g)) * (float(RR(x)) + o); return flip(p, q)

def hull(m):
    keel = Curve([0.95, 7.0, 8.5, 9.2, 9.65, 10.14, 10.63, 10.76, 10.98, 11.3], [-0.45, -0.5, -0.44, -0.33, -0.2, 0.08, 0.36, 0.46, 0.69, 0.80]); cy, cz = Curve([0.95, 6.0, 7.5, 8.73, 9.6, 10.3, 10.8, 11.3], [1.33, 1.3, 1.17, 0.94, 0.68, 0.44, 0.27, 0.22]), Curve([0.95, 6.0, 7.5, 8.73, 9.6, 10.3, 10.98, 11.3], [0.0, 0.03, 0.14, 0.33, 0.52, 0.68, 0.78, 0.86]); xs = np.concatenate([np.linspace(0.95, 8, 26), np.linspace(8.2, 11.3, 28)])
    for q in (1, -1):
        def rib(x): k, a, b = float(keel(x)), float(cy(x)), float(cz(x)); return [flip((x, a * t, k + (b - k) * t ** 1.12), q) for t in np.linspace(0, 1, 9)] + [flip((x + 0.01, a + 0.05 * min(1, a * 3), b + 0.015), q), flip((x, float(C(min(x, 11.2))) * 0.97, float(Z(min(x, 11.2))) - 0.2), q)]
        m.sheet([rib(x) for x in xs], 'hull', flip=q > 0)
        for t, a, b in ((0.42, 1.2, 9.9), (0.72, 1.2, 10.1)):  # the spray rails
            pt = lambda x: flip((x, float(cy(x)) * t, float(keel(x)) + (float(cz(x)) - float(keel(x))) * t ** 1.12), q); m.sheet([[pt(x) + V((0, q * p * s, z * s)) for p, z in ((-0.035, 0.0), (0.0, -0.035), (0.03, -0.03), (0.012, 0.03))] for x in np.linspace(a, b, 44) for s in [min(1, (b - x) * 3 + 0.05)]], 'hull', flip=q > 0)
    m.slab([(0.95, y, z) for y, z in ((0, -0.45), (1.33, 0.0), (1.36, 0.3), (-1.36, 0.3), (-1.33, 0.0))], (0.03, 0, 0), 'hull', 0.004); [m.slab([(0.95, y, z) for y, z in ((q * 1.15, F), (q * 1.36, F), (q * 1.4, 0.72), (q * 1.15, 0.72))][::q], (0.02, 0, 0), 'black', 0.003) for q in (1, -1)]
    # the towing eye under her stem
    m.slab([(10.45, -0.012, 0.3), (10.68, -0.012, 0.28), (10.74, -0.012, 0.31), (10.75, -0.012, 0.38), (10.70, -0.012, 0.46), (10.5, -0.012, 0.34)], (0, 0.024, 0), 'hull', 0.004); m.turned([(-0.016, 0.022), (0.016, 0.022)], (10.70, 0, 0.34), (0, 1, 0), 'steel', 14)

def tubes(m):
    xs = np.concatenate([[0.0, 0.02], np.linspace(0.06, 0.95, 18), np.linspace(1.1, 8, 40), np.linspace(8.12, 11.27, 34)]); n = 48
    rib = lambda x, d: sum(h * max(0, 1 - abs(d - a) / w) for a, w, h in ((0, 4, 0.012), (-13, 4, 0.012), (34, 5, 0.01))) * min(1, max(0, (x - 0.9) * 3)) * min(1, max(0, (11.0 - x) * 3))
    for q in (1, -1):
        m.sheet([[place(x, d, q, rib(x, d if d < 180 else d - 360)) for d in np.linspace(-90, 270, n + 1)] for x in xs], 'tube', flip=q < 0)
        for x, d, r in ((0.0, -1, 0.09), (11.27, 1, 0.285)): p = V((x, float(C(x)) * q, float(Z(x)))); m.turned([(0, r), (0.012, r - 0.015), (0.02, 0.0)], p, (d, 0, 0), 'tube', 32)
        # a flat bar low on the tube, held by bolts, from the bow aft
        ax = np.linspace(4.2, 10.76, 60); ang = lambda x: -66 - 10 * soft(x, 10, 10.76); m.sheet([[place(x, ang(x) + dd, q, o) for dd, o in ((-3.6, 0.0), (-3.4, 0.012), (3.4, 0.012), (3.6, 0.0))] for x in ax], 'alloy', smooth=False, flip=q < 0)
        for x in np.arange(4.3, 10.75, 0.17): a, b = place(x, ang(x), q, 0.011), place(x, ang(x), q, 0.03); m.turned([(0, 0.012), (0.005, 0.009), (0.006, 0)], a, b - a, 'black', 8)

def bow(m):  # her bow ends in an orange box with two upright rubbers to push with
    for q in (1, -1):
        m.slab([flip(p, q) for p in ((10.72, 0.24, 1.49), (11.33, 0.27, 1.52), (11.33, 0.27, 0.90), (10.85, 0.25, 0.80))][::-q], (0, -q * 0.012, 0), 'paint', 0.003); m.box((11.33, 11.42), sorted((q * 0.14, q * 0.28)), (0.76, 1.555), 'rubber', 0.02); [m.turned([(0, 0.018), (0.006, 0.014), (0.008, 0)], (11.42, q * 0.21, z), (1, 0, 0), 'steel', 12) for z in (0.95, 1.18, 1.42)]
        m.rail([(11.30, q * 0.2, 1.50), (11.30, q * 0.2, 1.65), (11.20, q * 0.2, 1.65), (10.95, q * 0.2, 1.52)], 0.012, 0.05, 'paint'); m.turned([(-0.012, 0.035), (0.012, 0.035)], (11.36, q * 0.21, 0.74), (0, 1, 0), 'steel', 14); m.tube([(11.43, q * 0.12, 1.2), (11.44, q * 0.12, 1.0), (11.42, q * 0.12, 0.78)], 0.011, 'steel', 8)
    m.slab([(10.66, -0.26, 1.475), (11.33, -0.27, 1.515), (11.33, 0.27, 1.515), (10.66, 0.26, 1.475)], (0, 0, 0.014), 'paint', 0.003); m.slab([(11.33, -0.27, 0.80), (11.33, 0.27, 0.80), (11.33, 0.27, 1.52), (11.33, -0.27, 1.52)], (-0.012, 0, 0), 'paint', 0.002); m.slab([(10.85, -0.25, 0.76), (10.85, 0.25, 0.76), (11.33, 0.27, 0.84), (11.33, -0.27, 0.84)], (0, 0, 0.02), 'black', 0.002)
    m.box((10.68, 10.86), (-0.08, 0.08), (1.49, 1.51), 'alloy', 0.004); m.turned([(-0.07, 0.03), (-0.05, 0.04), (0.05, 0.04), (0.07, 0.03)], (10.76, 0, 1.55), (0, 1, 0), 'black', 16)

def decks(m):
    xs = np.linspace(4.85, 10.77, 54); camber = lambda x, y: float(DECK(x)) + 0.045 * min(1, (x - 4.8) / 3) * (1 - (y / float(EDGE(x))) ** 2)
    for q in (1, -1):
        for part, inner in ((xs[xs < 7.85], lambda x: 1.1 if x < 5.2 else SW(x, 1.06) - 0.05), (xs[xs > 7.7], lambda x: 0.0)): m.sheet([[(x, q * y, camber(x, y)) for y in np.linspace(inner(x), float(EDGE(x)), 6)] for x in part], 'grip', flip=q > 0)
        ex = np.linspace(3.85, 10.77, 64); m.sheet([[(x, q * (float(EDGE(x)) + o), float(DECK(x)) + h) for o, h in ((-0.035, 0.0), (0.0, 0.004), (0.006, -0.004), (0.012, -0.055), (0.013, -0.06), (0.018, -0.115), (0.0, -0.12), (-0.02, -0.22))] for x in ex], 'black', smooth=False, flip=q > 0, face=lambda i, j: 'alloy' if j == 4 else 'black')
        for x in np.arange(4.1, 10.7, 0.17): m.turned([(0, 0.011), (0.004, 0.008), (0.005, 0)], (x, q * (float(EDGE(x)) + 0.017), float(DECK(x)) - 0.088), (0.1, q, 0), 'black', 8)
        # a toe rail round the deck's edge: a black plate with long round-ended slots, one every 0.244 m
        E = lambda x, h, o=0.0: V((x, q * (float(EDGE(x)) - 0.03 + o), float(DECK(x)) + h)); xh = [10.768, 10.59, 10.396, 10.189, 9.974, 9.752, 9.526, 9.296, 9.062, 8.824, 8.583, 8.34] + list(np.arange(8.096, 5.0, -0.243))
        cuts = [10.82] + [(a + b) / 2 for a, b in zip(xh, xh[1:])] + [xh[-1] - 0.12]; low, high = 0.0, 0.112
        for x, a, b in zip(xh, cuts[1:], cuts):
            hw = 0.078 if x < 10.7 else 0.032; k = min(hw, (b - a) * 0.36); slot = [(x + sx * (k - 0.024) + 0.024 * math.cos(t), 0.057 + 0.024 * math.sin(t)) for sx, t0 in ((1, -90), (-1, 90)) for t in np.radians(np.linspace(t0, t0 + 180, 7))]; n = len(slot)
            box = [(b, low)] * 0; box = [(lerp(x, b, 1), low), (b, (low + high) / 2 - 0.0), (b, high)]; rim = []
            for i, (u, w) in enumerate(slot):  # each corner of the slot goes to the nearest place on the panel's rim
                dx, dz = u - x, w - 0.057; s = min(((b if dx > 0 else a) - x) / dx if abs(dx) > 1e-6 else 9e9, ((high - 0.057) if dz > 0 else (low - 0.057)) / dz if abs(dz) > 1e-6 else 9e9); rim.append((x + dx * s, 0.057 + dz * s))
            corners = {(a, low), (a, high), (b, low), (b, high)}
            for cx, cz in corners: i = min(range(n), key=lambda i: (rim[i][0] - cx) ** 2 + ((rim[i][1] - cz) * 2) ** 2); rim[i] = (cx, cz)
            c = lambda r: r + r[:1]; [m.sheet([[E(u, w, o) for u, w in c(rim)], [E(u, w, o) for u, w in c(slot)]], 'black', smooth=False, flip=(q > 0) != (o < 0)) for o in (0.003, -0.003)]
        m.tube([E(x, high) for x in np.linspace(xh[-1] - 0.12, 10.82, 60)], 0.008, 'black', 8)
        # the well: coamings, a step down from the side deck, her rails aft with a low one under
        m.box((0.95, 5.2), sorted((q * 1.12, q * 1.15)), (F, 0.94), 'alloy', 0.004); m.box((0.95, 3.9), sorted((q * 1.12, q * 1.34)), (0.90, 0.94), 'alloy', 0.006); m.sheet([[(x, q * y, float(DECK(max(x, 3.85)))) for y in np.linspace(1.1, float(EDGE(max(x, 3.85))) - 0.03, 4)] for x in np.linspace(3.88, 4.86, 8)], 'grip', flip=q > 0); m.box((3.86, 3.9), sorted((q * 1.12, q * 1.6)), (0.72, 0.93), 'black', 0.004)
        z = 1.245; m.rail([(3.86, q * 1.33, 0.93), (3.75, q * 1.35, z + 0.01), (0.74, q * 1.36, z - 0.015), (0.66, q * 1.33, 0.80)], 0.019, 0.06, 'steel'); m.rail([(3.80, q * 1.345, 1.05), (0.70, q * 1.35, 0.99)], 0.014, 0.1, 'steel'); [m.tube([(x + 0.05, q * 1.33, 0.92), (x - 0.05, q * 1.355, z - 0.004)], 0.016, 'steel', 10) for x in (2.42, 1.15)]
    lifebuoy(m, (2.45, 1.41, 1.06), 0.3, (0.0, 1, 0.12)); lifebuoy(m, (2.45, -1.41, 1.06), 0.3, (0.0, -1, 0.12))
    for q in (1, -1):  # a round buoy at each quarter, and warps made up on the rail
        c = V((0.74, q * 1.29, 0.85)); m.turned([(-0.20, 0.02)] + [(-0.2 * math.cos(a), 0.2 * math.sin(a)) for a in np.linspace(0.12, 2.9, 14)] + [(0.215, 0.045), (0.25, 0.04), (0.255, 0.0)], c, (0.25, 0, 1), 'buoy', 28); m.tube([c + V((0.06, 0, 0.25)), (0.86, q * 1.35, 1.23)], 0.009, 'line', 6)
        r = np.random.default_rng(6 + q)
        for k in range(13): s = r.uniform(0.75, 1.1); o = r.uniform(-0.05, 0.05); m.tube([V((1.18 + o * 1.4 + (0.05 + 0.012 * (k % 4)) * math.sin(t) * (1.2 - 0.5 * math.cos(t)), q * (1.375 + 0.014 * (k % 3)), 1.245 - 0.21 * s + 0.225 * s * math.cos(t))) for t in np.linspace(0, 2 * math.pi, 22)], 0.010, 'hemp' if k % 4 else 'line', 6)
    m.box((0.95, 5.35), (-1.13, 1.13), (F - 0.03, F), 'mat', 0.0); m.box((0.92, 0.96), (-1.13, 1.13), (0.2, 0.66), 'black', 0.004)
    # the engine's casing aft of the seats with a pale lid, a hand rail over it
    m.box((1.0, 2.12), (-0.62, 0.62), (F, 0.86), 'alloy', 0.008); m.box((0.98, 2.14), (-0.65, 0.65), (0.86, 0.905), 'case', 0.015); m.rail([(1.30, 0.0, 0.9), (1.32, 0.0, 1.34), (2.02, 0.0, 1.37), (2.06, 0.0, 0.9)], 0.017, 0.08, 'steel'); m.tube([(1.31, 0.0, 1.17), (2.04, 0.0, 1.18)], 0.013, 'steel', 8); m.tube([(1.47, 0, 0.9), (1.47, 0, 1.345)], 0.013, 'steel', 8)

def seats(m):  # six seats back to back on a frame that lifts out, three facing each side: pale shells, blue pads, an arm each side
    m.box((2.26, 3.78), (-0.42, 0.42), (F, 0.72), 'black', 0.01); m.box((2.2, 3.82), (-0.5, 0.5), (0.72, 0.76), 'black', 0.006)
    for q in (1, -1):
        for x in (2.49, 3.01, 3.53):
            f = lambda w, d, h: V((x + w, q * d, h)); W = 0.205
            back = [(0.145, 0.93), (0.115, 1.15), (0.085, 1.42), (0.07, 1.56)]; ww = lambda h: W * (1 - 0.18 * soft(h, 1.25, 1.56))
            for off, fl in ((0.0, q > 0), (-0.035, q < 0)): m.sheet([[f(w * ww(h), d + off + 0.02 * abs(w) ** 4, h) for w in np.linspace(-1, 1, 7)] for d, h in back[:3]], 'shell', flip=fl)
            rim = lambda off: [f(-ww(1.42), 0.085 + off, 1.42), f(-ww(1.56), 0.07 + off, 1.545), f(-ww(1.56) + 0.03, 0.07 + off, 1.565), f(ww(1.56) - 0.03, 0.07 + off, 1.565), f(ww(1.56), 0.07 + off, 1.545), f(ww(1.42), 0.085 + off, 1.42)]; hole = lambda off: [f(-0.12, 0.085 + off, 1.45), f(-0.115, 0.075 + off, 1.51), f(-0.1, 0.073 + off, 1.525), f(0.1, 0.073 + off, 1.525), f(0.115, 0.075 + off, 1.51), f(0.12, 0.085 + off, 1.45)]; cl = lambda r: r + r[:1]
            for off, fl in ((0.0, q > 0), (-0.035, q < 0)): m.sheet([cl(rim(off)), cl(hole(off))], 'shell', smooth=False, flip=not fl)  # the hand hole at the top
            m.sheet([rim(0.0), rim(-0.035)], 'shell', smooth=False, flip=q < 0); m.sheet([cl(hole(0.0)), cl(hole(-0.035))], 'shell', smooth=False, flip=q > 0); [m.sheet([[f(s * ww(h), d + o, h) for o in (0.02, -0.035)] for d, h in back[:3]], 'shell', smooth=False, flip=(s > 0) == (q > 0)) for s in (1, -1)]
            m.slab([f(w * 0.14, d + 0.012, h) for w, d, h in ((-1, 0.142, 0.97), (1, 0.142, 0.97), (0.95, 0.093, 1.36), (-0.95, 0.093, 1.36))][::q], (0, q * 0.018, 0), 'pad', 0.008)
            pan = [(0.13, 0.93), (0.2, 0.90), (0.40, 0.925), (0.52, 0.935), (0.555, 0.92), (0.56, 0.895)]; m.sheet([[f(w * W, d, h + 0.02 * abs(w) ** 4) for w in np.linspace(-1, 1, 7)] for d, h in pan], 'shell', flip=q < 0); m.sheet([[f(w * W, d, h - 0.035) for w in np.linspace(-1, 1, 7)] for d, h in pan[:5]], 'shell', flip=q > 0); m.slab([f(w * 0.155, d, h) for w, d, h in ((-1, 0.18, 0.915), (1, 0.18, 0.915), (1, 0.52, 0.95), (-1, 0.52, 0.95))][::q], (0, 0, 0.016), 'pad', 0.008)
            m.box((x - 0.12, x + 0.12), sorted((q * 0.2, q * 0.46)), (0.76, 0.9), 'black', 0.01)
        for x in (2.23, 2.75, 3.27, 3.79): m.rail([(x, q * 0.13, 1.16), (x, q * 0.5, 1.19), (x, q * 0.535, 0.86)], 0.014, 0.08, 'white')

def cabin(m):
    ZT = 2.205; SH = lambda x: 2.515 + 0.02 * max(0, (6.3 - x)) + 0.03 * max(0, x - 6.6); YS = lambda x: 0.72 - 0.03 * max(0, x - 6.3)  # her eaves; the shoulder of her roof
    for q in (1, -1):
        k0 = len(m.parts); P = lambda x, z, o=0.0: flip((x, SW(x, z) + o, z), q); S = lambda u, z, o=0.0: flip(edge(z).lerp(V((FX(0, z), 0, z)), u) + V((0.75 * o, 0.6 * o, 0.3 * o)), q); r = (lambda c: c) if q < 0 else (lambda c: [c[1], c[0], c[3], c[2]]); aft = lambda z: AFT - 0.02 * (z - 1)
        g = lambda f0, f1, zs, mat, n=6: m.sheet([[P(lerp(f0(z), f1(z), u), z) for z in zs] for u in np.linspace(0, 1, n)], mat, 0.03, flip=q > 0, smooth=False)
        g(aft, lambda z: edge(z).x, np.linspace(0.94, E0, 4), 'paint', 9); g(aft, lambda z: 5.30, np.linspace(E0, E1, 4), 'paint', 2); g(aft, lambda z: edge(z).x, (E1, ZT), 'paint', 9)
        front = lambda z: 7.50 - 0.34 * (z - E0) + 0.09  # forward of here the pillar at the corner is plain
        wall(m, r([P(6.42, E0), P(5.30, E0), P(5.30, E1), P(6.42, E1)]), r([P(6.255, 1.49), P(5.375, 1.49), P(5.375, 2.13), P(6.29, 2.13)]), 0.05, 0.03, 'band'); wall(m, r([P(front(E0), E0), P(6.42, E0), P(6.42, E1), P(front(E1), E1)]), r([P(7.49, 1.535), P(6.53, 1.515), P(6.55, 2.13), P(7.28, 2.13)]), 0.05, 0.03, 'band'); g(front, lambda z: edge(z).x, np.linspace(E0, E1, 4), 'band', 2); m.beam(P(6.955, 1.5, -0.005), P(6.98, 2.14, -0.005), 0.035, 0.02, 'band', P(7, 2, 1) - P(7, 2))
        # the windscreen: two panes in a black surround, orange under them; the brow over them runs back to the roof
        m.sheet([[S(u, z) for z in (1.06, 1.2, E0)] for u in np.linspace(0, 1, 6)], 'paint', 0.03, flip=q > 0, smooth=False); wall(m, r([S(0, E0), S(1, E0), S(1, E1), S(0, E1)])[::1] if q > 0 else [S(1, E0), S(0, E0), S(0, E1), S(1, E1)], r([S(0.07, 1.475), S(0.92, 1.485), S(0.92, 2.125), S(0.07, 2.125)]) if q > 0 else [S(0.92, 1.485), S(0.07, 1.475), S(0.07, 2.125), S(0.92, 2.125)], 0.07, 0.03, 'band')
        top = [V((7.707 + 0.02 - 0.42 * y, y, 2.494 + 0.035 * (1 - y / 0.72))) for y in np.linspace(YS(7.3), 0, 6)]; mid = [flip(S(u, 2.26), q) for u in np.linspace(0, 1, 6)]; low = [flip(S(u, E1), q) for u in np.linspace(0, 1, 6)]
        m.sheet([[flip(p, q) for p in row] for row in (low, mid, top)], 'paint', 0.0, flip=q > 0, smooth=False); fr = top[0]
        # her roof: a broad bevel from the eaves to the shoulder, nearly flat over the middle, cut back at its after end
        X = np.linspace(0, 1, 12); e = edge(ZT); ev = lambda t: flip((lerp(5.10, e.x, t), SW(lerp(5.10, e.x, t), ZT) + 0.028 * (1 - t), ZT), q); sh = lambda t: flip((lerp(5.38, fr.x, t), lerp(YS(5.38), fr.y, t), lerp(SH(5.38), fr.z, t) - 0.03 * math.sin(math.pi * t) * 0.6), q); md = lambda t: V((lerp(5.36, 7.727, t), 0, lerp(2.575, 2.529, t)))
        m.sheet([[ev(t), sh(t)] for t in X], 'paint', smooth=False, flip=q < 0); m.sheet([[sh(t), sh(t).lerp(md(t), 0.5), md(t)] for t in X], 'paint', smooth=False, flip=q < 0); m.sheet([[ev(0), sh(0)], [V((5.08, 0, ZT + 0.03)), md(0)]], 'paint', smooth=False, flip=q > 0); m.sheet([[P(e.x, ZT), S(0, 2.26)], [sh(1), flip(fr, q)]], 'paint', smooth=False, flip=q > 0)
        tree = m.wall(k0)
        m.sheet([[ev(t), ev(t) + V((0, q * 0.004, -0.02)), ev(t) + V((0, -q * 0.03, -0.028))] for t in X], 'paint', smooth=False, flip=q > 0); [m.beam(P(5.25, z, 0.012), P(7.45, z, 0.012), 0.012, 0.02, 'black', P(6, 2, 1) - P(6, 2)) for z in (2.178, 2.135)]  # her gutter and the seam under it
        # the after wall and its doorway
        m.slab([(AFT, q * y, z) for y, z in ((0.36, 0.9), (1.3, 0.94), (SW(AFT, 2.2) - 0.01, 2.2), (0.6, 2.24), (0.36, 2.24))][::-q], (0.035, 0, 0), 'paint', 0.0); m.box((AFT, AFT + 0.035), sorted((q * 0.36, q * 1.13)), (F, 0.92), 'paint', 0.0); frame(m, [V((AFT, q * y, z)) for y, z in ((1.05, 1.42), (0.5, 1.42), (0.5, 2.0), (1.02, 2.0))][::1] if q > 0 else [V((AFT, q * y, z)) for y, z in ((0.5, 1.42), (1.05, 1.42), (1.02, 2.0), (0.5, 2.0))], 0.06, mat='black'); m.tube([(5.06, q * 1.245, 0.98), (5.06, q * 1.13, 2.2)], 0.019, 'paint', 10)
        # the long hand rail: from over the foredeck along her eaves; and a black one above it that stops at the brow
        m.rail([(9.50, 0, 2.15), (9.49, q * 0.17, 2.15), (9.36, q * 0.25, 2.15), (7.72, q * 1.005, 2.16), (7.4, q * (SW(7.4, 2.17) + 0.06), 2.17), (5.12, q * (SW(5.12, 2.18) + 0.06), 2.185)], 0.019, 0.08, 'steel'); [m.tube([P(x, 2.17, -0.005), P(x, 2.18, 0.06)], 0.011, 'steel', 8) for x in (7.3, 6.55, 5.85, 5.2)]
        m.rail([(9.54, 0, 2.27), (9.53, q * 0.17, 2.27), (9.40, q * 0.25, 2.27), (7.68, q * 0.93, 2.285), (7.60, q * 0.93, 2.26)], 0.017, 0.07, 'black'); m.rail([(9.10, q * 0.26, 1.22), (9.115, q * 0.262, 2.26)], 0.022, 0.05, 'steel'); m.turned([(0, 0.05), (0.012, 0.05), (0.014, 0.02)], (9.10, q * 0.26, 1.225), (0, 0, 1), 'steel', 14)
        # lettering
        across = P(5.4, 1.29) - P(7.7, 1.29) if q > 0 else P(7.7, 1.29) - P(5.4, 1.29); k = len(m.parts); c0 = P(6.60, 1.235, 0.003); m.words("ST .MARY'S HARBOUR", c0, tuple(across), (0, -q * 0.11, 1), 0.15, 'ink', SERIF, 1.0); w = across.normalized(); m.bend(k, lambda p, c0=c0, w=w: p + w * ((p - c0).dot(w) * 0.33)); a, b, c = ev(0.72).lerp(sh(0.72), 0.32), ev(0.2).lerp(sh(0.2), 0.32), sh(0.45) - ev(0.45); k = len(m.parts); c0 = a.lerp(b, 0.5) + V((0, q * 0.004, 0.004)); m.words('PILOTS', c0, tuple(b - a if q > 0 else a - b), tuple(c), 0.19, 'ink', SERIF, 1.0); w = (b - a).normalized(); nn = (b - a).cross(c).normalized(); nn = nn if nn.z > 0 else -nn; laid = lambda p, d: (tree.ray_cast(p + nn * 0.3, -nn)[0] or p - nn * d) + nn * (d + 0.009); m.bend(k, lambda p, c0=c0, w=w: laid(p + w * (p - c0).dot(w), max(0.0, (p - c0).dot(nn))))
        # the wiper on each pane, a filler under the glass
        n = (S(0, 1.5) - S(1, 1.5)).cross(V((0, 0, 1))).normalized(); n = n if n.x > 0 else -n; a, b = S(0.62, 1.36), S(0.52, 1.80); [m.tube([a + n * 0.05 + V((0, k, 0)), b + n * 0.05 + V((0, k, 0))], 0.006, 'black', 6) for k in (0.0, 0.03)]; m.beam(S(0.62, 1.55) + n * 0.035, S(0.42, 2.06) + n * 0.035, 0.012, 0.022, 'black', n); m.turned([(0, 0.03), (0.05, 0.03), (0.06, 0.0)], a, n, 'black', 12)
        p = P(8.02, 1.205); o = P(8.02, 1.205, 1) - p; m.turned([(0, 0.05), (0.012, 0.046), (0.014, 0.025)], p, o, 'marks', 22); m.turned([(0.0, 0.026), (0.016, 0.024), (0.017, 0)], p, o, 'black', 18)
        # inside: her crew's two seats and six behind them, their places judged
        for x, y in ((7.12, 0.60), (6.58, 0.64), (6.06, 0.66), (5.54, 0.68)): m.box((x - 0.22, x + 0.22), sorted((q * (y - 0.24), q * (y + 0.24))), (0.78, 0.92), 'trim', 0.04); m.box((x - 0.29, x - 0.17), sorted((q * (y - 0.23), q * (y + 0.23))), (0.9, 1.52), 'trim', 0.05); m.box((x - 0.28, x - 0.18), sorted((q * (y - 0.13), q * (y + 0.13))), (1.54, 1.74), 'dark', 0.04); m.box((x - 0.16, x + 0.16), sorted((q * (y - 0.16), q * (y + 0.16))), (F, 0.78), 'dark', 0.02)
        m.sheet([[P(x, z, -0.035) for z in (F + 0.2, E0)] for x in (AFT, 7.8)], 'room', smooth=False, flip=q < 0)
    for q in (1, -1): m.sheet([[(AFT + 0.07, q * y, z) for y in (0.25, 0.5, 1.02)] for z in (F, 1.42)], 'room', smooth=False, flip=q < 0); m.sheet([[(AFT + 0.07, q * y, z) for y in (0.26, 0.48)] for z in (1.42, 2.0)], 'room', smooth=False, flip=q < 0); m.sheet([[(AFT + 0.07, q * y, z) for y in (0.0, 0.5, 1.02)] for z in (2.0, 2.18)], 'room', smooth=False, flip=q < 0)
    m.box((AFT, 8.0), (-0.95, 0.95), (F, F + 0.01), 'room', 0); m.box((7.55, 7.95), (-0.86, 0.86), (F, 1.36), 'dark', 0.04); m.box((7.6, 7.72), (0.15, 0.75), (1.36, 1.56), 'dark', 0.02); m.turned([(-0.012, 0.17), (0.0, 0.185), (0.012, 0.17)], (7.42, 0.45, 1.34), (-1, 0, 0.5), 'dark', 24); m.sheet([[(x, y * j, z - 0.03) for j in (-1, 0, 1)] for x, y, z in ((5.2, 1.1, 2.2), (6.4, 0.95, 2.2), (7.4, 0.8, 2.2))], 'room', smooth=False)
    m.box((AFT, AFT + 0.04), (-0.36, 0.36), (F, F + 0.08), 'paint', 0.004); m.box((AFT + 0.04, AFT + 0.06), (-0.4, 0.4), (F + 0.05, 2.22), 'paint', 0.004); frame(m, [V((AFT + 0.04, y, z)) for y, z in ((0.24, 1.42), (-0.24, 1.42), (-0.24, 2.0), (0.24, 2.0))], 0.05, mat='black')

def roof(m):
    R = 2.53  # the top of her roof on the middle line
    # the radar on its pedestal, a horn beside it
    lo, hi = [[(6.95 + sx * a, sy * b, z) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for a, b, z in ((0.17, 0.2, R - 0.03), (0.13, 0.16, R + 0.13))]; m.sheet([lo + lo[:1], hi + hi[:1]], 'paint', smooth=False, flip=True); m.slab([V(p) for p in hi], (0, 0, 0.004), 'paint', 0); c1 = [(6.99, R + 0.1, 0.05), (6.99, R + 0.27, 0.05), (6.99, R + 0.345, 0.12)]
    m.turned([(0.0, 0.05), (0.18, 0.05), (0.24, 0.11), (0.255, 0.11), (0.256, 0)], (6.98, 0, R + 0.1), (0, 0, 1), 'paint', 20); m.turned([(0, 0.17), (0.02, 0.235), (0.045, 0.255)], (7.0, 0, 2.845), (0, 0, 1), 'dark', 44); m.turned([(0.045, 0.255), (0.06, 0.262), (0.17, 0.252), (0.21, 0.235), (0.235, 0.19), (0.245, 0.0)], (7.0, 0, 2.845), (0, 0, 1), 'marks', 44)
    f = lambda t, z: V((7.0 + 0.2605 * math.sin(t), 0.2605 * math.cos(t), z))
    for q in (1, -1): k = len(m.parts); m.words('SIMRAD', (7.0, q * 0.2605, 2.925), (-q, 0, 0), (0, 0, 1), 0.075, 'ink', FONT, 1.15); m.bend(k, lambda p, q=q: V((7.0 + (abs(p.y) + 0.0) * math.sin((p.x - 7.0) / 0.2605), q * abs(p.y) * math.cos((p.x - 7.0) / 0.2605), p.z)))
    m.turned([(-0.06, 0.03), (0.0, 0.055), (0.05, 0.062), (0.055, 0.04)], (6.80, 0.24, 2.60), (0.1, 1, 0), 'black', 20)
    # a searchlight forward, a shelf of orange lamps behind it
    m.turned([(0, 0.05), (0.02, 0.05), (0.03, 0.025), (0.09, 0.025)], (7.60, 0, R - 0.02), (0, 0, 1), 'marks', 18); m.turned([(-0.12, 0.0), (-0.115, 0.05), (-0.05, 0.085), (0.05, 0.1), (0.07, 0.1)], (7.62, 0, 2.625), (1, 0.12, 0.05), 'marks', 26); m.turned([(0.0, 0.098), (0.012, 0.09), (0.013, 0)], V((7.62, 0, 2.625)) + V((1, 0.12, 0.05)).normalized() * 0.066, (1, 0.12, 0.05), 'black', 26)
    for q in (1, -1): m.box((7.2, 7.44), sorted((q * 0.2, q * 0.46)), (2.52, 2.585), 'paint', 0.01); m.box((7.44, 7.455), sorted((q * 0.215, q * 0.445)), (2.528, 2.578), 'black', 0.003)
    m.turned([(0, 0.02), (0.1, 0.02), (0.11, 0.045), (0.16, 0.04), (0.18, 0.0)], (7.2, -0.12, R - 0.02), (0, 0, 1), 'black', 16); m.box((6.52, 6.78), (-0.42, -0.2), (R - 0.02, 2.70), 'case', 0.02); m.box((6.36, 6.46), (0.1, 0.22), (R - 0.02, 2.62), 'paint', 0.008)
    # the mast: a black tube that leans aft from an orange foot, held by two stays, with a red lamp, a floodlight, a radar reflector and lamps at its head
    m.slab([(6.44, -0.05, R - 0.03), (6.10, -0.05, R - 0.03), (6.20, -0.05, 2.63), (6.38, -0.05, 2.63)][::-1], (0, 0.1, 0), 'paint', 0.01); m.tube([(6.30, 0, 2.58), (5.965, 0, 3.59)], 0.043, 'black', 18)
    for q in (1, -1): m.tube([(6.08, q * 0.02, 3.24), (5.69, q * 0.25, R - 0.01)], 0.02, 'black', 10); m.turned([(0, 0.045), (0.01, 0.045), (0.012, 0)], (5.69, q * 0.25, R - 0.005), (0, 0, 1), 'black', 14)
    m.rail([(6.16, 0, 3.02), (6.43, 0, 3.04), (6.43, 0, 3.12)], 0.022, 0.05, 'black'); m.turned([(0, 0.045), (0.01, 0.045), (0.012, 0.04), (0.1, 0.04), (0.105, 0.045), (0.125, 0.04), (0.13, 0)], (6.43, 0, 3.10), (0, 0, 1), 'redlamp', 20)
    m.slab([(6.27, -0.07, 3.60), (5.72, -0.07, 3.60), (5.72, 0.07, 3.60), (6.27, 0.07, 3.60)], (0, 0, 0.012), 'black', 0.003); m.slab([(6.2, -0.03, 3.60), (5.78, -0.03, 3.60), (5.93, -0.03, 3.53), (6.02, -0.03, 3.53)], (0, 0.06, 0), 'black', 0.004); m.box((6.13, 6.24), (-0.09, 0.09), (3.63, 3.75), 'black', 0.015); m.box((6.24, 6.248), (-0.075, 0.075), (3.645, 3.735), 'marks', 0.002)
    m.turned([(0, 0.06), (0.03, 0.06), (0.035, 0.122), (0.06, 0.127), (0.39, 0.127), (0.41, 0.11), (0.412, 0)], (5.97, 0.2, 3.639), (0, 0, 1), 'marks', 32); m.slab([(6.02, 0.02, 3.60), (6.02, 0.24, 3.60), (5.9, 0.24, 3.60), (5.9, 0.02, 3.60)][::-1], (0, 0, 0.012), 'black', 0.003)
    m.rail([(5.86, 0, 4.0), (5.83, 0, 4.06), (6.06, 0, 4.09), (6.06, 0, 4.14)], 0.024, 0.02, 'black'); m.rail([(5.84, 0, 4.03), (5.73, 0, 4.27), (5.53, 0, 4.28), (5.53, 0, 4.33)], 0.024, 0.03, 'black')
    for x, z in ((6.06, 4.12), (5.53, 4.31)): m.turned([(0, 0.048), (0.012, 0.048), (0.014, 0.043), (0.09, 0.043), (0.092, 0.048), (0.115, 0.046), (0.118, 0)], (x, 0, z), (0, 0, 1), 'marks', 20, ); m.turned([(0, 0.05), (0.022, 0.048), (0.024, 0)], (x, 0, z + 0.095), (0, 0, 1), 'black', 20)
    # her aerials, and a line from the mast's head down to the raft
    for a, b in (((5.90, 0, 4.05), (5.66, 0, 7.0)), ((6.87, -0.36, 2.51), (6.81, -0.36, 5.0)), ((6.82, 0.36, 2.5), (6.84, 0.36, 5.0))): d = V(b) - V(a); l = d.length; m.turned([(0, 0.018), (0.18, 0.016), (0.19, 0.011), (l * 0.6, 0.008), (l, 0.004)], a, d, 'marks', 8)
    m.tube([(5.52, 0, 4.28), (5.40, 0.02, 3.7), (5.33, 0.04, 3.0)], 0.007, 'line', 6)
    # the life raft: a white canister across the roof, two halves strapped together on a cradle
    c = V((5.29, 0, 2.785)); r, h = 0.235, 0.53
    m.turned([(-h, 0.0), (-h + 0.003, 0.15), (-h + 0.015, 0.195), (-h + 0.05, 0.225), (-h + 0.09, r), (-0.015, r), (-0.012, r + 0.012), (0.012, r + 0.012), (0.015, r), (h - 0.09, r), (h - 0.05, 0.225), (h - 0.015, 0.195), (h - 0.003, 0.15), (h, 0.0)], c, (0, 1, 0), 'case', 44)
    for y in (-0.30, -0.12, 0.10, 0.26): m.tube([c + V(((r + 0.006) * math.cos(a), y, (r + 0.006) * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 36)], 0.011, 'black', 6)
    for y in (-0.33, 0.33): m.box((5.10, 5.50), sorted((y - 0.04, y + 0.04)), (2.52, 2.60), 'black', 0.01)
    for q in (1, -1): m.rail([c + V((-0.14, q * (h - 0.03), -0.06)), c + V((-0.13, q * (h + 0.02), -0.25)), c + V((0.13, q * (h + 0.02), -0.25)), c + V((0.14, q * (h - 0.03), -0.06))], 0.009, 0.1, 'case')

def fore(m):  # on the foredeck: a square bollard on the middle line, a short post by the rail
    m.box((9.27, 9.44), (-0.075, 0.075), (1.24, 1.53), 'steel', 0.01); m.tube([(9.35, -0.16, 1.47), (9.35, 0.16, 1.47)], 0.014, 'steel', 10); m.tube([(9.17, 0.27, 1.22), (9.17, 0.27, 1.62)], 0.017, 'steel', 10); m.box((9.13, 9.21), (0.235, 0.305), (1.62, 1.70), 'alloy', 0.01)

def pegasus():
    m = Vessel('pegasus'); [f(m) for f in (hull, tubes, bow, decks, seats, cabin, roof, fore)]; flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); black = L.gloss((0.012, 0.012, 0.014), 0.25, 0.22, 0.02, (0.05, 0.05, 0.05), 0.5)
    alloy = lambda p: (p.mix(p.ramp(p.noise(4, 6), 0.35, 0.7), (0.36, 0.365, 0.36), (0.50, 0.505, 0.50)), 0.45, 0.7, p.m('MULTIPLY', p.noise(60, 3), 0.0002)); pads = L.gloss((0.012, 0.045, 0.30), 0.12, 0.15, 0.0, rough=0.55)
    return m.done({'hull': L.gloss((0.016, 0.017, 0.02), 0.3, 0.25, 0.04, (0.05, 0.055, 0.05), 0.45), 'tube': black, 'rubber': black, 'black': flat((0.012, 0.012, 0.014), 0.45), 'band': flat((0.008, 0.008, 0.01), 0.12), 'paint': L.gloss((0.68, 0.055, 0.010), 0.2, 0.14, 0.05, (0.45, 0.06, 0.03), 0.18), 'alloy': alloy, 'steel': flat((0.58, 0.585, 0.58), 0.28, 0.9), 'frame': flat((0.012, 0.012, 0.014), 0.45),
        'grip': lambda p: p.worn((0.46, 0.47, 0.46), 0.85, p.m('MULTIPLY', p.noise(260, 2), 0.001), (0.28, 0.29, 0.28), much=0.12), 'mat': L.gloss((0.05, 0.052, 0.055), 0.3, 0.3, 0.0, rough=0.8), 'shell': L.gloss((0.46, 0.48, 0.50), 0.15, 0.15, 0.02, rough=0.45), 'pad': pads, 'case': L.gloss((0.78, 0.79, 0.78), 0.2, 0.1, 0.05), 'marks': flat((0.78, 0.79, 0.78), 0.35), 'ink': flat((0.012, 0.012, 0.014), 0.4), 'redlamp': flat((0.45, 0.012, 0.015), 0.25), 'buoy': L.gloss((0.70, 0.085, 0.02), 0.2, 0.3, 0.03, rough=0.42),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.2, 3), 0.4, 0.7), (0.014, 0.018, 0.02), (0.04, 0.048, 0.052)), 0.04, 0.0, 0.0), 'dark': flat((0.012, 0.012, 0.013), 0.7), 'trim': flat((0.035, 0.042, 0.06), 0.7), 'room': flat((0.16, 0.165, 0.17), 0.85), 'line': flat((0.03, 0.035, 0.04), 0.85), 'hemp': flat((0.40, 0.37, 0.30), 0.9), 'orange': L.gloss((0.72, 0.08, 0.012), 0.1, 0.35, 0.05, rough=0.45), 'tape': flat((0.62, 0.64, 0.66), 0.3), 'white': flat((0.75, 0.76, 0.75), 0.5)})

SHOTS = [('A', [17.3801, 17.8421, 4.4309, 8.0118, -0.9319, 3.5527, 7.8773, 1024.0, 722.5, -0.1049], (560, 600, 2000, 1260))]
if __name__ == '__main__':
    o = pegasus(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('port', (12.6, 15.5, 3.4), (5.6, 0, 1.4), 45), ('bow', (20, -5, 4.0), (6, 0, 1.6), 60), ('aft', (-6.5, 6.8, 5.2), (3.4, 0, 1.2), 46), ('well', (-1.2, 2.6, 3.4), (3.2, 0, 0.9), 34), ('fore', (13.5, 4.0, 3.6), (9, 0, 1.4), 45)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-5.71, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
