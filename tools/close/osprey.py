# Osprey of St Mary's (2003), a K50 by Kingfisher Boats, Falmouth, 50 ft: a sister to Sapphire (k50.py) with a longer wheelhouse, a flying bridge over it and a roof behind. From four of Ian Boyle's photographs of 22 July 2008
# (simplonpc.co.uk/Scilly2008.html), three of her port side and bow and one of her starboard bow, solved together: some 200 points on her agree to under a pixel in the middle, 1 to 2 cm. Her drain slots stand where Sapphire's do, so the two share a hull;
# her rail, 8 cm higher, and her paint line were followed in all four, and how blunt her bow is was taken from the outline of its far side in three. Judged, for no photograph looks down into her or at her from behind: the benches and deck of her well, the back of the wheelhouse and what is in it,
# the deck of the flying bridge, and what is under water. The smoked screen round the flying bridge is drawn solid. x runs from the stern to the bow, y to port; 0 is where Sapphire's is, and she is lifted LIFT at the end.
import k50 as K
from k50 import *
from uncial import line
from shapely.geometry import box as cell
from mathutils.geometry import tessellate_polygon
LIFT, F, SIDE, FORE = 0.105, 0.86, 1.25, 1.68
PAINT = ([(0, 0.95), (2, 0.928), (4, 0.898), (6, 0.89), (8, 0.945), (9.5, 1.037), (11, 1.155), (12, 1.265), (13, 1.374), (13.7, 1.443), (14.5, 1.49)])
STEPS = Curve((0, 8.5, 10, 11.5, 13, 14.5), (0, 0, 0.012, 0.025, 0.03, 0.03)); WIDE = [(0, 2.19), (2, 2.357), (4, 2.441), (6, 2.456), (8, 2.44), (9.5, 2.38), (11, 2.23), (12, 2.08), (13, 1.745), (13.7, 1.217), (14.2, 0.71), (14.4, 0.4), (14.45, 0.24), (14.5, 0.0)]
side = lambda q: ([(x + (q * 0.03 if y == 0 else 0), y + (q * float(STEPS(x)) if y else 0)) for x, y in WIDE], [(x + (q * 0.03 if x > 14.4 else 0), z + 0.005 * q) for x, z in PAINT])
LEVELS = [K.LEVELS[0], K.LEVELS[1],
    ([(0, 2.1), (0.3, 2.13), (3.7, 2.43), (8, 2.4), (9.5, 2.21), (11, 1.88), (12, 1.45), (12.8, 0.9), (13.4, 0.34), (13.7, 0.09), (13.77, 0.0)], [(0, 0.15), (3.7, 0.14), (8, 0.1), (11, 0.08), (12, 0.077), (12.8, 0.07), (13.77, 0.06)]),
    ([(0, 2.105), (0.3, 2.135), (3.7, 2.435), (8, 2.41), (9.5, 2.22), (11, 1.91), (11.7, 1.63), (12.46, 1.21), (13, 0.82), (13.4, 0.47), (13.7, 0.2), (13.87, 0.07), (13.92, 0.0)], [(0, 0.19), (3.7, 0.18), (8, 0.15), (11, 0.13), (11.7, 0.13), (12.46, 0.128), (13, 0.16), (13.4, 0.18), (13.92, 0.205)]),
    side(-1), side(1),
    ([(0, 2.21), (1.9, 2.312), (4.5, 2.386), (7, 2.406), (9.2, 2.331), (11.35, 2.277), (12.3, 2.193), (13.05, 2.053), (13.7, 1.775), (14.2, 1.405), (14.5, 1.115), (14.7, 0.86), (14.82, 0.6), (14.9, 0.32), (14.93, 0.0)], [(0, 1.743), (1.9, 1.704), (4.5, 1.646), (7, 1.657), (9.2, 1.794), (11.35, 1.992), (12.3, 2.108), (13.05, 2.198), (13.7, 2.271), (14.2, 2.332), (14.93, 2.41)])]
K.shape(LEVELS)
ROUND = [(-0.02, -0.19)] + [(0.03 + 0.075 * math.cos(a), -0.1 + 0.088 * math.sin(a)) for a in np.linspace(-1.5, 1.5, 9)] + [(-0.02, -0.012)]
RAIL = [(0.0, -0.02), (0.02, -0.004), (0.02, 0.018), (0.008, 0.03), (-0.13, 0.03), (-0.145, 0.018), (-0.145, -0.02)]
def sz(x): return LOW(x)
LOW = lambda x: 0.19 - 0.0055 * max(0, x - 3.7)
def strip(m, prof, mat, q): m.sheet([[flip(p + n * o + V((0, 0, z)), q) for o, z in prof] for p, n in zip(K.RIM, K.NOR)], mat, flip=q > 0)
def ink(m, shapes, put, mat):  # letters laid on a surface: put(u, v) is the place on it. They are cut into narrow strips so that they follow its curve
    for g, x, a in shapes:
        if g is None: continue
        for i in range(-2, 8):
            c = g.intersection(cell(i * 0.3, -1, i * 0.3 + 0.3, 2))
            for p in getattr(c, 'geoms', [c]):
                if p.geom_type != 'Polygon' or p.area < 1e-5: continue
                rings = [[(u, v, 0) for u, v in r.coords[:-1]] for r in [p.exterior, *p.interiors]]; flat = [v for r in rings for v in r]; bm = bmesh.new(); vs = [bm.verts.new(put(x + u, v, a)) for u, v, _ in flat]
                for t in tessellate_polygon([[V(v) for v in r] for r in rings]):
                    try: bm.faces.new([vs[k] for k in t])
                    except ValueError: pass
                bm.normal_update(); m.take(bm, mat)

BANDS = (('boot', (0, 0.5, 1, 1.5, 2)), ('green2', (2, 2.5, 3)), ('blue', (3, 3.02, 3.25, 3.5, 3.75, 4)), ('topside', (4, 4.5, 5, 5.03, 5.25, 5.5, 5.75, 6)))
SLOTS = [(x, 0.888 - 0.0035 * (x - 3), 0.39, 0.038) for x in (1.1, 1.8, 3.17, 3.86, 5.25, 7.33, 8.03, 9.41, 10.09)] + [(6.42, 0.878, 1.04, 0.013), (11.04, 1.235, 0.67, 0.012)]
HOLES, GATES, MOOR = ((8.72, 0.922), (9.3, 0.49), (3.4, 1.22), (0.75, 1.33), (11.75, 1.42)), ((6.94, 5.91, 0.905), (11.375, 10.705, 1.25)), {-1: (14.62, 2.06)}
def hull(m, bands=BANDS, slots=SLOTS, ports=((4.7, 0.92),), holes=HOLES, gates=GATES, moor=MOOR, low_end=11.25, R0=1.743, low0=0.2):  # what a sister may have of her own: her paint, where her deck drains, her gates, the holes for her mooring ropes, where her lower rubber ends, the height of her rail at the stern
    for q in (1, -1):
        f = lambda p: flip(p, q)
        for mat, ts in bands: m.sheet([[f(shell(s, t)) for t in ts] for s in S], mat, flip=q > 0)
        strip(m, ROUND, 'rubber', q); strip(m, RAIL, 'wood', q)
        for x in np.arange(0.35, 14.6, 0.33): p, n = edge(x), out(x); m.turned([(0, 0.013), (0.002, 0.009), (0.0025, 0)], f(p + n * 0.1045 + V((0, 0, -0.1))), f(n), 'dark', 7)
        for x in (5.75, 7.0, 10.9): p, n = edge(x), out(x); m.tube([f(p + n * (0.032 + 0.075 * math.cos(a)) + V((0, 0, -0.1 + 0.089 * math.sin(a)))) for a in np.linspace(-1.5, 1.5, 8)], 0.004, 'dark', 5)
        # the lower strake, a rubber with a painted end; the blue comes down behind it
        e0 = low_end; xs = np.linspace(0.16, e0, 60); prof = [(-0.01, -0.07)] + [(0.01 + 0.06 * math.cos(a), 0.063 * math.sin(a)) for a in np.linspace(-1.4, 1.4, 8)] + [(-0.01, 0.07)]; low = lambda x: at0(x, sz(x))
        m.sheet([[f(low(x) + V((0, o, z))) for o, z in prof] for x in xs], 'rubber', flip=q > 0); d = (low(e0 + 0.1) - low(e0 - 0.1)).normalized(); m.turned([(-0.03, 0.074), (0.1, 0.073), (0.2, 0.066), (0.28, 0.045), (0.3, 0.0)], f(low(e0) + V((0, -0.005, 0))), f(d), 'lowcap', 18)
        [m.turned([(0, 0.012), (0.002, 0.008), (0.0025, 0)], f(low(x) + V((0, 0.07, 0))), (0, q, 0), 'dark', 7) for x in np.arange(0.4, e0, 0.36)]
        def slot(x, z, w, h, mat='bone'):
            ring = [(x + sx * (w / 2 - h) + h * math.cos(a), z + h * math.sin(a)) for sx, a0 in ((1, -90), (-1, 90)) for a in np.radians(np.linspace(a0, a0 + 180, 7))]; p = [at(*c) for c in ring]; cl = p + p[:1]
            m.sheet([[f(v + V((0, o, 0))) for v in cl] for o in (0.003, -0.05)], mat, flip=q < 0); m.slab([f(v + V((0, 0.0025, 0))) for v in p], (0, -q * 0.001, 0), 'gap', 0); lo = sorted([v for v in p if v.z < z + 0.001], key=lambda v: v.x); m.sheet([[f(v + V((0, 0.0045, k))) for v in lo] for k in (0.0, h * 1.35)], mat)
        for c in slots: slot(*c)
        for px, pz in ports: m.slab([f(at(px + 0.125 * max(-0.8, min(0.8, math.cos(a))) * 1.1, pz + 0.062 * math.sin(a)) + V((0, 0.004, 0))) for a in np.linspace(0, 2 * math.pi, 22)[:-1]], (0, q * 0.006, 0), 'steel', 0.002); m.slab([f(at(px + 0.075 * math.cos(a), pz + 0.04 * math.sin(a)) + V((0, 0.0115, 0))) for a in np.linspace(0, 2 * math.pi, 17)[:-1]], (0, q * 0.001, 0), 'gap', 0)
        for x, z in holes: p = at(x, z); m.turned([(0, 0.03), (0.01, 0.028), (0.012, 0.015), (0.002, 0.013), (0.0, 0)], f(p), f(out(x)), 'steel', 14)
        for a, b, z in gates:  # the seams of the gates in her side
            up = lambda x: float(K.HULL[6][1](x)) - 0.17; [m.tube([f(at(x, z + (up(x) - z) * t) + V((0, 0.0005, 0))) for t in np.linspace(0, 1, 7)], 0.004, 'seam', 5) for x in (a, b)]
        # the hole her mooring rope goes through, high on the starboard bow, in a black oval
        if q not in moor: continue
        hx, hz = moor[q]; o = at(hx, hz); a = (at(hx + 0.08, hz + 0.01) - at(hx - 0.08, hz - 0.01)).normalized(); u = (at(hx, hz + 0.08) - at(hx, hz - 0.08)).normalized(); n = a.cross(u).normalized(); n = n * (1 if n.y > 0 else -1); u = n.cross(a) * (1 if n.cross(a).z > 0 else -1); oval = lambda w, h, k: [f(o + a * ((w - h) * (1 if math.cos(t) > 0 else -1) + h * math.cos(t)) + u * (h * math.sin(t)) + n * (k + 0.012)) for t in np.linspace(0, 2 * math.pi, 33)]
        m.sheet([oval(0.24, 0.14, -0.03), oval(0.24, 0.14, 0.012), oval(0.23, 0.13, 0.018), oval(0.185, 0.09, 0.018), oval(0.175, 0.08, 0.0)], 'oval', flip=q < 0); m.sheet([oval(0.185, 0.09, 0.019), oval(0.175, 0.08, 0.021), oval(0.165, 0.07, 0.0)], 'steel', flip=q < 0); m.slab(oval(0.175, 0.08, -0.002)[:-1], f(n * 0.002), 'white', 0)
    # the bar down her stem
    st = [shell(1, t) for t in np.linspace(2.2, 5.92, 26)]; m.sheet([[p + V((dx, y, 0)) for dx, y in ((-0.02, 0.024), (0.014, 0.02), (0.02, 0.0), (0.014, -0.02), (-0.02, -0.024))] for p in st], 'bar')
    # her stern: flat, the same bands of paint, with the rail and both rubbers carried round and strips down the corners
    for mat, ts in bands: o = [shell(0, t) for t in ts]; m.slab([(p.x - 0.003, p.y, p.z) for p in o[::-1]] + [(p.x - 0.003, -p.y, p.z) for p in o], (0.05, 0, 0), mat, 0.002)
    ys = np.linspace(-2.21, 2.21, 25); m.sheet([[(-x, y, R0 + z) for x, z in ROUND] for y in ys], 'rubber'); m.sheet([[(-o, y, R0 + z) for o, z in RAIL] for y in ys], 'wood'); tx = lambda z: 0.13 * (1.65 - z)
    m.sheet([[(tx(low0) - o, y, low0 + z) for o, z in prof] for y in np.linspace(-2.13, 2.13, 9)], 'rubber')
    for q in (1, -1):
        m.turned([(-0.188, 0.0), (-0.186, 0.05), (-0.14, 0.095), (-0.1, 0.104), (-0.06, 0.095), (-0.014, 0.05), (-0.012, 0)], (0.0, q * 2.21, R0), (0, 0, 1), 'rubber', 20); m.turned([(-0.072, 0.0), (-0.07, 0.04), (-0.03, 0.068), (0.03, 0.068), (0.07, 0.04), (0.072, 0.0)], (tx(low0), q * 2.12, low0), (0, 0, 1), 'rubber', 18)
        zs = np.linspace(low0, 1.62, 12); m.sheet([[flip(at(0.03 + tx(z), z), q) * 1.0 + V((-0.03 + 0.05 * math.cos(a) * -1, q * (-0.02 + 0.06 * math.sin(a)), 0)) for a in np.linspace(-1.2, 1.9, 9)] for z in zs], 'rubber', flip=q < 0)
    m.box((0.35, 3.6), (-0.03, 0.03), (-1.0, -0.62), 'boot', 0.01); m.box((-0.02, 0.32), (-0.025, 0.025), (-0.95, -0.2), 'boot', 0.01); m.turned([(0, 0.05), (0.18, 0.05), (0.24, 0.02)], (0.62, 0, -0.62), (-1, 0, 0), 'bronze', 14)  # judged
    for k in range(4): a = k * math.pi / 2; m.slab([(0.52 + 0.05 * dx, math.cos(a) * r - math.sin(a) * w, -0.62 + math.sin(a) * r + math.cos(a) * w) for r, w, dx in ((0.05, -0.03, 0), (0.16, -0.12, 1), (0.3, -0.1, 1), (0.33, 0.0, 0), (0.28, 0.1, -1), (0.14, 0.09, -1), (0.05, 0.03, 0))], (0.012, 0, 0), 'bronze', 0.002)
R0 = 1.743
def at0(x, z):  # as at(), but down to the foot of the green
    a, b = 2.0, 4.0
    def on(t):
        lo, hi = 0.0, 1.0
        for _ in range(26): s = (lo + hi) / 2; lo, hi = (s, hi) if shell(s, t).x < x else (lo, s)
        return shell(lo, t)
    for _ in range(24): t = (a + b) / 2; a, b = (t, b) if on(t).z < z else (a, t)
    return on(a)

def names(m):
    # on each bow, blue with a grey shadow; the letters stand on a line that falls 1 in 9 going aft, and lean as the plating does
    xs = np.linspace(14.35, 10.6, 90); ps = [at(x, 1.6) for x in xs]; L_ = np.r_[0, np.cumsum([(b - a).length for a, b in zip(ps, ps[1:])])]; X = lambda s: float(np.interp(s, L_, xs)); word = line('osprey', 0.235, 0.105)[0]
    for q in (1, -1):
        for mat, du, dv, o in (('shade', 0.07, -0.05, 0.002), ('letter2', 0, 0, 0.0045)):
            def put(u, v, a):
                s = 0.8675 + (u + du) * 0.2473 if q > 0 else 2.993 - (u + du) * 0.2507; z0 = 1.7545 - 0.0904 * s if q > 0 else 1.7867 - 0.1086 * s; s -= (0.0352 if q > 0 else 0.0208) * v; p = at(X(s), z0 + (v + dv) * (0.231 if q > 0 else 0.204)); n = V((0.45, 1, -0.15)).normalized(); return flip(p + n * o, q)
            ink(m, word, put, mat)
        for s, z, mat in (('1.4M', 0.215, 'letter'), ('1.2M', 0.02, 'dark')): c = [at0(x, max(0.1, z)) for x in np.linspace(13.9, 13.4, 60)]; l_ = np.cumsum([0] + [(b - a).length for a, b in zip(c, c[1:])]); on = lambda k: V([float(np.interp(k, l_, [p[i] for p in c])) for i in range(3)]); p = on(0.2); p.z = z; d = (on(0.06) - on(0.34)).normalized(); m.title([(s, 0, 1)], flip(p, q), V((-d.x, -d.y, 0)) if q > 0 else V((d.x, -d.y, 0)), (0, 0, 1), 0.1, mat, FONT, 0.3, lay=(0.9, q, 0), on=m.skin)
    # small, near the after end of the bulwark, with the maker's name on the white line before it
    for q in (1, -1):
        P = lambda x, k: flip(BASE[0].lerp(BASE[1], (x - 9.06) / 3.17).lerp(TOP[0].lerp(TOP[1], (x - 9.18) / 2.85), k), q)
        n = V((0.06, q, 0.3)).normalized(); a, b = V((9.84, 0, 3.585)), V((9.385, 0, 3.545)); wall_ = m.wall(); lay = lambda p, o: (wall_.ray_cast(V((p.x, q * 2.5, p.z)), (0, -q, 0))[0] or p) + n * o
        ink(m, line('osprey', 0.32, 0.2)[0], lambda u, v, w: lay((a if q > 0 else b).lerp(b if q > 0 else a, u / 7.89) + V((0, 0, 0.058 * v + 0.02)), 0.003), 'letter')
        c = V((11.44, 0, 3.697)); p = lay(c, 0.004); m.words('Kingfisher K50', p - V((0, 0, 0.012)), (-q * 0.996, 0, -q * 0.08 if q > 0 else 0.08), (0, -0.05 * q, 1), 0.05, 'ink2', wide=1.0)

EAVE = [V((6.874, 1.655, 3.34)), V((9.06, 1.656, 3.31)), V((12.565, 1.657, 3.25)), V((13.018, 1.0, 3.24)), V((13.018, 0, 3.24))]
BASE = [V((9.059, 1.57, 3.38)), V((12.231, 1.448, 3.519)), V((12.57, 0.96, 3.54)), V((12.57, 0, 3.54))]; TOP = [V((9.184, 1.527, 3.743)), V((12.034, 1.356, 4.324)), V((12.298, 0.974, 4.367)), V((12.298, 0, 4.367))]
def corner(i, z): k = z - 3.17; return [V((8.993 + 0.39 * k, 1.53 + 0.152 * k, z)), V((12.40 + 0.23 * k, 1.555 + 0.14 * k, z)), V((12.862 + 0.41 * k, 0.965 + 0.03 * k, z))][i]
LEDGE, LO, HI = 2.15, 2.27, 3.29
def house(m, q):
    f = lambda p: flip(p, q); turn = lambda c: [f(p) for p in (c if q > 0 else [c[1], c[0], c[3], c[2]])]
    def P(x, z): a, b = corner(0, z), corner(1, z); return a.lerp(b, (x - a.x) / (b.x - a.x))
    # port side seen from outside: the bow is on the left. Each: fore and aft corners at the foot, aft and fore at the head
    W = [[(12.191, 2.557), (11.775, 2.551), (11.783, 3.16), (12.317, 3.163)], [(11.631, 2.562), (11.15, 2.553), (11.174, 3.157), (11.641, 3.167)], [(11.045, 2.565), (10.55, 2.56), (10.569, 3.17), (11.05, 3.173)], [(10.429, 2.331), (9.963, 2.322), (9.952, 3.174), (10.446, 3.176)], [(9.828, 2.332), (9.35, 2.322), (9.336, 3.171), (9.826, 3.176)]]
    cut = [None, 11.707, 11.11, 10.5, 9.892, None]; g = 0.018
    for i, w in enumerate(W):
        a0, a1 = (corner(1, LO), corner(1, HI)) if i == 0 else (P(cut[i], LO), P(cut[i], HI)); b0, b1 = (corner(0, LO), corner(0, HI)) if i == 4 else (P(cut[i + 1], LO), P(cut[i + 1], HI)); h = [P(x + s * g, z + t * g) for (x, z), s, t in zip(w, (-1, 1, 1, -1), (1, 1, -1, -1))]; wall(m, turn([a0, b0, b1, a1]), turn(h), r=0.075, thick=0.05, seal=1.5)
    def spot(y, z): a, b = corner(2, z), corner(1, z); return a.lerp(b, (y - a.y) / (b.y - a.y))
    wall(m, turn([corner(2, LO), corner(1, LO), corner(1, HI), corner(2, HI)]), turn([spot(1.04, 2.572), spot(1.372, 2.572), spot(1.462, 3.14), spot(1.06, 3.14)]), r=0.075, thick=0.05, seal=1.5)
    X = lambda y, z: V((corner(2, z).x, y, z)); wall(m, turn([X(0.305, LO), corner(2, LO), corner(2, HI), X(0.305, HI)]), turn([X(0.4, 2.617), X(0.825, 2.617), X(0.84, 3.14), X(0.39, 3.14)]), r=0.075, thick=0.05, seal=1.5)
    # below: down to a line round her, then the casing under it, which runs on aft of the wheelhouse with a varnished top
    ring = [corner(0, 0), corner(1, 0), corner(2, 0)]; m.sheet([[f(corner(i, z)) for z in (LEDGE, LO)] for i in (0, 1)], 'white', smooth=False); m.sheet([[f(corner(i, z)) for z in (LEDGE, LO)] for i in (1, 2)], 'white', smooth=False); m.sheet([[X(y * q, z) for z in (LEDGE, LO)] for y in (0, corner(2, LO).y)], 'white', smooth=False)
    c = [V((AFT, 1.335, 0)), V((corner(1, LEDGE).x - 0.012, corner(1, LEDGE).y - 0.012, 0)), V((corner(2, LEDGE).x - 0.012, corner(2, LEDGE).y - 0.01, 0)), V((corner(2, LEDGE).x - 0.012, 0, 0))]; put = lambda p, z: f(V((p.x, p.y, z)))
    for a, b in zip(c, c[1:]): m.sheet([[put(a.lerp(b, k), z) for z in (F, LEDGE)] for k in np.linspace(0, 1, 5)], 'white', smooth=False)
    m.tube([f(corner(0, LEDGE)), f(corner(1, LEDGE)), f(corner(2, LEDGE)), X(0, LEDGE)], 0.008, 'white', 8); [m.tube([f(corner(i, z)) for z in (LEDGE, HI)], r, 'white', 8) for i, r in ((1, 0.014), (2, 0.014), (0, 0.012))]
    m.box((AFT, AFT + 0.05), sorted((q * 0.5, q * 1.335)), (F, LEDGE), 'white', 0.004); m.box((AFT, 8.75), sorted((q * 0.46, q * 0.5)), (F, LEDGE), 'white', 0.004); m.box((AFT - 0.03, 8.7), sorted((q * 0.44, q * 1.36)), (LEDGE, LEDGE + 0.035), 'wood', 0.008)
    for x in (AFT + 0.03, AFT + 0.245): m.tube([(x, q * 1.29, LEDGE + 0.03), (x, q * 1.29, 3.32)], 0.021, 'steel', 12); m.turned([(0, 0.045), (0.008, 0.043), (0.01, 0.022)], (x, q * 1.29, LEDGE + 0.035), (0, 0, 1), 'steel', 14)
    # a grab rail along her side, a small lamp under the eave
    a, b = P(11.8, 2.24), P(10.57, 2.262); u = V((0, 0.045, 0)); m.tube([f(a + u), f(b + u)], 0.011, 'steel', 9); [m.tube([f(p), f(p + u)], 0.009, 'steel', 8) for p in (a.lerp(b, 0.03), a.lerp(b, 0.5), a.lerp(b, 0.97))]
    p = f(V((9.587, 1.6, 3.225))); m.turned([(-0.05, 0.0), (-0.045, 0.035), (0.0, 0.05), (0.04, 0.052), (0.045, 0.044), (0.04, 0)], p, (-0.3, q, -0.35), 'bone', 18)
    # the roof: a lip, a sloping skirt, and the bulwark of the flying bridge standing on it
    e, b, t = [[f(p) for p in c] for c in (EAVE, BASE, TOP)]; dn = V((0, 0, -0.045))
    n_ = lambda c: [a.lerp(d, k) for a, d in zip(c, c[1:]) for k in np.linspace(0, 1, 9)[:-1]] + [c[-1]]; m.sheet([[p + dn, p] for p in n_(e[1:])], 'roof', smooth=False); [m.sheet([[a.lerp(c, k), d.lerp(h, k)] for k in np.linspace(0, 1, 9)], 'roof') for a, c, d, h in zip(e[1:], e[2:], b, b[1:])]; m.sheet([[r, k] for r, k in zip(b, t)], 'roof', smooth=False)
    inn = [V((p.x - (0.05 if i > 0 else 0), p.y - q * (0.045 if i < 3 else 0), p.z)) for i, p in enumerate(t)]; low = [V((r.x - (0.03 if i else 0), r.y, FLY)) for i, r in enumerate(inn)]; m.sheet([[a, c, d] for a, c, d in zip(t, inn, low)], 'roof', smooth=False); m.slab([b[0], t[0], inn[0], V((inn[0].x - 0.12, inn[0].y, FLY - 0.05))], (0.004, 0, 0), 'roof', 0)
    m.sheet([[p, V((p.x, 0, p.z + 0.006))] for p in low[:3]], 'sole')
    m.sheet([[p + dn, V((min(p.x, 12.7), min(abs(p.y), 1.5) * q * 0.9, 3.3)), V((min(p.x, 12.7), 0, 3.3))] for p in e], 'under', smooth=False)
    # the roof behind: flat, with a bevel all round
    r = V((6.884, 1.5, 3.437)); m.sheet([[e[0] + dn, e[0], f(V((6.98, 1.5, 3.437)))], [e[1] + dn, e[1], f(V((9.06, 1.5, 3.437)))]], 'roof', smooth=False); m.sheet([[V((e[0].x, e[0].y * k, e[0].z)) + dn, V((e[0].x, e[0].y * k, e[0].z)), V((6.98, q * 1.5 * k, 3.437))] for k in (0, 1)], 'roof', smooth=False); m.sheet([[(x, q * y, 3.437 + 0.01 * (1 - y / 1.5)) for y in (0, 0.75, 1.5)] for x in (6.98, 8.0, 9.3)], 'roof'); m.sheet([[(9.06, q * 1.5, 3.437), (9.06, q * 1.58, 3.375)], [(9.3, q * 1.5, 3.437), (9.3, q * 1.57, 3.39)]], 'roof', smooth=False)
    # the white line round it, broken at the corner, the maker's roundel, her side lights
    face = lambda a, c, d, k: (a.lerp(c, k[0]).lerp(d[0].lerp(d[1], k[0]), k[1])); lift = lambda p, n, o=0.003: p + n * o
    for c, n in (([(12.059, 1.374, 3.834), (12.067, 1.378, 3.719), (9.12, 1.573, 3.454), (9.129, 1.563, 3.517)], None), ([(12.423, 0.965, 3.89), (12.441, 0.953, 3.763), (12.114, 1.356, 3.724), (12.097, 1.348, 3.844)], None)):
        k = 0 if c[0][0] < 12.2 else 1; o = BASE[k]; n = (BASE[k + 1] - o).cross(TOP[k] - o).normalized(); n = n * (1 if n.y > 0 else -1); hit = lambda p: f(p - n * (p - o).dot(n) + n * 0.003); c = [V(p) for p in c]; k and c.__setitem__(slice(None), [c[0] + V((-0.02, 0.025, 0)), c[1] + V((-0.02, 0.025, 0)), c[2], c[3]]); m.slab([hit(p) for p in c], f(n * 0.001), 'letter', 0)
        if not k: p = hit(V((11.458, 1.45, 3.569))); m.turned([(0, 0.062), (0.003, 0.06), (0.004, 0)], p, f(n), 'letter', 28)
    p = f(V((11.983, 1.403, 4.156))); m.box((p.x - 0.05, p.x + 0.05), (p.y - 0.045, p.y + 0.045), (p.z - 0.065, p.z + 0.065), 'oak2', 0.01); m.turned([(0, 0.035), (0.02, 0.033), (0.03, 0)], p + V((0.03, q * 0.044, 0)), (0.4, q, 0), 'red' if q > 0 else 'green', 14)
    # the smoked screen, its white top rail running on aft and turning down on to the bulwark
    sc = [f(V(p)) for p in ((12.493, 0.985, 4.667), (12.257, 1.305, 4.588), (11.08, 1.392, 4.27))]; ft = [f(V(p)) for p in ((12.28, 0.955, 4.372), (12.02, 1.335, 4.328), (11.11, 1.4, 4.14))]; mid = V((12.493, 0, 4.67)), V((12.28, 0, 4.372))
    m.sheet([[mid[1], mid[0]], [ft[0], sc[0]], [ft[1], sc[1]], [ft[2], sc[2]]], 'smoke', 0.006, smooth=False)
    m.rail([V((12.493, 0, 4.67)), sc[0], sc[1], f(V((10.214, 1.361, 4.076))), f(V((10.13, 1.39, 3.93)))], 0.018, 0.05, 'tub'); [m.beam(a, b, 0.03, 0.02, 'dark') for a, b in zip(ft[:2], sc)]; m.tube([ft[2], sc[2]], 0.014, 'tub', 8)

AFT, FLY = 7.49, 3.49
def wheelhouse(m):
    for q in (1, -1): house(m, q)
    X = lambda y, z: V((corner(2, z).x, y, z)); wall(m, [X(-0.305, LO), X(0.305, LO), X(0.305, HI), X(-0.305, HI)], [X(-0.217, 2.617), X(0.217, 2.617), X(0.22, 3.135), X(-0.22, 3.135)], r=0.075, thick=0.05, seal=1.5)
    for y in (0.62, 0.0, -0.62): a = X(y + 0.12, 3.2) + V((0.03, 0, 0)); b = X(y + 0.2, 2.78) + V((0.03, 0, 0)); m.box((a.x - 0.03, a.x + 0.02), (a.y - 0.03, a.y + 0.03), (a.z - 0.02, a.z + 0.03), 'dark', 0.006); m.tube([a, a.lerp(b, 0.5) + V((0.02, 0, 0)), b], 0.007, 'dark', 6); m.beam(b + V((0, 0.03, 0.2)), b + V((0, -0.01, -0.12)), 0.012, 0.012, 'dark')  # wipers
    # her name across the front of the flying bridge: big, on an arch, and small and straight under it
    up = (TOP[2] - BASE[2]); up.y = 0; up = up.normalized(); n = V((up.z, 0, -up.x)); O_ = V((12.57, 0, 3.54)); px = lambda x, y: (-0.75 + x / 800, 0.8 - y / 800); place = lambda x, y: O_ + V((0, x, 0)) + up * y + n * 0.004
    for (g, _, a), (left, base, t) in zip(line('osprey', 0.31, 0.19)[0], ((98, 313, 10), (271, 287, 7), (416, 268, 1), (588, 262, -3), (756, 282, -7), (902, 296, -12))):
        c, s = math.cos(math.radians(t)), math.sin(math.radians(t)); x0, y0 = px(left, base); k = 0.156; ink(m, [(g, 0, a)], lambda u, v, w: place(x0 + k * (u * c - v * s), y0 + k * (u * s + v * c)), 'letter')
    x0, y0 = px(255, 420); ink(m, line("of st. mary's", 0.3, 0.19)[0], lambda u, v, w: place(x0 + 0.0584 * u, y0 + 0.056 * v), 'letter')
    # the back of it, judged: a doorway with a varnished frame, a window each side
    B = lambda y, z: V((corner(0, z).x, y, z)); yo = lambda z: corner(0, z).y
    for q in (1, -1):
        c = [B(q * 0.42, LEDGE), B(q * yo(LEDGE), LEDGE), B(q * yo(3.3), 3.3), B(q * 0.42, 3.3)]; h = [B(q * 0.6, 2.4), B(q * 1.2, 2.4), B(q * 1.32, 3.15), B(q * 0.6, 3.15)]; r = (lambda c: [c[1], c[0], c[3], c[2]]) if q > 0 else (lambda c: c); wall(m, r(c), r(h), r=0.07, thick=0.04); m.slab([B(q * 0.36, F), B(q * 0.46, F), B(q * 0.46, 3.3), B(q * 0.36, 3.3)], (0.06, 0, 0), 'door', 0.004)
        m.slab([B(q * 0.46, F), B(q * 1.3, F), B(q * 1.33, LEDGE), B(q * 0.46, LEDGE)], (0.02, 0, 0), 'white', 0)
    m.slab([B(-0.36, 3.2), B(0.36, 3.2), B(0.36, 3.3), B(-0.36, 3.3)], (0.06, 0, 0), 'door', 0.004)
    # inside, judged: floor, linings, a dash across the front, the wheel, a seat each side
    m.box((8.62, 12.3), (-1.3, 1.3), (1.22, 1.26), 'sole', 0); m.box((8.58, 8.62), (-0.46, 0.46), (F, 1.26), 'white', 0.004); m.box((12.0, 12.45), (-0.9, 0.9), (2.2, 2.5), 'dash', 0.05); m.box((11.6, 12.1), (-1.36, 1.36), (2.05, 2.45), 'dash', 0.05); m.sheet([[(12.38, y, z) for y in (-0.9, 0.9)] for z in (1.24, 2.3)], 'inside')
    for q in (1, -1): m.sheet([[(x, q * 1.31, z) for z in (1.24, 2.26)] for x in (8.75, 12.05)], 'inside'); m.box((9.1, 11.2), sorted((q * 0.75, q * 1.28)), (1.26, 1.72), 'door', 0.02); m.box((9.1, 11.2), sorted((q * 0.75, q * 1.28)), (1.72, 1.8), 'dash', 0.03); m.box((9.1, 11.2), sorted((q * 1.2, q * 1.29)), (1.8, 2.2), 'dash', 0.03)
    [m.box((12.03, 12.1), (y - 0.16, y + 0.16), (2.46, 2.7), 'dark', 0.015) for y in (-0.2, 0.3)]; m.turned([(0, 0.05), (0.06, 0.09), (0.16, 0.1), (0.24, 0.06), (0.26, 0)], (12.32, 0.42, 2.49), (0, 0, 1), 'tub', 20); c = V((11.52, -0.45, 2.3)); m.tube([c + V((0.05 * math.sin(a), 0.22 * math.cos(a), 0.22 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 29)], 0.014, 'dark', 8); [m.tube([c, c + V((0.05 * math.sin(a), 0.22 * math.cos(a), 0.22 * math.sin(a)))], 0.008, 'steel', 6) for a in (0.5, 2.6, 4.7)]
    m.tube([(11.0, -0.45, 1.24), (11.0, -0.45, 1.9)], 0.04, 'steel', 12); m.box((10.78, 11.22), (-0.67, -0.23), (1.9, 2.0), 'dark', 0.04); m.box((10.75, 10.84), (-0.66, -0.24), (2.0, 2.5), 'dark', 0.035)
    # the flying bridge, judged: a console behind the screen with a wheel, a bench
    m.box((11.75, 12.1), (-0.55, 0.55), (FLY, 4.25), 'white', 0.04); c = V((11.68, 0.1, 4.1)); m.tube([c + V((0.04 * math.sin(a), 0.18 * math.cos(a), 0.18 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 25)], 0.013, 'dark', 8); m.tube([c, c + V((0.1, 0, 0))], 0.02, 'steel', 8); [m.tube([c, c + V((0.04 * math.sin(a), 0.18 * math.cos(a), 0.18 * math.sin(a)))], 0.007, 'steel', 6) for a in (0.5, 2.6, 4.7)]
    m.box((10.3, 10.75), (-0.8, 0.8), (FLY, 3.92), 'white', 0.02); m.box((10.3, 10.75), (-0.8, 0.8), (3.92, 3.98), 'dash', 0.02)

def aloft(m):
    r = 0.022
    for q in (1, -1):
        f = lambda p: flip(V(p), q)
        [m.tube([f(a), f(b)], 0.013, 'steel', 8) for a, b in (((9.66, 1.235, 4.778), (9.255, 1.215, 4.778)), ((9.25, 0.71, 5.21), (9.27, 1.19, 4.81)), ((9.55, 0.3, 5.24), (9.55, 0.3, 5.26)))]; [m.turned([(0, 0.05), (0.01, 0.048), (0.014, 0.024)], f(p), (0, 0, 1), 'steel', 14) for p in ((9.867, 1.39, 3.885), (9.225, 1.45, 3.75))]
        m.tube([f((9.262, 1.215, 4.355)), f((9.27, 1.215, 3.95)), f((9.27, 1.25, 3.84)), f((9.25, 1.4, 3.8))], 0.013, 'steel', 8)
        lifebuoy(m, f((9.34, 0.87, 4.14)), 0.2 * q, (1, 0.12 * q, 0), R=0.29, r=0.062); m.tube([f((9.29, 0.86, 4.34)), f((9.27, 0.9, 4.1)), f((9.3, 0.84, 4.0)), f((9.29, 0.88, 4.2))], 0.03, 'yellow', 8)
        m.turned([(0, 0.03), (0.03, 0.03), (0.035, 0.05), (0.06, 0.05), (0.075, 0.03), (0.08, 0)], f((9.4, 1.225, 4.79)), (0, 0, 1), 'tub', 16)
    hoop = lambda foot, top: m.rail([V(foot), V(top), flip(V(top), -1), flip(V(foot), -1)], r, 0.2, 'steel'); hoop((9.867, 1.39, 3.885), (9.55, 1.12, 5.226)); hoop((9.225, 1.45, 3.75), (9.277, 1.125, 5.224)); [m.beam((9.55, y, 5.226), (9.277, y, 5.224), 0.03, 0.012, 'steel') for y in (-0.9, -0.66, -0.44, -0.106, 0.131, 0.47, 0.76, 0.92)]
    m.tube([(9.262, -1.33, 4.355), (9.262, 1.33, 4.355)], 0.014, 'steel', 9); [m.tube([(9.262, y, 4.355), (9.262, y, FLY)], 0.012, 'steel', 8) for y in (-0.42, 0.42)]
    # two radars, one on a table over the other
    for x in (9.568, 9.3): m.rail([(x, 0.31, 5.24), (x, 0.31, 5.533), (x, -0.31, 5.533), (x, -0.31, 5.24)], 0.014, 0.12, 'steel')
    m.box((9.27, 9.6), (-0.16, 0.16), (5.53, 5.548), 'steel', 0.003); m.box((9.25, 9.62), (-0.2, 0.2), (5.23, 5.245), 'steel', 0.003)
    for z in (5.24, 5.549):
        c = V((9.42 if z < 5.3 else 9.385, 0.012, z)); m.turned([(0, 0.12), (0.004, 0.165), (0.05, 0.19), (0.082, 0.222), (0.086, 0.226)], c, (0, 0, 1), 'tub', 44); m.turned([(0.084, 0.226), (0.088, 0.229), (0.092, 0.226)], c, (0, 0, 1), 'pink2', 44); m.turned([(0.09, 0.226), (0.1, 0.23), (0.17, 0.225), (0.205, 0.21), (0.222, 0.17), (0.23, 0.08), (0.231, 0)], c, (0, 0, 1), 'tub', 44)
        for a0 in (0.95, -0.95, 2.6, -2.6):
            n0 = len(m.parts); m.words('Raymarine', (0, 0, 0), (1, 0, 0), (0, 0, 1), 0.036, 'crimson', wide=1.35)
            for me in m.parts[n0:]:
                for v in me.vertices: a = a0 + v.co.x / 0.23; rr = 0.231 - v.co.y * 0.4 - max(0, v.co.z) * 0.06; v.co = c + V((rr * math.cos(a), rr * math.sin(a), 0.115 + v.co.z))
    # what stands along the arch: three whips, a lamp on a pole, the horn; and what hangs from it
    for y, h in ((-0.895, 1.5), (-0.44, 1.75), (0.92, 1.5)): b = V((9.41, y, 5.225)); m.tube([b, b + V((0, 0, 0.12))], 0.016, 'steel', 10); m.tube([b + V((0, 0, 0.1)), b + V((0.0, 0.0, 0.5)), b + V((-0.01, 0.02, h))], [0.019, 0.016, 0.008], 'whip', 9)
    m.tube([(9.42, -0.66, 5.225), (9.405, -0.62, 5.96)], 0.014, 'steel', 9); m.turned([(0, 0.02), (0.005, 0.03), (0.025, 0.03), (0.028, 0.024), (0.085, 0.024), (0.09, 0.0)], (9.404, -0.618, 5.95), (0, 0, 1), 'tub', 14)
    m.turned([(-0.06, 0.0), (-0.055, 0.045), (0.0, 0.05), (0.03, 0.03), (0.1, 0.022), (0.26, 0.026), (0.35, 0.05), (0.4, 0.088), (0.41, 0.092), (0.405, 0.075), (0.36, 0.035), (0.3, 0.015), (0.3, 0)], (9.33, 0.76, 5.335), (1, 0, 0), 'tub', 26); [m.box((x - 0.02, x + 0.02), (0.735, 0.785), (5.225, 5.3), 'tub', 0.006) for x in (9.33, 9.5)]; m.tube([(9.33, 0.78, 5.38), (9.32, 0.79, 5.52)], 0.006, 'whip', 6)
    a, b = V((9.445, 0.469, 5.19)), V((9.378, 0.456, 4.69)); d = b - a; m.turned([(0, 0), (0, 0.052), (0.05, 0.052), (0.05, 0.047), (d.length - 0.03, 0.047), (d.length - 0.03, 0.052), (d.length, 0.052), (d.length, 0)], a, d, 'slate2', 22); m.turned([(0.052, 0.049), (d.length - 0.032, 0.049)], a, d, 'slate', 22)
    for y in (-0.106, 0.131): m.turned([(0, 0), (0, 0.045), (0.09, 0.045), (0.1, 0.04), (0.1, 0)], (9.42, y, 5.215), (0, 0, -1), 'dark', 18)
    # the searchlight before the screen, the raft in its white case and an aerial on the roof behind
    c = V((12.4, 0, 4.4)); m.box((c.x - 0.03, c.x + 0.1), (-0.1, 0.1), (c.z - 0.055, c.z + 0.075), 'tub', 0.025); m.box((c.x + 0.098, c.x + 0.11), (-0.08, 0.08), (c.z - 0.04, c.z + 0.06), 'steel', 0.01); m.box((c.x + 0.106, c.x + 0.114), (-0.05, 0.05), (c.z - 0.02, c.z + 0.04), 'slate', 0.004); m.turned([(0, 0.06), (0.012, 0.07), (0.03, 0.04), (0.06, 0.03)], c - V((0.0, 0, 0.115)), (0, 0, 1), 'tub', 18); m.slab([c + V((x, -0.04, z)) for x, z in ((-0.075, -0.12), (0.05, -0.1), (0.05, -0.12), (-0.03, -0.22))], (0, 0.08, 0), 'tub', 0.004)
    x0, x1, y0, z0, z1 = 8.1, 8.98, 0.36, 3.46, 3.76; m.box((x0, x1), (-y0, y0), (z0, z0 + 0.15), 'tub', 0.05, steps=3); m.box((x0, x1), (-y0, y0), (z0 + 0.12, z1), 'tub', 0.06, steps=4); m.box((x0 - 0.006, x1 + 0.006), (-y0 - 0.006, y0 + 0.006), (z0 + 0.128, z0 + 0.142), 'dark', 0.004); [m.box((x - 0.03, x + 0.03), (-y0 - 0.03, y0 + 0.03), (3.43, z0 + 0.02), 'steel', 0.006) for x in (8.4, 8.8)]
    for x in (8.38, 8.6, 8.82): m.sheet([[V((x + k, y, z)) for k in (-0.017, 0.017)] for y, z in ((-y0 - 0.008, z0), (-y0 - 0.008, z1 - 0.06), (-y0 + 0.05, z1 + 0.006), (y0 - 0.05, z1 + 0.006), (y0 + 0.008, z1 - 0.06), (y0 + 0.008, z0))], 'grey2', 0.004, smooth=False)
    b = V((7.15, 0, 3.44)); m.turned([(0, 0.06), (0.01, 0.055), (0.02, 0.03), (0.08, 0.022)], b, (0, 0, 1), 'steel', 14); m.tube([b + V((0, 0, 0.05)), b + V((-0.02, 0, 0.22))], 0.017, 'yellow', 8); m.tube([b + V((-0.02, 0, 0.2)), b + V((-0.36, 0, 1.8))], [0.014, 0.007], 'whip', 8)

INN2 = lambda x, z=1.2: at(x, z).y - 0.1
def well(m, step=7.55, R0=1.743, ribs=(0.65, 1.3, 1.95, 2.6, 3.25, 3.9, 4.55, 5.2, 7.2, 7.9, 8.6, 9.3, 10.0, 10.55, 12.35, 12.95, 13.5), benches=((0.5, 5.75), (7.0, 7.45)), boxes=((1.5, 3.5), (4.1, 6.6))):  # a cream lining with broad ribs, as the photographs show over the side; the benches are judged
    I = INN2; m.sheet([[(x, I(x, 0.95) * k, F) for k in np.linspace(-1, 1, 9)] for x in np.linspace(0.12, step + 0.05, 30)], 'sole'); m.sheet([[(x, y, F) for y in (-0.5, 0.5)] for x in (step - 0.05, 8.75)], 'sole')
    m.sheet([[(x, (I(x, FORE) if x < 13.7 else I(13.7, FORE) * max(0.0, (14.36 - x) / 0.66) ** 0.6) * k, FORE) for k in np.linspace(-1, 1, 9)] for x in np.linspace(11.95, 14.33, 24)], 'sole'); m.sheet([[(11.95, I(11.95, z) * k, z) for k in np.linspace(-1, 1, 5)] for z in (SIDE, FORE)], 'bone'); m.box((0.1, 0.16), (-2.12, 2.12), (F, R0 - 0.01), 'bone', 0.004)
    for y in np.linspace(-1.9, 1.9, 8): m.slab([(0.15, y - 0.05, F), (0.15, y - 0.05, R0 - 0.03), (0.21, y - 0.05, R0 - 0.05), (0.26, y - 0.05, F)], (0, 0.1, 0), 'bone', 0.006)
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.r_[np.sort(np.r_[np.linspace(0.12, 11.9, 48), step - 0.001, step + 0.001, 11.949, 11.951]), np.linspace(12.0, 14.4, 24), [14.6, 14.75, 14.84, 14.89, 14.905, K.END]]; foot = lambda x: F if x < step else SIDE if x < 11.95 else FORE
        def inner(x, k):
            e = edge(x); n = out(x) if x < K.END - 0.01 else V((1, 0, 0)); a = e - n * 0.13; b = at(x, max(foot(x), 0.95)) - n * 0.09 if x < 13.7 else V((min(a.x - 0.05, 14.32), a.y * 0.56, 0)); b.z = foot(x); return b.lerp(a, k)
        m.sheet([[f(inner(x, k)) for k in np.linspace(0, 1, 6)] for x in xs], 'bone', flip=q < 0); m.sheet([[f(V((x, I(x, 1.3), SIDE))), f(V((x, 1.3, SIDE)))] for x in np.linspace(step, 11.95, 14)], 'sole', flip=q < 0); m.sheet([[f(V((step, 1.3 + (I(step, z) - 1.3) * k, z))) for k in np.linspace(0, 1, 4)] for z in (F, SIDE)], 'bone')
        for x in ribs:  # the ribs
            n = out(x); a, b = inner(x, 0.97), inner(x, 0.0); w = V((n.y, -n.x, 0)) * 0.055; k = 0.055; m.slab([f(a + w), f(b + w), f(b + w - n * (k + 0.03)), f(b.lerp(a, 0.55) + w - n * k), f(a + w - n * 0.03)], f(w * -2), 'bone', 0.008)
        for a, b in benches:  # a bench down each side: varnished boards on brackets
            for k in range(3): m.sheet([[f(V((x, I(x, 1.25) - 0.06 - 0.14 * k - o, 1.27 + z))) for o, z in ((0, -0.028), (0, 0), (0.125, 0), (0.125, -0.028), (0, -0.028))] for x in np.linspace(a, b, 14)], 'seat', smooth=False, flip=q > 0)
            for x in np.arange(a + 0.2, b, 0.7): p = I(x, 1.25); m.slab([f(V((x, p + 0.02, 1.24))), f(V((x, p - 0.42, 1.24))), f(V((x, p - 0.4, 1.19))), f(V((x, I(x, 0.95) - 0.01, 0.95)))], (0.035, 0, 0), 'bone', 0.004)
    for k in range(3): m.box((0.3 + 0.14 * k, 0.425 + 0.14 * k), (-1.7, 1.7), (1.242, 1.27), 'seat', 0.004)
    for a, b in boxes:  # white boxes down the middle, boards on top: over the engine and for the lifejackets
        m.box((a + 0.04, b - 0.04), (-0.52, 0.52), (F, 1.26), 'white', 0.02); [m.box((a, b), (y - 0.066, y + 0.066), (1.258, 1.288), 'seat', 0.005) for y in np.linspace(-0.49, 0.49, 7)]; [m.words('LIFE JACKETS', ((a + b) / 2, q * 0.522, 1.08), (-q, 0, 0), (0, 0, 1), 0.06, 'red', wide=1.0) for q in (1, -1)]

def gear(m):
    top = lambda x, o=0.06, h=0.03: edge(x) - out(x) * o + V((0, 0, h)); foot = lambda p: m.turned([(0, 0.032), (0.006, 0.031), (0.008, 0.016)], p, (0, 0, 1), 'steel', 12)
    def rail(a, b, h, posts, q, lean=0.09, r=0.0145):
        mid = [flip(top(x) + V((0, 0, h)), q) for x in np.linspace(a + lean, b - lean, max(3, int((b - a) / 0.35)))]; m.rail([flip(top(a), q)] + mid + [flip(top(b), q)], r, 0.09, 'steel')
        for x in list(posts) + [a, b]:
            p = flip(top(x), q); foot(p)
            if x in posts: m.tube([p, p + V((0, 0, h))], r * 0.9, 'steel', 9)
    for q in (1, -1):
        f = lambda p: flip(p, q); rail(0.62, 5.3, 0.225, (2.14, 3.8), q); rail(6.02, 6.71, 0.205, (), q, 0.07); rail(7.28, 10.12, 0.27, (8.51,), q); rail(10.78, 11.34, 0.24, (), q, 0.07)
        # the high rail round her bow, open at the roller
        path = [top(11.5)] + [top(x) + V((0, 0, h)) for x, h in ((11.76, 0.56), (12.2, 0.57), (12.715, 0.58), (13.3, 0.59), (13.885, 0.6), (14.3, 0.6))] + [V((14.56, 0.73, 2.99)), V((14.72, 0.41, 2.44))]; m.rail([f(p) for p in path], 0.0165, 0.12, 'steel'); [foot(f(p)) for p in (path[0], path[-1])]
        for x, h in ((12.715, 0.58), (13.885, 0.6)): p = f(top(x)); foot(p); m.tube([p, p + V((0, 0, h))], 0.014, 'steel', 9)
        for x, h in ((0.34, 0.235), (5.48, 0.205), (10.31, 0.2)):  # posts to tie up to
            p = f(top(x, 0.075)); m.box((p.x - 0.055, p.x + 0.055), (p.y - 0.055, p.y + 0.055), (p.z - 0.3, p.z + h), 'post', 0.014)
        p = f(top(5.48, 0.075)); [m.tube([p + V(((0.2 + 0.02 * math.sin(i * 1.7)) * math.cos(a) * 1.1 - 0.05, -q * (0.0 + 0.012 * i) + (0.1 + 0.01 * i) * math.sin(a) * 0.6, 0.012 + 0.018 * (i // 2) + 0.03 * math.sin(a * 2 + i) ** 2)) for a in np.linspace(0, 2 * math.pi, 26)], 0.013, 'manila', 7) for i in range(8)]; m.tube([p + V((-0.15, 0, 0.12)), p + V((-0.3, q * 0.08, 0.05)), p + V((-0.36, q * 0.2, -0.1)), p + V((-0.38, q * 0.21, -0.22))], 0.013, 'manila', 7)
        # the long blue fender at each quarter
        c = f(V((0.36, 2.52, 1.12))); m.turned([(-0.47, 0.0), (-0.46, 0.045), (-0.4, 0.07), (-0.34, 0.14), (-0.24, 0.17), (0.24, 0.17), (0.34, 0.14), (0.4, 0.07), (0.46, 0.045), (0.47, 0)], c, (0.03, 0, 1), 'fender', 26); m.tube([c + V((0, 0, 0.45)), f(V((0.3, 2.36, 1.7))), f(top(0.34, 0.075)) + V((0, 0, 0.07))], 0.011, 'line', 7)
    # the one across her stern
    b = lambda y: V((0.07, y, R0 + 0.03)); m.rail([b(2.02)] + [b(y) + V((0, 0, 0.235)) for y in np.linspace(1.93, -1.93, 9)] + [b(-2.02)], 0.0145, 0.09, 'steel'); [(m.tube([b(y), b(y) + V((0, 0, 0.235))], 0.013, 'steel', 9), foot(b(y))) for y in (0.72, -0.72)]; [foot(b(y)) for y in (2.02, -2.02)]
    # the bow: the anchor's roller between two cheeks, twin bits on a plate, a dark tread
    e = V((14.93, 0, 2.44)); [m.slab([e + V((x, y, z)) for x, z in ((-0.32, 0.0), (-0.2, 0.09), (-0.09, 0.2), (-0.05, 0.215), (0.02, 0.17), (0.1, 0.1), (0.1, 0.0))], (0, 0.01, 0), 'bar', 0.002) for y in (-0.092, 0.082)]; m.box((14.5, 15.02), (-0.09, 0.09), (2.443, 2.456), 'steel', 0.003); m.turned([(-0.07, 0.06), (-0.04, 0.038), (0, 0.032), (0.04, 0.038), (0.07, 0.06)], e + V((0.05, 0, 0.09)), (0, 1, 0), 'bronze', 16)
    m.box((13.2, 13.7), (-0.28, 0.28), (FORE, FORE + 0.02), 'white', 0.01); [m.turned([(0, 0.06), (0.03, 0.05), (0.22, 0.05), (0.25, 0.066), (0.27, 0.066), (0.29, 0.04), (0.29, 0)], (13.45, y, FORE + 0.02), (0, 0, 1), 'steel', 20) for y in (-0.135, 0.135)]; m.tube([(13.45, -0.24, FORE + 0.16), (13.45, 0.24, FORE + 0.16)], 0.016, 'steel', 10)
    # her fenders: yellow over the port side, red and white kept by the wheelhouse
    def ball(c, r, axis, mat, cap): a = V(axis).normalized(); c = V(c); m.turned([(-r * math.cos(t), max(0.001, r * math.sin(t))) for t in np.linspace(0, math.pi * 0.84, 22)], c, a, mat, 36); m.turned([(r * 0.876, r * 0.482), (r * 1.0, r * 0.4), (r * 1.2, r * 0.22), (r * 1.33, r * 0.15), (r * 1.4, r * 0.13), (r * 1.41, 0)], c, a, cap, 30); return c + a * r * 1.38
    e = ball((11.69, 2.6, 1.09), 0.33, (0, -0.1, 1), 'yellow2', 'fender'); m.tube([e, (11.67, 2.42, 1.88), top(11.5) + V((0.03, 0, 0.06)), top(11.52) + V((0.05, 0, 0.12))], 0.01, 'line', 7)
    ball((12.62, 1.5, 2.12), 0.345, (0.75, 0.1, -0.25), 'pink', 'fender'); ball((12.33, -1.76, 2.1), 0.33, (-0.7, 0.1, -0.35), 'tub', 'fender'); lifebuoy(m, (11.5, -1.7, 2.02), 0.4, (0.35, -0.8, 0.45)); [m.tube([(11.3 + 0.45 * t + 0.03 * i, -1.6 - 0.04 * i, 1.98 + 0.34 * math.sin(math.pi * t) - 0.02 * i) for t in np.linspace(0, 1, 12)], 0.012, 'dark', 7) for i in range(4)]
    ensign(m, V((0.06, 0.0, 1.76)), (-0.28, 0.0, 1.22), (0.75, 0.42), (0.36, 0.06, -0.92))

def boat():
    m = Vessel('osprey'); hull(m); m.skin = m.wall(); well(m); wheelhouse(m); names(m); aloft(m); gear(m); m.bend(0, lambda p: p + V((0, 0, LIFT))); return m.done(looks())
grain = lambda a, b: (lambda p: p.worn(p.mix(p.noise(8, 8, 0.7, (0.12, 1, 1)), a, b), 0.35, p.m('MULTIPLY', p.noise(34, 6, 0.7, (0.12, 1, 1)), 0.001), (0.3, 0.2, 0.12), much=0.2))
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; worn = lambda c: (lambda p: p.worn(p.mix(p.noise(12, 6, 0.7, (1, 1, 0.15)), c, tuple(k * 0.55 for k in c)), 0.85, p.m('MULTIPLY', p.noise(60, 5, 0.7, (1, 1, 0.12)), 0.002), (0.35, 0.33, 0.3), much=0.3)); rope = lambda p: (p.mix(p.noise(30, 3), (0.42, 0.3, 0.13), (0.22, 0.15, 0.06)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))
    P_ = paints(); return {**P_, 'bone': g((0.76, 0.69, 0.52), 0.4, 0.2, 0.05, (0.35, 0.28, 0.18), 0.45), 'blue': g((0.004, 0.006, 0.055), 0.1, 0.03, 0.02, (0.08, 0.09, 0.16), 0.16), 'topside': g((0.66, 0.68, 0.65), 0.2, 0.08, 0.03, (0.4, 0.38, 0.32), 0.22), 'boot': g((0.52, 0.64, 0.62), 0.5, 0.35, 0.2, (0.22, 0.38, 0.38), 0.5), 'green2': g((0.0, 0.12, 0.05), 0.25, 0.08, 0.03, (0.05, 0.12, 0.08), 0.3), 'roof': g((0.02, 0.024, 0.145), 0.25, 0.08, 0.04, (0.2, 0.22, 0.32), 0.33), 'letter': flat((0.84, 0.85, 0.82), 0.4), 'oval': P_['black'], 'lowcap': P_['cap'], 'smoke': flat((0.1, 0.1, 0.105), 0.18), 'bar': g((0.13, 0.085, 0.05), 0.3, 0.3, 0.1, (0.25, 0.2, 0.12), 0.5),
        'seam': flat((0.38, 0.39, 0.38), 0.6), 'letter2': flat((0.01, 0.012, 0.09), 0.4), 'shade': flat((0.33, 0.34, 0.36), 0.5), 'ink2': flat((0.02, 0.025, 0.08), 0.4), 'oak2': worn((0.15, 0.07, 0.035)), 'manila': rope, 'yellow': flat((0.7, 0.48, 0.04), 0.6), 'yellow2': g((0.75, 0.38, 0.012), 0.2, 0.3, 0.03, (0.4, 0.25, 0.05), 0.4), 'fender': g((0.012, 0.035, 0.26), 0.25, 0.3, 0.03, (0.05, 0.08, 0.2), 0.4), 'pink': g((0.8, 0.045, 0.03), 0.15, 0.3, 0.02, rough=0.4), 'pink2': flat((0.6, 0.25, 0.25), 0.4), 'crimson': flat((0.42, 0.02, 0.02), 0.45), 'grey2': flat((0.3, 0.3, 0.29), 0.5, 0.3), 'slate2': flat((0.03, 0.03, 0.035), 0.5), 'slate': flat((0.14, 0.15, 0.24), 0.3), 'wood': grain((0.15, 0.05, 0.02), (0.25, 0.088, 0.034)), 'seat': grain((0.17, 0.065, 0.028), (0.27, 0.11, 0.045))}

# where each photograph was taken from, as in k50.py: Simplon's 2732, 2731, 2733 and 2626
SHOTS = (('K', (144.7104, 55.7719, 5.8301, 29.1945, 8.1796, 3.6344, 9.629, 770.0, 512.0, 0.0039), (390, 180, 1380, 900)), ('L', (133.3855, 79.1095, 6.023, 34.8221, 16.6033, 3.3468, 9.6275, 770.0, 512.0, -0.0093), (300, 130, 1450, 850)), ('M', (105.0647, 348.2201, 8.8142, -15.3518, -85.517, 6.1032, 10.0369, 770.0, 512.0, -0.0006), (330, 480, 1360, 960)), ('N', (81.9688, -65.3224, 7.6103, 31.0207, -20.8068, 4.7745, 9.1637, 770.0, 512.0, 0.0079), (140, 230, 1420, 880)))
def run(o, shots):  # what to do with her, by what is on the command line
    print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, shots, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('nose', (23, -10, 5), (9.5, 0, 1.7), 45), ('aft', (-8, 9, 6), (6, 0, 1.4), 42), ('deck', (3.5, 5.5, 5.5), (6.5, 0, 1.2), 28), ('door', (4.5, 1.5, 3.4), (10.5, 0, 2.4), 32), ('top', (17.5, 5, 7), (10.8, 0, 3.9), 45), ('over', (5.0, 4, 7.5), (10.6, 0, 3.9), 40)):
            if n in sys.argv: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-7.4, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
if __name__ == '__main__': run(boat(), SHOTS)
