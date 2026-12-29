# Star of Life, the ambulance boat of the Isles of Scilly: an aluminium catamaran by Alnmaritec (ALN 043, new in 2003), 11.4 m long, which is the maker's figure and gives this its size.
# Six photographs were solved together for where each was taken from and where some seventy points of her are: her port quarter in July 2012 (Nicholas Kaye, flickr.com/photos/nickkaye/7902353062), four of May 2011
# (ukemergency.co.uk/?p=3227: stern from above, port bow, port quarter, starboard side) and her bows from the quay in April 2011 (geograph.org.uk 2373517). They agree to a pixel, about 2 cm.
# `old`: her first paint, a green hull, chequers and AMBULANCE along her side: the maker's photograph (nauticexpo.com, product 23862-95982), June 2006 on Town Beach (geograph 305054) and July 2008 (Ian Boyle, simplonpc.co.uk/Scilly2008.html).
# Judged: her propellers and rudders, her deck gear out of sight, and what is inside her. x runs from the stern to the bow, y to port. Heights here are the solver's; W, the water on her side, is taken off at the end.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
P, OLD = math.pi, 'old' in sys.argv; W = 0.11
line = lambda *p: Curve(*zip(*p))
at3 = lambda *p: (line(*((x, y) for x, y, z in p)), line(*((x, z) for x, y, z in p)))
DECK = line((-0.2, 0.86), (5, 0.86), (7, 0.92), (8.5, 0.97), (11.3, 0.98))
RUB, RUBZ = at3((0.3, 2.42, 0.83), (1.5, 2.45, 0.8), (4, 2.47, 0.8), (6.5, 2.49, 0.85), (8, 2.41, 0.92), (9.2, 2.15, 0.95), (10, 1.84, 0.94), (10.6, 1.5, 0.93), (11.0, 1.16, 0.93))
TOP, TOPZ = at3((0.75, 2.38, 0.77), (4, 2.42, 0.77), (6.5, 2.44, 0.82), (8, 2.36, 0.89), (9.2, 2.09, 0.92), (10, 1.76, 0.91), (10.6, 1.36, 0.9), (11.1, 0.89, 0.9))
LOW, LOWZ = at3((0.95, 2.3, 0.4), (4, 2.37, 0.4), (7, 2.38, 0.41), (8.3, 2.24, 0.42), (9.15, 1.98, 0.42), (10, 1.52, 0.4), (10.93, 0.89, 0.36))
CHI, CHIZ = at3((0.97, 2.2, -0.2), (5, 2.28, -0.23), (6.3, 2.26, -0.2), (7.3, 2.18, -0.07), (8.5, 1.95, 0.08), (9.6, 1.55, 0.14), (10.72, 0.89, 0.17))
KEEL = line((0.97, -0.44), (5, -0.46), (9, -0.42), (9.9, -0.4), (10.34, -0.35))
ROWS = ((0.97, 10.34, lambda x: 0.95, KEEL), (0.97, 10.72, CHI, CHIZ), (0.95, 10.93, LOW, LOWZ), (0.75, 11.1, TOP, TOPZ))
flip = lambda p, q: V((p[0], p[1] * q, p[2])); lerp = lambda a, b, t: a + (b - a) * t
def side(x, z, o=0.0):  # on her port side between the two fenders, or a little out from it
    t = (z - float(LOWZ(x))) / (float(TOPZ(x)) - float(LOWZ(x))); return V((x, lerp(float(LOW(x)), float(TOP(x)), t) + o, z))
def skin(m, rows, mat, out, **k):  # a sheet that faces the way it is told to
    rows = [[V(p) for p in r] for r in rows]; i, j = len(rows) // 2 - (len(rows) > 2) * 0, len(rows[0]) // 2; i, j = min(i, len(rows) - 2), min(j, len(rows[0]) - 2); a = (rows[i + 1][j] - rows[i][j]) + (rows[i + 1][j + 1] - rows[i][j + 1]); b = (rows[i][j + 1] - rows[i][j]) + (rows[i + 1][j + 1] - rows[i + 1][j]); m.sheet(rows, mat, flip=a.cross(b).dot(V(out)) < 0, **k)
def quad(m, a, b, c, d, mat, out, n=6, **k): a, b, c, d = map(V, (a, b, c, d)); skin(m, [[a.lerp(b, u).lerp(d.lerp(c, u), v) for v in np.linspace(0, 1, n)] for u in np.linspace(0, 1, n)], mat, out, smooth=False, **k)
def plate(m, pts, d, mat, round=0.004): m.slab([V(p) for p in pts], V(d), mat, round)

def hull(m):
    s = np.linspace(0, 1, 90) ** 0.8
    for q in (1, -1):
        f = lambda p: flip(p, q); lev = [[V((lerp(a, b, t), float(y(lerp(a, b, t))), float(z(lerp(a, b, t))))) for t in s] for a, b, y, z in ROWS]
        for lo, hi, n in ((0, 1, 6), (1, 2, 6), (2, 3, 6)): skin(m, [[f(a.lerp(b, k)) for k in np.linspace(0, 1, n)] for a, b in zip(lev[lo], lev[hi])], 'hull', (0, q, -1 if lo == 0 else 0))
        inner = lambda p: f((p.x, 0.89, p.z)); skin(m, [[inner(a[i]) for a in lev] for i in range(len(s))], 'hull', (0, -q, 0), smooth=False); skin(m, [[f(lev[0][i]), inner(lev[0][i])] for i in range(len(s))], 'hull', (0, 0, -1))
        # her stern below the deck, cut back at the corner
        quad(m, f((0.97, 0.89, -0.44)), f((0.97, 2.2, -0.2)), f((0.95, 2.3, 0.4)), f((0.95, 0.89, 0.4)), 'hull', (-1, 0, 0)); quad(m, f((0.95, 0.89, 0.4)), f((0.95, 2.3, 0.4)), f((0.75, 2.38, 0.77)), f((0.75, 0.89, 0.77)), 'hull', (-1, 0, 0)); m.turned([(0, 0.06), (0.05, 0.075), (0.055, 0.05), (0.02, 0.045)], f((0.88, 1.75, 0.56)), (-1, 0, 0.3), 'dark', 20)
        # fenders: the big one round her deck, a small one lower down, and slanting pieces between
        xs = np.concatenate([np.linspace(0.3, 9, 40), np.linspace(9.2, 11.0, 16)]); rub = [f((x, float(RUB(x)), float(RUBZ(x)))) for x in xs]; stern = [f(p) for p in ((-0.08, 0.86, 0.85), (-0.08, 1.4, 0.85), (-0.07, 1.8, 0.845), (-0.02, 2.05, 0.84), (0.08, 2.25, 0.835), (0.2, 2.37, 0.83))]; bow = [f((11.13, 0.94, 0.93))]
        m.tube(stern + rub + bow, 0.047, 'rubber', 12); low = [f((x, float(LOW(x)) + 0.012, float(LOWZ(x)))) for x in np.linspace(0.93, 9.15, 46)]; m.tube(low, 0.034, 'rubber', 10)
        for a, b in (((7.0, 0.42), (8.38, 0.86)), ((9.13, 0.42), (9.8, 0.88)), ((9.14, 0.42), (9.14, 0.9))): m.tube([f(side(lerp(a[0], b[0], t), lerp(a[1], b[1], t), 0.012)) for t in np.linspace(0, 1, 9)], 0.032, 'rubber', 10)
        # the guard over her screws: posts red below, a bar round them
        for y in (1.07, 1.96): m.tube([f((0.0, y, 0.82)), f((0.0, y, 0.16))], 0.032, 'pipe', 12); m.tube([f((0.0, y, 0.17)), f((0.0, y, -0.08))], 0.033, 'boot', 12); m.tube([f((0, y, 0.42)), f((0.97, y + (0.2 if y > 1.5 else -0.12), 0.4))], 0.027, 'pipe', 10); plate(m, [f((0.01, y - 0.07, 0.42)), f((0.01, y, 0.3)), f((0.01, y + 0.07, 0.42)), f((0.01, y, 0.54))], (0.012, 0, 0), 'pipe', 0.003)
        m.tube([f((0, 1.07, 0.42)), f((0, 1.96, 0.42))], 0.027, 'pipe', 10); m.tube([f((0.98, 1.5, 0.02)), f((0.42, 1.5, -0.08))], 0.03, 'steel', 12)
        for k in range(4): a = k * P / 2 + 0.4; u, w = V((0, math.cos(a), math.sin(a))), V((0.35, -math.sin(a), math.cos(a))).normalized(); c = V((0.45, 1.5 * q, -0.075)); plate(m, [c + u * 0.03 - w * 0.03, c + u * 0.17 - w * 0.09, c + u * 0.23 + w * 0.0, c + u * 0.17 + w * 0.08, c + u * 0.03 + w * 0.03], (0.01, 0, 0), 'bronze', 0.002)
        plate(m, [f((0.3, 1.49, 0.7)), f((0.3, 1.49, -0.32)), f((0.05, 1.49, -0.3)), f((0.1, 1.49, 0.3)), f((0.16, 1.49, 0.7))], (0, 0.03 * q, 0), 'boot', 0.006)
        # the shelf outside her bulwarks, from the hull to the fender
        skin(m, [[f((x, float(RUB(x)), float(RUBZ(x)) - 0.02)), f((min(x, 11.0), float(TOP(max(x, 0.75))), float(TOPZ(max(x, 0.75)))))] for x in np.linspace(0.3, 11.0, 50)], 'top', (0, 0, -1))
    m.tube([(11.08, 1.03, 0.93), (11.13, 0.94, 0.93), (11.18, 0.7, 0.93), (11.2, 0.3, 0.93), (11.2, 0, 0.93), (11.2, -0.3, 0.93), (11.18, -0.7, 0.93), (11.13, -0.94, 0.93), (11.08, -1.03, 0.93)], 0.047, 'rubber', 12)
    skin(m, [[(x, 0.89 * k, z) for k in np.linspace(-1, 1, 5)] for x, z in ((0.95, 0.6), (5, 0.6), (10.2, 0.62), (10.8, 0.72), (11.16, 0.9))], 'top', (0, 0, -1), smooth=False)
    # her deck of chequered plate
    half = lambda x: float(RUB(x)) if 0.3 <= x <= 11 else (float(np.interp(x, (-0.06, 0.0, 0.08, 0.2, 0.3), (1.75, 2.1, 2.24, 2.36, 2.42))) if x < 0.3 else float(np.interp(x, (11, 11.12, 11.18), (1.16, 0.9, 0.6))))
    for q in (1, -1): skin(m, [[(x, q * lerp(0.93, half(x), k), float(DECK(x)) + 0.0) for k in np.linspace(0, 1, 5)] for x in np.concatenate([(-0.06, 0.0, 0.08, 0.2, 0.3), np.linspace(0.5, 0.95, 4)])], 'deck', (0, 0, 1), thick=0.05)
    skin(m, [[(x, half(x) * k, float(DECK(x))) for k in np.linspace(-1, 1, 9)] for x in np.concatenate([np.linspace(0.95, 11, 60), (11.06, 11.12, 11.18)])], 'deck', (0, 0, 1), thick=0.05)
    # the step in her stern where a stretcher comes aboard
    skin(m, [[(x, y, 0.4) for y in (-0.88, 0.88)] for x in (0.0, 0.95)], 'deck', (0, 0, 1), smooth=False); m.box((-0.02, 0.0), (-0.9, 0.9), (0.33, 0.405), 'hull', 0.003); m.box((0.0, 0.95), (-0.9, 0.9), (0.33, 0.39), 'hull', 0.003); m.box((0.93, 0.955), (-0.89, 0.89), (0.38, 0.85), 'hull', 0.003)

BY = line((0.6, 2.24), (3, 2.21), (6, 2.2), (7.5, 2.16), (8.5, 2.07))
BOW = [V(p) for p in ((9.2, 1.97, 0), (9.63, 1.8, 0), (10.2, 1.48, 0), (10.55, 1.22, 0), (10.8, 0.96, 0), (10.96, 0.65, 0), (11.03, 0.32, 0), (11.03, 0, 0))]
def along(path, n):  # points spread evenly along a bent line, rounded a little
    d = [0]; [d.append(d[-1] + (b - a).length) for a, b in zip(path, path[1:])]; cx, cy = Curve(d, [p.x for p in path]), Curve(d, [p.y for p in path]); return [V((float(cx(t)), float(cy(t)), 0)) for t in np.linspace(0, d[-1], n)]
def oval(w, h, n=28): return [(math.copysign(abs(math.cos(t)) ** 0.55, math.cos(t)) * w / 2, math.copysign(abs(math.sin(t)) ** 0.75, math.sin(t)) * h / 2) for t in np.linspace(0, 2 * P, n, endpoint=False)]
def bulwarks(m):
    base = lambda x: float(DECK(x)) + 0.0
    def wall(q, a, b, z0, z1, mat='top', t=0.04):  # a boxed panel between two feet; its head leans in a little. a, b: (x, y) at the head
        a, b = V((*a, 0)), V((*b, 0)); n = V((b.y - a.y, a.x - b.x, 0)).normalized(); n = n if n.dot(V(((a.x + b.x) / 2 - 4.5, (a.y + b.y) / 2 * 3, 0))) > 0 else -n
        foot = lambda p, z: p + n * (0.07 * (1.5 - z) / 0.62) + V((0, 0, z)); f = lambda p: flip(p, q); plate(m, [f(foot(a, z0(a.x) if callable(z0) else z0)), f(foot(b, z0(b.x) if callable(z0) else z0)), f(foot(b, z1(b.x) if callable(z1) else z1)), f(foot(a, z1(a.x) if callable(z1) else z1))], f(-n * t), mat, 0.006)
        return lambda u, z, o=0.0: f(foot(a.lerp(b, u), z) + n * o), f(n)
    def hole(p, u, n, w, h, mat='dark'):  # an opening with a rim, seen as dark
        u, n = V(u).normalized(), V(n).normalized(); v = n.cross(u); ring = lambda g, o: [V(p) + u * x + v * y + n * o for x, y in oval(w + 2 * g, h + 2 * g)]; close = lambda r: r + r[:1]; m.slab(ring(0, 0.003), n * 0.003, mat, 0)
        skin(m, [close(ring(0.0, 0.004)), close(ring(0.006, 0.014)), close(ring(0.018, 0.014)), close(ring(0.024, 0.0))], 'pipe', n) if h > 0.1 else None
    tall = lambda x: 1.5 + 0.08 * max(0, (x - 5.6) / 2.9)
    for q in (1, -1):
        f = lambda p: flip(p, q); y = lambda x: float(BY(x)); X = lambda x: (x, y(x))
        xs = np.linspace(3.98, 8.5, 26); O = lambda x, z, o=0.0: f((x, y(x) + 0.07 * (1.5 - z) / 0.62 + o, z))  # the long low length of it
        for o, d in ((0, 1), (-0.04, -1)): skin(m, [[O(x, lerp(base(x), tall(x), k), o) for k in np.linspace(0, 1, 5)] for x in xs], 'top', (0, q * d, 0))
        skin(m, [[O(x, tall(x)), O(x, tall(x), -0.04)] for x in xs], 'top', (0, 0, 1)); m.tube([O(x, tall(x) - 0.01, -0.02) for x in xs], 0.021, 'top', 8)
        wall(q, X(3.98), X(3.3), base, 1.75); wall(q, X(3.3), X(2.94), base, 1.49); wall(q, X(1.82), X(1.57), base, 1.49); wall(q, X(1.57), X(1.25), base, 1.75); wall(q, X(1.25), X(0.6), base, 1.5)
        for a, b in ((2.93, 2.39), (2.37, 1.83)): wall(q, X(a), X(b), 0.98, 1.65)
        c, cn = wall(q, X(0.6), (0.14, 1.6), base, 1.505); t, tn = wall(q, (0.14, 1.6), (0.14, 0.9), base, 1.51)
        for p, e in ((X(0.6), (0, 1)), ((0.14, 1.6), (-0.6, 0.8)), ((0.14, 0.9), (-1, 0))): e = V((*e, 0)).normalized() * 0.07; m.tube([f(V((*p, 1.5)) - e * 0.17), f(V((*p, 0.87)) + e * 0.85)], 0.02, 'top', 10)
        plate(m, [f((0.08, 0.89, 0.86)), f((0.95, 0.89, 0.86)), f((0.95, 0.89, 1.5)), f((0.14, 0.89, 1.5))], (0, 0.035 * q, 0), 'top', 0.004); plate(m, [f((0.0, 0.89, 0.39)), f((0.95, 0.89, 0.39)), f((0.95, 0.89, 0.86)), f((0.08, 0.89, 0.86))], (0, 0.035 * q, 0), 'hull', 0.002)
        u = (c(1, 1) - c(0, 1)).normalized(); hole(c(0.5, 1.0), u, cn, 0.42, 0.17); hole(t(0.5, 0.97), (0, 1, 0), tn, 0.36, 0.15)
        S = lambda x, z, o=0.0: f((x, y(x) + 0.07 * (1.5 - z) / 0.62 + o, z)); hx = 6.25 if q > 0 else 5.3; hole(S(hx, 0.98), (1, 0, 0), (0, q, 0.1), 0.38, 0.17)
        for x in (0.78, 1.66, 3.11, 4.1, 4.98, 5.86, 6.78, 7.78): m.box((x - 0.045, x + 0.045), sorted((S(x, 0.9).y - 0.02 * q, S(x, 0.9).y + 0.003 * q)), (base(x) + 0.012, base(x) + 0.09), 'dark', 0.002)
        # lockers with slatted fronts inside the tall panels, and one in each corner of the stern
        for a, b in ((3.32, 3.96), (1.27, 1.55)):
            m.box((a, b), sorted((q * 1.9, q * (y(a) - 0.03))), (0.86, 1.73), 'top', 0.01); m.box((a + 0.05, b - 0.05), sorted((q * 1.89, q * 1.905)), (1.12, 1.62), 'dark', 0.002); [m.beam((a + 0.04, q * 1.888, z), (b - 0.04, q * 1.888, z), 0.03, 0.006, 'pipe', (0, 0.6, 0.8 * q)) for z in np.arange(1.15, 1.62, 0.052)]
        m.box((0.42, 0.9), sorted((q * 1.05, q * 1.75)), (0.86, 1.14), 'plate', 0.012); m.box((0.5, 0.75), sorted((q * 1.2, q * 1.45)), (1.141, 1.146), 'marks', 0.001)
        # the rail of thick pipe that runs from abreast of her door, round the quarter and into the stern step, on flat stays
        R = 0.04; path = [f((6.6, y(6.6) - 0.02, 1.83)), f((3, y(3) - 0.0, 1.86)), f((0.62, 2.21, 1.865)), f((0.29, 1.62, 1.88)), f((0.27, 0.92, 1.89)), f((0.96, 0.92, 1.87))]; m.rail(path, R, 0.05, 'pipe'); m.tube([f((6.62, y(6.6) - 0.02, 1.83)), f((7.88, y(7.88) + 0.09, 0.96))], 0.026, 'pipe', 10)
        for x, w in ((6.56, 0.06), (5.67, 0.06), (4.81, 0.06), (3.96, 0.06), (2.93, 0.07), (1.79, 0.07), (1.24, 0.05), (0.66, 0.07)): m.slab([f((x - w / 2, y(x) + 0.01, 1.46)), f((x + w / 2, y(x) + 0.01, 1.46)), f((x + w / 2, y(x) - 0.005, 1.86)), f((x - w / 2, y(x) - 0.005, 1.86))], (0, -0.014 * q, 0), 'pipe', 0.002)
        for a, b in (((0.6, 2.2, 1.5), (0.6, 2.18, 1.86)), ((0.14, 1.58, 1.5), (0.27, 1.61, 1.87)), ((0.14, 0.94, 1.5), (0.27, 0.94, 1.88)), ((0.93, 0.93, 0.86), (0.93, 0.93, 1.88))): m.beam(f(a), f(b), 0.075, 0.02, 'pipe', (0, 1, 0) if b[0] < 0.5 else (1, 0, 0))
        for x in (2.41, 2.35): m.tube([S(x, 0.96, 0.012), S(x, 1.84, 0.012)], 0.014, 'pipe', 8)
        # a light rail forward of that
        m.rail([f((6.56, y(6.5) - 0.02, 1.84)), f((8.2, y(8.2) - 0.02, 1.92)), f((8.42, y(8.42) - 0.02, 1.88)), f((8.44, y(8.44) - 0.02, 1.56))], 0.018, 0.09, 'pipe'); m.tube([f((7.6, y(7.6) - 0.02, 1.88)), f((7.6, y(7.6) - 0.02, 1.53))], 0.014, 'pipe', 8)
        # her stern gates, folded to
        for a, b in ((0.03, 0.45), (0.46, 0.88)): plate(m, [f((0.95, a, 0.99)), f((0.95, b, 0.99)), f((0.95, b, 1.5)), f((0.95, a, 1.5))], (0.03, 0, 0), 'top', 0.004)
        m.rail([f((0.965, 0.03, 0.97)), f((0.965, 0.03, 1.83)), f((0.965, 0.89, 1.83))], 0.02, 0.03, 'pipe'); m.tube([f((0.965, 0.46, 1.5)), f((0.965, 0.46, 1.83))], 0.018, 'pipe', 8); m.tube([f((0.94, 0.03, 0.98)), f((0.94, 0.89, 0.98))], 0.012, 'pipe', 8)
        # round the bow: a single curved plate, boxed at its after end
        n = 34; pts = along(BOW, n); nor = [((pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).cross(V((0, 0, -1)))).normalized() for i in range(n)]; nor = [k if k.x > 0 or k.y > 0 else -k for k in nor]; B = lambda i, z, o=0.0: f(pts[i] + nor[i] * (0.06 * (1.63 - z) / 0.65 + o) + V((0, 0, z)))
        last = n - 1 - 6; zs = np.linspace(0.97, 1.63, 6)
        skin(m, [[B(i, z) for z in zs] for i in range(n)], 'top', (0.6, q, 0)); skin(m, [[B(i, z, -0.05) for z in zs] for i in range(n)], 'top', (-0.6, -q, 0)); skin(m, [[B(i, 1.63), B(i, 1.63, -0.05)] for i in range(n)], 'top', (0, 0, 1)); m.box((9.17, 9.26), sorted((q * 1.8, q * 1.99)), (0.97, 1.635), 'top', 0.008); m.box((8.44, 8.52), sorted((q * 1.95, q * 2.13)), (0.96, 1.58), 'top', 0.008)
        for k in range(5): i = 3 + k * 6; m.slab([B(i, 0.97, -0.05), B(i, 0.97, -0.2), B(i, 1.55, -0.07), B(i, 1.55, -0.05)], (0.012, 0, 0), 'top', 0)
        # its rail, low and falling to the plate (she was new with a higher one right round, and a metal gate to her side deck; both had gone by 2006 and are not drawn)
        m.rail([B(1, 1.62, -0.03), B(1, 1.97, -0.03), B(4, 2.0, -0.03), B(9, 2.02, -0.03), B(14, 1.96, -0.03), B(22, 1.62, -0.03)], 0.018, 0.1, 'pipe'); [m.tube([B(i, 1.6, -0.03), B(i, z, -0.03)], 0.014, 'pipe', 8) for i, z in ((5, 2.0), (10, 2.0))]; m.rail([B(3, 1.62, -0.05), B(3, 1.88, -0.05), B(7, 1.94, -0.05)], 0.014, 0.06, 'pipe')
        # the hole her mooring line goes through, between two horns of bent pipe
        i = min(range(n), key=lambda i: abs(pts[i].x - 10.58)); d = (B(i + 1, 1.2) - B(i - 1, 1.2)).normalized(); o = f(nor[i]); hole(B(i, 1.2), d, o, 0.24, 0.17); [m.rail([B(i, 1.36) + d * s, B(i, 1.36, 0.06) + d * s, B(i, 1.18, 0.09) + d * s * 1.05, B(i, 1.08, 0.07) + d * s * 0.6, B(i, 1.07, 0.06)], 0.016, 0.05, 'pipe') for s in (-0.2, 0.2)]
        k = (B(9, 1.45) - B(8, 1.45)); mid = B(9 if q > 0 else 9, 1.46); wall3 = d * q * 1; aft = (B(14, 1.46) - B(4, 1.46)).normalized() * -q; m.title([('STAR OF LIFE', 0, 1)], B(10, 1.45), aft, (0, 0, 1), 0.15 if not OLD else 0.11, 'ink', None, 1.18 if not OLD else 0.92, lay=(0.5, q, 0))
    # the little gate in her bow, with the roller for her anchor before it
    m.box((11.03, 11.075), (-0.33, 0.24), (1.18, 1.655), 'top', 0.006); m.tube([(11.07, -0.35, 1.645), (11.07, 0.26, 1.645)], 0.016, 'top', 8); [m.box((11.07, 11.1), (y - 0.035, y + 0.035), (1.2, 1.38), 'top', 0.005) for y in (-0.22, 0.12)]; [m.box((11.05, 11.1), (y - 0.03, y + 0.03), (1.48, 1.54), 'top', 0.005) for y in (-0.34, 0.25)]
    for y in (-0.22, -0.07): plate(m, [(10.95, y, 0.98), (11.1, y, 1.1), (11.34, y, 1.06), (11.42, y, 0.86), (11.36, y, 0.7), (11.27, y, 0.72), (11.25, y, 0.93), (10.95, y, 0.96)], (0, 0.012, 0), 'pipe', 0.002)
    m.turned([(0, 0.055), (0.06, 0.035), (0.135, 0.055)], (11.32, -0.21, 0.93), (0, 1, 0), 'dark', 18); m.box((10.25, 10.75), (-0.62, -0.12), (0.97, 1.3), 'plate', 0.015)

SY = lambda z: 1.25 - 0.11 * (z - 2.0)
WALL = lambda x, z, o=0.0: V((x, SY(z) + o, z))
O_, I_, OF, IF = V((9.0, 1.16, 2.72)), V((9.56, 0.63, 2.83)), V((8.2, 1.365, 0.86)), V((8.7, 0.61, 0.86))
def cabin(m):
    edge = lambda x: float(np.interp(x, (3.9, 6, 8.72, 9.0), (2.97, 2.96, 2.9, 2.72)))
    def patch(q, pts, mat, o=0.003): p = [flip(WALL(x, z, o), q) for x, z in pts]; m.slab(p, (0, 0.0012 * q, 0), mat, 0)
    for q in (1, -1):
        f = lambda p: flip(p, q)
        front = lambda z: 8.2 + 0.8 * (z - 0.86) / 1.86
        skin(m, [[f(WALL(lerp(3.93, front(z), u) if z <= 2.72 else lerp(3.93, float(np.interp(z, (2.72, 2.9, 2.97), (9.0, 8.72, 6.0))), u), min(z, 3))) for z in (0.8, 1.2, 1.7, 2.2, 2.72, 2.9)] for u in np.linspace(0, 1, 24)], 'top', (0, q, 0), smooth=False)
        skin(m, [[f(WALL(x, min(2.9, edge(x)))), f(WALL(x, edge(x)))] for x in np.linspace(3.93, 8.72, 20)], 'top', (0, q, 0), smooth=False)
        quad(m, f(OF), f(IF), f(I_), f(O_), 'top', (1, q, -0.3)); m.tube([f((8.2 - 0.03, 1.365, 0.8)), f(O_ + V((-0.015, -0.005, -0.005)))], 0.02, 'top', 8); m.tube([f(WALL(3.94, 0.86, -0.01)), f(WALL(3.94, 2.96, -0.01))], 0.02, 'pipe', 10)
        # windows in her side, her sliding door with its own, and the slanted ones by the wheel
        turn = lambda c: c if q < 0 else [c[1], c[0], c[3], c[2]]; win = lambda x0, x1, z0, z1, o=0.0, bar=None: frame(m, turn([f(WALL(x, z, 0.004 + o)) for x, z in ((x0, z0), (x1, z0), (x1, z1), (x0, z1))]), 0.075, None, 'white')
        for a, b in ((5.24, 5.79), (6.31, 6.86)) if q > 0 else ((4.03, 4.42), (6.76, 7.14)): win(a, b, 2.04, 2.62); m.beam(f(WALL(a, 2.33, 0.016)), f(WALL(b, 2.33, 0.016)), 0.022, 0.012, 'white', (0, 0, 1))
        plate(m, [f(WALL(x, z, 0.075)) for x, z in ((7.2, 1.0), (8.06, 1.0), (8.06, 2.86), (7.2, 2.8))], (0, -0.07 * q, 0), 'top', 0.01); win(7.44, 7.9, 2.24, 2.62, 0.075); m.beam(f(WALL(7.1, 0.99, 0.05)), f(WALL(8.15, 0.99, 0.05)), 0.03, 0.05, 'pipe'); m.beam(f(WALL(6.9, 2.86, 0.02)), f(WALL(8.1, 2.9, 0.02)), 0.04, 0.035, 'top')
        for z in (1.15, 2.7): m.tube([f(WALL(8.09, z - 0.06, 0.07)), f(WALL(8.09, z + 0.06, 0.07))], 0.016, 'pipe', 8)
        m.rail([f(WALL(7.3, 1.75, 0.08)), f(WALL(7.3, 1.75, 0.11)), f(WALL(7.3, 1.93, 0.11)), f(WALL(7.3, 1.93, 0.08))], 0.01, 0.02, 'pipe')
        frame(m, turn([f(WALL(x, z, 0.004)) for x, z in ((8.21, 2.05), (8.47, 2.04), (8.75, 2.61), (8.22, 2.61))]), 0.08, None, 'white')
        F = lambda u, z, o=0.012: (lambda t: OF.lerp(O_, t).lerp(IF.lerp(I_, t), u))((z - 0.86) / 1.86) + V((1, 0.7, -0.45)).normalized() * o
        c = [f(F(u, z)) for u, z in ((0.14, 2.03), (0.86, 1.95), (0.86, 2.63), (0.1, 2.58))]; frame(m, c if q < 0 else [c[1], c[0], c[3], c[2]], 0.07, None, 'white')
        # the roof: a slope over the brow, then nearly flat, with a peak that narrows out over the after doors
        RO, RI, T = V((8.72, 1.143, 2.9)), V((9.33, 0.63, 3.04)), V((3.43, 0.65, 3.06)); quad(m, f(O_), f(I_), f(RI), f(RO), 'top', (1, q, 1))
        crown = lambda x, k: (lambda w, e: f((x, w * k, e + (3.075 - e) * (1 - k ** 4))))(SY(edge(x)), edge(x)); skin(m, [[crown(x, k) for k in np.linspace(0, 1, 9)] for x in np.linspace(3.93, 8.72, 14)], 'top', (0, 0, 1)); skin(m, [[crown(8.72, k), f((lerp(8.72, 9.33, min(1, (1 - k) / 0.45)), min(0.63, k * 1.143) if k < 0.55 else lerp(0.63, 1.143, (k - 0.55) / 0.45), 3.04 if k < 0.55 else lerp(3.04, 2.9, (k - 0.55) / 0.45)))] for k in np.linspace(0, 1, 21)], 'top', (0, 0, 1), smooth=False)
        skin(m, [[crown(3.93, k), f((3.43 if k < 0.57 else lerp(3.43, 3.93, (k - 0.57) / 0.43), k * 1.143, 3.06 if k < 0.57 else lerp(3.06, 2.97, (k - 0.57) / 0.43)))] for k in np.linspace(0, 1, 15)], 'top', (0, 0, 1), smooth=False)
        skin(m, [[f((3.96, k * 1.143, 2.91)), f((3.43 if k < 0.57 else lerp(3.43, 3.93, (k - 0.57) / 0.43), k * 1.143, 3.045 if k < 0.57 else lerp(3.045, 2.955, (k - 0.57) / 0.43)))] for k in np.linspace(0, 1, 15)], 'top', (-0.4, 0, -1), smooth=False)
        m.tube([f(T + V((0, 0, -0.007))), f((3.42, 0, 3.053))], 0.012, 'top', 8); m.tube([f(T + V((0, 0, -0.007))), f((3.93, 1.143, 2.963))], 0.012, 'top', 8)
        quad(m, f((3.95, 0, 0.8)), f((3.95, SY(0.8), 0.8)), f((3.95, SY(2.96), 2.96)), f((3.95, 0, 2.96)), 'top', (-1, 0, 0))
        # grab rails over the brow and along her side
        b, d = f(O_.lerp(I_, 0.12)), f(O_.lerp(I_, 0.9)); up = V((0.02, 0, 0.03)); m.rail([b, b + up * 1.6 + V((0.03, 0, 0.02)), d + up * 1.6 + V((0.03, 0, 0.02)), d], 0.011, 0.04, 'pipe'); g = [f(WALL(x, z, o)) for x, z, o in ((7.05 if q > 0 else 6.7, 1.83, 0.0), (7.05 if q > 0 else 6.7, 1.83, 0.06), (3.97, 1.86, 0.06), (3.97, 1.86, 0.0))]; m.rail(g, 0.012, 0.04, 'pipe'); m.tube([f(WALL(6.66, 1.7, 0.05)), f(WALL(4.6, 1.71, 0.05))], 0.012, 'pipe', 8)
        for x in (4.7, 5.6, 6.5): m.tube([f(WALL(x, 1.71, 0)), f(WALL(x, 1.71, 0.05))], 0.01, 'pipe', 6)
        # what is painted on: green blocks, or the first chequers; the star of life; whose she is
        if OLD:
            for r, (z, h) in enumerate(((2.79, 0.14), (2.65, 0.14))): [patch(q, [(a, z + d0), (a + 0.148, z + d0), (a + 0.148, z + h + d0), (a, z + h + d0)], 'green') for k in range(33) for a in (4.0 + 0.148 * k,) for d0 in (0.012 - 0.04 * max(0, (a - 6) / 2.7),) if (k + r) % 2 == 0 and a < 8.55 + 0.15 * r and not (r == 1 and 7.0 < a < 8.1) and not (a > 6.95 and a < 8.0 and r == 0)]
            for r, z in enumerate((1.4, 1.64)): [patch(q, [(a, z), (a + 0.26, z), (a + 0.26, z + 0.23), (a, z + 0.23)], 'green') for k in range(12) for a in (4.02 + 0.26 * k,) if (k + r) % 2 == 0]
        else:
            for p in (((8.34, 2.62), (8.9, 2.61), (8.95, 2.735), (8.71, 2.885), (8.34, 2.89)), ((6.86, 2.82), (7.6, 2.82), (7.6, 2.92), (6.86, 2.935)), ((6.86, 2.66), (7.18, 2.66), (7.18, 2.821), (6.86, 2.821)), ((5.38, 2.66), (6.13, 2.66), (6.13, 2.945), (5.38, 2.95)), ((3.97, 2.66), (4.64, 2.66), (4.64, 2.95), (3.97, 2.955))): patch(q, p, 'green')
        s, r = (4.77, 0.22) if OLD else (6.06 if q > 0 else 6.04, 0.16); star(m, f(WALL(s if q > 0 or not OLD else 5.6, 2.31, 0.004)), (-q, 0, 0), r)
        if not OLD:
            a, z = (V((-q, 0, 0)), (0, -0.11 * q, 1)); c = lambda x, zz: f(WALL(x, zz, 0.003)); x0 = 4.7 if q > 0 else 4.84; m.words('South Western', c(x0 + 0.17 * q, 2.36), a, z, 0.07, 'ink', wide=0.92); plate(m, [c(x0 - 0.12 * q, 2.35), c(x0 - 0.33 * q, 2.35), c(x0 - 0.33 * q, 2.44), c(x0 - 0.12 * q, 2.44)], (0, 0.002 * q, 0), 'nhs', 0); m.words('NHS', c(x0 - 0.225 * q, 2.365) + V((0, 0.003 * q, 0)), a, (0, 0, 1), 0.06, 'white', FONT.replace('Bold', 'BoldItalic'), 1.0); m.words('Ambulance Service', c(x0 + 0.03 * q, 2.25), a, z, 0.07, 'ink', wide=0.92); m.words('NHS Trust', c(x0 - 0.2 * q, 2.18), a, (0, 0, 1), 0.03, 'ink', wide=0.95)
    quad(m, V((IF.x, -IF.y, IF.z)), IF, I_, V((I_.x, -I_.y, I_.z)), 'top', (1, 0, -0.4)); quad(m, V((I_.x, -I_.y, I_.z)), I_, V((9.33, 0.63, 3.04)), V((9.33, -0.63, 3.04)), 'top', (1, 0, 1)); skin(m, [[(x, y, 0.82) for y in (-1.3, 1.3)] for x in (4, 8.4)], 'top', (0, 0, -1))
    G = lambda y, z, o=0.006: V((8.7 + 0.86 * (z - 0.86) / 1.97, y, z)) + V((1, 0, -0.436)).normalized() * o; frame(m, [G(-0.47, 1.98), G(0.47, 1.98), G(0.53, 2.73), G(-0.53, 2.73)], 0.09, None, 'white'); b = G(-0.05, 2.76, 0.03); m.tube([b, G(-0.33, 2.3, 0.03)], 0.007, 'dark', 6); m.tube([G(-0.42, 2.12, 0.022), G(-0.2, 2.5, 0.022)], 0.008, 'dark', 6)
    # the ring on her front, on its bar, with a lamp and a lifting winch before it
    lifebuoy(m, G(0, 1.45, 0.1), 0.25, (1, 0, -0.436)); m.beam(G(-0.43, 1.42, 0.05), G(0.43, 1.42, 0.05), 0.1, 0.02, 'pipe', (1, 0, 0)); m.box((8.86, 9.02), (-0.09, 0.09), (0.97, 1.28), 'pipe', 0.01); m.turned([(-0.16, 0.05), (-0.15, 0.11), (-0.1, 0.11), (-0.09, 0.06), (0.09, 0.06), (0.1, 0.11), (0.15, 0.11), (0.16, 0.05)], (9.17, -0.02, 1.2), (0, 1, 0), 'steel', 24); m.box((9.05, 9.3), (-0.1, 0.06), (0.97, 1.14), 'pipe', 0.02)
    m.tube([G(0.53, 1.0, 0.03), G(0.53, 1.62, 0.03)], 0.012, 'dark', 8); m.box((9.03, 9.1), (0.49, 0.57), (1.6, 1.72), 'dark', 0.01); m.turned([(0, 0.035), (0.09, 0.035), (0.1, 0.02)], (9.1, 0.53, 1.71), (0, 0, 1), 'orange', 16)
    # her after doors, in pale frames over a grey sill
    x = 3.945; m.box((x - 0.03, x), (-0.98, 0.33), (0.86, 1.15), 'plate', 0.004); [m.beam(a, b, 0.05, 0.05, 'door', (1, 0, 0)) for a, b in (((x - 0.02, -0.99, 1.12), (x - 0.02, -0.99, 2.93)), ((x - 0.02, 0.34, 1.12), (x - 0.02, 0.34, 2.93)), ((x - 0.02, -1.0, 2.92), (x - 0.02, 0.36, 2.92)), ((x - 0.02, -1.0, 1.14), (x - 0.02, 0.36, 1.14)))]
    for a, b in ((0.31, -0.42), (-0.43, -0.96)):
        w = abs(a - b); m.pane([(x - 0.03, a, 1.17), (x - 0.03, b, 1.17), (x - 0.03, b, 2.89), (x - 0.03, a, 2.89)], (0.09 / w, 1 - 0.09 / w, 0.45, 0.94), 0.03, 'door', 0.004, 'glass', 'black'); y0, y1 = sorted((a, b)); m.box((x - 0.036, x - 0.029), (y0 + 0.09, y1 - 0.09), (1.27, 1.83), 'door', 0.003)
    m.rail([(x - 0.03, -0.38, 1.85), (x - 0.08, -0.38, 1.85), (x - 0.08, -0.38, 2.1), (x - 0.03, -0.38, 2.1)], 0.01, 0.02, 'pipe'); frame(m, [(x - 0.004, 0.91, 2.09), (x - 0.004, 0.51, 2.09), (x - 0.004, 0.51, 2.58), (x - 0.004, 0.89, 2.58)], 0.08, None, 'white')
    lifebuoy(m, (x - 0.09, 0.8, 1.65), 0.5, (-1, 0, 0)); m.tube([(x - 0.07 - 0.002 * k, 0.72 + (0.27 - 0.004 * k) * math.cos(t), 1.32 + (0.36 - 0.004 * k) * math.sin(t)) for k in range(6) for t in np.linspace(0, 2 * P, 28, endpoint=False)], 0.013, 'orange', 6); m.box((x - 0.08, x), (0.38, 0.45), (2.27, 2.36), 'dark', 0.01); m.turned([(0, 0.035), (0.08, 0.035), (0.095, 0.02)], (x - 0.05, 0.415, 2.36), (0, 0, 1), 'orange', 16); m.tube([(x - 0.03, -1.12, 0.9), (x - 0.03, -1.08, 2.75)], 0.012, 'pipe', 8)
    plate(m, [(x - 0.004, -1.07 + 0.08 * a, 2.3 + 0.08 * b) for a, b in ((1, 0), (0, 1), (-0.6, 0.1), (0, -1))], (-0.002, 0, 0), 'green', 0)
    # the ladder up to her roof, port side, and a blue rescue board stood by the rail
    for x0, x1 in ((4.28, 4.22), (3.98, 3.92)): m.rail([WALL(x0, 2.08, 0.0), WALL(x0, 2.08, 0.09), WALL(x1, 2.98, 0.09), V((x1, 1.1, 3.14)), V((x1 + 0.02, 0.85, 3.16)), V((x1 + 0.02, 0.8, 3.05))], 0.014, 0.08, 'pipe')
    for k in (0.2, 0.52, 0.84): m.tube([WALL(4.28 - 0.06 * k, 2.08 + 0.9 * k, 0.09), WALL(3.98 - 0.06 * k, 2.08 + 0.9 * k, 0.09)], 0.012, 'pipe', 8)
    if not OLD:
        B = lambda u, v, o: V((5.95 + u, 1.52 + 0.1 * v + o, 1.33 + v)); o = rounded(1.9, 0.44, 0.14); m.slab([B(a, b, 0) for a, b in o], (0, 0.05, 0), 'board', 0.012); [m.tube([B(-0.85, v, 0.055), B(0.85, v, 0.055)], 0.016, 'board', 8) for v in (-0.15, -0.05, 0.05, 0.15)]; [m.sheet([[B(a + d, b, h) for a, b, h in ((0, 0.23, -0.004), (0, 0.23, 0.075), (0, -0.23, 0.075), (0, -0.23, -0.004))] for d in (-0.02, 0.02)], 'dark', smooth=False, flip=e) for a in (0,) for e in (True, False)]

def star(m, at, across, r):  # the star of life: six arms, white-edged blue, and the rod of Asclepius
    f = m.on(at, across, (0, 0.11 * V(across).x, 1)); w = r * 0.31
    for k, (g, z, mat) in enumerate(((0.012, 0.0, 'white'), (0, 0.0016, 'blue'))):
        for j in range(3): c, s = math.cos(j * P / 3 + P / 2), math.sin(j * P / 3 + P / 2); m.slab([f(c * a - s * b, s * a + c * b, z + 0.0003 * j) for a, b in ((-r - g, -w - g), (r + g, -w - g), (r + g, w + g), (-r - g, w + g))], f(0, 0, 0.0008) - f(0, 0, 0), mat, 0)
    def ribbon(pts, h): [m.slab([f(a - h, b, 0.003), f(a + h, b, 0.003), f(c + h, d, 0.003), f(c - h, d, 0.003)], f(0, 0, 0.0012) - f(0, 0, 0), 'white', 0) for (a, b), (c, d) in zip(pts, pts[1:])]
    ribbon([(0, -r * 0.85), (0, r * 0.85)], r * 0.035); ribbon([(r * 0.17 * math.sin(t * 11) * (1.1 - 0.5 * t), r * (0.62 - 1.2 * t)) for t in np.linspace(0, 1, 30)], r * 0.05)
def crest(m, at, across, r, up=(0, 0, 1)):  # the ambulance service's badge, no larger than it can be read: a ringed wheel under a crown
    f = m.on(at, across, up); disc = lambda a, b, z, mat: m.slab([f(a * math.cos(t), a * math.sin(t), z) for t in np.linspace(0, 2 * P, 36, endpoint=False)], f(0, 0, 0.0008) - f(0, 0, 0), mat, 0)
    for a, z, mat in ((1.0, 0.0, 'ink'), (0.95, 0.001, 'white'), (0.68, 0.002, 'green'), (0.6, 0.003, 'gold'), (0.36, 0.004, 'white')): disc(a * r, 0, z, mat)
    for k in range(6): a = k * P / 3; c, s = math.cos(a), math.sin(a); m.slab([f(r * (c * x - s * y), r * (s * x + c * y), 0.005) for x, y in ((0, -0.05), (0.62, -0.05), (0.62, 0.05), (0, 0.05))], f(0, 0, 0.0006) - f(0, 0, 0), 'ink', 0)
    m.slab([f(r * x, r * y, 0.002) for x, y in ((-0.35, 1.02), (0.35, 1.02), (0.48, 1.4), (0.2, 1.28), (0, 1.52), (-0.2, 1.28), (-0.48, 1.4))], f(0, 0, 0.0008) - f(0, 0, 0), 'gold', 0)

def aloft(m):
    H = 3.2
    for q in (1, -1):
        f = lambda p: flip(p, q); m.rail([f((8.45, 0.59, 3.05)), f((8.3, 0.59, 3.17)), f((4.25, 0.59, 3.23)), f((3.98, 0.59, 3.08))], 0.02, 0.1, 'pipe'); [m.tube([f((x, 0.59, 3.05)), f((x, 0.59, 3.21))], 0.014, 'pipe', 8) for x in (7.2, 6.1, 5.1)]
        # the lattice mast: two legs aft, two struts forward, a plate between them each side with the crest
        a, b, c, d = V((4.1, 0.58, 3.23)), V((3.83, 0.1, 4.26)), V((5.3, 0.58, 3.22)), V((4.25, 0.08, 4.26)); m.tube([f(a), f(b)], 0.022, 'pipe', 10); m.tube([f(c), f(d)], 0.018, 'pipe', 10)
        on = lambda u, h: (lambda t: a.lerp(b, t).lerp(c.lerp(d, t), u))((h - 3.22) / 1.04); p = [on(0.02, 3.53), on(0.98, 3.53), on(0.98, 3.92), on(0.02, 3.92)]; n = (p[1] - p[0]).cross(p[3] - p[0]).normalized(); n = n if n.y > 0 else -n; m.slab([f(v + n * 0.012) for v in p], f(n * 0.004), 'wing', 0.001); m.slab([f(v + n * 0.008) for v in p], f(n * 0.003), 'top', 0); e = (p[0] - p[1]).normalized(); up = (p[3] - p[0]).normalized(); crest(m, f(on(0.5, 3.71) + n * 0.017), f(e) if q > 0 else f(-e), 0.085, f(up - e * up.dot(e)))
        # the hoop that carries the lower radar
        m.rail([f((6.12, 0.47, 3.05)), f((6.02, 0.46, 3.52)), f((5.05, 0.44, 3.52))], 0.018, 0.12, 'pipe')
        # lights: red to port, green to starboard, on short arms; white lamps at the roof's edge; floods over the after doors
        m.beam(f((6.95, 0.6, 3.2)), f((6.95, 0.9, 3.21)), 0.03, 0.02, 'pipe'); m.box((6.89, 7.01), sorted((q * 0.86, q * 0.95)), (3.21, 3.38), 'dark', 0.01); m.box((6.93, 7.02), sorted((q * 0.93, q * 0.962)), (3.25, 3.35), 'red' if q > 0 else 'green', 0.008)
        m.turned([(-0.05, 0.02), (-0.03, 0.05), (0.03, 0.055), (0.05, 0.045), (0.055, 0.02)], f((7.36, 1.12, 3.04)), (0.2, q, 0.1), 'white', 18); m.tube([f((7.36, 1.08, 2.98)), f((7.55, 1.02, 3.03))], 0.012, 'dark', 6)
        c = f((3.42, 0.59, 3.25)); g = V((-1, 0, -0.35)).normalized(); m.turned([(-0.1, 0.02), (-0.08, 0.05), (0.0, 0.095), (0.03, 0.1)], c, g, 'white', 20, (1, 1.25)); m.turned([(0.028, 0.1), (0.034, 0.1), (0.036, 0.085), (0.026, 0.08)], c, g, 'dark', 20, (1, 1.25)); m.turned([(0.022, 0.085), (0.027, 0.085)], c, g, 'lens', 20, (1, 1.25)); m.tube([c + V((0.03, 0, -0.06)), f((3.5, 0.59, 3.05))], 0.014, 'dark', 8)
    for x in (8.05, 5.3, 6.6): m.tube([(x, -0.59, 3.2), (x, 0.59, 3.2)], 0.014, 'pipe', 8)
    m.tube([(5.3, -0.56, 3.24), (5.3, 0.56, 3.24)], 0.014, 'pipe', 8); m.tube([(6.02, -0.46, 3.52), (6.02, 0.46, 3.52)], 0.018, 'pipe', 8); m.box((5.36, 5.9), (-0.44, 0.44), (3.515, 3.53), 'top', 0.003); m.box((4.6, 5.16), (-0.3, 0.3), (3.855, 3.87), 'pipe', 0.003)
    dome = lambda x, z: (m.turned([(0, 0.2), (0.02, 0.235), (0.05, 0.245)], (x, 0.02, z), (0, 0, 1), 'dark', 36), m.turned([(0.05, 0.247), (0.18, 0.245), (0.215, 0.225), (0.235, 0.17), (0.24, 0)], (x, 0.02, z), (0, 0, 1), 'white', 36)); dome(4.87, 3.87); dome(5.61, 3.53); [m.words('GARMIN', (x + 0.247, 0.02, z + 0.09), (0, 1, 0), (0, 0, 1), 0.035, 'ink', wide=1.1) for x, z in ((4.87, 3.87), (5.61, 3.53))]
    # the bar across the top: an orange float in its hoop, whips, lamps, the blue light
    m.tube([(3.84, -0.64, 4.25), (3.84, 0.66, 4.25)], 0.022, 'pipe', 10); m.tube([(4.27, -0.2, 4.26), (4.27, 0.2, 4.26)], 0.018, 'pipe', 8); m.box((3.82, 4.4), (-0.09, 0.09), (4.26, 4.275), 'pipe', 0.003); [m.tube([(3.84, y, 4.25), (3.95, y * 0.42, 3.9)], 0.011, 'pipe', 8) for y in (-0.6, 0.6)]
    m.rail([(3.86, -0.6, 4.25), (3.86, -0.6, 4.96), (3.86, -0.14, 4.96), (3.86, -0.14, 4.25)], 0.013, 0.12, 'pipe'); m.turned([(0, 0.02), (0.005, 0.09), (0.03, 0.105), (0.2, 0.105), (0.205, 0.108), (0.21, 0.105), (0.4, 0.105), (0.405, 0.108), (0.41, 0.105), (0.58, 0.105), (0.61, 0.09), (0.615, 0.02)], (3.86, -0.37, 4.29), (0, 0, 1), 'orange', 28)
    lamp = lambda x, y, z, mat, r=0.045, h=0.1: m.turned([(0, r), (0.02, r * 1.05), (0.025, r * 0.8), (h, r * 0.8), (h + 0.01, r), (h + 0.03, r * 0.8), (h + 0.035, 0.005)], (x, y, z), (0, 0, 1), mat, 16)
    lamp(4.06, 0.0, 4.27, 'blue', 0.055, 0.09); lamp(4.33, 0.0, 4.44, 'dark'); m.tube([(4.33, 0, 4.27), (4.33, 0, 4.45)], 0.012, 'pipe', 6); lamp(4.43, -0.02, 4.29, 'dark'); lamp(3.49, -0.3, 3.07, 'amber', 0.045, 0.09)
    m.tube([(3.84, 0.36, 4.25), (3.84, 0.36, 4.5)], 0.016, 'white', 8); m.tube([(3.84, 0.36, 4.48), (3.83, 0.37, 6.5)], [0.011, 0.004], 'white', 6); m.tube([(3.84, 0.6, 4.25), (3.84, 0.6, 4.55)], 0.013, 'white', 8)
    # her liferaft in its white case, a hatch, the searchlight and horn over the brow
    s = V((8.27, -0.01, 3.32)); cr = lambda v, k: math.copysign(abs(v) ** k, v); ends = [(-0.44, 0), (-0.44, 0.7), (-0.42, 0.93), (-0.36, 1), (0.36, 1), (0.42, 0.93), (0.44, 0.7), (0.44, 0)]; skin(m, [[s + V((0.24 * k * cr(math.cos(t), 0.35), u, 0.19 * k * cr(math.sin(t), 0.35))) for t in np.linspace(0, 2 * P, 41)] for u, k in ends], 'white', (0, 0, -1) if False else (1, 0, 0)) if False else m.box((8.03, 8.51), (-0.43, 0.41), (3.13, 3.32), 'white', 0.05, steps=4); m.box((8.03, 8.51), (-0.43, 0.41), (3.31, 3.51), 'white', 0.05, steps=4); m.box((8.024, 8.516), (-0.436, 0.416), (3.305, 3.322), 'dark', 0.004)
    [m.rail([(8.015, y, 3.12), (8.015, y, 3.525), (8.525, y, 3.525), (8.525, y, 3.12)], 0.012, 0.04, 'dark') for y in (-0.03, 0.01)]; [m.box((8.515, 8.535), (y - 0.04, y + 0.04), (3.05, 3.32), 'pipe', 0.003) for y in (-0.25, 0.2)]; m.box((6.3, 6.95), (-0.28, 0.32), (3.07, 3.11), 'top', 0.012); m.box((6.36, 6.89), (-0.22, 0.26), (3.11, 3.118), 'glass', 0.003)
    m.turned([(-0.1, 0.03), (-0.08, 0.08), (0.02, 0.1), (0.04, 0.1)], (8.68, -0.02, 3.22), (1, 0, 0), 'white', 22); m.turned([(0.036, 0.088), (0.044, 0.088)], (8.68, -0.02, 3.22), (1, 0, 0), 'lens', 22); m.turned([(0, 0.05), (0.05, 0.05), (0.06, 0.02), (0.1, 0.02)], (8.66, -0.02, 3.05), (0, 0, 1), 'dark', 16)
    m.turned([(-0.06, 0.03), (0.0, 0.06), (0.04, 0.065), (0.05, 0.055)], (9.45, 0.0, 3.1), (1, 0, 0), 'white', 20); m.tube([(9.42, 0, 3.05), (9.3, 0, 3.02)], 0.02, 'pipe', 8); m.turned([(0, 0.02), (0.1, 0.02), (0.15, 0.05)], (9.45, -0.13, 2.98), (1, 0, 0), 'steel', 16); m.tube([(9.35, 0.1, 3.03), (9.35, 0.1, 3.14), (9.35, 0.25, 3.16)], 0.007, 'dark', 6)
def gear(m):  # white balls to lie against a quay with, a line or two
    def ball(at, r=0.2): c = V(at); m.turned([(-r, 0.01), (-r * 0.96, r * 0.28), (-r * 0.8, r * 0.6), (-r * 0.45, r * 0.89), (0, r), (r * 0.45, r * 0.89), (r * 0.8, r * 0.6), (r * 0.98, r * 0.3)], c, (0, 0, 1), 'ball', 26); m.turned([(r * 0.93, r * 0.36), (r * 1.12, r * 0.24), (r * 1.3, r * 0.2), (r * 1.32, 0.01)], c, (0, 0, 1), 'dark', 16); return c + V((0, 0, r * 1.3))
    for at, hang in (((0.62, 2.45, 1.52), (0.62, 2.24, 1.87)), ((0.62, -2.45, 1.52), (0.62, -2.24, 1.87)), ((8.0, -2.33, 1.62), (8.0, -2.13, 1.93))): m.tube([ball(at), V(hang)], 0.009, 'line', 6)
    m.tube([ball((9.3, 2.33, 0.66)), V((9.3, 2.09, 1.0)), V((9.28, 1.93, 1.98))], 0.009, 'line', 6)
    m.turned([(0, 0.02), (0.01, 0.09), (0.06, 0.13), (0.14, 0.135), (0.24, 0.1), (0.32, 0.055), (0.4, 0.05), (0.43, 0.02)], (9.55, 0.72, 0.98), (0.05, 0.05, 1), 'ball', 22)
    m.tube([V((9.9, 0.95, 0.99)) + V(((0.2 + 0.015 * math.sin(3 * a)) * math.cos(a), (0.2 + 0.015 * math.cos(5 * a)) * math.sin(a), 0.01 * a / 2)) for a in np.linspace(0, 32, 130)], 0.011, 'line', 6)

def build():
    m = Vessel('star-old' if OLD else 'star'); hull(m); bulwarks(m); cabin(m); aloft(m); gear(m)
    # what is lettered on her stern and along her bulwark
    for q, t in ((1, (('STAR OF', 1.31), ('LIFE', 1.16))), (-1, (('SCILLY', 1.22),))):
        for w, z in t: x = 0.14 - 0.07 * (1.5 - z) / 0.62; m.words(w, (x - 0.004, q * 1.25, z), (0, -1, 0), (0.1, 0, 1), 0.105, 'ink', wide=0.95)
        if OLD:
            y = lambda x, z: float(BY(x)) + 0.07 * (1.5 - z) / 0.62; m.title([('AMBULANCE', 0, 1)], V((5.13, q * y(5.13, 1.12), 1.13)), (-q, 0, 0), (0, 0.0, 1), 0.31, 'ink', None, 2.67, lay=(0, q, 0)); crest(m, V((7.88, q * (y(7.88, 1.24) + 0.004), 1.23)), (-q, 0, 0), 0.11, (0, -0.11 * q, 1))
    for me in m.parts:
        for v in me.vertices: v.co.z -= W
        me.update()
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; yellow = (0.73, 0.54, 0.004); under = (0.45, 0.45, 0.44); deck = lambda p: (lambda n: (p.mix(L.grime(p, 0.5), p.mix(n, (0.27, 0.245, 0.21), (0.42, 0.39, 0.34)), (0.07, 0.06, 0.045)), 0.75, 0.2, p.m('MULTIPLY', p.ramp(p.m('MULTIPLY', p.m('SINE', p.m('MULTIPLY', p.m('ADD', p.sep[0], p.sep[1]), 150.0)), p.m('SINE', p.m('MULTIPLY', p.m('SUBTRACT', p.sep[0], p.sep[1]), 150.0))), 0.45, 0.8), 0.0012)))(p.noise(3, 7, 0.7))
    top = g(yellow, 0.2, 0.12, 0.06, under, 0.3); side_ = g((0.045, 0.1, 0.036), 0.3, 0.3, 0.1, under, 0.3) if OLD else top
    def body(p):
        z = p.sep[2]; a, b, c = side_(p), g((0.74, 0.75, 0.73), 0.5, 0.15, 0.1, under, 0.35)(p), g((0.5, 0.018, 0.018), 0.3, 0.4, 0.12, (0.2, 0.05, 0.04), 0.55)(p); u, w = p.ramp(z, 0.117, 0.121), p.ramp(p.m('SUBTRACT', z, p.m('MULTIPLY', p.ramp(p.sep[0], 5, 10.9), -0.02)), 0.248, 0.252); weed = p.m('MULTIPLY', p.m('SUBTRACT', 1.0, p.ramp(z, -0.06, 0.05)), p.lerp(p.noise(5, 8, 0.7), 0.1, 0.7)); low = p.mix(weed, c[0], (0.05, 0.05, 0.02))
        return p.mix(w, p.mix(u, low, b[0]), a[0]), p.lerp(w, p.lerp(u, c[1], b[1]), a[1]), 0.0, a[3]
    pipe = lambda p: (p.mix(L.grime(p, 0.35), p.mix(p.noise(8, 6), (0.4, 0.4, 0.385), (0.56, 0.56, 0.54)), (0.12, 0.11, 0.09)), p.lerp(p.noise(20, 5), 0.38, 0.6), 0.55, 0.0)
    m.cut('hull', lambda p: p.z - 0.119, lambda p: p.z - 0.25 + 0.02 * soft(p.x, 5, 10.9))
    return m.done({'hull': body, 'top': top, 'deck': deck, 'plate': deck, 'pipe': pipe, 'steel': L.steel, 'bronze': flat((0.35, 0.22, 0.09), 0.4, 0.8), 'boot': g((0.5, 0.018, 0.018), 0.3, 0.4, 0.2, under, 0.5), 'rubber': L.rubber, 'black': L.rubber, 'dark': flat((0.02, 0.02, 0.022), 0.55), 'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.014, 0.018, 0.02), (0.05, 0.055, 0.055)), 0.05, 0.0, 0.0), 'white': g((0.76, 0.77, 0.76), 0.15, 0.1, 0.03, under, 0.3), 'door': g((0.6, 0.6, 0.57), 0.25, 0.2, 0.08, under, 0.4),
        'green': g((0.003, 0.2, 0.125), 0.15, 0.2, 0.04, yellow, 0.35), 'blue': flat((0.01, 0.1, 0.5), 0.3), 'nhs': flat((0.0, 0.1, 0.48), 0.35), 'ink': flat((0.02, 0.018, 0.016), 0.45), 'gold': flat((0.62, 0.4, 0.05), 0.4), 'wing': top if OLD else g((0.7, 0.72, 0.72), 0.2, 0.2, 0.05, under, 0.35), 'orange': g((0.8, 0.1, 0.01), 0.15, 0.3, 0.05, rough=0.45), 'tape': flat((0.7, 0.7, 0.68), 0.5), 'amber': flat((0.7, 0.28, 0.02), 0.2), 'red': flat((0.6, 0.01, 0.01), 0.2), 'lens': flat((0.6, 0.63, 0.65), 0.08), 'board': g((0.008, 0.08, 0.47), 0.1, 0.35, 0.05, rough=0.45), 'marks': flat((0.75, 0.75, 0.72), 0.5), 'ball': g((0.6, 0.59, 0.55), 0.4, 0.3, 0.1, rough=0.5), 'line': L.twine((0.36, 0.33, 0.25), (0.2, 0.18, 0.13))})

# where each photograph was taken from (the solver's x, y, z), which way, how long a lens (share of the picture's width), its size, and the part of it that shows her
SHOTS = dict(A=((-4.4780, 12.6864, 1.6041, -0.9392, 0.0727, -0.0070, 0.3067), (1228, 819), (80, 160, 1228, 760)), B=((-8.9360, -5.6264, 6.8782, 0.4484, -0.3852, 0.0451, 0.6398), (500, 485), (0, 0, 500, 470)), C=((18.9144, 10.2779, 7.0314, -2.4670, -0.3186, -0.0195, 0.5564), (600, 449), (0, 0, 600, 449)), D=((-13.9199, 14.7735, 6.5524, -0.6972, -0.2247, -0.0173, 0.8511), (600, 383), (10, 0, 570, 340)), E=((-6.3711, -28.8811, 1.5642, 1.1895, 0.0214, 0.0203, 0.9728), (600, 318), (0, 10, 600, 280)), F=((19.6475, 1.9714, 5.2651, 3.2908, -0.2722, 0.0022, 0.6912), (480, 640), (20, 60, 430, 600)), G=((-154.9957, 537.3130, 20.2570, -1.2814, -0.0332, 0.0669, 3.6005), (640, 480), (60, 120, 590, 345)), H=((13.1330, 20.3234, 4.3918, -1.9075, -0.0662, 0.0189, 0.3753), (600, 446), (75, 155, 565, 365)))
if __name__ == '__main__':
    o = build(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv:
        for name, ((px, py, pz, yaw, pit, roll, f), (w, h), (x0, y0, x1, y1)) in SHOTS.items():
            if name not in sys.argv: continue
            F = V((math.cos(yaw) * math.cos(pit), math.sin(yaw) * math.cos(pit), math.sin(pit))); r = V((math.sin(yaw), -math.cos(yaw), 0)); u = r.cross(F); r, u = r * math.cos(roll) + u * math.sin(roll), u * math.cos(roll) - r * math.sin(roll); cw, ch = x1 - x0, y1 - y0
            picture(o, f'/tmp/s/{o.name}_{name}.png', (2, -2, 1), (0, 0, 0), w=64, h=32, samples=1); s = bpy.context.scene; c = s.camera; c.data.sensor_width = 36; c.data.sensor_fit = 'HORIZONTAL'; c.data.lens = math.exp(f) * w / cw * 36; c.data.clip_end = 3000; c.data.shift_x, c.data.shift_y = ((x0 + x1) / 2 - w / 2) / cw, (h / 2 - (y0 + y1) / 2) / cw
            t = Matrix((r, u, -F)).transposed().to_4x4(); t.translation = V((px, py, pz - W)); c.matrix_world = t; k = int(os.environ.get('WIDE', 1100)); s.render.resolution_x, s.render.resolution_y = k, round(k * ch / cw); s.cycles.samples = 6; bpy.ops.render.render(write_still=True)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (5, 20, 3), (5.6, 0, 1.6), 46), ('bow', (19, 8, 4), (6.5, 0, 1.5), 45), ('aft', (-7, 7, 5), (4.5, 0, 1.3), 38), ('star', (-3, -12, 3), (5.5, 0, 1.6), 40), ('under', (16, 7, -0.0), (7, 0, 0.8), 40)):
            if n in sys.argv: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-5.65, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
