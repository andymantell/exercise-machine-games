# Lyonesse Lady, built in 1991 by Lochabar Marine: the launch that takes the freight from St Mary's to the off islands. Five photographs were solved together for where each was taken from and where some
# forty points of her are: her port side at sea and her bow on her mooring, August 2015 (Ashley Middleton, flickr.com/photos/traumahawk 20352370424 and 20978681301), her port bow at St Mary's in October 2019
# (geograph.org.uk 6285533), end on in November 2011 (3095438) and her starboard bow while unloading (3145241). They agree within about 2 cm. The draught marks on her bow give her size, and ship trackers have her as
# 16 m by 6 m in whole metres (MMSI 235021187): 15.5 m by 5.3 m, 5.6 m over her fenders, suits both. She may be 3 % out.
# `teal`: 2011 to 2015, a greener blue with a white band over the red, a yellow edge to her roof and yellow letters. Judged: under water, her deck, the starboard side behind her wheelhouse and what is inside.
# x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
TEAL = 'teal' in sys.argv; D, FORE = 0.75, 2.05  # her main deck and her foredeck
line = lambda *p: Curve(*zip(*p))
KEEL = line((0, -0.75), (1.5, -0.95), (11, -0.95), (13, -0.85), (13.95, -0.7))
CHY, CHZ = line((0, 2.58), (3, 2.63), (9, 2.63), (10.2, 2.52), (11.2, 2.28), (12, 1.96), (12.68, 1.6), (13.11, 1.22), (13.53, 0.82), (14.12, 0.34), (14.5, 0)), line((0, -0.38), (9, -0.38), (11, -0.24), (12.68, -0.02), (13.11, 0.08), (13.53, 0.2), (14.12, 0.37), (14.5, 0.5))
RY, RZ = line((0, 2.57), (3, 2.63), (8, 2.66), (11.4, 2.63), (12.3, 2.49), (13.2, 2.17), (14, 1.68), (14.8, 0.94), (15.2, 0.47), (15.5, 0)), line((0, 1.48), (5, 1.46), (9.3, 1.45), (9.8, 1.5), (10.2, 1.68), (11.0, 2.02), (11.5, 2.17), (12, 2.23), (13.2, 2.3), (14, 2.36), (14.8, 2.45), (15.5, 2.51))
def shell(s, t):  # s: along her, 0 to 1. t: 0 keel, 1 chine, 2 rail
    k, c, r = V((13.95 * s, 0, float(KEEL(13.95 * s)))), V((14.5 * s, float(CHY(14.5 * s)), float(CHZ(14.5 * s)))), V((15.5 * s, float(RY(15.5 * s)), float(RZ(15.5 * s)))); return k.lerp(c, t) if t < 1 else c.lerp(r, t - 1)
# her side as a table, by true x and by share of the way from chine to rail
_s, _t, _x = np.linspace(0, 1, 700), np.linspace(0, 1, 41), np.linspace(0, 15.5, 1551); _a, _b = [np.stack([k * _s, y(k * _s), z(k * _s)]) for k, y, z in ((14.5, CHY, CHZ), (15.5, RY, RZ))]; _g = [_a + (_b - _a) * t for t in _t]; _Y, _Z = (np.stack([np.interp(_x, g[0], g[i]) for g in _g], 1) for i in (1, 2))
def high(x, z):  # on her side at a true x and height
    i = min(1549, max(0, int(x * 100))); k = min(1, max(0, x * 100 - i)); return V((x, float(np.interp(z, _Z[i] * (1 - k) + _Z[i + 1] * k, _Y[i] * (1 - k) + _Y[i + 1] * k)), z))
edge = lambda x: V((x, float(RY(min(x, 15.49))), float(RZ(x)))); flip = lambda p, q: V((p[0], p[1] * q, p[2]))
def proud(x, z, o):  # a little way out from her side
    a, b, c = high(x - 0.04, z), high(x + 0.04, z), high(x, z - 0.06); n = (a - b).cross(high(x, z) - c).normalized(); n = n if n.y > 0 else -n; return high(x, z) + n * o
S = 1 - (1 - np.linspace(0, 1, 110)) ** 1.35
def spread(q, r, n=9): return [q[0] * (1 - t) + r[0] * t for t in np.linspace(0, 1, n)]

def hull(m):
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f(shell(s, t)) for t in np.linspace(0, 1, 5)] for s in S], 'hull', flip=q > 0); m.sheet([[f(shell(s, t)) for t in np.linspace(1, 2, 11)] for s in S], 'hull', flip=q > 0)
        m.tube([f(edge(x)) for x in np.concatenate([np.linspace(0, 9, 12), np.linspace(9.2, 12, 22), np.linspace(12.2, 15.49, 24)])], 0.032, 'blue', 10); m.sheet([[f(edge(x) + V((0, -o, 0.0))) for o in (-0.01, 0.1)] for x in np.linspace(0, 15.2, 90)], 'blue', 0.012, flip=q > 0)
        # inside her bulwarks, with a stay every metre or so
        m.sheet([[f((lambda p: V((max(p.x, 0.04), p.y - 0.07, p.z)))(high(x, z))) for z in np.linspace(D, float(RZ(x)) - 0.01, 5)] for x in np.linspace(0.04, 11.4, 50)], 'inside', flip=q < 0); m.sheet([[f((lambda p: V((p.x - 0.03, max(0, p.y - 0.06), p.z)))(high(x, z))) for z in np.linspace(FORE, float(RZ(x)) - 0.01, 4)] for x in np.linspace(11.4, 15.35, 30)], 'inside', flip=q < 0)
        for x in list(np.arange(0.6, 9.4, 1.1)) + [12.4, 13.3, 14.2]: z0 = D if x < 11 else FORE; e = edge(x); m.slab([f((x, high(x, z0).y - 0.07, z0)), f((x, high(x, z0).y - 0.3, z0)), f((x, e.y - 0.12, e.z - 0.02)), f((x, e.y - 0.05, e.z - 0.02))], (0.012, 0, 0), 'inside', 0)
        # black rubber: under the rail and down its curve, a level one amidships, a slanting piece between them, and one just over the water
        def strake(xs, mid, w, o=0.07):
            n = len(xs); m.sheet([[f(proud(x, mid(x) + w * dz, 0.004 + o * k * min(1, 0.25 + i / 2, 0.25 + (n - 1 - i) / 2))) for dz, k in ((-0.5, 0), (-0.46, 0.75), (-0.25, 1), (0.25, 1), (0.46, 0.75), (0.5, 0))] for i, x in enumerate(xs)], 'rubber', flip=q > 0)
        slope = lambda x: math.hypot(1, float(RZ(x + 0.05) - RZ(x - 0.05)) / 0.1); under = lambda x: float(RZ(x)) - 0.13 * slope(x)
        strake(np.linspace(9.75, 14.1, 60), under, 0.18); strake(np.linspace(9.27, 12.72, 30), lambda x: 1.28 + 0.14 * (x - 9.27) / 3.58, 0.15); strake(np.linspace(11.45, 12.75, 14), lambda x: 1.42 + 0.56 * (x - 11.45) / 1.3, 0.17); strake(np.linspace(-0.0, 12.5, 60), lambda x: 0.38 + 0.15 * max(0, x / 12.5), 0.15, 0.09)
        # slots the water runs out by, barred
        for a, b in ((6.39, 7.24), (4.4, 5.28), (2.4, 3.27), (0.3, 0.91)):
            m.sheet([[f(proud(x, z, 0.004)) for z in (0.8, 0.99)] for x in np.linspace(a, b, 5)], 'dark', flip=q > 0); [m.beam(f(proud(x, 0.8, 0.008)), f(proud(x, 0.99, 0.008)), 0.035, 0.012, 'blue', (0, q, 0)) for x in np.linspace(a, b, 9)]; [m.beam(f(proud(a, z, 0.008)), f(proud(b, z, 0.008)), 0.022, 0.014, 'blue', (0, q, 0)) for z in (0.79, 1.0)]
        # the gate, and the rail above the low bulwark
        a, b = 8.37, 9.25; g = lambda x, z: f(proud(x, min(z, 1.44), 0.03) + V((0, 0, max(0, z - 1.44)))); m.rail([g(a, 1.76), g(a, 0.82), g(b, 0.82), g(b, 1.76), g(a, 1.76), g(a, 1.6)], 0.022, 0.05, 'blue'); m.sheet([[g(x, z) - V((0, q * 0.012, 0)) for z in (0.84, 1.46)] for x in (a, b)], 'blue', flip=q > 0); m.tube([g(a, 1.14), g(b, 1.14)], 0.014, 'blue', 8)
        top = lambda x: f(edge(x) + V((0, -0.06, 0))); m.rail([top(8.28)] + [V((x, top(x).y, 1.77)) for x in (8.28, 5, 2.5, 0.2)] + [top(0.2)], 0.02, 0.08, 'blue'); m.rail([top(9.35), V((9.35, top(9.35).y, 1.77)), V((10.45, top(10.45).y, 1.78))], 0.02, 0.08, 'blue')
        for x in (7.2, 6.2, 5.2, 4.2, 3.2, 2.2, 1.2): m.tube([top(x), V((x, top(x).y, 1.77))], 0.016, 'blue', 8)
        m.tube([top(9.9), V((9.9, top(9.9).y, 1.77))], 0.016, 'blue', 8)
        # the hole for her mooring chain, and a bollard abreast of the wheelhouse
        c = high(14.73, 1.69); n = (proud(14.73, 1.69, 0.1) - c).normalized(); u = (high(14.85, 1.69) - high(14.6, 1.69)).normalized(); w = u.cross(n).normalized(); ring = lambda r, o: [f(c + u * (1.15 * math.copysign(abs(math.cos(t)) ** 0.7, math.cos(t)) * r) + w * (math.copysign(abs(math.sin(t)) ** 0.7, math.sin(t)) * r) + n * o) for t in np.linspace(0, 2 * math.pi, 33)]
        m.sheet([ring(0.09, 0.006), ring(0.1, 0.045), ring(0.125, 0.05), ring(0.145, 0.03), ring(0.15, 0.0)], 'blue', flip=q < 0); m.slab(ring(0.1, 0.008)[:-1], f(n) * 0.004, 'dark', 0)
        p = f((11.88, 2.24, 0)); m.turned([(FORE, 0.09), (2.5, 0.09), (2.505, 0.1), (2.53, 0.1), (2.54, 0.06)], p, (0, 0, 1), 'blue', 20); m.tube([p + V((-0.2, 0, 2.38)), p + V((0.2, 0, 2.38))], 0.02, 'blue', 8)
        # her name, laid on the flare of the bow
        at = lambda x, z: f(proud(x, z, 0.0)); k = ((at(14.2, 2.17) - at(14.8, 2.17)) * q).normalized(); mid = at(14.59, 2.17); serif = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
        m.title([('L', 0, 1)], mid - k * 0.32 - V((0, 0, 0.035)), k, (0, 0, 1), 0.185, 'letters', serif, 0.14, lay=(0, q, 0)); m.title([('YONESSE', 0, 1)], mid + k * 0.07, k, (0, 0, 1), 0.105, 'letters', None, 0.62, lay=(0, q, 0)); m.title([('LADY', 0, 1)], at(14.56, 2.04), k, (0, 0, 1), 0.08, 'faint' if TEAL else 'letters', None, 0.34, lay=(0, q, 0))
        for t, z in (('1.8M', 0.64), ('1.6', 0.44), ('1.4', 0.24), ('1.2', 0.03)): x = 14.09 + 0.49 * z; m.title([(t, 0, 1)], f(high(x, z)), (at(x - 0.1, z) - at(x + 0.1, z)) * q, (0, 0, 1), 0.085, 'marks', None, 0.3 if 'M' in t else 0.17, lay=(0, q, 0))
    n = 14; o = [shell(0, t) for t in np.linspace(0, 2, n)]; m.slab([(0, p.y, p.z) for p in o[::-1]] + [(0, -p.y, p.z) for p in o[1:]], (0.012, 0, 0), 'hull', 0); m.box((0.012, 0.05), (-2.5, 2.5), (D, 1.47), 'inside', 0.004); m.tube([(0, -2.57, 1.48), (0, 2.57, 1.48)], 0.032, 'blue', 10); m.box((-0.13, 0.0), (-2.66, 2.66), (0.3, 0.46), 'rubber', 0.03)
    m.beam((14.52, 0, 0.55), (15.5, 0, 2.5), 0.05, 0.05, 'hull', (0, 1, 0))
    wide = lambda x, z: high(x, z).y - 0.06; m.sheet([[(x, wide(x, D) * k, D) for k in np.linspace(-1, 1, 7)] for x in np.linspace(0.03, 11.4, 40)], 'deck', 0.02); m.sheet([[(x, max(0.0, wide(x, FORE)) * k, FORE + 0.03 * (1 - k * k)) for k in np.linspace(-1, 1, 7)] for x in np.linspace(11.38, 15.25, 24)], 'deck', 0.02); m.sheet([[(11.4, wide(11.4, z) * k, z) for z in np.linspace(D, FORE, 5)] for k in (-1, 1)], 'paint', flip=False)
    # the board that stands across her stern, blue outside and green within, on blue posts; an old tyre lies out over each corner
    m.box((0.1, 0.13), (-1.9, 1.5), (D, 2.4), 'inside', 0.004); m.box((0.07, 0.1), (-1.9, 1.5), (1.45, 2.42), 'blue', 0.004); m.beam((0.1, -1.9, 2.41), (0.1, 1.5, 2.41), 0.09, 0.05, 'blue'); [m.beam((0.17, y, D), (0.17, y, 2.38), 0.07, 0.07, 'inside', (0, 1, 0)) for y in (-1.2, -0.4, 0.4)]
    for y, r in ((1.62, 0.1), (-2.02, 0.09)): m.turned([(D, r), (2.36, r), (2.38, r * 0.8)], (0.2, y, 0), (0, 0, 1), 'blue', 20)
    m.tube([(0.35, 1.75, 1.5), (0.18, 1.72, 2.95)], 0.013, 'timber', 8)
    for y in (2.2, -2.3): tyre(m, (-0.32, y, 1.66), 0.31, 0.17, (0.25, 0.1, 1))
    # the bow post, and an anchor winch behind it
    m.turned([(FORE, 0.12), (2.44, 0.12), (2.47, 0.17), (2.52, 0.17), (2.6, 0.085), (2.76, 0.085), (2.77, 0.11), (2.81, 0.11), (2.82, 0.05)], (15.0, 0, 0), (0, 0, 1), 'blue', 24); m.tube([(15.0, -0.16, 2.69), (15.0, 0.16, 2.69)], 0.02, 'blue', 8); m.tube([(15.0 + 0.14 * math.cos(a), 0.14 * math.sin(a), 2.5 + 0.018 * a / 6.28) for a in np.linspace(0, 25, 90)], 0.013, 'line', 6)
def tyre(m, at, r, w, axis):  # a worn tyre with nothing in it
    h = w / 2; prof = [(-h * 0.75, r * 0.62), (-h, r * 0.72), (-h, r * 0.86), (-h * 0.8, r * 0.98), (-h * 0.3, r), (h * 0.3, r), (h * 0.8, r * 0.98), (h, r * 0.86), (h, r * 0.72), (h * 0.75, r * 0.62), (h * 0.7, r * 0.66), (h * 0.7, r * 0.9), (-h * 0.7, r * 0.9), (-h * 0.7, r * 0.66), (-h * 0.75, r * 0.62)]
    x = V(axis).normalized(); y = x.orthogonal().normalized(); z = x.cross(y); m.sheet([[V(at) + x * u + (y * math.cos(a) + z * math.sin(a)) * k for u, k in prof] for a in np.linspace(0, 2 * math.pi, 41)], 'rubber', flip=True)

TOP = 3.72
FOOT, HEAD = [(10.83, 1.88), (12.98, 1.38)], [(10.83, 1.88), (13.58, 1.08)]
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
    m.box((10.84, 11.0), (-1.86, 1.86), (D, TOP - 0.02), 'paint', 0.004)
    for q in (1, -1):
        lo, hi = [V((x, q * y, D)) for x, y in FOOT], [V((x, q * y, TOP)) for x, y in HEAD]; at = lambda u, h: lo[0].lerp(lo[1], u).lerp(hi[0].lerp(hi[1], u), h)
        m.sheet([[at(u, h) for h in np.linspace(0, 1, 9)] for u in np.linspace(0, 1, 12)], 'paint', smooth=False, flip=q > 0); m.tube([lo[1], hi[1]], 0.015, 'paint', 10)
        def P(x, z, o=0.006):
            h = (z - D) / (TOP - D); a, b = at(0, h), at(1, h); return a.lerp(b, (x - a.x) / (b.x - a.x)) + V((0, q * o, 0))
        turn = lambda c: c if q < 0 else [c[1], c[0], c[3], c[2]]
        frame(m, turn([P(11.04, 2.74), P(11.79, 2.74), P(11.79, 3.48), P(11.04, 3.47)]), 0.03, mat='paint'); frame(m, turn([P(12.11, 2.74), P(13.16, 2.75), P(13.3, 3.47), P(12.11, 3.48)]), 0.03, 0.5, mat='paint')
        # under them a louvred vent, and a lifebuoy to port
        if q > 0 and not TEAL: m.sheet([[P(x, z, 0.03) for z in (2.03, 2.5)] for x in (10.75, 11.72)], 'redbox', 0.024, smooth=False, flip=True); lifebuoy(m, P(12.55, 2.33, 0.07), 0.4, (0.28, 1, 0))
        elif q > 0:
            for k in range(9): z = 2.09 + k * 0.05; m.beam(P(10.88, z, 0.012), P(11.7, z, 0.012), 0.05, 0.008, 'paint', (0, 0.6, 1))
            m.sheet([[P(x, z, 0.004) for z in (2.06, 2.52)] for x in (10.86, 11.72)], 'dark', flip=True)
            for a, b in (((10.86, 2.05), (11.72, 2.05)), ((10.86, 2.53), (11.72, 2.53)), ((10.86, 2.05), (10.86, 2.53)), ((11.72, 2.05), (11.72, 2.53))): m.beam(P(*a, 0.012), P(*b, 0.012), 0.03, 0.03, 'paint', (0, 1, 0))
            lifebuoy(m, P(12.55, 2.33, 0.07), 0.4, (0.28, 1, 0)); m.box((12.15, 12.2), (P(12.17, 2.6).y, P(12.17, 2.6).y + 0.05), (2.54, 2.66), 'dark', 0.005)
        else: m.sheet([[P(x, z, 0.004) for z in (2.16, 2.52)] for x in (11.6, 12.3)], 'dark', flip=False); [m.beam(P(11.6, z, 0.01), P(12.3, z, 0.01), 0.04, 0.008, 'dark', (0, -0.6, 1)) for z in np.arange(2.18, 2.52, 0.045)]
    a, b, c, d = V((12.98, -1.38, D)), V((12.98, 1.38, D)), V((13.58, 1.08, TOP)), V((13.58, -1.08, TOP)); m.sheet([[a.lerp(b, u).lerp(d.lerp(c, u), h) for h in np.linspace(0, 1, 9)] for u in np.linspace(0, 1, 9)], 'paint', smooth=False, flip=True)
    G = lambda y, z: V((12.98 + 0.6 * (z - D) / (TOP - D) + 0.006, y, z))
    for y in (-0.735, 0.0, 0.735): frame(m, [G(y - 0.285, 2.74), G(y + 0.285, 2.74), G(y + 0.285, 3.46), G(y - 0.285, 3.46)], 0.07, mat='seal')
    m.box((13.55, 13.66), (-0.46, 0.42), (3.54, 3.66), 'white', 0.02); [m.tube([G(y, 3.53) + V((0.03, 0, 0)), G(y - 0.12, 2.98) + V((0.04, 0, 0))], 0.006, 'dark', 6) for y in (0.2, -0.55)]
    # the roof: a coloured edge that slopes in all round, and a flat grey-green top
    rim = [(10.8, 1.92), (13.6, 1.1)]; inn = [(10.8, 1.72), (13.36, 0.98)]; path = lambda r, z: [V((x, y, z)) for x, y in r] + [V((x, -y, z)) for x, y in r[::-1]]; o, i = path(rim, TOP - 0.02), path(inn, 3.89)
    m.sheet([[a, a.lerp(b, 0.02) + V((0, 0, 0.03)), b] for a, b in zip(o, i)], 'edge', smooth=False); m.sheet([[o[0], i[0]], [o[3], i[3]]], 'edge', smooth=False, flip=False); m.sheet([[V((x, k * w, 3.89 + 0.03 * (1 - k * k))) for k in np.linspace(-1, 1, 7)] for x, w in ((10.8, 1.72), (12.1, 1.345), (13.36, 0.98))], 'roof', flip=True); m.sheet([[o[0], o[3]], [o[1], o[2]]], 'paint', flip=False)
    # the casing behind the wheelhouse, to port, with its door and round windows
    y0, y1, z1 = -0.45, 1.87, 2.98; m.box((8.83, 10.86), (y0, y1), (D, z1), 'paint', 0.02); m.sheet([[(x, y, z1 + 0.004) for y in (y0 + 0.03, y1 - 0.03)] for x in (8.86, 10.83)], 'roof', flip=True)
    for x in (10.51, 9.15): m.turned([(0, 0.1), (0.02, 0.1), (0.025, 0.09), (0.025, 0.075), (0.008, 0.07)], (x, y1, 2.43), (0, 1, 0), 'steel', 24); m.turned([(0, 0.072), (0.009, 0.072)], (x, y1, 2.43), (0, 1, 0), 'glass', 20)
    m.box((9.42, 10.12), (y1, y1 + 0.018), (D + 0.1, 2.78), 'paint', 0.008); [m.tube([(10.12, y1 + 0.02, z - 0.06), (10.12, y1 + 0.02, z + 0.06)], 0.014, 'steel', 8) for z in (1.2, 1.8, 2.5)]; m.tube([(9.5, y1 + 0.02, 1.8), (9.5, y1 + 0.05, 1.8), (9.62, y1 + 0.05, 1.8)], 0.012, 'steel', 8)
    # rails round its top, the white raft on them, a heap of green net, and two bent pipes each side that keep the cargo off
    for y in (y1 - 0.04, y0 + 0.04):
        for z in (3.36, 3.76): m.tube([(10.8, y, z), (8.88, y, z)], 0.016, 'white', 8)
        for x in (10.1, 9.53, 8.88): m.tube([(x, y, z1), (x, y, 3.76)], 0.016, 'white', 8)
    for z in (3.36, 3.76): m.tube([(8.88, y0 + 0.04, z), (8.88, y1 - 0.04, z)], 0.016, 'white', 8)
    c = V((9.88, 1.45, 3.92)); cr = lambda v, k: math.copysign(abs(v) ** k, v); ends = [(-0.5, 0.0), (-0.5, 0.6), (-0.47, 0.85), (-0.4, 0.98), (-0.2, 1), (0.2, 1), (0.4, 0.98), (0.47, 0.85), (0.5, 0.6), (0.5, 0.0)]; m.sheet([[c + V((u, 0.31 * k * cr(math.cos(t), 0.7), 0.13 * k * cr(math.sin(t), 0.8))) for t in np.linspace(0, 2 * math.pi, 29)] for u, k in ends], 'white', flip=True)
    m.sheet([[c + V((u * 1.01, 0.315 * k * cr(math.cos(t), 0.7), h)) for h in (-0.012, 0.012)] for t in np.linspace(0, 2 * math.pi, 29) for u, k in ((0, 1),)], 'dark', flip=False); [m.sheet([[c + V((d + e, 0.318 * cr(math.cos(t), 0.7), 0.137 * cr(math.sin(t), 0.8))) for e in (-0.02, 0.02)] for t in np.linspace(0, 2 * math.pi, 29)], 'dark', flip=False) for d in (-0.25, 0.25)]
    r = np.random.default_rng(5); heap = lambda u, v: V((9.75 + 0.75 * u, 0.85 + 0.6 * v, z1 + 0.42 * max(0, 1 - u * u) ** 0.6 * max(0, 1 - v * v) ** 0.6 * (1 + 0.18 * math.sin(9 * u + 4 * v) + 0.12 * math.sin(13 * v - 5 * u)))); m.sheet([[heap(u, v) for v in np.linspace(-1, 1, 21)] for u in np.linspace(-1, 1, 25)], 'net', flip=False)
    for q in (1, -1):
        for x in (10.07, 9.53): e = high(x, min(1.5, float(RZ(x)) - 0.02)); start = V((x + 0.02, q * 1.83, 3.74)); m.rail([start, V((x, q * 2.42, 3.5)), V((x, q * 2.6, 3.1)), V((x, q * (e.y - 0.09), float(RZ(x)))), V((x, q * (high(x, D).y - 0.14), D))], 0.028, 0.18, 'white')
        if q < 0: m.rail([(10.85, -1.83, 3.74), (9.51, -1.83, 3.74), (9.51, -0.42, 3.74)], 0.02, 0.05, 'white')

def aloft(m):
    # the mast, tapering, its two yards carried behind it, the radar, the lights
    def post(z): k = (z - 3.88) / 3.95; return 0.16 - 0.03 * k, 0.115 - 0.03 * k
    rows = []
    for z in (3.86, 5.2, 6.5, 7.83): a, b = post(z); x = 10.79 - 0.06 * (z - 3.86) / 3.95; rows.append([V((x + sx * a + 0.0, sy * b, z)) for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1), (1, 1))])
    m.sheet(rows, 'white', smooth=False, flip=True); m.slab(rows[-1][:4], (0, 0, 0.02), 'white', 0); m.box((10.55, 11.05), (-0.22, 0.22), (3.88, 3.92), 'white', 0.01)
    yards = ((7.78, 0.58), (6.65, 0.56))
    for z, w in yards: x = 10.15; m.beam((10.7, 0, z + 0.05), (x, 0, z), 0.05, 0.06, 'white'); m.tube([(x, -w, z), (x, w, z)], 0.028, 'white', 10); m.tube([(10.68, 0, z - 0.22), (x + 0.05, 0, z - 0.02)], 0.014, 'white', 8)
    def lamp(x, y, z, mat='dark'): m.turned([(0, 0.06), (0.03, 0.065), (0.035, 0.05), (0.13, 0.05), (0.135, 0.065), (0.17, 0.05), (0.18, 0.01)], (x, y, z), (0, 0, 1), mat, 16)
    lamp(10.88, 0, 7.85); lamp(11.03, 0, 6.85); m.box((10.88, 11.1), (-0.05, 0.05), (6.81, 6.85), 'white', 0.006); lamp(10.15, 0.42, 6.68); lamp(10.15, -0.42, 6.68)
    m.slab([(10.9, -0.03, 5.36), (11.42, -0.03, 5.36), (11.42, -0.03, 5.32), (10.92, -0.03, 5.0)], (0, 0.06, 0), 'white', 0.004); m.turned([(0, 0.2), (0.01, 0.28), (0.05, 0.305), (0.07, 0.31)], (11.42, 0, 5.37), (0, 0, 1), 'royal', 40); m.turned([(0.07, 0.31), (0.15, 0.312), (0.2, 0.29), (0.23, 0.24), (0.245, 0.1), (0.248, 0)], (11.42, 0, 5.37), (0, 0, 1), 'white', 40)
    m.turned([(0, 0.05), (0.02, 0.1), (0.56, 0.1), (0.58, 0.05)], (11.05, 0, 4.48), (0, 0, 1), 'white', 24); m.turned([(0, 0.05), (0.06, 0.09), (0.12, 0.07), (0.14, 0.02)], (11.0, 0.03, 5.95), (1, 0, -0.2), 'white', 18); m.box((10.9, 11.05), (-0.04, 0.04), (5.9, 5.98), 'white', 0.01)
    whip = lambda p, h: (m.tube([p, p + V((0, 0, 0.22))], 0.02, 'white', 8), m.tube([p + V((0, 0, 0.2)), p + V((-0.02, 0.02, h))], [0.011, 0.004], 'white', 6))
    whip(V((10.15, 0.56, 7.78)), 1.5); whip(V((10.15, -0.55, 6.65)), 1.55)
    if not TEAL: m.tube([(10.72, 0, 7.8), (10.72, 0, 8.45)], 0.035, 'white', 10); m.tube([(10.72, 0, 8.42), (10.15, 0.4, 7.8)], 0.02, 'white', 8); m.turned([(-0.05, 0.05), (0, 0.2), (0.03, 0.32), (0.06, 0.33), (0.1, 0.27), (0.14, 0.12), (0.15, 0)], (10.72, 0, 8.45), (0, 0, 1), 'white', 36)
    m.tube([(10.15, -0.5, 6.62), (10.5, -0.2, 3.95)], 0.005, 'line', 5); m.tube([(10.15, 0.4, 7.76), (10.3, 0.25, 3.95)], 0.005, 'line', 5)
    for z in np.arange(4.4, 7.4, 0.42): m.rail([(10.64, 0.07, z), (10.5, 0.07, z), (10.5, -0.07, z), (10.64, -0.07, z)], 0.008, 0.02, 'white')
    # floodlights at the corners of the roof, a horn, a dark locker before the mast, the exhaust
    for x, y in ((10.95, 1.5), (11.08, -1.55)): q = 1 if y > 0 else -1; m.box((x - 0.14, x + 0.14), (y - 0.1, y + 0.1), (3.93, 4.17), 'dark', 0.025); m.sheet([[(x + u, y + q * 0.102, z) for z in (3.95, 4.15)] for u in (-0.12, 0.12)], 'glass', flip=q > 0); m.tube([(x, y, 3.84), (x, y, 3.95)], 0.025, 'dark', 8)
    m.box((11.7, 11.98), (-0.36, -0.04), (3.9, 4.17), 'dark', 0.03); m.rail([(11.0, 1.2, 3.86), (11.0, 1.2, 4.12), (12.0, 0.95, 4.12), (12.0, 0.95, 3.86)], 0.012, 0.05, 'white')

def crane(m):  # a folding deck crane to starboard, its outer arm hung down over the hold as in both years
    y = -1.93; m.box((6.75, 7.45), (y - 0.36, y + 0.36), (D, D + 0.12), 'crane', 0.02); m.turned([(D, 0.2), (1.3, 0.2), (1.32, 0.24), (1.55, 0.24), (1.57, 0.17), (3.35, 0.15), (3.4, 0.05)], (7.1, y, 0), (0, 0, 1), 'crane', 28); m.box((6.92, 7.5), (y - 0.16, y + 0.16), (3.2, 3.62), 'crane', 0.04); m.box((6.86, 7.0), (y - 0.3, y + 0.42), (3.42, 3.52), 'crane', 0.02)
    for d in (-0.11, 0.09): m.slab([(7.0, y + d, 3.3), (7.42, y + d, 3.42), (7.2, y + d, 5.55), (7.02, y + d, 5.86), (6.8, y + d, 5.7), (6.9, y + d, 5.2)], (0, 0.02, 0), 'crane', 0.005)
    m.slab([(7.16, y - 0.09, 3.4), (7.4, y - 0.09, 3.45), (7.18, y - 0.09, 5.5), (7.0, y - 0.09, 5.5)], (0, 0.18, 0), 'crane', 0.01)
    m.tube([(6.98, y, 3.35), (6.98, y, 4.4)], 0.075, 'crane', 16); m.tube([(6.98, y, 4.4), (6.88, y, 5.1)], 0.04, 'steel', 12)
    a, b = V((6.86, y, 5.78)), V((5.5, y, 3.86)); d = (b - a).normalized(); up = V((d.z, 0, -d.x)) * -1; m.beam(a - d * 0.12, a + d * 1.35, 0.2, 0.26, 'crane', (0, 1, 0), 0.02); m.beam(a + d * 1.2, a + d * 1.95, 0.155, 0.2, 'crane', (0, 1, 0), 0.015); m.beam(a + d * 1.9, b, 0.12, 0.155, 'crane', (0, 1, 0), 0.012)
    m.slab([(7.02, y - 0.14, 5.6), (6.98, y - 0.14, 5.9), (6.7, y - 0.14, 5.92), (6.55, y - 0.14, 5.3), (6.8, y - 0.14, 5.3)], (0, 0.28, 0), 'crane', 0.02)
    for o in (0.16, 0.21): m.tube([a + up * o + V((0, 0.05 * (1 if o > 0.2 else -1), 0)) + d * 0.2, a + d * 1.95 + up * (o - 0.02) + V((0, 0.05 * (1 if o > 0.2 else -1), 0))], 0.026, 'crane', 10)
    for k in range(3): m.tube([a + up * 0.17 + V((0.12, 0.09 - 0.05 * k, 0.05)), a + V((0.02, 0.09 - 0.05 * k, 0.17)), a + d * 0.35 + up * 0.24 + V((0, 0.08 - 0.05 * k, 0)), a + d * 1.8 + up * 0.17 + V((0, 0.07 - 0.05 * k, 0))], 0.011, 'dark', 6)
    m.slab([b + V((-0.13, -0.08, 0.02)), b + V((0.1, -0.08, 0.1)), b + V((0.14, -0.08, -0.12)), b + V((0.02, -0.08, -0.28)), b + V((-0.08, -0.08, -0.22))], (0, 0.16, 0), 'head', 0.02); h = b + V((0.02, 0, -0.26)); m.turned([(0, 0.03), (0.05, 0.035), (0.16, 0.03), (0.2, 0.015)], h, (0, 0, -1), 'head', 12); m.tube([h + V((0.075 * math.sin(t) * (1 if t < 4.5 else 1), 0, -0.27 - 0.075 * math.cos(t) * -1)) for t in np.linspace(0, 4.4, 16)], 0.017, 'rust', 8)

def pallet(m, x, y, z, mat, a=1.2, b=1.0):  # the kind with nine blocks
    for k in range(5 if a > 1.1 else 4): u = y - b / 2 + (k + 0.5) * b / 5; m.box((x - a / 2, x + a / 2), (u - 0.075, u + 0.075), (z + 0.122, z + 0.144), mat, 0)
    for u in (-1, 0, 1): m.box((x - a / 2, x + a / 2), (y + u * (b / 2 - 0.05) - 0.05, y + u * (b / 2 - 0.05) + 0.05), (z, z + 0.02), mat, 0); [m.box((x + v * (a / 2 - 0.07) - 0.07, x + v * (a / 2 - 0.07) + 0.07), (y + u * (b / 2 - 0.05) - 0.05, y + u * (b / 2 - 0.05) + 0.05), (z + 0.02, z + 0.1), mat, 0) for v in (-1, 0, 1)]
    for v in (-1, 0, 1): m.box((x + v * (a / 2 - 0.07) - 0.05, x + v * (a / 2 - 0.07) + 0.05), (y - b / 2, y + b / 2), (z + 0.1, z + 0.122), mat, 0)
def keg(m, x, y, z, s=1.0): m.turned([(0, 0.17 * s), (0.02, 0.19 * s), (0.05, 0.19 * s), (0.07, 0.175 * s), (0.17, 0.2 * s), (0.19, 0.205 * s), (0.35 * s + 0.02, 0.205 * s), (0.39 * s, 0.19 * s), (0.48 * s, 0.175 * s), (0.5 * s, 0.19 * s), (0.55 * s, 0.19 * s), (0.56 * s, 0.175 * s), (0.5 * s, 0.165 * s), (0.49 * s, 0.03)], (x, y, z), (0, 0, 1), 'steel', 22)
def gas(m, x, y, z): m.turned([(0, 0.15), (0.03, 0.17), (0.06, 0.185), (1.0, 0.185), (1.1, 0.17), (1.17, 0.12), (1.2, 0.06), (1.25, 0.04)], (x, y, z), (0, 0, 1), 'gas', 22); m.turned([(1.18, 0.1), (1.33, 0.1), (1.33, 0.085), (1.22, 0.08)], (x, y, z), (0, 0, 1), 'gas', 16)
def cargo(m):
    if TEAL:  # August 2015: empty pallets going back, gas bottles, beer barrels
        for x, y, n, mats in ((7.75, 1.9, 11, ('pblue', 'pred')), (6.45, 1.9, 11, ('pblue', 'pblue')), (5.1, 1.9, 11, ('pblue', 'pblue')), (7.75, 0.75, 12, ('wood', 'pblue')), (6.4, 0.75, 13, ('pblue', 'wood')), (5.1, 0.75, 12, ('wood', 'pred')), (5.0, -0.4, 10, ('wood', 'wood')), (3.75, 0.3, 10, ('pblue', 'wood'))):
            m.box((x - 0.58, x + 0.58), (y - 0.48, y + 0.48), (D, D + 0.146 * 4 - 0.004), mats[0], 0.004)  # those under the rail, which nobody sees
            for k in range(4, n): pallet(m, x + 0.015 * math.sin(k * 5 + x), y + 0.012 * math.cos(k * 3), D + 0.146 * k, mats[1] if k > n - 5 else mats[0])
        for x, y in ((4.15, 2.2), (3.72, 2.2), (3.3, 2.2), (4.15, 1.78), (3.72, 1.78), (3.3, 1.78)): gas(m, x, y, D + 0.3)
        m.box((3.1, 4.36), (1.55, 2.42), (D + 0.02, D + 0.3), 'pblue', 0.01)
        for i in range(6):
            for j in range(3): keg(m, 2.85 - i * 0.43, 2.2 - j * 0.43, D + 0.15); (i in (2, 3, 4) or j == 1) and keg(m, 2.85 - i * 0.43, 2.2 - j * 0.43, D + 0.72)
        for x in (2.2, 1.1): pallet(m, x, 1.8, D, 'pblue')
        m.box((4.52, 5.68), (0.27, 1.23), (D + 0.146 * 12, D + 0.146 * 12 + 0.3), 'redbox', 0.02)
    else:  # October 2019: a yellow and a red steel box, barrels behind
        for x0, x1, y0, y1, h, mat in ((5.3, 7.4, -0.35, 1.45, 2.02, 'yellowbox'), (2.95, 5.05, -0.35, 1.45, 1.9, 'redbox')):
            m.box((x0, x1), (y0, y1), (D + 0.1, D + h), mat, 0.02)
            for q in (y0, y1): [m.box((x - 0.03, x + 0.03), sorted((q, q + (0.035 if q > 0 else -0.035))), (D + 0.12, D + h - 0.02), mat, 0.006) for x in np.linspace(x0 + 0.03, x1 - 0.03, 5)]
            for x, o in ((x0, -1), (x1, 1)): [m.box(sorted((x, x + 0.03 * o)), (y - 0.03, y + 0.03), (D + 0.12, D + h - 0.02), mat, 0.006) for y in (y0 + 0.03, (y0 + y1) / 2, y1 - 0.03)]; [m.tube([(x + 0.05 * o, y, D + 0.2), (x + 0.05 * o, y, D + h - 0.1)], 0.014, 'steel', 8) for y in (0.3, 0.8)]
            [m.box((x, x + 0.18), (y0, y1), (D, D + 0.1), 'dark', 0.004) for x in (x0 + 0.1, x1 - 0.3)]; [m.tube([V((x, y, D + h)) + V((0.05 * math.cos(t), 0, 0.06 * math.sin(t))) for t in np.linspace(0, math.pi, 9)], 0.012, 'steel', 6) for x in (x0 + 0.1, x1 - 0.1) for y in (y0 + 0.08, y1 - 0.08)]
        for i in range(5):
            for j in range(3): keg(m, 2.5 - i * 0.43, 2.2 - j * 0.43, D + 0.15); i in (0, 1, 3) and j < 2 and keg(m, 2.5 - i * 0.43, 2.2 - j * 0.43, D + 0.72)
        for x in (1.9, 0.75): pallet(m, x, 1.8, D, 'pblue')
    # the tyre slung over her port side, lines left lying, a coil on the casing's corner
    p = proud(12.05, 1.4, 0.19)
    if TEAL: tyre(m, p, 0.29, 0.17, (0.12, 1, 0.1)); m.tube([V((11.9, 2.24, 2.42)), edge(12.0) + V((0, -0.02, 0.05)), edge(12.03) + V((0, 0.12, -0.05)), p + V((0, 0.0, 0.2))], 0.012, 'line', 6)
    for c, r0 in (((13.9, 0.5, FORE + 0.04), 0.24), ((9.9, 2.2, D + 0.03), 0.2)): m.tube([V(c) + V(((r0 + 0.02 * math.sin(3 * a)) * math.cos(a), (r0 + 0.02 * math.cos(5 * a)) * math.sin(a), 0.012 * a / 2)) for a in np.linspace(0, 38, 150)], 0.012, 'line', 6)

def lyonesse():
    m = Vessel('lyonesse-teal' if TEAL else 'lyonesse'); hull(m); cabin(m); aloft(m); crane(m); cargo(m)
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; blue = (0.003, 0.138, 0.34) if TEAL else (0.012, 0.115, 0.42); roof = (0.75, 0.4, 0.025) if TEAL else (0.72, 0.1, 0.035)
    top = g(blue, 0.3, 0.3, 0.12, (0.24, 0.09, 0.04), 0.35)
    def body(p):
        a, b = top(p), g((0.3, 0.045, 0.032), 0.45, 0.35, 0.15, (0.2, 0.1, 0.07), 0.6)(p); x, z = p.sep[0], p.sep[2]
        h = p.m('ADD', 0.265, p.m('ADD', p.m('MULTIPLY', p.ramp(x, 11.0, 14.6), 0.16), p.m('MULTIPLY', p.ramp(x, 13.0, 15.4), 0.24))); u = p.ramp(p.m('SUBTRACT', z, h), -0.008, 0.008); low = b[0]
        if TEAL: low = p.mix(p.ramp(p.m('SUBTRACT', z, 0.1), -0.008, 0.008), low, p.mix(L.grime(p, 0.6), (0.68, 0.67, 0.6), (0.3, 0.25, 0.16)))
        weed = p.m('MULTIPLY', p.m('SUBTRACT', 1.0, p.ramp(z, -0.1, 0.07)), p.lerp(p.noise(5, 8, 0.7), 0.5, 1.0)); low = p.mix(weed, low, (0.028, 0.035, 0.012))
        # rust and scrapes under the fenders amidships, where she lies against quays
        run = p.m('MULTIPLY', p.m('MULTIPLY', p.ramp(x, 9.3, 10.3), p.m('SUBTRACT', 1.0, p.ramp(x, 11.6, 13.0))), p.m('MULTIPLY', p.ramp(z, 0.4, 0.6), p.m('SUBTRACT', 1.0, p.ramp(z, 1.3, 1.9)))); scar = p.m('MULTIPLY', p.m('MULTIPLY', run, p.ramp(p.noise(3.2, 7, 0.7, (1, 1, 0.12)), 0.4, 0.62)), 0.85); up = p.mix(scar, a[0], p.mix(p.noise(12, 5), (0.09, 0.045, 0.022), (0.05, 0.075, 0.06)))
        slots = p.m('MULTIPLY', p.m('MULTIPLY', p.m('SUBTRACT', 1.0, p.ramp(x, 8.4, 9.6)), p.m('SUBTRACT', 1.0, p.ramp(z, 0.75, 0.95))), p.m('MULTIPLY', p.ramp(p.noise(2.6, 6, 0.7, (1, 1, 0.08), 7), 0.5, 0.7), 0.45)); up = p.mix(slots, up, (0.1, 0.06, 0.035))
        return p.mix(u, low, up), p.lerp(u, b[1], p.lerp(scar, a[1], 0.85)), 0.0, p.lerp(u, b[3], a[3])
    white = g((0.76, 0.77, 0.75), 0.4, 0.2, 0.12, (0.3, 0.14, 0.06), 0.3); chip = lambda c, much=0.35: g(c, 0.4, 0.35, much, (0.2, 0.09, 0.04), 0.4)
    return m.done({'hull': body, 'blue': g(blue, 0.3, 0.3, 0.25, (0.2, 0.08, 0.04), 0.35), 'paint': white, 'white': g((0.78, 0.79, 0.78), 0.3, 0.2, 0.06, (0.3, 0.14, 0.06), 0.3), 'edge': g(roof, 0.25, 0.3, 0.12, (0.3, 0.14, 0.06), 0.35), 'roof': lambda p: p.worn((0.13, 0.16, 0.14), 0.8, p.m('MULTIPLY', p.noise(150, 2), 0.001), (0.2, 0.12, 0.07), much=0.4), 'inside': chip((0.015, 0.13, 0.06)), 'deck': lambda p: p.worn((0.06, 0.1, 0.07), 0.8, p.m('MULTIPLY', p.noise(160, 2), 0.001), (0.16, 0.075, 0.035), much=0.55),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.014, 0.018, 0.02), (0.05, 0.06, 0.062)), 0.05, 0.0, 0.0), 'seal': flat((0.018, 0.018, 0.02), 0.5), 'black': L.rubber, 'dark': flat((0.02, 0.02, 0.022), 0.55), 'rubber': L.rubber, 'steel': L.galv, 'rust': L.rust, 'timber': L.timber, 'line': L.twine((0.36, 0.33, 0.25), (0.2, 0.18, 0.13)), 'net': L.twine((0.012, 0.1, 0.055), (0.03, 0.17, 0.09)), 'royal': g((0.02, 0.09, 0.4), 0.1, 0.1, 0.02),
        'crane': chip((0.02, 0.021, 0.023), 0.3), 'head': chip((0.45, 0.4, 0.32), 0.5), 'exhaust': L.rust, 'orange': g((0.72, 0.07, 0.015), 0.15, 0.4, 0.05, rough=0.45), 'tape': flat((0.7, 0.7, 0.68), 0.5), 'letters': flat((0.7, 0.55, 0.06) if TEAL else (0.78, 0.78, 0.76), 0.4), 'faint': flat((0.03, 0.17, 0.33), 0.5), 'marks': flat((0.75, 0.75, 0.72), 0.5),
        'pblue': chip((0.012, 0.07, 0.3), 0.7), 'pred': chip((0.4, 0.045, 0.035), 0.7), 'wood': lambda p: (lambda k: (p.mix(k, (0.3, 0.2, 0.1), (0.2, 0.17, 0.13)), 0.85, 0.0, p.m('MULTIPLY', p.noise(30, 5, 0.6, (0.1, 1, 1)), 0.001)))(L.own(p)), 'gas': g((0.6, 0.075, 0.02), 0.3, 0.4, 0.3, (0.2, 0.09, 0.04), 0.45), 'redbox': chip((0.62, 0.025, 0.02), 0.3), 'yellowbox': chip((0.62, 0.55, 0.05), 0.35)})

# where each photograph was taken from, which way, how long a lens (share of the picture's width), its size, and the part of it that shows her
SHOTS = dict(A=((110.8517, 234.3006, 16.9941, -1.9877, -0.0559, -0.0061, 2.5041), (1228, 819), (140, 300, 1080, 600)), B=((749.8902, 134.8556, 7.0560, -2.9561, -0.0043, -0.0044, 3.6956), (1228, 819), (650, 80, 1180, 680)), C=((35.5549, 17.5118, 2.5908, -2.5442, 0.0040, 0.0086, 0.3401), (640, 427), (195, 15, 510, 310)), D=((24.3498, 0.1951, 1.8431, -3.1474, 0.1318, 0.0127, 0.4328), (478, 640), (60, 150, 410, 560)), E=((32.9215, -7.0286, 4.2983, 2.9445, 0.0114, 0.0122, 0.5945), (640, 427), (270, 30, 640, 427)))
if __name__ == '__main__':
    o = lyonesse(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv:
        for name, ((px, py, pz, yaw, pit, roll, f), (w, h), (x0, y0, x1, y1)) in SHOTS.items():
            if name not in sys.argv: continue
            F = V((math.cos(yaw) * math.cos(pit), math.sin(yaw) * math.cos(pit), math.sin(pit))); r = V((math.sin(yaw), -math.cos(yaw), 0)); u = r.cross(F); r, u = r * math.cos(roll) + u * math.sin(roll), u * math.cos(roll) - r * math.sin(roll); cw, ch = x1 - x0, y1 - y0
            picture(o, f'/tmp/s/lyonesse_{name}.png', (2, -2, 1), (0, 0, 0), w=64, h=32, samples=1); s = bpy.context.scene; c = s.camera; c.data.sensor_width = 36; c.data.sensor_fit = 'HORIZONTAL'; c.data.lens = math.exp(f) * w / cw * 36; c.data.clip_end = 3000; c.data.shift_x, c.data.shift_y = ((x0 + x1) / 2 - w / 2) / cw, (h / 2 - (y0 + y1) / 2) / cw
            t = Matrix((r, u, -F)).transposed().to_4x4(); t.translation = V((px, py, pz)); c.matrix_world = t; s.render.resolution_x, s.render.resolution_y = 1100, round(1100 * ch / cw); s.cycles.samples = 6; bpy.ops.render.render(write_still=True)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (7, 27, 4), (7.7, 0, 2.6), 46), ('bow', (26, 11, 4), (9, 0, 2.2), 45), ('aft', (-9, 9, 6), (6, 0, 2), 38), ('deck', (-3, -5, 7), (6, 0, 1.4), 32), ('star', (-4, -16, 4), (7.5, 0, 2.4), 40)):
            if n in sys.argv: picture(o, f'/tmp/s/lyonesse_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-7.75, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
