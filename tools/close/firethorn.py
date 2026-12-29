# Firethorn of Bryher, the steel launch built at Wadebridge in 1991: in the dark blue of 2010 to 2015; with "early", the light blue seen from 2005 to 2009; with "late", the brighter blue and the blue band over her screens seen in 2022.
# From eight photographs solved together for where each was taken from and where her points and lines are, her two sides taken as alike: Geograph 3446754 and 3447707 (May 2013) and 1968528 (June 2010); Flickr 5731768530 (April 2011), 7902906602 (August 2012), 20786996320 (August 2015) and 23200605889 (October 2015);
# and one from shiprex of 2022. Typically 1 to 1.5 pixels off, 1 to 4 cm. Her length, 18 m, is the ship registers'; at that length the solve makes her 5.6 m over her rubbing strakes, as they do, and her scanners 0.6 m across, a size they are made in. Her cabin doors are drawn shut and her gates closed. No photograph shows her bottom, her cabin or wheelhouse inside, or much of her
# after deck: those are judged. The telephone number on her side is left out, and so are the people. x runs from the stern to the bow, y to port; 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve, CubicSpline
from vessel import *
import looks as L, goldenspray as G
from surprise import sphere, round_words, light
EARLY, LATE = 'early' in sys.argv, 'late' in sys.argv
flip = lambda p, q: V((p[0], p[1] * q, p[2])); SERIF, SANS = '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-bold.otf', '/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf'
# her lines, from 0.7 m off the stern to the stem: half width and height of the foot of her white rail, of the strake round her, and her width at the water; below that judged
TK = (0, .17, .34, .5, .65, .78, .88, .95, 1); X0 = 0.7
LV = [(14.3, (0.03,) * 9, (-0.75, -0.95, -1.1, -1.2, -1.2, -1.1, -0.95, -0.85, -0.75)), (15.05, (0.45, 0.8, 1.15, 1.4, 1.45, 1.05, 0.5, 0.2, 0.0), (-0.35, -0.45, -0.52, -0.6, -0.6, -0.55, -0.5, -0.42, -0.35)), (15.62, (1.25, 1.5, 1.78, 2.05, 2.27, 2.0, 1.31, 0.59, 0.0), (0.0,) * 9),
    (16.93, (2.31, 2.62, 2.75, 2.73, 2.5, 2.07, 1.41, 0.95, 0.67, 0.46, 0.26, 0.0), (1.177, 1.079, 1.007, 0.944, 0.918, 0.983, 1.07, 1.1, 1.12, 1.135, 1.145, 1.15), (15.18, 15.88, 16.4, 16.68, 16.87)), (17.84, (2.28, 2.543, 2.654, 2.613, 2.406, 1.862, 1.24, 0.96, 0.73, 0.54, 0.32, 0.0), (2.251, 2.095, 2.002, 1.941, 1.955, 1.976, 2.025, 2.045, 2.065, 2.08, 2.09, 2.095), (15.93, 16.6, 17.18, 17.53, 17.75))]
RK = (0, .17, .34, .5, .65, .78, .88, .92, .95, .97, .985, 1); FULL = {15.93: 18.0, 15.18: 17.15}  # above the knuckle her bow is rounded, not sharp: read off the photograph from above
def lines(l):  # along her side: x, half width, height
    xe, y, z, *b = l
    if not b: return (lambda t: X0 + (xe - X0) * t), CubicSpline(TK, y), CubicSpline(TK, z)
    b = b[0]; xs = [X0 + (FULL[b[0]] - X0) * t for t in RK[:6]] + [*b, xe]; return Curve(RK, xs), Curve(RK, y), CubicSpline(RK, z)
LC = [lines(l) for l in LV]; memo = {}
def rib(s):  # s: 0 to 1 along her side to the stem; 0 to -1 round the stern to its middle
    if s not in memo:
        t = max(0.0, s); a = max(0.0, -s) * math.pi / 2; r = []
        for fx, y, z in LC:
            Y, Z, x = max(0.0, float(y(t))), float(z(t)), float(fx(t))
            if s < 0: x, Y = X0 * (1 - math.sin(a) ** 0.6) + (2.25 - Z) * 0.07, Y * max(0.0, math.cos(a)) ** 0.6
            elif t < 0.12: x += (2.25 - Z) * 0.07 * (1 - t / 0.12) ** 2
            r.append((Z, x, Y))
        zs, xs, ys = zip(*r); memo[s] = (Curve(zs, xs), Curve(zs, ys), zs[0], zs[-1], zs[3])
    return memo[s]
def on(s, z): x, y, a, b, _ = rib(s); z = min(b, max(a, z)); return V((float(x(z)), float(y(z)), z))
def tt(x, z):  # how far along she is at x, at a height
    a, b = 0.0, 1.0
    for _ in range(26):
        m = (a + b) / 2
        if on(m, z).x < x: a = m
        else: b = m
    return round((a + b) / 2, 6)
def at(x, z): return on(tt(x, z), z)
def out(s, z):
    if s > 0.9995: return V((1, 0, 0))
    a, b = on(max(-0.999, s - 0.01), z), on(min(1, s + 0.01), z); d = b - a; d.z = 0; d.normalize(); return V((-d.y, d.x, 0))
RAIL = lambda x: rib(tt(x, 9))[3]; STR = lambda x: rib(tt(x, 1.1))[4]
SS = np.unique(np.r_[-np.sin(np.linspace(0, math.pi / 2, 15)) ** 1.0, np.linspace(0, 0.8, 41), 1 - (0.2 * (1 - np.linspace(0, 1, 30)) ** 1.6)].round(6))
span = lambda a, b: np.unique(np.r_[a, [s for s in SS if a < s < b], b])
def run(m, ss, z, prof, mat, smooth=True, ends=True, sides=(1, -1)):  # a moulding along her side, prof: [out, up]
    P = [(on(s, z(s)), out(s, z(s))) for s in ss]
    for q in sides:
        g = [[flip(p + n * (max(o, 0.01 - p.y) if o < 0 else o) + V((0, 0, h)), q) for o, h in prof] for p, n in P]; m.sheet(g, mat, smooth=smooth)
        if ends: [m.sheet([[r[j], r[-1 - j]] for j in range((len(prof) + 1) // 2)], mat, smooth=False) for r in (g[0], g[-1])]
half = lambda r, h, n=9: [(r * math.cos(t) - (0.012 if abs(t) > 1.5 else 0), h * math.sin(t)) for t in np.linspace(-1.6, 1.6, n)]
zt = lambda s: rib(s)[3]; zk = lambda s: rib(s)[4]; GF, GA = 13.0, 12.1  # the forward gate's two edges
def hull(m):
    boot = lambda s: 0.05 + 0.12 * max(0, s) ** 3
    for q in (1, -1):
        for a, b, n, mat in ((lambda s: rib(s)[2], boot, 15, 'boot'), (boot, zk, 9, 'hull'), (zk, zt, 9, 'hull')): m.sheet([[flip(on(s, a(s) + (b(s) - a(s)) * k), q) for k in np.linspace(0, 1, n)] for s in SS], mat, flip=q > 0)
    run(m, SS, zk, half(0.075, 0.055), 'strake', ends=False)
    for Q in (((16.17, 0.51), (15.64, 0.4), (14.86, 0.256), (14.06, 0.11), (13.29, -0.02), (12.6, -0.12)), ((15.84, 0.243), (15.45, 0.16), (14.64, -0.012), (13.9, -0.15))):  # two rails a side that throw the spray down
        c = CubicSpline(range(len(Q)), Q); L2 = [c(t) for t in np.linspace(0, len(Q) - 1, 26)]
        for q in (1, -1): m.sheet([[flip(on(tt(x, z), z) + out(tt(x, z), z) * o + V((0, 0, h)), q) for o, h in ((-0.004, 0.022), (0.022, 0.012), (0.026, -0.004), (-0.004, -0.02))] for x, z in L2], 'strake', face=lambda i, j, L2=L2: 'boot' if L2[i][1] < 0.05 + 0.12 * tt(*L2[i]) ** 3 else 'strake', smooth=False)
    zz = np.linspace(-0.75, 0.62, 12); m.sheet([[V((p.x - 0.1, 0.05, p.z)), V((p.x - 0.02, 0.035, p.z)), V((p.x + 0.012, 0.012, p.z)), V((p.x + 0.012, -0.012, p.z)), V((p.x - 0.02, -0.035, p.z)), V((p.x - 0.1, -0.05, p.z))] for p in [on(1.0, z) for z in zz]], 'hull', face=lambda i, j: 'boot' if zz[i] < 0.1 else 'hull')
    m.slab([(3.0, 0.04, -0.9), (14.4, 0.04, -0.75), (13.5, 0.04, -1.3), (3.4, 0.04, -1.3)], (0, -0.08, 0), 'boot', 0.01); m.slab([(0.35, 0.03, -0.25), (0.95, 0.03, -0.3), (0.95, 0.03, -1.2), (0.45, 0.03, -1.2)], (0, -0.06, 0), 'boot', 0.01); m.tube([(3.2, 0, -0.95), (1.5, 0, -0.95)], 0.035, 'bronze', 12); m.turned([(-0.1, 0.04), (0, 0.075), (0.1, 0.07), (0.17, 0)], (1.45, 0, -0.95), (-1, 0, 0), 'bronze', 16)
    for i in range(4): a = i * math.pi / 2 + 0.3; m.slab([V((1.42 + 0.06 * s, 0, -0.95)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.05, 0.03), (-1, 0.22, 0.13), (0, 0.33, 0.04), (1, 0.22, 0.13), (1, 0.05, 0.03))], (0.014, 0, 0), 'bronze', 0.003)
    # aft of the gates a white pipe on the rail; forward of them a broad white board that leans in, over a white pipe
    a, f = tt(GA, 9), tt(GF, 9); pipe = [(0.032 * math.cos(t), 0.02 + 0.032 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 11)]; run(m, span(-1, f), zt, pipe, 'white', ends=False); run(m, span(f, 1), zt, [(0.026 * math.cos(t), 0.01 + 0.026 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 11)], 'white', ends=False)
    lean = lambda s: 0.1 + 0.2 * max(0, (s - 0.75) / 0.25) ** 2
    for q in (1, -1):
        g = []
        for s in span(f, 1):
            p, n = on(s, 9), out(s, 9); n = V((1, 0, 0)) if s > 0.9995 else n; w = lean(s); i = lambda d, h: V(((p + n * -d).x, max(0.0, (p - n * d).y), p.z + h)); g.append([flip(k, q) for k in (i(0.004, 0.012), i(w - 0.012, 0.185), i(w, 0.2), i(w + 0.012, 0.195), i(w + 0.03, 0.0), i(w + 0.03, -0.1))])
        m.sheet(g, 'white', smooth=False, flip=q < 0); m.sheet([[g[0][j], g[0][5 - j]] for j in range(3)], 'white', smooth=False)
        # bulwark inside, a rail and stiffeners on it
        m.sheet([[flip(on(s, z) - out(s, z) * (0.05 if s < 0.97 else 0.02), q) for z in np.linspace(0.96, zt(s) - 0.01, 5)] for s in span(-1, 0.985)], 'brown' if not EARLY else 'inner', flip=q < 0)
        for x in np.arange(1.2, 16.6, 0.9): s = tt(x, 1.6); m.beam(flip(on(s, 1.0) - out(s, 1.0) * 0.08, q), flip(on(s, zt(s) - 0.03) - out(s, 2) * 0.08, q), 0.012, 0.07, 'inner')
        # her two gates each side: seams, hinges, a bare board let into the strake below them, the white end of the rail
        for x0, x1, xe in ((GA, GF, 13.35), (6.28, 7.05, 7.05)):
            for x in (x0, x1): m.sheet([[flip(on(tt(x + d, z), z) + out(tt(x, z), z) * 0.004, q) for d in (-0.007, 0.007)] for z in np.linspace(1.08, RAIL(x) - 0.01, 6)], 'seam', smooth=False)
            m.sheet([[flip(on(s, zk(s)) + out(s, 1) * o + V((0, 0, h)), q) for o, h in ((0.0, 0.05), (0.095, 0.045), (0.1, 0.035), (0.1, -0.02), (0.09, -0.03))] for s in np.linspace(tt(x0, 1), tt(xe, 1), 7)], 'bare', smooth=False)
            m.sheet([[flip(on(tt(x0 + d, z), z) + out(tt(x0, z), z) * o, q) for d, o in ((-0.045, 0.0), (-0.04, 0.02), (0.0, 0.02), (0.005, 0.0))] for z in np.linspace(1.06, RAIL(x0) - 0.01, 4)], 'white', smooth=False)
        s = tt(7.45, 1.1); m.slab([flip(on(tt(x, z), z) + out(s, z) * 0.0, q) for x, z in ((7.2, 1.06), (7.7, 1.06), (7.68, 1.24), (7.55, 1.3), (7.25, 1.28))], flip(out(s, 1.1), q) * 0.07, 'white', 0.012)
        # rubber: along under the rail from the bow and down to the strake before the gate; along under the strake
        d_ = [(-0.02, -0.21), (0.05, -0.21), (0.1, -0.17), (0.115, -0.11), (0.1, -0.05), (0.05, -0.015), (-0.02, -0.015)]; x0 = 14.96; ss = span(tt(x0, 9), tt(17.45, 9)); run(m, ss, zt, d_, 'rubber', sides=(q,)); n = 9; g = []
        for k in np.linspace(0, 1, n): x, z = x0 + (13.78 - x0) * k, (RAIL(x0) - 0.11) * (1 - k) + 1.04 * k; s = tt(x, z); p, o = on(s, z), out(s, z); e = (on(tt(13.78, 1.04), 1.04) - on(tt(x0, 1.8), 1.8)).normalized(); w = o.cross(e).normalized(); g.append([flip(p + o * a + w * b, q) for a, b in ((-0.03, -0.11), (0.05, -0.11), (0.1, -0.07), (0.115, 0.0), (0.1, 0.07), (0.05, 0.11), (-0.03, 0.11))])
        m.sheet(g, 'rubber'); run(m, np.linspace(tt(10.0, 1), tt(15.3, 1), 24), lambda s: zk(s) - 0.05, [(-0.03, -0.17), (0.06, -0.17), (0.1, -0.13), (0.115, -0.09), (0.1, -0.04), (0.06, -0.01), (-0.03, -0.01)], 'rubber', sides=(q,))
        # rust weeping from the board ends, a freeing port's lip
        s = tt(9.6, 1.3)
    m.sheet([[flip(on(s, 0.96) - out(s, 0.96) * 0.03, 1) * 1 if j > 0 else flip(on(s, 0.96) - out(s, 0.96) * 0.03, -1) for j in (-1, 1)] for s in span(-0.98, 0.985)], 'deck', smooth=False)

YS = lambda x: 1.62 - max(0.0, x - 8.2) * 0.075; ZR = lambda x: 2.93 - max(0.0, x - 8.2) * 0.048; BOX = 13.8  # her cabin: half its width and the height of its roof
WINS = ((12.735, 13.34), (12.035, 12.42), (11.38, 11.755), (10.675, 11.07), (9.995, 10.38), (9.33, 9.685)); WZ = (2.12, 2.525); DK = 0.96
def cabin(m):
    for q in (1, -1):
        r = (lambda c: c) if q < 0 else (lambda c: [c[1], c[0], c[3], c[2]]); P = lambda x, z: flip((x, YS(x), z), q); cuts = [BOX] + [(a[0] + b[1]) / 2 for a, b in zip(WINS, WINS[1:])] + [9.12]
        for (x0, x1), b, a in zip(WINS, cuts, cuts[1:]): light(m, r([P(a, 1.9), P(b, 1.9), P(b, ZR(b)), P(a, ZR(a))]), r([P(x0, WZ[0]), P(x1, WZ[0]), P(x1, WZ[1]), P(x0, WZ[1])]), 0.075, 0.04)
        m.sheet([[P(x, z) for z in (DK - 0.02, 1.9)] for x in (9.12, BOX)], 'white', smooth=False, flip=q > 0); m.sheet([[P(x, z) for z in (DK - 0.02, ZR(x))] for x in (8.4, 8.5)], 'white', smooth=False, flip=q > 0); m.sheet([[P(x, z) for z in (2.8, ZR(x))] for x in (8.5, 9.12)], 'white', smooth=False, flip=q > 0); m.sheet([[P(x, z) for z in (DK - 0.02, 2.0)] for x in (8.5, 9.12)], 'white', smooth=False, flip=q > 0) if q < 0 else None
        # the doorway to the cabin, its sliding door shut, with a window in it
        o = 0.03; D = lambda x, z: flip((x, YS(x) + o, z), q); light(m, r([D(8.38, DK + 0.06), D(9.12, DK + 0.06), D(9.12, 2.84), D(8.38, 2.84)]), r([D(8.46, 2.1), D(9.0, 2.1), D(9.0, 2.56), D(8.46, 2.56)]), 0.08, 0.03); [m.beam(flip((7.5, YS(7.5) + 0.03, z), q), flip((9.15, YS(9.1) + 0.03, z), q), 0.05, 0.03, 'white') for z in (2.88, DK + 0.03)]
        [m.beam(P(x, DK), P(x, 2.86), 0.05, 0.06, 'white') for x in (8.49, 9.12)]; m.tube([flip((9.06, YS(9.0) + 0.04, 1.7), q), flip((9.06, YS(9.0) + 0.08, 1.72), q), flip((9.06, YS(9.0) + 0.08, 2.0), q), flip((9.06, YS(9.0) + 0.04, 2.02), q)], 0.01, 'steel', 8)
        m.tube([flip((x, YS(x) - 0.01, ZR(x) + 0.0), q) for x in np.linspace(8.3, BOX, 12)], 0.03, 'white', 10)
    # the front, a bench of brown boards along it, a red sign that says not to smoke; the roof, white round a grey middle that narrows by steps
    y = YS(BOX); m.sheet([[(BOX, y * j, z) for j in np.linspace(-1, 1, 9)] for z in (DK - 0.02, 1.36, 1.44, 1.68, 1.72, 1.98, 2.03, 2.3, ZR(BOX))], 'white', smooth=False, flip=True); m.tube([(BOX - 0.01, y * j, ZR(BOX)) for j in (-1, 1)], 0.03, 'white', 10)
    m.box((BOX, BOX + 0.42), (-1.0, 1.05), (1.38, 1.42), 'bare', 0.008); m.box((BOX + 0.03, BOX + 0.38), (-0.98, 1.03), (DK, 1.38), 'white', 0.01); m.box((BOX, BOX + 0.03), (-1.3, 1.3) if LATE else (-1.0, 1.05), (1.72, 1.98), 'varnish', 0.006)
    c = V((BOX + 0.004, -0.03, 2.46)); m.tube([c + V((0, 0.042 * math.cos(a), 0.042 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 25)], 0.005, 'signred', 6); m.beam(c + V((0, 0.035, 0.035)), c - V((0, 0.035, 0.035)), 0.006, 0.01, 'signred'); m.box((BOX, BOX + 0.004), (-0.075, 0.015), (2.355, 2.385), 'signred', 0.001)
    xs = np.linspace(7.9, BOX, 14); m.sheet([[(x, YS(x) * j, ZR(x) + 0.012 * (1 - j * j)) for j in np.linspace(-1, 1, 7)] for x in xs], 'white', flip=True); inn = [(8.0, 1.2), (9.2, 1.2), (9.45, 1.08), (11.2, 1.0), (11.45, 0.92), (13.2, 0.78), (BOX - 0.05, 0.76)]; g = [[V((x, y * j, ZR(x) + 0.02 + 0.012 * (1 - j * j))) for j in np.linspace(-1, 1, 9)] for x, y in inn]; m.sheet(g, 'roofgrey', smooth=False, flip=True)
    for q in (1, -1): m.sheet([[r[0 if q < 0 else -1] - V((0, 0, k)) for k in (0, 0.02)] for r in g], 'roofgrey', smooth=False)
    m.sheet([[p - V((0, 0, k)) for p in g[-1]] for k in (0, 0.02)], 'roofgrey', smooth=False); m.turned([(0, 0.09), (0.03, 0.1), (0.045, 0.07), (0.05, 0)], (10.2, -0.35, ZR(10.2) + 0.03), (0, 0, 1), 'roofgrey', 20)
    # inside: a floor, benches down both sides and back to back in the middle, a bulkhead aft
    m.sheet([[(x, YS(x) * j * 0.98, 0.75) for j in (-1, 1)] for x in (7.2, BOX - 0.02)], 'floor', flip=True); m.sheet([[(x, (YS(x) - 0.03) * j, ZR(x) - 0.03) for j in (-1, 1)] for x in (8.4, BOX - 0.02)], 'inner')
    for q in (1, -1):
        m.sheet([[flip((x, YS(x) - d, z), q) for d, z in ((0.03, 1.62), (0.09, 1.62), (0.13, 1.2), (0.52, 1.17), (0.53, 1.13), (0.46, 0.75))] for x in np.linspace(9.3, 13.6, 6)], 'seat', smooth=False); m.sheet([[flip((x, a, z), q) for a, z in ((0.0, 1.62), (0.04, 1.62), (0.06, 1.2), (0.42, 1.17), (0.43, 1.13), (0.36, 0.75))] for x in (9.6, 13.4)], 'seat', smooth=False)
        m.sheet([[flip((x, YS(x) - 0.04, z), q) for z in (0.75, 2.0)] for x in (9.12, BOX)], 'inner', smooth=False)
    m.sheet([[(BOX - 0.04, (y - 0.03) * j, z) for j in (-1, 1)] for z in (0.75, ZR(BOX) - 0.02)], 'inner', smooth=False)

C0, C1 = [V((8.56, 0.6, 2.9)), V((8.885, 0.6, 3.8))], [V((8.11, 1.62, 2.9)), V((8.57, 1.62, 3.8))]; WA_ = 7.1; TOP = 3.8; PORCH = 6.36
def house(m):
    c = lambda i, q: flip(i, q); light(m, [c(C0[0], -1), c(C0[0], 1), c(C0[1], 1), c(C0[1], -1)], [(8.67, -0.475, 3.22), (8.67, 0.475, 3.22), (8.87, 0.475, 3.72), (8.87, -0.475, 3.72)], 0.08)
    for q in (1, -1):
        r = (lambda s: s) if q > 0 else (lambda s: [s[1], s[0], s[3], s[2]]); f = lambda p: flip(p, q)
        light(m, r([f(C0[0]), f(C1[0]), f(C1[1]), f(C0[1])]), r([f(p) for p in ((8.62, 0.72, 3.225), (8.35, 1.415, 3.22), (8.59, 1.41, 3.71), (8.8, 0.73, 3.72))]), 0.08); [m.tube([f(a), f(b)], 0.02, 'white', 10) for a, b in (C0, C1)]
        # the side, with a window, back to the way across; the porch's wing, cut away aft
        S = lambda x, z: f((x, 1.62, z)); light(m, r([S(C1[0].x, 2.9), S(WA_, 2.9), S(WA_, TOP), S(C1[1].x, TOP)][::1] if q > 0 else [S(C1[0].x, 2.9), S(WA_, 2.9), S(WA_, TOP), S(C1[1].x, TOP)]), r([S(8.0, 3.2), S(7.24, 3.2), S(7.24, 3.76), S(8.2, 3.76)]), 0.07)
        m.sheet([[S(x, z) for z in (DK, 2.92)] for x in (WA_, 8.45)], 'white', smooth=False, flip=q > 0); w = [S(PORCH, DK), S(PORCH, TOP), S(6.02, TOP), S(5.95, 3.7), S(5.5, 2.95), S(5.02, 2.12), S(4.95, 1.9), S(4.95, DK)]; m.slab(w, (0, -q * 0.05, 0), 'white', 0.012); m.beam(S(PORCH - 0.02, DK), S(PORCH - 0.02, TOP), 0.06, 0.06, 'white'); m.beam(S(WA_ + 0.02, DK), S(WA_ + 0.02, TOP), 0.06, 0.06, 'white')
        [m.tube([S(x, a) + V((0, q * 0.0, 0)), S(x, a + 0.03) + V((0, q * 0.05, 0)), S(x, b - 0.03) + V((0, q * 0.05, 0)), S(x, b)], 0.012, 'steel', 8) for x, a, b in ((PORCH - 0.08, 2.2, 2.9), (WA_ + 0.1, 2.2, 2.9))]
        m.box((PORCH, WA_), sorted((q * 1.53, q * 1.57)), (DK + 0.04, 3.62), 'varnish', 0.006)  # a brown door each side, seen shut in 2013 and 2015
        # a drain from the roof, bent round the corner of the screen
        a, b = f(C1[1]), f(C1[0]); m.tube([a + V((0.04, q * 0.03, 0)), a.lerp(b, 0.55) + V((0.05, q * 0.03, 0)), a.lerp(b, 0.62) + V((0.05, q * 0.02, 0)), f((8.42, 1.4, 3.08)), f((8.4, 1.38, 2.96))], 0.016, 'pipe', 8)
        # a lamp that lights in the water, yellow, on the wing; a mirror on an arm
        p = f((5.85, 1.7, 3.2)); m.turned([(0, 0.05), (0.03, 0.075), (0.2, 0.078), (0.22, 0.05), (0.24, 0.045), (0.34, 0.045), (0.36, 0)], p, (0, 0, 1), 'yellow', 22); m.box((5.8, 5.9), sorted((q * 1.62, q * 1.68)), (3.2, 3.4), 'white', 0.006)
        p = f((8.32, 1.86, 3.5)); m.box((p.x - 0.035, p.x + 0.035), (p.y - 0.09, p.y + 0.09), (p.z - 0.13, p.z + 0.13), 'dark', 0.025); m.beam(f((8.3, 1.62, 3.42)), f((8.32, 1.8, 3.42)), 0.02, 0.02, 'steel')
    # over the middle screen the box of its blind, and its wiper
    n = V((0.92, 0, -0.38)); a = V((8.86, 0, 3.75)); m.slab([a + n * 0.01 + V((0.0, y, z)) for y, z in ((-0.42, -0.07), (0.36, -0.07), (0.36, 0.05), (-0.42, 0.05))], n * 0.05, 'white', 0.008); m.beam((8.9, -0.18, 3.7), (8.72, -0.1, 3.26), 0.015, 0.012, 'dark'); m.box((8.86, 8.92), (-0.22, -0.14), (3.64, 3.72), 'dark', 0.01)
    # behind: a wall with a brown door
    J = (-1.6, 1.6); m.sheet([[(WA_, y, z) for y in J] for z in (DK, TOP)], 'white', smooth=False); m.sheet([[(WA_ + 0.03, y, z) for y in J] for z in (DK, TOP)], 'inner', smooth=False, flip=True); m.box((WA_ - 0.05, WA_ - 0.005), (-0.35, 0.35), (DK + 0.1, 3.45), 'varnish', 0.01); m.box((WA_ - 0.056, WA_ - 0.05), (-0.24, 0.24), (2.7, 3.3), 'dark', 0.003); m.box((WA_ - 0.09, WA_ - 0.05), (0.24, 0.28), (2.1, 2.2), 'steel', 0.006)
    # inside: floor, a dash under the screens, the wheel, two seats
    m.sheet([[(x, 1.6 * j, 2.02) for j in (-1, 1)] for x in (WA_, 8.6)], 'floor', flip=True); g = [V((8.1 if abs(y) > 1.5 else 8.5 - 0.42 * max(0, abs(y) - 0.6) / 1.0, y, 0)) for y in np.linspace(-1.58, 1.58, 15)]; m.sheet([[p + V((d, 0, z)) for d, z in ((-0.02, 2.9), (0.05, 3.1), (-0.3, 3.08), (-0.42, 2.95), (-0.42, 2.85), (-0.3, 2.8), (-0.3, 2.02))] for p in g], 'dash', smooth=False)
    c = V((7.98, 0, 2.95)); m.tube([c + V((0.05 * math.sin(a), 0.22 * math.cos(a), 0.21 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 33)], 0.014, 'dark', 8); [m.tube([c, c + V((0.05 * math.sin(a), 0.22 * math.cos(a), 0.21 * math.sin(a)))], 0.009, 'steel', 6) for a in (0.5, 2.6, 4.7)]; [m.box((8.12, 8.3), (y - 0.16, y + 0.16), (3.1, 3.36), 'dark', 0.015) for y in (-0.5, 0.45)]
    for y in (0.0, -0.95): m.box((7.35, 7.78), (y - 0.23, y + 0.23), (2.62, 2.72), 'seat', 0.03); m.box((7.3, 7.38), (y - 0.22, y + 0.22), (2.72, 3.25), 'seat', 0.03); m.tube([(7.56, y, 2.02), (7.56, y, 2.64)], 0.04, 'steel', 12)
    # the roof: a band round it that leans in, bent at the middle as the screens are
    lo = [(8.98, 0.0, 3.78), (8.98, 0.6, 3.78), (8.62, 1.68, 3.78), (6.05, 1.68, 3.77), (5.25, 1.68, 4.0)]; hi = [(8.88, 0.0, 4.1), (8.88, 0.57, 4.1), (8.55, 1.6, 4.1), (6.0, 1.6, 4.1), (5.25, 1.6, 4.1)]
    band = 'band' if LATE else 'white'; side = 'band' if LATE else 'white'
    for q in (1, -1):
        m.sheet([[flip(p, q) for p in s] for s in zip(lo, hi)], band, smooth=False, flip=q > 0, face=lambda i, j: band if i < 2 else side); m.sheet([[flip(p, q) for p in s] for s in zip([(x, y - 0.03, z + 0.0) for x, y, z in lo], [(x - (0.1 if x > 8.7 else 0.03), min(y, 1.6), 3.82) for x, y, z in lo[:4]] + [(5.25, 1.6, 4.02)])], 'white', smooth=False)
        m.tube([flip(p, q) for p in hi], 0.022, 'white', 10, ends=False); m.sheet([[flip((x, y, 4.1), q) for y in (0, w)] for x, w in ((5.25, 1.6), (6.0, 1.6), (8.55, 1.6), (8.88, 0.57))], 'white', smooth=False)
        m.box((5.12, 5.32), sorted((q * 1.6, q * 1.76)), (3.98, 4.16), 'dark', 0.015); m.turned([(0, 0.05), (0.09, 0.05), (0.1, 0)], (5.32, q * 1.7, 4.07), (1, 0, 0), 'signred' if q > 0 else 'green', 16)
    under = [(5.25, 1.57), (6.05, 1.57), (8.6, 1.57), (8.86, 0.5)]; m.sheet([[(x, w * j, 3.8 if x > 6 else 4.03) for j in (-1, 1)] for x, w in under], 'inner', smooth=False); m.sheet([[(5.25, 1.6 * j, z) for j in (-1, 1)] for z in (4.0, 4.1)], 'white', smooth=False)
    # a rail each side, stacks of lifebuoys, buoyant boxes aft, the raft's case with its straps across the front
    for q, y, n in ((-1, -1.06, 3), (1, 1.06, 2)):
        [lifebuoy(m, (7.42, y + 0.01 * (i % 2), 4.175 + 0.105 * i), 0.7 * i + q, (0.02 * (-1) ** i, 0.02, 1)) for i in range(n)]; [m.beam((x, q * 0.72, 4.15), (x, q * 1.42, 4.15), 0.07, 0.05, 'white') for x in (7.9, 8.25)]; b = V((5.55, y * 0.95, 4.235)); m.box((b.x - 0.28, b.x + 0.28), (b.y - 0.62, b.y + 0.62), (4.12, 4.34), 'peach', 0.035); [m.box((b.x - 0.286, b.x + 0.286), (b.y + d - 0.03, b.y + d + 0.03), (4.115, 4.346), 'tape2', 0.03) for d in (-0.36, 0.36)]; m.tube([(b.x + 0.29, b.y + t * 0.6, 4.23 - 0.05 * abs(math.sin(t * 9))) for t in np.linspace(-1, 1, 25)], 0.007, 'line', 6)
    m.box((7.8, 8.5), (-0.72, 0.74), (4.12, 4.27), 'tub', 0.03); m.box((7.77, 8.53), (-0.76, 0.78), (4.275, 4.31), 'tub', 0.012); m.box((7.82, 8.48), (-0.7, 0.72), (4.31, 4.42), 'tub', 0.045)
    for y, mat, w in ((-0.52, 'strap', 0.012), (-0.27, 'strap', 0.012), (0.03, 'dark', 0.03), (0.3, 'strap', 0.012), (0.54, 'strap', 0.012)): m.sheet([[V((x, y + d, z)) for d in (-w, w)] for x, z in ((8.507, 4.12), (8.507, 4.27), (8.54, 4.28), (8.54, 4.31), (8.49, 4.33), (8.475, 4.4), (8.44, 4.428), (7.86, 4.428), (7.8, 4.33))], mat, smooth=False)
    # a loudhailer over the middle screen
    c = V((9.12, -0.02, 3.92)); m.sheet([[c + V((x, r * math.cos(a) * 1.0, r * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 29)] for x, r in ((-0.14, 0.05), (-0.1, 0.06), (0.02, 0.085), (0.09, 0.13), (0.095, 0.135), (0.085, 0.125), (0.0, 0.07), (-0.05, 0.04))], 'tub' if LATE else 'cream'); m.turned([(-0.05, 0.03), (0.03, 0.035), (0.05, 0)], c, (1, 0, 0), 'tub' if LATE else 'cream', 14); m.box((8.9, 9.02), (-0.17, 0.13), (3.93, 4.02), 'dark', 0.008)
    # wireless whips
    for a, b, r in (((5.42, -1.55, 4.1), (5.4, -1.6, 5.05), 1), ((5.45, 1.55, 4.1), (5.42, 1.75, 6.6), 1.2), ((8.5, 1.5, 4.1), (8.5, 1.5, 4.62), 0.9)): a, b = V(a), V(b); m.turned([(0, 0.035), (0.03, 0.035), (0.05, 0.02), (0.16, 0.018)], a, b - a, 'white', 12); m.tube([a.lerp(b, t) for t in (0.04, 0.5, 1.0)], [0.014 * r, 0.012 * r, 0.007 * r], 'tub', 7)

def face_words(m, parts, high, mat, font, lay, d, wide=None):  # lettering on the leaning band over her screens. parts: (text, from, to) along lay(u, v)
    for text, a, b in parts:
        n = len(m.parts); m.words(text, (0, 0, 0), (0, 1, 0), (0, 0, 1), high, mat, font, 1.0); me = m.parts[n:]; ys = [v.co.y for o in me for v in o.vertices]; lo, k = min(ys), (b - a) / (max(ys) - min(ys))
        for o in me:
            for v in o.vertices: v.co = lay(a + (v.co.y - lo) * k, v.co.z, d + abs(v.co.x))
            o.update()
def names(m):
    pts = [V((8.62, -1.68, 3.78)), V((8.98, -0.6, 3.78)), V((8.98, 0.6, 3.78)), V((8.62, 1.68, 3.78))]; tops = [V((8.55, -1.6, 4.1)), V((8.88, -0.57, 4.1)), V((8.88, 0.57, 4.1)), V((8.55, 1.6, 4.1))]
    def lay(y, z, d):
        i = 0 if y < -0.6 else 1 if y < 0.6 else 2; t = (y - pts[i].y) / (pts[i + 1].y - pts[i].y); a, b = pts[i].lerp(pts[i + 1], t), tops[i].lerp(tops[i + 1], t); n = (pts[i + 1] - pts[i]).cross(tops[i] - pts[i]).normalized(); return a.lerp(b, (0.085 + z) / 0.33) + n * d
    old = EARLY; mat = 'skyblue' if old else 'letters'; f = SANS if old else SERIF; [face_words(m, w, h, 'board' if LATE else mat, f, lay, 0.004) for h, w in ((0.21, [('FIRETHORN', -1.51, -0.265), ('BRYHER', 0.53, 1.41)]), (0.165, [('OF', 0.23, 0.455)]))]
    for q in (-1, 1): sd = lambda x, z, d: V((7.2 - q * (x - 0.0), q * (1.68 - 0.08 * (0.1 + z) / 0.33 + d), 3.88 + z)); face_words(m, [('BRYHER BOAT SERVICES', -0.95, 0.95)], 0.075, 'board' if LATE else mat, SANS, sd, 0.004)
    for y, t in ((-0.2, 'SOLAS'),): m.words('SOLAS', (8.545, 0.35, 4.18), (0, 1, 0), (0, 0, 1), 0.05, 'letters', SANS, 1.0)

def mast(m):  # a steel tower of eight sides behind the raft, two scanners before it
    L_ = [(4.1, 5.85, 7.45, 0.36), (4.45, 5.87, 7.3, 0.32), (5.0, 5.9, 6.98, 0.25), (5.2, 5.92, 6.9, 0.22)]; ring = lambda x0, x1, w, z, c=0.09: [V((x, y, z)) for x, y in ((x0 + c, -w), (x1 - c, -w), (x1, -w + c), (x1, w - c), (x1 - c, w), (x0 + c, w), (x0, w - c), (x0, -w + c), (x0 + c, -w))]
    m.sheet([ring(a, b, w, z) for z, a, b, w in L_], 'white', smooth=False, flip=True); m.slab(ring(5.78, 7.02, 0.24, 5.2)[:-1], (0, 0, 0.03), 'cap', 0.006); m.sheet([ring(5.78, 7.02, 0.24, 5.23), ring(6.1, 6.95, 0.17, 5.37)], 'cap', smooth=False, flip=True); m.slab(ring(6.1, 6.95, 0.17, 5.36)[:-1], (0, 0, 0.012), 'cap', 0.003)
    for d in (V((6.74, 0, 5.49)), V((7.1, 0, 4.9)))[:1 if LATE else 2]: m.turned([(-0.115, 0.0), (-0.113, 0.2), (-0.1, 0.25), (-0.06, 0.285)], d, (0, 0, 1), 'dome2', 44); m.turned([(-0.062, 0.285), (-0.05, 0.3), (-0.03, 0.3), (-0.02, 0.292), (0.08, 0.28), (0.1, 0.265), (0.115, 0.22), (0.122, 0)], d, (0, 0, 1), 'tub', 48); [round_words(m, 'FURUNO', d, 0.289, -0.01, 0.06, 'skyblue', a, -0.12) for a in (-1.3, 1.3)]
    if not LATE: m.box((6.85, 7.2), (-0.12, 0.12), (4.74, 4.79), 'white', 0.01); m.slab([(6.98, -0.02, 4.75), (7.25, -0.02, 4.75), (7.2, -0.02, 4.45)], (0, 0.04, 0), 'white', 0.006)
    m.turned([(0, 0.07), (0.02, 0.07), (0.021, 0.055), (0.13, 0.055), (0.131, 0.07), (0.15, 0.07), (0.151, 0)], (6.96, 0, 5.03), (0, 0, 1), 'dark', 20); m.turned([(0, 0.058), (0.105, 0.058)], (6.96, 0, 5.052), (0, 0, 1), 'glass2', 20)
    m.tube([(6.6, -0.72, 5.38), (6.6, 0.55, 5.38)], 0.009, 'cap', 8); m.tube([(6.6, -0.7, 5.38), (6.6, -0.72, 5.98)], [0.016, 0.01], 'tub', 8); m.tube([(6.35, 0.03, 5.37), (6.33, 0.04, 6.2), (6.3, 0.05, 7.3)], [0.018, 0.014, 0.008], 'tub', 8); m.tube([(6.15, -0.03, 5.37), (6.13, -0.03, 5.95)], 0.028, 'cap', 10)
    c = V((6.68, -0.39, 4.68)); m.turned([(-0.16, 0.02), (-0.1, 0.03), (0.0, 0.045), (0.07, 0.1), (0.075, 0.1), (0.07, 0.085), (0.03, 0.03), (0.02, 0)], c, (1, 0, 0), 'tub', 24); m.turned([(-0.05, 0.0), (-0.04, 0.05), (0.04, 0.05), (0.05, 0)], c + V((-0.06, 0.05, 0.12)), (1, 0, 0), 'tub', 18); m.beam(c + V((-0.1, 0, 0)), c + V((-0.1, 0.14, 0.02)), 0.03, 0.03, 'white')
    for q in () if LATE else (1, -1): m.slab([V((x, q * w, z)) for x, z, w in ((6.03, 4.78, 0.285), (6.2, 4.78, 0.285), (6.2, 5.04, 0.248), (6.03, 5.04, 0.248))], (0, q * 0.004, 0), 'signred', 0.001)

def gear(m):
    inner = lambda s, h=0.0: on(s, 9) - out(s, 9) * (0.1 + 0.2 * max(0, (s - 0.75) / 0.25) ** 2) + V((0, 0, 0.2 + h))
    if LATE:  # the hoop of steel pipe over her bow, there by August 2015
        for q in (1,): m.rail([(17.32, -0.5, 2.0), (17.36, -0.5, 2.93), (17.36, 0.5, 2.93), (17.32, 0.5, 2.0)], 0.04, 0.16, 'white'); m.box((17.34, 17.4), (-0.03, 0.03), (2.84, 2.9), 'white', 0.01)
    else:  # a pipe bent over the bow with a sheave under its end
        p = [V((17.25, -0.5, 2.0)), V((17.25, -0.5, 2.3)), V((17.26, -0.48, 2.6)), V((17.3, -0.42, 2.78)), V((17.36, -0.3, 2.885)), V((17.42, -0.17, 2.92)), V((17.5, 0.03, 2.92))]; sp = CubicSpline(range(len(p)), np.array([tuple(v) for v in p])); m.tube([V(sp(t)) for t in np.linspace(1, 6, 26)], 0.052, 'white', 16); m.tube(p[:2], 0.052, 'white', 16); [m.turned([(-0.015, 0), (-0.014, 0.05), (0, 0.035), (0.014, 0.05), (0.015, 0)], V(sp(t)) - V((0, 0, 0.075)), (0.3, 0.6, 0), 'galv', 16) for t in (5.3, 5.75)]
        for a, b in ((V((17.42, -0.17, 2.9)), V((17.62, 0.2, 2.5))),): pass
        t = V((17.55, 0.4, 2.28)); m.tube([t, t + V((0.02, 0, 0.33))], 0.009, 'galv', 8); m.tube([V((17.25, -0.5, 2.62)), V((17.45, -0.05, 2.575)), t + V((0.02, 0, 0.3)), V((17.0, 0.86, 2.56)), V((16.2, 1.33, 2.5))], 0.006, 'tub', 6); m.tube([V((16.2, 1.33, 2.2)), V((16.2, 1.33, 2.52))], 0.009, 'galv', 8)
    # the stemhead: two cheeks and a roller; a bitt; low down a frame of rollers for a mooring, rust above it
    for q in (1, -1): m.slab([(17.6, q * 0.07, 2.15), (18.02, q * 0.07, 2.16), (17.98, q * 0.07, 2.34), (17.86, q * 0.07, 2.42), (17.74, q * 0.07, 2.38)], (0, q * 0.02, 0), 'white', 0.008)
    m.turned([(-0.07, 0.04), (0, 0.028), (0.07, 0.04), (0.071, 0)], (17.9, 0, 2.3), (0, 1, 0), 'galv', 16); m.turned([(0, 0.06), (0.24, 0.06), (0.25, 0.085), (0.28, 0.085), (0.285, 0)], (17.1, 0.05, 2.04), (0, 0, 1), 'white', 18); m.tube([(17.1, -0.12, 2.22), (17.1, 0.22, 2.22)], 0.022, 'white', 10); m.box((16.9, 17.3), (-0.3, 0.35), (1.96, 2.04), 'white', 0.01)
    c = V((16.55, 0, 0.55)); m.slab([on(tt(16.4, 0.6), 0.6) * 0 + V((x, y, z)) for x, y, z in ((16.32, -0.17, 0.62), (16.32, 0.17, 0.62), (16.52, 0.17, 0.92), (16.52, -0.17, 0.92))], (0.03, 0, -0.02), 'plate', 0.004); m.box((c.x - 0.3, c.x + 0.0), (-0.1, 0.1), (0.47, 0.62), 'galv', 0.015); m.box((c.x, c.x + 0.01), (-0.05, 0.05), (0.5, 0.59), 'dark', 0.002)
    for q in (1, -1): m.turned([(-0.1, 0), (-0.099, 0.045), (0.099, 0.045), (0.1, 0)], c + V((0.0, 0.2 * q, 0)), (0, 0, 1), 'galv', 18); m.beam(c + V((-0.02, 0.12 * q, 0.02)), c + V((0, 0.2 * q, 0.02)), 0.03, 0.05, 'galv')
    m.tube([c + V((-0.03, 0.07 * math.cos(a), 0.16 + 0.07 * math.sin(a))) for a in np.linspace(0, math.pi, 13)], 0.014, 'galv', 8)
    # fenders: a ball and a long black one each side forward, a step hung by its strap, black ones at the quarters
    for q in (1, -1):
        def tie(e, s): p = flip(on(s, 9) + V((0, 0, 0.03)) + out(s, 9) * 0.03, q); w = flip(inner(s, 0.01), q); m.tube([e, p, w, w - V((0, q * 0.05, 0.06))], 0.011, 'green2' if not LATE else 'line', 7)
        s = tt(16.0, 1.56); o = out(s, 1.56); R = 0.215; c = flip(on(s, 1.56) + o * 0.25, q); up = (V((0, 0, 1)) - flip(o, q) * 0.25).normalized(); sphere(m, c, R, 'ball', up); m.turned([(R * math.cos(a), (R + 0.002) * math.sin(a)) for a in (0.55, 0.4, 0.3)] + [(R + 0.01, 0.045), (R + 0.05, 0.04), (R + 0.054, 0)], c, up, 'dark', 26); tie(c + up * (R + 0.05), tt(15.95, 9))
        s0, s1 = tt(14.9, 1.66), tt(15.5, 1.66); a, b = (on(s, 1.66) + out(s, 1.66) * 0.2 for s in (s0, s1)); ax = (b - a).normalized(); h = 0.4; r = 0.16; mid = flip((a + b) / 2, q); m.turned([(-h, 0), (-h + 0.002, 0.05), (-h + 0.04, 0.07), (-h + 0.055, 0.1), (-h + 0.12, r), (h - 0.12, r), (h - 0.055, 0.1), (h - 0.04, 0.07), (h - 0.002, 0.05), (h, 0)], mid, flip(ax, q), 'fendblack', 28); [tie(mid + flip(ax, q) * (h * k), tt(x, 9)) for k, x in ((-1, 14.85),)]
        a, b = (on(tt(x, z), z) + out(tt(x, z), z) * o for x, z, o in ((16.27, 2.02, 0.135), (16.0, 1.14, 0.1))); o = out(tt(16.1, 1.4), 1.4); w = V((-o.y, o.x, 0)); P = lambda t, k, d=0.0: flip(a.lerp(b, t) + w * k + o * d, q); m.slab([P(0, -0.022), P(0, 0.022), P(0.62, 0.022), P(0.62, -0.022)], flip(o, q) * 0.008, 'tub', 0.002)
        m.slab([P(0.6, -0.035), P(0.6, 0.035), P(0.78, 0.055), P(0.97, 0.085), P(1.0, 0.08), P(1.0, -0.08), P(0.97, -0.085), P(0.78, -0.055)], flip(o, q) * 0.045, 'bare', 0.01)
        p = flip(on(-0.35, 1.0) + out(-0.35, 1.0) * 0.17, q); sphere(m, p, 0.2, 'fendblack', (0, 0, 1)); m.tube([p + V((0, 0, 0.23)), flip(on(-0.35, 9) + out(-0.35, 9) * 0.05, q), flip(on(-0.35, 9) - out(-0.35, 9) * 0.1, q)], 0.01, 'line', 6)
        for x in (1.5, 4.5, 10.6): s = tt(x, 9); p = flip(on(s, 9) - out(s, 9) * 0.09 + V((0, 0, 0.0)), q); m.box((p.x - 0.03, p.x + 0.03), (p.y - 0.02, p.y + 0.02), (p.z - 0.05, p.z + 0.06), 'galv', 0.005); m.tube([p + V((-0.13, 0, 0.065)), p + V((0.13, 0, 0.065))], 0.014, 'galv', 8)
    # the after deck: slatted benches round the bulwark, a low hatch; benches along the side decks forward
    for q in (1, -1):
        for a, b in ((-0.62, tt(4.7, 1.4)), (tt(14.3, 1.4), tt(16.4, 1.4))):
            ss = np.linspace(a, b, 24 if a < 0 else 10)
            for d in (0.1, 0.2, 0.3, 0.4): m.sheet([[flip(on(s, 1.42) - out(s, 1.42) * (d + o) + V((0, 0, h)), q) for o, h in ((0.0, -0.025), (0.0, 0.0), (0.08, 0.0), (0.08, -0.025))] for s in ss], 'slat', smooth=False)
            m.sheet([[flip(on(s, 1.42) - out(s, 1.42) * 0.44 + V((0, 0, h)), q) for h in (-0.03, -0.12)] for s in ss], 'white', smooth=False)
            for s in ss[1::4]: p = on(s, 1.42) - out(s, 1.42) * 0.42; m.beam(flip((p.x, p.y, DK), q), flip((p.x, p.y, 1.4), q), 0.045, 0.045, 'white')
    m.box((2.3, 4.2), (-0.65, 0.65), (DK, 1.3), 'white', 0.03); m.box((2.25, 4.25), (-0.7, 0.7), (1.3, 1.34), 'slat', 0.015); [m.box((5.55, 6.25), sorted((q * 0.62, q * 1.5)), (DK, 1.42), 'white', 0.02) for q in (1, -1)]
    coil(m, V((1.1, 0.6, DK + 0.02)), 0.24, 5, (0, 0, 1), 0.9, 'line'); [m.turned([(0, 0.06), (0.3, 0.06), (0.32, 0.09), (0.35, 0.09), (0.355, 0)], (0.55, q * 1.25, 2.0), (0, 0, 1), 'white', 16) for q in (1, -1)]; [m.box((0.35, 0.75), sorted((q * 1.05, q * 1.45)), (DK, 2.0), 'white', 0.02) for q in (1, -1)]
    ensign(m, V((0.12, 0.75, 2.27)), staff=(-0.2, 0, 1.1), size=(0.68, 0.36))

def boat(): m = Vessel('firethorn-early' if EARLY else 'firethorn-late' if LATE else 'firethorn-2012'); hull(m); cabin(m); house(m); names(m); mast(m); gear(m); return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))); under = (0.4, 0.38, 0.34)
    blue = (0.035, 0.22, 0.42) if EARLY else (0.008, 0.13, 0.4) if LATE else (0.008, 0.075, 0.175); lift = tuple(min(1, x * 1.6 + 0.01) for x in blue); sky = (0.07, 0.3, 0.56)
    return {**G.looks(), 'orange': g((0.75, 0.13, 0.03), 0.3, 0.2, 0.04, rough=0.45), 'hull': g(blue, 0.25, 0.16, 0.06, (0.12, 0.1, 0.09), 0.3), 'strake': g(lift, 0.3, 0.25, 0.1, (0.2, 0.13, 0.09), 0.34), 'band': flat((0.012, 0.09, 0.3) if LATE or not EARLY else sky, 0.35), 'white': g((0.76, 0.77, 0.76), 0.25, 0.12, 0.05, (0.42, 0.3, 0.2), 0.32), 'boot': g((0.42, 0.42, 0.34), 0.5, 0.4, 0.1, (0.16, 0.17, 0.1), 0.65), 'brown': g((0.075, 0.03, 0.022), 0.4, 0.25, 0.06, (0.2, 0.15, 0.12), 0.5), 'inner': g((0.66, 0.67, 0.66), 0.35, 0.15, 0.05, under, 0.45),
        'deck': g((0.17, 0.18, 0.18), 0.5, 0.35, 0.1, (0.1, 0.09, 0.08), 0.8), 'roofgrey': g((0.4, 0.45, 0.5) if LATE else (0.24, 0.25, 0.26), 0.5, 0.2, 0.04, (0.3, 0.2, 0.13), 0.75), 'floor': g((0.12, 0.12, 0.13), 0.5, 0.3, 0.05, (0.08, 0.08, 0.08), 0.8), 'seat': g((0.05, 0.08, 0.16), 0.4, 0.2, 0.03, under, 0.6), 'dash': g((0.05, 0.052, 0.055), 0.4, 0.2, 0.03, under, 0.6), 'rubber': g((0.025, 0.025, 0.027), 0.45, 0.35, 0.08, (0.1, 0.09, 0.08), 0.65), 'bare': g((0.42, 0.38, 0.29), 0.6, 0.35, 0.1, (0.25, 0.2, 0.14), 0.7), 'slat': g((0.3, 0.2, 0.11), 0.5, 0.3, 0.08, (0.2, 0.16, 0.12), 0.65),
        'varnish': g((0.17, 0.05, 0.02), 0.3, 0.12, 0.05, (0.12, 0.05, 0.03), 0.35), 'seam': flat(tuple(x * 0.45 for x in blue), 0.6), 'signred': flat((0.5, 0.015, 0.02), 0.45), 'green': flat((0.01, 0.2, 0.09), 0.35), 'yellow': flat((0.72, 0.42, 0.02), 0.45), 'tub': g((0.8, 0.8, 0.78), 0.25, 0.1, 0.03, under, 0.35), 'dome2': flat((0.1, 0.24, 0.42), 0.4), 'cap': g((0.03, 0.17, 0.36), 0.3, 0.2, 0.06, under, 0.4), 'peach': g((0.76, 0.27, 0.08), 0.3, 0.2, 0.04, (0.6, 0.4, 0.25), 0.55), 'tape2': flat((0.45, 0.4, 0.33), 0.5), 'strap': flat((0.25, 0.25, 0.25), 0.7),
        'cream': g((0.55, 0.5, 0.38), 0.4, 0.2, 0.05, (0.3, 0.27, 0.2), 0.45), 'letters': flat((0.045, 0.06, 0.3), 0.4), 'skyblue': flat(sky, 0.4), 'board': flat((0.8, 0.82, 0.82), 0.4), 'plate': g((0.05, 0.05, 0.048), 0.5, 0.4, 0.1, (0.1, 0.07, 0.05), 0.7), 'rust': g((0.2, 0.1, 0.045), 0.7, 0.4, 0.1, (0.35, 0.3, 0.22), 0.85), 'galv': L.galv, 'pipe': flat((0.3, 0.31, 0.31), 0.45, 0.2), 'steel': flat((0.55, 0.56, 0.57), 0.3, 0.8), 'ball': g((0.8, 0.09, 0.06), 0.2, 0.25, 0.02, rough=0.42), 'fendblack': g((0.02, 0.022, 0.035), 0.3, 0.3, 0.03, (0.1, 0.1, 0.1), 0.45), 'green2': rope((0.16, 0.5, 0.33), (0.1, 0.33, 0.22)), 'line': rope((0.42, 0.4, 0.33), (0.22, 0.2, 0.16)), 'glass2': flat((0.55, 0.55, 0.48), 0.2), 'dark': flat((0.02, 0.021, 0.023), 0.5)}

# where each photograph was taken from: eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (22.779, -5.227, 2.28, 10.624, 1.061, 1.214, 6.253, 367.954, 250.978, 0.011), (165, 130, 565, 350)), ('B', (62.555, 3.742, 0.836, 9.194, 3.113, 2.778, 8.596, 611.599, 406.712, 0.002), (20, 120, 610, 720)), ('C', (34.341, -51.776, 4.835, 13.932, -1.956, 7.416, 7.258, 700.932, 399.447, 0.059), (390, 440, 835, 595)), ('D', (30.222, -10.575, 3.106, 9.078, -0.629, 3.124, 6.936, 645.407, 408.377, 0.029), (540, 290, 950, 590)),
    ('E', (33.294, 5.091, 4.952, 8.209, -0.223, 4.275, 7.045, 270.156, 378.911, -0.009), (60, 290, 420, 670)), ('F', (29.203, 20.957, 3.576, 18.523, 3.155, 1.513, 6.084, 388.068, 239.992, -0.032), (360, 135, 615, 268)), ('G', (27.75, 0.74, 4.058, 8.731, 1.897, 2.032, 7.549, 579.859, 415.809, 0.036), (80, 60, 690, 819)), ('H', (18.4, -3.821, 5.564, 9.308, -0.383, 5.317, 6.947, 242.998, 342.775, 0.067), (0, 300, 426, 640)))
LOOKS = (('nose', (29, -13, 6), (10, 0, 1.8), 45), ('aft', (-9, 9, 6.5), (6, 0, 1.6), 42), ('deck', (-2.5, -1.5, 5), (4.5, 0, 1.2), 28), ('fore', (22, 5, 5.5), (14.5, 0, 2.0), 45), ('high', (13, 12, 12), (9, 0, 1.5), 34), ('side', (9, -26, 4), (9, 0, 2.2), 45), ('under', (-6, -7, 1.2), (3, 0, 0.6), 35))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-9.0, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
