# Sea Quest, the glass-bottomed boat that takes a dozen people out from St Mary's quay. "seaquest.py old" bakes her as she was in May 2009, with blue lettering and dolphins; without it she has the plain white lettering of her own website in 2025.
# Three photographs were solved together for where each was taken from and where 30 points of her are: her port side and stern at the quay steps on 13 May 2009 (flickr.com 6339534382, whose own data gives its lens), her port side at sunset
# (seaquestscilly.co.uk/about) and her roof and starboard side from above (islesofscilly-travel.co.uk/experiences/sea-quest). They agree to 2 or 3 cm in length and height. Her own page says 30 feet, and she is made that long, 9.14 m, without the
# plank at her bow; that makes her radar the 50 cm it should be. Her breadth, 3.4 m, is known least well, to about 10 cm. Judged: under water, most of the inside of her, and her stern's new lettering. The telephone number is left off.
# x runs from the stern to the bow, y to port, 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
from crusader import ball, fender
import looks as L
PLAIN = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; OLD = 'old' in sys.argv; F = 0.2; END = 9.05  # the floor
SERIF = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'; SLANT = '/usr/share/fonts/truetype/liberation/LiberationSerif-BoldItalic.ttf'; HAND = '/usr/share/fonts/truetype/liberation/LiberationSans-BoldItalic.ttf'
GY = Curve(*zip((0, 1.58), (1, 1.64), (3.5, 1.68), (4.7, 1.71), (5.5, 1.69), (6.5, 1.6), (7.2, 1.46), (8, 1.1), (8.5, 0.72), (8.85, 0.34), (8.99, 0.15), (9.05, 0))); GZ = Curve(*zip((0, 0.93), (4, 0.93), (5.9, 0.955), (6.7, 0.985), (7.5, 1.015), (8, 1.045), (8.6, 1.095), (9.05, 1.13)))
W = lambda p: (Curve(*zip(*p)), p[-1][0])
LEVELS = [(*W([(0, 0.02), (7, 0.02), (7.5, 0)]), lambda x: -0.42 - 0.03 * x + 0.052 * max(0, x - 5.6) ** 2), (*W([(0, 1.38), (3, 1.42), (4.5, 1.33), (5.5, 1.05), (6.5, 0.55), (7.2, 0.2), (7.62, 0)]), lambda x: -0.2 + 0.005 * x), (*W([(0, 1.5), (3, 1.55), (4.5, 1.5), (5.5, 1.3), (6.5, 0.85), (7.3, 0.36), (7.86, 0)]), lambda x: 0.0),
    (*W([(0, 1.545), (3, 1.62), (4.5, 1.62), (5.5, 1.5), (6.5, 1.2), (7.5, 0.64), (8.1, 0.27), (8.47, 0)]), lambda x: 0.5), (GY, END, lambda x: float(GZ(min(x, END))) - 0.02)]
def shell(s, t):  # s: along her, 0 to 1; t: 0 keel, 1 chine, 2 the water, 3 half way up, 4 behind the rubber
    i = min(3, int(t)); p = [V((s * e, float(y(s * e)), z(s * e))) for y, e, z in LEVELS[i:i + 2]]; k = t - i; q = p[0].lerp(p[1], k); q.y += (0.03, 0.03, 0.015, 0.02)[i] * math.sin(math.pi * k) * min(1, (1 - s) * 4); q.x += (0.93 - q.z) * 0.15 * max(0, 1 - q.x / 1.5) ** 2; return q
def side(x, z):  # her side at a height above the water
    a, b = 2.0, 4.0
    def at(t):
        lo, hi = 0.0, 1.0
        for _ in range(24): s = (lo + hi) / 2; lo, hi = (s, hi) if shell(s, t).x < x else (lo, s)
        return shell(lo, t)
    for _ in range(22): t = (a + b) / 2; a, b = (t, b) if at(t).z < z else (a, t)
    return at(a)
flip = lambda p, q: V((p[0], p[1] * q, p[2])); S = 1 - (1 - np.linspace(0, 1, 80)) ** 1.7
edge = lambda x: V((x, float(GY(min(max(x, 0), END))), float(GZ(min(max(x, 0), END)))))
def out(x):
    if x >= END - 1e-6: return V((1, 0, 0))
    d = edge(min(END, x + 0.03)) - edge(max(0.0, x - 0.03)); d.z = 0; d.normalize(); return V((-d.y, d.x, 0))
stern = lambda y: -0.03 * (1 - min(1, abs(y) / 1.58) ** 2)
ARC = [(0.93, 3.44), (0.97, 3.5), (1.07, 3.72), (1.2, 3.9), (1.34, 4.07), (1.47, 4.19), (1.6, 4.285), (1.75, 4.32), (1.86, 4.23), (1.94, 4.08), (2.0, 3.87), (2.04, 3.58), (2.07, 3.23)]  # the opening's front edge, (z, x)
arc = lambda z: float(np.interp(z, *zip(*ARC))); WALL = lambda z: 1.2 - (z - 1.36) * 0.2 if z > 1.36 else 1.2
FRONT = lambda z: 6.2 - (z - 1.34) * 0.72
FOOT = Curve(*zip((0, 1.4), (6.2, 1.36), (6.8, 1.34), (7.4, 1.24), (8, 0.98), (8.5, 0.62), (8.85, 0.26), (8.97, 0.1), (9.0, 0))); TOP = Curve(*zip((0, 1.25), (6.2, 1.21), (6.9, 1.17), (7.5, 1.0), (8, 0.78), (8.5, 0.48), (8.8, 0.2), (8.92, 0.07), (8.95, 0.0))); TZ = lambda x: float(np.interp(x, [6, 7, 8, 9.05], [1.27, 1.25, 1.215, 1.19]))

def disc(m, c, n, up, r0, r1, mat, lift=0.0):  # a flat ring, or a disc, on her side
    f = m.on(c, V(up).cross(V(n)), up); m.sheet([[f(r * math.cos(a), r * math.sin(a), 0.003 + lift) for r in (r0, r1)] for a in np.linspace(0, 2 * math.pi, 49)], mat)
def shape(m, p, mat, way):  # a flat outline of any form, filled
    from mathutils.geometry import tessellate_polygon
    bm = bmesh.new(); v = [bm.verts.new(k) for k in p]
    for t in tessellate_polygon([p]):
        try: f = bm.faces.new([v[i] for i in t])
        except ValueError: continue
        f.normal_update()
        if f.normal.dot(V(way)) < 0: f.normal_flip()
    m.take(bm, mat)
def lay(m, pts, q, mat, x0, z0, k, tilt=0.0):  # a flat shape painted on her side: points in metres along her towards the stern and up
    c = [V((x0 - (a * math.cos(tilt) - b * math.sin(tilt)) * k, 0, z0 + (a * math.sin(tilt) + b * math.cos(tilt)) * k)) for a, b in pts]; shape(m, [flip(side(v.x, v.z) + V((0, 0.0035 if mat == 'letter' else 0.005, 0)), q) for v in c], mat, (0, q, 0))
def dolphin():  # her leaping dolphin, drawn in stripes: metres from the middle of its head, along towards the tail and up
    t = np.linspace(0, 1, 14); up = np.stack([Curve([0, 0.45, 0.8, 1], [0.03, 0.244, 0.42, 0.49])(t), Curve([0, 0.45, 0.8, 1], [0.082, 0.02, -0.117, -0.234])(t)], 1); lo = np.stack([Curve([0, 0.45, 0.8, 1], [0.0, 0.166, 0.32, 0.41])(t), Curve([0, 0.45, 0.8, 1], [-0.07, -0.07, -0.146, -0.215])(t)], 1)
    out = [[(0.012 + 0.074 * math.cos(a) * (1.05 if math.cos(a) < 0 else 0.9), 0.006 + 0.076 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)[:-1]]]
    for a, b, n in ((0.0, 0.2, 14), (0.29, 0.47, 14), (0.56, 0.73, 13), (0.81, 1.0, 12)): e = [up[i] * (1 - k) + lo[i] * k for k, order in ((a, range(1, n)), (b, range(n - 1, 0, -1))) for i in order]; out.append([tuple(q) for q in e])
    return out + [[(0.18, 0.066), (0.21, 0.088), (0.26, 0.085), (0.31, 0.055), (0.35, 0.01), (0.3, 0.035), (0.25, 0.052)], [(0.08, -0.09), (0.1, -0.13), (0.14, -0.16), (0.165, -0.163), (0.14, -0.135), (0.12, -0.092)]]
DOLPHIN = dolphin(); EYE = [(-0.012 + 0.02 * math.cos(a), 0.006 + 0.02 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 13)[:-1]]; FISH = [(0, 0), (0.03, 0.014), (0.055, 0.006), (0.08, 0.02), (0.075, -0.018), (0.05, -0.006), (0.025, -0.012)]

def hull(m):
    ts = [0, 0.5, 1]; X = [*np.linspace(0, 8.2, 46), *(8.2 + (END - 0.001 - 8.2) * (1 - (1 - np.linspace(0, 1, 24)[1:]) ** 2))]; R = [(0, -0.075), (0.02, -0.072), (0.034, -0.055), (0.038, -0.035), (0.032, -0.014), (0.016, 0), (-0.004, 0.002)]; LIP = [(-0.002, -0.004), (0.0, 0.012), (-0.012, 0.024), (-0.03, 0.026)]
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f(shell(s, t)) for t in ts] for s in S], 'hull', flip=q > 0); m.sheet([[f(shell(s, t)) for t in (1, 1.33, 1.66, 2, 2.2, 2.4, 2.6, 2.8, 3, 3.25, 3.5, 3.75, 4)] for s in S], 'hull', flip=q > 0)
        for k, mat in ((R, 'black'), (LIP, 'white')):
            n0 = out(END - 0.001); m.sheet([[f(edge(x) + out(x) * o + V((0, 0, z))) for o, z in k] for x in X] + [[f(edge(END) + n0.lerp(V((1, 0, 0)), t).normalized() * o + V((0, 0, z))) for o, z in k] for t in np.linspace(0.2, 1, 5)], mat)
            m.sheet([[flip(edge(0) + V((-math.sin(t), math.cos(t), 0)) * o + V((0, 0, z)), q) for o, z in k] for t in np.linspace(-0.12, math.pi / 2 + 0.12, 9)], mat)
        # the side decks, the raised deck forward of them and its sloping side
        m.sheet([[f((x, y, edge(x).z + 0.022)) for y in np.linspace(max(0, min(float(FOOT(min(x, 9.0))), edge(x).y - 0.02)) - 0.01, max(0.0, edge(x).y - 0.028), 4)] for x in np.linspace(0.02, 8.98, 60)], 'white')
        rows = []
        for u in np.linspace(0, 1, 70):
            r = []
            for k in (0, 0.12, 0.35, 0.6, 0.85, 1): z0 = 0.95 + (1.27 - 0.95) * k; a = arc(z0); x = a + (8.985 - 0.04 * k - a) * u; lo, hi = edge(x).z + 0.018, TZ(x); r.append(f((x, float(FOOT(min(x, 9))) * (1 - k) + float(TOP(min(x, 8.95))) * k + 0.012 * math.sin(math.pi * k), lo + (hi - lo) * k)))
            x = r[-1].x; y = abs(r[-1].y); rows.append(r + [f((x, y * j, TZ(x) + 0.03 * (1 - j * j) + 0.012 * min(1, (1 - j) * 12))) for j in (0.985, 0.95, 0.85, 0.6, 0.3, 0)] if x > 6.0 else r + [f((x, y - 0.012, TZ(x) + 0.008))] + [f((x, y - 0.04, TZ(x) + 0.008))] * 5)
        m.sheet(rows, 'white')
        for x in (0.22, 1.6, 2.5, 3.95, 5.0, 5.45, 7.35, 7.9): p = f(edge(x) + V((0, -0.035, 0.025))); m.tube([p + V((-0.03, 0, 0)), p + V((-0.022, 0, 0.03)), p + V((0.022, 0, 0.03)), p + V((0.03, 0, 0))], 0.006, 'steel', 7)
        p = f((3.93, 1.56, 0.955)); m.box((p.x - 0.06, p.x + 0.06), (p.y - 0.03, p.y + 0.03), (p.z, p.z + 0.012), 'steel', 0.004); [m.turned([(0, 0.02), (0.05, 0.018), (0.06, 0.026), (0.07, 0)], p + V((k, 0, 0.01)), (k, 0, 1), 'steel', 12) for k in (-0.03, 0.03)]
        m.box((2.83, 3.58), sorted((q * 1.44, q * 1.66)), (0.955, 0.966), 'plate', 0.003)  # the step where you board
        p = f((0.16, 1.44, 0.955)); m.turned([(0, 0.05), (0.01, 0.05), (0.014, 0.028), (0.13, 0.028), (0.14, 0.034), (0.15, 0)], p, (0, 0, 1), 'steel', 18)
        n = V((0, q, 0.48)).normalized(); g = m.on(f((4.68, 1.345, 1.075)), (-q, 0, 0), (0, -q * 0.48, 1)); m.slab([g(x, y, 0.004) for x, y in rounded(0.2, 0.1, 0.01)], n * 0.004, 'white', 0); [m.slab([g(k + x, y, 0.012) for x, y in rounded(0.045, 0.075, 0.008)], n * 0.003, 'black', 0) for k in (-0.06, 0, 0.06)]
    lo = [shell(0, t) for t in (0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4)]; m.sheet([[V((p.x + stern(p.y * k) - stern(p.y), p.y * k, p.z)) for k in np.linspace(-1, 1, 19)] for p in lo], 'hull'); ys = np.linspace(-1.58, 1.58, 21)
    for k, mat in ((R, 'black'), (LIP, 'white')): m.sheet([[(stern(y) - o, y, 0.93 + z) for o, z in k] for y in ys], mat)
    m.sheet([[(x, y, 0.953) for x in (0.02, 0.36)] for y in np.linspace(-1.55, 1.55, 9)], 'white'); m.slab([(8.55, -0.14, 1.2), (9.0, -0.15, 1.2), (9.3, -0.11, 1.2), (9.34, 0, 1.2), (9.3, 0.11, 1.2), (9.0, 0.15, 1.2), (8.55, 0.14, 1.2)], (0, 0, 0.06), 'white', 0.014)
    for y in (-0.09, 0.09): m.turned([(0, 0.05), (0.01, 0.05), (0.014, 0.027), (0.14, 0.027), (0.15, 0.033), (0.16, 0)], (8.05, y, 1.25), (0, 0, 1), 'steel', 18)
    m.tube([(8.05, -0.19, 1.34), (8.05, 0.19, 1.34)], 0.013, 'steel', 10); m.box((7.38, 7.48), (0.56, 0.62), (1.25, 1.28), 'steel', 0.006)
    if not OLD: m.box((6.99, 7.09), (0.74, 0.84), (1.25, 1.38), 'weather', 0.008)
    m.slab([(x, 0.03, z) for x, z in ((0.9, -0.4), (1.1, -0.62), (5.5, -0.7), (6.6, -0.58), (7.2, -0.42), (5, -0.5))], (0, -0.06, 0), 'hull', 0.01); m.slab([(0.3, 0.012, -0.35), (0.3, -0.0, -0.72), (0.66, 0.0, -0.72), (0.66, 0.012, -0.35)], (0, -0.024, 0), 'hull', 0.004); m.tube([(1.0, 0, -0.52), (0.72, 0, -0.52)], 0.022, 'steel', 8)
    for i in range(3): a = i * 2 * math.pi / 3; m.slab([V((0.78 + 0.04 * s, 0, -0.52)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.03, 0.02), (-1, 0.13, 0.07), (0, 0.2, 0.02), (1, 0.13, 0.07), (1, 0.03, 0.02))], (0.006, 0, 0), 'bronze', 0.002)

RZ = lambda x, y: 2.075 + 0.085 * (1 - min(1, abs(y) / 1.2) ** 2.2) - 0.02 * soft(x, 5.4, 6.05) + 0.02 * soft(-x, -3.4, -2.6)
ROOF = [(0.28, 1.2), (0.32, 1.24), (1.5, 1.245), (2.6, 1.245), (2.601, 0.86), (3.4, 0.86), (3.401, 1.17), (3.7, 1.1), (4.6, 1.1), (5.45, 1.1), (5.65, 1.06), (5.8, 0.92), (5.92, 0.68), (6.0, 0.4), (6.04, 0.2), (6.05, 0.0)]
def house(m):
    for q in (1, -1):
        P = lambda x, z, o=0.0: flip((x, WALL(z) + o, z), q); zs = [1.265, 1.3, 1.345, 1.36, 1.41, 1.47, 1.54, 1.6, 1.68, 1.75, 1.81, 1.86, 1.9, 1.94, 1.97, 2.0, 2.02, 2.04, 2.07, 2.09]
        for o, mat in ((0.0, 'white'), (-0.045, 'inside')): m.sheet([[P(arc(z) + (FRONT(max(z, 1.34)) - arc(z)) * u, z, o) for z in zs] for u in np.linspace(0, 1, 26)], mat)
        rim = [flip((x, (WALL(z) if z > 1.265 else 1.4 - 0.15 * (z - 0.95) / 0.315), z), q) for z, x in ARC]; m.sheet([[p + V((0.004 * k, -q * 0.05 * k, 0)) for k in (0, 1)] for p in rim], 'white'); m.sheet([[p + V((0.02 * a, q * b, 0)) for a, b in ((-0.4, -0.03), (-0.5, 0.004), (0.2, 0.012), (1.0, 0.008), (1.4, 0))] for p in rim], 'white')
        m.sheet([[(lambda x: flip((x, min(1.36 - 0.12 * max(0, z - 0.95) / 0.3, side(x, min(z, 0.88)).y - 0.05), z), q))(arc(z) + (6.2 - arc(z)) * u) for z in (F, 0.5, 0.95, 1.1, 1.265)] for u in np.linspace(0, 1, 7)], 'inside')
        # the long side window, dark, one end square and the other a sweep
        w = [(6.02, 1.35), (5.48, 1.955), (5.36, 1.95), (5.19, 1.925), (5.02, 1.88), (4.85, 1.815), (4.7, 1.74), (4.57, 1.655), (4.46, 1.575), (4.37, 1.49), (4.31, 1.41), (4.32, 1.385), (4.36, 1.375)]; c = V((5.2, 0, 1.6)); loop = lambda k, o: [P(x + (c.x - x) * k, z + (c.z - z) * k, o) for x, z in w + w[:1]]; m.slab(loop(0.02, 0.003)[:-1], P(0, 1.6, 0.004) - P(0, 1.6), 'glass', 0); m.sheet([loop(k, o) for k, o in ((0.05, 0.007), (0.03, 0.011), (-0.004, 0.011), (-0.016, 0.0))], 'black')
        # the windscreen's outer pane
        a, b, c_, d = V((6.2, 1.2, 1.34)), V((6.6, 0.39, 1.36)), V((6.0, 0.385, 2.05)), V((5.68, 1.07, 2.05)); o = [flip(k, q) for k in (a, b, c_, d)]; h = [flip(k, q) for k in (a.lerp(b, 0.055).lerp(d, 0.07), b.lerp(a, 0.055).lerp(c_, 0.07), c_.lerp(d, 0.06).lerp(b, 0.07), d.lerp(c_, 0.075).lerp(a, 0.07))]; wall(m, o if q > 0 else [o[1], o[0], o[3], o[2]], h if q > 0 else [h[1], h[0], h[3], h[2]], r=0.03, thick=0.03, seal=0.4); m.tube([o[0], o[3]], 0.024, 'white', 10); m.tube([o[1], o[2]], 0.024, 'white', 10)
        m.turned([(0, 0.022), (0.03, 0.03), (0.05, 0.026), (0.06, 0)], P(4.43, 1.965), (0, q, 0.1), 'white', 14); m.turned([(0.045, 0.02), (0.062, 0.016), (0.065, 0)], P(4.43, 1.965), (0, q, 0.1), 'dark', 12)
        # the low step the house stands on, carried round under the windscreen
        ring = [(4.1, 1.2), (5.2, 1.2), (6.16, 1.2), (6.36, 1.15), (6.52, 1.04), (6.64, 0.86), (6.73, 0.62), (6.79, 0.32), (6.81, 0.0)]; ring = [V((*Curve(range(9), ring)(t), 0)) for t in np.linspace(0, 8, 41)]; rows = []
        for i, p in enumerate(ring): t = (ring[min(i + 1, 40)] - ring[max(i - 1, 0)]).normalized() if i < 40 else V((0, -1, 0)); n = V((-t.y, t.x, 0)); rows.append([flip(p + n * k + V((0, 0, z)), q) for k, z in ((0.0, 1.19), (0.086, 1.25), (0.09, 1.262), (0.05, 1.275), (0.022, 1.3), (0.01, 1.34), (-0.004, 1.357), (-0.03, 1.363))] + [flip(p + (V((5.9, 0, 0)) - p) * k + V((0, 0, 1.363)), q) for k in (0.06, 0.12)])
        m.sheet(rows, 'white')
        if not OLD and q > 0:  # on her port side the opening is closed by a clear screen in a frame
            m.sheet([[P(3.44 + 0.1 * k, z, -0.01) for k in (0, 1)] for z in np.linspace(1.0, 2.07, 8)], 'white', 0.03, smooth=False); w2 = [(4.27, 1.78), (4.22, 1.9), (4.05, 1.97), (3.8, 2.01), (3.55, 2.04), (3.55, 1.4), (3.62, 1.36), (3.85, 1.37), (4.0, 1.45), (4.18, 1.62)]; c = V((3.8, 0, 1.72)); lp = lambda k, o: [P(x + (c.x - x) * k, z + (c.z - z) * k, o) for x, z in w2 + w2[:1]]; m.sheet([lp(k, o) for k, o in ((0.0, 0.004), (0.02, 0.012), (-0.02, 0.012), (-0.05, 0.0))], 'white')
            m.sheet([[P(3.5 + (arc(z) - 3.5) * k, z, -0.02) for k in (0, 0.5, 1)] for z in (0.98, 1.1, 1.22, 1.36)], 'white', 0.02); m.turned([(0, 0.045), (0.008, 0.045), (0.01, 0)], flip((3.62, 1.225, 1.24), q), (0, q, 0.2), 'dark', 18)
        else: m.tube([flip((3.5, 1.4, 0.95), q), flip((3.39, 1.13, 2.07), q)], 0.016, 'steel', 10); m.tube([flip((3.46, 1.32, 1.2), q), flip((3.98, 1.24, 1.27), q)], 0.012, 'steel', 8)
        # the posts that hold the after roof, the canvas round her well with a black pad along its top
        for x0, x1 in ((2.69, 2.59), (1.65, 1.58), (0.49, 0.44)): m.tube([flip((x0, 1.37, 0.96), q), flip((x0, 1.35, 1.33), q), flip((x1, 1.2, 2.1), q)], 0.0145, 'steel', 10); m.box((x0 - 0.035, x0 + 0.035), sorted((q * 1.32, q * 1.4)), (1.325, 1.345), 'steel', 0.004)
        can = [(2.76, 1.4), (1.65, 1.395), (0.55, 1.375), (0.3, 1.36), (0.24, 1.3), (0.22, 1.15), (0.22, 0.0)]; can = [V((*Curve(range(7), can)(t), 0)) for t in np.linspace(0, 6, 60)]; m.sheet([[flip(V((p.x, p.y, 0)).lerp(V((1.4, 0, 0)), 0.03 * k) + V((0.004 * math.sin(i * 1.3 + k * 4), 0.004 * math.sin(i * 0.9 + k * 5), 0.945 + 0.33 * k)), q) for k in (0, 0.25, 0.5, 0.75, 1)] for i, p in enumerate(can)], 'canvas', 0.006)
        m.tube([flip(V((p.x, p.y, 0)).lerp(V((1.4, 0, 0)), 0.03) + V((0, 0, 1.295)), q) for p in can[::2] + can[-1:]], 0.027, 'black', 10); m.tube([flip((2.755, 1.395, 0.95), q), flip((2.75, 1.36, 1.29), q)], 0.016, 'canvas', 8)
    b, c = V((6.6, 0.39, 1.36)), V((6.0, 0.385, 2.05)); wall(m, [flip(b, -1), b, c, flip(c, -1)], [(6.55, -0.335, 1.415), (6.55, 0.335, 1.415), (6.05, 0.33, 1.99), (6.05, -0.33, 1.99)], r=0.03, thick=0.03, seal=0.4)
    for y0, y1, z in ((0.1, 0.02, 1.98), (-0.72, -0.62, 1.96)): a = V((6.0 - 0.2 * abs(y0), y0, z)); e = V((6.36 - 0.15 * abs(y1), y1, 1.6)); m.tube([a, e], 0.007, 'black', 6); m.beam(a.lerp(e, 0.45) + V((0.01, 0.02, 0)), a.lerp(e, 1.35) + V((0.012, 0.0, 0)), 0.014, 0.012, 'black')
    # the roof in one piece, cut in on each side over the step where you board
    X = np.unique(np.concatenate([np.linspace(0.3, 6.04, 48), [2.6, 2.601, 3.4, 3.401, 6.05]])); W_ = lambda x: float(np.interp(x, *zip(*ROOF))); J = np.linspace(-1, 1, 15); m.sheet([[(x, W_(x) * j, RZ(x, W_(x) * j)) for j in J] for x in X], 'white'); m.sheet([[(x, W_(x) * j, RZ(x, W_(x) * j) - 0.055) for j in J] for x in X], 'white')
    loop = [(x, W_(x)) for x in X]; 
    for q in (1, -1): m.sheet([[flip((x, y + o, RZ(x, y) - k), q) for o, k in ((0, 0), (0.008, 0.012), (0.01, 0.045), (0.0, 0.058))] for x, y in loop], 'white'); m.sheet([[flip((x, 1.235, RZ(x, 1.235) - k), q) for k in (0.02, 0.1 if x > 0.6 else 0.06)] for x in np.linspace(0.3, 2.6, 12)], 'white', 0.012, smooth=False)
    m.sheet([[(0.297, y, RZ(0.3, y) - k) for k in (-0.002, 0.058)] for y in 1.2 * J], 'white', smooth=False)
    for q in (1, -1):  # grab rails along it
        for x0, x1, y, n in ((3.96, 5.72, 0.94, 3), (0.34, 2.5, 1.12, 4), (2.72, 3.36, 0.8, 2)):
            h = 0.075; m.rail([flip((x0, y, RZ(x0, y)), q), flip((x0, y, RZ(x0, y) + h), q), flip((x1, y, RZ(x1, y) + h), q), flip((x1, y, RZ(x1, y)), q)], 0.0115, 0.03, 'steel'); [m.tube([flip((x, y, RZ(x, y)), q), flip((x, y, RZ(x, y) + h), q)], 0.009, 'steel', 7) for x in np.linspace(x0, x1, n)[1:-1]]; [m.turned([(0, 0.024), (0.006, 0.024), (0.01, 0)], flip((x, y, RZ(x, y)), q), (0, 0, 1), 'steel', 12) for x in np.linspace(x0, x1, n)]

def aloft(m):
    r = lambda x, y: RZ(x, y); z = 2.25
    if OLD:  # in 2009 a scanner had not been fitted: a grey bracket stood where it is, leaning aft
        m.beam((4.86, -0.05, r(4.86, 0)), (4.7, -0.05, 2.52), 0.05, 0.07, 'steel'); m.tube([(4.72, 0.1, r(4.7, 0)), (4.64, 0.1, 2.4), (4.5, 0.14, 3.5)], [0.014, 0.011, 0.004], 'white', 8)
    else:
        m.rail([(4.78, -0.36, z), (5.3, -0.36, z), (5.36, -0.1, z), (5.3, 0.18, z), (4.78, 0.18, z), (4.78, -0.36, z)], 0.012, 0.06, 'steel'); m.sheet([[(x, y, z) for y in (-0.35, 0.17)] for x in (4.79, 5.32)], 'steel', 0.004); [m.tube([(x, y, r(x, y)), (x, y, z)], 0.012, 'steel', 8) for x, y in ((5.22, -0.34), (5.22, 0.16))]
        m.turned([(0, 0.2), (0.01, 0.225), (0.03, 0.24)], (5.12, -0.09, z), (0, 0, 1), 'dark', 40); m.turned([(0.028, 0.24), (0.035, 0.25), (0.13, 0.25), (0.18, 0.243), (0.21, 0.222), (0.232, 0.16), (0.24, 0)], (5.12, -0.09, z), (0, 0, 1), 'tub', 44); m.title([('GARMIN', 0, 1)], (5.12 + 0.25 * 0.8, -0.09 - 0.25 * 0.6, z + 0.07), (0.6, 0.8, 0), (0, 0, 1), 0.036, 'ink', FONT, 0.22, lay=(0.8, -0.6, 0))
        for y0 in (-0.34, 0.2): m.tube([(4.76, y0, r(4.76, y0)), (4.72, y0, 2.35), (4.5, y0 * 0.25 + 0.05, 2.86), (4.47, 0.06, 2.92)], 0.013, 'steel', 10)
        m.box((4.43, 4.51), (0.02, 0.1), (2.88, 2.95), 'dark', 0.008); m.turned([(-0.3, 0.02), (-0.29, 0.04), (-0.25, 0.085), (-0.2, 0.1), (-0.09, 0.1), (-0.085, 0.094), (-0.08, 0.1), (0.08, 0.1), (0.085, 0.094), (0.09, 0.1), (0.2, 0.1), (0.25, 0.085), (0.29, 0.04), (0.3, 0.02)], (4.49, 0.06, 2.55), (0, 0, 1), 'tub', 28); m.tube([(4.49, 0.06, 2.25), (4.5, 0.06, r(4.5, 0))], 0.006, 'line', 6)
        m.tube([(4.8, -0.2, r(4.8, 0.2)), (4.79, -0.2, 2.6), (4.74, -0.2, 3.8)], [0.013, 0.01, 0.004], 'tub', 8)
        m.tube([(5.2, -0.35, 2.2), (5.24, -0.5, r(5.2, 0.5) + 0.012), (5.16, -0.68, r(5.2, 0.7) + 0.012), (5.2, -0.86, r(5.2, 0.86) + 0.012)], 0.009, 'black', 7); m.turned([(0, 0.04), (0.02, 0.035), (0.03, 0)], (5.2, -0.86, r(5.2, 0.86)), (0, 0, 1), 'dark', 14)
        for y in (0.0, 0.08): m.tube([(3.46, y, 2.225), (3.7, y, 2.225), (3.84, y, 2.225), (3.9, y, 2.225), (3.94, y, 2.225)], [0.03, 0.016, 0.013, 0.02, 0.042], 'steel', 14)
        [m.box((x - 0.02, x + 0.02), (0.0, 0.08), (r(x, 0) - 0.005, 2.215), 'steel', 0.005) for x in (3.52, 3.8)]
    m.turned([(0, 0.03), (0.01, 0.03), (0.014, 0.014), (0.09, 0.018), (0.1, 0.035), (0.13, 0.04), (0.15, 0.028), (0.155, 0)], (5.45, -0.18, r(5.45, 0.18)), (0, 0, 1), 'white', 18); m.turned([(0, 0.032), (0.012, 0.032), (0.016, 0.012), (0.05, 0.012), (0.06, 0.032), (0.09, 0.036), (0.115, 0.028), (0.12, 0.022), (0.17, 0.024), (0.18, 0)], (5.69, -0.04, r(5.69, 0)), (0, 0, 1), 'white', 18)
    for q in (1, -1):  # what is lettered on her roof
        g = lambda t, x0, x1, y, h: m.title([(t, 0, 1)], flip(((x0 + x1) / 2, y, r((x0 + x1) / 2, y) + 0.004), q), (-q, 0, 0), (0, -q, 0.1), h, 'ink', SERIF, x1 - x0, lay=(0, 0, 1))
        if not OLD: g('GLASS BOTTOM BOAT', 4.08, 5.6, 0.815, 0.085); g('DAILY TRIPS', 4.3, 5.18, 1.04, 0.075)
    if not OLD:
        for ch, y, w in zip('SEAQUEST', (0.62, 0.48, 0.32, 0.07, -0.13, -0.31, -0.46, -0.6), (0.115, 0.14, 0.17, 0.18, 0.17, 0.135, 0.115, 0.14)): m.title([(ch, 0, 1)], (5.8 - 0.13 * (y / 0.6) ** 2, y, r(5.8, y) + 0.004), (-0.43 * y, -1, 0), (1, -0.43 * y, 0.05), 0.165, 'ink', SERIF, w, lay=(0, 0, 1))  # read looking forward


def lettering(m):
    U = (0, 0, 1)
    for q in (1, -1):
        t = lambda s, x0, x1, z, h, mat, font, tilt=0.12: m.title([(s, 0, 1)], flip(side((x0 + x1) / 2, z), q), (-q, 0, 0), (0, -q * tilt, 1), h, mat, font, abs(x0 - x1), lay=(0, q, 0))
        trunk = lambda s, x0, x1, z, h: m.title([(s, 0, 1)], flip(((x0 + x1) / 2, 1.33, z), q), (-q, 0, 0), (0, -q * 0.45, 1), h, 'ink', HAND, x1 - x0, lay=(0, q, 0.3))
        if OLD:
            t('SEA QUEST', 1.78, 4.86, 0.452, 0.335, 'blue', SLANT); t('SEA QUEST', 1.8, 4.88, 0.46, 0.33, 'pale', SLANT); t('The great  undersea experience', 1.62, 4.29, 0.335, 0.075, 'letter', HAND); trunk('GLASS BOTTOM BOAT', 4.9, 6.83, 1.07, 0.125)
            def f(x, y, o=0.0): p = side(1.15 - x, 0.58 + y); return flip(p + V((0, 0.003 + o, 0)), q)
            for r0, r1, mat, o in ((0.0, 0.245, 'letter', 0), (0.0, 0.158, 'ink', 0.0015)): m.sheet([[f(r * math.cos(a), r * math.sin(a), o) for r in np.linspace(r0, r1, 5)] for a in np.linspace(0, 2 * math.pi, 49)], mat, flip=q < 0)
            for word, a0, a1, in_ in (('ALFRED HICKS', 158, 22, 1), ('GLASS BOTTOM', 202, 338, -1)):  # lettered round its rim
                for i, ch in enumerate(word):
                    a = math.radians(a0 + (a1 - a0) * i / (len(word) - 1)); c_, s_ = math.cos(a), math.sin(a); k = 0.201 - 0.022 * in_
                    if ch != ' ': u = (f(c_ * (k + 0.02), s_ * (k + 0.02)) - f(c_ * k, s_ * k)).normalized() * in_; w = (f(c_ * k + s_ * 0.02 * in_, s_ * k - c_ * 0.02 * in_) - f(c_ * k, s_ * k)).normalized(); m.words(ch, f(c_ * k, s_ * k, 0.002), w if q > 0 else w, u, 0.046, 'ink', wide=1.0)
            tower = [(-0.055, -0.115), (0.055, -0.115), (0.034, 0.03), (0.046, 0.035), (0.046, 0.05), (0.03, 0.05), (0.03, 0.09), (0, 0.13), (-0.03, 0.09), (-0.03, 0.05), (-0.046, 0.05), (-0.046, 0.035), (-0.034, 0.03)]; shape(m, [f(x, y, 0.003) for x, y in tower], 'letter', (0, q, 0)); [shape(m, [f(k * 0.062, -0.07, 0.003), f(k * 0.13, -0.07, 0.003), f(k * 0.105, -0.105, 0.003), f(k * 0.064, -0.105, 0.003)], 'letter', (0, q, 0)) for k in (-1, 1)]
            [lay(m, d, q, 'letter', 3.14, 0.225, 1.0) for d in DOLPHIN]; lay(m, EYE, q, 'ink', 3.14, 0.225, 1.0); [lay(m, FISH, q, 'letter', x, z, 1.0) for x, z in ((2.74, 0.2), (2.6, 0.215), (2.61, 0.12))]
            bub = [(2.42, 0.19, 0.012), (2.33, 0.175, 0.015), (2.24, 0.185, 0.02), (2.14, 0.175, 0.02), (2.03, 0.18, 0.026), (1.9, 0.17, 0.032), (1.77, 0.175, 0.036), (1.63, 0.175, 0.042), (1.5, 0.135, 0.055), (1.4, 0.19, 0.066), (1.19, 0.18, 0.076), (1.2, 0.085, 0.056), (0.96, 0.15, 0.09), (0.88, 0.235, 0.05), (0.98, 0.065, 0.075), (0.735, 0.13, 0.11), (0.47, 0.135, 0.14)]
            for x, z, a in bub: lay(m, [(a * math.cos(t), 0.55 * a * math.sin(t) * (1 if a > 0.03 else 0.8)) for t in np.linspace(0, 2 * math.pi, 17)[:-1]], q, 'letter', x, z, 0.93, -0.35)
            c = flip((4.21, 1.33, 1.115), q); n = (0, q, 0.45); up = (0, -q * 0.45, 1); [disc(m, c, n, up, a, b, mat, 0.012 + k) for a, b, mat, k in ((0, 0.155, 'mist', 0), (0, 0.112, 'slate', 0.002))]; f = m.on(c, V(up).cross(V(n)), up); m.slab([f(x, y, 0.018) for x, y in ((-0.135, -0.036), (0.135, -0.036), (0.135, 0.036), (-0.135, 0.036))], V(n).normalized() * 0.001, 'letter', 0); m.words('SCILLY', f(0, -0.022, 0.02), V(up).cross(V(n)), up, 0.044, 'slate', wide=1.25)
        else: t('SEA QUEST', 4.36, 6.1, 0.432, 0.33, 'letter', PLAIN); t('GLASS BOTTOM BOAT', 4.62, 5.86, 0.305, 0.125, 'letter', PLAIN)
    X = shell(0, 3.4).x
    if OLD:
        m.title([('SEA QUEST', 0, 1)], (X - 0.03, 0.05, 0.655), (0, -1, 0), (-0.15, 0, 1), 0.15, 'blue', SLANT, 2.15, lay=(-1, 0, 0)); m.title([('The great  undersea experience', 0, 1)], (X - 0.03, 0.05, 0.49), (0, -1, 0), (-0.15, 0, 1), 0.06, 'letter', HAND, 2.3, lay=(-1, 0, 0))
        for s in (1, -1):  # two of the same dolphins, head to head
            for d, mat, o in [(d, 'letter', 0.004) for d in DOLPHIN] + [(EYE, 'ink', 0.006)]: shape(m, [V((0.15 * (0.93 - z) + stern(y) - o, y, z)) for y, z in ((s * (0.14 + a * 1.7), 0.31 + b * 1.5) for a, b in d)], mat, (-1, 0, 0))
    else: m.title([('SEA QUEST', 0, 1)], (X - 0.03, 0.0, 0.54), (0, -1, 0), (-0.15, 0, 1), 0.23, 'letter', PLAIN, 1.6, lay=(-1, 0, 0))

def aboard(m):
    m.sheet([[(x, y, F) for y in (-w, -0.5, 0.5, w)] for x, w in ((0.2, 1.42), (0.95, 1.42), (2.75, 1.42), (4.5, 1.4), (5.3, 1.25), (5.8, 1.0), (6.2, 0.75))], 'sole', face=lambda i, j: 'water' if i == 1 and j == 1 else 'sole')  # the glass is under the middle of her well
    for q in (1, -1): m.sheet([[flip((x, 1.4, z), q) for z in (F, 0.96)] for x in (0.2, 3.5)], 'inside'); [m.sheet([[flip((x, 1.36 - 0.1 * i - k, 0.62), q) for k in (0, 0.092)] for x in (0.3, 2.65)], 'bench', 0.024, smooth=False) for i in range(4)]; m.sheet([[flip((x, 0.98, z), q) for z in (F, 0.6)] for x in (0.3, 2.65)], 'inside', 0.015, smooth=False)
    m.sheet([[(0.24, y, z) for z in (F, 0.96)] for y in (-1.4, 1.4)], 'inside'); [m.box((0.26 + 0.1 * i, 0.352 + 0.1 * i), (-0.96, 0.96), (0.61, 0.635), 'bench', 0.004) for i in range(4)]
    m.sheet([[(x, y * 0.5, z) for x, y in ((0.95, -1), (2.75, -1), (2.75, 1), (0.95, 1), (0.95, -1))] for z in (F + 0.12, F)], 'inside', 0.02, smooth=False)
    h = 0.92; m.rail([(0.98, -0.52, h), (2.72, -0.52, h), (2.72, 0.52, h), (0.98, 0.52, h), (0.98, -0.52, h)], 0.016, 0.03, 'steel'); [m.tube([(x, y, F), (x, y, h)], 0.015, 'steel', 9) for x in (0.98, 1.85, 2.72) for y in (-0.52, 0.52)]; [m.tube([(x, y, h), (x, y * 0.9, 2.1)], 0.014, 'steel', 9) for x in (0.98, 2.72) for y in (-0.52, 0.52)]
    # her wheel and dash, seats, a locker of lifejackets
    m.sheet([[(x, y, z) for y in (-1.12, 1.12)] for x, z in ((5.62, 1.24), (5.7, 1.3), (6.5, 1.34))], 'dash'); m.sheet([[(5.62, y, z) for y in (-1.15, 1.15)] for z in (F, 1.24)], 'inside'); m.box((5.95, 6.2), (0.12, 0.42), (1.3, 1.46), 'bench', 0.01); m.box((5.94, 6.19), (0.13, 0.41), (1.45, 1.47), 'dash', 0.004); m.turned([(0, 0.05), (0.02, 0.05), (0.03, 0.035), (0.05, 0)], (6.05, 0.27, 1.47), (0, 0, 1), 'dark', 18)
    c = V((5.5, 0.38, 1.22)); m.tube([c + V((0.1 * math.cos(t), 0.21 * math.sin(t), 0.19 * math.cos(t))) for t in np.linspace(0, 2 * math.pi, 30)], 0.012, 'steel', 8); [m.tube([c, c + V((0.1 * math.cos(t), 0.21 * math.sin(t), 0.19 * math.cos(t)))], 0.008, 'steel', 6) for t in (0, 2.1, 4.2)]; m.tube([c, (5.63, 0.38, 1.16)], 0.02, 'steel', 8)
    for y in (-0.62, 0.38): m.turned([(0, 0.16), (0.02, 0.16), (0.04, 0.04), (0.5, 0.04)], (4.95, y, F), (0, 0, 1), 'steel', 18); m.box((4.74, 5.16), (y - 0.22, y + 0.22), (0.7, 0.8), 'seat', 0.04); m.box((4.7, 4.79), (y - 0.21, y + 0.21), (0.8, 1.35), 'seat', 0.04)
    m.box((4.4, 5.6), (-1.18, -0.92), (F, 0.95), 'bench', 0.02)
    # the life raft, strapped down on her stern
    y0, y1 = (-0.96, 0.6) if OLD else (-0.42, 0.95)
    if OLD: m.box((-0.03, 0.42), (y0, y1), (0.99, 1.44), 'tub', 0.07); m.box((-0.03, 0.42), (y0 - 0.02, y1 + 0.02), (0.95, 0.99), 'steel', 0.006); [m.rail([(-0.045, y, 0.97), (-0.045, y, 1.45), (0.435, y, 1.45), (0.435, y, 0.97)], 0.01, 0.07, 'black') for y in (-0.7, 0.33)]
    else:
        L_ = (y1 - y0) / 2; m.turned([(-L_, 0), (-L_ + 0.01, 0.12), (-L_ + 0.05, 0.2), (-L_ + 0.1, 0.215), (-0.03, 0.22), (-0.025, 0.235), (0.025, 0.235), (0.03, 0.22), (L_ - 0.1, 0.215), (L_ - 0.05, 0.2), (L_ - 0.01, 0.12), (L_, 0)], (0.12, (y0 + y1) / 2, 1.23), (0, 1, 0), 'tub', 36); m.box((0.0, 0.26), (y0 + 0.1, y1 - 0.1), (0.95, 1.03), 'steel', 0.01)
        for y in (-0.05, 0.58): m.tube([(0.12 + 0.226 * math.cos(t), y, 1.23 + 0.226 * math.sin(t)) for t in np.linspace(-0.6, math.pi + 0.6, 24)], 0.01, 'green', 6)
    for q in (1, -1):
        rope = lambda x, z: [flip((x, side(x, 0.8).y + 0.05, 0.9), q), flip((x, edge(x).y - 0.01, edge(x).z + 0.03), q)]
        if OLD: [ball(m, flip((x, side(x, z).y + 0.15, z), q), 0.13, 'tub', (0, 0, 1), rope(x, z)) for x, z in ((7.47, 0.78), (5.17, 0.66), (0.28, 0.68))]
        else:
            for x, z in ((7.28, 0.86), (5.22, 0.82), (0.52, 0.77)): d = side(x + 0.15, z) - side(x - 0.15, z); a = V(flip(d, q)).normalized(); c = flip((x, side(x, z).y + 0.095, z), q); m.turned([(-0.25, 0.015), (-0.24, 0.05), (-0.2, 0.082), (-0.14, 0.09), (0.14, 0.09), (0.2, 0.082), (0.24, 0.05), (0.25, 0.015)], c, a, 'rubber', 22); [m.tube([c + a * k, flip((x + k * d.normalized().x, edge(x + k).y + 0.03, edge(x).z - 0.02), q), flip((x + k, edge(x + k).y - 0.02, edge(x).z + 0.03), q)], 0.006, 'line', 6) for k in (-0.22, 0.22)]
            for x, z, r in ((7.02, 0.52, 0.15), (3.9, 0.52, 0.09)): m.turned([(-r, 0)] + [(-r * math.cos(t), r * math.sin(t)) for t in np.linspace(0.15, 2.3, 14)] + [(r * 1.1, r * 0.3), (r * 1.5, r * 0.14), (r * 1.52, 0)], flip((x, side(x, z).y + r + 0.01, z), q), (0, 0, 1), 'rubber', 26); m.tube([flip((x, side(x, z).y + r, z + r * 1.4), q), *rope(x, z)], 0.006, 'line', 6)

def seaquest():
    m = Vessel('seaquest-old' if OLD else 'seaquest'); hull(m); house(m); aloft(m); lettering(m); aboard(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; m.cut('hull', lambda p: p.z + 0.02, lambda p: p.z + 0.055)
    def body(p):  # black, a thin white line at the water and red below
        a, b, c = g((0.012, 0.013, 0.015), 0.25, 0.12, 0.05, (0.2, 0.22, 0.22), 0.25)(p), g((0.6, 0.6, 0.57), 0.4, 0.2, 0.05, (0.3, 0.25, 0.2), 0.4)(p), g((0.3, 0.02, 0.018), 0.4, 0.5, 0.2, (0.08, 0.06, 0.05), 0.75)(p); z = p.sep[2]; u, v = p.ramp(z, -0.058, -0.052), p.ramp(z, -0.023, -0.017); return p.mix(v, p.mix(u, c[0], b[0]), a[0]), p.lerp(v, p.lerp(u, c[1], b[1]), a[1]), 0.0, p.lerp(v, p.lerp(u, c[3], b[3]), a[3])
    mat = lambda c: (lambda p: p.worn(p.mix(p.m('MULTIPLY', p.ramp(p.noise(3, 8, 0.7), 0.45, 0.8), 0.35), c, tuple(k * 1.3 for k in c)), 0.85, p.m('MULTIPLY', p.noise(220, 2), 0.0012), (0.5, 0.5, 0.46), much=0.12)); lineof = lambda c: (lambda p: (p.mix(p.noise(30, 3), c, tuple(k * 0.6 for k in c)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    return m.done({'hull': body, 'white': g((0.76, 0.76, 0.72), 0.35, 0.15, 0.03, (0.45, 0.4, 0.33), 0.3), 'inside': flat((0.42, 0.42, 0.4), 0.6), 'dash': flat((0.2, 0.23, 0.245), 0.7), 'sole': mat((0.16, 0.17, 0.18)), 'plate': mat((0.09, 0.1, 0.105)), 'water': flat((0.012, 0.035, 0.04), 0.06), 'black': flat((0.014, 0.014, 0.015), 0.5), 'rubber': g((0.02, 0.02, 0.021), 0.3, 0.4, 0.06, (0.1, 0.1, 0.1), 0.5), 'dark': flat((0.025, 0.027, 0.03), 0.5), 'frame': flat((0.02, 0.022, 0.025), 0.4), 'steel': L.steel, 'bronze': flat((0.35, 0.2, 0.07), 0.4, 0.8),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.008, 0.009, 0.011), (0.022, 0.025, 0.028)), 0.05, 0.0, 0.0), 'tub': g((0.78, 0.79, 0.77), 0.25, 0.15, 0.03, rough=0.3), 'letter': flat((0.62, 0.65, 0.65) if OLD else (0.78, 0.79, 0.77), 0.4), 'blue': flat((0.08, 0.36, 0.66), 0.35), 'pale': flat((0.3, 0.52, 0.64), 0.35), 'mist': flat((0.5, 0.55, 0.6), 0.4), 'slate': flat((0.06, 0.09, 0.13), 0.4), 'ink': flat((0.018, 0.02, 0.025), 0.4), 'canvas': L.cloth((0.72, 0.72, 0.68)), 'seat': L.cloth((0.2, 0.21, 0.22)), 'navy': flat((0.012, 0.018, 0.09), 0.5), 'green': flat((0.03, 0.2, 0.08), 0.7), 'line': lineof((0.5, 0.48, 0.42)),
        'bench': lambda p: p.worn(p.mix(p.noise(6, 8, 0.7, (0.12, 1, 1)), (0.3, 0.13, 0.03), (0.48, 0.24, 0.07)), 0.35, p.m('MULTIPLY', p.noise(30, 6, 0.7, (0.1, 1, 1)), 0.001), (0.3, 0.2, 0.12), much=0.2), 'weather': lambda p: p.worn(p.mix(p.noise(9, 8, 0.7), (0.12, 0.11, 0.1), (0.24, 0.22, 0.2)), 0.8, p.m('MULTIPLY', p.noise(60, 6), 0.0015), (0.3, 0.28, 0.25), much=0.35)})

# where each photograph was taken from (eye, a point it looks at, log of the focal length, centre and tilt, in its own pixels), and the part of it drawn. A is 2009; B and C have her new lettering or roof
SHOTS = (('A', (-7.4997, 20.6147, 2.1836, 4.4936, -1.0774, 2.0446, 7.8301, 546.0, 409.5, 0.0065), (70, 380, 1030, 690)), ('B', (4.7282, 12.0242, 2.0766, 0.0746, -3.2816, 1.4985, 6.9608, 1133.0, 849.5, -0.0287), (300, 620, 1290, 1040)), ('C', (8.3483, -3.0681, 5.3066, 4.6992, -0.4005, 0.7316, 7.195, 821.7, 446.7, 0.0461), (180, 0, 1543, 810)))
if __name__ == '__main__':
    o = seaquest(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (4.6, 20, 3), (4.6, 0, 1.2), 50), ('port', (15, 10, 4.5), (5, 0, 1.1), 45), ('aft', (-6, 6, 3.6), (3.5, 0, 1.0), 42), ('nose', (13.5, -6, 4.5), (6.5, 0, 1.3), 45)):
            if n in sys.argv: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-4.57, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
