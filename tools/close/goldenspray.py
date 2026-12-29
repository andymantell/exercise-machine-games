# Golden Spray (1947, built at Margate, 45 ft), an open wooden launch of the St Mary's Boatmen's Association. From six of the photographs at simplonpc.co.uk/Scilly2008.html: five that Ian Boyle took on 22 July 2008, of her port side from four places and
# of her stern and starboard side full of people, and Graham Thorne's of her port bow in September 2007. They were solved together, with her two sides alike: 70 points on her and the lines of her rail, her strake and her paint agree to under a pixel in the
# middle, about 1 cm. The scale is set by her published length, 13.72 m. The photographs look down into her, so her benches, boxes, ribs and posts are theirs; judged are the port side of the well, what stands under the foredeck, the floor, and what is under water.
# x runs from the stern to the bow, y to port; 0 in the solve is a little under the water she lay in.
from scipy.interpolate import PchipInterpolator as Curve, CubicSpline
from vessel import *
import k50 as K, looks as L
flip = lambda p, q: V((p[0], p[1] * q, p[2])); LIFT = -0.07; END = 13.56; B = 0.172  # B: how deep the blue band of her rail is
XK = (0, 1.5, 3.5, 6, 8.5, 10.5, 12, 13, 13.55)
RY = CubicSpline(XK, (1.274, 1.555, 1.846, 1.875, 1.78, 1.593, 1.134, 0.489, 0.069)); RZ = CubicSpline(XK, (1.052, 0.962, 0.956, 1.054, 1.189, 1.313, 1.45, 1.577, 1.644))
PY = Curve((0, 1.5, 3.5, 5, 6, 7.25, 8.5, 9.5, 10.5, 12, 13, 13.56), (0.891, 1.13, 1.48, 1.6, 1.63, 1.63, 1.51, 1.33, 1.04, 0.39, 0.115, 0.04)); PZ = Curve((0, 1.5, 3.5, 6, 8.5, 10.5, 12, 13, 13.56), (0.262, 0.182, 0.152, 0.138, 0.146, 0.155, 0.165, 0.195, 0.255))
SY = Curve((0, 1.5, 3.5, 6, 8.5, 10.1, 11, 12, 13, 13.56), (1.075, 1.367, 1.72, 1.83, 1.69, 1.475, 1.2, 0.74, 0.25, 0.045)); SZ = Curve((0, 1.5, 3.5, 6, 8.5, 10.1, 11, 12, 13, 13.56), (0.493, 0.447, 0.45, 0.495, 0.6, 0.742, 0.8, 0.86, 0.92, 0.95))
KEEL = Curve((0, 1, 10, 11.6, 12.4, 13.0, 13.35, 13.56), (-0.62, -0.63, -0.54, -0.5, -0.42, -0.26, -0.05, 0.15))
SEAT = Curve((1.2, 1.7, 3.4, 4, 5.1, 6.6, 7.7, 9.7), (0.575, 0.575, 0.62, 0.63, 0.65, 0.7, 0.74, 0.8)); FLOOR = lambda x: float(np.interp(x, (1, 5, 11), (0.17, 0.2, 0.3)))
def at(x, z):  # her side at a height
    x = min(max(x, 0.0), END); k = float(KEEL(x)); pz, py = float(PZ(x)), float(PY(x)); lo = min(-0.2, (k + pz) / 2); f = float(np.interp(x, (0, 4, 8, 11, 12.4, 13.56), (0.62, 0.74, 0.74, 0.5, 0.4, 0.8)))
    zs = [k, lo, pz, float(SZ(x)), (float(SZ(x)) + float(RZ(x))) / 2, float(RZ(x))]; ys = [0.045, max(0.045, py * f), py, float(SY(x)), None, float(RY(x)) - 0.03]; ys[4] = (ys[3] + ys[5]) / 2 + 0.03 * min(1, (END - x) / 3) * (1 if x < 10.5 else max(-1, (11.2 - x))); ys = [max(0.04, y) for y in ys]
    if zs[1] <= zs[0] + 0.02: zs[1] = zs[0] + 0.02
    if zs[2] <= zs[1] + 0.02: zs[2] = zs[1] + 0.02
    return V((x, float(Curve(zs, ys)(min(max(z, k), zs[-1]))), z))
edge = lambda x: V((x, float(RY(x)), float(RZ(x))))  # the bottom outer edge of the rail
def out(x): d = edge(min(END, x + 0.03)) - edge(max(0.0, x - 0.03)); d.z = 0; d.normalize(); return V((-d.y, d.x, 0))
top = lambda x, o=0.08: edge(x) - out(x) * o + V((0, 0, B))
rake = lambda z: 0.13 * max(0.0, 1.05 - z)  # her stern leans in under the rail
XS = np.r_[np.linspace(0, 11, 56), 11 + (END - 11) * (1 - (1 - np.linspace(0, 1, 30)[1:]) ** 1.7)]
TOP = lambda x, y: float(RZ(x)) + B - 0.012 + 0.1 * (1 - min(1, abs(y) / max(0.05, float(RY(x)))) ** 2) * min(1, float(RY(x)) / 0.7)  # the foredeck

def hull(m):
    def sk(x, z): p = at(x, z); p.x = max(p.x, rake(z)); return p
    for q in (1, -1):
        f = lambda p: flip(p, q); lo = lambda x: float(PZ(x)) - 0.105
        for a, b, n, mat in ((lambda x: float(KEEL(x)), lo, 9, 'foul'), (lo, lambda x: float(PZ(x)), 3, 'boot'), (lambda x: float(PZ(x)), lambda x: float(RZ(x)) + 0.004, 14, 'hull')):
            m.sheet([[f(sk(x, a(x) + (max(b(x), a(x)) - a(x)) * k)) for k in np.linspace(0, 1, n)] for x in XS], mat, flip=q > 0)
        # the rail: a broad cap with a groove run along its side
        prof = ((-0.045, 0.004), (-0.006, 0.0), (0.0, 0.012), (0.0, 0.078), (-0.009, 0.084), (-0.009, 0.092), (0.0, 0.098), (0.0, 0.155), (-0.014, B), (-0.06, B + 0.003), (-0.062, B - 0.003), (-0.07, B - 0.003), (-0.072, B + 0.003), (-0.15, B + 0.002), (-0.165, B - 0.012), (-0.165, 0.07), (-0.14, 0.066))
        def rail(x, o, z): e = edge(x); n = out(x); k = min(1.0, max(0.05, (e.y - 0.045) / 0.17)); p = e + n * (o * k if o < -0.02 else o) + V((0, 0, z)); p.y = max(p.y, 0.03); return p
        m.sheet([[f(rail(x, o, z)) for o, z in prof] for x in XS], 'blue'); m.sheet([[f(rail(0, o, z)) for o, z in s] for s in (prof[:9], prof[:-9:-1] + ((-0.14, 0.066),))], 'blue', smooth=False)
        # the blue rubbing strake half way down
        xs = np.linspace(0.115, 10.11, 90); P = lambda x, d, h: (lambda p: V((p.x, p.y + d, p.z)))(at(x, float(SZ(x)) + h)); tip = lambda x: min(1.0, max(0.12, (10.13 - x) / 0.12))
        m.sheet([[f(P(x, d * tip(x), h)) for d, h in ((-0.004, -0.042), (0.025, -0.036), (0.04, -0.018), (0.042, 0.012), (0.03, 0.034), (-0.004, 0.042))] for x in xs], 'blue'); e = [f(P(0.115, d, h)) for d, h in ((-0.004, -0.042), (0.025, -0.036), (0.04, -0.018), (0.042, 0.012), (0.03, 0.034), (-0.004, 0.042))]; m.sheet([e[:3], e[:2:-1]], 'blue')
    # the stern, white over red, the strip of blue across its top
    zs = [float(KEEL(0)), -0.4, -0.2, 0.0, float(PZ(0)) - 0.105, float(PZ(0)), 0.34, 0.42, float(SZ(0)), 0.6, 0.72, 0.85, 0.97, 1.056]
    for a, b, mat in ((0, 5, 'foul'), (4, 6, 'boot'), (5, 14, 'hull')): m.sheet([[V((rake(z), at(0, z).y * k, z)) for k in np.linspace(-1, 1, 13)] for z in zs[a:b]], mat)
    y = float(RY(0)); m.sheet([[(-0.004 + o, y * k, float(RZ(0)) + z) for o, z in ((0.03, 0.0), (0, 0.0), (0, 0.155), (0.014, B), (0.05, B + 0.002))] for k in np.linspace(-1, 1, 9)], 'blue')
    # her stem, standing up above the rail, and the keel
    face = [(13.72, 1.917), (13.715, 1.6), (13.69, 1.1), (13.65, 0.7), (13.6, 0.27), (13.56, 0.12), (13.47, -0.06), (13.27, -0.24), (12.9, -0.42), (12.3, -0.52), (11.5, -0.58), (9, -0.64), (1, -0.72), (0.12, -0.72)]; back = [(13.5, 1.925), (13.5, 1.6), (13.5, 1.1), (13.5, 0.7), (13.46, 0.27), (13.4, 0.12), (13.3, -0.0), (13.1, -0.15), (12.8, -0.3), (12.2, -0.42), (11.5, -0.48), (9, -0.52), (1, -0.6), (0.12, -0.6)]
    w = lambda z: 0.05 if z < 1.5 else 0.055
    for i0, i1, mat in ((0, 5, 'white'), (4, 6, 'boot'), (5, 14, 'foul')): m.sheet([[V((a[0], s * w(a[1]), a[1])) if k == 1 else V((a[0] + (0.012 if s else 0.018), s * 0.6 * w(a[1]), a[1])) if k == 2 else V((b[0], s * w(b[1]), b[1])) for k, s in ((0, 1), (1, 1), (2, 1), (2, 0), (2, -1), (1, -1), (0, -1))] for a, b in list(zip(face, back))[i0:i1]], mat)
    m.slab([(13.5, -0.055, 1.923), (13.72, -0.055, 1.917), (13.735, 0, 1.917), (13.72, 0.055, 1.917), (13.5, 0.055, 1.923)], (0, 0, 0.012), 'white', 0.004); m.turned([(0, 0.022), (0.1, 0.022), (0.105, 0)], (13.63, 0, 1.92), (0, 0, 1), 'verdigris', 14)
    m.box((13.41, 13.46), (-0.06, 0.03), (1.7, 1.93), 'white', 0.01)
    # rudder and screw, judged
    m.slab([(0.2, 0.012, -0.1), (0.2, 0.012, -0.7), (0.62, 0.012, -0.7), (0.62, 0.012, -0.1)], (0, -0.024, 0), 'foul', 0.004); m.tube([(1.1, 0, -0.4), (0.7, 0, -0.42)], 0.022, 'bronze', 8)
    for i in range(3): a = i * 2 * math.pi / 3; m.slab([V((0.76 + 0.03 * s, 0, -0.42)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w_ for s, r, w_ in ((-1, 0.03, 0.02), (-1, 0.13, 0.07), (0, 0.19, 0.02), (1, 0.13, 0.07), (1, 0.03, 0.02))], (0.006, 0, 0), 'bronze', 0.002)
    # on her side: the red load mark, the pipes, the draught
    side = lambda x, z, d=0.0: at(x, z) + V((0, d, 0)); m.sheet([[side(x, z + 0.004 * k, 0.004) for z in (0.227, 0.254)] for k, x in ((0, 7.015), (0.5, 7.15), (1, 7.297))], 'red2'); m.sheet([[flip(side(x, z, 0.004), -1) for z in (0.227, 0.254)] for x in (7.015, 7.15, 7.297)], 'red2')
    for x, z, r in ((7.1, 0.833, 0.022), (7.233, 0.379, 0.016), (8.54, 0.254, 0.013), (5.304, 0.284, 0.02), (4.7, 0.325, 0.014), (3.645, 0.346, 0.02), (0.2, 0.36, 0.024)): p = side(x, z); m.turned([(-0.01, r * 1.5), (0.006, r * 1.5), (0.008, r)], p, (0, 1, -0.1), 'steel' if x != 7.1 else 'white', 16); m.turned([(0.006, r), (0.009, r * 0.98), (0.0091, 0)], p, (0, 1, -0.1), 'gap', 14)
    p = V((rake(0.34), -0.23, 0.34)); m.turned([(-0.01, 0.034), (0.006, 0.034), (0.007, 0)], p, (-1, 0, 0), 'gap', 18)

def names(m):
    # the face is Liberation's serif: hers is much like it
    SER = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
    for q in (1, -1):  # at the port bow it is seen in two photographs; to starboard it is taken to be the same, reading the other way
        n0 = len(m.parts); m.words('GOLDEN SPRAY', (0, 0, 0), (1, 0, 0), (0, 0, 1), 1.0, 'red2', SER); vs = [v for o in m.parts[n0:] for v in o.vertices]; x0, x1 = min(v.co.x for v in vs), max(v.co.x for v in vs); hi = max(v.co.z for v in vs); a, b = NAME
        for v in vs:
            u, k, h = (v.co.x - x0) / (x1 - x0), v.co.z / hi, -v.co.y
            if q < 0: u = 1 - u
            x = a[0] + (b[0] - a[0]) * u; z = a[1] + (b[1] - a[1]) * u + a[2] * k; p = at(x, z); v.co = flip(p + V((0.3, 1, -0.3)).normalized() * (0.003 + abs(h) * 0.5), q)
        [o.update() for o in m.parts[n0:]]
        for i in range(5): u = i / 4; m.turned([(0, 0.006), (0.004, 0.006), (0.006, 0)], flip(at(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 0.035), q), (0.3, q, -0.3), 'dark', 8)
    f = lambda t, y, z, h, x: m.words(t, (x, y, z), (0, -1, 0), (0, 0, 1), h, 'ink', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', 1.0)
    f('1.0M', 0.12, 0.335, 0.085, rake(0.36) - 0.003); m.box((rake(0.32) - 0.004, rake(0.32)), (0.05, 0.19), (0.308, 0.318), 'ink', 0)
NAME = ((13.42, 1.487, 0.095), (12.49, 1.361))

IN = lambda x, z: at(x, z).y - 0.045  # her inside
def well(m):
    X0, X1 = 1.15, 11.05; F = FLOOR
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.linspace(X0, X1, 60); up = lambda x: float(RZ(x)) + 0.09
        m.sheet([[f(V((x, IN(x, min(z, float(RZ(x)))), z))) for z in [float(SEAT(min(x, 9.7))) - 0.02 + (up(x) - float(SEAT(min(x, 9.7))) + 0.02) * k for k in np.linspace(0, 1, 6)]] for x in xs], 'inner', flip=q < 0)
        for x in np.arange(1.3, 11.0, 0.28):  # the ribs
            s = float(SEAT(min(x, 9.7))); r = lambda z, d, w: f(V((x + w, IN(x, min(z, float(RZ(x)))) - d, z))); zz = [s + (up(x) - 0.05 - s) * k for k in np.linspace(0, 1, 5)]; m.sheet([[r(z, d, w) for d, w in ((0, -0.024), (0.034, -0.02), (0.034, 0.02), (0, 0.024))] for z in zz], 'inner', smooth=False); m.sheet([[r(zz[-1], d, w) for w in (-0.022, 0.022)] for d in (0, 0.034)], 'inner')
        # the bench down each side, a board under its edge, weathered planks below
        for a, b in ((X0, 3.46), (3.94, 6.8), (7.25, 9.68), (10.17, X1)):
            zz = lambda x: float(SEAT(min(x, 9.7))); ys = lambda x: IN(x, zz(x)); xx = np.linspace(a, b, 14); m.sheet([[f(V((x, ys(x) - d, zz(x) + h))) for d, h in ((0.0, 0), (0.25, 0), (0.488, 0), (0.5, -0.008), (0.5, -0.05), (0.47, -0.05))] for x in xx], 'pale', smooth=False)
            n = int((b - a) / 0.29); g = np.linspace(a, b, n + 1); [m.sheet([[f(V((x, ys(x) - 0.45 + 0.03 * k, zz(x) - 0.045 + (F(x) - zz(x) + 0.045) * k))) for k in (0, 1)] for x in (u + 0.006, w - 0.006)], 'boards', 0.014, smooth=False) for u, w in zip(g, g[1:])]
    g = np.linspace(-1.36, 1.36, 15); lim = lambda x, y, z: max(-IN(x, z) + 0.01, min(IN(x, z) - 0.01, y)); xx = np.linspace(X0, X1, 26); [m.sheet([[(x, lim(x, y, F(x)), F(x)) for y in (a + 0.004, b - 0.004)] for x in xx], 'boards', smooth=False) for a, b in zip(g, g[1:])]; m.sheet([[(x, lim(x, y, F(x) - 0.02), F(x) - 0.02) for y in (-1.38, 1.38)] for x in xx], 'gap')
    # three thwarts from side to side, each between a pair of knees up to the rail
    for a, b, ks in ((9.68, 10.17, (9.9, 9.675)), (6.8, 7.25, (7.17, 6.94)), (3.46, 3.94, (3.813, 3.571))):
        z = float(SEAT(min((a + b) / 2, 9.7))); w = lambda x: IN(x, z); m.sheet([[(x, w(x) * k, zz) for k in (-1, -0.5, 0, 0.5, 1)] for x, zz in ((a, z - 0.055), (a, z - 0.006), (a + 0.008, z + 0.002), (b - 0.008, z + 0.002), (b, z - 0.006), (b, z - 0.055), (a, z - 0.055))], 'pale', smooth=False)
        for q in (1, -1):
            for x in ks:
                h = float(RZ(x)) + 0.085; y = lambda zz: IN(x, min(zz, float(RZ(x)))); o = [(y(z), z), (y((z + h) / 2), (z + h) / 2), (y(h), h), (y(h) - 0.075, h), (y(h) - 0.07, h - 0.22), (y(z) - 0.12, z + 0.16), (y(z) - 0.22, z + 0.07), (y(z) - 0.42, z + 0.045), (y(z) - 0.44, z)]
                m.slab([flip((x - 0.033, yy, zz), q) for yy, zz in o], (0.066, 0, 0), 'pale', 0.006)
    # the boxes down the middle: her engine under the first two, and seats on them all
    for a, b, w, za, zb in ((8.06, 9.33, 0.64, 0.74, 0.72), (5.56, 6.46, 0.76, 0.69, 0.665), (3.94, 5.55, 0.62, 0.65, 0.62), (1.87, 3.06, 0.62, 0.59, 0.575)):
        m.slab([(a, w, za - 0.02 if zb > za else zb - 0.022), (b, w, za - 0.022), (b, -w, za - 0.022), (a, -w, zb - 0.022)], (0, 0, 0.024), 'pale', 0.005); [m.sheet([[(x, y, z) for z in (FLOOR(x), zt - 0.02)] for x, y, zt in s], 'pale', smooth=False) for s in (((a + 0.02, w - 0.02, zb), (b - 0.02, w - 0.02, za)), ((a + 0.02, -w + 0.02, zb), (b - 0.02, -w + 0.02, za)), ((a + 0.02, w - 0.02, zb), (a + 0.02, -w + 0.02, zb)), ((b - 0.02, w - 0.02, za), (b - 0.02, -w + 0.02, za)))]
    # the steps to come aboard by, to starboard, their edges yellow
    for x0, x1, y0, y1, z in ((7.27, 7.72, -1.68, -1.14, 0.995), (7.27, 7.74, -1.14, -0.8, 0.745), (7.3, 7.76, -0.8, -0.56, 0.5)): m.box((x0, x1), (y0, y1), (FLOOR(7.5) if z < 0.7 else 0.5 if z < 0.9 else 0.72, z), 'pale', 0.006); m.box((x0, x1), (y1 - 0.035, y1 + 0.002), (z - 0.02, z + 0.003), 'yellow', 0.002)
    # the posts on the middle thwart: a coil and a long fender on the starboard one, a black staff by each
    for y, h in ((-1.665, 1.53), (1.63, 1.45)): m.box((7.02, 7.12), (y - 0.05, y + 0.05), (0.7, h), 'pale', 0.012)
    m.tube([(7.17, 1.7, 0.78), (7.172, 1.71, 1.92)], 0.012, 'black', 9); m.tube([(7.2, -1.74, 0.78), (7.17, -1.761, 1.983)], 0.012, 'steel', 9)
    for i in range(5): m.tube([(7.07 + (0.075 + 0.012 * i) * math.cos(a), -1.665 + 0.075 * math.sin(a), 1.16 + 0.01 * i + (0.23 + 0.012 * i) * math.sin(a)) for a in np.linspace(-1.2, 2 * math.pi - 1.2, 26)], 0.012, 'rope2', 7)
    long(m, V((6.9, -1.6, 1.0)), (0.05, 0.05, 1), 0.27, 0.085, 'fend'); m.tube([(6.9, -1.6, 1.3), (6.98, -1.63, 1.44), (7.07, -1.67, 1.42)], 0.008, 'line', 6)
    # what lay about in her: a fender hung between the forward knees, another on the after bench, a float, a red chest with a coil on it
    ball(m, V((10.12, -1.23, 1.0)), 0.165, (-0.5, -0.2, 1), 'fend'); m.tube([(9.99, -1.3, 1.22), (9.8, -1.42, 1.32)], 0.007, 'line', 6); long(m, V((4.08, -1.2, 0.83)), (-0.5, -0.55, 0.75), 0.27, 0.12, 'fend'); m.tube([(3.92, -1.38, 1.1), (3.7, -1.6, 1.14)], 0.007, 'line', 6)
    m.turned([(-0.2 * math.cos(t), 0.2 * math.sin(t)) for t in np.linspace(0.05, math.pi - 0.05, 18)], (4.9, -0.98, 0.42), (0, 0.2, 1), 'coral', 26); m.box((3.36, 3.68), (-0.9, -0.38), (0.62, 0.82), 'red', 0.015); m.box((3.345, 3.695), (-0.915, -0.365), (0.8, 0.84), 'red', 0.01); coil(m, V((3.27, -0.6, 0.72)), 0.13, 5, (-0.9, 0.2, 0.5), 1.0, 'line')
    # the bulkhead under the foredeck: the hole her helmsman's knees go in, a rack of slots, LIFE JACKETS over a hatch
    y = lambda x: IN(x, 1.1); xb = 11.06; T = lambda yy: TOP(xb, yy) - 0.07; hole = lambda a, b, z0, z1: m.box((xb - 0.006, xb + 0.0), sorted((a, b)), (z0, z1), 'gap', 0); J = np.linspace(-1, 1, 21); Z = [FLOOR(xb), 0.45, 0.65, 0.85, 1.05, 1.25, 1.4]; m.sheet([[(xb, IN(xb, z) * j, z) for z in Z] + [(xb, IN(xb, 1.4) * j, T(IN(xb, 1.4) * j))] for j in J], 'teal')
    hole(1.24, 0.98, 1.08, 1.42); hole(0.28, 0.1, 1.36, 1.425); hole(0.02, -0.2, 1.33, 1.43); m.box((xb - 0.02, xb - 0.002), (-0.94, -0.24), (0.88, 1.405), 'white', 0.006); m.box((xb - 0.027, xb - 0.019), (-0.8, -0.38), (1.24, 1.36), 'gap', 0); m.box((xb - 0.012, xb - 0.002), (-0.94, -0.24), (1.42, 1.5), 'white', 0.002)
    m.words('LIFE JACKETS', (xb - 0.013, -0.59, 1.438), (0, -1, 0), (0, 0, 1), 0.045, 'red2', FONT, 1.0); [m.box((xb - 0.022, xb - 0.002), (a - 0.03, a + 0.03), (FLOOR(xb) if a > 0 else 0.95, T(a)), 'pale', 0.004) for a in (-1.2, 0.34, 0.92)]
    # the wheel, spoked, in varnished wood; the white seats
    c = V((10.88, 0.763, 1.36)); n = V((-0.95, 0, 0.3)).normalized(); u, w = V((0, 1, 0)), n.cross(V((0, 1, 0))); m.tube([c + (u * math.cos(a) + w * math.sin(a)) * 0.17 for a in np.linspace(0, 2 * math.pi, 33)], 0.015, 'wood', 9)
    for i in range(6): a = i * math.pi / 3; d = u * math.cos(a) + w * math.sin(a); m.tube([c + d * r for r in (0.02, 0.1, 0.17, 0.2, 0.245)], [0.01, 0.014, 0.012, 0.014, 0.009], 'wood', 8)
    m.turned([(-0.03, 0.04), (0.02, 0.045), (0.035, 0.03), (0.04, 0)], c, n, 'bronze', 18); m.tube([c, (xb, 0.763, 1.3)], 0.018, 'bronze', 9)
    for y0, t in ((0.72, 0.1), (0.02, -0.15)): chair(m, V((10.35, y0, FLOOR(10.3))), t)

def chair(m, o, turn):  # a moulded white seat of the garden kind, facing forward
    R = Matrix.Rotation(turn, 3, 'Z'); f = lambda x, y, z: o + R @ V((x, y, z)); arc = lambda s: 0.24 - 0.05 * max(0, s) ** 2
    m.sheet([[f(x, y * w, z + (0.05 if z < 0.5 else 0.0) * abs(y) ** 3 - (0.02 * y * y if z > 0.8 else 0)) for y in np.linspace(-1, 1, 9)] for x, z, w in ((0.24, 0.41, 0.21), (0.22, 0.435, 0.225), (0.05, 0.42, 0.235), (-0.14, 0.42, 0.23), (-0.2, 0.46, 0.23), (-0.24, 0.6, 0.235), (-0.27, 0.72, 0.232), (-0.29, 0.81, 0.215), (-0.298, 0.85, 0.19), (-0.3, 0.87, 0.15))], 'tub', 0.012)
    for q in (1, -1): m.sheet([[f(x, q * y, z + dz) for y, dz in ((0.225, 0), (0.235, 0.012), (0.275, 0.012), (0.285, 0))] for x, z in ((0.16, 0.6), (0.12, 0.645), (-0.05, 0.655), (-0.24, 0.67))], 'tub', 0.01); [m.beam(f(x, q * 0.22, 0.42 if x < 0 else 0.6), f(x * 1.25, q * 0.26, 0.0), 0.045, 0.03, 'tub') for x in (0.17, -0.2)]
def ball(m, c, r, axis, mat='fend'): a = V(axis).normalized(); c = V(c); m.turned([(-r * math.cos(t), max(0.001, r * math.sin(t))) for t in np.linspace(0, math.pi * 0.66, 16)] + [(r * 0.8, r * 0.62), (r * 1.1, r * 0.4), (r * 1.4, r * 0.21), (r * 1.5, r * 0.15), (r * 1.62, r * 0.12), (r * 1.64, 0)], c, a, mat, 30); return c + a * r * 1.6
def long(m, c, axis, h, r, mat='fend'): a = V(axis).normalized(); c = V(c); m.turned([(-h - 0.05, 0), (-h - 0.045, 0.02), (-h - 0.015, 0.03)] + [(-h + r * (1 - math.cos(t)) * 0.9, max(0.03, r * math.sin(t))) for t in np.linspace(0.2, math.pi / 2, 8)] + [(h - r * (1 - math.cos(t)) * 0.9, max(0.03, r * math.sin(t))) for t in np.linspace(math.pi / 2, 0.2, 8)] + [(h + 0.015, 0.03), (h + 0.045, 0.02), (h + 0.05, 0)], c, a, mat, 26); return c + a * (h + 0.045), c - a * (h + 0.045)

def decks(m):
    # the foredeck, pale, with blue along its edges and a low blue board in a V to throw the water off
    xs = np.r_[np.linspace(11.05, 12.9, 24), np.linspace(12.97, 13.45, 8)]; J = np.linspace(-1, 1, 25); w = lambda x: max(0.02, float(RY(x)) - 0.14); m.sheet([[(x, w(x) * j, TOP(x, w(x) * j)) for j in J] for x in xs], 'pale')
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f((x, max(0.0, w(x) - d), TOP(x, max(0, w(x) - d)) + h)) for d, h in ((-0.01, 0.0), (0.0, 0.014), (0.085, 0.014), (0.095, -0.002))] for x in xs if w(x) > 0.1], 'blue', smooth=False)
        a, b = V((13.28, 0.035, 0)), V((11.7, 1.0, 0)); n = V((0.52, 0.85, 0)); V_ = lambda k, s, h: (lambda p: f((p.x, p.y, TOP(p.x, p.y) + h)))(a.lerp(b, k) + n * s); m.sheet([[V_(k, s, h) for s, h in ((-0.018, -0.004), (-0.016, 0.042), (0.016, 0.042), (0.018, -0.004))] for k in np.linspace(0, 1, 16)], 'blue', smooth=False); m.sheet([[V_(1, s, h) for s in (-0.018, 0.018)] for h in (-0.004, 0.042)], 'blue')
    yy = np.linspace(-1.36, 1.36, 21); m.sheet([[(11.06 + o, a, TOP(11.06, a) + h) for o, h in ((0.0, -0.1), (-0.035, -0.1), (-0.04, -0.09), (-0.04, 0.012), (-0.03, 0.02), (0.1, 0.02), (0.105, 0.0))] for a in yy], 'blue', smooth=False)
    # after deck: blue with a pale panel each side, the box across it, the hole in the stern strip
    z = float(RZ(0.5)) + B + 0.004; m.sheet([[(x, y * (float(RY(x)) - 0.1), float(RZ(x)) + B - 0.004) for y in np.linspace(-1, 1, 9)] for x in np.linspace(0.02, 1.15, 6)], 'blue'); [m.box((0.44, 0.95), sorted((q * 0.36, q * 1.12)), (z - 0.03, z + 0.005), 'pale', 0.002) for q in (1, -1)]
    m.sheet([[(1.152, y * (IN(1.15, min(zz, 0.96))), zz) for y in np.linspace(-1, 1, 9)] for zz in (FLOOR(1.15), 0.3, 0.45, 0.6, 0.8, float(RZ(1.15)) + 0.06)], 'inner'); m.words('GOLDEN SPRAY', (1.154, 0.0, 0.83), (0, 1, 0), (0, 0, 1), 0.07, 'red2', '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'); m.sheet([[(x, y * (float(RY(1.15)) - 0.09), zz) for y in np.linspace(-1, 1, 9)] for x, zz in ((1.15, 1.02), (1.17, 1.02), (1.172, float(RZ(1.15)) + B - 0.006), (1.14, float(RZ(1.15)) + B - 0.002))], 'blue', smooth=False)
    m.box((0.004, 0.36), (-1.015, 0.93), (1.17, 1.392), 'blue', 0.008); m.slab([(-0.008, 0.05 * math.cos(t) * 2.3 - 0.03, 1.2 + 0.022 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 19)[:-1]], (0.004, 0, 0), 'gap', 0)
    # the white pipe down her stern, the ensign in its socket
    m.tube([(-0.055, -0.028, 1.3), (-0.02, -0.028, 0.9), (rake(0.255) - 0.03, -0.024, 0.255)], 0.021, 'cream', 14); m.turned([(-0.015, 0.028), (0, 0.045), (0.012, 0.045), (0.016, 0.02), (0.05, 0.017), (0.055, 0)], (-0.056, -0.028, 1.3), (0, 0, 1), 'cream', 18); m.box((-0.05, 0.01), (-0.05, -0.006), (0.86, 0.89), 'steel', 0.003)
    foot, tip = V((0.082, -0.045, 1.39)), V((-0.197, -0.101, 2.86)); d = (tip - foot).normalized(); m.tube([foot, foot + d * 0.14], 0.034, 'blue', 14); m.tube([foot + d * 0.1, tip], 0.019, 'white', 12); ensign(m, foot + d * 0.12, tuple(tip - foot - d * 0.12), (0.74, 0.44), (-0.7, -0.12, -0.55)); m.turned([(0, 0.02), (0.005, 0.055), (0.025, 0.05), (0.04, 0)], tip, (0, 0, 1), 'white', 18)
    # the life raft in its white case, on two blue chocks, strapped down
    c = V((0.69, -0.03, 1.69)); a = V((0.1, 1, 0)).normalized(); n = V((1, -0.1, 0)).normalized(); r = 0.292; h = 0.64; m.turned([(-h, 0), (-h + 0.012, 0.13), (-h + 0.045, 0.21), (-h + 0.11, 0.27), (-h + 0.17, r - 0.008), (-h + 0.2, r), (-0.47, r), (-0.455, r - 0.011), (-0.44, r), (-0.18, r), (-0.165, r - 0.011), (-0.15, r), (0.15, r), (0.165, r - 0.011), (0.18, r), (0.44, r), (0.455, r - 0.011), (0.47, r), (h - 0.2, r), (h - 0.17, r - 0.008), (h - 0.11, 0.27), (h - 0.045, 0.21), (h - 0.012, 0.13), (h, 0)], c, a, 'tub', 44)
    loop = [(h * 0.5, r + 0.03), (h - 0.12, r + 0.028), (h + 0.015, r - 0.03), (h + 0.025, 0), (h + 0.015, -r + 0.03), (h - 0.12, -r - 0.028), (-h * 0.5, -r - 0.03), (-h + 0.12, -r - 0.028), (-h - 0.015, -r + 0.03), (-h - 0.025, 0), (-h - 0.015, r - 0.03), (-h + 0.12, r + 0.028), (-h * 0.5, r + 0.03)]; m.slab([c + a * s + n * t + V((0, 0, -0.012)) for s, t in loop], (0, 0, 0.026), 'tub', 0.006)
    for s in (0.07, -0.2): m.tube([c + a * s + n * (r + 0.036) * math.cos(t) * 1.0 + V((0, 0, (r + 0.008) * math.sin(t))) for t in np.linspace(-0.9, math.pi + 0.9, 34)], 0.011, 'black', 6); m.beam(c + a * s + n * 0.21 + V((0, 0, -0.22)), c + a * s + n * 0.2 + V((0, 0, -0.44)), 0.03, 0.006, 'black'); m.beam(c + a * s - n * 0.21 + V((0, 0, -0.22)), c + a * s - n * 0.2 + V((0, 0, -0.44)), 0.03, 0.006, 'black')
    for s in (0.33, -0.33): m.slab([c + a * s + n * t + V((0, 0, zz)) for t, zz in ((-0.3, -0.48), (-0.3, -0.2), (-0.24, -0.17), (-0.17, -0.25), (0, -0.3), (0.17, -0.25), (0.24, -0.17), (0.3, -0.2), (0.3, -0.48))], a * 0.045, 'blue', 0.005)
    # the blue post with her horn and stern light
    m.beam((0.976, 0.95, 1.2), (0.994, 0.918, 2.14), 0.06, 0.05, 'blue', up=(1, 0, 0)); m.box((0.93, 1.06), (0.87, 1.17), (2.138, 2.158), 'blue', 0.003); m.box((0.93, 0.955), (0.94, 1.17), (2.04, 2.14), 'blue', 0.003); m.box((0.87, 0.93), (1.02, 1.1), (2.055, 2.115), 'cream', 0.008); m.box((0.866, 0.871), (1.03, 1.09), (2.065, 2.105), 'glow', 0); m.box((0.93, 1.03), (0.88, 0.98), (1.21, 1.225), 'blue', 0.003)
    m.turned([(-0.13, 0.0), (-0.125, 0.045), (-0.1, 0.055), (-0.02, 0.056), (0.06, 0.066), (0.13, 0.08), (0.135, 0.076), (0.06, 0.05), (0.02, 0.03), (0.0, 0)], (1.08, 0.93, 2.255), (1, -0.05, 0.0), 'cream', 24); m.box((1.0, 1.06), (0.9, 0.96), (2.155, 2.2), 'steel', 0.004)
    # mooring posts at the quarters with their lines
    for q in (1, -1):
        y = q * 1.317; m.box((0.955, 1.075), (y - 0.055, y + 0.055), (1.0, 1.385), 'pale', 0.012); coil(m, V((1.02, y, 1.19)), 0.13, 6, (0, 0, 1), 1.15, 'rope2'); coil(m, V((0.45, q * 1.21, 1.2)), 0.05, 3, (0.2, 0.3, 1), 1.5, 'rope2'); m.tube([V((1.0, y, 1.2)), V((0.8, q * 1.27, 1.21)), V((0.5, q * 1.22, 1.215))], 0.01, 'rope2', 7)
    m.sheet([[edge(x) + out(x) * 0.004 + V((0, 0, z)) for z in (0.02, 0.085)] for x in np.linspace(0.02, 0.62, 5)], 'chafe', 0.006)

def forward(m):
    # the starboard half of her windscreen, up, and the post it is hinged to
    p, s, u, t = V((11.42, -0.06, 1.7)), V((11.2, -1.11, 1.625)), V((11.262, -0.011, 2.238)), V((11.121, -0.864, 2.215)); c = [s, p, u, t]; e = lambda i, j, k: c[i].lerp(c[j], k); o = [V(v) for v in c]
    h = [c[0].lerp(c[1], 0.075).lerp(c[3], 0.12), c[1].lerp(c[0], 0.075).lerp(c[2], 0.12), c[2].lerp(c[3], 0.085).lerp(c[1], 0.1), c[3].lerp(c[2], 0.085).lerp(c[0], 0.1)]; frame4(m, o, h, 0.035)
    m.slab([s + V((-0.0, -0.01, -0.03)), t + V((0, -0.01, 0)), t + V((-0.05, -0.02, 0.0)), s + V((-0.2, -0.05, -0.02))], (0, 0.02, 0), 'white', 0.004)
    m.slab([(11.46, -0.035, 1.66), (11.27, -0.035, 2.2), (11.19, -0.035, 2.2), (11.16, -0.035, 2.12), (11.17, -0.035, 1.85), (11.12, -0.035, 1.72), (11.02, -0.035, 1.66)], (0, 0.045, 0), 'blue', 0.008)
    m.turned([(-0.06, 0), (-0.055, 0.045), (0.02, 0.055), (0.03, 0.05), (0.031, 0)], (11.33, 0.03, 2.23), (1, 0, 0), 'white', 18); m.tube([(11.33, 0.03, 2.26), (11.29, 0.02, 2.33), (11.24, 0.0, 2.24)], 0.008, 'white', 7)
    # the port half, hinged down over the foredeck, and the lifebuoy under it
    c = [V((11.216, 1.12, 1.606)), V((11.912, 0.944, 1.754)), V((11.97, 0.119, 1.846)), V((11.446, -0.0, 1.735))]; h = [c[0].lerp(c[1], 0.1).lerp(c[3], 0.075), c[1].lerp(c[0], 0.1).lerp(c[2], 0.075), c[2].lerp(c[1], 0.09).lerp(c[3], 0.12), c[3].lerp(c[0], 0.075).lerp(c[2], 0.12)]; frame4(m, c, h, 0.03)
    a, b = c[0], c[1]; m.slab([a + V((0, 0.0, 0.02)), a.lerp(b, 0.62) + V((0, 0, 0.02)), a.lerp(b, 0.3) + V((0, 0.0, -0.05)), a + V((0, 0.0, -0.1))], (0, 0.018, 0), 'white', 0.003)
    lifebuoy(m, (11.95, 0.5, TOP(11.95, 0.5) + 0.045), 0.5, (-0.08, 0.05, 1), 0.27, 0.045)
    # her mast, raked, with the scanner, the aerials and a small lamp
    f, t = V((11.69, 0.0, 1.68)), V((11.469, 0.024, 2.957)); M = lambda z: f.lerp(t, (z - f.z) / (t.z - f.z)); m.tube([f, t], 0.031, 'galv', 14); m.box((t.x - 0.05, t.x + 0.05), (-0.03, 0.08), (2.93, 2.99), 'dark', 0.01); m.turned([(0, 0.09), (0.012, 0.09), (0.016, 0.045), (0.03, 0.04)], f - V((0, 0, 0.02)), (0, 0, 1), 'galv', 18)
    c = V((11.8, 0.003, 2.62)); m.turned([(0, 0.15), (0.03, 0.2), (0.05, 0.232), (0.07, 0.24), (0.15, 0.24), (0.19, 0.225), (0.205, 0.17), (0.21, 0)], c, (0, 0, 1), 'tub', 40); m.beam(M(2.58), c + V((0.05, 0, -0.02)), 0.09, 0.03, 'galv'); m.beam(M(2.42), c + V((0.0, 0, -0.03)), 0.03, 0.02, 'galv')
    for q in (1, -1): m.title([('Raymarine', 0, 1)], c + V((0.06, q * 0.24, 0.085)), (-q, 0, 0), (0, 0, 1), 0.036, 'ink', FONT, 0.2, lay=(0.1, q, 0))
    p = M(2.47); e = V((11.23, 0.0, 2.49)); m.tube([p, e], 0.012, 'galv', 9); m.tube([e + V((0, 0.08, 0)), e + V((0, -0.15, 0))], 0.012, 'galv', 9); a = e + V((0, 0.063, 0)); m.tube([a, a + V((0, 0, 0.09)), a + V((0, 0, 0.2)), a + V((0.0, 0, 0.21)), a + V((0.03, 0, 1.2))], [0.013, 0.013, 0.013, 0.006, 0.003], 'whip', 9); g = e + V((0.02, -0.139, 0)); m.tube([g, g + V((0, 0, 0.09))], 0.012, 'white', 9); m.turned([(0.08, 0.02), (0.085, 0.045), (0.1, 0.047), (0.12, 0.03), (0.125, 0)], g, (0, 0, 1), 'white', 18)
    m.turned([(-0.05, 0.03), (0.04, 0.045), (0.045, 0)], M(1.97) + V((0.09, -0.04, 0)), (1, -0.2, 0), 'dark', 14)
    # the two white samson posts, the port one with a line made fast
    for y, z in ((0.778, 1.835), (-0.8, 1.886)): b0 = TOP(12.14, y); m.box((12.085, 12.195), (y - 0.055, y + 0.055), (b0 - 0.03, z), 'white', 0.012); m.box((12.075, 12.205), (y - 0.065, y + 0.065), (z - 0.03, z + 0.002), 'white', 0.008)
    coil(m, V((12.14, 0.79, TOP(12.14, 0.78) + 0.015)), 0.085, 5, (0, 0.1, 1), 1.1, 'rope2'); coil(m, V((11.55, 1.05, TOP(11.55, 1.05) + 0.02)), 0.13, 4, (0, 0.1, 1), 0.7, 'rope2'); coil(m, V((11.75, -0.78, TOP(11.75, 0.78) + 0.015)), 0.12, 5, (0, -0.1, 1), 1.2, 'rope2')
    # the old roller on the starboard rail, the compass and a plotter at the helm
    m.beam(flip(top(13.32, 0.06), -1) + V((0, 0, 0.012)), flip(top(12.98, 0.07), -1) + V((0, 0, 0.012)), 0.055, 0.04, 'bar')
    z = TOP(11.13, 0.8) + 0.018; m.turned([(0, 0.075), (0.09, 0.075), (0.1, 0.07)], (11.12, 0.82, z), (0, 0, 1), 'white', 24); m.turned([(0.09, 0.074), (0.1, 0.076), (0.15, 0.062), (0.18, 0.035), (0.188, 0)], (11.12, 0.82, z), (0, 0, 1), 'dark', 24); m.box((11.08, 11.14), (0.26, 0.5), (TOP(11.1, 0.4) + 0.03, TOP(11.1, 0.4) + 0.2), 'dark', 0.012); m.box((11.1, 11.13), (0.35, 0.41), (TOP(11.1, 0.4) + 0.01, TOP(11.1, 0.4) + 0.06), 'dark', 0.004)
def frame4(m, c, h, thick, mat='white'):  # a wooden frame of four corners round a clear pane, which is left open
    n = (c[1] - c[0]).cross(c[3] - c[0]).normalized() * thick; cl = lambda q: q + q[:1]; a, b = cl([V(p) for p in c]), cl([V(p) for p in h]); m.sheet([[p + n * 0.5 for p in a], [p + n * 0.5 for p in b], [p - n * 0.5 for p in b], [p - n * 0.5 for p in a], [p + n * 0.5 for p in a]], mat, smooth=False)

def fenders(m):
    tie = lambda e, x, q: m.tube([e, flip(edge(x) + out(x) * 0.012 + V((0, 0, 0.1)), q), flip(top(x, 0.01) + V((0, 0, 0.012)), q), flip(top(x, 0.09) + V((0, 0, 0.014)), q), flip(top(x, 0.17) + V((0, 0, 0.004)), q), flip(top(x, 0.178) + V((0, 0, -0.1)), q)], 0.009, 'line', 7)
    for q, big, slim in ((1, ((12.197, 1.274), (10.901, 1.134), (9.268, 1.006)), ((8.005, 0.98), (6.524, 0.867), (4.626, 0.8), (3.269, 0.828))), (-1, ((12.48, 1.33), (11.32, 1.15), (9.74, 1.06), (8.4, 0.9)), ((4.58, 0.98), (3.4, 0.98), (6.3, 1.0)))):
        for x, z in big: p = at(x, z - 0.03); c = V((x, max(p.y, at(x, z + 0.12).y - 0.03) + 0.15, z - 0.03)); tie(ball(m, flip(c, q), 0.152, (0, -0.06 * q, 1)), x, q)
        for x, z in slim: c = V((x, float(RY(x)) + 0.075, z - 0.02)); tie(long(m, flip(c, q), (0, -0.05 * q, 1), 0.175, 0.105)[0], x, q)
    for x, z in ((9.46, 0.79), (6.91, 0.77), (3.92, 0.71)): c = V((x, float(RY(x)) + 0.06, z)); tie(long(m, flip(c, -1), (0, 0.05, 1), 0.34, 0.1)[0], x, -1)
    for q, x, z, h, r in ((1, 1.235, 0.86, 0.35, 0.125), (1, 0.33, 0.805, 0.42, 0.19), (-1, 1.57, 0.86, 0.32, 0.125), (-1, 0.55, 0.8, 0.42, 0.19)):  # two long ones laid along her at each quarter
        b0, b1 = at(x - h, z), at(x + h, z); d = (b1 - b0).normalized(); c = flip((b0 + b1) / 2 + V((-d.y, d.x, 0)) * (r + 0.02), q); e = long(m, c, flip(d, q), h, r, 'fend2' if r < 0.15 else 'fend'); tie(e[0], min(x + h + 0.1, 1.75), q); tie(e[1], max(0.06, x - h - 0.02), q)

def boat():
    m = Vessel('goldenspray'); hull(m); names(m); well(m); decks(m); forward(m); fenders(m); m.bend(0, lambda p: p + V((0, 0, LIFT))); return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    P_ = K.paints(); return {**P_, 'hull': g((0.76, 0.76, 0.74), 0.3, 0.1, 0.03, (0.45, 0.42, 0.36), 0.24, planks=None), 'white': g((0.77, 0.77, 0.74), 0.3, 0.12, 0.05, (0.45, 0.4, 0.33), 0.28), 'inner': g((0.74, 0.75, 0.74), 0.35, 0.12, 0.05, (0.45, 0.42, 0.36), 0.35), 'blue': g((0.014, 0.215, 0.6), 0.25, 0.14, 0.05, (0.3, 0.42, 0.5), 0.3), 'pale': g((0.19, 0.53, 0.6), 0.25, 0.15, 0.06, (0.4, 0.45, 0.42), 0.4), 'teal': g((0.07, 0.33, 0.42), 0.3, 0.1, 0.05, (0.3, 0.38, 0.38), 0.4), 'boot': g((0.36, 0.012, 0.02), 0.3, 0.2, 0.06, (0.2, 0.1, 0.08), 0.5), 'foul': g((0.018, 0.012, 0.035), 0.3, 0.3, 0.1, (0.1, 0.05, 0.05), 0.6),
        'red2': flat((0.42, 0.02, 0.02), 0.45), 'verdigris': g((0.05, 0.3, 0.22), 0.3, 0.3, 0.1, (0.2, 0.15, 0.08), 0.5), 'boards': lambda p: p.worn(p.mix(p.noise(9, 7, 0.7, (0.2, 1, 0.3)), (0.13, 0.115, 0.1), (0.27, 0.245, 0.21)), 0.85, p.m('MULTIPLY', p.noise(50, 5, 0.7, (0.2, 1, 0.3)), 0.0015), (0.34, 0.31, 0.27), much=0.3), 'cream': g((0.7, 0.67, 0.56), 0.4, 0.2, 0.05, (0.4, 0.35, 0.25), 0.4), 'yellow': flat((0.75, 0.55, 0.05), 0.5), 'fend': g((0.5, 0.485, 0.44), 0.6, 0.25, 0.08, (0.35, 0.32, 0.27), 0.5), 'fend2': g((0.42, 0.37, 0.26), 0.6, 0.3, 0.1, (0.3, 0.26, 0.18), 0.55),
        'coral': g((0.78, 0.14, 0.1), 0.2, 0.3, 0.02, rough=0.45), 'orange': g((0.62, 0.02, 0.025), 0.3, 0.2, 0.04, rough=0.45), 'rope2': rope((0.36, 0.3, 0.2), (0.17, 0.14, 0.09)), 'line': rope((0.3, 0.28, 0.24), (0.12, 0.11, 0.1)), 'galv': L.galv, 'ink': flat((0.02, 0.02, 0.022), 0.5), 'chafe': g((0.05, 0.2, 0.17), 0.6, 0.4, 0.5, (0.25, 0.12, 0.05), 0.7), 'bar': g((0.2, 0.14, 0.09), 0.4, 0.3, 0.2, (0.3, 0.24, 0.16), 0.6)}

# where each photograph was taken from (Simplon's 0380, 0382, 0384, 0385, 0373en and 09-GH-01): eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (0.741, 20.586, 7.768 + LIFT, 5.992, -0.596, 1.96 + LIFT, 7.44, 770.0, 512.0, 0.012), (200, 380, 1300, 740)), ('B', (-5.232, 27.436, 8.508 + LIFT, 6.157, -1.056, 3.529 + LIFT, 7.757, 770.0, 512.0, -0.006), (220, 490, 1280, 860)), ('C', (2.842, 35.771, 7.968 + LIFT, 6.408, -0.233, 3.541 + LIFT, 7.901, 770.0, 512.0, 0.015), (220, 490, 1300, 830)),
    ('D', (-29.27, 47.692, 8.248 + LIFT, 7.392, -2.047, 1.742 + LIFT, 8.749, 770.0, 512.0, 0.0), (130, 370, 1430, 800)), ('E', (-20.328, -7.502, 7.952 + LIFT, 6.701, 0.471, 0.562 + LIFT, 8.385, 770.0, 512.0, 0.002), (200, 30, 1260, 910)), ('F', (55.141, 25.539, 4.603 + LIFT, 6.645, 0.588, 1.005 + LIFT, 8.414, 770.0, 512.0, 0.026), (380, 230, 1040, 650)))
LOOKS = (('nose', (21, -9, 4.5), (9.5, 0, 0.9), 45), ('aft', (-7, -8, 5), (4.5, 0, 0.8), 40), ('well', (1.0, 2.4, 3.6), (7.5, -0.2, 0.6), 24), ('helm', (6.6, 1.3, 3.4), (11.5, 0, 1.3), 32), ('fore', (15.5, 4, 4.8), (11.6, 0, 1.6), 42), ('stern', (4.5, 2.6, 3.2), (0.5, 0, 1.2), 34))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-6.86, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
