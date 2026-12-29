# Blue Hunter, Paul Osborne's launch for a dozen passengers, day trips and private hire from St Mary's, as she was in April 2011. An Aquastar 33 by her windows, flying bridge and hull, though no page found says so. Four photographs were
# solved together for where each was taken from and where 45 points and the long lines of her are, to a pixel or two (1 to 4 cm, up to 8 cm at her stern): her starboard bow at a quay and her starboard quarter as she leaves (geograph.org.uk 2379731,
# 2379732, both 15 April 2011), her whole port side in May 2009 (flickr.com/photos/13706945@N00/6339441858) and her bows on Samson's beach in June 2010 (flickr.com/photos/25529468@N00/4781200690). They give her proportions; her size is an
# Aquastar 33's, 10.05 m by 3.43 m in brokers' listings, and at that length she measures 3.4 m across. Judged: inside her, and under water. The telephone number in her lettering is left off.
# x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
F = 0.5  # the floor of her after deck
BOLD = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
LEVELS = [([(0, 0.05), (8.2, 0.05), (8.6, 0.0)], [(0, -0.45), (4.5, -0.62), (8.6, -0.5)]), ([(0, 0.98), (3, 1.2), (5.5, 1.14), (7.2, 0.76), (8.5, 0.25), (9.15, 0.0)], [(0, -0.2), (5.5, -0.3), (9.15, -0.2)]),
    ([(0, 1.25), (1.5, 1.39), (3, 1.487), (4.5, 1.532), (6, 1.484), (7.2, 1.326), (8.2, 1.08), (8.9, 0.69), (9.3, 0.317), (9.5, 0.0)], [(0, 0.109), (1.5, 0.137), (3, 0.166), (4.5, 0.19), (6, 0.22), (7.2, 0.242), (8.2, 0.276), (8.9, 0.33), (9.5, 0.403)]),
    ([(0, 1.33), (1.5, 1.5), (3, 1.57), (4.5, 1.587), (6, 1.52), (7, 1.4), (7.8, 1.27), (8.3, 1.17), (8.7, 0.99), (9.1, 0.68), (9.45, 0.32), (9.67, 0.0)], [(0, 0.289), (1.5, 0.32), (3, 0.36), (4.5, 0.39), (6, 0.427), (7, 0.49), (7.8, 0.54), (8.7, 0.6), (9.67, 0.68)]),
    ([(0, 1.4), (1, 1.46), (2, 1.53), (3.2, 1.585), (4.5, 1.6), (5.8, 1.585), (7, 1.55), (8, 1.46), (8.8, 1.26), (9.4, 0.88), (9.75, 0.48), (9.9, 0.22), (9.97, 0.0)], [(0, 0.99), (2, 0.995), (3.2, 1.01), (4.5, 1.04), (5.8, 1.09), (7, 1.145), (8, 1.21), (8.8, 1.255), (9.4, 1.285), (9.97, 1.31)])]
HULL = [(Curve(*zip(*a)), Curve(*zip(*b)), a[-1][0]) for a, b in LEVELS]; RAKE = 0.18; END = 9.96
def shell(s, t):  # s: along her, 0 to 1; t: 0 keel, 1 bilge, 2 the top of the white line, 3 the lower rubber, 4 the top of the navy
    i = min(3, int(t)); p = [V((s * e, float(y(s * e)), float(z(s * e)))) for y, z, e in HULL[i:i + 2]]; k = t - i; q = p[0].lerp(p[1], k); q.y += (0.05 if i < 2 else 0.012) * math.sin(math.pi * k) * min(1, (1 - s) * 5) * (i > 0); q.x += (0.99 - q.z) * RAKE * max(0, 1 - q.x / 1.8) ** 2; return q
def on(x, h):
    lo, hi = 0.0, 1.0
    for _ in range(26): s = (lo + hi) / 2; lo, hi = (s, hi) if shell(s, 3 + h).x < x else (lo, s)
    return shell(lo, 3 + h)
def high(x, z):
    lo, hi = -1.0, 1.0
    for _ in range(22): h = (lo + hi) / 2; lo, hi = (h, hi) if on(x, h).z < z else (lo, h)
    return on(x, lo)
flip = lambda p, q: V((p[0], p[1] * q, p[2])); S = 1 - (1 - np.linspace(0, 1, 90)) ** 1.6; edge = lambda x: on(min(x, END - 0.01), 1.0)
def out(x): a, b = edge(max(0.0, x - 0.05)), edge(min(END - 0.02, x + 0.05)); d = b - a; d.z = 0; d.normalize(); return V((-d.y, d.x, 0))
top = lambda x: edge(x).z + 0.08  # the white edge of her deck
bow = lambda y: -0.09 * (1 - min(1, abs(y) / 1.4) ** 2)
G = 1.245  # the top of the coaming round her after deck
RUBBER = [(0.0, -0.105), (0.03, -0.1), (0.05, -0.07), (0.054, -0.03), (0.04, 0.0), (0.004, 0.008)]; LIP = [(0.004, 0.004), (0.04, 0.008), (0.045, 0.04), (0.02, 0.05), (0.004, 0.075), (-0.01, 0.083), (-0.05, 0.083), (-0.06, 0.075), (-0.06, 0.03)]

def fender(m, p, w=0.036, d=0.045):  # half round black rubber along a line on her side; every point with the way out of the side there
    rows = []
    for i, (c, n) in enumerate(p): a = (p[min(i + 1, len(p) - 1)][0] - p[max(i - 1, 0)][0]).normalized(); u = n.cross(a).normalized(); rows.append([c + u * w * s + n * h * d for s, h in ((-1.05, -0.15), (-1, 0.35), (-0.75, 0.8), (-0.3, 1), (0.3, 1), (0.75, 0.8), (1, 0.35), (1.05, -0.15))])
    m.sheet(rows, 'black'); [m.sheet([r[:4], r[:3:-1]], 'black') for r in (rows[0], rows[-1])]

def hull(m):
    ts = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.33, 2.66, 3, 3.25, 3.5, 3.75, 4]
    for q in (1, -1):
        f = lambda p: flip(p, q); X = [x for x in (shell(s, 4).x for s in S) if x < END - 0.02] + [END - 0.01]; m.sheet([[f(shell(s, t)) for t in ts] for s in S], 'hull', flip=q > 0)
        for k, mat in ((RUBBER, 'black'), (LIP, 'cream')): m.sheet([[f(edge(x) + out(x) * o + V((0, 0, z))) for o, z in k] for x in X], mat)
        for x in np.linspace(0.3, 9.3, 24): m.turned([(0, 0.011), (0.004, 0.011), (0.006, 0.0)], f(edge(x) + out(x) * 0.053 + V((0, 0, -0.045))), f(out(x)), 'dark', 10)
        # the black rubbers: one along her side, turning up at the bow to meet a short one under the gunwale, and three slanting between
        def at(x, z): p = high(x, z); a, b = high(x + 0.03, z), high(x, z + 0.03); n = (a - p).cross(b - p).normalized(); n = n if n.y > 0 else -n; return f(p), f(n)
        low = [(0.14, 0.29), (1.5, 0.32), (3, 0.36), (4.5, 0.39), (6, 0.43), (7, 0.488), (7.6, 0.535), (8.05, 0.6), (8.4, 0.69), (8.7, 0.81), (8.9, 0.93), (8.98, 1.03)]; c = Curve(range(len(low)), low); fender(m, [at(*c(t)) for t in np.linspace(0, len(low) - 1, 110)]); fender(m, [at(x, 0.93 + 0.05 * (x - 6.95)) for x in np.linspace(6.95, 8.95, 30)], 0.03)
        for (x0, z0), (x1, z1) in (((2.47, 0.9), (2.07, 0.37)), ((5.37, 0.96), (5.02, 0.43)), ((6.98, 0.88), (6.72, 0.5))): fender(m, [at(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t) for t in np.linspace(0, 1, 9)], 0.05, 0.05)
        w = lambda t, a, b, h, z: m.title([(t, 0, 1)], f(high((a + b) / 2, z)), (-q, 0, 0), (0, -q * 0.12, 1), h, 'letter', BOLD, b - a, lay=(0, q, 0))
        if q < 0: w('Blue', 1.03, 1.83, 0.33, 0.54); w('Hunter', 2.46, 3.68, 0.33, 0.51)
        else: w('Blue', 2.36, 3.06, 0.315, 0.505); w('Hunter', 0.76, 2.0, 0.315, 0.475)
    lo = [shell(0, t) for t in ts]; m.sheet([[V((p.x - 0.09 * (1 - k * k), p.y * k, p.z)) for k in np.linspace(-1, 1, 19)] for p in lo], 'hull'); X = lambda y, z: bow(y) + (0.99 - z) * RAKE
    ys = np.linspace(-1.4, 1.4, 21)
    for k, mat in ((RUBBER, 'black'), (LIP[:6], 'cream')): m.sheet([[(X(y, 0.99) - o, y, 0.99 + z) for o, z in k] for y in ys], mat)
    for q in (1, -1):  # both carried round the corner of her stern
        for k, mat in ((RUBBER, 'black'), (LIP[:6], 'cream')): m.sheet([[flip(edge(0) + V((-math.sin(t), math.cos(t), 0)) * o + V((0, 0, z)), q) for o, z in k] for t in np.linspace(-0.12, math.pi / 2 + 0.12, 9)], mat)
    m.title([('Blue Hunter', 0, 1)], (X(0.02, 0.66) - 0.004, 0.02, 0.655), (0, -1, 0), (-RAKE, 0, 1), 0.15, 'letter', BOLD, 1.13, lay=(-1, 0, 0))
    for yc, zc, w, dip in ((1.0, 0.775, 0.13, 0.045), (0.93, 0.565, 0.16, 0.03)): m.sheet([[(X(yc + w * k, z) - 0.007, yc + w * k, z) for z in (zc + dip * (2 * k * k + 0.3 * k) - 0.017 * (1 - k * k), zc + dip * (2 * k * k + 0.3 * k) + 0.017 * (1 - k * k))] for k in np.linspace(-1, 1, 17)], 'letter', 0.003)  # a mark like two waves beside her name
    ring = []
    for x in (3.0, 2.4, 2.1, 1.9, 1.5, 1.0, 0.5, 0.27): p = edge(x); ring.append((V((p.x, p.y, 0)), out(x), p.z, float(np.interp(x, [2.05, 2.5, 3.0], [G, G - 0.03, p.z + 0.085]))))
    c0 = edge(0.0); ring.append((V((0.0, c0.y, 0)), V((-1, 1, 0)), c0.z, G)); ring += [(V((X(y, 0.99), y, 0)), V((-1, 0, 0)), 0.99, G) for y in (1.12, 0.9, 0.6, 0.3, 0.0)]
    for q in (1, -1): m.sheet([[flip(p + n * o + V((0, 0, z0 + (h - z0) * k)), q) for o, k in ((0.0, 0.0), (0.022, 0.05), (0.02, 0.25), (-0.03, 0.9), (-0.05, 1.0), (-0.17, 1.0), (-0.19, 0.94), (-0.19, 0.1))] for p, n, z0, h in ring], 'cream'); m.sheet([[flip((lambda c: V((max(c.x, 0.05 + (0.99 - z) * RAKE), c.y, z)))(p + n * -0.18), q) for z in (F, z0 + 0.12)] for p, n, z0, h in ring], 'cream')
    m.sheet([[(x, (high(x, 0.75).y - 0.12) * k, F) for k in np.linspace(-1, 1, 7)] for x in np.linspace(0.16, 3.0, 12)], 'sole')
    m.slab([(0.2, y, 0.25) for y in (-0.98, 1.05)] + [(-0.3, 1.0, 0.25), (-0.42, 0.4, 0.25), (-0.44, -0.4, 0.25), (-0.34, -0.93, 0.25)], (0, 0, 0.035), 'step', 0.01); [m.beam((0.2, y, 0.04), (-0.25, y, 0.24), 0.04, 0.03, 'steel') for y in (-0.7, 0.75)]  # a step across the stern on two brackets

DK = lambda x, y=0.0: top(x) - 0.03 + 0.03 * (1 - min(1, abs(y) / 1.5) ** 2)
WX = [1.9, 3.6, 4.9, 5.3, 5.9]; WALL = lambda x, z: float(np.interp(x, WX, [1.14, 1.185, 1.22, 1.215, 1.17])) + (1.7 - z) * 0.2
R0, R1 = 2.275, 2.335; AFT = lambda z: float(np.interp(z, [1.2, 1.27, 1.61, 2.0, 2.18, 2.24, R0], [1.93, 1.97, 2.16, 2.38, 2.46, 2.44, 2.3]))
TX = [5.2, 6.0, 7.0, 7.8, 8.15]; TR = lambda x, z: float(np.interp(x, TX, [1.225, 1.15, 1.06, 0.98, 0.9])) + (1.65 - z) * 0.27
TZ = lambda x, y=0.0: float(np.interp(x, [5.9, 8.4], [1.71, 1.665])) + 0.05 * (1 - min(1, abs(y) / 1.1) ** 2)
def cabin(m):
    for q in (1, -1):
        f = lambda p: flip(p, q); P = lambda x, z, o=0.0: f((x, WALL(x, z) + o, z)); turn = lambda c: c if q > 0 else [c[1], c[0], c[3], c[2]]; w = lambda c: [P(*p, 0.004) for p in c]; zs = [F, 1.0, 1.2, 1.27, 1.45, 1.61, 1.8, 2.0, 2.18, 2.24, R0]
        m.sheet([[P(AFT(z) + (5.3 - AFT(z)) * u, z) for z in zs] for u in np.linspace(0, 1, 24)], 'cream'); side = m.parts[-1:]; m.sheet([[P(AFT(z) + (4.2 - AFT(z)) * u, z, -0.04) for z in zs] for u in (0, 0.5, 1)], 'navyin'); m.sheet([[P(AFT(z), z, o) for o in (0, -0.04)] for z in zs], 'cream')
        frame(m, turn(w([(3.6, 1.705), (2.58, 1.705), (2.86, 2.195), (3.6, 2.195)])), 0.05, mat='trim'); frame(m, turn(w([(4.27, 1.705), (3.68, 1.705), (3.68, 2.2), (4.27, 2.205)])), 0.02, mat='trim'); frame(m, turn(w([(4.86, 1.745), (4.43, 1.745), (4.43, 2.18), (4.86, 2.185)])), 0.02, mat='cream'); frame(m, turn(w([(5.68, 1.715), (5.27, 1.7), (5.27, 2.19), (5.36, 2.195)])), 0.035, mat='trim')
        for x in (4.31, 4.95): m.tube([P(x, z, 0.003) for z in np.linspace(DK(x) + 0.05, 2.24, 6)], 0.005, 'seam', 6)  # the sliding door, its rails and its handle
        m.beam(P(3.1, 2.245, 0.014), P(4.35, 2.25, 0.014), 0.025, 0.02, 'frame'); m.beam(P(3.6, 1.62, 0.012), P(4.98, 1.64, 0.012), 0.022, 0.018, 'cream'); m.beam(P(4.0, 1.10, 0.012), P(4.95, 1.115, 0.012), 0.03, 0.02, 'seam'); m.box((4.36, 4.4), sorted((P(4.4, 1.6)[1], P(4.4, 1.6, 0.03)[1])), (1.55, 1.66), 'steel', 0.006)
        b0, b1 = (lambda x: 1.3 + 0.004 * (x - 2.46)), (lambda x: 1.51 + 0.014 * (x - 2.46)); m.cut('cream', lambda p: p.z - b0(p.x), lambda p: p.z - b1(p.x), lambda p: p.x - 2.46, only=side, into='band', where=lambda c: c.x > 2.46 and b0(c.x) < c.z < b1(c.x))
        if q > 0: m.title([('Blue Hunter', 0, 1)], P(3.44, 1.36, 0.006), (-1, 0, 0), (0, -0.2, 1), 0.145, 'letter', BOLD, 1.08, lay=(0, 1, 0))
        # the raked front corner, and her windscreen, three panes
        m.sheet([[P(5.3 + (5.44 + 0.46 * (R0 - z) / 0.575 - 5.3) * u, z) for z in np.linspace(1.62, R0, 7)] for u in np.linspace(0, 1, 4)], 'cream')
        a, b, c, d = V((5.9, WALL(5.9, 1.7), 1.69)), V((6.14, 0.42, 1.72)), V((5.67, 0.41, R0 + 0.06)), V((5.44, WALL(5.44, R0), R0)); g = [V((5.815, 1.085, 1.79)), V((6.055, 0.53, 1.805)), V((5.665, 0.51, 2.255)), V((5.485, 0.985, 2.215))]
        wall(m, [f(k) for k in (a, b, c, d)], [f(k) for k in g], r=0.07, thick=0.03, mat='cream'); m.slab([f(p - V((0.015, 0, 0.005))) for p in g], (-0.004, 0, -0.002), 'glass', 0)
        m.tube([f(a), f(d)], 0.022, 'cream', 10); m.tube([f(b), f(a), f((5.5, 1.19, 1.68))], 0.022, 'cream', 10)
        a, b = f((5.6, 0.68, 2.3)), f((5.77, 0.88, 1.98)); m.tube([a, b], 0.006, 'black', 6); m.tube([a + V((0, 0.03 * q, 0)), b + V((0.0, 0.03 * q, 0))], 0.004, 'black', 6); m.beam(b + V((-0.13, -0.02 * q, 0.17)), b + V((0.11, 0.06 * q, -0.1)), 0.014, 0.012, 'black')
        a = f((6.16, 0.4, 1.88)); m.turned([(-0.2, 0.012), (-0.18, 0.026), (-0.06, 0.03), (-0.04, 0.05), (0.03, 0.056), (0.06, 0.05), (0.08, 0.03), (0.09, 0.0)], a, (0.42, 0, -0.9), 'orange', 14)  # a light for each lifebuoy
    b, c = V((6.14, 0.42, 1.72)), V((5.67, 0.41, R0 + 0.06)); g = [(6.085, -0.35, 1.82), (6.085, 0.35, 1.82), (5.725, 0.33, 2.26), (5.725, -0.33, 2.26)]; wall(m, [flip(b, -1), b, c, flip(c, -1)], g, r=0.07, thick=0.03, mat='cream'); m.slab([(x - 0.018, y, z - 0.006) for x, y, z in g], (-0.004, 0, -0.003), 'glass', 0); m.tube([b, flip(b, -1)], 0.022, 'cream', 10)
    a, b = V((5.7, -0.02, 2.32)), V((5.9, 0.16, 2.05)); m.tube([a, b], 0.006, 'black', 6); m.tube([a + V((0, 0.04, 0)), b + V((0, 0.03, 0))], 0.004, 'black', 6); m.beam(b + V((-0.13, -0.12, 0.16)), b + V((0.12, 0.09, -0.12)), 0.014, 0.012, 'black'); m.sheet([[(5.35, y, z) for y in (-1.05, 1.05)] for z in (F, R0)], 'cave'); m.sheet([[(x, y, 1.76) for y in (-1.05, 1.05)] for x in (5.35, 5.9)], 'dark')
    # the roof: square aft, its brow rounded to the windscreen; the flying bridge stands on it
    out_ = [(1.79, 1.12), (3.0, 1.14), (4.5, 1.155), (5.2, 1.13), (5.46, 1.05), (5.62, 0.7), (5.72, 0.35), (5.74, 0.0)]; lift = lambda x, y: 0.07 * (1 - min(1, abs(y) / 1.15) ** 2); m.sheet([[(x, y * j, R1 + lift(x, y * j)) for j in np.linspace(-1, 1, 13)] for x, y in out_], 'cream'); m.sheet([[(x, y * j, R0 + lift(x, y * j)) for j in np.linspace(-1, 1, 13)] for x, y in out_], 'cream')
    loop = [V((x, y, 0)) for x, y in out_] + [V((x, -y, 0)) for x, y in out_[-2::-1]]; loop += [V((1.79, y, 0)) for y in (-0.6, 0, 0.6, 1.12)]; m.sheet([[p + V((0, 0, z + lift(p.x, p.y))) for z in (R0, R1)] for p in loop], 'cream', smooth=False)
    # her after end: varnished leaves with long panes, a wide one to port and a narrow one to starboard, a screen running back from each side of the cabin, open between
    def leaf(a, b, z0=F, z1=R0 + 0.02, mid=1.45, bars=2):  # a panel from a to b (x, y): stiles, rails, a wooden foot and glass above
        a, b = V((*a, 0)), V((*b, 0)); w = (b - a).length; at = lambda s, z: a.lerp(b, s / w) + V((0, 0, z)); st = 0.055
        for s in [st / 2, w - st / 2] + ([w / 2] if bars > 1 else []): m.beam(at(s, z0), at(s, z1), st if abs(s - w / 2) > 0.01 else 0.04, 0.04, 'varnish', (b - a).normalized())
        for z, h in ((z0 + 0.06, 0.12), (mid, 0.09), (z1 - 0.05, 0.1)): m.beam(at(st, z), at(w - st, z), h, 0.036, 'varnish')
        m.sheet([[at(s, z) for z in (z0, mid)] for s in (st, w - st)], 'varnish', 0.014, smooth=False); m.sheet([[at(s, z) for z in (mid, z1)] for s in (st, w - st)], 'clear', 0.005, smooth=False)
    leaf((1.93, 1.06), (1.93, 0.4)); leaf((1.93, -0.84), (1.93, -1.08), bars=1)
    for q in (1, -1): leaf((1.9, q * 1.1), (2.5, q * 1.1), bars=1)
    m.sheet([[(x, y, F + 0.001) for y in (-1.2, 1.2)] for x in (1.9, 5.35)], 'sole'); m.box((2.6, 4.1), (0.45, 1.05), (F, 0.95), 'navyin', 0.04); m.box((2.6, 4.1), (0.95, 1.1), (0.95, 1.45), 'navyin', 0.04); m.box((2.8, 4.1), (-1.05, -0.55), (F, 0.95), 'navyin', 0.04); m.box((4.3, 4.9), (-1.05, -0.45), (F, 1.4), 'varnish', 0.02)
    m.turned([(-0.05, 0.03), (0, 0.045), (0.3, 0.05), (0.33, 0.02)], (1.86, -0.97, 0.95), (0, 0, 1), 'red', 16)  # an extinguisher by the door

TOP = [(5.196, 1.265, 1.545), (6.0, 1.185, 1.547), (7.0, 1.095, 1.553), (7.75, 1.02, 1.56), (8.12, 0.93, 1.585), (8.32, 0.66, 1.625), (8.43, 0.33, 1.645), (8.45, 0.0, 1.645)]; FOOT = [(5.201, 1.31, 1.325), (6.0, 1.24, 1.312), (7.0, 1.155, 1.318), (7.85, 1.11, 1.335), (8.33, 1.0, 1.345), (8.56, 0.74, 1.378), (8.665, 0.37, 1.398), (8.69, 0.0, 1.405)]  # the edges of the navy band
def fore(m):  # her fore cabin and decks
    n = np.arange(8); a, b = Curve(n, TOP), Curve(n, FOOT); ts = [*np.linspace(0, 3, 13), *np.linspace(3.2, 7, 20)]; ts = [(t, 1) for t in ts] + [(t, -1) for t in ts[-2::-1]]
    def P(t, q, h, o=0.0):  # h: 0 the foot of the band, 1 its top; below it the side runs on down, spreading at the front, and above it rounds on to the roof
        u, v = V(b(t)), V(a(t)); d = v - u; e = u + d * h; k = max(0, -h); s = V((float(b(min(7, t + 0.05))[0] - b(max(0, t - 0.05))[0]), float(b(min(7, t + 0.05))[1] - b(max(0, t - 0.05))[1]), 0)).normalized(); w = V((-s.y, s.x, 0)); w = w if w.dot(V((0.3, 1, 0))) > 0 else -w
        if h < 0: zd = DK(min(e.x, 9.4), 1) - 0.03; e.z = u.z + (zd - u.z) * k; e += w * (0.02 + 0.1 * max(0, t - 3) / 4) * k ** 1.5
        return flip(e + w * o, q)
    crown = lambda t, q, g: (lambda p: V((p.x - 0.0, p.y, p.z)))(flip(V(a(t)) + V((-0.03 * g * max(0, t - 3) / 2, -0.03 * g, 0.1 * math.sin(min(1, g) * math.pi / 2))), q))
    m.sheet([[P(t, q, h) for h in (-1, -0.6, -0.25, 0)] for t, q in ts], 'cream'); m.sheet([[P(t, q, h) for h in (0, 0.33, 0.66, 1)] for t, q in ts], 'band'); m.sheet([[P(t, q, 1)] + [crown(t, q, g) for g in (0.35, 0.7, 1.0, 1.4)] for t, q in ts], 'cream')
    rim = [crown(t, q, 1.4) for t, q in ts]; m.sheet([[(p.x, p.y * k, p.z + 0.05 * (1 - k * k)) for k in np.linspace(1, 0, 6)] for p in rim], 'cream'); tz = lambda x, y: float(np.interp(x, [p.x for p in rim[:33]], [p.z for p in rim[:33]])) + 0.05 * (1 - min(1, abs(y) / 1.05) ** 2) + 0.005
    wd = lambda x: float(np.interp(x, [5.9, 7.0, 7.75, 8.1, 8.28], [1.03, 0.95, 0.86, 0.72, 0.5])); pan = lambda x0, x1, y0, y1: m.sheet([[(x, y, tz(x, y)) for y in np.linspace(y0(x), y1(x), 6)] for x in np.linspace(x0, x1, 9)], 'grip', 0.004)
    for q in (1, -1): s = lambda g: (lambda x: q * g(x)); e = (s(lambda x: 0.03), s(wd)) if q > 0 else (s(wd), s(lambda x: 0.03)); pan(6.24, 7.3, *e); e = (s(lambda x: 0.42), s(lambda x: max(0.43, wd(x)))); pan(7.3, 8.22, *(e if q > 0 else e[::-1]))
    z = tz(7.9, 0); m.box((7.56, 8.18), (-0.33, 0.33), (z - 0.03, z + 0.03), 'cream', 0.02); m.box((7.61, 8.13), (-0.28, 0.28), (z + 0.025, z + 0.043), 'smoke', 0.012); m.turned([(0, 0.09), (0.015, 0.095), (0.04, 0.08), (0.055, 0.045), (0.058, 0)], (7.9, 0.03, z + 0.04), (0, 0, 1), 'tub', 24); m.box((6.24, 6.52), (-0.26, 0.26), (tz(6.4, 0) + 0.004, tz(6.4, 0) + 0.02), 'smoke', 0.008)
    for q in (1, -1):
        for x in (6.33, 7.17, 7.92):  # ports, tipped with the side
            t = float(np.interp(x, a(np.linspace(0, 5, 200))[:, 0], np.linspace(0, 5, 200))); c = P(t, q, 0.5, 0.012); hx = (P(t + 0.05, q, 0.5) - P(t - 0.05, q, 0.5)).normalized(); u = (P(t, q, 1) - P(t, q, 0)).normalized(); no = hx.cross(u).normalized(); no = no if no.y * q > 0 else -no; u = no.cross(hx).normalized(); u = u if u.z > 0 else -u
            ring = lambda g, o: [c + hx * i + u * j + no * o for i, j in rounded(0.29 + 2 * g, 0.17 + 2 * g, 0.045 + g)]; cl = lambda e: e + e[:1]; m.slab(ring(0, 0.0), no * 0.003, 'glass', 0); m.sheet([cl(ring(g, o)) for g, o in ((-0.004, 0.0), (0.0, 0.014), (0.022, 0.016), (0.028, -0.01))], 'trim')
        rl = [flip((x, wd(x) + 0.05, tz(x, 1) + 0.065), q) for x in np.linspace(6.15, 7.75, 9)]; m.rail([rl[0] - V((0, 0, 0.07))] + rl + [rl[-1] - V((-0.03, 0, 0.07))], 0.011, 0.04, 'steel'); [m.tube([rl[i], rl[i] - V((0, 0, 0.07))], 0.009, 'steel', 8) for i in (2, 4, 6)]
        m.sheet([[flip((x, y, DK(x, y)), q) for y in np.linspace(WALL(x, 1.2) - 0.03 if x < 5.2 else float(np.interp(x, [p[0] for p in FOOT[:4]], [p[1] for p in FOOT[:4]])) - 0.04, edge(x).y - 0.055, 4)] for x in np.linspace(2.3, 8.0, 24)], 'cream')
    m.sheet([[(x, (edge(x).y - 0.055) * k, DK(x, edge(x).y * k)) for k in np.linspace(-1, 1, 11)] for x in np.linspace(7.9, END - 0.06, 22)], 'cream'); m.sheet([[(x, (edge(x).y - 0.16) * k, DK(x, edge(x).y * k) + 0.005) for k in np.linspace(-1, 1, 11)] for x in np.linspace(8.3, 9.55, 18)], 'grip')
    for x, y, w in ((6.68, -0.7, 0.4), (6.66, 0.52, 1.1)): lifebuoy(m, (x, y, tz(x, y) + 0.055), w, R=0.255, r=0.05)
    coil(m, V((6.68, -0.7, tz(6.7, 0.7) + 0.09)), 0.14, 5, (0, 0, 1), 0.8, 'line')
    # the bow: a square post, the windlass, and weathered cheeks for the anchor
    for x, y in ((8.88, -0.2), (7.09, -1.46), (7.09, 1.46)): z = DK(x, y); m.box((x - 0.045, x + 0.045), sorted((y - 0.045, y + 0.045)), (z, z + 0.12), 'steel', 0.012)
    z = DK(9.2); m.box((9.08, 9.34), (-0.13, 0.13), (z, z + 0.05), 'weather', 0.02); m.turned([(-0.17, 0.07), (-0.1, 0.075), (-0.09, 0.05), (0.09, 0.05), (0.1, 0.075), (0.17, 0.07)], (9.21, 0, z + 0.13), (0, 1, 0), 'frame', 18); m.box((9.14, 9.28), (0.09, 0.2), (z + 0.04, z + 0.24), 'frame', 0.03); [m.beam((9.3 + 0.04 * i, 0, z + 0.09), (9.345 + 0.04 * i, 0, z + 0.09), *((0.03, 0.011) if i % 2 else (0.011, 0.03)), 'weather') for i in range(18)]
    m.slab([(9.5, -0.13, 1.385), (10.08, -0.1, 1.385), (10.15, -0.07, 1.385), (10.15, 0.07, 1.385), (10.08, 0.1, 1.385), (9.5, 0.13, 1.385)], (0, 0, 0.04), 'weather', 0.012)
    for q in (1, -1): m.slab([(9.62, q * 0.1, 1.33), (9.92, q * 0.09, 1.27), (10.06, q * 0.08, 1.29), (10.16, q * 0.075, 1.35), (10.16, q * 0.075, 1.51), (9.7, q * 0.1, 1.48)], (0, q * 0.03, 0), 'weather', 0.008)
    m.turned([(-0.07, 0.055), (0, 0.04), (0.07, 0.055)], (10.08, 0, 1.4), (0, 1, 0), 'steel', 16); m.tube([(10.12, 0, 1.36), (9.98, 0, 1.24), (9.86, 0, 1.12)], 0.02, 'weather', 10)
    fl = [V((10.05 - 0.02 * t * t, 0.27 * t, 1.17 - 0.0 + 0.1 * t * t)) for t in np.linspace(-1, 1, 13)]; m.tube(fl, [0.012 + 0.016 * (1 - t * t) for t in np.linspace(-1, 1, 13)], 'weather', 10); [m.slab([(10.03, s * 0.2, 1.21), (10.04, s * 0.29, 1.29), (9.96, s * 0.27, 1.33), (9.95, s * 0.19, 1.24)], (0.01, 0, 0.008), 'weather', 0.003) for s in (1, -1)]

def rails(m):
    for q in (1, -1):
        f = lambda p: flip(p, q); foot = lambda x: V((x, edge(x).y - 0.035, top(x)))
        def post(x, p, r=0.0125): b = foot(x); m.tube([f(b), f(p)], r, 'steel', 8); m.box((b.x - 0.035, b.x + 0.035), sorted((q * (b.y - 0.03), q * (b.y + 0.03))), (b.z - 0.005, b.z + 0.03), 'steel', 0.006)
        I = lambda x, dy=0.05: edge(x).y - dy
        # along her side: from a foot by the after deck up and forward, level past the cabin, then on to the pulpit as wire
        m.rail([f(foot(2.44)), f((2.97, I(2.97, 0.04), 1.56)), f((3.1, I(3.1, 0.045), 1.6)), f((4.45, I(4.45), 1.62)), f((4.62, I(4.6), 1.62))], 0.0135, 0.08, 'steel')
        for x, k in ((3.72, 4.35), (5.36, 5.96)): post(x, V((k, I(k), float(np.interp(k, [3.1, 4.45, 5.96], [1.6, 1.62, 1.71])))))
        m.rail([f((4.45, I(4.45), 1.62)), f((5.16, I(5.16), 1.65)), f((5.96, I(5.96), 1.71)), f((7.42, I(7.42), 1.76))], 0.0135, 0.1, 'steel'); m.tube([f((3.0, I(3.0, 0.04), 1.31)), f((4.1, I(4.1), 1.35)), f((5.7, I(5.7), 1.42)), f((7.05, I(7.05), 1.47))], 0.005, 'steel', 6)
        H = lambda x: float(np.interp(x, [6.6, 7.4, 8.22, 8.65, 9.33, 9.8], [1.74, 1.77, 1.84, 1.86, 1.89, 1.93])); Y = lambda x: float(np.interp(x, [6.6, 7.4, 8.65, 9.33, 9.8], [edge(6.6).y - 0.04, edge(7.4).y - 0.03, 1.2, 0.82, 0.36]))
        hi = [V((x, Y(x), H(x))) for x in np.linspace(6.6, 9.72, 14)]; low = [V((x, Y(x) + 0.01, (H(x) + top(x)) / 2 + 0.03)) for x in np.linspace(9.6, 6.9, 12)]; e = [V(k) for k in ((9.95, 0.24, 1.94), (10.0, 0.22, 1.8), (9.94, 0.25, 1.6))]; m.rail([f(p) for p in hi + e] + [f((9.76, edge(9.76).y - 0.02, top(9.76)))], 0.0135, 0.12, 'steel'); m.tube([f((9.98, 0.232, 1.68))] + [f(p) for p in low], 0.011, 'steel', 8)
        if q > 0: m.tube([(9.95, -0.24, 1.935), (9.95, 0.24, 1.935)], 0.012, 'steel', 8)
        for x, k in ((6.62, 7.12), (8.16, 8.6), (9.1, 9.35)): post(x, V((k, Y(k), H(k) - 0.01)))
        m.box((9.72, 9.8), sorted((q * (edge(9.76).y - 0.06), q * (edge(9.76).y + 0.02))), (top(9.76) - 0.005, top(9.76) + 0.05), 'steel', 0.008)
        # hoops round her after deck, the cleats
        c = lambda x, y, z=G: f((x, y, z)); m.rail([c(1.9, 1.38), c(1.86, 1.38, 1.4), c(1.08, 1.33, 1.4), c(1.04, 1.32)], 0.0135, 0.1, 'steel'); m.rail([c(0.5, 1.33), c(0.44, 1.3, 1.47), c(0.02, 1.0, 1.47), c(-0.0, 0.3, 1.47), c(0.03, 0.22)], 0.0135, 0.12, 'steel')
        for p in (foot(2.2), V((0.18, 1.2, G)), foot(4.95)): m.box((p.x - 0.04, p.x + 0.04), sorted((q * (p.y - 0.07), q * p.y)), (p.z - 0.01, p.z + 0.02), 'steel', 0.005); m.tube([f(p + V((-0.09, -0.035, 0.07))), f(p + V((0.09, -0.035, 0.07)))], 0.012, 'steel', 8); m.tube([f(p + V((0, -0.035, 0))), f(p + V((0, -0.035, 0.07)))], 0.012, 'steel', 8)
        # the flying bridge's rails, and the hoop of the ladder up to it
        a = lambda x, y, z: f((x, y, z)); m.rail([a(4.55, 0.92, 2.91), a(4.52, 0.92, 3.1), a(2.34, 0.98, 3.1), a(1.86, 0.98, 3.08), a(1.84, 0.42, 3.08), a(1.84, 0.4, 2.4)], 0.0135, 0.1, 'steel'); m.rail([a(3.42, 0.97, 2.92), a(1.85, 0.99, 2.88), a(1.84, 0.41, 2.88)], 0.01, 0.06, 'steel'); [m.tube([a(x0, 1.0, z0), a(x1, 0.95, 3.1)], 0.011, 'steel', 8) for x0, z0, x1 in ((4.07, 2.89, 4.0), (3.5, 2.68, 3.36), (3.13, 2.52, 3.0), (2.0, 2.36, 2.0))]
        for x, zf in ((2.21, 1.06), (1.91, 1.24)): m.tube([a(x, 1.16 + (0.14 if x > 2 else 0.02), zf), a(x, 1.14, 2.4), a(x, 1.1, 2.9)], 0.0135, 'steel', 8)
        m.rail([a(2.21, 1.1, 2.88), a(2.21, 1.1, 3.02), a(1.91, 1.1, 3.02), a(1.91, 1.1, 2.88)], 0.0135, 0.1, 'steel'); [m.tube([a(2.21, 1.145 + (2.3 - z) * 0.06, z), a(1.91, 1.14, z)], 0.0115, 'steel', 8) for z in np.linspace(1.42, 2.3, 4)]
        # the arch that carries the radar: two hoops, tied like ladders down each side
        A0, A1 = (2.72, 0.88, 2.5), (2.33, 0.83, 3.85); B0, B1 = (2.38, 0.88, 2.42), (2.15, 0.83, 3.85); m.tube([a(*A0), a(*A1)], 0.019, 'steel', 10); m.tube([a(*B0), a(*B1)], 0.019, 'steel', 10); [m.tube([V(a(*A0)).lerp(V(a(*A1)), k), V(a(*B0)).lerp(V(a(*B1)), k)], 0.011, 'steel', 8) for k in (0.3, 0.62, 0.92)]
    for x0, x1 in ((2.33, 2.22), (2.15, 2.07)): m.rail([(x0, -0.83, 3.83), (x1 + 0.03, -0.81, 4.02), (x1, -0.66, 4.15), (x1, -0.33, 4.19), (x1, 0, 4.2), (x1, 0.33, 4.19), (x1, 0.66, 4.15), (x1 + 0.03, 0.81, 4.02), (x0, 0.83, 3.83)], 0.019, 0.12, 'steel')
    m.box((1.86, 2.26), (-0.17, 0.17), (4.21, 4.23), 'dark', 0.005); m.turned([(0, 0.17), (0.01, 0.2), (0.05, 0.215), (0.11, 0.215), (0.16, 0.2), (0.19, 0.16), (0.2, 0.07), (0.201, 0)], (1.94, 0.0, 4.235), (0, 0, 1), 'tub', 36)
    m.box((2.08, 2.26), (0.33, 0.45), (4.19, 4.25), 'dark', 0.01); m.box((2.14, 2.28), (0.31, 0.47), (4.25, 4.42), 'tub', 0.025); m.box((2.275, 2.285), (0.33, 0.45), (4.28, 4.39), 'frame', 0.004)  # a lamp beside it
    for y, z1 in ((0.88, 5.35), (-0.92, 4.5)): m.tube([(2.16, y, 3.6), (2.16, y * 1.03, 3.7), (2.13, y * 1.08, z1)], [0.012, 0.009, 0.004], 'tub', 7)
    m.box((2.12, 2.2), (-0.96, -0.86), (3.5, 3.56), 'dark', 0.01)

HF = lambda x: float(np.interp(x, [1.79, 2.3, 2.45, 3.2, 3.51, 3.75, 4.05, 4.6, 4.7], [2.345, 2.36, 2.52, 2.545, 2.66, 2.82, 2.885, 2.92, 2.92])); YF = lambda x, z: float(np.interp(x, [2.3, 4.6, 5.2], [1.085, 1.075, 1.07])) - (z - R1) * 0.25
def fly(m):  # the flying bridge: sides stepped down aft, a rounded sloping front with her name, all under blue covers
    BX = lambda k: 5.18 + 0.36 * (1 - abs(k) ** 2.4); T = lambda k: (4.63 + 0.24 * (1 - abs(k) ** 2.4), 2.905 + 0.13 * (1 - k * k))
    def a(k, h): x, z = T(k); return V((BX(k) + (x - BX(k)) * h, k * (1.065 - 0.135 * h), (R1 - 0.02 + 0.05 * (1 - k * k)) + (z - R1 + 0.02 - 0.05 * (1 - k * k)) * h))
    for q in (1, -1): m.sheet([[flip((min(x, 5.18 - 0.55 * (zz - R1) / 0.57) if x > 4.6 else x, YF(x, zz), zz), q) for zz in np.linspace(R1 - 0.02, HF(min(x, 4.63)), 7)] for x in [*np.linspace(2.3, 4.6, 26), 4.8, 5.2]], 'cream')
    m.sheet([[a(k, h) for h in np.linspace(0, 1, 7)] for k in np.linspace(-1, 1, 25)], 'cream'); n = len(m.parts)
    for t, k0, k1, tw in (('Blue', -0.61, -0.13, -0.05), ('Hunter', -0.05, 0.65, 0.06)): m.title([(t, 0, 1)], a((k0 + k1) / 2, 0.3), (0, 1, -tw), (-0.68, 0, 0.6), 0.21, 'ink', BOLD, k1 - k0, lay=(0.6, 0, 0.75))
    for q in (1, -1):
        g = lambda t, x, zz, h, w: m.title([(t, 0, 1)], flip((x, YF(x, zz) + 0.004, zz), q), (-q, 0, 0), (0, -q * 0.25, 1), h, 'ink', BOLD, w, lay=(0, q, 0)); g('Blue Hunter', 3.94, 2.565, 0.115, 0.62); g('Day Trips & Private Hire', 4.02, 2.455, 0.082, 0.98); s = V(flip((4.42, YF(4.42, 2.62) + 0.006, 2.62), q)); m.box((s.x - 0.045, s.x + 0.045), (s.y - 0.02, s.y + 0.02), (2.565, 2.675), 'dark', 0.006); m.box((s.x - 0.03, s.x + 0.03), (s.y - 0.024, s.y + 0.024), (2.58, 2.64), 'frame', 0.004)
        for x, z in ((2.55, R0 + 0.035),): m.beam(flip((x, YF(x, R1) + 0.055, z), q), flip((5.0, YF(5.0, R1) + 0.055, z), q), 0.03, 0.012, 'cream')
    m.turned([(0, 0.05), (0.02, 0.06), (0.1, 0.065), (0.12, 0.05), (0.125, 0)], (4.86, 0.06, 2.98), (0.9, 0, 0.15), 'dark', 18); m.turned([(0, 0.02), (0.02, 0.03), (0.06, 0.036), (0.07, 0.03), (0.075, 0)], (4.97, 0.09, 2.85), (0.9, 0, 0.1), 'frame', 16)
    # the cover over her upper wheel and seats, sagging between what holds it up, and strips laced along the edges
    def cover(u, v):
        x = 2.5 + 2.2 * u; w = 0.95 - 0.05 * u; e = abs(v); base = HF(x) - 0.02; top_ = 3.05 - 0.05 * max(0, u - 0.8) * 5 - 0.16 * max(0, 0.14 - u) / 0.14; sag = 0.022 * math.sin(u * 17 + v * 4) + 0.016 * math.sin(v * 9 - u * 6); zz = top_ + sag - 0.05 * e; s = max(0, e - 0.72) / 0.28
        return V((x + 0.02 * math.sin(v * 11), w * (v if e < 0.72 else math.copysign(0.72 + 0.28 * math.sin(s * math.pi / 2), v)), zz - (zz - base) * (1 - math.cos(s * math.pi / 2)) ** 1.1 - 0.01 * math.sin(u * 40) * s))
    m.sheet([[cover(u, v) for v in np.linspace(-1, 1, 41)] for u in np.linspace(0, 1, 40)], 'tarp'); m.sheet([[cover(0, v) + V((-0.03 * math.sin(t * 3 + v * 5) - 0.05 * t, 0, -t * (cover(0, v).z - 2.4))) for t in np.linspace(0, 1, 9)] for v in np.linspace(-1, 1, 31)], 'tarp'); m.sheet([[cover(1, v) + V((0.08 * t, 0, -t * max(0.02, cover(1, v).z - 2.9))) for t in (0, 0.5, 1)] for v in np.linspace(-1, 1, 21)], 'tarp')
    for q in (1, -1): m.sheet([[flip((x, YF(x, HF(x)) + o, HF(x) + zz + 0.016 * math.sin(x * 9 + zz * 20)), q) for o, zz in ((0.012, -0.05), (0.026, -0.025), (0.028, 0.025), (0.0, 0.05), (-0.05, 0.045), (-0.09, 0.0))] for x in np.linspace(1.95, 4.62, 46)], 'tarp'); [m.tube([flip((x, YF(x, HF(x)) + 0.02, HF(x) - 0.04), q), flip((x + 0.02, YF(x, HF(x) - 0.1) + 0.008, HF(x) - 0.1), q)], 0.004, 'line', 5) for x in np.linspace(2.5, 4.5, 8)]
    # the life raft stands on end in its frame
    m.turned([(0, 0.12), (0.02, 0.16), (0.07, 0.175), (0.36, 0.178), (0.37, 0.19), (0.42, 0.19), (0.43, 0.178), (0.72, 0.175), (0.8, 0.15), (0.85, 0.08), (0.855, 0)], (1.98, 0.06, 2.42), (0, 0, 1), 'tub', 32); m.turned([(0, 0.12), (0.02, 0.16), (0.07, 0.175), (0.36, 0.178), (0.37, 0.19), (0.42, 0.19), (0.43, 0.178), (0.72, 0.175), (0.8, 0.15), (0.85, 0.08), (0.855, 0)], (1.98, -0.17, 2.42), (0, 0, 1), 'tub', 32); m.box((1.8, 2.16), (-0.32, 0.22), (2.39, 2.43), 'frame', 0.01)
    for y in (-0.17, 0.06): m.tube([(1.795, y, 2.42), (1.795, y, 3.15), (1.87, y, 3.28), (2.09, y, 3.28), (2.165, y, 3.15), (2.165, y, 2.42)], 0.009, 'dark', 6)

def aboard(m):  # her after deck: seats round it, a fender on the side deck
    m.sheet([[(x, y, 0.93) for x in (0.16, 0.52)] for y in np.linspace(-1.12, 1.12, 9)], 'sole', 0.03, smooth=False); m.sheet([[(0.52, y, z) for z in (F, 0.93)] for y in (-1.12, 1.12)], 'cream', 0.02)
    for q in (1, -1): m.sheet([[flip((x, y, 0.93), q) for y in (high(x, 0.93).y - 0.55, high(x, 0.93).y - 0.18)] for x in np.linspace(0.5, 1.8, 8)], 'sole', 0.03, smooth=False); m.sheet([[flip((x, high(x, 0.93).y - 0.55, z), q) for z in (F, 0.93)] for x in np.linspace(0.5, 1.8, 8)], 'cream', 0.02)
    p = V((3.1, -1.44, top(3.1) + 0.1)); m.turned([(-0.31, 0.02), (-0.3, 0.035), (-0.26, 0.04), (-0.23, 0.09), (-0.17, 0.112), (0.17, 0.112), (0.23, 0.09), (0.26, 0.04), (0.3, 0.035), (0.31, 0.02)], p, (1, -0.02, 0), 'navy', 22)
    m.tube([(2.8, -1.44, p.z), (2.72, -1.5, 1.25), (2.7, -1.54, 1.2)], 0.007, 'line', 6); m.box((0.95, 1.4), (0.5, 0.88), (F, F + 0.3), 'bag', 0.08)

def bluehunter():
    m = Vessel('bluehunter'); hull(m); cabin(m); fore(m); rails(m); fly(m); aboard(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss
    line = lambda p: 0.109 + 0.0185 * p.x + 0.0268 * max(0, p.x - 7.4) ** 2; wide = lambda p: 0.042 + 0.029 * max(0, p.x - 7.4) ** 2
    m.cut('hull', lambda p: p.z - line(p), lambda p: p.z - line(p) + wide(p))
    def body(p):  # navy, a white line, blue below
        a, b, c = g((0.007, 0.012, 0.032), 0.25, 0.12, 0.05, (0.2, 0.22, 0.25), 0.2)(p), g((0.66, 0.68, 0.66), 0.4, 0.2, 0.05, (0.3, 0.25, 0.2), 0.35)(p), g((0.012, 0.05, 0.22), 0.4, 0.5, 0.2, (0.05, 0.05, 0.04), 0.7)(p); x, z = p.sep[0], p.sep[2]; far = p.m('MAXIMUM', p.m('SUBTRACT', x, 7.4), 0.0); far = p.m('MULTIPLY', far, far); top_ = p.m('ADD', p.m('ADD', 0.109, p.m('MULTIPLY', x, 0.0185)), p.m('MULTIPLY', far, 0.0268)); w = p.m('SUBTRACT', top_, p.m('ADD', 0.042, p.m('MULTIPLY', far, 0.029)))
        u, v = p.ramp(p.m('SUBTRACT', z, w), -0.004, 0.004), p.ramp(p.m('SUBTRACT', z, top_), -0.004, 0.004); return p.mix(v, p.mix(u, c[0], b[0]), a[0]), p.lerp(v, p.lerp(u, c[1], b[1]), a[1]), 0.0, p.lerp(v, p.lerp(u, c[3], b[3]), a[3])
    mat = lambda c: (lambda p: p.worn(p.mix(p.m('MULTIPLY', p.ramp(p.noise(3, 8, 0.7), 0.45, 0.8), 0.35), c, tuple(k * 1.3 for k in c)), 0.85, p.m('MULTIPLY', p.noise(220, 2), 0.0012), (0.5, 0.5, 0.46), much=0.12)); lineof = lambda c: (lambda p: (p.mix(p.noise(30, 3), c, tuple(k * 0.6 for k in c)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    return m.done({'hull': body, 'cream': g((0.7, 0.69, 0.6), 0.35, 0.15, 0.03, (0.45, 0.42, 0.35), 0.25), 'band': g((0.022, 0.026, 0.06), 0.15, 0.2, 0.03, rough=0.22), 'grip': mat((0.3, 0.31, 0.32)), 'sole': mat((0.42, 0.4, 0.33)), 'step': mat((0.16, 0.19, 0.22)), 'black': flat((0.016, 0.017, 0.019), 0.5), 'dark': flat((0.025, 0.027, 0.03), 0.5), 'cave': flat((0.01, 0.01, 0.012), 0.9), 'navyin': L.cloth((0.02, 0.028, 0.07)), 'seam': flat((0.12, 0.12, 0.1), 0.6), 'frame': flat((0.6, 0.61, 0.6), 0.35, 0.3), 'trim': flat((0.74, 0.75, 0.74), 0.3), 'steel': L.steel,
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.014, 0.018, 0.022), (0.05, 0.06, 0.065)), 0.05, 0.0, 0.0), 'clear': flat((0.1, 0.12, 0.13), 0.08), 'smoke': flat((0.035, 0.04, 0.05), 0.15), 'tub': g((0.74, 0.75, 0.73), 0.25, 0.15, 0.03, rough=0.3), 'letter': flat((0.76, 0.79, 0.78), 0.35), 'ink': flat((0.04, 0.045, 0.24), 0.35), 'varnish': g((0.17, 0.05, 0.015), 0.3, 0.3, 0.12, (0.2, 0.12, 0.07), 0.25), 'red': flat((0.5, 0.012, 0.01), 0.3),
        'orange': g((0.55, 0.075, 0.04), 0.3, 0.5, 0.1, rough=0.55), 'tape': flat((0.55, 0.53, 0.5), 0.5), 'white': flat((0.5, 0.48, 0.42), 0.8), 'navy': g((0.012, 0.016, 0.05), 0.2, 0.3, 0.02, rough=0.35), 'line': lineof((0.45, 0.4, 0.3)), 'rope': lineof((0.3, 0.27, 0.2)), 'bag': L.cloth((0.12, 0.04, 0.03)), 'weather': lambda p: p.worn(p.mix(p.noise(9, 8, 0.7, (0.15, 1, 1)), (0.03, 0.022, 0.016), (0.13, 0.1, 0.07)), 0.85, p.m('MULTIPLY', p.noise(30, 6, 0.7, (0.1, 1, 1)), 0.003), (0.25, 0.23, 0.2), much=0.4),
        'tarp': lambda p: (lambda w: (p.mix(w, (0.012, 0.1, 0.42), (0.03, 0.2, 0.62)), 0.42, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(5, 6, 0.65), 0.02), p.m('MULTIPLY', p.noise(240, 2), 0.0005))))(p.ramp(p.noise(4, 7, 0.7), 0.3, 0.75))})

# where each photograph was taken from (eye, a point it looks at, log of the focal length, centre and tilt, in its own pixels), and the part of it drawn
SHOTS = (('A', (12.1394, -6.3763, 3.5745, 5.4704, 1.0043, 1.5445, 6.3082, 315.5242, 240.8932, 0.0239), (45, 60, 575, 410)), ('B', (-7.8422, -8.0432, 4.1677, 4.2115, 0.4962, 1.7561, 6.2214, 320.6901, 238.987, -0.0111), (175, 130, 460, 365)), ('C', (9.392, 28.6216, 1.4323, 4.5539, -0.003, 2.4576, 7.6885, 546.0837, 409.5745, 0.0157), (100, 190, 960, 620)), ('D', (14.5747, -2.334, 1.6198, 7.3779, 0.5421, 1.3682, 7.116, 546.1425, 409.387, 0.0454), (100, 60, 800, 740)))
if __name__ == '__main__':
    o = bluehunter(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, 'bluehunter')
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (5.7, -22, 3), (5.7, 0, 1.6), 50), ('port', (17, 10, 4.5), (6, 0, 1.6), 45), ('aft', (-7, 5, 4.5), (4, 0, 1.4), 42), ('nose', (15, -5, 3.8), (9, 0, 1.6), 45)):
            if n in sys.argv: picture(o, f'/tmp/s/bluehunter_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-5.05, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
