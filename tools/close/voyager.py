# Voyager of St Martin's, the St Martin's ferry, as in June 2017. Every size is measured: four photographs were solved together for where each was taken from and where some
# seventy points of the boat are, taking her two sides as alike. Two are by Oast House Archive (geograph.org.uk 5441087 and 5446180, June 2017), one is Andy's (June 2014) and one
# is John Luxton's (October 2002). The scale is a 30 inch lifebuoy, borne out by the lens lengths noted in the files. Typically within 3 cm of the photographs.
# The blue is that of 2017; before it she was navy (2002, 2014): navy.py makes that one of the baked picture.
# Judged: what is under water, the inside of the cabin and the decks' surface. x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
SERIF = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'; F = 0.88  # F: her decks
# the hull by levels, keel to rail: [x, half breadth], [x, height]. The last two of the upper ones are the blunt corner of her bow and its middle
LEVELS = [([(0, 0.05), (12.6, 0.05), (13.3, 0.0)], [(0, -0.95), (9, -1.1), (13.3, -0.95)]), ([(0, 1.8), (4, 2.1), (8, 2.05), (11, 1.5), (13, 0.62), (14.2, 0.0)], [(0, -0.5), (8, -0.6), (14.2, -0.55)]),
    ([(0, 2.33), (4, 2.6), (8, 2.58), (10.5, 2.42), (12, 2.02), (13.5, 1.05), (14.82, 0.0)], [(0, 0), (14.82, 0)]),
    ([(0, 2.37), (1.5, 2.49), (4, 2.65), (7, 2.7), (10, 2.69), (12, 2.56), (13.5, 2.12), (14.8, 1.25), (15.6, 0.62), (16.0, 0.0)], [(0, 0.89), (1.5, 0.84), (4, 0.80), (7, 0.79), (10, 0.89), (12, 1.03), (13.5, 1.14), (15.6, 1.37), (16.0, 1.45)]),
    ([(0, 2.33), (1.5, 2.5), (4, 2.67), (7, 2.74), (10, 2.7), (12, 2.57), (13.5, 2.33), (15, 1.6), (16.0, 0.93), (16.58, 0.53), (16.62, 0.48), (16.85, 0.0)], [(0, 1.95), (1.5, 1.90), (4, 1.84), (7, 1.86), (10, 1.94), (12, 2.08), (13.5, 2.22), (15, 2.41), (16.62, 2.62), (16.85, 2.64)]),
    ([(0, 2.33), (12.9, 2.45), (13.5, 2.36), (15, 1.66), (16.0, 0.96), (16.66, 0.53), (16.7, 0.48), (16.92, 0.0)], [(0, 1.95), (13.2, 2.2), (15, 2.49), (16.7, 2.84), (16.92, 2.87)])]
HULL = [(Curve(*zip(*a)), Curve(*zip(*b)), a[-1][0]) for a, b in LEVELS]
def shell(x, t, off=0.0):  # t: 0 keel, 1 the bilge, 2 the water, 3 the red strake, 4 the rail, 5 the top of the plate round the bow. x is measured along the rail
    i = min(4, int(t)); k = t - i; s = x / 16.85; p = []
    for y, z, end in HULL[i:i + 2]: u = s * end; p.append(V((u, float(y(u)), float(z(u)))))
    p = p[0].lerp(p[1], k); rake = 0.11 * (1 - p.z / 1.95) * max(0, 1 - x / 1.2) ** 2; return V((p.x + rake, p.y + off, p.z))
def at(level, x):  # on a level, at a true x
    y, z, _ = HULL[level]; return V((x, float(y(x)), float(z(x))))
def over(x, h):  # on her side above the strake: at a true x, h of the way from the strake up to the rail
    a, b = at(3, min(x, 15.99)), at(4, x); return a.lerp(b, h)

def lines(m):
    xs = [16.85 * (1 - (1 - k / 90) ** 1.25) for k in range(88)] + [16.2, 16.4, 16.5, 16.56, 16.62, 16.7, 16.78, 16.85]; xs = sorted(set(xs)); ts = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.1, 2.25, 2.5, 2.75, 3, 3.2, 3.4, 3.6, 3.8, 4]
    for q in (1, -1):
        f = lambda p: (p.x, p.y * q, p.z)
        m.sheet([[f(shell(x, t)) for t in ts] for x in xs], 'hull', flip=q > 0)
        inner = [x for x in xs if 0.1 < x < 15.9]; m.sheet([[(lambda p: f(V((p.x, max(0.01, p.y - 0.07 - 0.05 * max(0, x - 12.5)), p.z))))(shell(x, 3 + 0.97 * k)) for k in np.linspace(0.05, 1, 5)] for x in inner], 'inside', flip=q < 0)
        # the rail: a wide brown capping with a blue lip under it, and the plate that stands on it round the bow
        cap = [x for x in xs if x <= 13.3]; m.sheet([[f(shell(x, 4) + V((0, a, b))) for a, b in ((0.035, -0.012), (0.04, 0.012), (0.02, 0.028), (-0.1, 0.028), (-0.115, 0.01), (-0.11, -0.03))] for x in cap], 'cap', flip=q > 0)
        m.tube([f(shell(x, 4) + V((0, 0.02, -0.03))) for x in cap], 0.022, 'blue', 8)
        bow = [x for x in xs if x > 13.2]; m.sheet([[f(shell(x, t)) for t in (4, 4.5, 5)] for x in bow], 'blue', 0.012, flip=q > 0); m.tube([f(shell(x, 5)) for x in bow], 0.014, 'blue', 8); m.tube([f(shell(x, 4)) for x in bow], 0.013, 'blue', 8)
        # the strakes: red, a black one below it forward, black along the water, and the big roller under the rail
        m.tube([f(at(3, x) + V((0.11 * max(0, 1 - x / 1.2) ** 2 * 0.54, 0.015, 0))) for x in np.linspace(0.0, 15.6, 90)], 0.055, 'red', 12)
        side = m.wall(); press = lambda x, z, d: (lambda h: h[0] + h[1] * (d if h[1].y * q > 0 else -d))(side.ray_cast(V((x, 5 * q, z)), V((0, -q, 0)))); m.tube([press(x, z, 0.03) for x in np.linspace(10.8, 15.4, 24) for z in [float(np.interp(x, (10.8, 12, 13.5, 15.4), (0.75, 0.86, 0.98, 1.2)))]], 0.06, 'black', 12)
        m.tube([f(at(2, x).lerp(at(3, x), 0.2 - 0.008 * x) + V((0.1 * max(0, 1 - x / 1.2) ** 2, 0.02, 0))) for x in np.linspace(0.0, 12.05, 60)], 0.065, 'black', 12)
        m.tube([press(x, at(4, x).z - 0.16 + 0.025 * max(0, x - 12.75), 0.07) for x in np.linspace(12.75, 15.62, 20)], 0.085, 'black', 14); m.tube([f(over(13.35 - 0.5 * k, 0.8 - 0.78 * k) + V((0, 0.05, 0))) for k in np.linspace(0, 1, 6)], 0.065, 'black', 12)
        # doors in her side, with a grey step at the foot; freeing ports; fairleads
        for a, b in ((11.88, 12.67), (4.99, 5.83)):
            for x in (a, b): m.tube([f(over(x + 0.04 * (1 - h), h)) for h in np.linspace(0.06, 0.97, 8)], 0.006, 'seam', 6)
            m.sheet([[f(over(x, h) + V((0, 0.006, 0))) for h in (0.09, 0.19)] for x in np.linspace(a + 0.03, b - 0.03, 8)], 'step', 0.004, flip=q > 0)
        for x in (10.45, 8.5, 6.6, 3.85, 2.1): m.tube([f(over(x + dx, h) + V((0, 0.001, 0))) for dx, h in ((-0.2, 0.08), (-0.2, 0.33), (-0.17, 0.36), (0.17, 0.36), (0.2, 0.33), (0.2, 0.08))], 0.0045, 'seam', 6)
        for x, h, w in ((11.42, 0.6, 0.19), (4.62, 0.6, 0.15)):
            c = over(x, h); n = V((0, q, 0)); g = m.on(f(c + V((0, 0.006, 0))), (-q, 0, 0), (0, 0, 1)); m.slab([g(a, b) for a, b in rounded(w * 1.6, w, w * 0.4)], n * 0.012, 'metal', 0.003); m.slab([g(a, b, 0.013) for a, b in rounded(w * 1.1, w * 0.55, w * 0.25)], n * 0.004, 'dark', 0)
            m.tube([f(c + V((0, 0.03, 0))), f(over(x - 0.08, 0.8) + V((0, 0.05, 0))), f(over(x - 0.22, 1) + V((0, 0.03, 0.05))), f(over(x - 0.25, 1) + V((0, -0.09, 0.045)))], 0.017, 'rope', 8)
        m.title((('VOYAGER OF S', 0, 1), ('T.', 0.04, 0.62), ('MARTIN\u2019S', 0, 1)), f(over(14.86, 0.65) + V((0, 0.012, 0))), tuple(V(f(over(14.1 if q > 0 else 15.3, 0.63))) - V(f(over(15.3 if q > 0 else 14.1, 0.63)))), tuple(V(f(over(14.72, 0.9))) - V(f(over(14.72, 0.3)))), 0.135, 'marks', wide=1.82, lay=(0, q, 0), on=side)
        m.tube([f(shell(0.02, 4) + V((0.1, -0.12, z))) for z in (-0.3, 0.17)], 0.05, 'blue', 14)  # a post on each quarter
    wall = m.wall(); inside = lambda x: wall.ray_cast(V((x, 0, F)), V((0, 1, 0)))[0].y - 0.07
    n = 24; o = [shell(0, t) for t in np.linspace(0, 4, n)]; m.slab([(p.x - 0.004, p.y, p.z) for p in o[::-1]] + [(p.x - 0.004, -p.y, p.z) for p in o], (0.03, 0, 0), 'hull', 0.004)  # the stern
    m.box((-0.02, 0.1), (-2.33, 2.33), (1.95, 1.978), 'cap', 0.008); m.box((0.07, 0.09), (-2.25, 2.25), (F, 1.94), 'inside', 0.004); m.tube([(0.04, -2.39, 0.89), (0.04, 2.39, 0.89)], 0.055, 'red', 12); m.tube([(0.08, -2.36, 0.19), (0.08, 2.36, 0.19)], 0.065, 'black', 12)
    up = (-0.11 / 1.95, 0, 1); x = lambda z: 0.11 * (1 - z / 1.95) - 0.006
    m.title((('VOYAGER OF S', 0, 1), ('T.', 0.052, 0.72), ('MARTIN\u2019S', 0, 1)), (x(1.6), 0.045, 1.6), (0, -1, 0), up, 0.185, 'marks', wide=2.81); m.words('SCILLY', (x(1.32), 0.06, 1.28), (0, -1, 0), up, 0.2, 'marks', wide=0.98)  # both as in Geograph 5441087 of June 2017: the T is smaller, and its top is level with the others'
    for y in (1.0, -0.4): m.turned([(0, 0.06), (0.03, 0.06), (0.03, 0.04), (0.0, 0.035)], (x(0.4) + 0.01, y, 0.4), (-1, 0, 0), 'blue', 18)
    # inside: the deck, the ribs, planks to sit on
    for a, b in ((0.12, 15.0),): xs2 = np.linspace(a, b, 50); m.sheet([[(x, inside(x) * k, F) for k in np.linspace(-1, 1, 9)] for x in xs2], 'deck', 0.03, flip=False)
    # the bow: its anchor, let into the stem
    m.box((15.25, 15.62), (-0.07, 0.07), (0.6, 0.74), 'black', 0.02); m.slab([(14.95, -0.3, 0.55), (15.5, -0.1, 0.62), (15.5, 0.1, 0.62), (14.95, 0.3, 0.55)], (0, 0, 0.05), 'dark', 0.01); m.beam((15.7, -0.12, 0.66), (15.7, 0.12, 0.66), 0.1, 0.12, 'black', round=0.02); m.box((15.98, 16.1), (-0.05, 0.05), (1.28, 1.4), 'black', 0.02)

AFT, W, TOP, SIDE = 5.6, 1.55, 3.0, 12.35  # the cabin: its after end, half its breadth, the deck on top of it, where its straight sides end
def cabin(m):
    lean = 0.06; y = lambda z: W - lean * (z - F) / (TOP - F); back = lambda z: AFT - 0.1 + 0.22 * (z - F) / (TOP - F)
    for q in (1, -1):
        # the side, from the after end to the door; the door; the side again as far as the trunk
        for a, b, t in ((None, 9.68, TOP), (10.46, SIDE, 2.82)): m.sheet([[(back(z) if x is None else x, q * y(z), z) for z in np.linspace(F, t, 6)] for x in ([a, 7.0, 8.5, b] if a is None else [a, 11.4, b])], 'white', 0.04, flip=q > 0)
        up = (0, -q * lean / (TOP - F), 1)
        for x0, x1 in ((8.42, 9.17), (7.33, 8.12), (6.30, 7.03)): m.window(((x0 + x1) / 2, q * (y(2.51) + 0.002), 2.51), (-q, 0, 0), up, x1 - x0, 0.64, 0.05)
        # the brown door to the wheelhouse, its window, and a white handrail each side of it
        m.box((9.72, 10.42), sorted((q * (W - 0.05), q * (W - 0.09))), (F + 0.1, 3.86), 'cap', 0.006); [m.box((x, x + 0.05), sorted((q * (W - 0.1), q * (W + 0.012))), (F, 3.9), 'cap', 0.006) for x in (9.67, 10.42)]; m.box((9.67, 10.47), sorted((q * (W - 0.1), q * (W + 0.02))), (F, F + 0.12), 'cap', 0.008)
        m.window((10.07, q * (W - 0.048), 3.42), (-q, 0, 0), (0, 0, 1), 0.44, 0.66, 0.06); m.slab([(9.8, q * (W - 0.046), z) for z in (F + 0.3,)] + [(10.34, q * (W - 0.046), F + 0.3), (10.34, q * (W - 0.046), 2.85), (9.8, q * (W - 0.046), 2.85)], (0, q * 0.008, 0), 'cap', 0.003)
        for x in (9.6, 10.56): m.rail([(x, q * (W - 0.02), 2.6), (x, q * (W + 0.07), 2.65), (x, q * (W + 0.07), 3.2), (x, q * (W - 0.02), 3.25)], 0.014, 0.05)
        # the ledge over the forward side, and what is in it: shut to port, open to starboard, with the dark cuddy inside
        m.box((10.5, SIDE + 0.12), sorted((q * (W - 0.14), q * (W + 0.025))), (2.78, 2.84), 'white', 0.012)
        if q > 0: [m.box((x - 0.004, x + 0.004), (W - 0.04, W + 0.004), (F + 0.1, 2.76), 'step', 0) for x in (11.63, 12.3)]; m.box((11.0, 11.12), (y(2.4) - 0.01, y(2.4) + 0.006), (2.42, 2.47), 'step', 0.002)
        else: m.box((11.68, 12.28), (-W - 0.004, -W + 0.05), (F + 0.1, 2.76), 'dark', 0); [m.box((x - 0.02, x + 0.02), (-W - 0.02, -W + 0.03), (F + 0.08, 2.78), 'white', 0.006) for x in (11.66, 12.3)]; m.box((11.66, 12.3), (-W - 0.02, -W + 0.03), (F, F + 0.1), 'white', 0.006); m.rail([(11.55, -W + 0.02, 1.7), (11.55, -W - 0.06, 1.72), (11.55, -W - 0.06, 2.05), (11.55, -W + 0.02, 2.07)], 0.012, 0.04)
        # the trunk: a step in, a small window, a round corner, the front
        wall = [(SIDE, W), (12.5, 1.36), (12.62, 1.31), (13.25, 1.22)] + [(13.46 + 0.14 * math.sin(a), 1.05 + 0.14 * math.cos(a)) for a in np.linspace(0.12, math.pi / 2, 7)] + [(13.6, 0.0)]
        m.sheet([[(x - 0.03 * k, q * (yy - 0.03 * k), F + (2.80 - F) * k) for k in np.linspace(0, 1, 5)] for x, yy in wall], 'white', 0.03, flip=q > 0)
        m.window((12.90, q * (1.265 - 0.022), 2.47), (-q * 0.99, 0.14, 0) if q > 0 else (0.99, 0.14, 0), (0, 0, 1), 0.5, 0.3, 0.05)
    half = Curve([11.7, SIDE, 12.5, 12.62, 13.3, 13.45, 13.54, 13.58, 13.6], [W + 0.02, W + 0.02, 1.36, 1.31, 1.19, 1.16, 1.11, 1.05, 0.98]); rise = lambda x: 2.845 - 0.05 * max(0, (x - 13.45) / 0.15) ** 2
    strip = lambda x: [(x, half(x) * k, rise(x) + 0.04 * (1 - k * k) - (0.05 if abs(k) == 1 else 0.012 if abs(k) == 0.985 else 0)) for k in (-1, -0.985, -0.95, -0.8, -0.5, 0, 0.5, 0.8, 0.95, 0.985, 1)]; xs = [11.7, 12.1, SIDE, 12.42, 12.5, 12.62, 12.9, 13.24, 13.38, 13.45, 13.49, 13.52, 13.55, 13.58, 13.6]
    m.sheet([strip(x) for x in xs], 'white', 0.04)
    # the after end: the wide brown doorway, and the cabin seen through it
    slope = V((0.22, 0, TOP - F)); a = lambda yy, z: V((back(z), yy, z))
    for p, r, lo in ((-W + 0.02, -0.66, F), (0.6, W - 0.02, F), (-0.66, 0.6, 2.78)): m.slab([a(p, lo), a(r, lo), a(r, TOP), a(p, TOP)], (0.04, 0, 0), 'white', 0.004)
    for yy in (-0.66, 0.6): m.beam(a(yy, F) + V((-0.005, 0, 0)), a(yy, 2.78) + V((-0.005, 0, 0)), 0.07, 0.07, 'cap', (0, 1, 0))
    m.beam(a(-0.66, 2.78), a(0.6, 2.78), 0.07, 0.07, 'cap'); m.box((AFT + 0.25, 9.6), (-W + 0.1, W - 0.1), (F, F + 0.012), 'room', 0); m.box((9.58, 9.62), (-W + 0.06, W - 0.06), (F, 2.96), 'room', 0); m.box((AFT + 0.1, 9.6), (-W + 0.1, W - 0.1), (2.93, 2.95), 'room', 0); [m.box((AFT + 0.1, 9.6), sorted((q * (W - 0.1), q * (W - 0.12))), (F, 2.95), 'room', 0) for q in (1, -1)]
    for q in (1, -1):
        for x in np.arange(6.1, 9.3, 0.8): m.box((x, x + 0.42), sorted((q * 0.42, q * 1.4)), (F + 0.4, F + 0.45), 'pew', 0.01); m.box((x - 0.06, x), sorted((q * 0.42, q * 1.4)), (F + 0.45, F + 0.95), 'pew', 0.01); m.box((x + 0.05, x + 0.36), sorted((q * 0.5, q * 1.36)), (F, F + 0.4), 'room', 0.005)
        # the lifebuoy on each side of the wheelhouse, its light below it, and the after corners: a white box with a louvre and a floodlight looking aft
        lifebuoy(m, (9.07, q * 1.54, 3.71), 0.5, (0, q, 0)); m.box((9.36, 9.56), sorted((q * (W + 0.0), q * (W + 0.03))), (2.92, 3.38), 'cap', 0.004)
        m.turned([(0, 0.02), (0.03, 0.045), (0.12, 0.05), (0.14, 0.09), (0.2, 0.1), (0.25, 0.085), (0.27, 0.05), (0.42, 0.048), (0.43, 0.0)], (9.42, q * (W + 0.1), 3.0), (0, 0, 1), 'yellow', 20)
        m.box((5.68, 6.12), sorted((q * 0.92, q * 1.47)), (TOP, 3.58), 'white', 0.04, steps=3)
        for k in range(4): m.beam((5.68 - 0.02 * k, q * 0.94, 3.56 - 0.055 * k), (5.68 - 0.02 * k, q * 1.46, 3.56 - 0.055 * k), 0.09, 0.012, 'black', (0.4, 0, 1))
        m.box((5.6, 5.72), sorted((q * 0.96, q * 1.44)), (3.16, 3.3), 'metal', 0.01); m.box((5.594, 5.602), sorted((q * 0.99, q * 1.41)), (3.18, 3.28), 'cream', 0.002)
        m.turned([(0, 0.035), (0.1, 0.045), (0.14, 0.085), (0.24, 0.09), (0.25, 0.08)], (5.72, q * 1.35, 2.86), (-0.75, q * 0.3, -0.4), 'cream', 20)
    # the deck on the cabin's roof and its rails
    m.box((AFT + 0.02, 9.72), (-W + 0.05, W - 0.05), (TOP - 0.02, TOP + 0.012), 'white', 0.008); m.box((AFT + 0.24, 9.6), (-W + 0.14, W - 0.14), (TOP + 0.012, TOP + 0.02), 'deck', 0.002)
    for h in (0.94, 0.62, 0.29):
        m.rail([(9.6, 1.42, TOP + h), (6.05, 1.42, TOP + h), (5.64, 0.8, TOP + h), (5.64, -0.8, TOP + h), (6.05, -1.42, TOP + h), (9.6, -1.42, TOP + h)], 0.019, 0.12)
    for x, yy in [(x, q * 1.42) for q in (1, -1) for x in (6.32, 7.16, 8.23, 9.3)] + [(5.64, 0.8), (5.64, -0.8), (5.64, 0.0)]: m.tube([(x, yy, TOP), (x, yy, TOP + 0.94)], 0.02, 'white', 10); m.turned([(0, 0.05), (0.01, 0.05), (0.014, 0.02)], (x, yy, TOP + 0.015), (0, 0, 1), 'white', 14)

def wheelhouse(m):
    B, T = 2.82, 3.93  # its foot, the underside of its brow. The plan at each, port side: after corner, the corner of the front, the middle pane's edge, the middle
    foot = [(9.58, 1.50), (11.8, 1.40), (11.96, 0.6), (11.98, 0.0)]; head = [(9.5, 1.61), (12.02, 1.54), (12.24, 0.6), (12.26, 0.0)]
    def wall(i, q, k, u): p, r = V((*foot[i], B)), V((*foot[i + 1], B)); s, t = V((*head[i], T)), V((*head[i + 1], T)); v = p.lerp(r, u).lerp(s.lerp(t, u), k); return V((v.x, v.y * q, v.z))
    def put(i, q, u, z, w, h, r=0.06, bar=None):
        k = (z - B) / (T - B); d = wall(i, q, k, min(1, u + 0.05)) - wall(i, q, k, max(0, u - 0.05)); d = -d if q > 0 else d; up = wall(i, q, min(1, k + 0.1), u) - wall(i, q, k - 0.1, u); m.window(wall(i, q, k, u) + d.normalized().cross(up).normalized() * 0.006, d, up, w, h, r, bar)
    for q in (1, -1):
        for i in range(3):
            us = np.linspace(0.36 if i == 0 else 0, 1, 8); m.sheet([[wall(i, q, k, u) for k in np.linspace(0, 1, 6)] for u in us], 'white', 0.04, flip=q > 0)
        m.sheet([[wall(0, q, k, u) for k in np.linspace(0.05, 1, 6)] for u in (0, 0.04)], 'white', 0.04, flip=q > 0)
        put(0, q, 0.735, 3.48, 1.16, 0.62, 0.06, -0.02 * q); put(1, q, 0.55, 3.46, 0.70, 0.6)
        f = V((11.16, q * 1.47, 3.0)); m.turned([(0, 0.055), (0.03, 0.055), (0.035, 0.03)], f, (0, q, 0), 'metal', 18)
        # the black lamp boxes at the corners of the roof: red to port, green to starboard
        m.slab([(11.68, q * 1.34, 4.14), (12.2, q * 1.34, 4.10), (12.12, q * 1.34, 4.34), (11.8, q * 1.34, 4.34)], (0, q * 0.26, 0), 'black', 0.02); m.box((11.88, 12.02), sorted((q * 1.6, q * 1.63)), (4.16, 4.3), 'red' if q > 0 else 'green', 0.01); m.box((12.14, 12.17), sorted((q * 1.44, q * 1.56)), (4.16, 4.29), 'red' if q > 0 else 'green', 0.01)
        # wipers
        a, b = V((12.31, q * 1.2, 3.84)), V((12.12, q * 0.92, 3.4)); [m.tube([a + V((0, e, 0)), b + V((0, e, 0))], 0.007, 'black', 6) for e in (-0.02, 0.02)]; m.beam(b + V((0.05, -q * 0.06, 0.2)), b + V((-0.05, q * 0.05, -0.2)), 0.014, 0.02, 'black')
    m.window(wall(2, 1, (3.47 - B) / (T - B), 1) + V((0.008, 0, 0)), (0, 1, 0), wall(2, 1, 1, 1) - wall(2, 1, 0, 1), 1.04, 0.62, 0.05); m.box((12.24, 12.3), (-0.5, 0.42), (3.82, 3.9), 'white', 0.01)
    # its after wall over the cabin's roof: three small panes
    m.slab([(9.58, -1.5, TOP), (9.58, 1.5, TOP), (9.5, 1.61, T), (9.5, -1.61, T)], (0.04, 0, 0), 'white', 0); [m.window((9.532, yy, 3.55), (0, -1, 0), (-0.08, 0, 0.93), 0.78, 0.44, 0.05) for yy in (-0.95, 0, 0.95)]
    # the brow: overhangs all round, its face leans back; the roof hardly cambered
    long = lambda p, r: [tuple(np.array(p) + (np.array(r) - p) * k) for k in np.linspace(0, 1, 25)]; low = long((9.36, 1.68), (12.2, 1.63)) + [(12.42, 0.6)]; top = long((9.5, 1.6), (12.02, 1.46)) + [(12.2, 0.55)]; ring = lambda p, z: [(x, y, z) for x, y in p] + [(x, -y, z) for x, y in p[::-1]]
    a, b, c = ring(low, T), ring(low, T + 0.025), ring(top, T + 0.25); m.sheet([p + p[:1] for p in (a, b, c)], 'white', smooth=False, flip=True); m.slab([(10.9 + (x - 10.9) * 0.997, y * 0.997, z + 0.003) for x, y, z in a], (0, 0, 0.02), 'white', 0); m.sheet([[V(p).lerp(V((10.9, 0, T + 0.32)), k) for p in c + c[:1]] for k in (0, 0.3, 0.65, 1)], 'white', flip=True)
    m.title((('VOYAGER OF S', 0, 1), ('T.', 0.055, 0.62), ('MARTIN\u2019S', 0, 1)), (12.37, -0.05, T + 0.08), (0, 1, 0), (-0.22, 0, 0.225), 0.12, 'ink', wide=2.0, lay=(1, 0, 0.3))
    for q in (1, -1):
        p, r, s = V((9.36, q * 1.68, T + 0.025)), V((12.2, q * 1.63, T + 0.025)), V((9.5, q * 1.6, T + 0.25)); u = ((10.8 - 9.36) / 2.84); acr = (r - p) * -q; m.title((('S', 0, 1), ('T', 0.035, 0.62), ('MARTIN\u2019S BOAT SERVICES', 0, 1)), p.lerp(r, u) + (s - p) * 0.3 + V((0, q * 0.02, 0)), acr, (0, -q * 0.12, 0.225), 0.085, 'ink', wide=1.58, lay=(0, q, 0.2))
    z = T + 0.29
    # the mast: a raked brown frame of two legs, its crosstree and lamps; the radar's dome on its bracket; the long radar bar on its white foot; a horn
    m.box((10.2, 10.85), (-0.17, 0.17), (z - 0.03, z + 0.05), 'cap', 0.01); m.beam((10.42, 0, z), (10.22, 0, 5.86), 0.09, 0.13, 'cap', (0, 1, 0), 0.01); m.beam((10.72, 0, z), (10.36, 0, 5.3), 0.08, 0.13, 'cap', (0, 1, 0), 0.01); m.beam((10.62, 0, 4.72), (10.3, 0, 4.72), 0.08, 0.12, 'cap'); m.slab([(10.38, -0.05, 5.24), (10.2, -0.05, 5.24), (10.16, -0.05, 5.84), (10.27, -0.05, 5.84)], (0, 0.1, 0), 'cap', 0.01)
    m.beam((10.3, -0.72, 5.46), (10.3, 0.62, 5.49), 0.06, 0.05, 'cap'); m.box((10.36, 10.48), (-0.07, 0.07), (5.42, 5.6), 'black', 0.015); m.box((10.475, 10.485), (-0.045, 0.045), (5.45, 5.57), 'cream', 0.004); m.turned([(0, 0.075), (0.02, 0.075), (0.03, 0.06), (0.15, 0.06), (0.16, 0.08), (0.19, 0.06), (0.2, 0)], (10.21, 0, 5.86), (0, 0, 1), 'black', 18)
    for yy in (-0.62, 0.5): m.turned([(0, 0.012), (0.05, 0.022), (0.09, 0.02), (0.1, 0)], (10.3, yy, 5.5), (0, 0, 1), 'black', 10)
    m.tube([(10.3, -0.05, 5.62), (10.36, -0.36, 5.64)], 0.012, 'black', 8); m.turned([(0, 0.02), (0.02, 0.05), (0.06, 0.055), (0.1, 0.03), (0.11, 0)], (10.36, -0.36, 5.62), (0, 0, 1), 'white', 16)
    for yy in (-0.1, 0.1): m.tube([(10.5, yy * 0.5, 4.75), (10.78, yy, 4.97)], 0.018, 'white', 8); m.tube([(10.42, yy * 0.5, 4.97), (10.9, yy, 4.97)], 0.018, 'white', 8)
    m.turned([(0, 0.2), (0.015, 0.23), (0.06, 0.25), (0.15, 0.262), (0.16, 0.268), (0.2, 0.262), (0.225, 0.22), (0.235, 0.0)], (10.82, 0, 4.98), (0, 0, 1), 'white', 40); m.words('Raymarine', (10.82, 0.266, 5.06), (-1, 0, 0), (0, 0, 1), 0.045, 'ink', wide=1.0); m.words('Raymarine', (10.82 + 0.266, 0, 5.06), (0, 1, 0), (0, 0, 1), 0.045, 'ink', wide=1.0)
    m.turned([(0, 0.13), (0.03, 0.15), (0.1, 0.22), (0.19, 0.24), (0.27, 0.2), (0.3, 0.1), (0.36, 0.08)], (11.2, 0.0, z - 0.03), (0, 0, 1), 'white', 30); d = V((0.62, 0.42, 0)).normalized(); c = V((11.2, 0, z + 0.38)); m.beam(c - d * 0.52, c + d * 0.52, 0.09, 0.09, 'white', round=0.02); [m.beam(c - d * 0.47 + V((-d.y, d.x, 0)) * e, c + d * 0.47 + V((-d.y, d.x, 0)) * e, 0.004, 0.062, 'sky', round=0) for e in (-0.046, 0.046)]
    m.turned([(0, 0.05), (0.12, 0.05), (0.16, 0.06), (0.3, 0.125), (0.33, 0.14), (0.335, 0.125), (0.2, 0.05)], (11.4, 0.42, z + 0.12), (1, 0.1, 0), 'cream', 26); m.tube([(11.5, 0.42, z - 0.04), (11.5, 0.42, z + 0.08)], 0.02, 'white', 8)
    m.rail([(9.95, 0.75, z - 0.06), (9.95, 0.75, z + 0.2), (10.12, 0.75, z + 0.2), (10.12, 0.75, z + 0.08)], 0.045, 0.08); m.turned([(0, 0.02), (0.08, 0.02), (0.09, 0.045), (0.13, 0.04), (0.14, 0)], (10.0, 1.2, z - 0.08), (0, 0, 1), 'white', 16)
    for q in (1, -1): m.turned([(0, 0.03), (0.15, 0.022), (0.2, 0.009), (2.7, 0.003)], (9.5, q * 1.38, T + 0.2), (-0.27, 0, 1), 'white', 8)

def fittings(m):
    # on the trunk's front: a floodlight. In the bow: the davit, two bollards
    m.turned([(0, 0.05), (0.1, 0.06), (0.15, 0.11), (0.25, 0.115), (0.26, 0.1)], (13.45, 0.62, 2.98), (0.9, 0.2, -0.3), 'cream', 22); m.tube([(13.42, 0.62, 2.8), (13.45, 0.62, 2.95)], 0.02, 'metal', 8)
    m.rail([(16.1, -0.55, 2.5), (16.1, -0.55, 3.71), (15.32, -0.55, 3.71)], 0.045, 0.16); m.tube([(16.1, -0.55, 3.3), (15.62, -0.55, 3.68)], 0.02, 'white', 10); m.turned([(0, 0.03), (0.04, 0.03)], (15.45, -0.55, 3.62), (0, 0, 1), 'metal', 12)
    for q in (1, -1): m.box((14.95, 15.13), sorted((q * 1.2, q * 1.36)), (2.4, 2.43), 'white', 0.004); [m.turned([(0, 0.04), (0.12, 0.04), (0.13, 0.055), (0.15, 0.055)], (x, q * 1.28, 2.42), (0, 0, 1), 'white', 14) for x in (15.04,)]
    # the benches on the after deck: slats, back to back down the middle, along each side and across the stern
    for yy in (0.62, -0.62):
        for s in (1, -1):
            for e in (0.08, 0.2, 0.32): m.beam((2.45, yy + s * e, F + 0.43), (5.1, yy + s * e, F + 0.43), 0.095, 0.03, 'slat')
            for h in (0.62, 0.84): m.beam((2.45, yy + s * 0.035, F + h), (5.1, yy + s * 0.035, F + h), 0.025, 0.1, 'slat')
        for x in (2.6, 3.8, 4.95): m.box((x - 0.03, x + 0.03), (yy - 0.36, yy + 0.36), (F + 0.36, F + 0.415), 'slat', 0.006); m.box((x - 0.03, x + 0.03), (yy - 0.03, yy + 0.03), (F, F + 0.92), 'slat', 0.006); [m.box((x - 0.03, x + 0.03), (yy + s * 0.3 - 0.03, yy + s * 0.3 + 0.03), (F, F + 0.38), 'slat', 0.006) for s in (1, -1)]
    for q in (1, -1):
        xs = np.linspace(0.75, 5.3, 16); f = lambda x, h, d: (over(x, 0.5).x, q * (over(x, 0.5).y - d), h)
        for d in (0.18, 0.3, 0.42): m.sheet([[f(x, F + 0.42 + b, d + a) for a, b in ((-0.05, 0), (-0.05, 0.03), (0.05, 0.03), (0.05, 0), (-0.05, 0))] for x in xs], 'slat', flip=q < 0)
        m.sheet([[f(x, F + 0.68 + b, 0.1 + a) for a, b in ((-0.015, 0), (-0.015, 0.17), (0.02, 0.17), (0.02, 0), (-0.015, 0))] for x in xs], 'cap', flip=q < 0)
        for x in np.linspace(0.9, 11.7, 12): p = over(x, 0.2); m.beam((p.x, q * (p.y - 0.09), F), (over(x, 0.97).x, q * (over(x, 0.97).y - 0.09), over(x, 0.96).z), 0.05, 0.05, 'inside')
    for d in (0.2, 0.32, 0.44): m.box((d - 0.05, d + 0.05), (-1.9, 1.9), (F + 0.42, F + 0.45), 'slat', 0.006)
    m.box((0.1, 0.13), (-1.95, 1.95), (F + 0.68, F + 0.85), 'cap', 0.006); [m.box((0.2, 0.44), (y - 0.03, y + 0.03), (F, F + 0.42), 'slat', 0.006) for y in (-1.5, 0, 1.5)]
    # the life raft in its white case, on legs over the stern bench
    m.box((0.2, 0.92), (-0.45, 1.05), (1.97, 2.16), 'white', 0.09, steps=5); m.box((0.16, 0.96), (-0.49, 1.09), (2.13, 2.19), 'white', 0.025); m.box((0.2, 0.92), (-0.45, 1.05), (2.16, 2.36), 'white', 0.1, steps=5); [m.box((0.15, 0.97), (y - 0.009, y + 0.009), (1.96, 2.368), 'step', 0.05) for y in (-0.2, 0.12, 0.48, 0.8)]
    for x in (0.62, 0.86):
        for y in (-0.3, 0.9): m.box((x - 0.025, x + 0.025), (y - 0.025, y + 0.025), (F, 1.99), 'white', 0.005)
    for y in (0.95, -0.4): lifebuoy(m, (1.0, y, 1.5), 0.4, (1, 0, 0.12))
    # fenders: red balls forward, a long one amidships, a black one on each quarter
    ball = lambda c, r, long=1.0, mat='buoy', d=(0, 0, 1): m.turned([(-r * long * math.cos(a), max(0.03, r * math.sin(a))) for a in np.linspace(0.12, math.pi - 0.32, 18)] + [(r * long * 1.12, 0.05), (r * long * 1.22, 0.045)], c, d, mat, 30)
    for q, set in ((1, ((16.0, 0.66, 0.26, 1), (15.72, 0.52, 0.28, 1), (13.75, 0.30, 0.27, 1), (13.2, 0.10, 0.25, 1), (12.55, 0.36, 0.25, 1), (10.75, 0.42, 0.2, 1.35))), (-1, ((14.55, 0.42, 0.26, 1), (13.25, 0.22, 0.26, 1)))):
        for x, h, r, long in set:
            p = over(x, h); c = V((p.x, q * (p.y + r + (0.1 if x > 12.7 else 0.02)), p.z)); ball(c, r, long); t = over(x, 1); m.tube([c + V((0, 0, r * long * 1.2)), (t.x, q * (t.y + (0.17 if x > 12.7 else 0.04)), t.z - 0.12), (t.x, q * (t.y + 0.03), t.z + 0.03), (t.x, q * (t.y - 0.1), t.z + 0.04)], 0.009, 'rope', 6)
        c = V((0.25, q * 2.62, 1.45)); ball(c, 0.19, 1.6, 'black', (0.75, 0, 0.45)); m.tube([c + V((0.3, 0, 0.18)), (0.75, q * 2.45, 1.95), (0.75, q * 2.32, 1.96)], 0.011, 'rope', 6)

BLUE = (0.010, 0.082, 0.205)
def paint(p):  # blue, white from the water down, its edge rising to the stem; black under that
    b, w, k = L.gloss(BLUE, 0.3, 0.12, 0.08, (0.2, 0.24, 0.26), 0.2)(p), L.gloss((0.62, 0.63, 0.6), 0.6, 0.2, 0.1)(p), L.gloss((0.02, 0.02, 0.022), 0.2, 0.5, 0.1, rough=0.6)(p)
    top = p.m('ADD', 0.11, p.m('MULTIPLY', p.ramp(p.sep[0], 11.5, 15.0), 0.12)); u, v = p.ramp(p.m('SUBTRACT', p.sep[2], top), -0.003, 0.003), p.ramp(p.sep[2], -0.08, -0.07); weed = p.m('MULTIPLY', p.ramp(p.sep[2], 0.1, -0.05), p.ramp(p.noise(8, 7, 0.7), 0.35, 0.6))
    return p.mix(p.m('MULTIPLY', weed, 0.4), p.mix(v, k[0], p.mix(u, w[0], b[0])), (0.03, 0.045, 0.012)), p.lerp(v, k[1], p.lerp(u, w[1], b[1])), 0.0, p.lerp(u, w[3], b[3])

def voyager():
    m = Vessel('voyager'); m.font = SERIF; lines(m); cabin(m); wheelhouse(m); fittings(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0))
    m.cut('hull', lambda p: p.z - 0.11 - soft(p.x, 11.5, 15) * 0.12, lambda p: p.z + 0.075)
    return m.done({'hull': paint, 'blue': L.gloss(BLUE, 0.2, 0.2, 0.08), 'white': L.gloss((0.74, 0.75, 0.74), 0.22, 0.06, 0.06, (0.4, 0.4, 0.38)), 'inside': L.gloss((0.62, 0.63, 0.61), 0.4, 0.2, 0.05), 'deck': lambda p: p.worn((0.20, 0.215, 0.21), 0.85, p.m('MULTIPLY', p.noise(220, 2), 0.0009), (0.13, 0.135, 0.13), much=0.12),
        'cap': L.gloss((0.052, 0.022, 0.017), 0.3, 0.3, 0.1, (0.2, 0.14, 0.11), 0.3), 'room': flat((0.075, 0.07, 0.062), 0.8), 'pew': flat((0.03, 0.013, 0.01), 0.6), 'slat': L.gloss((0.085, 0.034, 0.024), 0.3, 0.4, 0.1, (0.24, 0.15, 0.1), 0.4), 'red': L.gloss((0.42, 0.018, 0.022), 0.2, 0.3, 0.1, (0.3, 0.1, 0.09), 0.3), 'green': flat((0.0, 0.16, 0.06), 0.2), 'glass': lambda p: (p.mix(p.ramp(p.noise(1.2, 3), 0.4, 0.7), (0.012, 0.016, 0.018), (0.035, 0.042, 0.045)), 0.04, 0.0, 0.0),
        'frame': flat((0.5, 0.52, 0.52), 0.4, 0.7), 'black': L.rubber, 'dark': flat((0.008, 0.009, 0.01), 0.7), 'seam': flat((0.004, 0.02, 0.05), 0.6), 'step': L.grey, 'metal': L.galv, 'cream': L.gloss((0.62, 0.58, 0.47), 0.2, 0.2, 0.1), 'orange': L.gloss((0.72, 0.06, 0.012), 0.1, 0.35, 0.05, rough=0.45), 'tape': flat((0.7, 0.71, 0.7), 0.25), 'buoy': L.gloss((0.74, 0.035, 0.03), 0.2, 0.3, 0.0, rough=0.35),
        'yellow': L.gloss((0.72, 0.5, 0.02), 0.2, 0.3, 0.0, rough=0.4), 'sky': flat((0.05, 0.35, 0.55), 0.3), 'navy': flat((0.01, 0.018, 0.12), 0.45), 'ink': flat((0.015, 0.016, 0.02), 0.35), 'marks': flat((0.75, 0.76, 0.75), 0.4), 'rope': L.rope})

# where each photograph was taken from: eye, a point looked at, log of the focal length in pixels, the picture's middle, roll
SHOTS = [('A', [56.9131, 54.2207, 6.1459, 8.9366, 0.9694, 2.9257, 9.706, 1823.7289, 1367.4533, 0.0027], (150, 540, 3500, 2180)), ('B', [-157.8043, -94.8352, 2.6026, 0.8213, 8.8105, 3.2979, 9.9464, 2914.3722, 1297.3884, -0.0187], (3400, 1050, 4760, 1680)), ('C', [58.8677, -10.8488, 7.9702, 11.734, 6.316, 1.568, 8.7661, 2588.3013, 1728.0, -0.0025], (1190, 1130, 2230, 2080)), ('D', [29.5834, -9.3756, 5.6073, 9.7523, -1.1409, 2.358, 7.2744, 509.5332, 389.1728, -0.0152], (230, 100, 920, 650))]  # A: June 2014, B and C: June 2017, D: October 2002
if __name__ == '__main__':
    o = voyager(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, 'voyager')
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (8, 26, 3.0), (8, 0, 1.9), 50), ('bow', (27, -11, 4.5), (9, 0, 1.6), 50), ('aft', (-9, -9, 6), (5, 0, 1.6), 42), ('well', (-2.5, 2.5, 4.5), (3.5, 0, 1.4), 30), ('house', (17, 5, 6), (11, 0, 3.4), 50)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/voyager_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-8.45, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
