# The St Mary's boats from the K50 mould of Kingfisher Boats, Falmouth, 15 m by 4.95 m: Sapphire (2000), from Ian Boyle's photographs of 22 July 2008 (simplonpc.co.uk/Scilly2008.html). Five of them, two showing her empty from the
# port side, were solved together for where each was taken from: ten slots along her side, her windows, roof, posts and rails agree mostly to a pixel or two, about 2 cm, and the rail, the paint line and the step in her bow were followed
# along her whole length. Set to the maker's length of 15 m, her beam then comes out at 4.92 m, against the maker's 4.95. Her two sides are taken as alike. Judged: under water, and inside her wheelhouse.
# x runs from the stern to the bow, y to port; 0 is the foot of the white line, and she is lifted LIFT at the end so that the red shows.
from bisect import bisect_right
from scipy.interpolate import PchipInterpolator
from vessel import *
import looks as L
class Curve(PchipInterpolator):  # one number at a time is asked of these a million times over: worked out here, twenty times as fast as there and to the same answer
    def __call__(self, x, *a, **k):
        if a or k or not isinstance(x, (float, int)): return super().__call__(x, *a, **k)
        t = self.__dict__.get('quick') or self.__dict__.setdefault('quick', (self.x.tolist(), self.c.T.tolist())); i = max(0, min(len(t[1]) - 1, bisect_right(t[0], x) - 1)); d = x - t[0][i]; a, b, c, e = t[1][i]; return ((a * d + b) * d + c) * d + e
SLAB = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
LIFT, F, FORE, SIDE = 0.08, 0.86, 1.6, 1.25  # F: her deck. FORE: the one on her bow. SIDE: the passage beside the house
LEVELS = [([(0, 0.05), (12.6, 0.05), (13.5, 0.0)], [(0, -0.62), (3, -0.8), (9, -0.92), (12.4, -0.9), (13.5, -0.62)]),
    ([(0, 1.6), (3, 1.85), (6, 1.85), (8.5, 1.5), (10.5, 1.0), (12.2, 0.45), (13.3, 0.1), (13.78, 0.0)], [(0, -0.3), (5, -0.42), (10, -0.45), (13.78, -0.4)]),
    ([(0, 2.06), (2.4, 2.33), (5, 2.44), (7.6, 2.39), (9.8, 2.1), (11.35, 1.67), (12.6, 1.05), (13.4, 0.5), (13.8, 0.17), (13.99, 0.0)], [(0, 0.033), (3.5, 0.004), (7, -0.008), (10.5, -0.002), (13.99, 0.018)]),
    ([(0, 2.1), (2.4, 2.36), (5, 2.465), (7.6, 2.43), (9.8, 2.16), (11.35, 1.75), (12.6, 1.12), (13.4, 0.56), (13.83, 0.19), (14.02, 0.0)], [(0, 0.173), (3.5, 0.144), (7, 0.132), (10.5, 0.138), (14.02, 0.158)]),
    ([(0, 2.2), (2.4, 2.38), (5, 2.455), (7.5, 2.45), (9, 2.41), (10.5, 2.25), (12, 1.89), (13, 1.35), (13.7, 0.78), (14.2, 0.38), (14.46, 0.0)], [(0, 1.1), (7.5, 1.09), (9, 1.07), (10.5, 1.12), (12, 1.21), (13, 1.26), (14.46, 1.3)]),
    ([(0, 2.2), (2.4, 2.38), (5, 2.455), (7.5, 2.452), (9, 2.45), (10.5, 2.305), (12, 1.955), (13, 1.42), (13.7, 0.84), (14.2, 0.46), (14.53, 0.0)], [(0, 1.1), (7.5, 1.09), (9, 1.075), (10.5, 1.13), (12, 1.225), (13, 1.275), (14.53, 1.315)]),
    ([(0, 2.256), (2, 2.345), (4.5, 2.4), (7, 2.412), (9.2, 2.35), (11.35, 2.322), (12.3, 2.23), (13.05, 2.053), (13.7, 1.748), (14.2, 1.45), (14.505, 1.264), (14.7, 1.04), (14.84, 0.72), (14.91, 0.38), (14.93, 0.0)], [(0, 1.666), (1.9, 1.62), (4.5, 1.565), (7, 1.59), (9.2, 1.698), (11.35, 1.894), (13.05, 2.117), (14.2, 2.28), (14.93, 2.4)])]
def rake(p): p.x += 0.13 * (1.65 - p.z) * max(0, 1 - p.x / 1.0) ** 2; return p
def shell(s, t):  # s: along her, 0 to 1; t: 0 keel, 1 bilge, 2 and 3 the white line, 4 and 5 under and over the step, 6 the rail
    i = min(5, int(t)); p = [V((s * e, float(y(s * e)), float(z(s * e)))) for y, z, e in HULL[i:i + 2]]; return rake(p[0].lerp(p[1], t - i))
def at(x, z):  # on her side, above the white line
    a, b = 3.0, 6.0
    def on(t):
        lo, hi = 0.0, 1.0
        for _ in range(26): s = (lo + hi) / 2; lo, hi = (s, hi) if shell(s, t).x < x else (lo, s)
        return shell(lo, t)
    for _ in range(24): t = (a + b) / 2; a, b = (t, b) if on(t).z < z else (a, t)
    return on(a)
edge = lambda x: V((x, float(HULL[6][0](min(x, END))), float(HULL[6][1](x))))
def out(x): d = edge(min(x + 0.02, END)) - edge(max(0, x - 0.02)); return V((-d.y, d.x, 0)).normalized()
flip = lambda p, q: V((p[0], p[1] * q, p[2]))
S = 1 - (1 - np.linspace(0, 1, 100)) ** 1.5
def shape(levels):  # the hull that everything above follows from here on: a sister may have lines of her own
    global HULL, END, RIM, NOR
    HULL = [(Curve(*zip(*a)), Curve(*zip(*b)), a[-1][0]) for a, b in levels]; END = levels[6][0][-1][0]
    RIM = [edge(END * s) for s in S]; NOR = [out(min(p.x, END - 0.004)) if p.x < END - 0.01 else V((1, 0, 0)) for p in RIM]
shape(LEVELS)

def hull(m, stripe=None):
    ts = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.02, 3.25, 3.5, 3.75, 4, 4.5, 5, 5.03, 5.25, 5.5, 5.75, 6]
    slots = [(1.1, 0.43), (1.8, 0.43), (3.17, 0.43), (3.86, 0.43), (5.25, 0.43), (6.35, 0.92), (7.33, 0.43), (8.03, 0.43), (9.41, 0.43), (10.09, 0.43)]
    def strip(prof, mat, q, a=0, b=None, dz=0.0): m.sheet([[flip(p + n * o + V((0, 0, z + dz)), q) for o, z in prof] for p, n in list(zip(RIM, NOR))[a:b]], mat, flip=q > 0)
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f(shell(s, t)) for t in ts] for s in S], 'hull', flip=q > 0)
        strip([(-0.02, -0.19)] + [(0.03 + 0.075 * math.cos(a), -0.1 + 0.088 * math.sin(a)) for a in np.linspace(-1.5, 1.5, 9)] + [(-0.02, -0.012)], 'rubber', q)
        for x in np.arange(0.35, 14.6, 0.33): p, n = edge(x), out(x); m.turned([(0, 0.013), (0.002, 0.009), (0.0025, 0)], f(p + n * 0.1045 + V((0, 0, -0.1))), f(n), 'dark', 7)
        for x in (5.75, 7.0, 10.9, 11.6): p, n = edge(x), out(x); m.tube([f(p + n * (0.032 + 0.075 * math.cos(a)) + V((0, 0, -0.1 + 0.089 * math.sin(a)))) for a in np.linspace(-1.5, 1.5, 8)], 0.004, 'dark', 5)  # where lengths of it meet
        strip([(0.0, -0.02), (0.02, -0.004), (0.02, 0.018), (0.008, 0.03), (-0.13, 0.03), (-0.145, 0.018), (-0.145, -0.02)], 'wood', q)  # the varnished rail
        # the lower strake, a rubber too, with a painted end
        xs = np.linspace(0.16, 10.3, 60); sz = lambda x: 0.345 + 0.0085 * x; prof = [(-0.01, -0.085)] + [(0.01 + 0.06 * math.cos(a), 0.075 * math.sin(a)) for a in np.linspace(-1.4, 1.4, 8)] + [(-0.01, 0.085)]
        m.sheet([[f(at(x, sz(x)) + V((0, o, z))) for o, z in prof] for x in xs], 'rubber', flip=q > 0); e = at(10.3, sz(10.3)); d = (at(10.4, sz(10.4)) - at(10.2, sz(10.2))).normalized(); m.turned([(-0.03, 0.084), (0.1, 0.083), (0.2, 0.074), (0.255, 0.045), (0.27, 0.0)], f(e + V((0, -0.012, 0))), f(d), 'cap', 18)
        [m.turned([(0, 0.012), (0.002, 0.008), (0.0025, 0)], f(at(x, sz(x)) + V((0, 0.07, 0))), (0, q, 0), 'dark', 7) for x in np.arange(0.4, 10.2, 0.36)]
        for x, w in slots:  # where the deck drains: a round-ended hole, pale inside
            h = 0.036 if w < 0.5 else 0.014; ring = [(x + sx * (w / 2 - h) + h * math.cos(a), 0.888 + h * math.sin(a)) for sx, a0 in ((1, -90), (-1, 90)) for a in np.radians(np.linspace(a0, a0 + 180, 7))]; p = [at(*c) for c in ring]; cl = p + p[:1]
            m.sheet([[f(v + V((0, o, 0))) for v in cl] for o in (0.003, -0.05)], 'bone', flip=q < 0); m.slab([f(v + V((0, 0.0025, 0))) for v in p], (0, -q * 0.001, 0), 'gap', 0); lo = [v for v in p if v.z < 0.889]; m.sheet([[f(v + V((0, 0.0045, k))) for v in sorted(lo, key=lambda v: v.x)] for k in (0.0, h * 1.35)], 'bone')
        for x, z in ((5.0, 1.22), (8.3, 1.2), (8.18, 1.1), (11.6, 1.62)): p = at(x, z); m.turned([(0, 0.03), (0.01, 0.028), (0.012, 0.015), (0.002, 0.013), (0.0, 0)], f(p), f(out(x)), 'steel', 14)
    # her stern: flat, with the rail and both rubbers carried round
    o = [shell(0, t) for t in np.linspace(0, 6, 25)]; m.slab([(p.x - 0.003, p.y, p.z) for p in o[::-1]] + [(p.x - 0.003, -p.y, p.z) for p in o], (0.05, 0, 0), 'hull', 0.004); bow = lambda y: 0.05 * (1 - (y / 2.3) ** 2)
    ys = np.linspace(-2.3, 2.3, 25); m.sheet([[(-x, y, 1.67 + bow(y) + z) for x, z in [(-0.02, -0.19)] + [(0.03 + 0.075 * math.cos(a), -0.1 + 0.088 * math.sin(a)) for a in np.linspace(-1.5, 1.5, 9)] + [(-0.02, -0.012)]] for y in ys], 'rubber')
    for q in (1, -1): m.turned([(-0.188, 0.0), (-0.186, 0.05), (-0.14, 0.095), (-0.1, 0.104), (-0.06, 0.095), (-0.014, 0.05), (-0.012, 0)], (0.0, q * 2.28, 1.67), (0, 0, 1), 'rubber', 20)
    m.sheet([[(x, y, 1.67 + bow(y) + z) for x, z in ((0.0, -0.02), (-0.02, -0.004), (-0.02, 0.018), (-0.008, 0.03), (0.15, 0.03), (0.165, 0.018), (0.165, -0.02))] for y in ys], 'wood'); bx = 0.13 * (1.65 - 0.35)
    m.sheet([[(bx - 0.0 - o, y, 0.35 + z) for o, z in [(-0.01, -0.085)] + [(0.01 + 0.06 * math.cos(a), 0.075 * math.sin(a)) for a in np.linspace(-1.4, 1.4, 8)] + [(-0.01, 0.085)]] for y in np.linspace(-2.13, 2.13, 9)], 'rubber')
    for q in (1, -1): m.turned([(-0.086, 0.0), (-0.085, 0.045), (-0.05, 0.07), (0.0, 0.078), (0.05, 0.07), (0.085, 0.045), (0.086, 0.0)], (bx, q * 2.13, 0.348), (0, 0, 1), 'rubber', 18)
    m.box((0.35, 3.6), (-0.03, 0.03), (-1.0, -0.62), 'red2', 0.01); m.box((-0.02, 0.32), (-0.025, 0.025), (-0.95, -0.2), 'red2', 0.01)  # skeg and rudder, judged
    m.turned([(0, 0.05), (0.18, 0.05), (0.24, 0.02)], (0.62, 0, -0.62), (-1, 0, 0), 'bronze', 14)
    for k in range(4): a = k * math.pi / 2; m.slab([(0.52 + 0.05 * dx, math.cos(a) * r - math.sin(a) * w, -0.62 + math.sin(a) * r + math.cos(a) * w) for r, w, dx in ((0.05, -0.03, 0), (0.16, -0.12, 1), (0.3, -0.1, 1), (0.33, 0.0, 0), (0.28, 0.1, -1), (0.14, 0.09, -1), (0.05, 0.03, 0))], (0.012, 0, 0), 'bronze', 0.002)

INN = lambda x, z=1.2: at(x, z).y - 0.1
def well(m):
    # her deck, the pale lining of her sides with its ribs, and the gate each side
    m.sheet([[(x, INN(x, 0.9) * k, F) for k in np.linspace(-1, 1, 9)] for x in np.linspace(0.12, 10.6, 40)], 'sole')
    m.sheet([[(x, (INN(x, z0) if x < 13.7 else INN(13.7, z0) * max(0.0, (14.36 - x) / 0.66) ** 0.6) * k, z0) for k in np.linspace(-1, 1, 9)] for x, z0 in [(x, FORE) for x in np.linspace(11.95, 14.33, 24)]], 'sole'); m.sheet([[(11.95, INN(11.95, z) * k, z) for k in np.linspace(-1, 1, 5)] for z in (SIDE, FORE)], 'bone')
    m.box((0.1, 0.16), (-2.12, 2.12), (F, 1.66), 'bone', 0.004)
    for y in np.linspace(-1.9, 1.9, 8): m.slab([(0.15, y - 0.03, F), (0.15, y - 0.03, 1.64), (0.23, y - 0.03, 1.62), (0.28, y - 0.03, F)], (0, 0.06, 0), 'bone', 0.006)
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.r_[np.sort(np.r_[np.linspace(0.12, 11.9, 48), 10.549, 10.551, 11.949, 11.951]), np.linspace(12.0, 14.4, 24), [14.6, 14.75, 14.84, 14.89, 14.905, END]]; foot = lambda x: F if x < 10.55 else SIDE if x < 11.95 else FORE
        def inner(x, k):
            e = edge(x); n = out(x) if x < END - 0.01 else V((1, 0, 0)); a = e - n * 0.13; b = at(x, max(foot(x), 0.9)) - n * 0.09 if x < 13.7 else V((min(a.x - 0.05, 14.32), a.y * 0.56, 0)); b.z = foot(x); return b.lerp(a, k)
        m.sheet([[f(inner(x, k)) for k in np.linspace(0, 1, 6)] for x in xs], 'bone', flip=q < 0)
        m.sheet([[f(V((x, INN(x, 1.3), SIDE))), f(V((x, 1.2, SIDE)))] for x in np.linspace(10.55, 11.95, 8)], 'sole', flip=q < 0); m.sheet([[f(V((10.55, 1.2 + (INN(10.55, z) - 1.2) * k, z))) for k in np.linspace(0, 1, 4)] for z in (F, SIDE)], 'bone')
        for x in (0.7, 1.41, 2.12, 2.83, 3.51, 4.2, 4.9, 7.67, 8.36, 9.05, 9.76, 12.35, 12.95, 13.5):  # a rib: narrow at the rail, broad at the foot, as they are in the moulding
            n = out(x); a, b = inner(x, 0.97), inner(x, 0.0); w = V((n.y, -n.x, 0)) * 0.03; k = 0.07 if x < 11 else 0.05; m.slab([f(a + w), f(b + w), f(b + w - n * (k + 0.06)), f(b.lerp(a, 0.55) + w - n * k), f(a + w - n * 0.03)], f(w * -2), 'bone', 0.008)
        for x in (5.93, 6.79): a, b = inner(x, 0.99), inner(x, 0.02); m.beam(f(a - out(x) * 0.02), f(b - out(x) * 0.02), 0.05, 0.05, 'cap', (1, 0, 0)); 
        for z in (1.0, 1.4): p = inner(6.76, (z - F) / 0.75); m.box((6.7, 6.84), sorted((q * (p.y - 0.055), q * (p.y - 0.02))), (z - 0.03, z + 0.03), 'steel', 0.006)
        # seats down her sides: four slats on brackets, open under
        for a, b in ((0.42, 5.62), (6.87, 10.35)):
            for k in range(4): m.sheet([[f(V((x, INN(x, 1.2) - 0.05 - 0.105 * k - o, 1.2 + z))) for o, z in ((0, -0.028), (0, 0), (0.09, 0), (0.09, -0.028), (0, -0.028))] for x in np.linspace(a, b, 14)], 'slat', smooth=False, flip=q > 0)
            for x in np.arange(a + 0.3, b, 0.7): p = INN(x, 1.2); m.slab([f(V((x, p + 0.02, 1.17))), f(V((x, p - 0.42, 1.17))), f(V((x, p - 0.4, 1.12))), f(V((x, INN(x, 0.92) - 0.01, 0.92)))], (0.035, 0, 0), 'bone', 0.004)
    for k in range(4): m.box((0.3 + 0.105 * k, 0.39 + 0.105 * k), (-1.7, 1.7), (1.172, 1.2), 'slat', 0.004)
    for y in np.linspace(-1.4, 1.4, 5): m.slab([(0.2, y, 1.17), (0.7, y, 1.17), (0.68, y, 1.12), (0.25, y, 0.9)], (0, 0.035, 0), 'bone', 0.004)
    # three rafts to sit on: an orange float under a deck of dark slats, a line looped round
    for a, b, w in ((6.55, 7.62, 0.86), (4.1, 5.15, 0.88), (2.32, 3.58, 0.96)):
        m.box((a + 0.05, b - 0.05), (-w + 0.05, w - 0.05), (F + 0.03, 1.275), 'orange', 0.05); m.box((a + 0.1, b - 0.1), (-w + 0.1, w - 0.1), (F, F + 0.05), 'dark', 0.01); n = round((b - a) / 0.105); d = (b - a) / n; [m.box((a + d * k + 0.008, a + d * (k + 1) - 0.008), (-w, w), (1.285, 1.315), 'slat', 0.004) for k in range(n)]; [m.box((a + 0.02, b - 0.02), (y - 0.03, y + 0.03), (1.262, 1.288), 'slat', 0.003) for y in (-w * 0.75, 0, w * 0.75)]
        loop = [(a + (b - a) * t, y, s) for t, y, s in [(t, w - 0.045, t * 4) for t in np.linspace(0.06, 0.94, 25)]]; [m.tube([(x, q * y, 1.17 - 0.05 * abs(math.sin(s * math.pi))) for x, y, s in loop], 0.008, 'line', 6) for q in (1, -1)]; [m.tube([(x, -w * 0.94 + 1.88 * w * t, 1.17 - 0.05 * abs(math.sin(t * 6 * math.pi))) for t in np.linspace(0, 1, 37)], 0.008, 'line', 6) for x in (a + 0.045, b - 0.045)]
        for q in (1, -1): [m.turned([(0, 0.022), (0.012, 0.02), (0.014, 0)], (a + (b - a) * t, q * (w - 0.05), 1.175), (0, q, 0), 'dark', 10) for t in (0.06, 0.28, 0.5, 0.72, 0.94)]
    for a, b in ((5.51, 5.97), (1.48, 1.92)):  # two white lockers, three dark slats on each
        m.box((a + 0.02, b - 0.02), (-1.12, 1.12), (F, 1.31), 'white', 0.012); m.box((a, b), (-1.14, 1.14), (1.29, 1.33), 'white', 0.008); [m.box((c - 0.045, c + 0.045), (-1.13, 1.13), (1.328, 1.352), 'slat', 0.004) for c in np.linspace(a + 0.07, b - 0.07, 3)]
        for x, q in ((b - 0.02, 1), (a + 0.02, -1)): m.words('LIFE JACKETS', (x, q * 0.35, 1.14), (0, q, 0), (0, 0, 1), 0.062, 'red', wide=1.0)
    # over the engine: white boxes with a seat down each side and one across
    m.box((7.72, 9.5), (-1.12, -0.36), (F, 1.3), 'white', 0.012); m.box((7.72, 9.5), (0.78, 1.2), (F, 1.3), 'white', 0.012); m.box((7.72, 9.5), (-0.4, 0.8), (F, 1.16), 'white', 0.01); m.box((8.5, 9.02), (-0.4, 0.8), (1.1, 1.29), 'white', 0.01)
    for y0, y1 in ((-0.8, -0.34), (0.76, 1.22)): [m.box((7.68, 9.52), (y - 0.045, y + 0.045), (1.298, 1.328), 'slat', 0.004) for y in np.linspace(y0 + 0.05, y1 - 0.05, 4)]
    [m.box((x - 0.045, x + 0.045), (-0.33, 0.75), (1.288, 1.312), 'slat', 0.004) for x in np.linspace(8.55, 8.97, 4)]

def gear(m, rope=True):
    top = lambda x, o=0.06, h=0.03: edge(x) - out(x) * o + V((0, 0, h))
    def rail(a, b, h, posts, q, lean=0.09, r=0.0135):
        n = max(3, int((b - a) / 0.35)); mid = [flip(top(x) + V((0, 0, h)), q) for x in np.linspace(a + lean, b - lean, n)]; m.rail([flip(top(a), q)] + mid + [flip(top(b), q)], r, 0.07, 'steel')
        for x in list(posts) + [a, b]:
            p = flip(top(x), q); m.turned([(0, 0.032), (0.006, 0.031), (0.008, 0.016)], p, (0, 0, 1), 'steel', 12)
            if x in posts: m.tube([p, p + V((0, 0, h))], r * 0.9, 'steel', 9)
    for q in (1, -1):
        rail(0.56, 5.39, 0.24, (1.87, 2.98, 4.1), q); rail(6.0, 6.66, 0.22, (), q, 0.06); rail(6.86, 10.26, 0.24, (8.57,), q); rail(10.9, 11.41, 0.24, (), q, 0.07); rail(11.61, 14.6, 0.56, (12.96, 14.06), q, 0.3)
        for x in (0.32, 5.74, 10.62):  # posts to tie up to
            p = flip(top(x, 0.075), q); m.box((p.x - 0.05, p.x + 0.05), (p.y - 0.05, p.y + 0.05), (p.z - 0.3, p.z + 0.21), 'post', 0.012)
            if rope and x < 6: r = 0.19 if q < 0 else 0.1; c = p + V((0, -q * 0.07, 0.0)); [m.tube([c + V((r * (1 + 0.07 * math.sin(i * 1.7)) * math.cos(a) * 0.75, -q * (0.015 * i) + 0.012 * math.sin(a * 2 + i), 0.13 - 1.5 * r * (1 + 0.09 * math.sin(i * 2.3)) * (1 - math.sin(a)) * (1.0 if q < 0 else 0.6))) for a in np.linspace(0, 2 * math.pi, 26)], 0.012, 'line', 7) for i in range(9)]
    # the one across her stern
    b = lambda y: V((0.07, y, 1.70 + 0.05 * (1 - (y / 2.3) ** 2))); m.rail([b(1.9)] + [b(y) + V((0, 0, 0.24)) for y in np.linspace(1.82, -1.62, 9)] + [b(-1.7)], 0.0135, 0.07, 'steel'); [m.tube([b(y), b(y) + V((0, 0, 0.24))], 0.012, 'steel', 9) for y in (0.94, -0.35)]; [m.turned([(0, 0.032), (0.006, 0.031), (0.008, 0.016)], b(y), (0, 0, 1), 'steel', 12) for y in (1.9, 0.94, -0.35, -1.7)]
    # the bow: the anchor's roller between two cheeks, twin bits on a plate, cleats
    e = V((14.93, -0.1, 2.43)); [m.slab([e + V((x, y, z)) for x, z in ((-0.42, 0.0), (-0.36, 0.06), (-0.1, 0.17), (0.08, 0.16), (0.13, 0.08), (0.1, 0.0))], (0, 0.008, 0), 'steel', 0.002) for y in (-0.075, 0.067)]; m.box((14.5, 15.0), (-0.18, -0.02), (2.425, 2.437), 'steel', 0.003); m.turned([(-0.066, 0.055), (-0.04, 0.035), (0, 0.03), (0.04, 0.035), (0.066, 0.055)], e + V((0.05, 0, 0.09)), (0, 1, 0), 'steel', 16)
    m.box((13.0, 13.5), (-0.2, 0.36), (FORE, FORE + 0.02), 'white', 0.01); [m.turned([(0, 0.06), (0.03, 0.05), (0.22, 0.05), (0.25, 0.066), (0.27, 0.066), (0.29, 0.04), (0.29, 0)], (13.25, y, FORE + 0.02), (0, 0, 1), 'steel', 20) for y in (-0.05, 0.22)]; m.tube([(13.25, -0.16, FORE + 0.16), (13.25, 0.33, FORE + 0.16)], 0.016, 'steel', 10)
    m.slab([(x, y, FORE + 0.004) for x, y in ((12.2, -1.5), (12.75, -1.45), (13.35, -0.75), (13.75, -0.45), (13.75, 0.45), (13.35, 0.75), (12.75, 1.45), (12.2, 1.5))], (0, 0, 0.004), 'tread', 0)
    for q in (1, -1):
        c = V((12.0, q * 1.95, 1.85)); m.beam(flip(at(12.2, 1.75), q) - V((0, q * 0.1, 0)), flip(at(12.2, 1.75), q) - V((-0.1, q * 0.32, -0.05)), 0.03, 0.03, 'steel')
    ensign(m, V((0.1, 0.03, 1.72)), (-0.46, 0.0, 1.22), (0.75, 0.42), (-0.5, 0.05, -0.86))
    return top

# Sapphire's wheelhouse. Her walls lean out to the roof; the front rakes forward. Corners in plan at a height, port side: after end, side to slant, slant to front
def corner(i, z): k = z - 2.0; return [V((10.4, 1.395 + 0.15 * k, z)), V((12.14 + 0.225 * k, 1.395 + 0.135 * k, z)), V((12.5 + 0.43 * k, 0.95 - 0.02 * k, z))][i]
EAVE = [(9.36, 1.55, 3.07), (12.58, 1.68, 3.105), (13.05, 1.02, 3.105)]; CROWN = [(9.41, 1.44, 3.215), (12.27, 1.46, 3.375), (12.64, 0.985, 3.4)]; LEAD = 3.225
def sapphire_house(m, q):
    f = lambda p: flip(p, q); turn = lambda c: [f(p) for p in (c if q > 0 else [c[1], c[0], c[3], c[2]])]; P = lambda x, z: V((x, 1.395 + (0.15 - 0.015 * (x - 10.4) / 1.8) * (z - 2.0), z)); lo, hi, foot = 2.4, 3.09, 1.98
    # port side seen from outside: the bow is on the left
    W = [[(12.175, 2.58), (11.79, 2.565), (11.777, 3.005), (12.29, 3.02)], [(11.636, 2.575), (11.2, 2.56), (11.187, 3.007), (11.647, 3.015)], [(11.048, 2.556), (10.619, 2.547), (10.597, 3.012), (11.038, 3.02)]]
    cut = [None, (11.71, 11.71), (11.125, 11.115), (10.5, 10.5)]
    for i, w in enumerate(W):
        a0, a1 = (corner(1, lo), corner(1, hi)) if i == 0 else (P(cut[i][0], lo), P(cut[i][1], hi)); b0, b1 = P(cut[i + 1][0], lo), P(cut[i + 1][1], hi); g = 0.03; hole = [P(*c) for c in w]; wall(m, turn([a0, b0, b1, a1]), turn(hole), r=0.07, thick=0.05); n = (hole[1] - hole[0]).cross(hole[3] - hole[0]).normalized()
    m.sheet([[f(P(x, z)) for z in (lo, hi)] for x in (10.4, 10.5)], 'white', smooth=False)
    m.sheet([[f(corner(1, z).lerp(corner(0, z), k)) for z in (foot, lo)] for k in np.linspace(0, 1, 5)], 'white', smooth=False); m.sheet([[f(corner(1, z).lerp(corner(2, z), k)) for z in (foot, lo)] for k in (0, 1)], 'white', smooth=False)
    # the slanting pane, and the front ones: the outer one here
    a, b = corner(2, lo), corner(1, lo); d, c = corner(2, hi), corner(1, hi); h = [V((12.60, 1.02, 2.56)), V((12.36, 1.345, 2.585)), V((12.43, 1.405, 3.0)), V((12.855, 1.035, 3.01))]; n = wall(m, turn([a, b, c, d]), turn(h), r=0.07, thick=0.05)
    X = lambda y, z: V((corner(2, z).x, y, z)); a, b, c, d = X(0.3, lo), X(0.95, lo), X(0.93, hi), X(0.3, hi); h = [X(0.365, 2.595), X(0.83, 2.6), X(0.81, 3.02), X(0.375, 3.01)]; n = wall(m, turn([a, b, c, d]), turn(h), r=0.07, thick=0.05)
    # below: a ledge, and the narrower trunk down to the deck
    lower = lambda i, z: corner(i, foot) + V((-0.035 if i == 2 else -0.02 if i == 1 else 0, -0.035, z - foot)) - V((0.05 * (foot - z) if i else 0, 0.03 * (foot - z), 0))
    m.sheet([[f(corner(i, foot)), f(lower(i, foot))] for i in (0, 1, 2)], 'white', smooth=False); m.sheet([[f(lower(i, z)) for z in (F, foot)] for i in (0, 1, 2)], 'white', smooth=False)
    m.tube([f(corner(i, foot) + V((0, 0, 0.004))) for i in (0, 1, 2)], 0.012, 'white', 8); m.tube([f(corner(1, z)) for z in (foot, hi)], 0.012, 'white', 8); m.tube([f(corner(2, z)) for z in (foot, hi)], 0.012, 'white', 8)
    # the maker's name on her side, a lamp at the corner under the roof, a hose in its rack
    at_ = P(11.42, 2.37); m.words('Kingfisher Boats', f(at_ + V((-0.1, 0.004, -0.02))), (-q, 0, 0), (0, q * 0.15, 1), 0.05, 'faint', font='/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf'); p = f(at_ + V((0.24, 0.004, 0))); m.slab([p + V((dx, 0, dz)) for dx, dz in ((0, -0.07), (0.03, -0.02), (0.02, 0.05), (-0.02, 0.07), (-0.035, 0.01))], (0, q * 0.002, 0), 'faint', 0)
    m.box((12.36, 12.45), sorted((q * 1.5, q * 1.59)), (2.98, 3.07), 'dark', 0.01); p = f(V((12.41, 1.592, 3.02))); m.turned([(0, 0.032), (0.012, 0.03), (0.02, 0)], p, (0.3, q, 0), 'green' if q < 0 else 'red', 14)
    # the roof: an eave, a sloping face all round, and the lead behind it
    e, k = [f(V(p)) for p in EAVE], [f(V(p)) for p in CROWN]; dn = V((0, 0, -0.035)); m.sheet([[p + dn, p, r] for p, r in zip(e, k)], 'roof', smooth=False); kk = [r + (V((r.x - 0.05 * (i > 0), r.y - q * 0.045, r.z)) - r) for i, r in enumerate(k)]; low = [V((r.x - 0.02 * (i > 0), r.y - q * 0.03, LEAD)) for i, r in enumerate(kk)]; m.sheet([[a, b, c] for a, b, c in zip(k, kk, low)], 'roof', smooth=False)
    m.sheet([[V((p.x, 0, LEAD + 0.012)), V((p.x, p.y * 0.5, LEAD + 0.01)), p] for p in low], 'roof'); m.sheet([[p + dn, V((p.x, 0, p.z - 0.035))] for p in e], 'under', smooth=False)
    m.box((9.47, 9.54), sorted((q * 0.0, q * 1.42)), (LEAD - 0.01, LEAD + 0.028), 'roof', 0.006)
    m.box((9.5, 12.4), sorted((q * 0.4, q * 0.42)), (LEAD + 0.004, LEAD + 0.02), 'roof', 0.003)
    for x, y in ((11.88, 0.85), (9.93, 0.93)): lifebuoy(m, (x, q * y, LEAD + 0.075), 0.3 * q)
    p = V((9.28, q * 1.56, 3.1)); m.box((9.21, 9.34), (p.y - 0.095, p.y + 0.095), (3.045, 3.155), 'tub', 0.03); m.box((9.2, 9.215), (p.y - 0.08, p.y + 0.08), (3.055, 3.145), 'slate', 0.006); m.tube([p + V((0.05, 0, 0.0)), p + V((0.14, -q * 0.08, -0.02))], 0.015, 'steel', 8)
    m.turned([(-0.04, 0.05), (0, 0.075), (0.05, 0.07), (0.06, 0.06), (0.05, 0)], (9.33, q * 0.75, 3.1), (-1, 0, -0.1), 'steel', 18); m.turned([(0.051, 0.058), (0.055, 0.0)], (9.33, q * 0.75, 3.1), (-1, 0, -0.1), 'slate', 18)

def sapphire(m):
    for q in (1, -1): sapphire_house(m, q)
    X = lambda y, z: V((corner(2, z).x, y, z)); lo, hi, foot = 2.4, 3.09, 1.98; h = [X(-0.225, 2.6), X(0.225, 2.6), X(0.212, 3.01), X(-0.212, 3.01)]; n = wall(m, [X(-0.3, lo), X(0.3, lo), X(0.3, hi), X(-0.3, hi)], h, r=0.07, thick=0.05)
    m.sheet([[(X(y, z)) for z in (foot, lo)] for y in (-0.95, 0.95)], 'white', smooth=False); m.sheet([[V((12.465 - 0.05 * (foot - z), y, z)) for z in (F, foot)] for y in (-0.9, 0.9)], 'white', smooth=False)
    # the eave and the sloping face across the front, with her name; and across the back
    e = [V((13.05, y, 3.105)) for y in (1.02, -1.02)]; k = [V((12.64, y, 3.4)) for y in (0.985, -0.985)]; m.sheet([[p + V((0, 0, -0.035)), p, r, r + V((-0.05, 0, 0)), V((12.57, r.y * 0.97, LEAD))] for p, r in zip(e, k)], 'roof', smooth=False); m.sheet([[V((12.57, y, LEAD + z)) for y, z in ((0.95, 0), (0, 0.012), (-0.95, 0))], [V((12.2, y, LEAD + z)) for y, z in ((1.4, 0), (0, 0.012), (-1.4, 0))]], 'roof')
    m.sheet([[V((9.36, y, 3.035)), V((9.36, y, 3.07)), V((9.41, y * 0.935, 3.215)), V((9.45, y * 0.93, LEAD))] for y in (1.55, 0, -1.55)], 'roof', smooth=False)
    s = V((-0.41, 0, 0.295)).normalized(); o = V((12.845, 0.06, 3.2525)) - s * 0.075; nn = V((0.295, 0, 0.41)).normalized(); m.title([('SAPPHIRE', 0, 1)], o + nn * 0.002 + V((0, 0.012, 0)) - s * 0.01, (0, 1, 0), s, 0.15, 'red', SLAB, 1.3); m.title([('SAPPHIRE', 0, 1)], o + nn * 0.004, (0, 1, 0), s, 0.15, 'letter', SLAB, 1.3)
    # the back wall: a window to port, the doorway, the door slid back to starboard with a small window over it
    B = lambda y, z: V((10.4, y, z)); m.sheet([[B(1.323, F), B(1.392, 1.98), B(1.555, 3.05)], [B(0.62, F), B(0.62, 1.98), B(0.62, 3.05)]], 'white', smooth=False, face=lambda i, j: None if j else 'white'); hole = [B(1.14, 2.5), B(0.72, 2.5), B(0.72, 2.99), B(1.18, 2.99)]; wall(m, [B(1.392, 1.98), B(0.62, 1.98), B(0.62, 3.05), B(1.555, 3.05)], hole, r=0.07, thick=0.04)
    m.box((10.4, 10.44), (0.36, 0.62), (F, 3.05), 'white', 0.004); m.box((10.36, 10.46), (0.31, 0.37), (F + 0.1, 2.95), 'door', 0.008); m.box((10.36, 10.46), (-0.5, -0.44), (F + 0.1, 2.95), 'door', 0.008); m.box((10.4, 10.44), (-0.44, 0.31), (2.9, 3.05), 'white', 0.004); m.box((10.4, 10.5), (-0.44, 0.31), (F, F + 0.13), 'white', 0.01)
    m.sheet([[B(-0.5, F), B(-0.5, 1.98), B(-0.5, 3.05)], [B(-1.323, F), B(-1.392, 1.98), B(-1.555, 3.05)]], 'white', smooth=False)
    m.box((10.33, 10.375), (-1.27, -0.55), (F + 0.1, 2.74), 'door', 0.008); [m.box((10.322, 10.334), (y0, y1), (z0, z1), 'door', 0.012) for z0, z1 in ((1.1, 1.75), (1.9, 2.62)) for y0, y1 in ((-1.18, -0.64),)]; m.box((10.315, 10.333), (-0.62, -0.575), (1.95, 2.25), 'white', 0.004); m.tube([(10.335, -0.6, 1.82), (10.29, -0.6, 1.8), (10.29, -0.7, 1.8)], 0.01, 'steel', 8); m.beam((10.35, 0.3, 2.77), (10.35, -1.3, 2.77), 0.03, 0.05, 'steel')
    frame(m, [B(-0.72, 2.83) - V((0.004, 0, 0)), B(-1.2, 2.83) - V((0.004, 0, 0)), B(-1.22, 3.0) - V((0.004, 0, 0)), B(-0.7, 3.0) - V((0.004, 0, 0))], 0.05); m.box((9.95, 10.4), (0.4, 1.3), (F, 1.2), 'white', 0.02)
    for i in range(4): m.tube([V((10.34 - 0.02 * i, 0.95 + (0.27 - 0.012 * i) * math.cos(a), 1.62 + (0.3 - 0.01 * i) * math.sin(a))) for a in np.linspace(-0.3, math.pi + 0.3, 20)], 0.014, 'hose', 8)
    # inside: a floor, a lining, the dash with its wheel and screens, two seats
    m.box((10.46, 12.35), (-1.25, 1.25), (1.0, 1.04), 'sole', 0); m.box((11.95, 12.2), (-1.2, 1.2), (1.99, 2.36), 'dash', 0.05); m.box((12.1, 12.42), (-0.88, 0.88), (1.99, 2.36), 'dash', 0.05); m.sheet([[(x, y, 3.03) for y in (-1.5, 1.5)] for x in (10.45, 12.7)], 'inside', flip=True); m.sheet([[(12.36, y, z) for y in (-0.85, 0.85)] for z in (1.04, 1.95)], 'inside')
    for q in (1, -1): m.sheet([[(x, q * 1.31, z) for z in (1.04, 2.4)] for x in (10.45, 12.1)], 'inside')
    [m.box((12.0, 12.06), (y - 0.16, y + 0.16), (2.34, 2.56), 'dark', 0.015) for y in (-0.1, 0.36, -0.75)]; c = V((11.88, -0.45, 2.02)); m.sheet([[c + V((-0.3, 0, 1)).normalized().cross(V((0, 1, 0))) * 0 + V((0.06 * math.sin(a) + 0.015 * math.cos(b), (0.2 + 0.015 * math.cos(b)) * math.cos(a), (0.2 + 0.015 * math.cos(b)) * math.sin(a) + 0.015 * math.sin(b))) for b in np.linspace(0, 2 * math.pi, 8)] for a in np.linspace(0, 2 * math.pi, 29)], 'dark'); [m.tube([c, c + V((0.06 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a)))], 0.008, 'steel', 6) for a in (0.5, 2.6, 4.7)]
    for y in (-0.5, 0.6): m.tube([(11.3, y, 1.04), (11.3, y, 1.65)], 0.04, 'steel', 12); m.box((11.08, 11.52), (y - 0.22, y + 0.22), (1.65, 1.75), 'dark', 0.04); m.box((11.05, 11.13), (y - 0.21, y + 0.21), (1.75, 2.25), 'dark', 0.035)

def sapphire_aloft(m):
    # the mast: a tapered white trunk with the radar on a bracket before it, a raked pole over that with arms, lamps and whips
    base = [(10.31, -0.13), (10.72, -0.13), (10.72, 0.13), (10.31, 0.13)]; head = [(10.27, -0.06), (10.42, -0.06), (10.42, 0.06), (10.27, 0.06)]; m.sheet([[V((x, y, LEAD)), V((a, b, 4.1))] for (x, y), (a, b) in zip(base + base[:1], head + head[:1])], 'white', smooth=False, flip=True); m.slab([(x, y, 4.1) for x, y in head], (0, 0, -0.01), 'white', 0); m.box((10.24, 10.8), (-0.2, 0.2), (LEAD, LEAD + 0.03), 'white', 0.008)
    m.slab([(10.42, -0.04, 3.93), (10.42, -0.04, 4.12), (10.98, -0.1, 4.14), (10.98, -0.1, 4.12)], (0, 0.08, 0), 'white', 0.004); m.slab([(10.4, -0.13, 4.12), (11.02, -0.16, 4.12), (11.02, 0.16, 4.12), (10.4, 0.13, 4.12)], (0, 0, 0.02), 'white', 0.004)
    r = V((10.79, 0, 4.16)); m.turned([(0, 0.24), (0.01, 0.285), (0.05, 0.3), (0.055, 0.302), (0.06, 0.3), (0.19, 0.3), (0.235, 0.27), (0.255, 0.15), (0.26, 0)], r, (0, 0, 1), 'tub', 48); m.turned([(-0.004, 0.24), (0.008, 0.287), (0.047, 0.3025)], r, (0, 0, 1), 'slate', 48)
    for a0 in (0.95, -0.95, 3.14): 
        n0 = len(m.parts); m.words('GARMIN', (0, 0, 0), (1, 0, 0), (0, 0, 1), 0.052, 'dark', wide=1.4)
        for me in m.parts[n0:]:
            for v in me.vertices: a = a0 + v.co.x / 0.3; rr = 0.302 - v.co.y * 0.4; v.co = r + V((rr * math.cos(a), rr * math.sin(a), 0.1 + v.co.z))
    m.tube([(10.33, 0, 4.05), (10.09, 0, 5.12)], [0.045, 0.035], 'white', 14); arm = lambda y: V((10.15, y, 4.72)); m.beam(arm(-0.36), arm(0.36), 0.03, 0.05, 'white')
    for q in (1, -1):
        a = V((10.2, q * 0.37, 4.52)); b = V((10.08, q * 0.37, 4.95)); m.beam(a, b, 0.045, 0.05, 'white', (1, 0, 0)); d = V((9.2 - 10.2, q * 0.02, 7.03 - 4.55)); p = V((10.2, q * 0.405, 4.5)); m.tube([p, p + d.normalized() * 0.3], 0.014, 'dark', 8); m.tube([p, p + d * 0.15, p + d], [0.012, 0.011, 0.005], 'whip', 8)
        for t in (0.1, 0.7): c = a.lerp(b, t) + V((0, q * 0.03, 0)); m.box((c.x - 0.03, c.x + 0.03), (c.y - 0.015, c.y + 0.015), (c.z - 0.02, c.z + 0.02), 'dark', 0.004)
    m.tube([(10.09, 0, 5.1), (10.07, -0.06, 5.35), (10.06, -0.1, 7.6)], [0.02, 0.011, 0.005], 'whip', 8); m.tube([(10.24, -0.09, 4.95), (10.23, -0.05, 6.11)], [0.008, 0.004], 'whip', 7); m.tube([(10.1, 0.08, 5.1), (10.07, 0.11, 5.28)], 0.007, 'dark', 6); m.box((10.02, 10.2), (-0.13, 0.12), (5.1, 5.115), 'steel', 0.002)
    for c, s in (((10.25, -0.12, 4.98), 1), ((10.02, 0.14, 5.0), 0.9)): c = V(c); m.tube([c - V((0, 0, 0.16)), c], 0.012, 'white', 8); m.turned([(-0.01, 0.03), (0.0, 0.065 * s), (0.02, 0.066 * s), (0.05, 0.04 * s), (0.06, 0)], c, (0, 0, 1), 'tub', 20)
    m.turned([(0, 0.03), (0.02, 0.034), (0.09, 0.032), (0.1, 0.02), (0.1, 0)], (10.12, -0.1, 5.11), (0, 0, 1), 'dark', 14)
    c = V((10.24, -0.24, 4.84)); m.box((c.x - 0.1, c.x + 0.09), (c.y - 0.085, c.y + 0.085), (c.z - 0.07, c.z + 0.08), 'tub', 0.03); m.box((c.x + 0.085, c.x + 0.1), (c.y - 0.07, c.y + 0.07), (c.z - 0.05, c.z + 0.06), 'slate', 0.008); m.tube([c - V((0, 0, 0.12)), c - V((0, 0, 0.06))], 0.03, 'white', 12)  # searchlight
    c = V((10.42, -0.09, 4.42)); m.box((c.x - 0.03, c.x + 0.04), (c.y - 0.06, c.y + 0.06), (c.z - 0.06, c.z + 0.06), 'dark', 0.008); m.box((c.x + 0.038, c.x + 0.044), (c.y - 0.05, c.y + 0.05), (c.z - 0.05, c.z + 0.05), 'glow', 0); m.beam(c, (10.26, 0, 4.4), 0.02, 0.02, 'white')
    a, b = V((10.44, 0.43, LEAD + 0.12)), V((10.84, 0.56, LEAD + 0.12)); d = (b - a).normalized(); m.turned([(-0.05, 0.03), (-0.03, 0.055), (0.0, 0.055), (0.03, 0.03), (0.1, 0.022), (0.27, 0.032), (0.36, 0.055), (0.41, 0.09), (0.42, 0.112), (0.425, 0.112), (0.415, 0.088), (0.36, 0.045), (0.3, 0.02), (0.3, 0)], a, d, 'white', 26); [m.box((c.x - 0.04, c.x + 0.04), (c.y - 0.03, c.y + 0.03), (LEAD, LEAD + 0.1), 'white', 0.01) for c in (a, a.lerp(b, 0.35))]
    # the life raft in its white case, strapped down
    x0, x1, y, z0, z1 = 9.5, 9.98, 0.34, LEAD + 0.03, 3.61; m.box((x0, x1), (-y, y), (z0, z0 + 0.19), 'tub', 0.055, steps=3); m.box((x0, x1), (-y, y), (z0 + 0.16, z1), 'tub', 0.075, steps=4); zz = z0 + 0.175; m.box((x0 - 0.006, x1 + 0.006), (-y - 0.006, y + 0.006), (zz - 0.008, zz + 0.008), 'dark', 0.004); [m.box((x0 + 0.08, x1 - 0.08), (s - 0.03, s + 0.03), (LEAD, z0 + 0.03), 'white', 0.006) for s in (-0.22, 0.22)]
    for s in (0.05, 0.21): m.sheet([[V((x, s + k, z)) for k in (-0.017, 0.017)] for x, z in ((x0 - 0.008, z0), (x0 - 0.008, z1 - 0.06), (x0 + 0.05, z1 + 0.006), (x1 - 0.05, z1 + 0.006), (x1 + 0.008, z1 - 0.06), (x1 + 0.008, z0))], 'dark', 0.004, smooth=False)

def names(m, text):  # white with a red shadow, on her bows; on her stern
    for q in (1, -1):
        c = at(13.5, 1.8); d = (at(14.0, 1.83) - at(13.2, 1.77)).normalized() * -q
        for mat, sh in (('red', V((-0.01 * q, 0, -0.007))), ('letter', V((0, 0, 0)))): n0 = len(m.parts); m.title([(text, 0, 1)], flip(c, q) - V((0, 0, 0.09)) + sh, V((d.x, d.y * q, d.z)), (0, 0, 1), 0.185, mat, SLAB, 1.55, lay=(0.45, q, -0.15), on=m.skin); lift = V((0.45, q, -0.15)).normalized() * (0.004 if mat == 'letter' else 0); [setattr(v, 'co', v.co + lift) for me in m.parts[n0:] for v in me.vertices]
    x = lambda z: 0.13 * (1.65 - z) - 0.005
    for mat, dy in (('red', 0.01), ('letter', 0)): m.title([(text, 0, 1)], (x(1.2) - (0 if dy else 0.0025), -0.02 - dy, 1.2 - dy * 0.6), (0, -1, 0), (-0.13, 0, 1), 0.19, mat, SLAB, 1.55)
    m.words('SCILLY', (x(0.96) - 0.001, 0, 0.96), (0, -1, 0), (-0.13, 0, 1), 0.17, 'letter', wide=1.25)
    for s, z in (('1.4M', 0.17), ('1.2M', -0.03)): m.words(s, (x(z) - 0.008, 0.0, z), (0, -1, 0), (-0.13, 0, 1), 0.09, 'letter' if z > 0.1 else 'dark', wide=1.0)
    for q in (1, -1): p = at(13.62, 0.2); d = (at(13.8, 0.2) - at(13.4, 0.2)).normalized(); m.title([('1.4M', 0, 1)], flip(p, q) + V((0, 0, -0.03)), V((-d.x, -d.y, 0)) if q > 0 else V((d.x, -d.y, 0)), (0, 0, 1), 0.09, 'letter', FONT, 0.3, lay=(0.3, q, 0), on=m.skin)

def paints():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss
    mat = lambda c: (lambda p: p.worn(p.mix(p.m('MULTIPLY', p.ramp(p.noise(3, 8, 0.7), 0.45, 0.8), 0.35), c, tuple(k * 1.3 for k in c)), 0.85, p.m('MULTIPLY', p.noise(220, 2), 0.0012), (0.4, 0.4, 0.38), much=0.12)); lineof = lambda c: (lambda p: (p.mix(p.noise(30, 3), c, tuple(k * 0.6 for k in c)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    grain = lambda a, b, r=0.35, s=(0.12, 1, 1), much=0.2: (lambda p: p.worn(p.mix(p.noise(8, 8, 0.7, s), a, b), r, p.m('MULTIPLY', p.noise(34, 6, 0.7, s), 0.001), (0.3, 0.2, 0.12), much=much))
    return {'white': g((0.77, 0.77, 0.74), 0.35, 0.12, 0.02, (0.45, 0.4, 0.33), 0.25), 'bone': g((0.7, 0.66, 0.54), 0.4, 0.25, 0.06, (0.35, 0.28, 0.18), 0.45), 'inside': flat((0.5, 0.49, 0.45), 0.6), 'under': flat((0.62, 0.63, 0.64), 0.5), 'roof': g((0.008, 0.012, 0.15), 0.2, 0.06, 0.04, (0.2, 0.22, 0.3), 0.25), 'cap': g((0.012, 0.03, 0.24), 0.3, 0.2, 0.05, (0.2, 0.22, 0.3), 0.3), 'red2': flat((0.2, 0.012, 0.014), 0.6),
        'sole': mat((0.3, 0.31, 0.31)), 'tread': mat((0.075, 0.08, 0.09)), 'rubber': g((0.03, 0.029, 0.027), 0.35, 0.35, 0.12, (0.1, 0.095, 0.085), 0.5), 'black': flat((0.02, 0.02, 0.022), 0.55), 'gap': flat((0.012, 0.012, 0.012), 0.9), 'dark': flat((0.025, 0.027, 0.03), 0.45), 'dash': flat((0.12, 0.12, 0.12), 0.6), 'frame': flat((0.6, 0.62, 0.63), 0.35, 0.3), 'steel': L.steel, 'bronze': flat((0.35, 0.2, 0.07), 0.4, 0.8), 'pane': flat((0.035, 0.05, 0.05), 0.06),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.01, 0.012, 0.014), (0.03, 0.034, 0.036)), 0.05, 0.0, 0.0), 'tub': g((0.8, 0.81, 0.79), 0.25, 0.12, 0.02, rough=0.3), 'whip': flat((0.75, 0.76, 0.75), 0.35), 'slate': flat((0.16, 0.2, 0.26), 0.3), 'glow': flat((0.55, 0.52, 0.25), 0.3), 'letter': flat((0.72, 0.74, 0.72), 0.4), 'faint': flat((0.25, 0.26, 0.45), 0.5), 'marks': flat((0.7, 0.7, 0.67), 0.7), 'navy': flat((0.012, 0.018, 0.09), 0.5), 'red': flat((0.45, 0.012, 0.01), 0.7), 'green': flat((0.0, 0.12, 0.05), 0.3), 'tape': flat((0.62, 0.62, 0.6), 0.45),
        'orange': g((0.75, 0.13, 0.02), 0.3, 0.3, 0.06, rough=0.45), 'pink': g((0.8, 0.1, 0.07), 0.15, 0.3, 0.02, rough=0.4), 'hose': flat((0.55, 0.07, 0.07), 0.5), 'line': lineof((0.66, 0.63, 0.54)), 'timber': g((0.16, 0.08, 0.04), 0.3, 0.3, 0.12, (0.2, 0.12, 0.07), 0.55), 'post': grain((0.09, 0.03, 0.015), (0.16, 0.06, 0.03), 0.5, (1, 1, 0.12)), 'wood': grain((0.27, 0.085, 0.025), (0.42, 0.15, 0.045), 0.3), 'door': grain((0.16, 0.045, 0.012), (0.26, 0.085, 0.025), 0.3, (1, 1, 0.1), 0.12), 'slat': grain((0.05, 0.028, 0.022), (0.1, 0.055, 0.042), 0.5, (0.3, 0.3, 1))}

def boat(name):
    m = Vessel(name); hull(m); m.skin = m.wall(); names(m, 'SAPPHIRE'); well(m); gear(m); sapphire(m); sapphire_aloft(m)
    c = V((11.62, -1.83, 1.83)); m.turned([(-0.36 * math.cos(a), max(0.001, 0.36 * math.sin(a))) for a in np.linspace(0, math.pi * 0.93, 20)] + [(0.37, 0.05), (0.42, 0.04), (0.43, 0)], c, (0.1, 0.2, 1), 'pink', 32)  # the big buoy she keeps by her wheelhouse
    m.bend(0, lambda p: p + V((0, 0, LIFT)))
    g = L.gloss; rise = lambda x: 0.041 * max(0, (7 - x) / 7) ** 2 + 0.026 * max(0, (x - 7) / 7) ** 2 - 0.008; hi, lo = (lambda p: p.z - LIFT - 0.14 - rise(p.x)), (lambda p: p.z - LIFT - rise(p.x)); m.cut('hull', hi, lo)
    def body(p):  # blue, a white line, red below
        a, b, c = g((0.004, 0.005, 0.07), 0.12, 0.03, 0.02, (0.1, 0.11, 0.2), 0.16)(p), g((0.72, 0.74, 0.72), 0.4, 0.2, 0.05, (0.3, 0.25, 0.2), 0.35)(p), g((0.2, 0.012, 0.014), 0.45, 0.5, 0.2, (0.06, 0.05, 0.03), 0.7)(p); sq = lambda d, k: p.m('MULTIPLY', p.m('POWER', p.m('MAXIMUM', d, 0.0), 2.0), k / 49); z = p.m('SUBTRACT', p.m('SUBTRACT', p.sep[2], sq(p.m('SUBTRACT', 7.0, p.sep[0]), 0.041)), sq(p.m('SUBTRACT', p.sep[0], 7.0), 0.026))
        u, v = [p.ramp(p.m('SUBTRACT', z, h + LIFT - 0.008), -0.004, 0.004) for h in (0.0, 0.14)]; return p.mix(v, p.mix(u, c[0], b[0]), a[0]), p.lerp(v, p.lerp(u, c[1], b[1]), a[1]), 0.0, p.lerp(v, p.lerp(u, c[3], b[3]), a[3])
    return m.done({'hull': body, **paints()})

# where each photograph was taken from (eye, a point it looks at, log of the focal length, centre and tilt, in its own pixels), and the part of it drawn: Simplon's 0401, 0404, 0405, 0391 and 0387
SHOTS = (('A', (38.6099, 20.9249, 7.7676, 7.5813, -0.4639, 1.9212, 8.4529, 770.0, 513.5, 0.0282), (90, 60, 1540, 920)), ('B', (8.1015, 18.0298, 8.1758, 7.6083, -0.0517, 3.1785, 7.1194, 770.0, 513.5, -0.0018), (260, 200, 1340, 780)), ('C', (-13.8149, 26.7301, 7.6925, 6.4455, -0.6565, 3.6106, 7.8045, 770.0, 513.5, 0.007), (260, 250, 1260, 900)), ('D', (-12.1052, -19.6327, 8.1209, 5.9814, 0.9231, 1.7403, 7.8806, 770.0, 513.5, 0.0193), (200, 60, 1440, 900)), ('E', (27.357, -13.9831, 7.6707, 8.2058, -0.4366, 2.4176, 7.7984, 770.0, 513.5, 0.0205), (240, 60, 1420, 960)))
if __name__ == '__main__':
    o = boat('sapphire'); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (7.5, 28, 4), (7.5, 0, 1.6), 50), ('nose', (23, -10, 5), (9.5, 0, 1.7), 45), ('aft', (-8, 9, 6), (6, 0, 1.4), 42), ('deck', (3.5, 5.5, 5.5), (6.5, 0, 1.2), 28), ('door', (6.5, 2.5, 3.6), (10.5, 0, 2.2), 32), ('top', (15.5, -4, 5.6), (10.6, 0, 3.7), 45)):
            if n in sys.argv: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-7.5, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
