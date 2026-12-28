# St Mary's lifeboat, 17-11 The Whiteheads: a Severn class, 17.3 by 5.9 m, as she was painted in 2025. x runs from the stern to the bow, y to port,
# and the water is 0. Heights and lengths were read off a side elevation of the class 1500 px long, and D(px, py) turns its pixels into metres;
# the deck's edge from above comes from the RNLI's general arrangement, the flare from photographs. docs/lifeboat.md lists them and what is judged.
from kit import *
import looks as L

FONTS = os.environ.get('FONTS', '/tmp/fonts')
S = 17.3 / 1493
X = lambda px: (1498 - px) * S
PX = lambda x: 1498 - x / S
D = lambda px, py: (X(px), (742 + (1450 - px) * 0.0231 - py) * S + 0.1)  # the drawing's white line lies on a slope of 1 in 43; she floats level with it

def curve(pts):  # a smooth line through points, that never overshoots them
    pts = sorted(pts); x = np.array([p[0] for p in pts], float); y = np.array([p[1] for p in pts], float); d = np.diff(y) / np.diff(x); m = np.zeros(len(x)); m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(x) - 1): m[i] = 0 if d[i - 1] * d[i] <= 0 else 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])
    def f(q):
        q = min(max(q, x[0]), x[-1]); i = min(max(int(np.searchsorted(x, q)) - 1, 0), len(x) - 2); h = x[i + 1] - x[i]; t = (q - x[i]) / h
        return float((1 + 2 * t) * (1 - t) ** 2 * y[i] + t * (1 - t) ** 2 * h * m[i] + t * t * (3 - 2 * t) * y[i + 1] + t * t * (t - 1) * h * m[i + 1])
    return f
line = lambda pts: curve([D(*p) for p in pts])

# ---- the hull's lines, each along x
SHEER = line([(4, 584), (60, 588), (200, 597), (330, 611), (450, 630), (550, 650), (650, 667), (760, 679), (900, 686), (1100, 691), (1300, 693), (1498, 692)])  # the lower rubber, middle
TOP = line([(1072, 687), (1080, 684.5), (1110, 675), (1140, 656), (1169, 629), (1190, 609), (1205, 605.5), (1230, 604), (1498, 605)])  # the upper one, over the quarters
BREADTH = curve([(0, 2.62), (1, 2.66), (2, 2.71), (4.3, 2.77), (6, 2.8), (8, 2.795), (9.35, 2.77), (10.2, 2.74), (11.02, 2.7), (11.85, 2.63), (12.7, 2.53), (13.53, 2.385), (14.37, 2.16), (15.2, 1.84), (16.04, 1.33), (16.55, 0.96), (16.88, 0.67), (17.02, 0.52), (17.13, 0.34), (17.2, 0.0)])  # off the RNLI's general arrangement, as are the stem and the marks beside it
CHINE = line([(85, 728), (300, 748), (500, 768), (700, 782), (900, 790), (1200, 788), (1498, 778)])
CHIN = X(89)
CHINE_B = curve([(0, 2.5), (5, 2.62), (8, 2.55), (10, 2.32), (12, 1.86), (13.5, 1.32), (15, 0.66), (16.0, 0.16), (CHIN, 0.0)])
KEEL = line([(133, 793), (160, 820), (200, 847), (247, 868), (300, 881), (600, 886), (1000, 888), (1180, 862), (1300, 830), (1498, 815)])
BOW, CHIN, FOOT = 17.2, X(89), X(133)  # where the stem meets the sheer, the chine and the forefoot
STEM = (lambda f: lambda z: -f(z))(curve([(D(px, py)[1], -X(px)) for px, py in ((14, 584), (24, 615), (38.5, 640), (52.8, 665), (67, 690), (78.8, 710), (89, 727), (99.5, 743), (111, 760), (122, 777), (133, 793), (160, 820))]))  # its edge: straight to the water, then curving under
QUARTER = X(1072)

def aft(x, y, z, b): w = max(0, 1 - x / 1.6) ** 2; return x + w * (0.38 * (y / b) ** 2 + 0.24 * (1.6 - z) / 1.6)  # the transom is bowed, and leans out to its head
def side(t, v):  # the hull from the sheer (v = 0) to the chine (1) to the keel (2); t from stern to bow
    a = V((t * BOW, BREADTH(t * BOW), SHEER(t * BOW))); c = V((t * CHIN, CHINE_B(t * CHIN), CHINE(t * CHIN))); k = V((t * FOOT, 0.0, KEEL(t * FOOT)))
    if v <= 1: p = a.lerp(c, v); f = 0.1 + 0.62 * max(0, (t - 0.42) / 0.58) ** 0.9; p.y = a.y + (c.y - a.y) * (v + f * v * (1 - v)) 
    else: p = c.lerp(k, v - 1)
    if t > 0.6:  # drawn on to the stem's own line, the more so the nearer it is
        e = [V((BOW, 0, SHEER(BOW))), V((CHIN, 0, CHINE(CHIN))), V((FOOT, 0, KEEL(FOOT)))]; q = e[0].lerp(e[1], v) if v <= 1 else e[1].lerp(e[2], v - 1); p.x += (STEM(q.z) - q.x) * ((t - 0.6) / 0.4) ** 3
    p.x = aft(p.x, p.y, p.z, 2.68); return p
def hull_at(x, z, off=0.0):  # the point of the topside at x and z, port side
    t, v = x / BOW, 0.5
    for _ in range(30):
        p = side(t, v); t += (x - p.x) / BOW * 0.9; w = 0 if v < 1 or (v == 1 and p.z <= z) else 1; v = min(2, max(0, v + (p.z - z) / max(0.05, side(t, w).z - side(t, w + 1).z) * 0.9)); t = min(0.999, max(0, t))
    p = side(t, v); n = (side(t + 0.002, v) - side(t - 0.002, v)).cross(side(t, v + 0.01) - side(t, v - 0.01)); n = n if n.y > 0 else -n; return p + n.normalized() * off

def onhull(x, z, q, off):  # lettering that follows the hull's curve: as plane()
    p = lambda a, b: hull_at(a, b); u = (p(x - 0.2, z) - p(x + 0.2, z)).normalized(); w = p(x, z + 0.1) - p(x, z - 0.1); w = (w - u * w.dot(u)).normalized()
    return lambda s, t, l=0.0: (lambda r: V((r.x, r.y * q, r.z)))(hull_at(x + u.x * s * q + w.x * t, z + w.z * t, off + l))

# ---- the house's sides: upright to the hand rail, then leaning in to the roof
WALL = curve([(X(1330), 1.86), (X(1110), 1.9), (X(485), 1.92)]); KNEE = 541
FRONT, TRUNK = X(485), X(422)
def wall(px, py, off=0.0, lean=0.27):  # a point of the house's side, port
    x, z = D(px, py); b = WALL(x) if x < FRONT else 1.92 - (x - FRONT) / (TRUNK - FRONT) * 0.5; k = max(0, KNEE - py) / (KNEE - 408); n = V((0, 1, lean * 0.7 if k else 0)).normalized()
    return V((x, b - lean * k, z)) + n * off

def flat(m, f, us, vs, mat, q=1):  # a patch laid on a surface: f(u, v) a point; its face is turned outward for either side (q)
    rows = [[(lambda p: (p.x, p.y * q, p.z))(f(u, v)) for v in vs] for u in us]; m.sheet(rows, mat, smooth=False, flip=(q > 0))

def plane(f, x, z, q, off, h=0.35):  # a flat patch touching a curved side at x, z, for lettering: (u to the reader's right, v up, lift) to a point
    a, b, c = f(x + h, z), f(x - h, z), f(x, z + 0.12); d = f(x, z - 0.12); u = (b - a).normalized(); w = c - d; w = (w - u * w.dot(u)).normalized(); n = u.cross(w); n = n if n.y > 0 else -n; o = f(x, z); o += n * max(0, max((p - o).dot(n) for p in (a, b, c, d)))
    return lambda s, t, l=0.0: (lambda p: V((p.x, p.y * q, p.z)))(o + u * s * q + w * t + n * (off + l))
def words(text, font, height):  # a line of lettering as triangles: [(x, y) x 3], its width; the foot of the letters at 0, centred
    c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.font = bpy.data.fonts.load(f'{FONTS}/{font}.ttf', check_existing=True); c.resolution_u = 4; o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.calc_loop_triangles(); pts = [v.co.copy() for v in me.vertices]; tris = [tuple(t.vertices) for t in me.loop_triangles]; bpy.data.objects.remove(o)
    cap = max(p.y for p in pts); lo, hi = min(p.x for p in pts), max(p.x for p in pts); k = height / cap; return [((p.x - (lo + hi) / 2) * k, p.y * k) for p in pts], tris, (hi - lo) * k
def letters(m, text, font, height, f, mat, wide=1.0):  # f(u, v) lays it on a surface; u to the reader's right
    pts, tris, w = words(text, font, height); bm = bmesh.new(); v = [bm.verts.new(f(x * wide, y)) for x, y in pts]
    for t in tris:
        try: bm.faces.new([v[i] for i in t])
        except ValueError: pass
    bm.normal_update(); n = sum((g.normal * g.calc_area() for g in bm.faces), V((0, 0, 0))); u = V(f(0.01, 0)) - V(f(0, 0)); w = V(f(0, 0.01)) - V(f(0, 0))
    if n.dot(u.cross(w)) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    m.take(bm, mat)
def shape(m, pts, f, mat):  # a flat outline of (u, v) laid on a surface
    bm = bmesh.new(); g = bm.faces.new([bm.verts.new(f(*p)) for p in pts]); bmesh.ops.triangulate(bm, faces=[g]); bm.normal_update(); n = sum((h.normal * h.calc_area() for h in bm.faces), V((0, 0, 0))); a = sum(p[0] * r[1] - r[0] * p[1] for p, r in zip(pts, pts[1:] + pts[:1]))
    u = V(f(0.01, 0)) - V(f(0, 0)); w = V(f(0, 0.01)) - V(f(0, 0))
    if n.dot(u.cross(w)) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    m.take(bm, mat)
def flag(m, f, s):  # the RNLI's flag, s across: white, a red cross edged blue, crown and anchor, a letter in each corner
    h = s * 0.92; wave = lambda u, v, o=0.0: f(u * s, v * h + math.sin(u * 6.3) * s * 0.025, o); r = lambda a, b, c, d, mat, o: [shape(m, [(a + (b - a) * k / 6, c), (a + (b - a) * (k + 1) / 6, c), (a + (b - a) * (k + 1) / 6, d), (a + (b - a) * k / 6, d)], lambda u, v: wave(u, v, o), mat) for k in range(6)]
    r(-0.5, 0.5, -0.5, 0.5, 'white', 0.0)
    for w, mat, o in ((0.145, 'ink', 0.0015), (0.115, 'red', 0.003)): r(-0.5, 0.5, -w, w, mat, o); r(-w * 1.05, w * 1.05, -0.5, 0.5, mat, o)
    for c, u, v in (('R', -0.33, 0.2), ('N', 0.33, 0.2), ('L', -0.33, -0.42), ('I', 0.33, -0.42)): letters(m, c, 'FiraSanswght600', 0.23, lambda a, b: wave(u + a, v + b, 0.002), 'red')
    y = lambda u, v: wave(u, v, 0.005); ring = lambda c, R, w, a, b, n=14: [shape(m, [(c[0] + g * math.cos(t), c[1] + g * math.sin(t)) for g, t in ((R - w, p), (R + w, p), (R + w, q), (R - w, q))], y, 'gold') for p, q in ((a + (b - a) * k / n, a + (b - a) * (k + 1) / n) for k in range(n))]
    shape(m, [(-0.018, -0.36), (0.018, -0.36), (0.018, -0.08), (-0.018, -0.08)], y, 'gold'); shape(m, [(-0.075, -0.14), (0.075, -0.14), (0.075, -0.112), (-0.075, -0.112)], y, 'gold'); ring((0, -0.055), 0.026, 0.01, 0, 6.283); ring((0, -0.25), 0.105, 0.016, 3.5, 5.92)
    for q in (1, -1): shape(m, [(q * 0.075, -0.285), (q * 0.13, -0.3), (q * 0.112, -0.225)], y, 'gold')
    shape(m, [(-0.09, 0.03), (0.09, 0.03), (0.09, 0.065), (-0.09, 0.065)], y, 'gold'); shape(m, [(-0.085, 0.075), (0.085, 0.075), (0.115, 0.17), (0.055, 0.13), (0, 0.19), (-0.055, 0.13), (-0.115, 0.17)], y, 'gold')

def mitre(path, r=0.09, n=4, shut=False):  # a bent pipe: corners rounded to r
    p = [V(q) for q in path]; out = [p[0]]
    for a, b, c in zip(p, p[1:], p[2:]):
        u, w = a - b, c - b; k = min(r, u.length * 0.45, w.length * 0.45); s, e = b + u.normalized() * k, b + w.normalized() * k
        out += [s.lerp(b, t).lerp(b.lerp(e, t), t) for t in (j / n for j in range(n + 1))]
    return out + [p[-1]]
both = lambda path, q: [(x, y * q, z) for x, y, z in path]
def stud(m, at, n, r=0.012, mat='alloy'): n = V(n).normalized(); m.turned([(0, r), (r * 0.45, r * 0.75), (r * 0.6, 0)], at, n, mat, 5)

def window(m, c, r, frame=0.055, glass='glass', rivets=0.085, mat='alloy', lift=0.0):  # c: corners seen from outside, from the lower left; a cast frame, rounded, with its rivets, and the pane set back in it
    c = [V(p) for p in c]; n = (c[1] - c[0]).cross(c[3] - c[0]).normalized(); c = [p + n * lift for p in c]; mid = sum(c, V((0, 0, 0))) / 4
    def ring(grow, lift):
        out = []
        for i in range(4):
            a, b, d = c[i - 1], c[i], c[(i + 1) % 4]; u, w = (a - b).normalized(), (d - b).normalized(); p = b + (-u - w) * grow; k = r + grow
            out += [(p + u * k).lerp(p, t).lerp(p.lerp(p + w * k, t), t) + n * lift for t in (j / 6 for j in range(7))]
        return out + out[:1]
    m.sheet([ring(frame, -lift - 0.01), ring(frame, 0.016), ring(frame - 0.012, 0.024), ring(0.006, 0.024), ring(0.0, 0.02), ring(-0.002, 0.004)], mat, smooth=False, flip=False); m.slab(ring(-0.001, 0.005)[:-1], -n * 0.01, glass, 0); m.sheet([ring(0.0, 0.012), ring(-0.012, 0.007)], 'black', smooth=False)
    e = ring(frame * 0.5, 0.024); gap = 0.0
    for a, b in zip(e, e[1:]):
        s = (b - a).length; t = rivets - gap
        while t < s: stud(m, a.lerp(b, t / s), n, 0.009, mat); t += rivets
        gap = (gap + s) % rivets if s else gap
    return n, mid

def hullwork(m):
    n = 110; ts = [1 - (1 - k / n) ** 1.2 for k in range(n + 1)]; band = [0.0, 0.1, 0.19, 0.265]
    def col(t):
        h = side(t, 0).z - side(t, 1).z; e = min(1, max(0.0, (1 - t) * 30)); vs = [d / h for d in band]; return vs + [vs[-1] + (1 - vs[-1]) * k / 14 for k in range(1, 15)] + [1 + k / 8 for k in range(1, 9)]
    paint = lambda i, j: 'black' if j == 0 else 'yellow' if j == 1 else 'red' if j == 2 else 'navy'
    for q in (1, -1): m.sheet([[both([side(t, v)], q)[0] for v in col(t)] for t in ts], 'navy', flip=q < 0, face=paint)
    # the raised quarters, their side panel set in between the rubbers, and the transom
    up = np.linspace(0.02, QUARTER, 60); hi = lambda x: V((aft(x, BREADTH(x) - 0.1, TOP(x), 2.68), BREADTH(x) - 0.1, TOP(x))); lo = lambda x: V((aft(x, BREADTH(x), SHEER(x), 2.68), BREADTH(x), SHEER(x)))
    for q in (1, -1): m.sheet([[both([lo(x).lerp(hi(x), k / 6)], q)[0] for k in range(7)] for x in up], 'navy', flip=q > 0)
    edge = [hi(0.0).lerp(lo(0.0), k / 8) for k in range(8)] + [side(0, v) for v in col(0)]; zt = TOP(0)
    def across(p, u): b = max(p.y, 1e-3); return (aft(0, b * u, p.z, 2.68), b * u, p.z)
    rows = [hi(0)] + [V((0, edge[0].y - 0.0, zt - d)) for d in band[1:]] + [p for p in edge if p.z < zt - 0.3]; m.sheet([[across(p, u) for u in np.linspace(-1, 1, 33)] for p in rows], 'navy', flip=False, face=lambda i, j: ('black', 'yellow', 'red')[i] if i < 3 else 'navy')
    for q in (1, -1): zc = SHEER(0); [m.sheet([[(lambda p: (p[0] - 0.006, p[1], p[2]))(across(V((0, 2.66, zc - d)), q * u)) for u in np.linspace(0.76, 0.995, 8)] for d in (a, b)], mat, flip=q < 0) for a, b, mat in ((0.1, 0.19, 'yellow'), (0.19, 0.265, 'red'))]
    # rubbers: the lower one from the stem right round on to the transom, the upper over the quarters, joined at the corners
    def rubber(path, r, squash=0.85): m.tube(path, r, 'black', 14)
    low = [side(t, 0.0) + V((0, 0.02, 0)) for t in 1 - (1 - np.linspace(0, 1, 140)) ** 1.7 * 1.0 - 0.0008 * np.linspace(0, 1, 140)]
    for q in (1, -1):
        rubber(both([V(across(V((0, 2.68, SHEER(0))), u)) + V((-0.03, 0, 0)) for u in (0.78, 0.86, 0.93, 0.975)] + low[1:], q), 0.105); head = [hi(x) + V((0, 0.03, 0)) for x in np.linspace(0.04, QUARTER, 60)]; rubber(both([V(across(V((0, 2.6, TOP(0))), u)) + V((-0.03, 0, 0)) for u in (0, 0.2, 0.4, 0.6, 0.8, 0.95)] + head, q), 0.11)
        rubber(both([hi(0.02) + V((-0.01, 0.03, 0)), lo(0.02) + V((-0.01, 0.03, 0))], q), 0.1)
        for x in np.arange(1.6, 16.5, 2.35): p, e = side(x / BOW, 0) + V((0, 0.02, 0)), side(x / BOW + 0.002, 0) - side(x / BOW - 0.002, 0); m.turned([(-0.012, 0.106), (-0.012, 0.1115), (0.012, 0.1115), (0.012, 0.106)], (p.x, p.y * q, p.z), (e.x, e.y * q, e.z), 'black', 16)
        # spray rails, stepped out of the topsides forward; the chine's own; the steps let in at the waterline
        for (a, za), (b, zb), w, first in (((92, 668), (520, 713), 0.065, 0), ((92, 728), (420, 757), 0.09, 2)):  # the lower one starts at the stem itself
            pts = [D(a + (b - a) * k / 30, za + (zb - za) * k / 30) for k in range(31)]; s = [math.sin(min(1, (k + first) / 3, (30 - k) / 6) * 1.57) for k in range(31)]
            rows = [[both([hull_at(x, z + dz, o * u)], q)[0] for dz, o in ((0.12, 0.001), (0.012, w), (-0.012, w), (-0.03, 0.001))] for (x, z), u in zip(pts[:1] + pts, [0] + s)]; m.sheet(rows, 'navy', smooth=False, flip=q < 0)
        for px in (918, 952, 997, 1034): x, z = D(px, 744); p = hull_at(x, z, 0.004); m.box((x - 0.085, x + 0.085), sorted((q * (p.y - 0.05), q * (p.y + 0.008))), (z - 0.035, z + 0.035), 'black', 0.01)
        letters(m, '17-11', 'BarlowSemiCondensedwght600', 0.5, onhull(X(282), D(282, 671)[1], q, 0.012), 'white', 1.05)
        flag(m, plane(hull_at, X(148), D(148, 643)[1], q, 0.01), 0.36)
        # below: bilge keels that guard the propellers, a rudder, the thruster's mouth
        m.slab([(X(px), q * 1.15, D(px, py)[1]) for px, py in ((968, 813), (1050, 866), (1355, 868), (1355, 818))], (0, q * 0.09, 0), 'black', 0.02); m.slab([(X(px), q * 1.17, D(px, py)[1]) for px, py in ((1390, 800), (1396, 856), (1422, 856), (1446, 800))], (0, q * 0.05, 0), 'black', 0.01)
        x, z = D(367, 828); p = side(x / BOW, 1.5); m.turned([(-0.05, 0.24), (0.02, 0.24), (0.02, 0.2), (-0.04, 0.2)], (x, p.y * q + 0.0, z), (0, q, 0), 'steel', 20)
    # marks of the draught by the stem, and what hangs on the transom: exhausts, a socket and its pipes, four rams for the trim tabs, bow roller plate
    for q in (1, -1):
        for t, z in (('10', 0.05), ('12', 0.25), ('14', 0.45)): letters(m, t, 'BarlowSemiCondensedwght600', 0.1, onhull(STEM(z) - 0.27, z - 0.05, q, 0.008), 'white')
        for k in range(27): z = -0.02 + 0.02 * k; shape(m, [(-0.03, -0.004), (0.03, -0.004), (0.03, 0.004), (-0.03, 0.004)], onhull(STEM(z) - 0.13, z, q, 0.008), 'white')
    back = lambda y, z, o=0.0: V((aft(0, y, z, 2.68) - o, y, z)); n = V((-1, 0, 0.12)).normalized()
    letters(m, "ST MARY'S LIFEBOAT", 'Cabinwght600', 0.135, lambda u, v: back(-u, 1.2 + v, 0.006), 'yellow', 1.08)
    for q in (1, -1):
        m.turned([(0, 0.21), (0.03, 0.21), (0.05, 0.19), (0.05, 0.165), (0.02, 0.16), (0.02, 0.0)], back(q * 0.98, 0.76), n, 'alloy', 28)
        p = back(q * 0.98, 0.76, 0.045); m.beam(p + V((0, 0, -0.18)), p + V((0, 0, 0.18)), 0.03, 0.02, 'alloy'); m.turned([(0, 0.05), (0.1, 0.045), (0.11, 0.02)], back(q * 1.32, 1.02), n, 'steel', 12)
        for y0, y1 in ((0.52, 0.52), (1.6, 1.72)):
            a, b = back(q * y0, 0.62, 0.05), back(q * y1, 0.02, 0.2); m.box((a.x - 0.03, a.x + 0.06), sorted((a.y - 0.07, a.y + 0.07)), (a.z - 0.09, a.z + 0.09), 'steel', 0.01); m.tube([a, a.lerp(b, 0.55)], 0.04, 'steel', 10); m.tube([a.lerp(b, 0.5), b], 0.022, 'steel', 10); m.beam(b + V((0, 0, 0.03)), b + V((-0.02, 0, -0.12)), 0.1, 0.03, 'steel')
            for w in (-0.075, 0.075): m.tube(mitre([a + V((-0.05, w, 0.1)), a + V((-0.13, w, 0.06)), a.lerp(b, 0.9) + V((-0.07, w, 0)), a.lerp(b, 0.95) + V((0.04, w, 0))], 0.05), 0.011, 'steel', 6)
        m.tube(mitre([back(q * 0.2, 0.9, 0.03), back(q * 0.42, 0.86, 0.06), back(q * 0.52, 0.66, 0.06)], 0.14, 6), 0.022, 'steel', 8)
    p = back(0, 0.9); m.box((p.x - 0.03, p.x + 0.04), (-0.3, 0.3), (0.77, 1.02), 'steel', 0.01); [stud(m, back(y, z, 0.034), n, 0.013, 'steel') for y in (-0.25, 0, 0.25) for z in (0.8, 0.99)]
    # plates laid over the rubber: at the stem head and in the middle of the stern
    m.sheet([[(BOW + 0.03 - 0.0 - 0.07 * abs(y / 0.3) ** 1.7 + 0.13 * math.cos(a), y, SHEER(17.1) + 0.02 + 0.128 * math.sin(a)) for a in np.linspace(-1.1, 1.9, 9)] for y in np.linspace(-0.3, 0.3, 13)], 'black', 0.008, flip=False)
    m.sheet([[(back(y, TOP(0)).x - 0.03 - 0.122 * math.cos(a), y, TOP(0) + 0.122 * math.sin(a)) for a in np.linspace(-0.8, 1.9, 9)] for y in np.linspace(-0.4, 0.4, 5)], 'black', 0.008, flip=True)

def decks(m):
    # the side and fore decks follow the sheer with a camber; the stern deck is level, up at the head of the quarters; three steps join them each side
    lift = 0.075; z = lambda x, y: SHEER(x) + lift + 0.06 * (1 - (y / max(0.3, BREADTH(x))) ** 2); xs = np.linspace(X(1175), 17.0, 80)
    m.sheet([[(x, y * max(0.03, BREADTH(x) - 0.05), z(x, y * BREADTH(x))) for y in np.linspace(-1, 1, 25)] for x in xs], 'deck', flip=False)
    x1 = X(1185); ZA = TOP(1.0) + 0.06; m.sheet([[(aft(x, y * (BREADTH(x) - 0.14), ZA, 2.68), y * (BREADTH(x) - 0.14), ZA + 0.02 * (1 - y * y)) for y in np.linspace(-1, 1, 17)] for x in np.linspace(0.0, x1, 16)], 'deck', flip=False)
    for q in (1, -1):
        for k in range(4): x = x1 + 0.22 * k; h = ZA - (ZA - z(x1 + 0.75, 2.3)) * k / 4; m.box((x - (0.02 if k else 0.3), x + 0.24), sorted((q * 1.86, q * 2.72)), (h - 0.32, h - 0.004), 'deck', 0.02)
        # the pale margin plates the stanchions stand on
        rows = [[(lambda b, s: (x, q * (b - w), s + dz))(BREADTH(x), SHEER(x) + lift) for w, dz in ((0.0, 0.02), (0.02, 0.055), (0.15, 0.06), (0.17, 0.01))] for x in np.linspace(X(1080), X(360), 60)]; m.sheet(rows, 'grey', smooth=False, flip=q < 0)
        up = np.linspace(0.3, QUARTER, 44); m.sheet([[(aft(x, BREADTH(x), TOP(x), 2.68), q * (BREADTH(x) - 0.1 - w), TOP(x) + dz) for w, dz in ((-0.02, 0.09), (0.0, 0.125), (0.13, 0.125), (0.15, 0.06))] for x in up], 'grey', smooth=False, flip=q < 0)
        for px in (300, 200): x = X(px); b = BREADTH(x) - 0.22; m.box((x - 0.35, x + 0.35), sorted((q * (b - 0.09), q * (b + 0.09))), (z(x, b) - 0.06, z(x, b) + 0.05), 'grey', 0.02, Matrix.Rotation(q * math.atan2(BREADTH(x + 0.3) - BREADTH(x - 0.3), 0.6), 4, 'Z'))
        for px, y0 in ((211, 0.27), (424, 0.24), (1350, 0.4)):  # pairs of bollards
            x = X(px); b = BREADTH(x) - y0; h = z(x, b) if px < 1200 else ZA; a = math.atan2(BREADTH(x + 0.3) - BREADTH(x - 0.3), 0.6); m.box((x - 0.26, x + 0.26), sorted((q * (b - 0.075), q * (b + 0.075))), (h, h + 0.035), 'grey', 0.01, Matrix.Rotation(q * a, 4, 'Z'))
            for e in (-0.15, 0.15): m.turned([(0, 0.055), (0.14, 0.05), (0.15, 0.075), (0.18, 0.075), (0.19, 0.05)], (x + e * math.cos(a), q * (b + e * math.sin(a)), h + 0.03), (0, 0, 1), 'grey', 16)
    return z, ZA

def house(m, z, ZA):
    # sides, blue at the foot. px, py on the side elevation throughout
    foot = lambda px: 742 + (1450 - px) * 0.0231 - (SHEER(X(px)) - 0.02) / S + 0.1 / S
    for q in (1, -1):
        out = lambda px, py, o=0.0: (lambda p: (p.x, p.y * q, p.z))(wall(px, py, o))
        cols = [412, 440, 485, 520, 600, 700, 800, 900, 1000, 1088, 1126, 1205]; top = lambda px: 533 if px < 520 else 541; m.sheet([[out(px, foot(px) + (599 - foot(px)) * k / 3) for k in range(4)] + [out(px, y) for y in (597, 570, top(px))] for px in cols], 'coam', smooth=False, flip=q < 0, face=lambda i, j: 'coam' if j < 3 else 'orange' if i < 10 else None)
        f0 = lambda k: 590 - (590 - 556) * k; bk = lambda k: 1126 - 38 * max(0, (k - 0.346) / 0.654)  # its ends lean: forward under the brow, and aft
        m.sheet([[out(f0(k) + (bk(k) - f0(k)) * u, 541 - (541 - 414) * k) for k in (0, 0.2, 0.346, 0.6, 0.8, 1)] for u in np.linspace(0, 1, 14)], 'orange', smooth=False, flip=q < 0)
        m.tube(mitre([out(500, 547, 0.0), out(500, 547, 0.07), out(988, 547, 0.07), out(988, 547, 0.0)], 0.06), 0.017, 'grey', 8)
        for px in range(560, 980, 70): m.tube([out(px, 547, 0.0), out(px, 547, 0.07)], 0.012, 'grey', 6)
        # the bright metal panels along the foot: lockers with red flaps over a punched cross, and open ports to the deck gear
        for a, b, things in ((492, 748, ((524, 'flap'), (567, 'port'), (614, 'flap'), (649, 'flap'), (712, 'port'))), (802, 972, ((862, 'port'), (820, 'door'), (957, 'flap')))):
            flat(m, lambda u, v: wall(u, v, 0.012), np.linspace(a, b, 10), (595, 551), 'galv', q)
            for px in list(range(a + 5, b, 14)): [stud(m, out(px, py, 0.012), (0, q, 0), 0.011, 'galv') for py in (592, 554)]
            for px, kind in things:
                w = 13 if kind != 'port' else 17; rect = lambda a, b, c, d: [out(a, d, 0.0), out(b, d, 0.0), out(b, c, 0.0), out(a, c, 0.0)] if q > 0 else [out(b, d, 0.0), out(a, d, 0.0), out(a, c, 0.0), out(b, c, 0.0)]
                if kind == 'flap':
                    flat(m, lambda u, v: wall(u, v, 0.03 + (0.012 if v > 560 else 0)), (px - w, px + w), (577, 552), 'red', q); [flat(m, lambda u, v: wall(u, v, 0.0145), (px + d, px + d + 9), (y + 7, y), 'hole', q) for d in (-10.5, 1.5) for y in (580, 588.5)]
                elif kind == 'door': flat(m, lambda u, v: wall(u, v, 0.02), (px - w, px + w), (594, 552), 'orange', q)
                else:
                    window(m, [(lambda p: (p[0], p[1] + q * 0.012, p[2]))(p) for p in rect(px - w, px + w, 556, 592)], 0.06, 0.02, 'dark', 9, 'galv'); m.tube(mitre([out(px + 4, 588, 0.02), out(px + 4, 572, 0.03), out(px - 5, 572, 0.03)], 0.05), 0.022, 'grey', 8); m.turned([(0, 0.035), (0.09, 0.035)], out(px + 4, 590, 0.03), (0, 0, 1), 'red', 10)
        # windows; the foremost follows the brow, with its blind box over it
        r4 = lambda a, b, c, d, e=0, f=0: [out(a + f, d), out(b, d), out(b, c), out(a + e, c)] if q > 0 else [out(b, d), out(a + f, d), out(a + e, c), out(b, c)]
        window(m, r4(588, 629, 432, 477, -6, 10), 0.09); window(m, r4(652, 699, 434, 480), 0.1); window(m, r4(724, 771, 434, 480), 0.1); window(m, r4(873, 909, 440, 492), 0.1); window(m, r4(938, 974, 440, 492), 0.1)
        sun = [wall(px, 421, 0.0) for px in (572, 640)]; a, b = [(p.x, p.y * q + q * 0.07, p.z) for p in sun]; m.beam(a, b, 0.15, 0.13, 'white', round=0.02)
        # lettering and the flag
        rd = lambda px, py, o: (lambda u, v: (lambda p: (p.x, p.y * q, p.z))(wall(px + q * u / S, py - v / S, o)))
        letters(m, 'Lifeboats', 'FiraSanswght500', 0.3, rd(785, 533, 0.006), 'ink'); flag(m, lambda u, v, o: rd(818, 481, 0.005 + o)(u, v), 0.52)
        w = 1.12; pl = [(math.copysign(w / 2 - 0.05, c) + 0.05 * math.cos(t), math.copysign(0.035, s) + 0.05 * math.sin(t)) for c, s, t0 in ((1, 1, 0), (-1, 1, 1.571), (-1, -1, 3.142), (1, -1, 4.712)) for t in (t0 + j * 0.3927 for j in range(5))]; shape(m, pl, rd(648, 501, 0.006), 'white'); letters(m, 'RNLB THE WHITEHEADS', 'Cabinwght600', 0.074, lambda u, v: rd(648, 501, 0.009)(u, v - 0.037), 'inkblack', 0.9)
        # the A-frame for lifting people aboard: two legs, tackle, a bag for the strop, a lamp
        apex = V(out(1000, 392, 0.24)); legs = [V(out(952, 528, 0.03)), V(out(1062, 540, 0.05))]
        for g in legs: m.tube([apex, g], 0.026, 'grey', 8); m.box((g.x - 0.05, g.x + 0.05), sorted((g.y - q * 0.05, g.y + q * 0.02)), (g.z - 0.06, g.z + 0.06), 'grey', 0.01)
        for k in range(5): m.tube([apex + V((0.02 * k - 0.04, q * 0.03, -0.05)), legs[1] + V((0.03 + 0.012 * k, q * 0.05, 0.1))], 0.008, 'rope', 5)
        m.tube([apex + V((0, q * 0.04, -0.1)), V(out(990, 470, 0.09)), V(out(985, 540, 0.05))], 0.007, 'rope', 5); m.turned([(0, 0.02), (0.05, 0.07), (0.2, 0.095), (0.36, 0.08), (0.42, 0.03)], V(out(1077, 588, 0.12)), (0, 0, 1), 'redcloth', 14); m.turned([(0, 0.03), (0.02, 0.06), (0.11, 0.075), (0.115, 0.06)], apex + V((0, 0, 0.09)), (0.2, q, -0.35), 'black', 14)
        m.beam(out(652, 622, 0.05), out(1060, 622, 0.05), 0.022, 0.022, 'grey'); [m.box((X(px) - 0.07, X(px) + 0.07), sorted((out(px, 612)[1], out(px, 612, 0.012)[1])), (D(px, 612)[1], D(px, 612)[1] + 0.13), 'white', 0.004) for px in (675, 1000)]
    # the trunk ahead of the wheelhouse: sloping lid, three hatches, a locker on the port side
    lid = lambda px: 533 - (px - 418) * 0.2; tr = lambda px, u: V((X(px), u * (wall(px, 541).y - 0.06), D(px, lid(px))[1] + 0.05 * (1 - u * u)))
    m.sheet([[tr(px, u) for u in np.linspace(-1, 1, 13)] for px in np.linspace(418, 600, 8)], 'orange', flip=True); e = [wall(px, 533) for px in (412, 440, 485, 520, 600)]
    for q in (1, -1): m.sheet([[(p.x, p.y * q, p.z) for p in (wall(px, 533 + 8 * min(1, max(0, (px - 485) / 35))), tr(max(px, 418), 1))] for px in [412] + [418 + 26 * k for k in range(8)]], 'orange', smooth=False, flip=q < 0)
    ys = np.linspace(-1, 1, 9); m.sheet([[(X(412), y * wall(412, 560).y, SHEER(X(412)) + 0.02), (X(412), y * wall(412, 560).y, D(412, 533)[1]), tuple(tr(418, y))] for y in ys], 'orange', smooth=False, flip=True)
    for u in (-0.55, 0, 0.55):
        c = [tr(px, u + d) for px, d in ((448, -0.17), (448, 0.17), (500, 0.17), (500, -0.17))]; nn = (c[1] - c[0]).cross(c[3] - c[0]).normalized(); nn = nn if nn.z > 0 else -nn; m.slab([p + nn * 0.004 for p in c], nn * 0.035, 'orange', 0.012); mid = lambda s, t: c[0].lerp(c[1], s).lerp(c[3].lerp(c[2], s), t) + nn * 0.04
        for s in (0.25, 0.75): m.box((mid(s, 0.9).x - 0.04, mid(s, 0.9).x + 0.04), (mid(s, 0.9).y - 0.02, mid(s, 0.9).y + 0.02), (mid(s, 0.9).z - 0.01, mid(s, 0.9).z + 0.025), 'alloy', 0.005)
        a, b = mid(0.25, 0.2), mid(0.75, 0.2); m.tube(mitre([a, a + nn * 0.05, b + nn * 0.05, b], 0.03), 0.009, 'alloy', 6)
    zz = z(X(395), 0.5); m.box((X(412), X(412) + 0.52), (0.2, 0.92), (zz - 0.02, zz + 0.34), 'orange', 0.05, Matrix.Rotation(0.16, 4, 'Y')); m.box((X(412) + 0.07, X(412) + 0.45), (0.29, 0.83), (zz + 0.31, zz + 0.37), 'orange', 0.015, Matrix.Rotation(0.16, 4, 'Y')); m.box((X(412) - 0.02, X(412) + 0.03), (-1.0, -0.45), (zz + 0.02, zz + 0.4), 'orange', 0.02)
    # the wheelhouse front: five panes under a brow, leaning out to the top
    plan = lambda f, b, w: [V((f, 0.0, 0)), V((f - 0.02, 0.56, 0)), V((f - 0.24, 1.26 if w > 1.7 else 1.2, 0)), V((b, w, 0))]
    def tier(f, bpx, py): p = plan(X(f), X(bpx), wall(bpx, py).y); zq = D((f + bpx) / 2, py)[1]; r = [V((a.x, a.y, zq)) for a in p]; return [V((a.x, -a.y, a.z)) for a in r[:0:-1]] + r[1:]
    sill, head, brow = tier(541, 576.3, 490), tier(514, 558.7, 424), tier(505, 555.5, 410); base = [V((p.x + 0.12, p.y * 1.0, D(560, 512)[1] - 0.05)) for p in sill]
    base[0].x -= 0.12; base[-1].x -= 0.12; base[0].y, base[-1].y = -wall(590, 541).y, wall(590, 541).y; base[0].x = base[-1].x = X(590); base[0].z = base[-1].z = D(590, 541)[1]
    for a, b in ((base, sill), (sill, head), (head, brow)): m.sheet([a, b], 'orange', smooth=False, flip=False)
    for k in range(5):
        a, b, c, d = sill[k], sill[k + 1], head[k + 1], head[k]; at = lambda s, t: a.lerp(b, s).lerp(d.lerp(c, s), t); g = 0.09 if k in (1, 2, 3) else 0.2; w = window(m, [at(g, 0.17), at(1 - g, 0.17), at(1 - g, 0.92), at(g, 0.92)], 0.1, lift=0.022 if 0 < k < 4 else 0.06)[0]
        p, r = at(0.06, 1.03) + w * 0.08, at(0.94, 1.03) + w * 0.08; m.beam(p, r, 0.15, 0.13, 'white', up=(0, 0, 1), round=0.02); s = at(0.8 if k != 4 else 0.3, 0.92) + w * 0.04; e = at(0.74 if k != 4 else 0.35, 0.3) + w * 0.035; m.tube([s, e], 0.009, 'black', 6); m.beam(at(0.74 if k != 4 else 0.35, 0.72) + w * 0.032, at(0.74 if k != 4 else 0.35, 0.14) + w * 0.03, 0.012, 0.022, 'black')
    f = lambda u, v: (lambda t: base[2].lerp(base[3], 0.5).lerp(sill[2].lerp(sill[3], 0.5), t) + V((0.012, u, 0)))((v + D(541, 508)[1] + 0.05 - base[2].z) / (sill[2].z - base[2].z)); letters(m, 'RNLI', 'FiraSanswght600', 0.19, f, 'ink', 1.5)
    # the roof: a hipped edge, then a flat crown sloping a little aft; a cut-out in it aft of centre is the way down to the cockpit
    rim = lambda px: V((X(px), wall(px, 408 if px > 556 else 410).y, D(px, 409 - (px - 556) * 0.004)[1])); crown = lambda px, u: V((X(px), u * 1.42, D(px, 390 + max(0, px - 870) * 0.055)[1] + 0.03 * (1 - u * u)))
    pxs = [556, 640, 760, 880, 1000, 1088]
    for q in (1, -1):
        m.sheet([[(p.x, p.y * q, p.z) for p in (wall(px, 414), rim(px), crown(max(px, 600), 1))] for px in pxs], 'orange', smooth=False, flip=q < 0)
        # louvres and side lights
        a = [rim(px).lerp(crown(px, 1), 0.45) for px in (726, 778)]; m.beam((a[0].x, a[0].y * q, a[0].z + 0.012), (a[1].x, a[1].y * q, a[1].z + 0.012), 0.11, 0.03, 'dark')
    cf = [crown(600, u) for u in (-1, -0.45, 0.45, 1)]
    m.sheet([[brow[0], cf[0]], [brow[1], cf[0].lerp(cf[1], 0.35)], [brow[2], cf[1]], [brow[3], cf[2]], [brow[4], cf[3].lerp(cf[2], 0.35)], [brow[5], cf[3]]], 'orange', smooth=False, flip=False)
    m.sheet([[crown(px, u) for u in np.linspace(-1, 1, 13)] for px in (600, 660, 760, 850)], 'orange', flip=True); m.sheet([[crown(px, u) for u in np.linspace(-1, 1, 13)] for px in (850, 940, 1030, 1085)], 'deck', flip=True)
    for q in (1, -1): m.beam(crown(858, q * 0.985) + V((0, 0, 0.03)), crown(1085, q * 0.985) + V((0, 0, 0.03)), 0.05, 0.09, 'orange')
    # the after end, open in the middle: a door and a window at the back of the cockpit, steps up to port, the crane to starboard; a locker runs aft each side
    XB = X(1003); zr = lambda px: crown(px, 0).z; W = 0.74
    m.box((XB, XB + 0.05), (-W, W), (ZA - 0.05, zr(1003) - 0.02), 'orange', 0.004)
    m.sheet([[(x, y, zr(PX(x)) - 0.07) for y in (-W, W)] for x in (XB, X(1085))], 'orange', smooth=False, flip=False)
    d = lambda y, h: V((XB, y, ZA + h)); m.slab([d(0.5, 0.12), d(-0.18, 0.12), d(-0.18, 1.82), d(0.5, 1.82)], (-0.05, 0, 0), 'orange', 0.06); [window(m, [d(0.36, h) + V((-0.05, 0, 0)), d(-0.04, h) + V((-0.05, 0, 0)), d(-0.04, h + 0.42) + V((-0.05, 0, 0)), d(0.36, h + 0.42) + V((-0.05, 0, 0))], 0.05, 0.03) for h in (0.55, 1.22)]; window(m, [d(-0.32, 1.12), d(-0.66, 1.12), d(-0.66, 1.72), d(-0.32, 1.72)], 0.08)
    for h in (0.35, 0.95, 1.6): m.box((XB - 0.09, XB - 0.04), (-0.22, -0.1), (ZA + h, ZA + h + 0.06), 'alloy', 0.008)
    m.tube(mitre([d(0.44, 0.75) + V((-0.05, 0, 0)), d(0.44, 0.75) + V((-0.11, 0, 0)), d(0.44, 1.15) + V((-0.11, 0, 0)), d(0.44, 1.15) + V((-0.05, 0, 0))], 0.04), 0.013, 'alloy', 8)
    for q in (1, -1):
        # the end walls lean, from the roof's edge down to the locker top; inner cheeks shut the cockpit's sides
        out = lambda px, py: (lambda p: V((p.x, p.y * q, p.z)))(wall(px, py)); top = [V((X(1088), y * q, zr(1085) + (0.0 if y < 1.43 else 0))) for y in (W, 1.42)] + [V((rim(1088).x, rim(1088).y * q, rim(1088).z)), out(1088, 414)]; low = [V((X(1128), y * q, D(1128, 497)[1])) for y in (W, 1.42, 1.62)] + [out(1126, 497)]
        m.sheet([top, low], 'orange', smooth=False, flip=q > 0); ins = lambda px, py: V((X(px), q * (W + 0.004), D(px, py)[1]))
        m.slab([ins(1003, 602), ins(1131, 602), ins(1131, 498), ins(1088, 398), ins(1003, 394)], (0, q * 0.04, 0), 'orange', 0.0)
        lk = [(1126, 497), (1129.5, 497.2), (1288, 511), (1308, 534), (1308, 603)]; a, b = W, 1.86
        m.sheet([[V((X(px), y * q, D(px, py)[1])) for px, py in lk] for y in (a, a + 0.001, b - 0.06, b - 0.001)], 'orange', smooth=False, flip=q > 0)
        for y, s in ((a, -1), (b, 1)): m.sheet([[V((X(px), y * q, D(px, py)[1])), V((X(px), y * q, D(px, 604)[1]))] for px, py in lk[:4]] + [[V((X(1308), y * q, D(1308, 534)[1])), V((X(1308), y * q, D(1308, 604)[1]))]], 'orange', smooth=False, flip=(q * s) > 0)
        m.beam((X(1118), q * (b + 0.02), D(1118, 499)[1]), (X(1285), q * (b + 0.02), D(1285, 513)[1]), 0.05, 0.03, 'grey'); m.slab([(X(px), q * (b + 0.002), D(px, py)[1]) for px, py in ((1205, 552), (1258, 552), (1258, 602), (1205, 602))], (0, q * 0.014, 0), 'orange', 0.004)
        for k in range(7): [stud(m, (X(1208 + k * 8), q * (b + 0.016), D(1208, py)[1]), (0, q, 0), 0.01, 'orange') for py in (555, 599)]
        for k in range(5): [stud(m, (X(px), q * (b + 0.016), D(px, 560 + k * 9)[1]), (0, q, 0), 0.01, 'orange') for px in (1208, 1256)]
        m.box((X(1308) - 0.012, X(1308)), sorted((q * 0.95, q * 1.35)), (ZA + 0.05, ZA + 0.27), 'dark', 0.004); m.box((X(1108) - 0.18, X(1108)), sorted((q * (b + 0.01), q * (b + 0.05))), (D(1108, 590)[1], D(1108, 545)[1]), 'red', 0.01)
        # the rafts in their white shells, strapped two and two
        for k in range(2):
            x0 = X(1284) + k * 0.47; zc = D(1246 - k * 40, 508)[1] + 0.05; m.box((x0, x0 + 0.44), sorted((q * 0.86, q * 1.72)), (zc, zc + 0.15), 'shell', 0.06, steps=3); m.box((x0 + 0.005, x0 + 0.435), sorted((q * 0.865, q * 1.715)), (zc + 0.155, zc + 0.31), 'shell', 0.06, steps=3)
            for y in (1.0, 1.29, 1.58): m.tube(mitre([(x0 - 0.008, q * y, zc - 0.03), (x0 - 0.008, q * y, zc + 0.318), (x0 + 0.448, q * y, zc + 0.318), (x0 + 0.448, q * y, zc - 0.03)], 0.05), 0.011, 'black', 5)
            for y in (0.95, 1.64): m.box((x0 - 0.03, x0 + 0.47), sorted((q * (y - 0.03), q * (y + 0.03))), (zc - 0.08, zc - 0.005), 'grey', 0.008)
        m.tube(mitre([(X(1200), q * 0.78, D(1200, 498)[1]), (X(1305), q * 0.78, D(1305, 498)[1]), (X(1305) - 0.02, q * 1.84, D(1305, 498)[1]), (X(1200), q * 1.84, D(1200, 498)[1])], 0.15), 0.02, 'grey', 8)
    # the steps, let into the port side
    for k in range(6): t = k / 6; x, h = X(1125 - 34 * t), D(1125, 500 - 100 * t)[1]; m.box((x - 0.1, x + 0.14), (0.84, 1.36), (h, h + 0.035), 'deck', 0.006); m.box((x + 0.1, x + 0.14), (0.84, 1.36), (h - 0.02, h + 0.2), 'orange', 0.0)
    for y in (0.8, 1.38): m.slab([(X(px), y, D(px, py)[1]) for px, py in ((1140, 500), (1112, 500), (1080, 398), (1100, 398))], (0, 0.03, 0), 'orange', 0.004)
    return crown

def bridge(m, crown):  # the upper steering position: a tub with a rounded, sloping front, bright metal round its rim, posts for the clear screen
    zb = lambda px: crown(px, 0).z - 0.03; k5 = lambda f, b, w: [(f, 0.0), (f - 0.03, w * 0.3), (f - 0.16, w * 0.62), (f - 0.42, w * 0.9), (f - 0.72, w), (b, w)]
    def ring(f, b, w, h, hb): p = k5(X(f), X(b), w); g = lambda x: h + (hb - h) * (X(f) - x) / (X(f) - X(b)); r = [V((x, y, g(x))) for x, y in p]; return [V((a.x, -a.y, a.z)) for a in r[:0:-1]] + r
    lo, hi = ring(628, 862, 1.44, zb(628), zb(862)), ring(668, 838, 1.2, D(668, 303)[1], D(838, 309)[1]); m.sheet([lo, hi], 'orange', smooth=False, flip=False)
    inn = [V((p.x - 0.05 * (p.x > X(800)), p.y * 0.955, p.z)) for p in hi]; bot = [V((p.x - 0.12 * (p.x > X(800)), p.y * 0.95, D(700, 385)[1])) for p in hi]; m.sheet([hi, inn, bot], 'orange', smooth=False, flip=False)
    for q in (1, -1): m.box((X(862), X(838) + 0.42), sorted((q * 0.94, q * 1.2)), (zb(862), D(838, 312)[1]), 'orange', 0.02); m.slab([lo[0] if q < 0 else lo[-1], V((X(838), q * 1.2, D(838, 309)[1])), V((X(838), q * 0.94, D(838, 309)[1])), V((X(862), q * 0.94, zb(862)))], (0.02, 0, 0), 'orange', 0)
    lift = V((0, 0, 0.11)); outw = [p + V((0.018 if p.x > X(760) else 0, 0.018 * (1 if p.y > 0 else -1), 0)) for p in hi]; m.sheet([[p - lift * 0.25 for p in outw], [p + lift for p in outw]], 'alloy', 0.008, smooth=False, flip=True)
    for a, b in zip(outw, outw[1:]):
        k = max(1, int((b - a).length / 0.07)); nn = (b - a).cross(V((0, 0, 1))).normalized(); nn = nn if nn.dot(V(((a + b).x / 2 - X(800), (a + b).y, 0))) > 0 else -nn
        for j in range(k): [stud(m, a.lerp(b, (j + 0.5) / k) + V((0, 0, h)), nn, 0.01) for h in (0.0, 0.085)]
    for i, p in enumerate(outw):
        if p.x > X(790): lean = V((0.2 if abs(p.y) < 0.9 else 0.1, 0.07 * (p.y / 1.2), 0.32 if p.x > X(740) else 0.24)); m.beam(p + V((0, 0, 0.02)), p + lean, 0.075, 0.014, 'alloy', up=(V((p.x - X(790), p.y, 0)).normalized())); [stud(m, p + lean * t + V((0.01, 0, 0)), (1, p.y * 0.6, 0), 0.009) for t in (0.35, 0.55, 0.75, 0.93)]
    # inside: the console, two seats under dark orange covers
    m.box((X(705), X(676)), (-0.85, 0.85), (D(700, 388)[1], D(700, 318)[1]), 'dark', 0.04); m.box((X(742), X(706)), (-0.95, 0.95), (D(700, 388)[1], D(700, 312)[1]), 'redcloth', 0.06, steps=3); m.sheet([[(x, y, zb(760) + 0.02) for y in (-1.1, 1.1)] for x in (X(840), X(700))], 'deck', flip=False)
    for y in (-0.42, 0.42): m.box((X(800), X(782)), (y - 0.3, y + 0.3), (zb(800) + 0.45, D(790, 290)[1]), 'redcloth', 0.07, steps=3); m.box((X(790), X(755)), (y - 0.27, y + 0.27), (zb(790) + 0.42, zb(790) + 0.6), 'redcloth', 0.05); m.tube([(X(778), y, zb(780)), (X(778), y, zb(780) + 0.45)], 0.05, 'grey')
    # on its front: a solar panel, horns, a floodlight each side, an aerial; RNLI and the side lights on its cheeks
    f = lambda y, t: lo[5].lerp(hi[5], t) + V((-0.03 * abs(y) / 0.4, y, 0)); s = [f(y, t) for y, t in ((-0.17, 0.42), (0.17, 0.42), (0.17, 0.84), (-0.17, 0.84))]; nn = (s[1] - s[0]).cross(s[3] - s[0]).normalized(); m.slab([p + nn * 0.05 for p in s], nn * 0.025, 'alloy', 0.004); grid = lambda a, b: s[0].lerp(s[1], a).lerp(s[3].lerp(s[2], a), b) + nn * 0.077
    for i in range(4):
        for j in range(8): m.slab([grid(0.07 + i * 0.22, 0.05 + j * 0.113), grid(0.27 + i * 0.22, 0.05 + j * 0.113), grid(0.27 + i * 0.22, 0.15 + j * 0.113), grid(0.07 + i * 0.22, 0.15 + j * 0.113)], nn * 0.002, 'solar', 0)
    h = f(-0.05, 0.2) + nn * 0.02; m.box((h.x - 0.01, h.x + 0.05), (h.y - 0.13, h.y + 0.13), (h.z - 0.08, h.z + 0.08), 'grey', 0.01); [m.turned([(0, 0.03), (0.1, 0.022), (0.2, 0.03), (0.27, 0.07), (0.275, 0.05)], h + V((0.05, dy, 0.03)), (1, dy * 2, 0.02), mat, 14) for dy, mat in ((0.09, 'steel'), (-0.09, 'black'))]; m.turned([(0, 0.03), (0.06, 0.03), (0.08, 0.05), (0.2, 0.045), (0.26, 0.02)], crown(612, -0.42), (0, 0, 1), 'black', 12)
    for q in (1, -1):
        for x, y, r in ((X(560), 1.5, 0.085), (X(600), 0.9, 0.0)):
            if r: p = V((x, q * y, D(556, 404)[1])); m.tube([p, p + V((0.02, 0, 0.12))], 0.02, 'black', 8); m.turned([(-0.05, 0.03), (-0.03, 0.07), (0.05, r), (0.06, r), (0.055, r * 0.85)], p + V((0.05, 0, 0.17)), (1, q * 0.15, 0.05), 'black', 18); m.turned([(0, r * 0.86), (0.008, r * 0.5), (0.01, 0)], p + V((0.1, q * 0.007, 0.172)), (1, q * 0.15, 0.05), 'lamp', 18)
        zl = lambda px: zb(628) + (zb(862) - zb(628)) * (px - 628) / 234; zh = lambda px: D(668, 303)[1] + (D(838, 309)[1] - D(668, 303)[1]) * (px - 668) / 170
        ch = lambda px, py, o=0.0: (lambda z: V((X(px), q * (1.44 - 0.24 * (z - zl(px)) / (zh(px) - zl(px)) + o), z)))(D(px, py)[1]); letters(m, 'RNLI', 'FiraSanswght600', 0.42, lambda u, v: ch(765 + q * u / S, 372 - v / S, 0.007), 'ink', 0.95)
        a, b = ch(735, 325, 0.05), ch(788, 325, 0.05); m.beam(a, b, 0.13, 0.17, 'dark'); m.turned([(-0.06, 0.05), (0.06, 0.05)], a.lerp(b, 0.12) + V((0, q * 0.05, 0)), (0, 0, 1), 'port' if q > 0 else 'starboard', 12)
        br = ch(832, 378); m.slab([br + V((0.18, 0, 0)), br + V((-0.18, 0, 0)), br + V((-0.1, q * 0.3, 0.02)), br + V((0.1, q * 0.3, 0.02))], (0, 0, 0.02), 'grey', 0.004); foot = br + V((0, q * 0.2, 0.03)); top = V((X(752), q * 1.72, D(752, 20)[1])); j = foot.lerp(top, 0.42); m.turned([(0, 0.07), (0.1, 0.06), (0.14, 0.03)], foot, (0, 0, 1), 'black', 12); m.tube([foot, j], 0.022, 'black', 8); m.tube([j, foot.lerp(top, 0.47), top], [0.016, 0.012, 0.006], 'white', 6)

def mast(m, crown, dome=True):  # the pipe arch over the bridge, with the radar and aerials
    zb = crown(850, 0).z; zt = D(800, 208)[1]; G = 'grey'
    for px0, px1 in ((838, 822), (775, 795)):
        pts = [(X(px0), 1.07, D(px0, 312)[1]), (X(px1), 1.02, zt - 0.3), (X(px1), 0.62, zt), (X(px1), 0, zt)]; m.tube(mitre(pts + [(x, -y, z) for x, y, z in pts[-2::-1]], 0.42, 8), 0.038, G, 12)
    for q in (1, -1):
        for k in (0.18, 0.42, 0.66, 0.88): z = D(800, 312)[1] + (zt - 0.3 - D(800, 312)[1]) * k; m.tube([(X(838 - 16 * k), q * (1.07 - 0.05 * k), z), (X(775 + 20 * k), q * (1.07 - 0.05 * k), z)], 0.024, G, 8)
        a = V((X(808), q * 0.7, zt)); b = V((X(800), q * 1.62, zt + 0.02)); m.tube([V((X(795), q * 0.7, zt)), b], 0.018, G, 8); m.tube([V((X(822), q * 0.7, zt)), b], 0.018, G, 8); m.turned([(-0.03, 0.03), (0.03, 0.03)], b, (0, 0, 1), G, 10)
        for y, px, ht, r in ((0.95, 800, 1.95, 0.011), (0.55, 826, 1.35, 0.009)): p = V((X(px), q * y, zt)); m.tube([p, p + V((0, 0, 0.25))], 0.018, 'alloy', 8); m.tube([p + V((0, 0, 0.25)), p + V((-0.03, q * 0.05, ht))], [r, 0.005], 'white', 6)
    m.box((X(822), X(770)), (-0.36, 0.36), (zt - 0.02, zt + 0.03), G, 0.01); m.box((X(806), X(778)), (-0.2, 0.2), (zt + 0.03, zt + 0.24), 'shell', 0.06, steps=3); m.turned([(0, 0.08), (0.06, 0.08)], (X(792), 0, zt + 0.23), (0, 0, 1), 'shell', 16)
    c = V((X(792), 0, zt + 0.35)); t = V((0.18, 0.98, 0)).normalized(); m.beam(c - t * 0.98, c + t * 0.98, 0.13, 0.12, 'shell', round=0.035); up = t.cross(V((0, 0, 1))); up = up if up.x > 0 else -up; letters(m, 'FURUNO', 'FiraSanswght600', 0.075, lambda u, v: c + up * 0.0675 + V((-t.y * 0, 0, 0)) + t * u + V((0, 0, v - 0.035)), 'blue', 1.9)
    x = X(846); m.tube([(x, 0, zt - 0.02), (x, 0, zt + 1.42)], 0.034, G, 12); m.tube([(x, 0, zt + 0.35), (X(822), 0, zt)], 0.02, G, 8); [m.tube([(x, 0, zt + 0.3), (X(822), q * 0.3, zt)], 0.018, G, 8) for q in (1, -1)]; z = zt + 1.06; m.tube([(x, -0.62, z), (x, 0.62, z)], 0.02, G, 8); m.slab([(x - 0.12, -0.1, z), (x - 0.12, 0.1, z), (x + 0.34, 0.05, z), (x + 0.34, -0.05, z)], (0, 0, 0.012), G, 0.003)
    m.turned([(0, 0.035), (0.12, 0.035)], (x + 0.29, 0, z + 0.012), (0, 0, 1), 'lamp', 12); m.turned([(0.12, 0.045), (0.14, 0.045), (0.145, 0.02)], (x + 0.29, 0, z + 0.012), (0, 0, 1), 'black', 12); m.tube([(x, 0, zt + 1.42), (x, 0, zt + 1.85)], 0.024, 'shell', 10)
    if dome: m.turned([(0, 0.04), (0.04, 0.06), (0.05, 0.075), (0.26, 0.075), (0.27, 0.09), (0.31, 0.09), (0.32, 0.075), (0.5, 0.075), (0.53, 0.05)], (x, 0, zt + 1.85), (0, 0, 1), 'shell', 20); m.turned([(0.27, 0.0905), (0.27, 0.093), (0.31, 0.093), (0.31, 0.0905)], (x, 0, zt + 1.85), (0, 0, 1), G, 20)
    for q in (1, -1): m.turned([(0, 0.03), (0.02, 0.055), (0.16, 0.05), (0.19, 0.02)], (x, q * 0.5, z + 0.03), (0, 0, 1), 'shell', 12); m.tube([(x, q * 0.62, z), (X(838), q * 0.95, zt)], 0.004, 'grey', 4)
    m.tube([(x, 0, zt + 0.7), (x - 0.28, 0.22, zt + 0.62)], 0.016, G, 8); m.turned([(0, 0.05), (0.03, 0.055), (0.05, 0.05), (0.17, 0.045), (0.19, 0.03)], (x - 0.28, 0.22, zt + 0.63), (0, 0, 1), 'beacon', 14); m.turned([(-0.1, 0.045), (-0.09, 0.05), (0, 0.05)], (x - 0.28, 0.22, zt + 0.61), (0, 0, 1), 'amber', 12); m.tube([(x, 0, zt + 0.66), (x + 0.2, -0.42, zt + 0.85)], 0.008, 'black', 5); m.turned([(0, 0.02), (0.1, 0.035), (0.13, 0.01)], (x + 0.2, -0.42, zt + 0.83), (0, 0, 1), 'black', 10)
    for k in range(3): m.tube([(x + 0.2, -0.42, zt + 0.84), (x + 0.2 + 0.07 * math.cos(k * 2.1), -0.42 + 0.07 * math.sin(k * 2.1), zt + 0.84)], 0.005, 'black', 4); m.turned([(-0.02, 0.018), (0.02, 0.018)], (x + 0.2 + 0.08 * math.cos(k * 2.1), -0.42 + 0.08 * math.sin(k * 2.1), zt + 0.84), (0, 0, 1), 'black', 6)
    for q in (1, -1): m.tube(mitre([(X(845), q * 0.03 + 0.0, crown(850, 0).z + 0.02), (X(850), q * 0.4, zt - 0.9), (X(822), q * 0.4, zt)], 0.1), 0.02, G, 8) if q > 0 else None

def boatdeck(m, crown, ZA):  # the inflatable under its orange cover, rails, the crane, lifebuoys
    ln = 2.95; x0 = X(1078); n = 40; rows = []
    for i in range(n + 1):  # the cover: a peak over the outboard, taut along the middle, sagging between the tubes, drawn in at the bow and closed at the stern
        t = i / n; shut = min(1, t / 0.07) ** 0.5; w = 0.86 * min(1, (1 - max(0, (t - 0.55) / 0.45) ** 2.2) ** 0.5 + 0.02) * (0.55 + 0.45 * shut); h = (0.5 + 0.24 * math.exp(-((t - 0.13) / 0.12) ** 2)) * (0.4 + 0.6 * shut) * (1 - 0.35 * max(0, (t - 0.8) / 0.2) ** 2); tuck = sum(0.02 * math.exp(-((t - k) / 0.018) ** 2) for k in (0.14, 0.4, 0.66)); r = []
        for j in range(33):
            a = -math.pi * 0.14 + math.pi * 1.28 * j / 32; y, s = math.cos(a), math.sin(a); up = max(0, s) ** 0.9 * (1 - 0.2 * (1 - abs(y)) * abs(y) * 4 * 0.55); fold = 0.01 * math.sin(j * 1.9 + t * 21) * math.sin(t * 13 + 1) * (0.3 + abs(y))
            r.append((x0 + t * ln, -0.28 + y * (w - tuck + fold), crown(1000, 0).z + 0.27 + up * h - (0.2 * -s if s < 0 else 0) + fold - tuck * up))
        rows.append(r)
    m.sheet(rows, 'cover', flip=False); m.sheet([rows[0], [(x0 - 0.04, -0.28 + (p[1] + 0.28) * 0.5, crown(1000, 0).z + 0.36 + (p[2] - crown(1000, 0).z - 0.36) * 0.5) for p in rows[0]], [(x0 - 0.05, -0.28, crown(1000, 0).z + 0.36) for p in rows[0]]], 'cover', flip=False)
    for t in (0.14, 0.4, 0.66): m.tube([(x + 0.0, y + (0.012 if y > -0.28 else -0.012), z + 0.012) for x, y, z in rows[int(t * n)]], 0.012, 'black', 5)
    for x in (0.4, 1.7): [m.box((x0 + x, x0 + x + 0.55), sorted((-0.28 + q * 0.3, -0.28 + q * 0.5)), (crown(1000, 0).z, crown(1000, 0).z + 0.26), 'orange', 0.04) for q in (1, -1)]
    z = lambda px: crown(px, 1).z; T = 0.02; rail = lambda pts, r=T: m.tube(mitre(pts, 0.14, 5), r, 'grey', 10)
    for q, a in ((1, 1088), (-1, 1040)):  # to port the rails run on down the steps
        y = q * 1.36; hi = 0.92; pt = lambda px, h: (X(px), y, z(px) + h)
        if q > 0: rail([pt(862, hi), pt(1070, hi), (X(1118), y, D(1118, 402)[1]), (X(1192), y, D(1192, 402)[1]), (X(1192), y, D(1192, 503)[1])]); rail([pt(862, hi / 2), pt(1066, hi / 2), (X(1122), y, D(1122, 448)[1]), (X(1192), y, D(1192, 448)[1])]); rail([(X(1118), y, D(1118, 402)[1]), (X(1122), y, D(1122, 497)[1])])
        else: rail([pt(862, hi), pt(a, hi), pt(a, 0)]); rail([pt(862, hi / 2), pt(a, hi / 2)])
        for px in ((915, 975, 1035) if q > 0 else (915, 975)): m.tube([pt(px, 0), pt(px, hi)], 0.017, 'grey', 8); m.turned([(0, 0.05), (0.015, 0.05), (0.02, 0.025)], pt(px, 0.0), (0, 0, 1), 'grey', 12)
    y = 0.78; rail([(X(862), y, z(862) + 0.92), (X(1066), y, z(1066) + 0.92), (X(1112), y, D(1112, 400)[1]), (X(1138), y, D(1138, 440)[1]), (X(1138), y, D(1138, 500)[1])]); [m.tube([(X(px), y, z(px)), (X(px), y, z(px) + 0.92)], 0.017, 'grey', 8) for px in (862, 930, 1000, 1062)]; rail([(X(862), y, z(862) + 0.46), (X(1062), y, z(1062) + 0.46)])
    rail([(X(1086), 0.7, z(1085) - 0.12), (X(1096), 0.7, z(1085) - 0.12), (X(1096), -0.7, z(1085) - 0.12), (X(1086), -0.7, z(1085) - 0.12)])
    # the crane folded over the starboard locker: its foot, the knuckle and the jib that hangs aft, 500 kg
    y = -1.32; P = lambda px, py: V((X(px), y, D(px, py)[1])); O = 'crane'; m.turned([(0, 0.26), (0.06, 0.26), (0.08, 0.2), (0.3, 0.19)], P(1128, 500), (0, 0, 1), O, 24)
    def arm(a, b, w, h0, h1, mat=O): d = (b - a).normalized(); u = V((-d.z, 0, d.x)); o = V((0, -w / 2, 0)); m.slab([a + u * h0 / 2 + o, b + u * h1 / 2 + o, b - u * h1 / 2 + o, a - u * h0 / 2 + o], (0, w, 0), mat, 0.02)
    a, b, c, d, e = P(1128, 480), P(1112, 410), P(1078, 352), P(1228, 354), P(1292, 456); arm(a, b, 0.32, 0.36, 0.34); arm(b + (b - c).normalized() * 0.06, c, 0.3, 0.32, 0.36); arm(c + V((0.14, 0, -0.02)), c.lerp(d, 0.55), 0.27, 0.34, 0.27); arm(c.lerp(d, 0.5), d + V((-0.06, 0, 0)), 0.2, 0.2, 0.2); arm(d + V((-0.0, 0, 0.06)), e, 0.19, 0.24, 0.17); arm(d.lerp(e, 0.72), e.lerp(d, -0.04), 0.24, 0.3, 0.26, 'red')
    m.tube([b + V((0, 0, 0)), c.lerp(d, 0.3) + V((0, 0, -0.16))], 0.045, O, 12); m.tube([c.lerp(d, 0.18) + V((0, 0, -0.2)), c.lerp(d, 0.62) + V((0, 0, -0.17))], 0.03, 'steel', 10)
    for p in (b, c, d, c.lerp(d, 0.3), c.lerp(d, 0.52)): m.turned([(-0.19, 0.03), (-0.18, 0.045), (0.18, 0.045), (0.19, 0.03)], p, (0, 1, 0), O, 12)
    for q in (1, -1): f = lambda u, v: c.lerp(d, 0.42) + V((-q * u, q * 0.139, v)); shape(m, [(-0.13, -0.09), (0.13, -0.09), (0.13, 0.09), (-0.13, 0.09)], f, 'white'); [letters(m, t, 'BarlowSemiCondensedwght600', 0.06, lambda u, v: f(u, v + w) + V((0, q * 0.002, 0)), 'inkblack') for t, w in (('SWL', 0.02), ('500 kg', -0.06))]
    hook = e + V((-0.02, 0, -0.12)); [m.tube([hook, (X(1262) + dx, y + dy, D(1262, 489)[1] + 0.02)], 0.009, 'rope', 5) for dx, dy in ((0.25, 0.3), (0.25, -0.3), (-0.2, 0.3), (-0.2, -0.3))]; m.turned([(-0.05, 0.02), (0, 0.045), (0.06, 0.03)], hook, (0, 0, 1), 'steel', 10)
    buoy(m, (X(1153), 1.5, D(1153, 452)[1]), (0, 1, 0.0))

def buoy(m, at, axis, R=0.29, r=0.062):  # a lifebuoy: orange, four white bands, a grab line, its bracket behind
    x = V(axis).normalized(); y = V((0, 0, 1)); z = x.cross(y).normalized(); at = V(at); n = 48; pt = lambda a, k=R: at + (y * math.sin(a) + z * math.cos(a)) * k
    rows = [[(lambda c, o: c + (o * math.cos(g) * r + x * math.sin(g) * r * 0.8))(pt(i * 2 * math.pi / n), (pt(i * 2 * math.pi / n) - at).normalized()) for g in (j * 2 * math.pi / 12 for j in range(13))] for i in range(n + 1)]; m.sheet(rows, 'buoy', flip=True, face=lambda i, j: 'white' if (i % 12) in (5, 6) else 'buoy')
    m.tube([pt(i * 2 * math.pi / 32, R + r * (1.02 + 0.35 * abs(math.sin(i * math.pi / 8)))) for i in range(33)], 0.007, 'rope', 5); m.box((at.x - 0.05 if abs(x.x) > 0.5 else at.x - 0.15, at.x + 0.02 if abs(x.x) > 0.5 else at.x + 0.15), (at.y - 0.15 if abs(x.x) > 0.5 else at.y - 0.05, at.y + 0.15 if abs(x.x) > 0.5 else at.y + 0.0), (at.z - 0.33, at.z + 0.33), 'white', 0.02)

def rails(m, z, ZA):
    # wires on black stanchions along the side decks
    st = [232, 370, 458, 548, 640, 733, 822, 915]; J = 'jet'
    for q in (1, -1):
        foot = lambda px: V((X(px), q * (BREADTH(X(px)) - 0.09), SHEER(X(px)) + 0.13)); h = 0.88; tops = []
        for px in st: p = foot(px); m.turned([(0, 0.05), (0.03, 0.045), (0.06, 0.026), (0.12, 0.022)], p, (0, 0, 1), J, 12); m.tube([p, p + V((0, 0, h))], 0.019, J, 8); [m.turned([(-0.028, 0.012), (-0.015, 0.03), (0.015, 0.03), (0.028, 0.012)], p + V((0, 0, k)), (0, 0, 1), J, 10) for k in (h * 0.52, h)]; tops.append(p)
        for px, d in ((370, 0.3), (915, 0.32)): p = foot(px); m.tube([p + V((0, 0, h * 0.8)), p + V((d if px > 500 else -d, 0, 0.02))], 0.016, J, 8)
        end = V((X(1048), q * (BREADTH(X(1048)) - 0.13), SHEER(X(1048)) + 0.12)); t0 = foot(135); m.tube([t0, t0 + V((0, 0, h))], 0.017, J, 8); path = [t0] + tops + [end]
        for k in (h * 0.52, h): m.tube([a.lerp(b, t) + V((0, 0, k - 0.035 * math.sin(math.pi * t) * (b - a).length / 1.2)) for a, b in zip(path, path[1:]) for t in (0, 0.25, 0.5, 0.75)] + [end + V((0, 0, k))], 0.007, J, 6)
        # metal rails from the foot of the steps round the stern
        G = 'grey'; e = lambda px: V((aft(X(px), BREADTH(X(px)) - 0.16, 1.6, 2.68), q * (BREADTH(X(px)) - 0.17), 0)); low = SHEER(X(1050)) + 0.12; up = TOP(1.0) + 0.12; H = 0.9
        run = lambda k: [e(1050) + V((0, 0, low + k * H)), e(1130) + V((0, 0, low + k * H)), e(1200) + V((0, 0, up + k * H)), e(1300) + V((0, 0, up + k * H)), e(1400) + V((0, 0, up + k * H)), e(1478) + V((0.03, 0, up + k * H))]
        r = run(1); m.tube(mitre(r[:-1] + [r[-1]], 0.2, 5), 0.021, G, 10); r = run(0.5); m.tube(mitre(r, 0.2, 5), 0.018, G, 8)
        for px, zf in ((1050, low), (1130, TOP(X(1130)) + 0.12), (1200, up), (1275, up), (1359, up), (1430, up), (1478, up)): p = e(px); t = low + H if px <= 1130 else up + H; m.tube([p + V((0, 0, zf)), p + V((0, 0, t))], 0.019, G, 8); m.box((p.x - 0.07, p.x + 0.07), (p.y - 0.045, p.y + 0.045), (zf - 0.01, zf + 0.012), G, 0.004)
        # round fenders and a lifebuoy in the stern corners
        c = V((X(1400), q * 2.18, ZA + 0.36)); prof = [(-0.36 * math.cos(a), max(0.05, 0.34 * math.sin(a))) for a in np.linspace(0.1, 3.05, 14)]; m.turned(prof, c, (0.25, 0, 1), 'fender', 26); m.turned([(0.26, 0.24), (0.31, 0.19), (0.37, 0.09), (0.42, 0.045), (0.43, 0.02)], c, (0.25, 0, 1), 'ink', 20); m.tube([c + V((0.1, 0, 0.42)), c + V((0.05, q * 0.2, 0.55))], 0.01, 'rope', 6)
    sr = lambda y, k, o=0.0: V((aft(0, y, 1.6, 2.68) + 0.14 + o, y, TOP(0) + 0.12 + 0.9 * k)); ys = np.linspace(-2.45, 2.45, 21)
    m.tube([sr(y, 1) for y in ys], 0.021, 'grey', 10); [m.tube([sr(y, 0.5) for y in ys if q * y >= 1.05], 0.018, 'grey', 8) for q in (1, -1)]; [m.tube([sr(y, 0), sr(y, 1)], 0.019, 'grey', 8) for y in (-2.45, -1.9, -1.1, -0.55, 0.55, 1.1, 1.9, 2.45)]
    for q in (1, -1): m.slab([sr(q * y, k) for y, k in ((1.12, 0.5), (0.74, 0.5), (0.62, 0.38), (0.62, 0.2), (0.74, 0.03), (0.82, 0.03))], (0.012, 0, 0), 'grey', 0.003)  # the fairlead the tow leads over
    m.tube([sr(y, 0.5) for y in np.linspace(-0.76, 0.76, 7)], 0.024, 'grey', 10); m.tube([sr(y, 0.05) for y in np.linspace(-0.76, 0.76, 7)], 0.024, 'grey', 10); buoy(m, sr(-1.62, 0.72, -0.09), (-1, 0, 0)); buoy(m, sr(2.2, 0.72, -0.09), (-1, 0.25, 0))
    for y in (-1.32, 1.32): p = sr(y, 0, 0.2); m.tube([p, p + V((0, 0, 0.75))], 0.03, 'grey', 10); m.turned([(0, 0.045), (0.12, 0.045)], p + V((0, 0, 0.55)), (0, 0, 1), 'red', 12)
    # the cockpit: towing post, capstan, a tub of line
    x = X(1220); m.box((x - 0.28, x + 0.28), (-0.24, 0.24), (ZA + 0.01, ZA + 0.035), 'steel', 0.008); m.turned([(0, 0.11), (0.36, 0.1), (0.38, 0.13), (0.44, 0.13), (0.46, 0.1)], (x, 0, ZA + 0.03), (0, 0, 1), 'steel', 20); m.tube([(x, -0.24, ZA + 0.26), (x, 0.24, ZA + 0.26)], 0.03, 'steel', 12)
    for k in range(4): m.tube([(x + 0.125 * math.cos(a), 0.125 * math.sin(a), ZA + 0.08 + k * 0.035 + a * 0.004) for a in np.linspace(0, 6.4, 22)], 0.017, 'rope', 7)
    m.turned([(0, 0.17), (0.1, 0.15), (0.18, 0.1), (0.36, 0.085), (0.46, 0.12), (0.5, 0.12), (0.52, 0.09), (0.56, 0.08)], (X(1158), 0, ZA + 0.02), (0, 0, 1), 'jet', 24); m.turned([(0.0, 0.2), (0.24, 0.24), (0.26, 0.23), (0.27, 0.05)], (X(1057), -0.45, ZA + 0.02), (0, 0, 1), 'orange', 20)
    m.slab([(X(1397) - 0.37, -1.69, ZA + 0.02), (X(1397) + 0.37, -1.69, ZA + 0.02), (X(1397) + 0.37, -0.95, ZA + 0.02), (X(1397) - 0.37, -0.95, ZA + 0.02)], (0, 0, 0.025), 'grey', 0.02)
    # the bow: a pulpit of black pipe round the samson post, roller, capstan, lamps, the anchor on its chocks to starboard
    d = lambda px, y, h: (X(px), y, z(X(px), y) + h)
    top = [d(290, 1.0, 0), d(290, 1.0, 0.92), d(210, 0.78, 0.92), d(100, 0.36, 1.02), d(72, 0.14, 1.06)]; m.tube(mitre(top + [(a, -b, c) for a, b, c in top[::-1]], 0.16, 5), 0.022, J, 10)
    for q in (1, -1):
        m.tube([both([d(290, 1.0, 0.46)], q)[0], both([d(120, 0.44, 0.46)], q)[0]], 0.018, J, 8); [m.tube(both([d(px, y, 0), d(px, y, 0.95)], q), 0.019, J, 8) for px, y in ((228, 0.83), (162, 0.6), (120, 0.44))]; m.tube(both([d(162, 0.6, 0.46), d(100, 0.36, 1.0)], q), 0.016, J, 8)
        gr = [d(352, 1.26, 0), d(352, 1.26, 0.95), d(420, 1.46, 1.02), (X(515), 1.54, D(515, 503)[1] + 0.12), (X(528), 1.62, D(528, 505)[1])]; m.tube(mitre(both(gr, q), 0.15, 5), 0.021, J, 10); m.tube(both([d(384, 1.36, 0.0), d(384, 1.36, 0.98)], q), 0.017, J, 8); m.tube(both([d(352, 1.26, 0.5), d(384, 1.36, 0.52), (X(432), 1.38, D(425, 540)[1])], q), 0.016, J, 8)
        p = V(d(262, q * 0.5, 0)); m.tube(mitre([p, p + V((0, 0, 0.62)), p + V((0.0, -q * 0.12, 0.62)), p + V((0, -q * 0.12, 0.5))], 0.05), 0.018, J, 8); m.turned([(0, 0.045), (0.12, 0.045), (0.13, 0.03)], p + V((0, -q * 0.12, 0.38)), (0, 0, 1), 'red', 12)
    x, y0 = X(119), 0; h = z(x, 0); m.box((x - 0.24, x + 0.24), (-0.22, 0.22), (h - 0.03, h + 0.02), 'grey', 0.01); m.turned([(0, 0.1), (0.72, 0.095), (0.735, 0.08)], (x, 0, h), (0, 0, 1), 'galv', 24); m.tube([(x, -0.21, h + 0.4), (x, 0.21, h + 0.4)], 0.038, 'galv', 12); [m.turned([(-0.01, 0.055), (0.012, 0.055)], (x, q * 0.21, h + 0.4), (0, 1, 0), 'galv', 14) for q in (1, -1)]
    m.turned([(0, 0.16), (0.08, 0.15), (0.14, 0.1), (0.3, 0.08), (0.38, 0.11), (0.41, 0.11), (0.42, 0.07), (0.48, 0.06)], d(230, -0.37, 0), (0, 0, 1), J, 22)
    x = X(30); h = z(x, 0); [m.slab([(x - 0.3, q * 0.13, h - 0.02), (x + 0.22, q * 0.13, h - 0.02), (x + 0.26, q * 0.13, h + 0.12), (x + 0.1, q * 0.13, h + 0.26), (x - 0.12, q * 0.13, h + 0.2)], (0, q * 0.018, 0), 'steel', 0.004) for q in (1, -1)]; m.turned([(-0.12, 0.075), (-0.1, 0.06), (0, 0.045), (0.1, 0.06), (0.12, 0.075)], (x + 0.12, 0, h + 0.14), (0, 1, 0), 'steel', 18); m.tube([(x - 0.13, -0.12, h + 0.02), (x - 0.13, -0.12, h + 0.42)], 0.014, J, 8)
    a = V(d(395, -2.2, 0.08)); m.at = Matrix.Translation(a) @ Matrix.Rotation(-0.28, 4, 'Z'); g = 'galv'; m.box((-0.3, 0.5), (-0.05, 0.05), (-0.03, 0.03), 'grey', 0.01); m.beam((-0.42, 0, 0.12), (0.62, 0, 0.16), 0.05, 0.07, g); m.tube([(0.42, 0, 0.62), (0.42, 0, 0.0)], 0.022, g, 8); m.sheet([[(-0.36 + 0.06 - 0.42 * math.cos(t) * 0.45 + 0.05, w, 0.4 + 0.42 * math.sin(t)) for w in (-0.022, 0.022)] for t in np.linspace(-1.3, 1.3, 15)], g, 0.05, smooth=False); [m.slab([(-0.26, s * 0.0 - 0.11, zc), (-0.26, 0.11, zc), (-0.12, 0.03, zc + (0.06 if s > 0 else -0.06)), (-0.12, -0.03, zc + (0.06 if s > 0 else -0.06))], (0.012, 0, 0.012), g, 0.002) for s, zc in ((1, 0.78), (-1, 0.03))]; m.turned([(-0.05, 0.05), (0.05, 0.05)], (0.6, 0, 0.17), (0, 1, 0), g, 14); m.at = Matrix()
    m.turned([(0, 0.17), (0.03, 0.16), (0.05, 0.09), (0.55, 0.035), (0.56, 0.01)], d(262, 0.3, 0), (0, 0, 1), 'buoy', 20)
    # the bridle she lies to, from the post out over the roller and down to the buoy
    for q, mat in ((0.03, 'yellowrope'), (-0.03, 'bluerope')): m.tube(mitre([(X(119), q, z(X(119), 0) + 0.3), (X(30) + 0.02, q, z(X(30), 0) + 0.2), (X(30) + 0.2, q, z(X(30), 0) + 0.17), (17.45 + q, q * 2, 1.4), (17.8 + q * 3, q * 4, 0.1), (18.0 + q * 3, q * 5, -0.7)], 0.12, 5), 0.019, mat, 8)

def LOOKS():  # her surfaces, and the makers of them
    # colours are light sent back (linear), from the RNLI's own picture of her, April 2025
    orange, navy, red, yellow = (0.88, 0.2, 0.012), (0.008, 0.022, 0.13), (0.62, 0.012, 0.02), (0.85, 0.6, 0.01)
    def sea(p):  # navy to the white line, black below, a tide mark where she sits
        n, w, b = clean(navy, 0.18)(p), clean((0.72, 0.73, 0.7), 0.35)(p), L.gloss((0.013, 0.014, 0.018), 0.1, 0.3, 0.1, rough=0.55)(p); z = p.sep[2]; f, g = p.ramp(z, 0.156, 0.16), p.ramp(z, 0.066, 0.07); weed = p.m('MULTIPLY', p.ramp(p.m('SUBTRACT', 0.16, p.m('ADD', z, p.m('MULTIPLY', p.noise(4, 6), 0.1))), 0.0, 0.1), 0.6)
        c = p.mix(f, p.mix(weed, p.mix(g, b[0], w[0]), (0.09, 0.085, 0.03)), n[0]); return c, p.lerp(f, 0.5, n[1]), 0.0, p.lerp(f, b[3], n[3])
    def clean(col, rough=0.22, salt=0.1):  # a well kept coat: a bloom of salt, faint runs, dirt only in the corners
        def f(p):
            s = p.m('MULTIPLY', p.ramp(p.noise(1.4, 7, 0.65), 0.45, 0.8), salt); run = p.m('MULTIPLY', p.ramp(p.noise(7, 5, 0.65, (1, 1, 0.07)), 0.58, 0.85), 0.14); c = p.mix(s, col, tuple(min(1, v * 0.8 + 0.12) for v in col)); c = p.mix(run, c, tuple(v * 0.55 + 0.012 for v in col)); c = p.mix(L.grime(p, 0.28), c, tuple(v * 0.3 + 0.012 for v in col))
            return c, p.m('ADD', p.lerp(p.noise(3, 5), rough, rough + 0.14), p.m('MULTIPLY', run, 0.5)), 0.0, p.m('MULTIPLY', p.noise(9, 3), 0.0012)
        return f
    def grip(p):  # deck paint with sand in it, worn paler where feet go
        w = p.ramp(p.noise(1.1, 7, 0.7), 0.3, 0.8); c = p.mix(w, (0.095, 0.1, 0.108), (0.13, 0.135, 0.14)); return p.mix(L.grime(p, 0.5), c, (0.03, 0.03, 0.028)), 0.85, 0.0, p.m('MULTIPLY', p.noise(240, 2), 0.0016)
    def alloy(p): n = p.noise(24, 5, 0.7); return p.mix(L.grime(p, 0.5), p.mix(n, (0.42, 0.43, 0.44), (0.6, 0.61, 0.62)), (0.14, 0.14, 0.13)), p.lerp(n, 0.36, 0.55), 0.55, p.m('MULTIPLY', n, 0.0003)
    def rubber(p): d = p.ramp(p.noise(5, 8, 0.7), 0.42, 0.8); return p.mix(d, (0.012, 0.012, 0.013), (0.05, 0.05, 0.052)), p.lerp(d, 0.42, 0.75), 0.0, p.m('MULTIPLY', p.noise(30, 4), 0.0008)
    def canvas(col): return lambda p: (lambda c: (p.mix(0.72, c[0], p.mix(p.noise(3, 6), col, tuple(v * 0.62 for v in col))), 0.7, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(300, 2), 0.0004), p.m('MULTIPLY', p.noise(6, 5), 0.008))))(L.cloth(col)(p))
    plain = lambda col, rough=0.4, metal=0.0: (lambda p: (p.mix(L.grime(p, 0.3), col, tuple(v * 0.4 for v in col)), rough, metal, 0.0)); laid = lambda col: (lambda p: (col, 0.35, 0.0, 0.0)); line_ = lambda col: (lambda p: (p.mix(p.noise(60, 3), col, tuple(v * 0.6 for v in col)), 0.85, 0.0, p.m('MULTIPLY', p.noise(170, 2), 0.003)))
    looks = {'navy': sea, 'coam': clean((0.01, 0.026, 0.14), 0.24), 'orange': clean(orange), 'crane': clean((0.8, 0.12, 0.012), 0.3), 'yellow': clean(yellow, 0.3, 0.05), 'red': clean(red, 0.3, 0.05), 'white': clean((0.78, 0.79, 0.78), 0.3), 'shell': clean((0.74, 0.75, 0.73), 0.35), 'ink': laid((0.012, 0.016, 0.1)), 'inkblack': laid((0.012, 0.012, 0.014)), 'blue': laid((0.01, 0.07, 0.4)), 'gold': laid((0.8, 0.5, 0.03)),
        'black': rubber, 'jet': plain((0.014, 0.014, 0.015), 0.3), 'deck': grip, 'grey': alloy, 'alloy': alloy, 'galv': lambda p: (lambda g: (p.mix(0.55, g[0], (0.42, 0.43, 0.44)), 0.5, 0.45, 0.0))(L.zinc(p)), 'steel': lambda p: (p.mix(L.grime(p, 0.7), (0.45, 0.45, 0.44), (0.12, 0.09, 0.06)), p.lerp(p.noise(14, 6), 0.25, 0.5), 0.85, 0.0), 'glass': lambda p: ((0.01, 0.013, 0.016), 0.05, 0.0, 0.0), 'dark': plain((0.018, 0.018, 0.02), 0.6), 'hole': laid((0.3, 0.07, 0.008)), 'solar': plain((0.006, 0.01, 0.035), 0.12), 'lamp': plain((0.6, 0.62, 0.62), 0.08, 0.3),
        'port': plain((0.5, 0.01, 0.01), 0.15), 'starboard': plain((0.0, 0.22, 0.09), 0.15), 'beacon': plain((0.004, 0.01, 0.35), 0.15), 'amber': plain((0.8, 0.22, 0.01), 0.15), 'cover': canvas((0.62, 0.085, 0.02)), 'redcloth': canvas((0.55, 0.07, 0.02)), 'buoy': clean((0.85, 0.09, 0.015), 0.4), 'fender': clean((0.74, 0.73, 0.68), 0.45, 0.2), 'rope': line_((0.55, 0.52, 0.42)), 'yellowrope': line_((0.75, 0.48, 0.03)), 'bluerope': line_((0.05, 0.16, 0.5))}
    return {'looks': looks, 'clean': clean, 'plain': plain, 'deck': grip}

def lifeboat(name='lifeboat'):
    m = Model(name); hullwork(m); z, ZA = decks(m); crown = house(m, z, ZA); bridge(m, crown); mast(m, crown); boatdeck(m, crown, ZA); rails(m, z, ZA)
    return m.done(LOOKS()['looks'])


def mooring():  # the ring she lies to: red, lashed round with white, an eye of steel on top (photograph of May 2018, against her bow: about 2.5 m across)
    m = Model('mooring'); R, r = 0.94, 0.31; at = lambda a, g, k=1.0: ((R + r * k * math.cos(g)) * math.cos(a), (R + r * k * math.cos(g)) * math.sin(a), 0.2 + r * k * 0.92 * math.sin(g)); n = 96
    m.sheet([[at(i * 2 * math.pi / n, j * 2 * math.pi / 20, 1 - 0.035 * (i % 6 == 0)) for j in range(21)] for i in range(n + 1)], 'red', flip=True)
    for k in range(16): a = k * math.pi / 8; m.tube([at(a, g, 1.02) for g in np.linspace(0, 2 * math.pi, 22)], 0.018, 'white', 6)
    m.turned([(0, 0.72), (0.05, 0.72), (0.06, 0.66)], (0, 0, 0.3), (0, 0, 1), 'steel', 32); [m.beam((-0.8 * math.cos(a), -0.8 * math.sin(a), 0.4), (0.8 * math.cos(a), 0.8 * math.sin(a), 0.4), 0.09, 0.06, 'steel') for a in (0.4, 0.4 + math.pi / 2)]
    m.turned([(0, 0.09), (0.12, 0.08), (0.14, 0.05)], (0, 0, 0.4), (0, 0, 1), 'steel', 16); m.tube([(0.13 * math.cos(a), 0, 0.64 + 0.13 * math.sin(a)) for a in np.linspace(0, 6.283, 22)], 0.03, 'dark', 8)
    for q, mat in ((0.05, 'bluerope'), (-0.06, 'yellowrope')): m.tube(mitre([(0, q, 0.62), (-0.6, q * 2, 0.58), (-1.02, q * 3, 0.52), (-1.31, q * 3, 0.3), (-1.36, q * 3, 0.0), (-1.6, q * 3, -0.5)], 0.2, 6), 0.019, mat, 8)
    m.tube([(0, 0, 0.3), (0, 0, -1.2)], 0.05, 'dark', 8); weed = lambda p: (lambda c, f: (p.mix(f, c[0], (0.06, 0.06, 0.02)), p.lerp(f, c[1], 0.8), 0.0, c[3]))(L.gloss((0.6, 0.035, 0.015), 0.3, 0.35, 0.05, rough=0.45)(p), p.m('MULTIPLY', p.ramp(p.m('SUBTRACT', 0.1, p.sep[2]), -0.05, 0.08), p.ramp(p.noise(5, 7), 0.25, 0.55)))
    rope = lambda col: (lambda p: (p.mix(p.noise(60, 3), col, tuple(v * 0.6 for v in col)), 0.85, 0.0, p.m('MULTIPLY', p.noise(170, 2), 0.003)))
    return m.done({'red': weed, 'white': L.white, 'steel': L.galv, 'dark': L.rust, 'bluerope': rope((0.05, 0.16, 0.5)), 'yellowrope': rope((0.75, 0.48, 0.03))})

VIEWS = {'stem': ((23, 7, 1.6), (16, 0.3, 0.9), 60), 'profile': ((14, 22, 0.8), (14.6, 0, 0.6), 75), 'port': ((7.4, 40, 3.5), (8.6, 0, 2.6), 72), 'bow': ((27, -13, 4.2), (9.6, 0, 2.4), 50), 'stern': ((-11, -8.5, 4.6), (5.5, 0, 2.2), 38), 'above': ((-5, -9, 11), (6, 0, 1.6), 38), 'fore': ((21, 6, 7.5), (11, 0, 2.2), 38), 'house': ((8, -9, 4.2), (8.4, 0, 3), 32), 'top': ((2, 6, 9), (7, 0, 4), 34)}
# The heights and lengths above were read off a small side elevation. These bring them on to the RNLI's general arrangement: at x and z, how far along and up to move.
WARP = [(0.08, 1.68, 0.157, 0.000), (0.18, 0.60, 0.167, 0.070), (0.34, -0.51, 0.174, 0.070), (0.88, 1.76, 0.035, -0.017), (2.10, 1.77, 0.017, -0.010), (4.19, 1.31, 0.028, 0.028), (1.40, 0.69, 0.070, 0.112), (3.15, 0.75, 0.052, 0.112), (5.06, 0.83, 0.049, 0.098), (4.43, 2.22, 0.202, 0.098), (3.44, 2.69, 0.105, 0.052), (4.30, 1.84, 0.139, 0.098), (2.94, 3.06, 0.000, 0.017), (6.28, 3.41, 0.049, 0.052), (7.03, 3.43, 0.031, 0.052), (8.69, 3.54, 0.028, 0.059), (9.53, 3.55, 0.021, 0.063), (8.06, 2.54, 0.028, 0.108), (7.37, 2.20, 0.028, 0.105), (9.11, 2.24, 0.035, 0.105), (6.76, 1.54, 0.056, 0.070), (8.86, 1.73, 0.049, 0.077), (7.96, 0.96, 0.049, 0.094), (10.05, 1.25, 0.042, 0.087), (5.38, 0.19, 0.049, 0.080), (6.72, 0.22, 0.042, 0.080), (12.45, 1.77, 0.028, 0.087), (13.64, 2.00, 0.000, 0.052), (14.86, 2.17, -0.017, 0.035), (16.43, 2.27, -0.049, 0.028), (17.27, 2.33, -0.063, 0.021), (16.74, 1.34, -0.087, 0.000), (16.27, 0.49, -0.063, 0.000), (14.16, -1.12, -0.017, 0.087), (15.21, -0.73, 0.000, 0.052), (13.12, -0.60, -0.028, 0.070), (12.77, 0.77, 0.000, 0.028), (15.82, -0.04, -0.007, 0.000), (8.69, 3.61, 0.024, 0.049), (9.53, 3.62, 0.021, 0.049), (10.33, 3.68, 0.024, 0.049), (11.49, 4.20, 0.010, 0.028), (11.15, 3.35, 0.035, 0.063), (8.24, 4.38, 0.010, 0.080), (9.63, 4.41, 0.035, 0.080), (9.63, 5.39, 0.132, 0.000), (9.98, 4.54, 0.125, 0.049), (7.63, 5.29, 0.028, 0.014), (8.59, 5.35, 0.052, 0.000), (7.44, 4.35, 0.000, 0.077), (7.99, 6.48, 0.000, 0.042)]
def fitted(o):  # a smooth field through them; and square to the water she floats on, which slopes 0.0217 across the drawing
    A = np.array(WARP); q = A[:, :2]; n = len(q); phi = lambda r: np.where(r > 0, r * r * np.log(np.maximum(r, 1e-9)), 0.0); r = np.linalg.norm(q[:, None] - q[None], axis=2); T = np.c_[np.ones(n), q]
    w = np.linalg.solve(np.block([[phi(r) + 0.15 * np.eye(n), T], [T.T, np.zeros((3, 3))]]), np.r_[A[:, 2:], np.zeros((3, 2))])
    co = np.zeros(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', co); co = co.reshape(-1, 3); at = np.c_[np.clip(co[:, 0], -0.2, 17.4), np.clip(co[:, 2], -2, 8)]
    # the house is 9 cm narrower each side on the drawing than the photographs made it
    k = np.interp(co[:, 0], [4.0, 4.6, 12.0, 12.7], [0, 1, 1, 0]) * np.interp(co[:, 2] - np.array([SHEER(v) for v in co[:, 0]]), [0.05, 0.15], [0, 1]); y = np.abs(co[:, 1]); co[:, 1] += np.sign(co[:, 1]) * k * (np.interp(y, [0, 1.65, 1.92, 2.35, 9], [0, 1.6, 1.83, 2.35, 9]) - y)
    d = phi(np.linalg.norm(at[:, None] - q[None], axis=2)) @ w[:n] + np.c_[np.ones(len(at)), at] @ w[n:]
    co[:, 0] += d[:, 0]; co[:, 2] += d[:, 1]
    if SQUARE: co[:, 0] -= 0.0217 * co[:, 2]
    o.data.vertices.foreach_set('co', co.ravel()); o.data.update(); return o
SQUARE = True

def outward(o):  # turns each sheet so that its face is on the side the sky and the eye can reach: the baked shade is worked out from there
    import random
    from mathutils.bvhtree import BVHTree
    bm = bmesh.new(); bm.from_mesh(o.data)
    for z in (0.068, 0.158):  # cut along the edges of the white line, so that the light version can hold it
        n = o.data.materials.find('navy'); g = [f for f in bm.faces if n >= 0 and f.material_index == n and any(v.co.z > z for v in f.verts) and any(v.co.z < z for v in f.verts)]; bmesh.ops.bisect_plane(bm, geom=list({x for f in g for x in (f, *f.edges, *f.verts)}), plane_co=(0, 0, z), plane_no=(0, 0, 1))
    tree = BVHTree.FromBMesh(bm); rnd = random.Random(1); seen = set(); turned = 0
    aim = [V([rnd.gauss(0, 1) for _ in range(3)]).normalized() for _ in range(64)]
    free = lambda c, n: sum(tree.ray_cast(c + n * 0.004, d if d.dot(n) > 0 else -d, 30)[0] is None for d in rnd.sample(aim, 14)) / 14
    for f0 in bm.faces:
        if f0 in seen: continue
        part, todo = [], [f0]; seen.add(f0)
        while todo:
            f = todo.pop(); part.append(f)
            for e in f.edges:
                for g in e.link_faces:
                    if g not in seen: seen.add(g); todo.append(g)
        pick = part if len(part) < 40 else rnd.sample(part, 40); vote = sum(f.calc_area() * (free(f.calc_center_median(), f.normal) - free(f.calc_center_median(), -f.normal)) for f in pick); all_ = sum(f.calc_area() for f in pick)
        if vote < -0.04 * all_: bmesh.ops.reverse_faces(bm, faces=part); turned += 1
    bm.to_mesh(o.data); bm.free(); print(turned, 'sheets turned'); n = o.data.materials.find('deck'); print('deck facing down', round(sum(p.area for p in o.data.polygons if p.material_index == n and p.normal.z < -0.9), 2), 'up', round(sum(p.area for p in o.data.polygons if p.material_index == n and p.normal.z > 0.9), 2)); return o

if __name__ == '__main__':  # lifeboat.py lifeboat|mooring [look [views]]
    name = sys.argv[1]; o = outward({'lifeboat': lambda: fitted(lifeboat()), 'mooring': mooring}[name]())
    print(sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles', o.dimensions)
    if 'look' not in sys.argv: bake(o, int(os.environ.get('SIZE', 4096 if name == 'lifeboat' else 1024)))
    elif name == 'mooring': picture(o, '/tmp/s/mooring.png', (-3.5, -4, 1.9), (0, 0, 0.2), 50, 900, 560)
    else:
        for v in sys.argv[3].split(',') if len(sys.argv) > 3 else VIEWS: e, t, l = VIEWS[v]; picture(o, f'/tmp/s/lifeboat-{v}.png', e, t, l, 1500, 900, int(os.environ.get('SAMPLES', 12)))
