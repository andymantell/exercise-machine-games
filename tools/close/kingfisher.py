# Kingfisher of St Mary's (1995), 49 ft by Kingfisher Boats, Falmouth: a sister to Sapphire (k50.py) with a wheelhouse, a deep white lining and a landing platform of her own. From four of Ian Boyle's photographs of
# 22 July 2008 (simplonpc.co.uk/Scilly2008.html), of her port bow, starboard bow, port quarter and starboard side, solved together: windows, roof, posts, flaps and paint lines agree mostly to a pixel or two, 1 to 2 cm. The hull starts as Sapphire's;
# her rail, step and white line were then followed in all four, and her stem comes down about 30 cm further aft than Sapphire's. She measures 14.97 m over her rubbers. Judged, for no photograph looks down into her: the deck and benches in her well;
# also what is under water, and most of the inside of her wheelhouse. x runs from the stern to the bow, y to port, z up from the water as she lay at her mooring.
import k50 as K
from k50 import *
SANS = '/usr/share/fonts/truetype/crosextra/Carlito-BoldItalic.ttf'
FOOT, WHITE, STEP, RAIL = 2, 3, 4.5, 6
KNU = ([(0, 2.21), (1, 2.233), (2.4, 2.286), (4, 2.338), (5.5, 2.355), (7, 2.357), (8.5, 2.35), (9.8, 2.286), (11, 2.112), (12, 1.854), (12.8, 1.466), (13.4, 1.043), (13.8, 0.72), (14.1, 0.42), (14.29, 0.0)],
    [(0, 0.98), (1, 0.945), (2.4, 0.932), (4, 0.952), (5.5, 1.0), (7, 1.066), (8.5, 1.133), (9.8, 1.225), (11, 1.36), (12, 1.489), (12.8, 1.586), (13.8, 1.697), (14.29, 1.747)])
STEPS = Curve((0, 7.5, 9, 10.5, 12, 13.5, 14.29), (0, 0, 0.018, 0.027, 0.029, 0.03, 0.03))
side = lambda q: ([(x + (q * 0.03 if y == 0 else 0), y + (q * float(STEPS(x)) if y else 0)) for x, y in KNU[0]], [(x + (q * 0.03 if x > 14.2 else 0), z + 0.006 * q) for x, z in KNU[1]])
LEVELS = [([(0, 0.05), (12.2, 0.05), (13.1, 0.0)], [(0, -0.52), (3, -0.7), (9, -0.82), (12, -0.76), (13.1, -0.45)]),
    ([(0, 1.55), (3, 1.8), (6, 1.76), (8.5, 1.4), (10.5, 0.92), (12, 0.44), (13, 0.1), (13.38, 0.0)], [(0, -0.24), (5, -0.35), (10, -0.36), (13.38, -0.24)]),
    ([(0, 2.04), (1, 2.132), (2.4, 2.239), (4, 2.299), (5.5, 2.295), (7, 2.241), (8.5, 2.121), (9.8, 1.884), (11, 1.552), (12, 1.126), (12.8, 0.653), (13.3, 0.27), (13.57, 0.0)], [(0, 0.057), (2.4, 0.085), (5.5, 0.12), (8.5, 0.154), (11, 0.192), (12.8, 0.234), (13.57, 0.254)]),
    ([(0, 2.103), (1, 2.168), (2.4, 2.251), (4, 2.304), (5.5, 2.306), (7, 2.275), (8.5, 2.188), (9.8, 1.982), (11, 1.687), (12, 1.281), (12.8, 0.8), (13.4, 0.33), (13.68, 0.0)], [(0, 0.174), (2.4, 0.214), (5.5, 0.27), (8.5, 0.32), (11, 0.375), (12.8, 0.44), (13.68, 0.481)]),
    side(-1), side(1),
    ([(0, 2.2), (1, 2.235), (2.4, 2.28), (4, 2.325), (5.5, 2.355), (7, 2.372), (8.5, 2.35), (9.8, 2.325), (11, 2.3), (12, 2.225), (12.8, 2.06), (13.4, 1.807), (13.8, 1.563), (14.15, 1.24), (14.4, 0.93), (14.58, 0.62), (14.68, 0.32), (14.72, 0.0)],
     [(0, 1.624), (1, 1.634), (2.4, 1.64), (4, 1.638), (5.5, 1.666), (7, 1.718), (8.5, 1.816), (9.8, 1.936), (11, 2.079), (12, 2.217), (12.8, 2.34), (13.8, 2.485), (14.72, 2.625)])]
K.shape(LEVELS)
F, SIDE, FORE = 0.74, 1.5, 1.72  # her decks: the well, the way past the wheelhouse, and the bow. The first from her open drain, the others judged
FLAPS = [9.33, 7.85, 6.36, 5.43, 4.44, 2.99, 1.53]

def strip(m, prof, mat, q, a=0, b=None): m.sheet([[flip(p + n * o + V((0, 0, z)), q) for o, z in prof] for p, n in list(zip(K.RIM, K.NOR))[a:b]], mat, flip=q > 0)
ROUND = [(-0.02, -0.19)] + [(0.03 + 0.075 * math.cos(a), -0.1 + 0.088 * math.sin(a)) for a in np.linspace(-1.5, 1.5, 9)] + [(-0.02, -0.012)]
GUN = 0.27  # how broad the flat top of her side is
sz = lambda x: 0.3 + 0.0172 * x
def hull(m):
    bands = (('boot', (0, 0.5, 1, 1.5, 2)), ('line', (2, 2.5, 3)), ('sky', (3, 3.02, 3.25, 3.5, 3.75, 4)), ('blue', (4, 4.5, 5, 5.03, 5.25, 5.5, 5.75, 6)))
    for q in (1, -1):
        f = lambda p: flip(p, q)
        for mat, ts in bands: m.sheet([[f(shell(s, t)) for t in ts] for s in S], mat, flip=q > 0)
        strip(m, ROUND, 'rubber', q)
        for x in np.arange(0.35, 14.5, 0.33): p, n = edge(x), out(x); m.turned([(0, 0.013), (0.002, 0.009), (0.0025, 0)], f(p + n * 0.1045 + V((0, 0, -0.1))), f(n), 'dark', 7)
        for x in (6.42, 9.6, 11.54): p, n = edge(x), out(x); m.tube([f(p + n * (0.032 + 0.075 * math.cos(a)) + V((0, 0, -0.1 + 0.089 * math.sin(a)))) for a in np.linspace(-1.5, 1.5, 8)], 0.004, 'dark', 5)
        # the lower strake, with a rounded end
        xs = np.linspace(0.16, 10.85, 60); prof = [(-0.01, -0.08)] + [(0.01 + 0.06 * math.cos(a), 0.072 * math.sin(a)) for a in np.linspace(-1.4, 1.4, 8)] + [(-0.01, 0.08)]
        m.sheet([[f(at(x, sz(x)) + V((0, o, z))) for o, z in prof] for x in xs], 'rubber', flip=q > 0); e = at(10.85, sz(10.85)); d = (at(10.95, sz(10.95)) - at(10.75, sz(10.75))).normalized(); m.turned([(-0.03, 0.082), (0.06, 0.082), (0.13, 0.07), (0.175, 0.04), (0.19, 0.0)], f(e + V((0, -0.01, 0))), f(d), 'rubber', 18)
        [m.turned([(0, 0.012), (0.002, 0.008), (0.0025, 0)], f(at(x, sz(x)) + V((0, 0.07, 0))), (0, q, 0), 'dark', 7) for x in np.arange(0.4, 10.8, 0.36)]
        skin = lambda x, z, o=0.0: f(at(x, z) + V((0, o, 0)))
        for i, x in enumerate(FLAPS):  # where the well drains: a hinged flap over each hole. One is tied open to port
            z0 = 0.64 + 0.0102 * x; z1 = z0 + 0.3; c = [skin(x, z0), skin(x - 0.375, z0), skin(x - 0.375, z1), skin(x, z1)]
            if i == 2 and q > 0:
                z0 += 0.05; n = 10; m.sheet([[skin(a, z, 0.003) for a in (x, x - 0.27)] for z in (z0, z0 + 0.225)], 'gap', flip=True); m.sheet([[skin(a, z, 0.005) for a in np.linspace(x - 0.01, x - 0.26, 4)] for z in (z0, z0 + 0.19)], 'tan', flip=True); [m.box((a - 0.035, a + 0.035), sorted((q * (at(a, z1).y - 0.005), q * (at(a, z1).y + 0.02))), (z1 - 0.04, z1 - 0.01), 'dark', 0.005) for a in (x + 0.01, x - 0.27)]
            else:
                m.slab([p + V((0, q * 0.002, 0)) for p in c], (0, q * 0.007, 0), 'flap', 0.003); [m.box((a - 0.03, a + 0.03), sorted((q * (at(a, z1).y - 0.005), q * (at(a, z1).y + 0.018))), (z1 - 0.012, z1 + 0.016), 'flap', 0.005) for a in (x - 0.07, x - 0.3)]
        for a, b, z in ((6.34, 5.57, 1.163), (11.475, 10.71, 1.45)):  # the seams of the gates in her side
            zz = lambda x: z + (0.012 if a > 8 else 0) * (x - b); up = lambda x: float(K.HULL[6][1](x)) - 0.17
            for path in ([(a, zz(a) + (up(a) - zz(a)) * t) for t in np.linspace(0, 1, 7)], [(b, zz(b) + (up(b) - zz(b)) * t) for t in np.linspace(0, 1, 7)], [(b + (a - b) * t, zz(b + (a - b) * t)) for t in np.linspace(0, 1, 7)]): m.tube([skin(x, h, 0.001) for x, h in path], 0.006, 'seam', 5)
        # the hole her mooring rope goes through, high on the bow, in an oval of worn metal
        if q > 0: continue
        o = at(14.4, 2.2); a = (at(14.5, 2.215) - at(14.3, 2.185)).normalized(); u = (at(14.4, 2.3) - at(14.4, 2.1)).normalized(); n = a.cross(u).normalized(); n = n * (1 if n.y > 0 else -1); u = n.cross(a) * (1 if n.cross(a).z > 0 else -1); oval = lambda w, h, k: [f(o + a * ((w - h) * (1 if math.cos(t) > 0 else -1) + h * math.cos(t)) + u * (h * math.sin(t)) + n * (k + 0.012)) for t in np.linspace(0, 2 * math.pi, 33)]
        m.sheet([oval(0.2, 0.115, -0.015), oval(0.2, 0.115, 0.012), oval(0.19, 0.105, 0.018), oval(0.145, 0.068, 0.018), oval(0.135, 0.06, 0.0), oval(0.135, 0.06, -0.06)], 'worn', flip=q < 0); m.slab(oval(0.137, 0.062, -0.004)[:-1], f(n * 0.002), 'white', 0); [m.turned([(0, 0.01), (0.004, 0.006), (0.005, 0)], f(o + a * x + u * z + n * 0.018), f(n), 'steel', 8) for x, z in ((0.17, 0), (-0.17, 0), (0.08, 0.088), (-0.08, 0.088), (0.08, -0.088), (-0.08, -0.088))]
    # her stern: the same bands of paint, the rubber carried round the top, strips up both sides of each corner, and a strake along the foot
    for mat, ts in bands: o = [shell(0, t) for t in ts]; m.slab([(p.x - 0.003, p.y, p.z) for p in o[::-1]] + [(p.x - 0.003, -p.y, p.z) for p in o], (0.05, 0, 0), mat, 0.002)
    ys = np.linspace(-2.2, 2.2, 25); m.sheet([[(-x, y, 1.624 + z) for x, z in ROUND] for y in ys], 'rubber'); tx = lambda z: 0.13 * (1.65 - z)
    m.sheet([[(tx(0.3) - o, y, 0.3 + z) for o, z in prof] for y in np.linspace(-2.13, 2.13, 9)], 'rubber')
    for q in (1, -1):
        m.turned([(-0.188, 0.0), (-0.186, 0.05), (-0.14, 0.095), (-0.1, 0.104), (-0.06, 0.095), (-0.014, 0.05), (-0.012, 0)], (0.0, q * 2.2, 1.624), (0, 0, 1), 'rubber', 20)
        zs = np.linspace(0.24, 1.5, 12); bead = lambda c, d, w=0.05: [c * 1.0 + d[0] * (w * math.sin(a)) + d[1] * (0.055 * math.cos(a)) for a in np.linspace(-1.57, 1.57, 9)]
        m.sheet([bead(flip(at(0.16 + tx(z), z), q), (V((1, 0, 0)), V((0, q, 0)))) for z in zs], 'rubber', flip=q < 0); m.sheet([bead(V((tx(z), q * (at(0.02 + tx(z), z).y - 0.12), z)), (V((0, 1, 0)), V((-1, 0, 0)))) for z in zs], 'rubber')
    m.box((0.35, 3.6), (-0.03, 0.03), (-0.9, -0.5), 'boot', 0.01); m.box((-0.02, 0.32), (-0.025, 0.025), (-0.85, -0.12), 'boot', 0.01); m.turned([(0, 0.05), (0.18, 0.05), (0.24, 0.02)], (0.62, 0, -0.54), (-1, 0, 0), 'bronze', 14)
    for k in range(4): a = k * math.pi / 2; m.slab([(0.52 + 0.05 * dx, math.cos(a) * r - math.sin(a) * w, -0.54 + math.sin(a) * r + math.cos(a) * w) for r, w, dx in ((0.05, -0.03, 0), (0.16, -0.12, 1), (0.3, -0.1, 1), (0.33, 0.0, 0), (0.28, 0.1, -1), (0.14, 0.09, -1), (0.05, 0.03, 0))], (0.012, 0, 0), 'bronze', 0.002)
    # the hood over her stem: two cheeks and a block between them
    for y in (0.075, -0.095): m.slab([(14.5, y, 2.6), (14.56, y, 2.655), (14.7, y, 2.76), (14.77, y, 2.795), (14.83, y, 2.785), (14.86, y, 2.74), (14.86, y, 2.6), (14.82, y, 2.48), (14.72, y, 2.44)], (0, 0.02, 0), 'blue', 0.006)
    m.box((14.66, 14.86), (-0.075, 0.075), (2.46, 2.66), 'post', 0.01); m.turned([(-0.075, 0.05), (-0.04, 0.03), (0.04, 0.03), (0.075, 0.05)], (14.76, 0, 2.7), (0, 1, 0), 'steel', 16)

def well(m):
    # all one white moulding: a broad flat rail, a deep side, and a raised deck across the stern
    foot = lambda x: F if x < 10.05 else SIDE if x < 12.3 else FORE; A = 0.86; inn = lambda x: edge(x) - out(x) * GUN * min(1, max(0.35, (15.2 - x) / 2.2))
    def low(x):
        c = x if x < 13.2 else 13.2 + (x - 13.2) * 0.55; b = at(c, max(foot(x), 0.75)); p = inn(x); return V((p.x if x < 13.2 else c - 0.1 * (x - 13.2), min(p.y - 0.02, b.y - 0.12) if x < 13.2 else max(0.0, b.y - 0.12 - 0.06 * (x - 13.2)), foot(x)))
    xs = np.r_[np.sort(np.r_[np.linspace(A, 12, 44), 10.049, 10.051, 12.299, 12.301]), np.linspace(12.4, 14.3, 16)]
    for q in (1, -1):
        f = lambda p: flip(p, q); strip(m, [(0.012, -0.03), (0.018, -0.004), (0.008, 0.012), (-0.02, 0.016)], 'white', q)
        m.sheet([[f(edge(x) - out(x) * 0.02 + V((0, 0, 0.016))), f(inn(x) + out(x) * 0.02 + V((0, 0, 0.016))), f(inn(x) + V((0, 0, 0.004))), f(inn(x) - out(x) * 0.008 + V((0, 0, -0.03)))] + [f(inn(x).lerp(low(x), k) + V((0, 0, -0.03 * (1 - k))) - out(x) * 0.008) for k in (0.25, 0.5, 0.75, 1)] for x in xs], 'white', flip=q < 0)
        for x in np.arange(1.25, 9.6, 0.76): p = edge(x) - out(x) * 0.09 + V((0, 0, 0.016)); m.tube([f(p + V((0.028 * math.cos(a), 0, 0.032 * math.sin(a)))) for a in np.linspace(0, math.pi, 9)], 0.005, 'steel', 6)
        for x in (0.3, 5.46, 10.52, 11.6):  # posts to tie up to: a square of worn oak with a waist
            p = f(edge(x) - out(x) * 0.15); h = {0.3: 0.27, 5.46: 0.23, 10.52: 0.25, 11.6: 0.27}[x]; m.sheet([[p + V((s * w, t * w, z)) for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))] for w, z in ((0.05, -0.05), (0.047, h * 0.55), (0.055, h * 0.72), (0.056, h * 0.93), (0.05, h), (0.0, h + 0.004))], 'oak', smooth=False, flip=False)
        m.box((10.0, 10.1), sorted((q * 1.0, q * (inn(10.05).y))), (F, SIDE), 'white', 0.01)
        # a bench down each side of the well, judged
        a, b = 1.0, 9.75; m.sheet([[f(V((x, low(x).y - o, z))) for o, z in ((0.0, 1.16), (0.42, 1.16), (0.45, 1.145), (0.45, 1.11), (0.4, 1.09), (0.4, F))] for x in np.linspace(a, b, 24)], 'white', flip=q < 0)
    m.box((10.06, 10.12), (-1.03, 1.03), (F, SIDE - 0.004), 'white', 0.006); m.box((10.0, 10.3), (-0.9, 0.95), (1.42, SIDE + 0.002), 'white', 0.01)
    e = [inn(14.3).lerp(low(14.3), k) for k in np.linspace(0, 1, 6)]; m.sheet([[(p.x, p.y * k, p.z) for k in np.linspace(-1, 1, 5)] for p in e], 'white'); m.sheet([[(x, (edge(x).y - 0.015) * k, edge(x).z + 0.012) for k in np.linspace(-1, 1, 7)] for x in np.linspace(14.26, K.END - 0.002, 9)], 'white')
    X = np.linspace(A, 10.06, 24); m.sheet([[(x, low(x).y * k, F) for k in np.linspace(-1, 1, 7)] for x in X], 'sole')
    m.sheet([[(x, low(x).y * k, SIDE) for k in np.linspace(-1, 1, 7)] for x in np.linspace(10.06, 12.298, 8)], 'white'); m.sheet([[(12.3, min(low(12.31).y, low(12.29).y) * k, z) for k in (-1, 0, 1)] for z in (SIDE, FORE)], 'white'); m.sheet([[(low(x).x, low(x).y * k, FORE) for k in np.linspace(-1, 1, 7)] for x in np.linspace(12.301, 14.3, 14)], 'white')
    # the deck across her stern, grey underfoot, and its white edges
    B = 0.03; m.sheet([[(x, (edge(x).y - 0.02) * k, 1.645) for k in np.linspace(-1, 1, 7)] for x in (B, 0.4, A)], 'grey'); m.sheet([[(-0.012, y, 1.6), (-0.016, y, 1.645), (0.0, y, 1.652), (0.09, y, 1.652), (0.095, y, 1.644)] for y in np.linspace(-2.2, 2.2, 5)], 'white', flip=True); m.sheet([[(A - 0.06, y, 1.644), (A - 0.05, y, 1.662), (A, y, 1.662), (A + 0.02, y, 1.64), (A + 0.06, y, F)] for y in np.linspace(-1.98, 1.98, 9)], 'white')
    m.sheet([[(A + o, y, z) for o, z in ((0.05, 1.16), (0.45, 1.16), (0.48, 1.145), (0.48, 1.11), (0.43, 1.09), (0.43, F))] for y in np.linspace(-1.7, 1.7, 5)], 'white')
    m.box((5.9, 8.2), (-0.62, 0.62), (F, 1.14), 'white', 0.03); m.box((5.86, 8.24), (-0.66, 0.66), (1.12, 1.165), 'white', 0.02)  # the engine's box, judged
    # hatches forward, and the box before her wheelhouse with two lifebuoys on it
    m.box((12.1, 12.62), (-0.5, 0.95), (FORE, 2.13), 'white', 0.025); [lifebuoy(m, (12.42, -0.05, z), t) for z, t in ((2.2, 0.3), (2.31, 1.1))]
    for q in (1, -1):  # rope on the posts amidships
        p = flip(edge(5.46) - out(5.46) * 0.15, q); [m.tube([p + V(((0.15 + 0.016 * i) * math.cos(a) * (1.0 + 0.25 * math.cos(a + i)), q * (-0.07 - 0.018 * i) + 0.02 * math.sin(2 * a + i), -0.0 + (0.13 + 0.01 * i) * math.sin(a) + 0.02 * (i % 3))) for a in np.linspace(0, 2 * math.pi, 26)], 0.013, 'manila', 7) for i in range(6 if q > 0 else 4)]
    c = V((0.62, -1.75, 1.67)); [m.tube([c + V(((0.24 - 0.02 * (i % 4)) * math.cos(a), (0.19 - 0.02 * (i % 4)) * math.sin(a), 0.022 * (i // 4) + 0.004 * math.sin(3 * a + i))) for a in np.linspace(0, 2 * math.pi, 26)], 0.013, 'manila', 7) for i in range(10)]
    lifebuoy(m, (0.42, 0.12, 1.7), 0.4)
    # a green hose and a crate in the way past the wheelhouse, to port
    m.tube([(11.55, 1.42, 2.0), (11.52, 1.42, 2.14), (11.42, 1.43, 2.19), (11.25, 1.44, 2.2), (11.0, 1.46, 2.15), (10.69, 1.5, 2.09), (10.4, 1.48, 2.02), (10.15, 1.45, 1.9), (9.95, 1.4, 1.62)], 0.022, 'hose2', 10); m.box((10.75, 11.4), (1.35, 1.75), (SIDE, 2.02), 'crate', 0.02); m.box((10.8, 11.35), (1.4, 1.7), (2.0, 2.06), 'white', 0.015)

# her wheelhouse. Corners in plan at a height, port side: after end, side to front, and where the front's three panes meet; the walls lean out to the roof
def corner(i, z): k = z - 2.6; return [V((10.225 + 0.045 * k, 1.155 + 0.155 * k, z)), V((11.965 + 0.05 * k, 1.17 + 0.135 * k, z)), V((12.19 + 0.175 * k, 0.438 + 0.01 * k, z))][i]
LO, HI, FT = 2.5, 3.33, 1.45; TRAY = 3.4
EAVE = [(9.51, 1.348, 3.268), (12.2, 1.341, 3.305), (12.36, 0.7, 3.316), (12.41, 0.0, 3.32)]; CROWN = [(9.53, 1.27, 3.375), (12.0, 1.075, 3.528), (12.09, 0.55, 3.568), (12.12, 0.0, 3.583)]
ARCH = lambda y: 0.14 * (1 - (y / 1.35) ** 2)  # her roof is rounded, as its after edge shows
def house(m, q):
    f = lambda p: flip(p, q); turn = lambda c: [f(p) for p in (c if q > 0 else [c[1], c[0], c[3], c[2]])]
    def P(x, z): a, b = corner(0, z), corner(1, z); return a.lerp(b, (x - a.x) / (b.x - a.x))
    # port side seen from outside: the bow is on the left
    W = [[(11.738, 2.63), (11.229, 2.62), (11.209, 3.195), (11.83, 3.2)], [(11.066, 2.618), (10.476, 2.604), (10.467, 3.172), (11.069, 3.191)]]
    for (x0, x1), w in zip(((None, (11.145, 11.139)), ((11.145, 11.139), None)), W):
        a0, a1 = (corner(1, LO), corner(1, HI)) if x0 is None else (P(x0[0], LO), P(x0[1], HI)); b0, b1 = (corner(0, LO), corner(0, HI)) if x1 is None else (P(x1[0], LO), P(x1[1], HI)); wall(m, turn([a0, b0, b1, a1]), turn([P(*c) for c in w]), r=0.1, thick=0.05, seal=1.7)
    F1 = lambda k, z: corner(2, z).lerp(corner(1, z), k); a = corner(2, 2.6); spot = lambda p: F1((V(p).y - corner(2, p[2]).y) / (corner(1, p[2]).y - corner(2, p[2]).y), p[2])
    wall(m, turn([corner(2, LO), corner(1, LO), corner(1, HI), corner(2, HI)]), turn([spot((0, 0.504, 2.628)), spot((0, 1.066, 2.632)), spot((0, 1.128, 3.182)), spot((0, 0.512, 3.182))]), r=0.1, thick=0.05, seal=1.7)
    m.sheet([[f(corner(1, z).lerp(corner(0, z), k)) for z in (FT, LO)] for k in np.linspace(0, 1, 5)], 'white', smooth=False); m.sheet([[f(corner(2, z).lerp(corner(1, z), k)) for z in (FT, LO)] for k in (0, 1)], 'white', smooth=False)
    for i, r in ((1, 0.02), (0, 0.014)): m.tube([f(corner(i, z) - V((0.006, 0.006 , 0))) for z in (FT, HI)], r, 'white', 10)
    c = P(11.12, 2.47); m.words('KINGFISHER', f(c + V((0, 0.003, -0.02))), (-q, 0, 0), (0, q * 0.15, 1), 0.045, 'ink2', wide=1.35); p = f(c + V((0.0, 0.004, 0.075))); m.slab([p + V((-q * dx, 0, dz)) for dx, dz in ((-0.035, 0.045), (0.0, 0.03), (0.03, -0.01), (0.025, -0.03), (-0.01, 0.0))], (0, q * 0.002, 0), 'ink2', 0)
    # the roof: a lip, a sloping face, and the tray inside it
    e, k = [f(V(p)) for p in EAVE], [f(V(p)) for p in CROWN]; dn = V((0, 0, -0.04)); m.sheet([[p + dn, p, r] for p, r in zip(e, k)], 'roof', smooth=False); inn = [r + V((-0.05 if i else 0.0, -q * 0.045 if i < 2 else 0, 0)) for i, r in enumerate(k)]; low = [V((r.x - (0.02 if i else 0), r.y * 0.98, TRAY + ARCH(r.y) * 0.45 - 0.05)) for i, r in enumerate(inn)]; m.sheet([[a, b, c] for a, b, c in zip(k, inn, low)], 'roof', smooth=False)
    ys = [0, 0.4, 0.8, 1.0, 1.2]; tray = lambda y: TRAY + ARCH(y) * 0.45 - 0.05; m.sheet([[V((x, q * y * (1.0 if x < 11 else 0.86), tray(y))) for y in ys] for x in (9.54, 11.0, 11.94)], 'roof'); m.sheet([[V((x, q * y, 3.262 + (0.04 if x > 11 else 0) + ARCH(y) * 0.8 * (1 if x < 10.4 else 0.35))) for y in (0, 0.45, 0.9, 1.33)] for x in (9.515, 10.3, 12.18)], 'under', flip=True); m.sheet([[p + dn, V((12.1, p.y * 0.95, p.z - 0.035))] for p in e[1:]], 'under', smooth=False)
    m.sheet([[V((9.51 - 0.004, y * q, 3.228 + ARCH(y))), V((9.51, y * q, 3.27 + ARCH(y))), V((9.53, y * q * 0.96, 3.375 + ARCH(y))), V((9.57, y * q * 0.955, 3.375 + ARCH(y))), V((9.575, y * q * 0.95, tray(y * 0.93)))] for y in np.linspace(0, 1.348, 9)], 'roof')
    # lamps under the after edge, a loudhailer beside them, aerials, and the lamps that show red and green
    p = V((9.68, q * 1.02, 3.18)); m.turned([(-0.08, 0.05), (-0.03, 0.085), (0.04, 0.1), (0.045, 0.1), (0.03, 0.07), (0.0, 0.0)], (9.86, q * 1.16, 3.13), (1, 0, 0), 'dark', 24); m.box((p.x - 0.13, p.x + 0.1), (p.y - 0.13, p.y + 0.13), (3.11, 3.24), 'tub2', 0.03); m.turned([(-0.05, 0.03), (0, 0.075), (0.05, 0.08), (0.055, 0.07), (0.05, 0)], (9.56, q * 0.45, 3.26), (-1, 0, -0.5), 'dark', 18); m.tube([(9.6, q * 0.45, 3.28), (9.62, q * 0.45, 3.38)], 0.012, 'dark', 8)
    b = V((9.8, q * 1.24, 3.38)); m.turned([(-0.03, 0.03), (0.02, 0.028), (0.03, 0.016), (0.09, 0.02), (0.14, 0.014)], b, (0, 0, 1), 'tub', 12); m.tube([b + V((0, 0, 0.1)), b + V((-0.02, 0, 1.0)), b + V((-0.05, 0, 2.55))], [0.013, 0.01, 0.005], 'whip', 8)
    m.box((11.43, 11.6), (q * 1.12 - 0.05, q * 1.12 + 0.05), (3.48, 3.64), 'oak2', 0.008); m.box((11.5, 11.59), sorted((q * 1.16, q * 1.2)), (3.5, 3.62), 'dark', 0.006); m.turned([(0, 0.035), (0.025, 0.033), (0.035, 0)], (11.55, q * 1.198, 3.56), (0.4, q, 0), 'red' if q > 0 else 'green', 14)

def wheelhouse(m):
    for q in (1, -1): house(m, q)
    X = lambda y, z: V((corner(2, z).x, y, z)); e = lambda z: corner(2, z).y; wall(m, [X(-e(LO), LO), X(e(LO), LO), X(e(HI), HI), X(-e(HI), HI)], [X(-0.372, 2.627), X(0.372, 2.627), X(0.364, 3.174), X(-0.364, 3.174)], r=0.1, thick=0.05, seal=1.7); m.sheet([[X(s * e(z), z) for z in (FT, LO)] for s in (-1, 1)], 'white', smooth=False)
    # her name across the front of the roof, on a pale blue board
    s = (V(CROWN[3]) - V(EAVE[3])).normalized(); tree = m.wall(); c = V((12.265, 0, 3.452)); n = V((s.z, 0, -s.x)); lay = lambda y, h: (lambda o: (tree.ray_cast(o + n * 0.5, -n)[0] or o))(c + V((0, y, 0)) + s * h)
    m.sheet([[lay(y, h) + n * 0.007 for h in np.linspace(-0.085, 0.085, 4)] for y in np.linspace(-1.08, 1.08, 41)], 'board'); m.title([('KINGFISHER  of  ST. MARYS', 0, 1)], c - s * 0.055 + n * 0.009, (0, 1, 0), s, 0.112, 'letter2', SANS, 2.04, lay=tuple(n)); m.sheet([[lay(0.385, h) + n * 0.01, lay(0.391, h) + n * 0.01] for h in (-0.085, 0, 0.085)], 'red')
    # the back wall: brown framed glass to port, a doorway, a brown window to starboard over a white door with a slot of glass
    B = lambda y, z: V((10.225 + 0.045 * (z - 2.6), y, z)); w = lambda y0, y1, z0, z1, mat='white', o=0.0, d=0.03: m.slab([B(y0, z0) + V((o, 0, 0)), B(y1, z0) + V((o, 0, 0)), B(y1, z1) + V((o, 0, 0)), B(y0, z1) + V((o, 0, 0))], (d, 0, 0), mat, 0.003)
    for q in (1, -1): m.slab([B(q * 0.98 if q > 0 else -0.84, FT), B(q * corner(0, FT).y, FT), B(q * corner(0, 3.36).y, 3.36), B(q * 0.98 if q > 0 else -0.84, 3.4)], (0.04, 0, 0), 'white', 0.004)
    w(-0.9, 1.0, 3.26, 3.42); w(0.52, 0.98, FT, 2.55); frame(m, [B(0.92, 2.6) - V((0.012, 0, 0)), B(0.58, 2.6) - V((0.012, 0, 0)), B(0.58, 3.2) - V((0.012, 0, 0)), B(0.92, 3.2) - V((0.012, 0, 0))], 0.05)
    for y0, y1, z0, z1 in ((0.94, 1.0, FT, 3.27), (0.46, 0.54, FT, 3.27), (0.46, 1.0, 3.21, 3.27), (0.46, 1.0, 2.52, 2.59), (-0.12, -0.05, FT, 3.27), (-0.86, -0.8, 2.66, 3.27), (-0.86, -0.05, 3.2, 3.27), (-0.86, -0.05, 2.66, 2.73)): w(y0, y1, z0, z1, 'door', -0.012, 0.05)
    frame(m, [B(-0.14, 2.75) - V((0.014, 0, 0)), B(-0.78, 2.75) - V((0.014, 0, 0)), B(-0.78, 3.19) - V((0.014, 0, 0)), B(-0.14, 3.19) - V((0.014, 0, 0))], 0.06)
    w(-0.86, -0.12, FT, 2.68, 'white', -0.02, 0.045); frame(m, [B(-0.42, 1.98) - V((0.026, 0, 0)), B(-0.68, 1.98) - V((0.026, 0, 0)), B(-0.68, 2.5) - V((0.026, 0, 0)), B(-0.42, 2.5) - V((0.026, 0, 0))], 0.1); m.tube([B(-0.19, 2.42) - V((0.03, 0, 0)), B(-0.19, 2.42) - V((0.07, 0, 0)), B(-0.19, 2.3) - V((0.07, 0, 0)), B(-0.19, 2.3) - V((0.03, 0, 0))], 0.01, 'steel', 8)
    m.tube([(10.12, 1.2, 1.52), (10.12, 1.2, 2.1), (10.16, 1.17, 2.2), (10.22, 1.13, 2.22)], 0.016, 'steel', 10); m.box((10.0, 10.5), (-0.1, 0.5), (F, 1.12), 'white', 0.02)  # a grab rail; the step up to her door
    # inside: floor, lining, dash, wheel, a seat
    m.box((10.27, 11.95), (-1.0, 1.0), (1.3, 1.34), 'sole', 0); m.box((11.55, 11.93), (-1.02, 1.02), (2.2, 2.5), 'dash', 0.05); [m.sheet([[(x, q * 0.94, z) for z in (1.34, 2.5)] for x in (10.28, 11.9)], 'inside') for q in (1, -1)]; m.sheet([[(11.9, y, z) for y in (-0.94, 0.94)] for z in (1.34, 2.3)], 'inside')
    m.box((11.62, 11.7), (-0.05, 0.4), (2.5, 2.72), 'dark', 0.015); c = V((11.5, -0.42, 2.35)); m.tube([c + V((0.05 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 29)], 0.014, 'dark', 8); [m.tube([c, c + V((0.05 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a)))], 0.008, 'steel', 6) for a in (0.5, 2.6, 4.7)]
    m.tube([(10.95, -0.42, 1.34), (10.95, -0.42, 1.98)], 0.04, 'steel', 12); m.box((10.73, 11.17), (-0.64, -0.2), (1.98, 2.08), 'dark', 0.04); m.box((10.7, 10.79), (-0.63, -0.21), (2.08, 2.6), 'dark', 0.035)

def aloft(m):
    # a radar on a post, and the leaning mast behind it with two lamps
    m.tube([(11.82, 0, 3.45), (11.82, 0, 3.83)], 0.045, 'grey2', 14); r = V((11.82, 0, 3.82)); m.turned([(0, 0.2), (0.012, 0.25), (0.05, 0.285)], r, (0, 0, 1), 'navy', 44); m.turned([(0.045, 0.285), (0.055, 0.293), (0.15, 0.285), (0.22, 0.275), (0.245, 0.25), (0.255, 0.15), (0.26, 0)], r, (0, 0, 1), 'tub', 44)
    for a0 in (1.2, -0.25, -1.7, 2.9):
        n0 = len(m.parts); m.words('FURUNO', (0, 0, 0), (1, 0, 0), (0, 0, 1), 0.045, 'navy', wide=1.5)
        for me in m.parts[n0:]:
            for v in me.vertices: a = a0 + v.co.x / 0.29; rr = 0.291 - v.co.y * 0.4 - (v.co.z + 0.05) * 0.06; v.co = r + V((rr * math.cos(a), rr * math.sin(a), 0.115 + v.co.z))
    m.tube([(11.52, 0, 3.43), (11.467, 0, 3.785), (11.36, 0, 4.34)], [0.035, 0.035, 0.03], 'grey2', 12); m.beam((11.48, 0, 3.72), (11.8, 0, 3.8), 0.05, 0.03, 'grey2'); m.beam((11.2, 0, 4.34), (11.46, 0, 4.34), 0.03, 0.02, 'grey2'); m.beam((11.4, 0, 4.12), (11.62, 0, 4.12), 0.04, 0.012, 'steel')
    for x in (11.2, 11.457): m.turned([(-0.05, 0.03), (-0.045, 0.045), (0.05, 0.045), (0.06, 0.03), (0.06, 0)], (x, 0.02 if x < 11.3 else -0.02, 4.41), (0, 0, 1), 'dark', 16); m.tube([(x, 0, 4.34), (x, 0.0, 4.37)], 0.012, 'steel', 8)
    m.turned([(0, 0.03), (0.01, 0.03), (0.02, 0.02), (0.1, 0.022), (0.115, 0.055), (0.135, 0.056), (0.15, 0.04), (0.155, 0)], (11.6, 0.02, 4.12), (0, 0, 1), 'tub', 20); m.tube([(11.35, 0, 4.34), (11.33, 0, 4.9)], 0.007, 'dark', 6); m.tube([(11.43, 0.04, 3.95), (11.5, 0.07, 3.86), (11.46, 0.05, 3.7)], 0.008, 'dark', 6)
    c = V((12.03, -1.0, 3.76)); m.turned([(-0.1, 0.03), (-0.08, 0.07), (-0.02, 0.1), (0.03, 0.105), (0.035, 0.09)], c, (1, 0, 0.05), 'steel', 26); m.turned([(0.03, 0.09), (0.028, 0.0)], c, (1, 0, 0.05), 'slate', 26); m.turned([(-0.22, 0.09), (-0.2, 0.08), (-0.15, 0.03), (-0.1, 0.03)], c, (0, 0, 1), 'dark', 16)  # searchlight
    m.tube([(11.95, 1.14, 3.52), (11.93, 1.14, 4.05)], 0.028, 'tub', 12); m.turned([(0, 0.06), (0.01, 0.055), (0.015, 0.03)], (11.95, 1.14, 3.515), (0, 0, 1), 'tub', 16)
    a, b = V((11.0, 0.93, 3.5)), V((11.36, 0.98, 3.52)); d = (b - a).normalized(); m.turned([(-0.05, 0.03), (-0.03, 0.055), (0.0, 0.055), (0.03, 0.03), (0.1, 0.022), (0.24, 0.032), (0.33, 0.055), (0.37, 0.085), (0.38, 0.1), (0.385, 0.1), (0.375, 0.08), (0.33, 0.04), (0.3, 0.0)], a, d, 'bone', 26); [m.box((c.x - 0.03, c.x + 0.03), (c.y - 0.03, c.y + 0.03), (3.4, 3.48), 'white', 0.008) for c in (a, a.lerp(b, 0.35))]
    m.beam((10.9, 0.55, 3.47), (12.0, 0.65, 3.6), 0.02, 0.02, 'grey2'); m.box((10.75, 10.95), (0.35, 0.5), (3.4, 3.56), 'oak2', 0.01)
    # two orange floats stacked to starboard, line looped round them, and a life raft in its white case to port
    x0, x1, y0, y1 = 9.65, 10.83, -1.1, -0.36
    for z in (3.4, 3.585):
        m.box((x0, x1), (y0, y1), (z, z + 0.18), 'orange', 0.045, steps=3); m.box((x0 - 0.006, x1 + 0.006), (y0 - 0.006, y1 + 0.006), (z + 0.08, z + 0.095), 'orange', 0.004)
        for y, s in ((y0 - 0.002, -1), (y1 + 0.002, 1)): [m.box((a - 0.12, a + 0.12), sorted((y, y + s * 0.003)), (z + 0.105, z + 0.145), 'tape', 0) for a in (x0 + 0.16, x1 - 0.16)]; [m.turned([(0, 0.025), (0.015, 0.022), (0.018, 0)], (a, y, z + 0.12), (0, s, 0), 'dark', 10) for a in (x0 + 0.36, x1 - 0.36)]; m.tube([(x0 + (x1 - x0) * t, y + s * 0.012, z + 0.115 - 0.07 * abs(math.sin(t * 3 * math.pi))) for t in np.linspace(0.02, 0.98, 31)], 0.008, 'manila', 6)
        for x, s in ((x0, -1), (x1, 1)): m.tube([(x + s * 0.012, y0 + (y1 - y0) * t, z + 0.12 - 0.07 * abs(math.sin(t * 2 * math.pi))) for t in np.linspace(0.02, 0.98, 21)], 0.008, 'manila', 6); [m.turned([(0, 0.025), (0.015, 0.022), (0.018, 0)], (x, y0 + (y1 - y0) * t, z + 0.12), (s, 0, 0), 'dark', 10) for t in (0.02, 0.5, 0.98)]
    x0, x1, y0, y1 = 9.7, 10.21, 0.22, 0.98; m.box((x0 - 0.04, x1 + 0.03), (y0 - 0.06, y1 + 0.08), (3.36, 3.435), 'oak2', 0.008); m.box((x0, x1), (y0, y1), (3.435, 3.58), 'tub', 0.05, steps=3); m.box((x0, x1), (y0, y1), (3.55, 3.7), 'tub', 0.07, steps=4); m.box((x0 - 0.006, x1 + 0.006), (y0 - 0.006, y1 + 0.006), (3.555, 3.57), 'dark', 0.004)
    m.sheet([[V((x, 0.58 + k, z)) for k in (-0.02, 0.02)] for x, z in ((x0 - 0.008, 3.44), (x0 - 0.008, 3.64), (x0 + 0.05, 3.706), (x1 - 0.05, 3.706), (x1 + 0.008, 3.64), (x1 + 0.008, 3.44))], 'dark', 0.004, smooth=False); m.box((10.21, 10.25), (0.52, 0.64), (3.5, 3.6), 'dark', 0.01)

def platform(m):  # what her divers and dogs come aboard by: a shelf on her stern with rails, a ladder up over the side, and what was stowed on it that day
    z, x0, x1, w = 0.5, -1.08, 0.06, 1.85; m.box((x0, x1), (-w, w), (z - 0.055, z), 'steel2', 0.008); m.box((x0 + 0.03, x1), (-w + 0.03, w - 0.03), (z, z + 0.006), 'grey', 0)
    for y in (-1.3, 1.3): m.beam((x0 + 0.25, y, z - 0.06), (0.17, y, 0.03), 0.04, 0.04, 'dark'); m.beam((x0 + 0.6, y, z - 0.06), (0.17, y, 0.03), 0.03, 0.03, 'dark')
    a = lambda y, h, o=0.04: V((x0 + o, y, h)); t, mid = 1.5, 0.98
    m.rail([(0.0, w - 0.04, t), a(w - 0.04, t), a(0.55, t + 0.02), a(0.52, z)], 0.017, 0.1, 'steel'); m.rail([(0.0, w - 0.04, mid), a(w - 0.04, mid), a(0.53, mid)], 0.013, 0.08, 'steel'); m.rail([a(-0.95, z), a(-0.95, t + 0.1), a(-w + 0.04, t + 0.1), (0.0, -w + 0.04, t + 0.08)], 0.017, 0.12, 'steel'); m.rail([a(-0.95, mid), a(-w + 0.04, mid), (0.0, -w + 0.04, mid)], 0.013, 0.08, 'steel')
    for p, h in ((a(w - 0.04, 0), t), (V((-0.08, w - 0.04, 0)), t), (a(-w + 0.04, 0), t + 0.1), (V((-0.08, -w + 0.04, 0)), t + 0.08)): m.tube([V((p.x, p.y, z)), V((p.x, p.y, h))], 0.015, 'steel', 10)
    for y in (1.5, 1.04): m.rail([(0.42, y, 1.645), (0.36, y, 1.95), (-0.17, y, 1.98), (-0.24, y, 1.7), (-0.24, y, z)], 0.019, 0.17, 'steel')
    for h in (0.75, 1.03, 1.31, 1.59): m.tube([(-0.24, 1.5, h), (-0.24, 1.04, h)], 0.013, 'steel', 9)
    def tub(x, y, z0, l, w, h, mat, lid=None): n = len(m.parts); m.box((x - l / 2, x + l / 2), (y - w / 2, y + w / 2), (z0, z0 + h), mat, 0.02); m.box((x - l / 2 - 0.02, x + l / 2 + 0.02), (y - w / 2 - 0.02, y + w / 2 + 0.02), (z0 + h - 0.04, z0 + h), lid or mat, 0.01)
    tub(-0.45, 0.1, z + 0.006, 0.4, 0.62, 0.32, 'crimson'); [tub(-0.5, -1.05, z + 0.006 + h, 0.62, 0.8, 0.24, a, b) for h, a, b in ((0.0, 'crimson', 'slate2'), (0.25, 'tub2', 'tub2'), (0.5, 'crimson', 'slate2'), (0.75, 'slate2', 'slate2'))]
    m.turned([(0, 0.13), (0.01, 0.14), (0.3, 0.16), (0.32, 0.17), (0.335, 0.17), (0.335, 0)], (-0.93, -1.2, z + 0.006), (0, 0, 1), 'tub', 24); m.turned([(0, 0.12), (0.01, 0.13), (0.2, 0.15), (0.23, 0.165), (0.24, 0.16), (0.2, 0.13), (0.02, 0.11), (0.02, 0)], (-0.5, -0.42, z + 0.34), (0, 0, 1), 'yellow', 24); m.box((-0.75, -0.3), (-0.6, -0.26), (z, z + 0.34), 'slate2', 0.02)
    # her name again on a board on her stern
    tx = lambda h: 0.13 * (1.65 - h) - 0.004; m.slab([(tx(h), y, h) for y, h in ((0.72, 1.13), (-1.66, 1.13), (-1.66, 1.52), (0.72, 1.52))], (-0.006, 0, 0), 'board', 0)
    m.title([('KINGFISHER  of  ST. MARYS', 0, 1)], (tx(1.35) - 0.008, -0.47, 1.35), (0, -1, 0), (-0.13, 0, 1), 0.125, 'letter3', SANS, 2.2); m.title([('ISLES OF SCILLY', 0, 1)], (tx(1.18) - 0.008, -0.47, 1.18), (0, -1, 0), (-0.13, 0, 1), 0.105, 'letter3', SANS, 1.35)
    ensign(m, V((-0.03, 0.0, 1.655)), (-0.5, 0.0, 1.03), (0.75, 0.42), (-0.6, 0.05, -0.6))

def names(m):
    for q in (1, -1):
        a, b = at(12.2, 1.93), at(13.9, 2.2); c = at(13.0, 1.945); d = (b - a).normalized(); d = V((d.x * -q, d.y * -1, d.z * -q)) if q > 0 else V((d.x, -d.y, d.z))
        m.title([('KINGFISHER  of  ST. MARYS', 0, 1)], flip(c, q), d, (0, 0, 1), 0.15, 'letter', SANS, 2.05, lay=(0.4, q, -0.1), on=m.skin)
        for s, z in (('1·2', 0.665), ('1·0', 0.455)): p = at(13.6 - (0.5 - z) * 0.4, z); e = (at(13.7, z) - at(13.5, z)).normalized(); m.title([(s, 0, 1)], flip(p, q) - V((0, 0, 0.0)), V((-e.x, -e.y, 0)) if q > 0 else V((e.x, -e.y, 0)), (0, 0, 1), 0.085, 'dark', FONT, 0.2, lay=(0.4, q, 0), on=m.skin)

def boat():
    m = Vessel('kingfisher'); hull(m); m.skin = m.wall(); names(m); well(m); wheelhouse(m); aloft(m); platform(m)
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; worn = lambda c: (lambda p: p.worn(p.mix(p.noise(12, 6, 0.7, (1, 1, 0.15)), c, tuple(k * 0.55 for k in c)), 0.85, p.m('MULTIPLY', p.noise(60, 5, 0.7, (1, 1, 0.12)), 0.002), (0.35, 0.33, 0.3), much=0.3)); rope = lambda p: (p.mix(p.noise(30, 3), (0.42, 0.3, 0.13), (0.22, 0.15, 0.06)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))
    return m.done({**paints(), 'rubber': g((0.014, 0.014, 0.014), 0.3, 0.12, 0.08, (0.06, 0.06, 0.055), 0.5), 'orange': g((0.85, 0.2, 0.035), 0.2, 0.3, 0.06, rough=0.45), 'sky': g((0.09, 0.26, 0.6), 0.12, 0.12, 0.04, (0.16, 0.3, 0.5), 0.22), 'blue': g((0.005, 0.026, 0.115), 0.1, 0.03, 0.03, (0.06, 0.1, 0.2), 0.18), 'line': g((0.66, 0.68, 0.64), 0.5, 0.3, 0.15, (0.2, 0.3, 0.4), 0.45), 'boot': g((0.008, 0.01, 0.045), 0.3, 0.2, 0.1, (0.05, 0.06, 0.07), 0.6), 'flap': g((0.09, 0.27, 0.6), 0.4, 0.3, 0.12, (0.12, 0.25, 0.42), 0.35),
        'roof': g((0.8, 0.17, 0.018), 0.2, 0.25, 0.06, (0.55, 0.25, 0.1), 0.35), 'board': flat((0.36, 0.68, 0.88), 0.4), 'letter2': flat((0.05, 0.14, 0.42), 0.4), 'letter3': flat((0.02, 0.05, 0.18), 0.4), 'ink2': flat((0.02, 0.02, 0.03), 0.4), 'tan': flat((0.3, 0.21, 0.1), 0.7), 'seam': flat((0.35, 0.42, 0.5), 0.5), 'worn': g((0.12, 0.11, 0.09), 0.5, 0.4, 0.3, (0.3, 0.28, 0.25), 0.55), 'oak': worn((0.2, 0.17, 0.13)), 'oak2': worn((0.15, 0.07, 0.035)), 'manila': rope,
        'grey': g((0.23, 0.25, 0.26), 0.3, 0.3, 0.1, rough=0.75), 'grey2': flat((0.3, 0.3, 0.29), 0.5, 0.3), 'steel2': g((0.42, 0.42, 0.4), 0.3, 0.2, 0.1, rough=0.45), 'tub2': g((0.42, 0.43, 0.43), 0.2, 0.15, 0.05, rough=0.45), 'hose2': flat((0.1, 0.5, 0.36), 0.45), 'crate': flat((0.12, 0.3, 0.55), 0.5), 'crimson': flat((0.42, 0.02, 0.02), 0.45), 'slate2': flat((0.13, 0.15, 0.17), 0.5), 'yellow': flat((0.75, 0.5, 0.02), 0.45), 'door': paints()['door'], 'red': flat((0.6, 0.02, 0.015), 0.6)})

# where each photograph was taken from, as in k50.py: Simplon's 2558, 2795, 2815 and 2541
SHOTS = (('K', (86.155, 29.5883, 8.2284, 7.7127, -0.1862, 2.5567, 9.2918, 770.0, 512.0, -0.0055), (240, 240, 1420, 960)), ('L', (53.0788, -9.7167, 6.9264, 7.6442, -0.177, 1.9673, 8.8303, 770.0, 512.0, -0.018), (270, 170, 1330, 960)), ('M', (-33.5493, 107.3652, 7.7149, 6.505, -0.6948, 2.4886, 9.2326, 770.0, 512.0, -0.0115), (30, 330, 1440, 790)), ('N', (7.7862, -74.2032, 6.4667, 6.9666, 0.04, 5.181, 8.7078, 770.0, 512.0, -0.0122), (70, 520, 1430, 960)))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('nose', (23, -10, 5), (9.5, 0, 1.7), 45), ('aft', (-8, 9, 6), (6, 0, 1.4), 42), ('deck', (3.5, 5.5, 5.5), (6.5, 0, 1.2), 28), ('door', (6.5, 2.5, 3.6), (10.5, 0, 2.2), 32), ('stern', (-6, 4.5, 3.2), (0, 0, 1.2), 45)):
            if n in sys.argv: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-7.4, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
