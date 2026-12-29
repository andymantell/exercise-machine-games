# Sea King (1947, built by Mashford at Cremyll, 57 ft), the longest of the St Mary's boatmen's open launches, as in July 2008. From five of Ian Boyle's photographs at simplonpc.co.uk/Scilly2008.html:
# three from ahead and above, looking down into her, one of her whole port side and one of her port quarter. They were solved together, with her two sides alike: some 30 points on her and the lines
# of her deck, strakes and boot agree to a pixel or two in the middle, 1 to 2 cm. The scale is set by her length, 17.37 m.
# Judged: her starboard side aft (no photograph shows it), how deep the benches and floor are, the wheel and what is under the foredeck, and what is under water.
# x runs from the stern to the bow, y to port; 0 is the water she lay in.
from scipy.interpolate import PchipInterpolator as Curve, UnivariateSpline
from vessel import *
import looks as L, guidingstar as GS
flip = lambda p, q: V((p[0], p[1] * q, p[2])); SERIF = '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-bold.otf'
def fair(x, y, e=0.006): c = UnivariateSpline(x, y, k=3, s=len(x) * e * e, ext=3); return lambda v: float(c(v))
END, F = 17.24, 12.0  # her stem at deck height; forward of F her lines close on it
STEM = Curve((-0.95, -0.85, -0.6, -0.3, 0.0, 0.15, 0.36, 1.47, 1.9), (12.0, 13.9, 15.35, 16.02, 16.33, 16.41, 16.52, 17.07, 17.25)); stem = lambda z: float(STEM(min(1.9, max(-0.95, z))))
# Her lines from the keel up: how far out and how high, each up to its own meeting with the stem
FY = lambda x: 0.05; FZ = fair((0, 2, 5, 9, 12, 13.9, 15.35), (-0.3, -0.42, -0.58, -0.66, -0.68, -0.7, -0.6), 0.01)
WY = fair((0, 2.02, 4.03, 6.04, 8.05, 10.058, 11.062, 12.166, 12.668, 13.368, 13.965, 14.561, 14.95, 15.235, 15.621, 16.009, 16.33), (0.88, 1.155, 1.382, 1.534, 1.566, 1.458, 1.318, 1.123, 1.034, 0.848, 0.685, 0.524, 0.423, 0.336, 0.22, 0.11, 0.03)); WZ = lambda x: 0.0
BY = fair((0, 2.02, 4.03, 6.04, 8.05, 10.058, 10.761, 11.363, 12.066, 12.568, 13.368, 13.965, 14.561, 15.045, 15.621, 16.106, 16.52), (1.023, 1.319, 1.555, 1.706, 1.76, 1.685, 1.62, 1.512, 1.382, 1.282, 1.095, 0.931, 0.734, 0.544, 0.32, 0.15, 0.03)); BZ = fair((0, 1.515, 4.03, 6.04, 7.95, 9.154, 10.46, 12.066, 13.368, 14.95, 15.815, 16.52), (0.182, 0.148, 0.145, 0.155, 0.196, 0.216, 0.241, 0.257, 0.272, 0.299, 0.332, 0.36))
SY = fair((0, 1.111, 2.221, 4.332, 6.442, 8.652, 10.761, 12.066, 12.97, 13.666, 14.402, 15.045, 15.524, 16.067, 16.6, 17.07), (1.177, 1.342, 1.487, 1.687, 1.862, 1.951, 1.95, 1.828, 1.685, 1.543, 1.361, 1.112, 0.88, 0.58, 0.28, 0.035)); SZ = fair((0, 1.616, 3.427, 5.135, 6.643, 8.351, 9.255, 10.46, 11.363, 12.166, 12.769, 13.368, 13.965, 14.561, 15.14, 15.815, 16.4, 17.07), (0.735, 0.756, 0.762, 0.788, 0.813, 0.853, 0.884, 0.929, 0.969, 1.004, 1.039, 1.085, 1.14, 1.21, 1.29, 1.366, 1.42, 1.47))
RY = fair((0, 2.221, 4.332, 6.442, 8.652, 10.761, 12.066, 13.07, 13.666, 14.263, 14.76, 15.582, 16.009, 16.4, 16.8, 17.24), (1.122, 1.422, 1.619, 1.788, 1.878, 1.913, 1.859, 1.765, 1.695, 1.595, 1.447, 1.11, 0.87, 0.62, 0.34, 0.045)); RZ_ = Curve((0, 0.909, 2.522, 4.231, 5.638, 7.045, 7.95, 8.753, 10.058, 10.861, 11.664, 12.367, 12.97, 13.368, 13.766, 14.064, 14.263, 14.412, 14.76, 15.33, 15.912, 16.6, 17.24), (0.86, 0.878, 0.913, 0.957, 0.988, 1.028, 1.053, 1.083, 1.129, 1.159, 1.194, 1.229, 1.27, 1.32, 1.405, 1.535, 1.645, 1.685, 1.72, 1.768, 1.807, 1.845, 1.88)); RZ = lambda x: float(RZ_(min(END, max(0, x))))
BELT = 0.09  # how deep the blue half-round is; SZ is its lower edge, and beyond it the line where the white of her bow begins
LINES = ((FY, FZ, 15.35), (WY, WZ, 16.33), (BY, BZ, 16.52), (SY, SZ, 17.07), (RY, RZ, END))
AFT = Curve((-0.4, -0.2, 0, 0.2, 0.44, 0.77, 1.0), (0.32, 0.17, 0.1, 0.05, 0.0, -0.01, -0.01)); aft = lambda z: float(AFT(min(1, max(-0.4, z))))
def side(u, z):  # u: along her, as far towards the stem as END; z: a height
    pts = []
    for y, h, end in LINES:
        x = u if u <= F else F + (u - F) / (END - F) * (end - F); q = (h(x), max(0.03, y(x)))
        if not pts or q[0] > pts[-1][0] + 0.004: pts.append(q)
    zs, ys = zip(*pts); mid = (zs[0] + zs[1]) / 2; k = min(1, max(0, (END - u) / 4)); zs, ys = [zs[0], mid - 0.02, *zs[1:]], [ys[0], ys[1] * (0.5 + 0.16 * k), *ys[1:]]
    x = u if u <= F else F + (u - F) / (END - F) * (stem(z) - F); return V((x + aft(z) * max(0, 1 - u / 0.8), max(0.03, float(Curve(zs, ys)(min(zs[-1], max(zs[0], z))))), z))
along = lambda x, z: x if x <= F else F + min(1, (x - F) / (stem(z) - F)) * (END - F)
def at(x, z): return side(along(x, z), z)
def line(i, u): h, end = LINES[i][1:]; return h(u if u <= F else F + (u - F) / (END - F) * (end - F))
US = np.r_[np.linspace(0, F, 50), F + (END - F) * (1 - (1 - np.linspace(0, 1, 44)[1:]) ** 1.35)]
def out(x, z): a, b = at(max(0, x - 0.05), z), at(min(stem(z) - 0.004, x + 0.05), z); d = b - a; return V((-d.y, d.x, 0)).normalized()  # the way out of her side, level

CY = fair((0.909, 2.884, 4.754, 6.613, 8.482, 10.359, 12.166, 13.269, 14.412), (1.06, 1.321, 1.502, 1.657, 1.758, 1.805, 1.717, 1.599, 1.442)); CZ_ = Curve((0.909, 2.422, 4.231, 5.638, 7.045, 7.95, 9.255, 10.058, 10.861, 11.664, 12.367, 12.97, 13.368, 13.766, 14.064, 14.263, 14.462), (0.908, 0.934, 0.977, 1.003, 1.043, 1.073, 1.119, 1.154, 1.184, 1.219, 1.249, 1.285, 1.335, 1.415, 1.535, 1.645, 1.705)); CZ = lambda x: float(CZ_(min(14.4, max(0.9, x))))
TZ_ = Curve((1.071, 1.414, 2.121, 2.824, 5.035, 8.05, 8.753, 9.456, 10.158, 10.861, 11.464, 12.166, 12.869, 13.368, 13.766, 14.064, 14.362), (1.032, 1.046, 1.064, 1.083, 1.143, 1.228, 1.253, 1.279, 1.309, 1.334, 1.364, 1.399, 1.434, 1.475, 1.535, 1.625, 1.74)); TZ = lambda x: float(TZ_(min(14.3, max(1.06, x))))
FL, BE, DK = 0.14, 0.53, 14.41  # her floor, her benches, and the after edge of the foredeck
crown = lambda x, y: RZ(x) + 0.004 + 0.1 * RY(x) / 1.4 * (1 - min(1, abs(y) / max(0.05, RY(x))) ** 2)

def half(m, path, ways, r, mat, h=None, n=11):  # a half-round strip along her side
    h = h or r; m.sheet([[p + w * (r * max(0, math.cos(t)) - (0.012 if abs(t) > 1.5 else 0)) + V((0, 0, h * math.sin(t))) for t in np.linspace(-1.65, 1.65, n)] for p, w in zip(path, ways)], mat)
def hull(m):
    for q in (1, -1):
        f = lambda p: flip(p, q)
        for i, j, n, mat in ((0, 1, 9, 'boot'), (1, 'n', 4, 'boot'), ('n', 2, 5, 'white'), (2, 3, 13, 'hull'), (3, 4, 8, 'white')):
            navy = lambda u: line(2, u) * 0.0 + float(np.interp(u, (0, 5.5, 8, 10.3, 12, END), (0.06, 0.07, 0.11, 0.15, 0.165, 0.155)))
            g = lambda k, u: navy(u) if k == 'n' else line(k, u)
            m.sheet([[f(side(u, g(i, u) + (g(j, u) - g(i, u)) * k)) for k in np.linspace(0, 1, n)] for u in US], mat, flip=q > 0)
        # her stern, a little rounded: navy, white, red, and white at the top as her sides are; judged
        zs = [(-0.3, 0.06, 5, 'boot'), (0.06, 0.2, 3, 'white'), (0.2, 0.755, 8, 'hull'), (0.755, 0.885, 3, 'white')]
        for a, b, n, mat in zs: m.sheet([[f(V((side(0, z).x - 0.05 * (1 - k * k), side(0, z).y * k, z))) for k in np.linspace(1, 0, 9)] for z in np.linspace(a, b, n)], mat)
        # the blue half-round under the white, from her stern to where the white of her bow begins; it ends in a slope
        xs = np.r_[np.linspace(0.01, 14.9, 90), 14.99, 15.05, 15.1, 15.13]; z = lambda x: SZ(x) + BELT / 2; tip = lambda x: min(1, 0.25 + (15.14 - x) / 0.13); half(m, [f(at(x, z(x))) for x in xs], [f(out(x, z(x)) * tip(x)) for x in xs], 0.052, 'blue', BELT / 2); e = at(15.13, z(15.13)); st = lambda k: f(V((side(0, z(0)).x - 0.05 * (1 - k * k), side(0, z(0)).y * k, z(0) + 0.02 * (1 - k * k)))); half(m, [st(k) for k in np.linspace(1, 0, 12)], [f(V((-1, 0.6 * max(0, k - 0.8) / 0.2, 0)).normalized()) for k in np.linspace(1, 0, 12)], 0.052, 'blue', BELT / 2); m.turned([(-0.02, 0.044), (0.004, 0.03), (0.012, 0.0)], f(e + out(15.1, z(15.1)) * 0.004), f(at(15.16, z(15.13)) - at(15.0, z(15.13))), 'blue', 14)
        # a line of blue moulding at the top of the white
        xs = np.linspace(0.01, 14.2, 90); half(m, [f(V((x, RY(x), RZ(x) - 0.008))) for x in xs], [f(out(x, RZ(x) - 0.02)) for x in xs], 0.012, 'blue', 0.016, 7)
        # the red rubbing strake low down her after half
        xs = np.linspace(0.0, 9.3, 60); z = lambda x: float(np.interp(x, (0, 1, 2, 3.4, 4.7, 6, 7.7, 9.3), (0.43, 0.42, 0.405, 0.395, 0.405, 0.43, 0.49, 0.56))); half(m, [f(at(x, z(x))) for x in xs], [f(out(max(0.06, x), z(x)) * min(1, (9.32 - x) / 0.3 + 0.1)) for x in xs], 0.036, 'hull', 0.032); m.turned([(-0.05, 0.034), (0.0, 0.036), (0.02, 0.026), (0.027, 0)], f(at(0, 0.43)), (-1, 0, 0), 'hull', 14)
        # the black rubber along the edge of her foredeck, and slanting down across the white to the blue
        x1 = np.linspace(END - 0.02, 14.36, 40); a = [(V((x, RY(x), RZ(x) - 0.05)), out(x, RZ(x) - 0.05)) for x in x1]; w = out(13.7, 1.3); b = [(at(x, z_) + out(x, z_) * 0.012, (out(x, z_) + V((0, 0, 0.12))).normalized()) for x, z_ in ((14.27, 1.612), (14.17, 1.57), (13.97, 1.47), (13.67, 1.33), (13.39, 1.2))]; P, W = zip(*(a + b)); half(m, [f(p) for p in P], [f(v) for v in W], 0.062, 'rubber', 0.055, 13)
        e = b[-1][0]; d = (b[-1][0] - b[-2][0]).normalized(); m.turned([(-0.02, 0.056), (0.002, 0.052), (0.004, 0)], f(e + b[-1][1] * 0.006), f(d), 'rubber', 16)
        # the round window in the white of her bow
        x, z_ = 14.75, 1.485; p, d = at(x, z_), (at(x - 0.08, z_) - at(x + 0.08, z_)).cross(at(x, z_ + 0.07) - at(x, z_ - 0.07)).normalized(); d = d if d.y > 0 else -d; m.turned([(-0.01, 0.106), (0.007, 0.106), (0.012, 0.1), (0.012, 0.08), (0.002, 0.075)], f(p), f(d), 'grey', 32); m.turned([(0.0035, 0.079), (0.0036, 0)], f(p), f(d), 'glass', 28)
    # her stem, square-faced: white under the white of her bow, red, white and navy, and on down into her keel
    face = [(z, stem(z)) for z in (1.89, 1.7, 1.47, 1.2, 0.9, 0.6, 0.36, 0.155, 0.0, -0.3, -0.6, -0.85)] + [(-1.0, 11.0), (-1.05, 6.0), (-1.05, 1.1)]; w = lambda z: float(np.interp(z, (0.9, 1.25, 1.47, 1.9), (0.026, 0.036, 0.06, 0.066)))
    for i0, i1, mat in ((0, 3, 'plate'), (2, 7, 'hull'), (6, 8, 'white'), (7, 15, 'boot')):
        rows = [[V((x - (0.14 if i > 0 else 0.1), q * 0.028, z + (0.75 if x < 12 else 0))) if e else V((x + 0.035 - 0.012 * (abs(k) > 0.6), k * w(z), z)) for e, k, q in ((1, 0, 1), (0, 1, 1), (0, 0.55, 1), (0, -0.55, 1), (0, -1, 1), (1, 0, -1))] for i, (z, x) in list(enumerate(face))[i0:i1]]; m.sheet(rows, mat, smooth=False)
    m.sheet([[V((1.1 + d, y, z)) for y in (0.045, -0.045)] for d, z in ((0, -1.05), (0, -0.45))], 'boot', smooth=False); m.slab([(0.26, 0.022, 0.1), (0.95, 0.022, -0.36), (0.95, 0.022, -1.04), (0.24, 0.022, -1.04)], (0, -0.044, 0), 'boot', 0.008)  # rudder, judged
    m.tube([(2.3, 0, -0.68), (1.2, 0, -0.7)], 0.05, 'boot', 14); m.turned([(-0.06, 0.04), (0, 0.055), (0.06, 0.05), (0.1, 0)], (1.16, 0, -0.7), (-1, 0, 0), 'bronze', 14)
    for i in range(3): a = i * math.pi * 2 / 3 + 0.4; m.slab([V((1.16 + 0.045 * s, 0, -0.7)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * v for s, r, v in ((-1, 0.05, 0.02), (-1, 0.17, 0.1), (0, 0.26, 0.03), (1, 0.17, 0.1), (1, 0.05, 0.02))], (0.01, 0, 0), 'bronze', 0.003)
    # the two white cheeks at her stem head, with a roller between
    for q in (1, -1): m.slab([(x, q * 0.055, z) for x, z in ((17.2, 1.73), (17.3, 1.8), (17.335, 1.93), (17.33, 2.0), (17.28, 2.02), (17.2, 1.96), (17.12, 1.88), (16.98, 1.87), (16.98, 1.8))], (0, q * 0.034, 0), 'plate', 0.008)
    m.tube([(17.22, -0.06, 1.86), (17.22, 0.06, 1.86)], 0.032, 'steel', 14)

def names(m):
    for q in (1, -1):
        n = len(m.parts); m.words('SEA KING', (0, 0, 0), (1, 0, 0), (0, 0, 1), 1.0, 'red2', SERIF); vs = [v for o in m.parts[n:] for v in o.vertices]; a, b = min(v.co.x for v in vs), max(v.co.x for v in vs); hi = 1.0
        for v in vs: u, k, d = (v.co.x - a) / (b - a), v.co.z / hi, -v.co.y; u = u if q > 0 else 1 - u; x = 16.31 + (15.31 - 16.31) * u; z = 1.5 + (1.44 - 1.5) * u + 0.178 * k - 0.008; p = at(x, z); v.co = flip(p + (out(x, z) + V((0, 0, -0.35))).normalized() * (0.003 + abs(d) * 0.4), q)
        [o.update() for o in m.parts[n:]]

inside = lambda x, z: min(CY(max(0.9, x)) - 0.045, at(x, z).y - 0.07)
def decks(m):
    # foredeck: pale blue with a broad blue margin; a red board closes it aft, over the well
    xs = np.r_[np.linspace(DK, 16.4, 22), np.linspace(16.5, END - 0.04, 9)]; J = np.linspace(-1, 1, 23); ed = lambda x: max(0.0, RY(x) - 0.15 - 0.1 * max(0, (x - 16.3)))
    m.sheet([[(x, ed(x) * j, crown(x, ed(x) * j)) for j in J] for x in xs if ed(x) > 0.01 and x < 16.72], 'pale')
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f((x, y, crown(x, y) + 0.007)) for y in np.linspace(RY(x) + 0.002, ed(x) - 0.01, 5)] for x in np.r_[14.2, xs[xs < 16.75]]], 'blue')
        m.sheet([[f((x, y, crown(x, y) + 0.007)) for y in (0, RY(x) * 0.5, RY(x) + 0.002)] for x in np.linspace(16.68, END + 0.01, 8)], 'blue')
        # side decks: blue, with a groove, from her edge in to the red coaming
        xd = np.r_[np.linspace(1.5, 13, 60), np.linspace(13.1, 14.4, 16)]; m.sheet([[f((x, RY(x) + (CY(x) - RY(x)) * k, RZ(x) + 0.004 + (CZ(x) - RZ(x)) * k - (0.006 if 0.24 < k < 0.3 else 0))) for k in (0, 0.22, 0.26, 0.28, 0.32, 0.7, 1.05)] for x in xd], 'blue')
        # the coaming, a red board standing round the well, its after end cut down in two steps
        xc = np.r_[1.0, 1.04, 1.1, 1.2, np.linspace(1.4, 13, 56), np.linspace(13.1, 14.34, 16)]; top = lambda x: TZ(x) if x > 1.15 else float(np.interp(x, (1.0, 1.04, 1.1, 1.15), (0.955, 0.99, 1.0, 1.06)))
        m.sheet([[f((x, CY(x) + d, z)) for d, z in ((0.0, CZ(x) - 0.03), (-0.004, top(x) - 0.01), (-0.012, top(x)), (-0.034, top(x)), (-0.042, top(x) - 0.01), (-0.045, top(x) - 0.34), (-0.02, top(x) - 0.345))] for x in xc], 'red'); m.sheet([[f((1.0, CY(1.0) + d, z)) for d in (0, -0.045)] for z in (0.9, 0.955)], 'red', smooth=False)
        # inside her: cream boards between frames under the red, and a bench all along
        xi = np.linspace(1.72, 14.15, 60); m.sheet([[f((x, inside(x, z) - 0.002, z)) for z in np.linspace(FL, TZ(x) - 0.33, 9)] for x in xi], 'cream'); n = 3
        for i in range(1, n + 1): m.sheet([[f((x, inside(x, z + d) - o, z + d)) for d, o in ((-0.006, 0.0035), (0.006, 0.0035))] for x in xi for z in (BE + (TZ(x) - 0.33 - BE) * i / (n + 1),)], 'seam', smooth=False)
        for x in np.arange(2.2, 13.9, 0.93): m.sheet([[f((x + dx, inside(x, z) - o, z)) for dx, o in ((-0.03, 0.0), (-0.028, 0.028), (0.028, 0.028), (0.03, 0.0))] for z in np.linspace(BE, TZ(x) - 0.34, 5)], 'cream', smooth=False)
        w = 0.4; xb = np.linspace(1.72, 13.7, 44); m.sheet([[f((x, inside(x, BE) - d, z)) for d, z in ((0, BE), (w, BE), (w + 0.01, BE - 0.01), (w + 0.01, BE - 0.045), (w - 0.02, BE - 0.045), (w - 0.02, FL))] for x in xb], 'red', smooth=False, face=lambda i, j: 'cream' if j == 4 else 'red')
        m.sheet([[f((13.7, inside(13.7, z) - d, z)) for d in (0, w)] for z in (FL, BE)], 'cream', smooth=False)
        # the bitts amidships, a tall red pole with a cross head beside each, and rope hung on them
        bx, px, by, top_, ph = (8.82, 8.67, 1.68, 1.42, 2.04) if q < 0 else (8.58, 8.42, 1.625, 1.4, 1.995); m.box((bx - 0.065, bx + 0.065), sorted((q * (by - 0.055), q * (by + 0.055))), (BE, top_), 'red', 0.012); m.tube([f((px, by + 0.045, BE)), f((px, by + 0.045, ph - 0.02))], 0.023, 'red', 14); m.turned([(0, 0.02), (0.006, 0.05), (0.03, 0.05), (0.036, 0.0)], f((px, by + 0.045, ph - 0.03)), (0, 0, 1), 'red', 18)
        for i in range(5): m.tube([f(V((bx, by - 0.07 - 0.01 * i, 1.25)) + V((0.13 * math.sin(t) * (1 + 0.09 * i), 0.012 * math.cos(3 * t + i), -0.19 * (1 + 0.1 * i) * (1 - math.cos(t))))) for t in np.linspace(0, 2 * math.pi, 26)], 0.009, 'teal' if i % 2 else 'line', 6)
        # the boarding step each side: a red board down to the blue, a tan top edged in white, a second tread inside
        for z in (1.3,): m.box((8.76, 9.23), sorted((q * 1.695, q * 1.965)), (z - 0.035, z - 0.004), 'pale2', 0.006); m.box((8.79, 9.2), sorted((q * 1.72, q * 1.94)), (z - 0.01, z), 'tan', 0.003)
        m.slab([f(p) for p in ((8.79, 1.95, 1.27), (9.19, 1.95, 1.27), (9.17, 2.0, 0.955), (8.81, 2.0, 0.955))], f((0, -0.028, 0)), 'red', 0.004); [m.beam(f((x, 1.955, 1.28)), f((x + s * 0.0, 2.0, 0.94)), 0.02, 0.03, 'pale2') for x, s in ((8.775, 1), (9.205, -1))]; [m.box((x - 0.035, x + 0.035), sorted((q * 1.775, q * 1.835)), (1.16, 1.27), 'red', 0.005) for x in (8.88, 9.11)]
        # small blue cleats on the coaming, and one on the foredeck
        for x in (3.2, 5.6, 7.6, 10.6, 12.9): p = V((x, CY(x) - 0.047, TZ(x) - 0.17)); m.tube([f(p), f(p + V((0, -0.03, 0)))], 0.012, 'pale3', 8); m.tube([f(p + V((-0.045, -0.032, -0.006))), f(p + V((0.045, -0.032, 0.006)))], 0.009, 'pale3', 8)
        p = V((14.5, 1.16, crown(14.5, 1.16))); m.turned([(0, 0.05), (0.006, 0.048), (0.012, 0.018), (0.05, 0.016), (0.055, 0)], f(p), (0, 0, 1), 'pale3', 16); m.tube([f(p + V((-0.03, -0.055, 0.05))), f(p + V((0.03, 0.055, 0.056)))], 0.013, 'pale3', 10)
        p = V((15.05, 0.72, crown(15.05, 0.72))); m.turned([(0, 0.088), (0.008, 0.086), (0.012, 0.055), (0.03, 0.05), (0.045, 0.034), (0.05, 0)], f(p), (0, 0, 1), 'pale3', 26)
        # her quarter posts
        m.slab([f((1.22, 1.0 + a, z)) for a, z in ((-0.05, 0.95), (-0.058, 1.275), (-0.046, 1.292), (0.046, 1.292), (0.058, 1.275), (0.05, 0.95))], (0.11, 0, 0), 'red', 0.008)
    wid = lambda x: inside(x, FL); xf = np.linspace(1.72, 14.1, 30); m.sheet([[(x, wid(x) * j, FL - 0.002) for j in np.linspace(-1, 1, 5)] for x in xf], 'gap')
    for k in range(-13, 14):  # weathered boards, laid fore and aft
        y = k * 0.115; xx = [x for x in np.linspace(1.74, 14.08, 40) if abs(y) + 0.055 < wid(x)]
        if len(xx) > 1: m.sheet([[(x, y + d, FL + h) for d, h in ((-0.054, -0.004), (-0.052, 0.0), (0.052, 0.0), (0.054, -0.004))] for x in xx], 'boards', smooth=False)
    m.sheet([[(14.3, s * (CY(14.3) - 0.03), z) for s in np.linspace(-1, 1, 9)] for z in (1.6, 1.73)], 'red', smooth=False); m.sheet([[(14.352 - 0.004 * k, (RY(DK) - 0.16) * j, crown(DK, (RY(DK) - 0.16) * j) - 0.002 - 0.09 * k) for j in J] for k in (0, 1)], 'red', smooth=False)
    # the bulkhead under it, cream, with a panel each side
    m.sheet([[(14.12, inside(14.12, z) * j, z) for j in np.linspace(-1, 1, 7)] for z in np.linspace(FL, 1.66, 9)], 'cream'); m.sheet([[(14.12 + d, (RY(DK) - 0.18) * j, z) for j in J] for d, z in ((0.0, 1.66), (0.2, 1.72))], 'red', smooth=False)
    for y0, y1 in ((-0.98, -0.12), (0.12, 0.98)):
        for a, b, c, d in ((y0, y1, 0.62, 0.68), (y0, y1, 1.44, 1.5), (y0, y0 + 0.06, 0.62, 1.5), (y1 - 0.06, y1, 0.62, 1.5)): m.box((14.1, 14.121), (a, b), (c, d), 'cream', 0.004)
    m.box((13.72, 14.12), (-0.98, 0.98), (1.62, 1.65), 'red', 0.006)  # the shelf at the wheel; what stands on it is judged
    m.box((13.86, 14.06), (0.3, 0.72), (1.65, 1.76), 'cream', 0.01); m.box((13.88, 14.05), (-0.06, 0.14), (1.65, 1.8), 'dark', 0.012); m.turned([(0, 0.075), (0.05, 0.075), (0.085, 0.045), (0.095, 0)], (13.95, 0.88, 1.65), (0, 0, 1), 'dark', 20)
    c = V((13.62, 0.52, 1.38)); w_ = lambda a: V((0.03 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a))); m.tube([c + w_(a) for a in np.linspace(0, 2 * math.pi, 33)], 0.014, 'varnish', 8); [m.tube([c, c + w_(a) * 1.3], 0.011, 'varnish', 6) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; m.turned([(-0.02, 0.04), (0.02, 0.04), (0.03, 0)], c, (-1, 0, 0), 'bronze', 14); m.tube([c, c + V((0.5, 0, -0.03))], 0.02, 'steel', 8)
    # the engine boxes amidships, cream with red lids, a thwart across before them, a third box forward of it
    def chest(x, y, z, lid=0.045, o=0.03): m.box(x, y, (FL, z - lid), 'cream', 0.01); m.box((x[0] - o, x[1] + o), (y[0] - o, y[1] + o), (z - lid, z), 'red', 0.012)
    chest((6.06, 8.03), (-1.07, -0.25), 0.875); chest((6.06, 8.03), (0.08, 1.0), 0.875); chest((8.76, 10.8), (-0.54, 0.46), 0.72)
    for y0, y1 in ((-1.095, -0.225),): x = 7.0; m.box((x - 0.004, x + 0.004), (y0, y1), (0.87, 0.877), 'seam', 0.001); [m.box((x - 0.05, x + 0.05), (y - 0.022, y + 0.022), (0.873, 0.881), 'steel', 0.002) for y in (-0.9, -0.42)]
    y = inside(8.35, 0.58) - 0.02; m.box((8.1, 8.68), (-y, y), (0.535, 0.58), 'red', 0.01); [m.box((8.32, 8.41), (s * 1.17 - 0.045, s * 1.17 + 0.045), (FL, 0.54), 'cream', 0.006) for s in (1, -1)]
    # the wide seat down the middle aft, its white canvas-covered box, and the seat across the stern
    m.box((2.2, 5.6), (-0.4, 0.3), (0.535, 0.58), 'red', 0.01); m.box((2.25, 5.55), (-0.36, 0.26), (FL, 0.54), 'cream', 0.006); y = inside(2.0, 0.58) - 0.01; m.slab([(1.72, -inside(1.72, 0.58) + 0.01, 0.535), (2.28, -y - 0.06, 0.535), (2.28, y + 0.06, 0.535), (1.72, inside(1.72, 0.58) - 0.01, 0.535)], (0, 0, 0.044), 'red', 0.008)
    m.box((5.15, 5.56), (-0.34, 0.25), (0.58, 0.84), 'canvas', 0.05, steps=4)
    for (x0, x1, y0, y1, z0, z1) in ((8.78, 9.2, -1.79, -1.5, BE, 0.98), (9.08, 9.5, -1.33, -1.03, FL, 0.7)): m.box((x0, x1), (y0, y1), (z0, z1 - 0.03), 'red', 0.01); m.box((x0 - 0.02, x1 + 0.02), (y0 - 0.02, y1 + 0.02), (z1 - 0.035, z1 - 0.004), 'pale2', 0.006); m.box((x0 + 0.015, x1 - 0.015), (y0 + 0.015, y1 - 0.015), (z1 - 0.01, z1), 'tan', 0.003)
    # the after deck, its red crowned beam and the cream lockers under it
    Y = lambda x: RY(x) - 0.002; rise = lambda x, y: RZ(x) + 0.004 + (0.13 + 0.17 * min(1, max(0, x) / 1.5)) * (1 - min(1, abs(y) / Y(x)) ** 4); K = np.linspace(-1, 1, 25); xs = np.linspace(-0.055, 1.52, 12); X = lambda x, j: x + (0.05 * j * j if x < 0.1 else 0) * (1 - max(0, x) / 0.1)
    m.sheet([[(X(x, j), (Y(max(0, x)) - 0.1) * j, rise(max(0, x), (Y(max(0, x)) - 0.1) * j)) for j in K] for x in xs], 'pale'); [m.sheet([[flip((X(x, 1), Y(max(0, x)) - 0.1 * k, rise(max(0, x), Y(max(0, x)) - 0.1 * k) + 0.002), q) for k in (0, 0.5, 1)] for x in xs], 'blue') for q in (1, -1)]
    m.sheet([[(X(-0.055, j) + d, Y(0) * j, rise(0, Y(0) * j) + h) for j in K] for d, h in ((0.09, 0.004), (0.0, 0.006), (-0.014, 0.0), (-0.016, -0.03 - 0.0), (0.0, -0.05))], 'blue')
    m.sheet([[(X(-0.055, j) + 0.002, Y(0) * j, 0.86 + (rise(0, Y(0) * j) - 0.86) * k) for j in K] for k in (0, 1)], 'white', smooth=False)
    bw = lambda z: inside(1.6, z) + 0.05; e = lambda j: rise(1.5, bw(1.0) * j); m.sheet([[(x, bw(1.0) * j, e(j) + h) for j in K] for x, h in ((1.5, 0.0), (1.5, 0.022), (1.53, 0.03), (1.6, 0.03), (1.612, 0.018), (1.612, -0.2), (1.59, -0.205), (1.575, -0.205))], 'red', smooth=False)
    nb = 15
    for i in range(nb): a, b = -1 + 2 * i / nb, -1 + 2 * (i + 1) / nb; m.sheet([[(1.585 - d, min(bw(z), abs(bw(z) * j)) * (1 if j > 0 else -1), z) for j, d in ((a, 0.008), (a + 0.008, 0), (b - 0.008, 0), (b, 0.008))] for z in np.linspace(BE - 0.05, 1.03, 3)], 'cream', smooth=False)
    for y in (0.17, -0.02): m.turned([(0, 0.012), (0.018, 0.01), (0.022, 0.017), (0.034, 0.012), (0.036, 0)], (1.585, y + 0.15, 0.84), (1, 0, 0), 'dark', 12)
    m.box((1.584, 1.588), (0.219, 0.223), (0.6, 0.95), 'dark', 0.001)
    # rope on the starboard quarter post
    for i in range(3): m.tube([V((1.275, -1.0, 1.16 - 0.018 * i)) + V((0.085 * math.cos(a), 0.09 * math.sin(a), -0.05 * max(0, math.cos(a)))) for a in np.linspace(0, 2 * math.pi, 18)], 0.012, 'fend', 7)

def screen(m):  # her windscreen, two red frames that meet in a point, with the mast before it
    for q in (1, -1):
        f = lambda p: V(flip(p, q)); A, B, C, D = V((14.4, 1.025, 1.735)), V((14.79, 0.03, 1.87)), V((14.69, 0.03, 2.465)), V((14.37, 0.87, 2.345)); o = [f(p) for p in (B, A, D, C)]; P = lambda s, t: f((B.lerp(A, s)).lerp(C.lerp(D, s), t))
        w = [P(0.105, 0.17), P(0.915, 0.165), P(0.93, 0.915), P(0.105, 0.925)]; n = (o[1] - o[0]).cross(o[3] - o[0]).normalized(); n = n if n.x > 0 else -n; k = 0.045; loop = lambda c, d: [p + n * d for p in c] + [c[0] + n * d]
        m.sheet([loop(w, 0), loop(o, 0)], 'red', smooth=False); m.sheet([loop(w, -k), loop(o, -k)], 'red', smooth=False); m.sheet([loop(w, 0), loop(w, -k)], 'red', smooth=False); m.sheet([loop(o, 0), loop(o, -k)], 'red', smooth=False)
        m.beam(P(0.0, 0.02) + n * 0.012, P(1.0, 0.02) + n * 0.012, 0.07, 0.03, 'red', n)  # the sill
    m.beam((14.75, 0, 1.88), (14.665, 0, 2.485), 0.075, 0.05, 'red')
    lo, hi = V((14.85, 0, 1.885)), V((14.44, 0, 3.6)); k = lambda t: lo.lerp(hi, t); d = (hi - lo).normalized(); m.tube([k(0), k(0.52), k(0.525), k(0.93)], [0.036, 0.036, 0.028, 0.026], 'mast', 14); m.turned([(-0.005, 0.07), (0.006, 0.07), (0.01, 0.045), (0.03, 0.04)], k(0), d, 'mast', 18)
    c = k(0.87); m.turned([(-0.075, 0.03), (-0.07, 0.062), (-0.045, 0.066), (-0.04, 0.052), (0.05, 0.052), (0.055, 0.066), (0.07, 0.064), (0.09, 0.035), (0.095, 0.02)], c, d, 'dark', 22); m.turned([(-0.04, 0.056), (0.05, 0.056)], c, d, 'lens', 20)
    m.turned([(0, 0.03), (0.05, 0.03), (0.055, 0.022), (0.1, 0.02), (0.11, 0.008)], k(0.93), d, 'dark', 14); m.tube([k(0.98), k(1.1), k(1.24)], [0.007, 0.005, 0.0025], 'dark', 7)
    c = k(0.57); m.tube([c + V((0.02, -0.46, 0.0)), c + V((0.02, 0.46, 0.0))], 0.014, 'steel', 10); m.slab([c + V((0.09, 0.0, 0.0)), c + V((0.03, 0.15, 0.0)), c + V((-0.07, 0.1, 0)), c + V((-0.07, -0.1, 0)), c + V((0.03, -0.15, 0.0))], (0, 0, 0.012), 'tub', 0.003)
    for s in (1, -1): m.box((c.x - 0.03, c.x + 0.055), sorted((s * 0.41, s * 0.505)), (c.z - 0.055, c.z + 0.065), 'dark', 0.012); m.box((c.x + 0.05, c.x + 0.06), sorted((s * 0.42, s * 0.495)), (c.z - 0.04, c.z + 0.05), 'lens', 0.003)
    c = k(0.43) + V((-0.06, 0.03, 0)); m.box((c.x - 0.04, c.x + 0.03), (c.y - 0.035, c.y + 0.035), (c.z - 0.06, c.z + 0.05), 'dark', 0.01); c = k(0.36); m.tube([c, c + V((0.2, 0.0, 0.23)), V((14.94, 0.0, 2.9))], [0.006, 0.005, 0.003], 'dark', 6)
    m.tube([(14.56, -0.82, 1.79), (14.41, -0.8, 2.84)], 0.019, 'steel', 12); m.turned([(-0.04 * math.cos(t), max(0.001, 0.04 * math.sin(t))) for t in np.linspace(0, math.pi, 12)], (14.41, -0.8, 2.865), (0, 0, 1), 'red', 18)

def gear(m):
    # the blue post on her foredeck with two turns of rope, and the rope lying aft of it
    zc = crown(15.785, 0); m.slab([(15.785 + a * 0.066, b * 0.066, zc - 0.01) for a, b in ((1, 0.45), (0.45, 1), (-0.45, 1), (-1, 0.45), (-1, -0.45), (-0.45, -1), (0.45, -1), (1, -0.45))], (0, 0, 0.27), 'blue', 0.008); c = V((15.785, 0, zc))
    for i, z in enumerate((0.022, 0.1, 0.125)): m.tube([c + V((math.cos(a) * (0.1 if i == 0 else 0.083), math.sin(a) * (0.1 if i == 0 else 0.083), z + 0.012 * math.sin(a + i))) for a in np.linspace(0, 2 * math.pi, 22)], 0.014, 'rope3', 8)
    lie = lambda pts, h=0.014: [V((x, y, crown(x, y) + h + k)) for x, y, k in pts]
    def bent(pts, n=9): P = [V((*p, 0)) if len(p) == 2 else V(p) for p in pts]; s = Curve(range(len(P)), [p.x for p in P]), Curve(range(len(P)), [p.y for p in P]), Curve(range(len(P)), [p.z for p in P]); return [(float(s[0](t)), float(s[1](t)), float(s[2](t))) for t in np.linspace(0, len(P) - 1, (len(P) - 1) * n)]
    for i in range(6): m.tube(lie([(15.03 + (0.15 + 0.012 * i) * math.sin(a) + 0.02 * math.sin(2 * a + i), 0.4 + (0.42 - 0.03 * i) * math.cos(a), 0.011 * i + 0.012 * math.sin(3 * a + 2 * i)) for a in np.linspace(0, 2 * math.pi, 40)]), 0.015, 'rope3', 8)
    m.tube(lie(bent([(15.69, 0.06, 0.09), (15.66, 0.22, 0.01), (15.74, 0.42, 0), (15.76, 0.55, 0), (15.6, 0.66, 0), (15.32, 0.68, 0.0), (15.2, 0.62, 0.02), (15.25, 0.52, 0.02), (15.5, 0.62, 0.02), (15.66, 0.78, 0), (15.62, 0.9, 0), (15.48, 0.82, 0), (15.3, 0.6, 0.03), (15.15, 0.45, 0.1)])), 0.015, 'rope3', 8)
    m.tube(lie(bent([(15.7, -0.06, 0.02), (15.55, -0.25, 0), (15.35, -0.42, 0), (15.05, -0.62, 0), (14.9, -0.55, 0), (14.86, -0.3, 0), (14.95, -0.05, 0.0), (15.1, 0.1, 0.02), (15.28, 0.14, 0.02), (15.2, 0.22, 0.05), (14.98, 0.2, 0.1)])), 0.015, 'rope3', 8)
    # the raft in its white case across the after deck
    c = V((0.6, 0.03, 1.4)); r = 0.345; h = 0.62; ax = V((0.02, 1, 0)).normalized(); e1, e2 = V((1, -0.02, 0)).normalized(), V((0, 0, 1)); rib = lambda s: [(s - 0.02, r), (s - 0.012, r + 0.012), (s + 0.012, r + 0.012), (s + 0.02, r)]
    m.turned([(-h, 0), (-h + 0.004, 0.2), (-h + 0.02, 0.28), (-h + 0.05, 0.32), (-h + 0.1, r - 0.004), (-h + 0.13, r), *rib(-0.3), *rib(-0.02), *rib(0.27), (h - 0.13, r), (h - 0.1, r - 0.004), (h - 0.05, 0.32), (h - 0.02, 0.28), (h - 0.004, 0.2), (h, 0)], c, ax, 'tub', 48)
    m.slab([c + ax * a + e1 * b - e2 * 0.018 for a, b in ((h + 0.03, 0.18), (h - 0.02, 0.33), (h - 0.12, r + 0.055), (-h + 0.12, r + 0.055), (-h + 0.02, 0.33), (-h - 0.03, 0.18), (-h - 0.03, -0.18), (-h + 0.02, -0.33), (-h + 0.12, -r - 0.055), (h - 0.12, -r - 0.055), (h - 0.02, -0.33), (h + 0.03, -0.18))], e2 * 0.036, 'tub', 0.008)
    for s in (0.41, -0.4): m.sheet([[c + ax * (s + d) + (e1 * math.cos(t) + e2 * math.sin(t)) * (r + 0.006 + 0.052 * math.exp(-(math.sin(t) / 0.1) ** 2)) for d in (-0.016, 0.016)] for t in np.linspace(0, 2 * math.pi, 73)], 'strap')
    for a, b in ((0.16, 0.02), (-0.16, -0.02)): m.sheet([[c + ax * (a + (b - a) * k + d) + (e1 * math.cos(t) + e2 * math.sin(t)) * (r + 0.014) for d in (-0.014, 0.014)] for k, t in zip(np.linspace(0, 1, 12), np.linspace(1.35, 0.25, 12))], 'pinkish')
    m.box((c.x + r + 0.015, c.x + r + 0.06), (-0.08, 0.02), (1.24, 1.33), 'dark', 0.01); m.slab([c + ax * (h + 0.006) + e2 * z + e1 * x for x, z in ((-0.07, 0.17), (0, 0.13), (0.07, 0.17), (0.05, 0.11), (0, 0.08), (-0.05, 0.11))], ax * 0.004, 'navy2', 0.0)
    z0 = lambda x, y: RZ(x) + 0.13
    for y in (-0.38, 0.44):
        for s in (1, -1): m.slab([(c.x + s * a, y - 0.02, z) for a, z in ((0.0, 0.98), (0.44, 0.98), (0.43, 1.06), (0.3, 1.2), (0.26, 1.21), (0.2, 1.13), (0.1, 1.08), (0.0, 1.065))], (0, 0.04, 0), 'pale3', 0.005)
    m.turned([(0, 0.038), (0.01, 0.042), (0.11, 0.042), (0.14, 0.024), (0.155, 0.014), (0.18, 0.014), (0.182, 0)], (0.2, -0.5, 1.03), (-0.15, -0.35, 1), 'red', 18)  # a red bottle by the raft's end; what it is can't be made out
    for x in (0.27, 0.97): m.box((x - 0.025, x + 0.025), (-0.6, 0.66), (1.0, 1.05), 'pale3', 0.006)
    for y in (0.75, -0.75):  # the cleats on the after deck
        p = V((0.35, y, 1.0)); m.box((0.29, 0.41), (y - 0.03, y + 0.03), (0.92, 1.0), 'pale3', 0.008); m.tube([(0.22, y, 1.015), (0.48, y, 1.015)], 0.018, 'pale3', 10)
    # her fenders, white and orange with navy collars, on lines from the coaming
    def ball(x, z, q, mat, r=0.155):
        s = at(x, z); y = max(s.y, SY(x) + 0.05 if z + r > SZ(x) else 0, at(x, z + r * 0.7).y) + r * 0.97; c = V((x, q * y, z)); up = V((0, -q * 0.1, 1)).normalized()
        m.turned([(-r * math.cos(t), max(0.001, r * math.sin(t))) for t in np.linspace(0, 2.55, 20)], c, up, mat, 30); m.turned([(r * 1.006 * math.cos(t), r * 1.006 * math.sin(t)) for t in (0.86, 0.7, 0.5)] + [(r * 1.08, r * 0.32), (r * 1.28, r * 0.17), (r * 1.33, r * 0.12), (r * 1.34, 0)], c, up, 'navy2', 28)
        e = c + up * r * 1.3; g = V((x, RY(x) + 0.012, RZ(x) + 0.012)); t = V((x + 0.05, CY(x) - 0.02, TZ(x) + 0.012)) if 1.2 < x < 14.1 else (V((14.5, 1.16, crown(14.5, 1.16) + 0.04)) if x > 14 else V((1.2, 0.99, 1.12))); i = t + V((0, -0.05, -0.12)); path = [e, V((x, max(abs(e.y) - 0.01, g.y), (e.z + g.z) / 2)), g, g.lerp(t, 0.6) + V((0.01, 0, 0.015)), t] + ([i] if 1.2 < x < 14.1 else [])
        m.tube([e] + [flip(p, q) for p in path[1:]], 0.0085, 'line', 6)
    for x, z, a, b in ((14.49, 1.22, 'fend', 'amber'), (12.86, 0.96, 'fend', 'fend'), (11.08, 0.78, 'amber', 'amber'), (9.73, 0.71, 'amber', 'fend'), (4.7, 0.75, 'fend', 'amber'), (0.46, 0.71, 'amber', 'fend')): ball(x, z, 1, a); ball(x, z, -1, b)

def boat():
    m = Vessel('seaking'); hull(m); names(m); decks(m); screen(m); gear(m); return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; under = (0.35, 0.3, 0.26); wood = lambda a, b, r=0.35: (lambda p: p.worn(p.mix(p.noise(7, 6, 0.65, (0.12, 1, 1)), a, b), r, p.m('MULTIPLY', p.noise(45, 4, 0.6, (0.1, 1, 1)), 0.0006), tuple(v * 0.35 for v in a), much=0.12))
    return {**GS.looks(), 'hull': g((0.4, 0.012, 0.02), 0.22, 0.14, 0.04, (0.3, 0.12, 0.1), 0.3), 'red': g((0.56, 0.018, 0.018), 0.2, 0.14, 0.05, (0.4, 0.16, 0.12), 0.3), 'red2': flat((0.5, 0.02, 0.025), 0.4), 'white': g((0.78, 0.8, 0.79), 0.25, 0.14, 0.05, (0.45, 0.4, 0.34), 0.3), 'plate': g((0.7, 0.7, 0.68), 0.35, 0.3, 0.2, (0.3, 0.26, 0.22), 0.45), 'boot': g((0.012, 0.018, 0.085), 0.3, 0.25, 0.06, (0.05, 0.05, 0.06), 0.5),
        'blue': g((0.05, 0.24, 0.72), 0.25, 0.14, 0.06, under, 0.34), 'pale': g((0.27, 0.62, 0.84), 0.25, 0.18, 0.05, under, 0.42), 'pale3': g((0.2, 0.56, 0.82), 0.2, 0.12, 0.05, under, 0.38), 'pale2': flat((0.66, 0.62, 0.56), 0.5), 'cream': g((0.78, 0.6, 0.3), 0.25, 0.16, 0.05, (0.4, 0.3, 0.18), 0.42), 'rubber': g((0.022, 0.022, 0.025), 0.4, 0.3, 0.05, (0.08, 0.08, 0.08), 0.6), 'tan': g((0.3, 0.1, 0.075), 0.5, 0.35, 0.1, (0.3, 0.2, 0.15), 0.8), 'grey': g((0.42, 0.44, 0.43), 0.4, 0.3, 0.1, under, 0.5),
        'boards': wood((0.2, 0.16, 0.12), (0.33, 0.28, 0.22), 0.8), 'mast': g((0.2, 0.14, 0.085), 0.4, 0.3, 0.1, (0.1, 0.08, 0.06), 0.45), 'canvas': g((0.78, 0.77, 0.74), 0.4, 0.2, 0.02, under, 0.8), 'amber': g((0.8, 0.29, 0.012), 0.3, 0.15, 0.05, (0.4, 0.2, 0.08), 0.42), 'fend': g((0.66, 0.68, 0.54), 0.4, 0.25, 0.05, (0.4, 0.36, 0.26), 0.45), 'rope3': (lambda p: (p.mix(p.noise(30, 3), (0.5, 0.42, 0.29), (0.34, 0.27, 0.17)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))), 'strap': flat((0.12, 0.11, 0.11), 0.8), 'pinkish': flat((0.55, 0.36, 0.33), 0.8), 'teal': flat((0.03, 0.2, 0.14), 0.8), 'tub': g((0.78, 0.78, 0.74), 0.3, 0.16, 0.03, under, 0.35)}

# where each photograph was taken from (Simplon's 2578, 2580, 2575, 0311 and 2753, July 2008): eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (36.6536, 3.765, 7.3935, 8.7624, -0.1233, 0.3462, 8.4541, 770.0, 512.0, -0.0259), (320, 20, 1180, 970)),
    ('B', (43.4016, 3.9899, 7.49, 8.6748, -0.243, 0.6774, 8.65, 770.0, 512.0, -0.0119), (380, 90, 1200, 940)),
    ('C', (28.3715, 2.4361, 7.2508, 9.018, -0.2898, -0.1424, 8.0515, 512.0, 770.0, -0.0332), (90, 230, 900, 1310)),
    ('D', (17.4775, 51.0459, 7.1128, 9.2447, -0.1079, 3.9659, 8.3076, 770.0, 512.0, 0.0014), (120, 510, 1520, 860)),
    ('E', (-152.4071, 113.8085, 3.1891, 8.047, 0.0614, 3.6944, 9.5125, 770.0, 512.0, -0.0215), (400, 500, 1190, 780)))
LOOKS = (('nose', (28, -10, 5), (11, 0, 1), 45), ('aft', (-9, 9, 5.5), (5, 0, 0.7), 40), ('well', (1.0, -0.6, 4.6), (8, 0, 0.3), 26), ('fore', (20, 5, 4.6), (14.3, 0, 1.7), 48), ('stern', (-6, -4.5, 2.6), (1.5, 0, 0.8), 45))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-8.685, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
