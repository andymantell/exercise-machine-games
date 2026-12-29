# Guiding Star (1933, built by Percy Mitchell at Portmellon, 50 ft), the oldest of the St Mary's boatmen's launches, as in July 2008. From six of Ian Boyle's photographs of 22 July 2008 at simplonpc.co.uk/Scilly2008.html: three of her starboard side and bow, one from above, and three of her
# port side, two of them looking down into her empty well. They were solved together, with her two sides alike: some 45 points on her and the lines of her rail, stripe and boot agree to a pixel or two in the middle, 1 to 2 cm. The scale is set by her length, 15.24 m.
# Judged: the outside of her stern, the forward end of the well and the inside of the cabin, how deep the benches and floor are, and what is under water. x runs from the stern to the bow, y to port; 0 is the water she lay in.
from scipy.interpolate import PchipInterpolator as Curve, UnivariateSpline
from vessel import *
import k50 as K, looks as L, goldenspray as G
flip = lambda p, q: V((p[0], p[1] * q, p[2])); SANS = FONT
fair = lambda x, y, e=0.006: UnivariateSpline(x, y, k=3, s=len(x) * e * e, ext=3)
X_ = (0.05, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 13.6, 14.2, 14.6, 14.9, 15.18); A_, END = 0.05, 15.18
RY = fair(X_, (1.005, 1.2, 1.32, 1.4, 1.48, 1.575, 1.67, 1.73, 1.735, 1.69, 1.63, 1.555, 1.425, 1.16, 0.89, 0.545, 0.3, 0.125, 0.06)); RZ = fair(X_, (0.765, 0.755, 0.745, 0.745, 0.755, 0.785, 0.83, 0.88, 0.925, 0.97, 1.04, 1.155, 1.34, 1.54, 1.64, 1.725, 1.785, 1.835, 1.875))
PY = fair(X_, (1.0, 1.24, 1.375, 1.46, 1.565, 1.68, 1.755, 1.786, 1.771, 1.713, 1.61, 1.48, 1.325, 1.085, 0.875, 0.59, 0.35, 0.155, 0.05)); PZ = fair(X_, (0.665, 0.655, 0.645, 0.64, 0.655, 0.685, 0.72, 0.75, 0.772, 0.803, 0.846, 0.908, 0.995, 1.1, 1.177, 1.255, 1.309, 1.347, 1.375))
BY = fair(X_, (0.88, 1.12, 1.3, 1.44, 1.555, 1.64, 1.69, 1.695, 1.655, 1.585, 1.48, 1.305, 1.02, 0.685, 0.49, 0.305, 0.19, 0.11, 0.05)); BZ = fair(X_, (0.13, 0.1, 0.085, 0.085, 0.09, 0.095, 0.1, 0.097, 0.088, 0.08, 0.08, 0.084, 0.088, 0.103, 0.129, 0.165, 0.19, 0.208, 0.22))
BELLY = Curve((0, 1.5, 4, 7, 10, 12, 13.3, 14.2, 14.8, 15.0), (-0.3, -0.42, -0.6, -0.68, -0.64, -0.56, -0.46, -0.3, -0.05, 0.1))
SZS, SXS = (-0.56, -0.46, -0.3, -0.05, 0.1, 0.22, 0.6, 0.96, 1.36, 1.9), (12.0, 13.3, 14.2, 14.8, 14.95, 15.02, 15.05, 15.08, 15.13, 15.18); STEM = Curve(SZS, SXS); FOOT = lambda x: float(BELLY(x)) if x < 12 else float(Curve(SXS, SZS)(min(x, END)))
WEDGE = lambda x: 0.13 * max(0.0, (x - 13.0) / 2.05)  # the white that shows between her blue and her boot at the bow
def at(x, z):  # her side at a height. Forward of 11 her lines are read by how far along they are towards the stem, so that all of them close on it together
    x = min(max(x, A_), END); F = 11.0; s = min(1.0, max(0.0, (x - F) / (float(STEM(min(max(z, -0.56), 1.9))) - F))); go = lambda e: F + s * (e - F) if x > F else x
    b, p, r = go(15.02), go(15.13), go(15.18); y, lo = max(0.045, float(BY(b))), float(BZ(b)); k = float(BELLY(min(x, go(14.8)))); u = np.interp(x, (0, 3, 8, 12, 15), (0.72, 0.84, 0.9, 0.78, 0.7))
    pts = [(min(k, lo - 0.45), 0.045), ((k + lo) / 2 - 0.1, y * u * 0.72), (lo - 0.16, y * (0.6 + 0.4 * u)), (lo, y), (float(PZ(p)), max(0.045, float(PY(p)))), (float(RZ(r)), max(0.045, float(RY(r)) - 0.012))]
    pts = [q for i, q in enumerate(pts) if not i or q[0] > pts[i - 1][0] + 0.02]; zs, ys = zip(*pts); return V((x, max(0.045, float(Curve(zs, ys)(min(max(z, k), zs[-1])))), z))
XS = np.r_[np.linspace(A_, 11, 48), 11 + (END - 11) * (1 - (1 - np.linspace(0, 1, 36)[1:]) ** 1.5)]
LEAN = Curve((-0.35, -0.1, 0.04, 0.25, 0.39, 0.57, 0.78), (0.42, 0.25, 0.18, 0.07, 0.045, 0.015, -0.01)); lean = lambda z: float(LEAN(min(0.78, max(-0.35, z))))
def stern(z, n=7):  # round the corner and along the stern to the middle
    y0 = at(A_, z).y; r = min(0.09, y0 * 0.5); c = [V((A_ - r * math.sin(t), y0 - r * (1 - math.cos(t)), z)) for t in np.linspace(0, math.pi / 2, n)]; w = c[-1].y
    return [p + V((lean(z), 0, 0)) for p in c + [V((A_ - r - 0.05 * (1 - k * k), w * k, z)) for k in np.linspace(1, 0, 8)[1:]]]
def rim():  # the lower outer edge of her blue cap, from the middle of the stern round to the stem: places, and the way out
    y0, r, z = float(RY(A_)), 0.09, float(RZ(A_)); a = [V((A_ - r - 0.05 * (1 - k * k), (y0 - r) * k, z)) for k in np.linspace(0, 1, 10)[:-1]] + [V((A_ - r * math.sin(t), y0 - r * (1 - math.cos(t)), z)) for t in np.linspace(math.pi / 2, 0, 8)[:-1]]
    P = a + [V((x, float(RY(x)), float(RZ(x)))) for x in XS if x <= 15.12]; N = []
    for i in range(len(P)): d = P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]; d.z = 0; d.normalize(); N.append(V((-d.y, d.x, 0)) if i else V((-1, 0, 0)))
    return P, N
RIM, NOR = rim(); CAP = 0.062
def strip(m, prof, mat, a=0, b=None, smooth=True, base=None):
    for q in (1, -1): m.sheet([[flip(p + n * max(o, -p.y + 0.015 if o < 0 else o) + V((0, 0, z)), q) for o, z in prof] for p, n in list(zip(base or RIM, NOR))[a:b]], mat, smooth=smooth)
def edge(x, o=0.0, h=0.0): d = V((0.06, float(RY(min(15.18, x + 0.03)) - RY(max(A_, x - 0.03))), 0)).normalized(); return V((x, float(RY(x)), float(RZ(x)))) - V((-d.y, d.x, 0)) * o + V((0, 0, CAP + h))  # on top of the cap, so far in from its edge

def hull(m):
    blue = lambda x: float(BZ(x)) + WEDGE(x)
    for q in (1, -1):
        f = lambda p: flip(p, q)
        for a, b, n, mat in ((FOOT, lambda x: float(BZ(x)), 13, 'boot'), (lambda x: float(BZ(x)), blue, 3, 'white'), (blue, lambda x: float(PZ(x)), 11, 'hull'), (lambda x: float(PZ(x)), lambda x: float(RZ(x)) + 0.01, 5, 'white')):
            m.sheet([[f(at(x, z0 + (z1 - z0) * k) + V((lean(z0 + (z1 - z0) * k) * max(0, 1 - (x - A_) / 0.8), 0, 0))) for k in np.linspace(0, 1, n)] for x in XS if mat != 'white' or b(x) - a(x) > 0.002 for z0, z1 in ((max(FOOT(x), a(x)), max(FOOT(x), b(x))),)], mat, flip=q > 0)
        for z0, z1, n, mat in ((-0.5, 0.219, 10, 'boot'), (0.219, 0.35, 3, 'white'), (0.35, 1.375, 12, 'hull'), (1.375, 1.88, 6, 'white')):  # and closes on to the stem
            m.sheet([[f(at(float(STEM(z)) - 0.012, z)), f(at(float(STEM(z)) - 0.004, z) + V((0.004, 0, 0))), f((float(STEM(z)) + 0.05, 0.036, z - 0.01))] for z in np.linspace(z0, z1, n)], mat)
        zs = np.r_[np.linspace(-0.3, 0.13, 7), np.linspace(0.13, 0.665, 9)[1:], 0.72, 0.77]
        for i0, i1, mat in ((0, 7, 'boot'), (6, 15, 'hull'), (14, 17, 'white')): m.sheet([[f(p) for p in stern(z)] for z in zs[i0:i1]], mat)
        # her red rubbing strake, half round, and the red caps at the corners of her stern
        xs = np.linspace(0.3, 15.12, 110); out = lambda x: (lambda p, d: (p, V((-d.y, d.x, 0)).normalized()))(at(x, float(PZ(x)) - 0.03), at(min(x + 0.06, END), float(PZ(x))) - at(max(x - 0.06, A_), float(PZ(x))))
        m.sheet([[f(p + n * (0.032 * max(0, math.cos(t)) * min(1, (15.15 - x) / 0.05) - (0.01 if abs(t) > 1.5 else 0)) + V((0, 0, 0.034 * math.sin(t)))) for t in np.linspace(-1.7, 1.7, 11)] for x in xs for p, n in (out(x),)], 'stripe')
        side = lambda z, d: [p + n * d for p, n in [(at(0.3, z), V((-0.1, 1, 0)).normalized())] + [(p, V((-math.sin(t), math.cos(t), 0))) for p, t in zip(stern(z)[:7], np.linspace(0, math.pi / 2, 7))]]
        g = [side(0.6, 0.0), side(0.605, 0.03), side(0.63, 0.036), side(0.75, 0.036), side(0.775, 0.028), side(0.78, 0.0)]; m.sheet([[f(p) for p in row] for row in g], 'stripe'); [m.sheet([[f(g[i][e]) for i in (0, 1, 2)], [f(g[i][e]) for i in (5, 4, 3)]], 'stripe', smooth=False) for e in (0, 7)]
        for x in (10.95, 6.55): m.sheet([[f(at(x + d, z) + V((0, 0.0025, 0))) for d in (-0.003, 0.003)] for z in np.linspace(float(PZ(x)) + 0.03, float(RZ(x)), 5)], 'seam')
    # the blue cap of her rail
    strip(m, ((-0.1, -0.05), (-0.105, CAP - 0.012), (-0.095, CAP), (-0.012, CAP), (0.0, CAP - 0.008), (0.004, CAP / 2), (0.0, 0.004), (-0.008, 0.0), (-0.03, 0.0)), 'blue')
    # stem
    face = [(15.24, 1.93), (15.235, 1.375), (15.14, 0.6), (15.11, 0.35), (15.095, 0.22), (15.03, 0.05), (14.88, -0.12), (14.45, -0.36), (13.7, -0.55), (12.4, -0.72), (10, -0.8), (6, -0.86), (1.0, -0.93)]; back = [(x - 0.17, z) for x, z in face[:6]] + [(14.65, -0.05), (14.2, -0.22), (13.5, -0.36), (12.3, -0.46), (10, -0.56), (6, -0.6), (1.3, -0.35)]
    for i0, i1, mat in ((0, 2, 'white'), (1, 4, 'hull'), (3, 5, 'white'), (4, 13, 'boot')): m.sheet([[V((b[0], q * 0.042, b[1])) if e else V((a[0] - d, q * w, a[1])) for e, d, w, q in ((1, 0, 0, 1), (0, 0.08, 0.046, 1), (0, 0.012, 0.032, 1), (0, 0, 0.018, 1), (0, 0, 0.018, -1), (0, 0.012, 0.032, -1), (0, 0.08, 0.046, -1), (1, 0, 0, -1))] for a, b in list(zip(face, back))[i0:i1]], mat, smooth=False)
    m.sheet([[V((x, y, z)) for y in (0.05, -0.05)] for x, z in ((1.3, -0.35), (1.0, -0.93))], 'boot'); m.slab([(0.32, 0.022, 0.0), (0.92, 0.022, -0.3), (0.92, 0.022, -0.93), (0.3, 0.022, -0.93)], (0, -0.044, 0), 'boot', 0.008)  # rudder, judged
    m.tube([(2.2, 0, -0.62), (1.18, 0, -0.62)], 0.05, 'boot', 14); m.turned([(-0.06, 0.04), (0, 0.055), (0.06, 0.05), (0.1, 0)], (1.12, 0, -0.62), (-1, 0, 0), 'bronze', 14)
    for i in range(3): a = i * math.pi * 2 / 3 + 0.4; m.slab([V((1.12 + 0.045 * s, 0, -0.62)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.05, 0.02), (-1, 0.17, 0.1), (0, 0.26, 0.03), (1, 0.17, 0.1), (1, 0.05, 0.02))], (0.01, 0, 0), 'bronze', 0.003)
    # the two weathered plates at her stem head with the roller between them
    for q in (1, -1):
        m.slab([(x, q * 0.055, z) for x, z in ((15.25, 1.67), (15.255, 2.0), (15.235, 2.05), (15.17, 2.075), (15.1, 2.06), (15.03, 2.0), (14.9, 1.9), (14.72, 1.86), (14.72, 1.83), (15.08, 1.83), (15.09, 1.67))], (0, q * 0.035, 0), 'plate', 0.008)
        m.sheet([[(x + 0.004 * (x > 15.2), q * y, z) for y in (0.052, 0.093)] for x, z in ((15.25, 1.67), (15.257, 2.0), (15.236, 2.054), (15.17, 2.08), (15.1, 2.064), (15.03, 2.005))], 'plate', smooth=True)
    m.tube([(15.17, -0.06, 1.99), (15.17, 0.06, 1.99)], 0.035, 'bronze', 14)

def names(m):
    for q in (1, -1):
        for text, x0, x1, z0, z1, h, mat in (('GUIDING STAR', 14.573, 13.785, 1.527, 1.418, 0.118, 'red2'), ('0.7M', 15.06, 14.78, 0.31, 0.315, 0.1, 'black')):
            n = len(m.parts); m.words(text, (0, 0, 0), (1, 0, 0), (0, 0, 1), 1.0, mat, SANS); vs = [v for o in m.parts[n:] for v in o.vertices]; a, b = min(v.co.x for v in vs), max(v.co.x for v in vs); hi = max(v.co.z for v in vs)
            for v in vs: u, k, d = (v.co.x - a) / (b - a), v.co.z / hi, -v.co.y; u = u if q > 0 else 1 - u; x = x0 + (x1 - x0) * u; p = at(x, z0 + (z1 - z0) * u + h * k); v.co = flip(p + V((0.45, 1, -0.05)).normalized() * (0.003 + abs(d) * 0.5), q)
            [o.update() for o in m.parts[n:]]
        # the round window beside it, ringed in red
        x, z = 13.628, 1.42; p = at(x, z); d = (at(x - 0.1, z) - at(x + 0.1, z)).cross(at(x, z + 0.08) - at(x, z - 0.08)).normalized(); d = d if d.y > 0 else -d
        m.turned([(-0.01, 0.12), (0.006, 0.12), (0.01, 0.115), (0.01, 0.088), (0.0, 0.082)], flip(p, q), flip(d, q), 'stripe', 32); m.turned([(0.0035, 0.086), (0.0036, 0)], flip(p, q), flip(d, q), 'glass', 28)

F_ = 0.02; IN = lambda x: float(RY(x)) - 0.1; HX = 10.75  # floor; inside of her planking at the rail; how far aft the foredeck and cabin side come
deck_z = lambda x, y: float(RZ(x)) + CAP - 0.012 + 0.05 * (1 - (y / max(0.1, IN(x))) ** 2) * min(1, IN(x))
def decks(m):
    # foredeck, pale blue, right back to the cabin, and beside it
    J = np.linspace(-1, 1, 21); xs = np.r_[np.linspace(12.72, 14.6, 20), np.linspace(14.7, 15.1, 6)]; m.sheet([[(x, max(0.02, IN(x)) * j, deck_z(x, max(0.02, IN(x)) * j)) for j in J] for x in xs], 'pale')
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f((x, y, float(RZ(x)) + CAP - 0.012)) for y in (IN(x) + 0.01, wall_y(x, float(RZ(x)) + CAP) - 0.02)] for x in np.linspace(11.2, 12.9, 14)], 'pale')
        # the blue board standing round the foredeck, with slots to let the water off
        xs = np.linspace(12.72, 14.92, 45); prof = lambda x: [(0.03, 0.0), (0.045, 0.06 * min(1, (x - 12.7) / 0.12)), (0.05, 0.068 * min(1, (x - 12.7) / 0.12)), (0.07, 0.068 * min(1, (x - 12.7) / 0.12)), (0.078, 0.0)]; m.sheet([[f(edge(x, o, h)) for o, h in prof(x)] for x in xs], 'blue', smooth=False)
        for x in np.linspace(12.95, 14.5, 6): m.sheet([[f(edge(x + d, o, h)) for o, h in ((0.0303, 0.01), (0.0368, 0.036))] for d in np.linspace(-0.1, 0.1, 5)], 'pale2')
        # the well inside: a deep blue board under the rail, then varnished planks
        xs = np.linspace(0.62, 11.35, 50); z = lambda x: float(RZ(x)); m.sheet([[f((x, IN(x) + d, z(x) + h)) for d, h in ((0.0, CAP - 0.01), (-0.004, 0.0), (-0.006, -0.1), (0.02, -0.105))] for x in xs], 'blue', smooth=False)
        lin = lambda x, zz: V((x, min(IN(x), at(x, zz).y - 0.07), zz)); n = 6
        for i in range(n):
            a, b = i / n, (i + 1) / n; lo = lambda x, k: 0.3 + (z(x) - 0.1 - 0.3) * k; m.sheet([[f(lin(x, lo(x, k)) + V((0, d, 0))) for k, d in ((a, 0.014), (a + 0.012, 0.0), (b - 0.012, 0.0), (b, 0.014))] for x in xs], 'varnish', smooth=False)
        xs = np.linspace(11.33, 12.76, 12); m.sheet([[f(lin(x, F_ + (z(x) + CAP - F_ - 0.01) * k) + V((0, 0.003, 0))) for k in np.linspace(0, 1, 9)] for x in xs], 'pale')
        # grey-topped benches down both sides, their depth judged
        xs = np.linspace(1.05, 10.9, 36); t = 0.42; m.sheet([[f((x, lin(x, t).y - d, zz)) for d, zz in ((0.0, t), (0.44, t), (0.45, t - 0.012), (0.45, t - 0.05), (0.42, t - 0.05), (0.42, F_))] for x in xs], 'grey', smooth=False)
        # the blue posts amidships, a grey pole beside each, and a mooring rope wound on
        m.box((6.6, 6.73), sorted((q * 1.5, q * 1.63)), (0.55, 1.13), 'blue', 0.018); m.tube([f((6.72, 1.5, 0.42)), f((6.735, 1.51, 1.67 if q > 0 else 1.75))], 0.019, 'steel', 12)
        for i in range(5): c = V((6.665, 1.565 * q, 0.94 + 0.022 * i)); m.tube([c + V((math.cos(a) * 0.105, math.sin(a) * 0.105, 0.012 * math.sin(a * 2 + i))) for a in np.linspace(0, 2 * math.pi, 17)], 0.011, 'line', 6)
        for i in range(3): m.tube([f(V((6.62 + 0.04 * i, 1.46 - 0.012 * i, 1.0)) + V((0.1 * math.sin(t) * (1 + 0.1 * i), 0, -0.17 * (1 + 0.12 * i) * (1 - math.cos(t))))) for t in np.linspace(0, 2 * math.pi, 22)], 0.011, 'line', 6)
        # the posts at her quarters
        m.slab([f((0.6, 0.92 + a, zz)) for a, zz in ((-0.05, 0.84), (-0.056, 1.03), (-0.045, 1.045), (0.045, 1.045), (0.056, 1.03), (0.05, 0.84))], (0.11, 0, 0), 'blue', 0.01)
    w = lambda x: min(IN(x), at(x, F_).y - 0.068); m.sheet([[(x, w(x) * j, F_) for j in np.linspace(-1, 1, 5)] for x in np.linspace(0.75, 12.76, 30)], 'floor')
    m.sheet([[(x, lin_(x) * j, zz) for j in np.linspace(-1, 1, 7)] for x, zz in ((0.62, 0.43), (1.1, 0.43), (1.48, 0.43), (1.5, 0.415), (1.5, 0.37), (1.46, 0.37), (1.46, 0.2))], 'grey', smooth=False)
    for i in range(9): x = 1.47 + 0.155 * i; m.box((x, x + 0.147), (-lin_(x) + 0.42, lin_(x) - 0.42), (0.2, 0.27), 'varnish', 0.006)
    # the after deck, crowned, blue, and the varnished doors under it
    crown = lambda x, y: float(RZ(x)) + CAP - 0.006 + 0.17 * (1 - min(1, abs(y) / IN(x)) ** 2) * soft(x, -0.1, 0.4); lip = lambda j: 0.66 + 0.17 * (1 - j * j)
    m.sheet([[((-0.08 + (lip(j) + 0.1) * k), min(IN(max(A_, -0.08 + (lip(j) + 0.1) * k)), IN(max(A_, 0.05)) + 1) * j, crown(max(A_, -0.08 + (lip(j) + 0.1) * k), IN(max(A_, -0.08 + (lip(j) + 0.1) * k)) * j)) for j in np.linspace(-1, 1, 25)] for k in np.linspace(0, 1, 12)], 'blue')
    e = lambda j, h, d=0.0: V((lip(j) + 0.02 + d, IN(lip(j) + 0.02) * j, crown(lip(j) + 0.02, IN(lip(j) + 0.02) * j) + h)); J = np.linspace(-1, 1, 25); m.sheet([[e(j, h, d) for j in J] for h, d in ((0.0, -0.01), (0.0, 0.0), (-0.045, 0.0), (-0.05, -0.03))], 'blue', smooth=False); m.sheet([[e(j, h, d) for j in J] for h, d in ((-0.045, -0.004), (-0.105, -0.004), (-0.11, -0.012), (-0.125, -0.02), (-0.128, -0.035))], 'dark2', smooth=False)
    n = 17
    for i in range(n): a, b = -1 + 2 * i / n, -1 + 2 * (i + 1) / n; m.sheet([[V((e(j, 0, -0.035).x - d, e(j, 0).y, z_)) for j, d in ((a, 0.012), (a + 0.01, 0), (b - 0.01, 0), (b, 0.012))] for z_ in (0.43, 0.6, max(0.62, e((a + b) / 2, 0).z - 0.14))], 'dark2', smooth=False)
    p = V((lip(0) - 0.012, 0.02, 0.575)); m.turned([(0, 0.05), (0.012, 0.045), (0.016, 0.03)], p, (1, 0, 0), 'bronze', 18); m.turned([(0.0165, 0.032), (0.017, 0)], p, (1, 0, 0), 'gap', 14)
    # the engine box, with its hinged grey lid
    m.box((5.86, 7.12), (-0.72, 0.72), (F_, 0.72), 'pale', 0.012); m.box((5.82, 7.16), (-0.76, 0.76), (0.72, 0.755), 'grey', 0.012); [m.box((x, x + 0.1), (y - 0.012, y + 0.012), (0.75, 0.763), 'steel', 0.003) for x in (6.1, 6.75) for y in (0.0,)]
    # the slatted bench down the middle, back to back
    for q in (1, -1):
        for i in range(5): y, zz = 0.035 + 0.02 * (5 - i), 0.5 + 0.085 * i; m.box((7.42, 10.6), sorted((q * y, q * (y + 0.022))), (zz - 0.034, zz + 0.034), 'varnish', 0.006)
        for i in range(4): y = 0.17 + 0.09 * i; m.box((7.42, 10.6), sorted((q * y, q * (y + 0.078))), (0.4, 0.422), 'varnish', 0.006)
        for x in (7.5, 8.55, 9.6, 10.5): m.box((x - 0.022, x + 0.022), sorted((q * 0.06, q * 0.5)), (0.35, 0.4), 'varnish', 0.004); m.box((x - 0.022, x + 0.022), sorted((q * 0.4, q * 0.45)), (F_, 0.36), 'varnish', 0.004); m.beam((x, q * 0.1, 0.4), (x, q * 0.02, 0.86), 0.04, 0.03, 'varnish')
    m.box((7.4, 10.62), (-0.05, 0.05), (0.865, 0.89), 'varnish', 0.008)
    # on the foredeck: two red posts and the rope heaped round them
    for x, s in ((13.62, -1), (13.86, 1)): p, d = V((x, 0, float(RZ(x)) + 0.04)), V((s * 0.22, 0, 1)).normalized(); m.tube([p, p + d * 0.16], 0.04, 'stripe', 16); m.turned([(0.15, 0.04), (0.16, 0.052), (0.185, 0.05), (0.19, 0)], p, d, 'stripe', 16)
    m.box((13.52, 13.96), (-0.06, 0.06), (1.68, 1.735), 'stripe', 0.01); [m.tube([V((13.83, 0, 1.755 + 0.014 * i)) + V((math.cos(a), math.sin(a), 0)) * (0.06 + 0.012 * (i % 2)) for a in np.linspace(0, 2 * math.pi, 15)], 0.009, 'red2', 6) for i in range(5)]
    for c, r, n, ax in (((13.22, 0.0, 1.71), 0.36, 6, (0.05, 0, 1)), ((13.2, 0.34, 1.7), 0.33, 5, (0.0, 0.12, 1)), ((13.24, -0.28, 1.7), 0.3, 5, (0.08, -0.1, 1)), ((13.2, 0.12, 1.79), 0.3, 6, (-0.1, 0.08, 1)), ((13.17, -0.12, 1.8), 0.26, 5, (0.12, -0.06, 1)), ((13.25, 0.1, 1.86), 0.2, 4, (0.1, 0.12, 1))): coil(m, V(c), r, n, ax, 0.75, 'teal2')
    for c, r, n, ax in (((14.12, 0.08, 1.77), 0.2, 5, (0.05, 0.05, 1)), ((14.3, -0.02, 1.8), 0.17, 5, (0.1, 0, 1)), ((14.18, 0.0, 1.83), 0.12, 4, (0, 0.2, 1))): coil(m, V(c), r, n, ax, 0.9, 'rope3')
    m.tube([(14.9, 0, 1.93), (14.6, 0.02, 1.84), (14.45, 0.0, 1.83)], 0.02, 'rope3', 8)
    for q in (1,): c = V((12.95, -0.98, 1.6)); m.tube([c + V((0, 0, 0.02)), c + V((0, 0, 0.06))], 0.015, 'dark', 8); m.tube([c + V((-0.09, 0, 0.055)), c + V((0.09, 0, 0.07))], 0.014, 'dark', 8)
lin_ = lambda x: min(IN(x), at(x, 0.43).y - 0.07)

# the cabin: a side, its after edge cut away in a curve, and a front in two halves that meet in a slight point
def wall_y(x, z): t = (x - 10.78) / 1.87; return (1.195 + (0.905 - 1.195) * t) + 0.165 * (2.2 - z) * 0.95
FC = lambda z: V((12.65 + 0.385 * (2.2 - z), 0, z)); FM = lambda z: V((12.82 + 0.36 * (2.2 - z), 0, z))  # her corner and her middle, at a height
def cabin(m):
    n0 = len(m.parts); back = ((2.17, 10.79), (2.05, 10.82), (2.02, 10.86), (1.99, 11.0), (1.95, 11.12), (1.88, 11.2), (1.75, 11.29), (1.6, 11.36), (1.5, 11.36), (1.42, 11.32), (1.34, 11.24), (1.27, 11.15)); BX = lambda z: float(np.interp(z, [b[0] for b in back[::-1]], [b[1] for b in back[::-1]]))
    corner = lambda z: V((FC(z).x, wall_y(FC(z).x, z), z)); foot = lambda x: float(RZ(x)) + CAP - 0.012; oy = 0.03
    c = [V((x, wall_y(x, z), z)) for x, z in ((12.468, 1.682), (11.613, 1.481), (11.359, 2.055), (12.334, 2.097))]  # her side window, foremost low corner first
    for q in (1, -1):
        f = lambda p: flip(p, q); o = lambda g: [f(p) for p in (g if q > 0 else [g[1], g[0], g[3], g[2]])]
        W = lambda x, z: V((x, wall_y(x, z), z)); a = [corner(1.62), W(11.35, 1.41), W(11.25, 2.17), corner(2.17)]; wall(m, o(a), o(c), 0.1, 0.03)
        zz = np.linspace(1.41, 2.17, 20); bx = lambda z: float(np.interp(z, (1.41, 2.17), (11.35, 11.25)))
        for d in (0.0, -0.03): m.sheet([[f(W(x, z) + V((0, d, 0))) for x in (min(BX(z), bx(z)), bx(z))] for z in zz], 'white', smooth=False)
        m.sheet([[f(W(min(BX(z), bx(z)), z) + V((0, d, 0))) for d in (0.002, -0.032)] for z in zz], 'white')
        lo = np.linspace(11.12, FC(1.6).x + 0.03, 16); up = lambda x: 1.41 + (1.62 - 1.41) * (x - 11.35) / (FC(1.62).x - 11.35)
        for d in (0.0, -0.03): m.sheet([[f(W(x, z) + V((0, d, 0))) for z in (foot(x) - 0.03, min(up(x), max(foot(x), np.interp(x, (11.15, 11.24, 11.32, 11.36), (1.27, 1.34, 1.42, 1.5)))) if x < 11.36 else up(x))] for x in lo], 'white', smooth=False)
        # her front: each half with its window, the port one in two panes that slide
        P = lambda t, z: corner(z).lerp(FM(z), t); g = [P(0.985, 1.62), P(0, 1.62), P(0, 2.17), P(0.985, 2.17)]; g = [FM(1.6), corner(1.6), corner(2.19), FM(2.19)]; w = [P(*p) for p in ((0.86, 1.808), (0.1, 1.746), (0.1, 2.1), (0.87, 2.149))]; wall(m, o(g), o(w), 0.07, 0.03)
        m.sheet([[f(P(t, z)) for z in (1.55, 1.6)] for t in np.linspace(0, 1, 5)], 'white')
        if q > 0:
            for t in (0.44, 0.47): m.beam(P(t, 1.785) + V((0.008, 0, 0)), P(t, 2.118) + V((0.008, 0, 0)), 0.016, 0.02, 'bright')
    m.beam(FM(1.58) + V((0.004, 0, 0)), FM(2.2) + V((0.004, 0, 0)), 0.1, 0.02, 'white')
    # the horn lamp under the roof, the roof and its raised blue rails
    a = V((12.88, -0.12, 2.18)); m.turned([(-0.05, 0.025), (0.0, 0.045), (0.06, 0.062), (0.07, 0.06), (0.05, 0.05)], a, (1, -0.05, -0.05), 'bright', 24); m.turned([(0.052, 0.052), (0.056, 0)], a, (1, -0.05, -0.05), 'lens', 20); m.tube([a, a + V((-0.03, 0, 0.07))], 0.016, 'bright', 8)
    Y = lambda x: float(np.interp(x, (10.78, 12.66), (1.205, 0.915))); lip = lambda j: 12.68 + 0.2 * (1 - abs(j)); Z = lambda x, y: float(np.interp(x, (10.75, 12.65, 12.9), (2.165, 2.24, 2.25))) + 0.075 * (1 - (y / Y(x)) ** 2)
    top = lambda t, j, h=0.0: (lambda x: V((x, Y(x) * j, Z(x, Y(x) * j) + h)))(10.78 + (lip(j) - 10.78) * t); J = np.linspace(-1, 1, 25); T_ = np.linspace(0, 1, 16)
    m.sheet([[top(t, j) for j in J] for t in T_], 'blue'); m.sheet([[top(t, j, -0.045) for j in J] for t in T_], 'white', flip=True)
    ring = [top(t, 1) for t in T_] + [top(1, j) for j in J[::-1][1:]] + [top(t, -1) for t in T_[::-1][1:]] + [top(0, j) for j in J[1:]]; m.sheet([[p + V((0, 0, h)) for p in ring] for h in (-0.045, -0.04, 0.0)], 'blue', smooth=False)
    def board(P0, P1, h, slots, n=18):  # a low board on edge, its ends sloped, with slots under it
        d = (P1 - P0); d.z = 0; s = V((-d.y, d.x, 0)).normalized() * 0.014; Q = [P0.lerp(P1, k) for k in np.linspace(0, 1, n)]; rise = lambda k: h * min(1, k / 0.04, (1 - k) / 0.04); base = lambda p: V((p.x, p.y, Z(p.x, p.y) - 0.004))
        m.sheet([[base(p) + s * a + V((0, 0, b * rise(k) + 0.004)) for a, b in ((1, 0), (1, 0.9), (0.6, 1), (-0.6, 1), (-1, 0.9), (-1, 0))] for p, k in zip(Q, np.linspace(0, 1, n))], 'blue', smooth=False)
        for a, b in slots: [m.sheet([[base(P0.lerp(P1, k)) + s * w * 1.08 + V((0, 0, z)) for z in (0.012, 0.03)] for k in np.linspace(a, b, 4)], 'dark', smooth=False) for w in (1, -1)]
    for q in (1, -1): board(V((12.58, 0.82 * q, 0)), V((11.05, 1.06 * q, 0)), 0.055, ((0.08, 0.44), (0.54, 0.92)))
    board(V((10.88, 1.08, 0)), V((10.88, -1.08, 0)), 0.045, ()); 
    # the scanner on its post, the lamp post, the whip
    z0 = Z(11.1, 0); m.box((11.0, 11.2), (-0.13, 0.13), (z0 - 0.02, z0 + 0.03), 'blue', 0.01); m.tube([(11.1, 0, z0), (11.13, 0, 2.52)], 0.032, 'blue', 14); c = V((11.14, 0.0, 2.5)); R = 0.222
    m.turned([(0, 0.05), (0.005, 0.15), (0.03, 0.17), (0.06, 0.172)], c, (0, 0, 1), 'blue2', 34); m.turned([(0.058, 0.17), (0.06, R - 0.012), (0.068, R), (0.2, R - 0.006), (0.225, R - 0.03), (0.235, R - 0.09), (0.238, 0)], c, (0, 0, 1), 'tub', 40)
    for a0 in (0.55, 2.65, 4.75):
        n = len(m.parts); m.words('FURUNO', (0, 0, 0), (1, 0, 0), (0, 0, 1), 0.062, 'blue2', SANS)
        for part in m.parts[n:]:
            for v in part.vertices: a = a0 + v.co.x / R * 1.1; r = R + 0.0015 + abs(v.co.y) * 0.5; v.co = c + V((math.cos(a) * r, math.sin(a) * r, 0.108 + v.co.z))
            part.update()
    p = V((10.95, 0.046, Z(10.95, 0.046))); m.tube([p, p + V((0, 0, 0.5))], 0.011, 'galv', 8); m.turned([(0, 0.03), (0.05, 0.034), (0.06, 0.02), (0.065, 0)], p + V((0, 0, 0.485)), (0, 0, 1), 'tub', 16); m.tube([p + V((0, 0, 0.16)), p + V((0.1, 0, 0.0))], 0.008, 'galv', 6); m.turned([(0, 0.045), (0.02, 0.05), (0.05, 0.03), (0.055, 0)], p + V((-0.03, -0.1, 0.1)), (0, 0, 1), 'tub', 18); m.tube([p + V((-0.03, -0.1, 0.0)), p + V((-0.03, -0.1, 0.1))], 0.012, 'galv', 8)
    a, b = V((12.772, 0, 2.3)), V((11.99, -0.013, 3.94)); k = lambda t: a.lerp(b, t); m.box((12.72, 12.83), (-0.04, 0.04), (Z(12.77, 0) - 0.01, Z(12.77, 0) + 0.012), 'tub', 0.004); m.tube([k(0.0), k(0.035)], 0.026, 'bright', 12); m.tube([k(0.03), k(0.12)], 0.02, 'tub', 12); m.tube([k(0.1), k(0.5), k(1)], [0.012, 0.0095, 0.006], 'tub', 8)
    # inside, judged: a bulkhead under the foredeck, a shelf with a compass and a screen, the wheel, a step to stand on
    m.sheet([[(12.75, min(1.15, at(12.75, z).y - 0.08) * j, z) for j in np.linspace(-1, 1, 7)] for z in np.linspace(F_, 1.62, 10)], 'pale'); m.slab([(12.98, 0, 1.58), (12.9, 0.95, 1.55), (12.45, 1.02, 1.55), (12.45, -1.02, 1.55), (12.9, -0.95, 1.55)], (0, 0, 0.025), 'white', 0.004); m.box((12.43, 12.46), (-1.0, 1.0), (1.42, 1.56), 'white', 0.006)
    m.box((11.6, 12.3), (-0.72, -0.05), (F_, 0.3), 'pale', 0.01); m.box((12.5, 12.7), (0.1, 0.42), (1.58, 1.82), 'dark', 0.015); m.turned([(0, 0.08), (0.05, 0.08), (0.09, 0.05), (0.1, 0)], (12.62, -0.5, 1.58), (0, 0, 1), 'dark', 20)
    c = V((12.32, -0.5, 1.32)); q_ = lambda a: V((0.03 * math.sin(a), 0.21 * math.cos(a), 0.21 * math.sin(a))); m.tube([c + q_(a) for a in np.linspace(0, 2 * math.pi, 33)], 0.015, 'varnish', 8); [m.tube([c, c + q_(a) * 1.3], 0.011, 'varnish', 6) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; m.turned([(-0.02, 0.04), (0.02, 0.04), (0.03, 0)], c, (-1, 0, 0), 'bronze', 14); m.tube([c, c + V((0.42, 0, -0.03))], 0.02, 'steel', 8)

def gear(m):
    # the raft in its case across the after deck, on a blue frame, with a loudhailer beside it
    c = V((0.315, 0.0, 1.355)); r = 0.262; ax = V((0.03, 1, 0.01)).normalized(); h = 0.63; e1 = V((ax.y, -ax.x, 0)).normalized(); e2 = V((0, 0, 1))
    m.turned([(-h, 0), (-h + 0.004, 0.14), (-h + 0.05, 0.2), (-h + 0.1, 0.242), (-h + 0.15, r - 0.004), (-0.36, r), (-0.35, r + 0.008), (-0.31, r + 0.008), (-0.3, r), (0.0, r), (0.01, r + 0.008), (0.05, r + 0.008), (0.06, r), (0.3, r), (0.31, r + 0.008), (0.35, r + 0.008), (0.36, r), (h - 0.15, r - 0.004), (h - 0.1, 0.242), (h - 0.05, 0.2), (h - 0.004, 0.14), (h, 0)], c, ax, 'tub', 44)
    m.slab([c + ax * a + e1 * b - e2 * 0.02 for a, b in ((h + 0.03, 0.1), (h - 0.04, 0.22), (h - 0.18, r + 0.026), (-h + 0.18, r + 0.026), (-h + 0.04, 0.22), (-h - 0.03, 0.1), (-h - 0.03, -0.1), (-h + 0.04, -0.22), (-h + 0.18, -r - 0.026), (h - 0.18, -r - 0.026), (h - 0.04, -0.22), (h + 0.03, -0.1))], e2 * 0.04, 'tub', 0.006)
    for s in (0.42, 0.19, -0.17, -0.44): m.tube([c + ax * s + (e1 * math.cos(t) + e2 * math.sin(t)) * (r + 0.016) for t in np.linspace(0, 2 * math.pi, 41)], 0.006, 'dark3', 6)
    for s in (0.05, -0.03): m.sheet([[c + ax * (s + d + 0.16 * (s > 0) * max(0, math.sin(t))) + (e1 * math.cos(t) + e2 * math.sin(t)) * (r + 0.017) for d in (-0.02, 0.02)] for t in np.linspace(0.1, math.pi * 0.9, 20)], 'dark')
    for x in (0.77, -0.02): m.box((x - 0.022, x + 0.022), (-0.4, 0.42), (1.035, 1.125), 'blue', 0.006)
    for y in (-0.36, 0.38):
        for x in (0.77, -0.02): m.box((x - 0.03, x + 0.03), (y - 0.045, y + 0.045), (0.93, 1.1), 'blue', 0.006)
        m.box((-0.02, 0.77), (y - 0.025, y + 0.025), (1.03, 1.1), 'blue', 0.006); [m.slab([(0.315 + s * a, y - 0.02, z) for a, z in ((0.12, 1.08), (0.33, 1.08), (0.33, 1.2), (0.25, 1.24))], (0, 0.04, 0), 'blue', 0.004) for s in (1, -1)]
    m.box((0.76, 0.8), (0.38, 0.42), (1.0, 1.52), 'blue', 0.006); g = [[V((x, 0.3 + s * w, 1.45 + t * k)) for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))] for x, w, k in ((0.62, 0.05, 0.05), (0.72, 0.06, 0.05), (0.98, 0.135, 0.075), (0.985, 0.13, 0.07), (0.8, 0.06, 0.04))]; m.sheet(g, 'tub', smooth=False); m.sheet([[V((0.8, 0.3 + s * 0.06, 1.45 + t * 0.04)) for s in (-1, 1)] for t in (-1, 1)], 'dark')
    # the Scillonian cross on its staff: orange over blue, a white cross, five stars in the upper corner away from the staff
    a, b = V((-0.02, 0.12, 0.85)), V((-0.42, 0.27, 2.37)); m.tube([a, b], [0.017, 0.012], 'timber', 10); m.turned([(0, 0.02), (0.02, 0.035), (0.045, 0.03), (0.055, 0)], b, b - a, 'stripe', 14); up = (b - a).normalized(); out = V((-0.62, -0.1, -0.55)).normalized(); W, H = 0.85, 0.51
    cloth = lambda u, v, k: b - up * (0.06 + H - v) + out * u + V((0.25, 1, 0)).normalized() * (0.055 * math.sin(u * 8 + v * 3) * min(1, u * 4) + k * 0.0016); X0 = W * 0.4; w = H * 0.1
    for k in (1, -1):
        def patch(u0, u1, v0, v1, mat, h=1, nu=18, nv=6): m.sheet([[cloth(u, v, k * h) for v in np.linspace(v0, v1, nv)] for u in np.linspace(u0, u1, nu)], mat, flip=k < 0)
        patch(0, W, H / 2, H, 'orange2', nu=25); patch(0, W, 0, H / 2, 'blue2', nu=25); patch(0, W, H / 2 - w, H / 2 + w, 'marks', 2, 25, 3); patch(X0 - w, X0 + w, 0, H, 'marks', 2, 4, 9)
        for u, v, s in ((0.66, 0.9, 0.035), (0.6, 0.76, 0.035), (0.74, 0.79, 0.035), (0.88, 0.74, 0.035), (0.76, 0.67, 0.04)):
            P = [cloth(u * W + s * (1 if i % 2 == 0 else 0.42) * math.sin(i * math.pi / 5), v * H + s * (1 if i % 2 == 0 else 0.42) * math.cos(i * math.pi / 5), k * 3) for i in range(10)]; C = cloth(u * W, v * H, k * 3); m.sheet([P + P[:1], [C] * 11], 'marks', smooth=False)
    # her fenders, each on a line from the rail: a red ball forward and a big white one on either side, five small ones aft, and a red ball on her starboard quarter
    def hang(p, r, mat, collar=None):  # against her side: a ball, or a pear
        q = 1 if p[1] > 0 else -1; x, z = p[0], p[2]; c = V(p) if collar else V((x, q * (max(at(x, z).y, at(x, z + r * 0.5).y) + r * 0.98), z)); up = V((0.0, -q * 0.12, 1)).normalized(); t = flip(edge(x, 0.02, 0.012), q)
        if collar: m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.6, 22)], c, up, mat, 32); m.turned([(r * 1.005 * math.cos(s), r * 1.005 * math.sin(s)) for s in (0.62, 0.5, 0.36)] + [(r * 1.08, r * 0.24), (r * 1.22, r * 0.17), (r * 1.25, r * 0.12), (r * 1.26, 0)], c, up, collar, 28); e = c + up * r * 1.2
        else: m.turned([(-r * 1.0 * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, math.pi * 0.5, 10)] + [(r * 0.5, r * 0.94), (r * 1.0, r * 0.75), (r * 1.4, r * 0.48), (r * 1.62, r * 0.3), (r * 1.72, r * 0.16), (r * 1.73, 0)], c, up, mat, 24); e = c + up * r * 1.66
        m.tube([e, e.lerp(t, 0.6) + V((0, q * 0.01, 0)), t, flip(edge(x, 0.09, 0.012), q), flip(edge(x, 0.115, -0.1), q)], 0.009, 'line', 6)
    for q in (1, -1):
        hang((13.11, 1.29 * q, 1.21), 0.24, 'coral', 'navy2'); hang((10.96, (1.78 if q > 0 else -1.69), 0.784 if q > 0 else 0.755), 0.265, 'fend2', 'navy2')
        for x, z in ((8.76, 0.71), (6.72, 0.575), (4.79, 0.59), (2.4, 0.47), (0.62, 0.54)): hang((x, q, z), 0.115, 'fend') if q > 0 or x > 0.7 else None
    hang((0.49, -1.26, 0.44), 0.243, 'coral', 'navy2')

def boat():
    m = Vessel('guidingstar'); hull(m); names(m); decks(m); cabin(m); gear(m); return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    wood = lambda a, b, r=0.35: (lambda p: p.worn(p.mix(p.noise(7, 6, 0.65, (0.12, 1, 1)), a, b), r, p.m('MULTIPLY', p.noise(45, 4, 0.6, (0.1, 1, 1)), 0.0006), tuple(v * 0.35 for v in a), much=0.12))
    return {**G.looks(), 'hull': g((0.028, 0.265, 0.62), 0.25, 0.14, 0.04, (0.3, 0.36, 0.42), 0.26), 'white': g((0.8, 0.81, 0.8), 0.25, 0.1, 0.04, (0.45, 0.42, 0.36), 0.28), 'blue': g((0.045, 0.31, 0.72), 0.25, 0.14, 0.06, (0.35, 0.4, 0.42), 0.34), 'pale': g((0.33, 0.62, 0.72), 0.25, 0.15, 0.06, (0.4, 0.42, 0.4), 0.45), 'pale2': flat((0.62, 0.74, 0.78), 0.5), 'boot': g((0.17, 0.035, 0.03), 0.3, 0.3, 0.08, (0.1, 0.05, 0.04), 0.6), 'coral': g((0.7, 0.045, 0.05), 0.15, 0.1, 0.04, (0.5, 0.2, 0.18), 0.35), 'stripe': g((0.6, 0.02, 0.02), 0.2, 0.1, 0.06, (0.4, 0.2, 0.18), 0.3), 'grey': g((0.36, 0.37, 0.38), 0.4, 0.25, 0.08, (0.25, 0.23, 0.2), 0.6), 'floor': g((0.3, 0.31, 0.31), 0.5, 0.35, 0.1, (0.22, 0.2, 0.17), 0.8),
        'varnish': wood((0.36, 0.14, 0.035), (0.56, 0.26, 0.07)), 'dark2': wood((0.13, 0.05, 0.016), (0.24, 0.1, 0.03), 0.35), 'plate': g((0.24, 0.2, 0.15), 0.4, 0.3, 0.2, (0.14, 0.11, 0.08), 0.7), 'seam': flat((0.25, 0.26, 0.27), 0.6), 'gap': flat((0.012, 0.012, 0.014), 0.9), 'red2': flat((0.62, 0.03, 0.02), 0.4), 'blue2': flat((0.02, 0.1, 0.42), 0.4), 'orange2': flat((0.72, 0.22, 0.04), 0.8), 'navy2': flat((0.02, 0.02, 0.12), 0.5), 'dark3': flat((0.05, 0.07, 0.14), 0.6), 'teal2': rope((0.03, 0.27, 0.38), (0.015, 0.14, 0.22)), 'rope3': rope((0.42, 0.36, 0.22), (0.24, 0.2, 0.12)), 'lens': flat((0.35, 0.4, 0.42), 0.1), 'bright': lambda p: ((0.6, 0.6, 0.6), 0.25, 1.0, 0.0), 'fend2': g((0.72, 0.7, 0.62), 0.4, 0.2, 0.05, (0.4, 0.36, 0.28), 0.45), 'fend': g((0.74, 0.73, 0.7), 0.4, 0.2, 0.05, (0.4, 0.36, 0.3), 0.45)}

# where each photograph was taken from (Simplon's 2906, 2902, 2930, 2951, 0400 and 0386 of 22 July 2008): eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (56.239, -24.547, 8.687, 8.358, -0.075, 1.084, 9.0905, 770.0, 512.0, -0.0078), (60, 80, 1460, 900)),
    ('B', (85.175, -33.271, 7.573, 8.446, -0.293, 1.504, 9.4413, 770.0, 512.0, -0.0135), (60, 170, 1360, 860)),
    ('C', (80.591, 22.026, 10.727, 8.512, -0.312, 1.191, 9.421, 770.0, 512.0, -0.0019), (200, 80, 1400, 900)),
    ('D', (86.33, 34.785, 11.718, 8.277, -0.159, 2.022, 9.2682, 770.0, 512.0, -0.0088), (330, 330, 1300, 900)),
    ('E', (12.647, 32.706, 5.381, 6.841, -2.076, 4.743, 7.8255, 770.0, 512.0, 0.0212), (130, 580, 1340, 960)),
    ('F', (12.193, -18.475, 7.363, 6.947, 0.417, 2.614, 7.2582, 770.0, 512.0, -0.0146), (260, 440, 1420, 800)))
LOOKS = (('nose', (24, -11, 5), (10, 0, 1), 45), ('aft', (-9, 8, 5.5), (5, 0, 0.7), 42), ('well', (-2.0, -1.0, 3.8), (5, 0, 0.3), 28), ('fore', (18, 5, 4.2), (12.3, 0, 1.6), 45), ('high', (13, 8, 9), (7, 0, 0.6), 38))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-7.62, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
