# Seahorse (1997, built by Peter Martin at St Mary's, 58 ft), the wooden all-weather boat of the St Mary's Boatmen's Association: a saloon, a wheelhouse over it, an open well aft. From five photographs at simplonpc.co.uk/Scilly2008.html: four that Ian
# Boyle took on 22 July 2008 and Graham Thorne's of September 2007, all of her port side and bow. They were solved together, with her two sides alike: about 100 points on her, and the lines of her rail, her paint and her rubber, agree to under a pixel in
# the middle, 1 to 2 cm. The scale is set by her published length, 17.68 m. Judged: her starboard side where it could differ, the inside of the saloon and wheelhouse, the benches and floor of the well, the back of the house, the stairs, and what is under water.
# x runs from the stern to the bow, y to port; 0 is the water she lay in.
from scipy.interpolate import PchipInterpolator as Curve, UnivariateSpline
from vessel import *
import k50 as K, looks as L, goldenspray as G
flip = lambda p, q: V((p[0], p[1] * q, p[2])); SCHOLA = '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyreschola-bold.otf'
fair = lambda x, y, e=0.006: UnivariateSpline(x, y, k=3, s=len(x) * e * e, ext=3)
A_ = 0.15  # where her side turns the corner into her stern
RY = fair((0.15, 2, 3.5, 5, 6.5, 8, 9.5, 11, 12.5, 14, 15.5, 16.4, 17, 17.45), (2.045, 2.27, 2.35, 2.42, 2.485, 2.52, 2.48, 2.396, 2.291, 2.077, 1.585, 1.03, 0.47, 0.115)); RZ = fair((0, 2, 3.5, 5, 6.5, 8, 9.5, 11, 12.5, 14, 15.5, 17, 17.55), (1.862, 1.794, 1.765, 1.746, 1.732, 1.722, 1.717, 1.73, 1.781, 1.868, 1.998, 2.184, 2.26))
PY = fair((0.15, 2, 3.5, 5, 6.5, 8, 9.5, 11, 12.5, 14, 15.5, 17, 17.5), (2.065, 2.17, 2.255, 2.34, 2.43, 2.485, 2.443, 2.339, 2.209, 2.017, 1.529, 0.48, 0.1)); PZ = fair((0, 2, 3.5, 5, 6.5, 8, 9.5, 11, 12.5, 14, 15.5, 17, 17.55), (1.492, 1.435, 1.4, 1.38, 1.376, 1.374, 1.376, 1.398, 1.456, 1.555, 1.689, 1.903, 1.99))
SY = fair((0.15, 2, 3.5, 5, 6.5, 8, 9.5, 11, 12.5, 13.3, 14.03, 14.6, 15.5, 16.2, 16.95), (2.24, 2.37, 2.445, 2.495, 2.51, 2.505, 2.465, 2.35, 2.07, 1.84, 1.58, 1.33, 0.87, 0.5, 0.06)); SZ = fair((0, 2, 5, 8, 11, 12.5, 14.33, 15.5, 17), (0.745, 0.68, 0.65, 0.606, 0.614, 0.643, 0.74, 0.8, 0.85))
BY = fair((0.15, 2, 3.5, 5, 6.5, 8, 9.5, 11, 12.5, 14, 15.5, 16.3, 16.79), (2.15, 2.27, 2.39, 2.47, 2.495, 2.46, 2.365, 2.165, 1.811, 1.295, 0.586, 0.225, 0.04)); BZ = fair((0, 2, 5, 8, 11, 14, 15.5, 16.8), (0.262, 0.243, 0.23, 0.204, 0.196, 0.235, 0.267, 0.295))
KEEL = Curve((0, 1.5, 4, 9, 13, 15, 16, 16.6, 16.79, 17.62, 17.68), (-0.3, -0.5, -0.65, -0.7, -0.64, -0.48, -0.25, 0.0, 0.293, 1.98, 2.3))
END = 17.6; RAIL = 0.135  # how deep the blue cap and its rubber are together
SZS, SXS = (-0.7, -0.64, -0.48, -0.25, 0.0, 0.293, 0.7, 1.15, 1.6, 1.98, 2.3), (9.0, 13.0, 15.0, 15.95, 16.52, 16.72, 16.924, 17.15, 17.376, 17.56, 17.61); STEM = Curve(SZS, SXS); FOOT = lambda x: float(KEEL(x)) if x < 13 else float(Curve(SXS, SZS)(min(x, 17.61))); LEAN = lambda s: float(np.interp(s, (0, 0.18, 0.34, 0.41, 1), (0.65, 0.51, 0.42, 0.37, 0.34)))
def at(x, z):  # her side at a height. Forward of 12.5 her lines are read by how far along they are towards the stem, so that all of them close on it together
    x = min(max(x, A_), END); F = 12.5; s = min(1.0, max(0.0, (x - F) / (float(STEM(min(max(z, -0.64), 2.3))) - F))); go = lambda e: F + s * (e - F) if x > F else x; fit = lambda y: y if s < 1 else 0.045
    b, p, r = go(16.72), go(17.56), go(17.6); y = fit(max(0.045, float(BY(b)))); lo = float(BZ(b)); py = fit(max(0.045, float(PY(p)))); sy = float(SY(x)) if x <= F else y + LEAN(s) * (py - y); k = float(KEEL(min(x, go(16.5))))
    pts = [(min(k, lo - 0.4), 0.045), ((k + lo) / 2 - 0.12, y * float(np.interp(x, (0, 5, 11, 15), (0.66, 0.78, 0.74, 0.5)))), (lo - 0.21, y * 0.955 - 0.01 * (1 - s)), (lo, y), (float(SZ(go(17.0))), sy), (float(PZ(p)), py), (float(RZ(r)), fit(max(0.045, float(RY(r)) - 0.012)))]
    pts = [q for i, q in enumerate(pts) if not i or q[0] > pts[i - 1][0] + 0.02]; zs, ys = zip(*pts); zz = min(max(z, k), zs[-1]); v = float(Curve(zs, ys)(zz)); u = max(0.0, 1 - x / 5)
    if u and zz > SZ(x): lo, hi = float(SZ(x)), float(PZ(x)); v += u * (float(np.interp(zz, zs, ys)) + 0.035 * math.sin(math.pi * min(1, (zz - lo) / (hi - lo))) - v)  # aft her side is nearly flat above the ledge
    return V((x, max(0.045, v), z))
XS = np.r_[np.linspace(A_, 13, 60), 13 + (END - 13) * (1 - (1 - np.linspace(0, 1, 34)[1:]) ** 1.5)]
lean = lambda z: 0.14 * max(0.0, min(1.0, (0.78 - z) / 0.55)) ** 1.4  # her stern leans in at the foot
def stern(z, n=9):  # round the corner and along the stern to the middle
    b = float(Curve((-0.8, 0.1, 0.75, 1.1, 1.5, 1.86), (0, 0, 0.9, 1, 0.62, 0.1))(min(1.86, max(-0.8, z)))); y0 = at(A_, z).y; r, s = 0.25 + 0.05 * b, 0.25 - 0.05 * b; c = [V((A_ - r * math.sin(t), y0 - s * (1 - math.cos(t)), z)) for t in np.linspace(0, math.pi / 2, n)]; w = c[-1].y
    return [p + V((lean(z), 0, 0)) for p in c + [V((A_ - r - 0.05 * (1 - (k * k)), w * k, z)) for k in np.linspace(1, 0, 8)[1:]]]
def rim():  # the outer top edge of her rail, from the middle of the stern round to the stem: places, and the way out
    y0 = float(RY(A_)); r = 0.25; h = lambda y: float(RZ(0)) + 0.105 * (1 - (y / y0) ** 2)
    a = [V((A_ - r - 0.05 * (1 - k * k), (y0 - r) * k, 0)) for k in np.linspace(0, 1, 12)[:-1]] + [V((A_ - r * math.sin(t), y0 - r * (1 - math.cos(t)), 0)) for t in np.linspace(math.pi / 2, 0, 9)[:-1]]
    for p in a: p.z = h(p.y)
    P = a + [V((x, float(RY(min(x, 17.45))), float(RZ(x)))) for x in XS if x <= 17.46]; N = []
    for i in range(len(P)): d = P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]; d.z = 0; d.normalize(); N.append(V((-d.y, d.x, 0)) if i else V((-1, 0, 0)))
    return P, N
RIM, NOR = rim(); QX = 19  # the first of them on her side
top = lambda x, o=0.0, h=0.0: (lambda p, d: p - V((-d.y, d.x, 0)) * o + V((0, 0, h)))(V((x, float(RY(x)), float(RZ(x)))), (lambda d: d.normalized())(V((0.06, float(RY(min(17.45, x + 0.03)) - RY(max(A_, x - 0.03))), 0))))
def strip(m, prof, mat, a=0, b=None, smooth=True):
    for q in (1, -1): m.sheet([[flip(p + n * max(o, -p.y + 0.02 if o < 0 else o) + V((0, 0, z)), q) for o, z in prof] for p, n in list(zip(RIM, NOR))[a:b]], mat, smooth=smooth)

def hull(m):
    lo = lambda x: float(BZ(min(x, 16.8)))
    for q in (1, -1):
        f = lambda p: flip(p, q)
        for a, b, n, mat in ((FOOT, lambda x: lo(x) - 0.205, 9, 'foul'), (lambda x: lo(x) - 0.205, lo, 3, 'white'), (lo, lambda x: float(PZ(x)), 14, 'hull'), (lambda x: float(PZ(x)), lambda x: float(RZ(x)) - 0.03, 5, 'white')):
            rows = []
            for x in XS:
                z0, z1 = (max(FOOT(x), t(x)) for t in (a, b)); rows.append([f(at(x, z0 + (z1 - z0) * k) + V((lean(z0 + (z1 - z0) * k) * max(0, 1 - (x - A_) / 0.9), 0, 0))) for k in np.linspace(0, 1, n)])
            m.sheet(rows, mat, flip=q > 0)
        zs = np.r_[np.linspace(float(KEEL(A_)), lo(0) - 0.205, 5), lo(0) - 0.1, np.linspace(lo(0), 1.84, 15)]
        for i0, i1, mat in ((0, 5, 'foul'), (4, 7, 'white'), (6, 21, 'hull')): m.sheet([[f(p) for p in stern(z)] for z in zs[i0:i1]], mat)
        def corner(z, d):  # a raised red band round each corner, where her sides are fastened to her stern; the white stops against it
            c = stern(z)[:9]; k = [(c[min(i + 1, 8)] - c[max(i - 1, 0)]) for i in range(9)]; n = [V((q.y, -q.x, 0)).normalized() for q in k]; c = [p + m_ * d for p, m_ in zip(c, n)]; return [f(p) for p in [stern(z)[0] + V((0.004, -0.01, 0))] + [c[0] + V((0.003, -0.01, 0))] + c + [stern(z)[8]]]
        z = np.linspace(0.45, 1.8, 24); m.sheet([corner(a, 0.045) for a in z], 'hull'); [m.sheet([corner(a, 0.045), corner(a, 0.0)], 'hull', smooth=False) for a in (0.45,)]
        # the red ledge half way down with the black rubber under it, from her stern to a tapered nose
        x = np.linspace(-0.02, 14.33, 110); tip = lambda x: min(1.0, max(0.05, (14.36 - x) / 0.3)); out = lambda x, z: (lambda p, d: (p, V((-d.y, d.x, 0)).normalized()))(at(max(x, A_), z), at(min(x + 0.05, 14.5), z) - at(max(x - 0.05, A_), z) + V((1e-6, 0, 0)))
        def P(x, o, h): p, n = out(x, float(SZ(max(0, x)))); p.x = x; return f(p + n * (-0.01 + (o + 0.01) * tip(x)) + V((0, 0, h)))
        prof = ((-0.01, 0.036), (0.05, 0.016), (0.062, 0.0), (0.055, -0.02), (-0.01, -0.13)); m.sheet([[P(a, o, h) for o, h in prof] for a in x], 'hull', smooth=False)
        rub = [(0.045 + 0.062 * math.cos(t), -0.068 + 0.062 * math.sin(t)) for t in np.linspace(-2.2, 2.2, 13)]; x = np.linspace(-0.07, 14.12, 110); nose = lambda x: min(1.0, 0.15 + max(0, 14.12 - x) / 0.42)
        m.sheet([[P(a, 0.01 + (o - 0.01) * nose(a), h) for o, h in rub] for a in x], 'rubber', face=lambda i, j: 'scuffed' if i > 106 else 'rubber'); m.sheet([[P(-0.07, o, h) for o, h in rub[:7]], [P(-0.07, o, h) for o, h in rub[:5:-1]]], 'rubber'); m.sheet([[P(-0.02, o, h) for o, h in prof[:3]], [P(-0.02, o, h) for o, h in ((-0.01, -0.13), (0.02, -0.075), (0.055, -0.02))]], 'hull', smooth=False)
    # her rail: a blue cap with a black rubber along its edge
    strip(m, ((-0.17, -0.06), (-0.17, -0.004), (-0.162, 0.004), (-0.006, 0.0), (0.0, -0.006), (0.0, -0.03), (-0.03, -0.034)), 'blue'); strip(m, [(-0.012 + 0.052 * max(0, math.cos(t)) + (0 if abs(t) < 1.57 else -0.01), -0.082 + 0.054 * math.sin(t)) for t in np.linspace(-1.9, 1.9, 13)], 'rubber')
    # her stem, and the two green ears over it that hold the mooring
    face = [(17.665, 2.3), (17.645, 2.003), (17.22, 1.15), (16.79, 0.293), (16.686, 0.08), (16.6, -0.1), (16.3, -0.42), (15.6, -0.68), (14.5, -0.82), (13, -0.9), (9, -0.98), (1.6, -1.05)]; back = [(17.45, 2.3), (17.45, 2.003), (17.03, 1.15), (16.62, 0.293), (16.52, 0.08), (16.4, -0.1), (16.0, -0.3), (15.2, -0.5), (14.3, -0.6), (13, -0.62), (9, -0.68), (1.6, -0.5)]
    for i0, i1, mat in ((0, 2, 'white'), (1, 4, 'hull'), (3, 5, 'white'), (4, 12, 'foul')): m.sheet([[V((b[0], q * w, b[1])) if e else V((a[0] - d, q * w, a[1])) for e, d, w, q in ((1, 0, 0.08, 1), (0, 0.06, 0.075, 1), (0, 0.0, 0.036, 1), (0, 0.0, 0.036, -1), (0, 0.06, 0.075, -1), (1, 0, 0.08, -1))] for a, b in list(zip(face, back))[i0:i1]], mat, smooth=False)
    for q in (1, -1): m.slab([(17.3, q * 0.065, 2.2), (17.64, q * 0.065, 2.2), (17.72, q * 0.065, 2.3), (17.715, q * 0.065, 2.37), (17.68, q * 0.065, 2.4), (17.62, q * 0.065, 2.4), (17.55, q * 0.065, 2.345), (17.46, q * 0.065, 2.285), (17.3, q * 0.065, 2.25)], (0, q * 0.05, 0), 'ears', 0.012)
    m.tube([(17.6, -0.066, 2.31), (17.6, 0.066, 2.31)], 0.04, 'bronze', 16)
    m.slab([(0.75, 0.02, 0.0), (0.75, 0.02, -0.95), (1.35, 0.02, -0.95), (1.35, 0.02, 0.0)], (0, -0.04, 0), 'foul', 0.006); m.tube([(2.3, 0, -0.62), (1.62, 0, -0.66)], 0.03, 'bronze', 10); m.turned([(-0.08, 0.03), (0, 0.06), (0.08, 0.05), (0.13, 0)], (1.62, 0, -0.66), (-1, 0, 0), 'bronze', 14)
    for i in range(4): a = i * math.pi / 2 + 0.4; m.slab([V((1.6 + 0.05 * s, 0, -0.66)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.05, 0.03), (-1, 0.22, 0.12), (0, 0.33, 0.03), (1, 0.22, 0.12), (1, 0.05, 0.03))], (0.01, 0, 0), 'bronze', 0.003)

def side(m):  # what is on her sides
    for q in (1, -1):
        f = lambda p: flip(p, q); skin = lambda x, z, d=0.004: f(at(x, z) + V((0, d, 0)))
        for a, b in ((11.892, 10.348), (10.223, 8.727), (6.837, 4.984), (4.855, 2.884), (2.728, 0.429)):  # the slots her well drains by
            n = 12; m.sheet([[skin(a + (b - a) * k, float(SZ(a + (b - a) * k)) + h) for h in (0.045, 0.09, 0.135)] for k in np.linspace(0, 1, n)], 'gap'); e = [(a + (b - a) * k, 0.04) for k in np.linspace(0, 1, n)] + [(b + (a - b) * k, 0.142) for k in np.linspace(0, 1, n)]; m.tube([skin(x, float(SZ(x)) + h, 0.0) for x, h in e + e[:1]], 0.007, 'hull', 5)
        for x, z, r in ((14.025, 0.895, 0.085), (6.576, 0.903, 0.082)): p = at(x, z); d = at(x - 0.08, z) - at(x + 0.08, z); n = d.cross(at(x, z + 0.08) - at(x, z - 0.08)).normalized(); n = n if n.y > 0 else -n; p = p + n * 0.004; m.turned([(-0.01, r), (0.012, r * 0.98), (0.022, r * 0.85), (0.018, r * 0.68), (0.004, r * 0.6)], f(p), f(n), 'ears', 26); m.turned([(0.0045, r * 0.62), (0.0046, 0)], f(p), f(n), 'gap', 20)
        p = at(16.067, 1.101); m.turned([(-0.01, 0.03), (0.004, 0.03), (0.005, 0.018)], f(p), f((0.5, 1, -0.3)), 'hull', 14); m.turned([(0.004, 0.02), (0.0045, 0)], f(p), f((0.5, 1, -0.3)), 'gap', 12)
        # the door in her side that people come aboard by, its sill, and the paint worn off beside it
        for x in (8.66, 7.36): m.sheet([[skin(x + d, z, 0.002) for d in (-0.005, 0.005)] for z in np.linspace(0.78, 1.6, 9)], 'seam')
        m.sheet([[skin(x, 0.66 + h, d) for h, d in ((-0.022, 0.004), (-0.018, 0.05), (0.02, 0.05), (0.024, 0.004))] for x in np.linspace(7.36, 8.28, 6)], 'bar', smooth=False)
        if q > 0:
            rng = np.random.default_rng(4)
            for z in np.linspace(0.74, 1.33, 16): w = 0.03 + 0.03 * rng.random(); c = 8.6 + 0.02 * rng.random(); h = 0.02 + 0.012 * rng.random(); (rng.random() > 0.14) and m.sheet([[skin(c + dx * w * (1 + 0.3 * rng.random()), z + dz * h, 0.003) for dx in (-1, 0, 1)] for dz in (-1, 0, 1)], 'bare')
            m.tube([skin(6.55, 0.93, 0.02), skin(6.45, 1.02, 0.03), skin(6.29, 1.29, 0.03), skin(6.42, 1.55, 0.05), flip(top(6.56, -0.05, -0.08), 1), top(6.6, 0.0, 0.012), top(6.66, 0.09, 0.016), top(6.72, 0.19, -0.05)], 0.011, 'line', 7)
    n0 = len(m.parts)
    for q in (1, -1):  # her name: seen to port, taken to be the same to starboard
        n1 = len(m.parts); m.words('SEAHORSE', (0, 0, 0), (1, 0, 0), (0, 0, 1), 1.0, 'red2', SCHOLA.replace('bold.', 'bolditalic.')); vs = [v for o in m.parts[n1:] for v in o.vertices]; x0, x1 = min(v.co.x for v in vs), max(v.co.x for v in vs); hi = max(v.co.z for v in vs)
        for v in vs:
            u, k, h = (v.co.x - x0) / (x1 - x0), v.co.z / hi, -v.co.y; u = u if q > 0 else 1 - u; x = 15.82 - 0.915 * u; z = 1.764 - 0.092 * u + 0.112 * k; p = at(x, z); v.co = flip(p + V((0.45, 1, -0.1)).normalized() * (0.003 + abs(h) * 0.5), q)
        [o.update() for o in m.parts[n1:]]

FLOOR = 0.66
def decks(m):
    w = lambda x: max(0.02, float(RY(min(x, 17.45))) - 0.15); z = lambda x, y: float(RZ(x)) - 0.012 + 0.07 * (1 - (y / max(0.1, w(x))) ** 2) * min(1, w(x)); xs = np.r_[np.linspace(8.62, 15.5, 30), np.linspace(15.7, 17.35, 10)]; J = np.linspace(-1, 1, 21)
    m.sheet([[(x, w(x) * j, z(x, w(x) * j)) for j in J] for x in xs], 'deck'); m.sheet([[(8.62, w(8.62) * j, z(8.62, w(8.62) * j) - h) for j in J] for h in (0.0, 0.1)], 'yellow')
    # on the foredeck: the bitts, the mooring's old rope, a white fender and a long black one by the rail
    m.box((16.53, 16.67), (-0.075, 0.065), (2.1, 2.43), 'ears', 0.02); m.tube([(16.6, -0.17, 2.36), (16.6, 0.16, 2.36)], 0.025, 'bar', 10)
    for i, r in enumerate((0.26, 0.2)): coil(m, V((16.72 - 0.1 * i, 0.03, 2.2 + 0.05 * i)), r, 6, (0.05 * i, 0.08, 1), 0.8, 'rope2')
    m.tube([(17.6, 0.0, 2.36), (17.3, 0.03, 2.3), (17.0, 0.0, 2.27), (16.8, 0.08, 2.3), (16.62, 0.0, 2.33)], 0.03, 'rope2', 9); G.ball(m, V((16.33, 0.27, 2.27)), 0.15, (-0.8, 0.45, 0.1), 'fend')
    P = [top(x, 0.23, 0.05) for x in np.linspace(16.95, 16.17, 9)]; m.tube(P, 0.052, 'rubber', 14)
    # the well: her sides inside, yellow, a smooth band at the top and her timbers under it
    IN = lambda x, z: at(x, z).y - 0.12
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.linspace(A_ + 0.02, 8.64, 40)
        m.sheet([[f((x, IN(x, zz), zz)) for zz in np.linspace(FLOOR, float(RZ(x)) - 0.04, 9)] for x in xs], 'yellow'); m.sheet([[f((x, IN(x, float(RZ(x)) - h) - d, float(RZ(x)) - h)) for h, d in ((0.03, 0.0), (0.03, 0.045), (0.19, 0.045), (0.195, 0.0))] for x in xs], 'yellow', smooth=False)
        for x in np.arange(0.45, 8.6, 0.24): m.sheet([[f((x + dx, IN(x, zz) - d, zz)) for dx, d in ((-0.03, 0), (-0.028, 0.035), (0.028, 0.035), (0.03, 0))] for zz in np.linspace(FLOOR, float(RZ(x)) - 0.19, 7)], 'yellow', smooth=False)
        c = [flip(p + V((0.12 if p.x < -0.05 else 0.09, 0, 0)), q) for p in stern(1.2)]
        m.sheet([[flip(p + V((0.13, -0.1 * min(1, p.y), 0)), q) for p in stern(zz)] for zz in (FLOOR, 1.0, 1.4, 1.75, 1.9)], 'yellow')
        # the mooring posts at her quarters, blue above the rail, waisted
        m.slab([f((-0.045, 1.52 + a, zz)) for a, zz in ((-0.1, 1.84), (-0.075, 1.93), (-0.075, 1.99), (-0.093, 2.05), (-0.093, 2.1), (0.093, 2.1), (0.093, 2.05), (0.075, 1.99), (0.075, 1.93), (0.1, 1.84))], (0.11, 0, 0), 'blue', 0.008); m.box((-0.04, 0.07), sorted((q * 1.42, q * 1.62)), (FLOOR, 1.85), 'yellow', 0.01)
    m.sheet([[(x, IN(x, FLOOR) * j if x > 0.2 else 1.95 * j, FLOOR) for j in np.linspace(-1, 1, 5)] for x in np.linspace(0.02, 8.64, 24)], 'floor')
    for y in (-0.94, 0.07, 1.02): m.slab([(0.0, y, 1.93), (0.075, y, 1.9), (0.12, y, 1.83), (0.13, y, 1.4), (0.13, y, FLOOR), (0.0, y, FLOOR)], (0, 0.16, 0), 'yellow', 0.008)
    m.turned([(-0.1, 0.035), (0.06, 0.035), (0.08, 0.03), (0.081, 0)], (0.02, 0.11, 1.93), (0.35, 0.5, 0.8), 'cream', 18)  # her stern light
    # benches, judged: down both sides and across the stern
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.linspace(0.62, 7.0, 20); b = lambda x: IN(x, 1.1) - 0.035; m.sheet([[f((x, b(x) - d, 1.09 + h)) for d, h in ((0, 0), (0.44, 0), (0.45, -0.01), (0.45, -0.045), (0.0, -0.045))] for x in xs], 'yellow', smooth=False)
        for x in np.linspace(0.8, 6.9, 7): m.box((x - 0.02, x + 0.02), sorted((q * (b(x) - 0.42), q * b(x))), (FLOOR, 1.05), 'yellow', 0.004)
    m.box((0.14, 0.58), (-1.75, 1.75), (1.045, 1.09), 'yellow', 0.01); [m.box((0.16, 0.54), (y - 0.02, y + 0.02), (FLOOR, 1.05), 'yellow', 0.004) for y in (-1.2, 0, 1.2)]
    foot = V((0.0, 0.17, 1.93)); ensign(m, foot, (-0.42, 0.0, 1.5), (0.95, 0.52), (-0.6, -0.1, -0.7))

W_ = Curve((8.65, 9.67, 10.88, 11.85, 12.26, 13.07, 13.4, 13.6), (1.8, 1.722, 1.652, 1.584, 1.533, 1.283, 1.2, 1.105)); wall_y = lambda x, z: float(W_(x)) + 0.127 * (2.67 - z)
def saloon(m):
    front = lambda x, y, z: V((x + 0.12 * (2.67 - z), y, z)); eave = lambda x, y: 2.915 + 0.055 * max(0, 1 - abs(y) / 1.1) * min(1, max(0, (x - 13.4) / 0.4))
    st = [(13.905, 0.0), (13.86, 0.42), (13.6, 1.105)] + [(x, None) for x in (13.44, 13.03, 12.87, 12.22, 11.9, 10.86, 10.7, 9.65, 9.42, 8.92, 8.65)]
    pt = lambda s, z: front(s[0], s[1], z) if s[1] is not None else V((s[0], wall_y(s[0], z), z))
    crown = lambda x, y, w: (eave(x, y) + 0.12 * max(0.0, 1 - (y / max(w, 0.05)) ** 2) * min(1, max(0.0, (13.7 - x) / 0.9)))
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f(pt(s, z)) for z in (float(RZ(s[0])) - 0.04, 2.3, 2.67, eave(s[0], 1.6 if s[1] is None else s[1]) - 0.045)] for s in st], 'white', smooth=False)
        def cap(s, d, h): p = pt(s, eave(s[0], 1.6 if s[1] is None else s[1])); c = V((p.x, 0, p.z)) if s[1] is None else V((p.x - 1, p.y - (0.9 if s[1] > 1 else 0.15 if s[1] else 0), p.z)); return f(p + (c - p).normalized() * d + V((0, 0, h)))
        m.sheet([[cap(s, d, h) for d, h in ((0, -0.045), (0.006, -0.02), (0.02, -0.004), (0.05, 0.004), (0.09, 0.01))] for s in st], 'white')
        # her windows, five to a side and one in each slant of the front
        for k in (((13.915, 0.544, 2.043), (13.711, 1.041, 2.038), (13.634, 0.988, 2.716), (13.826, 0.546, 2.723)),):
            a, b = pt(st[1], 2.3), pt(st[2], 2.3); g = [(lambda t, z: pt(st[1], z).lerp(pt(st[2], z), t))((p[1] - 0.42) / 0.685, p[2]) for p in k]; frame(m, [f(p) for p in (g if q > 0 else [g[1], g[0], g[3], g[2]])], 0.075)
        for i, (c, bar) in enumerate((((13.472, 13.081, 13.066, 13.399), None), ((12.846, 12.263, 12.258, 12.832), None), ((11.874, 10.888, 10.881, 11.848), 0.44), ((10.711, 9.684, 9.673, 10.673), 0.42), ((9.393, 8.971, 8.934, 9.368), None))):
            z0, z1 = ((2.02, 2.681), (2.04, 2.66), (2.008, 2.671), (1.992, 2.664), (1.993, 2.642))[i]; g = [V((x, wall_y(x, z), z)) for x, z in zip(c, (z0, z0, z1, z1))]; frame(m, [f(p) for p in (g if q > 0 else [g[1], g[0], g[3], g[2]])], 0.075, bar if q > 0 or not bar else 1 - bar)
            if i in (1, 4):  # these two open: hinged at the top, with catches at the foot
                n = V((0.1, 1, 0)); [m.box(sorted((f(g[0].lerp(g[1], t)).x - 0.02, f(g[0].lerp(g[1], t)).x + 0.02)), sorted((q * (g[0].lerp(g[1], t).y + 0.01), q * (g[0].lerp(g[1], t).y + 0.05))), (z0 + 0.0, z0 + 0.09), 'bright', 0.004) for t in (0.25, 0.75)]; [m.tube([f(g[3].lerp(g[2], t) + V((-0.03, 0.02, 0.045))), f(g[3].lerp(g[2], t) + V((0.03, 0.02, 0.045)))], 0.012, 'bright', 8) for t in (0.25, 0.75)]
        p = V((9.25, wall_y(9.25, 1.8), 1.8)); m.box((9.12, 9.38), sorted((q * (p.y - 0.01), q * (p.y + 0.012))), (1.765, 1.83), 'bar', 0.003)
    # roof: a pale blue top inside a white edge
    wid = lambda x: wall_y(min(x, 13.4), 2.9) - 0.055; edge = lambda y: float(np.interp(abs(y), (0, 0.42, 1.105), (13.85, 13.805, 13.545)))  # its front edge, just inside the rim
    rows = [[(x, wid(x) * j, crown(x, wid(x) * j, wid(x)) + 0.004) for j in np.linspace(-1, 1, 41)] for x in np.linspace(8.65, 13.35, 24)]
    for k in np.linspace(0.12, 1, 7): w = wid(13.4) * (1 - k) + 1.03 * k; ys = [w * j for j in np.linspace(-1, 1, 41)]; rows.append([(x, y, crown(x, y, w) + 0.006) for y in ys for x in (13.35 + k * (edge(y) - 13.35),)])
    m.sheet(rows, 'sky'); m.sheet([[(8.65, wall_y(8.65, z) * j, z if z < 2.9 else crown(8.65, wid(8.65) * j, wid(8.65))) for j in np.linspace(-1, 1, 11)] for z in (FLOOR, 1.7, 2.3, 2.8, 2.95)], 'white')
    # the door in the middle of her front, its window, hinges and handle
    d = lambda y, z, o=0.0: front(13.905 - 0.045 * abs(y) / 0.42 + o, y, z); ol = [(y * 0.69 + 0.02, z * 1.02 + 2.35) for y, z in rounded(1.0, 1.0, 0.16)]; m.slab([d(y, z, 0.0) for y, z in ol], (0.02, 0, 0), 'white', 0.004); m.tube([d(y * 1.02, z, 0.004) for y, z in ol + ol[:1]], 0.008, 'seam', 6)
    c = [d(y, z, 0.022) for y, z in ((-0.145, 2.098), (0.148, 2.098), (0.153, 2.602), (-0.142, 2.602))]; frame(m, c, 0.09); m.box((13.93, 13.97), (-0.26, -0.22), (2.52, 2.56), 'bright', 0.008); [m.box((13.9, 13.94), (0.36, 0.4), (z, z + 0.1), 'bright', 0.006) for z in (1.98, 2.6)]
    # lamps and a horn on the edge over it
    m.turned([(-0.1, 0.0), (-0.095, 0.05), (-0.06, 0.092), (0.0, 0.1), (0.06, 0.09), (0.09, 0.05), (0.095, 0)], (13.82, -0.47, 3.06), (0.9, 0, 0.35), 'cover', 22); m.turned([(-0.07, 0.03), (-0.05, 0.06), (0.05, 0.07), (0.055, 0.06), (0.045, 0)], (13.92, -0.27, 2.99), (1, 0.1, -0.1), 'dark', 20); m.tube([(13.82, -0.47, 2.96), (13.86, -0.45, 2.9), (13.9, -0.3, 2.92)], 0.014, 'bright', 8); m.turned([(-0.08, 0.02), (0, 0.025), (0.04, 0.045), (0.045, 0.04), (0.03, 0)], (13.94, -0.47, 2.85), (1, 0, -0.1), 'bright', 18)
    for x, y in ((12.9, 0.72), (11.25, 1.28), (9.9, 1.4), (12.9, -0.72), (11.25, -1.28)): z = crown(x, y, wid(x)); m.turned([(0, 0.05), (0.02, 0.05), (0.024, 0.025), (0.05, 0.025), (0.055, 0.05), (0.075, 0.04), (0.078, 0)], (x, y, z), (0, 0, 1), 'bright', 16)
    # the raft in its case, and the frame it is let down by to either side
    c = V((10.905, 0.03, 3.5)); r = 0.365; h = 0.62; z0 = 3.04
    m.turned([(-h, 0), (-h + 0.01, 0.16), (-h + 0.05, 0.25), (-h + 0.12, 0.32), (-h + 0.2, r - 0.01), (-0.35, r), (-0.34, r + 0.008), (-0.3, r + 0.008), (-0.29, r), (-0.02, r), (-0.01, r + 0.012), (0.01, r + 0.012), (0.02, r), (0.29, r), (0.3, r + 0.008), (0.34, r + 0.008), (0.35, r), (h - 0.2, r - 0.01), (h - 0.12, 0.32), (h - 0.05, 0.25), (h - 0.01, 0.16), (h, 0)], c, (1, 0, 0), 'tub', 48)
    loop = [(h + 0.012, 0.17), (h - 0.05, 0.27), (h - 0.2, r + 0.022), (-h + 0.2, r + 0.022), (-h + 0.05, 0.27), (-h - 0.012, 0.17), (-h - 0.012, -0.17), (-h + 0.05, -0.27), (-h + 0.2, -r - 0.022), (h - 0.2, -r - 0.022), (h - 0.05, -0.27), (h + 0.012, -0.17)]; m.slab([c + V((a, b, -0.015)) for a, b in loop], (0, 0, 0.03), 'tub', 0.005)
    for s in (0.2, -0.22): m.tube([c + V((s + 0.03 * math.sin(t), (r + 0.014) * math.cos(t), (r + 0.014) * math.sin(t))) for t in np.linspace(-1.1, math.pi + 1.1, 36)], 0.012, 'cream', 6)
    for s in (0.4, -0.4): m.slab([c + V((s, y, z)) for y, z in ((-0.36, -0.5), (-0.33, -0.17), (-0.27, -0.25), (-0.14, -0.345), (0, -0.37), (0.14, -0.345), (0.27, -0.25), (0.33, -0.17), (0.36, -0.5))], (0.04, 0, 0), 'white', 0.005)
    for q in (1, -1):
        A, B = (11.32, 0.245 * q, 3.97), (10.45, 0.245 * q, 3.97); a, b = V((11.35, 1.22 * q, z0 - 0.03)), V((10.5, 1.25 * q, z0 - 0.04)); m.rail([a, A, B, b], 0.027, 0.07); k = lambda t: [V(a).lerp(V(A), t), V(b).lerp(V(B), t)]
        m.tube(k(0.42), 0.02, 'white', 9); [m.turned([(0, 0.055), (0.012, 0.055), (0.016, 0.03)], p - V((0, 0, 0.01)), (0, 0, 1), 'white', 16) for p in (a, b)]; m.tube([V(a) + V((0, 0, 0.05)), V((11.33, 0.0, 3.13))], 0.02, 'white', 9); m.tube([V(b) + V((0, 0, 0.05)), V((10.47, 0.0, 3.13))], 0.02, 'white', 9)
        for e in (A, B): m.tube([V(e) - V((0, 0, 0.02)), V((e[0], 0.36 * q, 3.1))], 0.02, 'white', 9)

C1 = lambda z: V((10.101 + 0.516 * (z - 4.016), 0.385 + 0.12 * (z - 4.016), z)); C2 = lambda z: V((9.874 + 0.33 * (z - 3.986), 0.996 + 0.187 * (z - 3.986), z)); C3 = lambda z: V((7.56 - 0.2 * (z - 3.73), 0.996 + 0.187 * (z - 3.986), z))
def wheelhouse(m):
    n0 = len(m.parts); Z0, Z1 = 3.76, 4.85; low = lambda i, z: V(((9.95, 0.39), (9.665, 0.945), (7.6, 0.945))[i] + (z,))
    for q in (1, -1):
        f = lambda p: flip(p, q); o = lambda g: [f(p) for p in (g if q > 0 else [g[1], g[0], g[3], g[2]])]
        # the trunk under it, with its bands of blue and red, and the ledge between the two
        rows = lambda a, b: [[f(low(i, z)) for i in (0, 1, 2)] for z in (a, b)]; ring = lambda z: [f((low(0, z).x, 0, z))] + [f(low(i, z)) for i in (0, 1, 2)]
        for a, b, mat in ((2.95, 3.375, 'white'), (3.375, 3.495, 'band'), (3.495, 3.527, 'white'), (3.527, 3.56, 'blue'), (3.56, 3.64, 'white')): m.sheet([ring(a), ring(b)], mat, smooth=False)
        led = lambda i, d, z: (lambda p: p + V((d, d * 0.3, 0)) if i == 0 else p + V((d * 0.4, d, 0)) if i == 1 else p + V((-d * 0.3, d, 0)))(low(i, z)); m.sheet([[f((led(0, d, z).x, 0, z))] + [f(led(i, d, z)) for i in (0, 1, 2)] for d, z in ((0, 3.63), (0.055, 3.655), (0.07, 3.665), (0.07, 3.71), (0.055, 3.72), (0.03, 3.77), (0.0, 3.79))], 'white', smooth=False)
        # walls with their windows left open to look through
        a, b, c, d = C1(Z0), C2(Z0), C2(Z1), C1(Z1); wall(m, o([a, b, c, d]), o([V(p) for p in ((10.008, 0.572, 3.987), (9.9, 0.927, 3.986), (10.178, 1.046, 4.751), (10.395, 0.65, 4.74))]), 0.09)
        cut = [(9.41, 9.06), (8.2, 8.24)]; S = lambda x, z: V((x, C2(z).y, z)); L_ = [(C2(Z0), C2(Z1))] + [(S(9.12, Z0), S(9.11, Z1)), (S(8.23, Z0), S(8.25, Z1))] + [(C3(Z0), C3(Z1))]
        for (p, p1), (r, r1), c in zip(L_, L_[1:], (((9.602, 3.899), (9.219, 3.9), (9.204, 4.719), (9.911, 4.709)), ((9.026, 3.897), (8.355, 3.892), (8.37, 4.724), (9.023, 4.717)), ((8.105, 3.906), (7.645, 3.908), (7.634, 4.729), (8.128, 4.724)))): wall(m, o([p, r, r1, p1]), o([S(x, z) for x, z in c]), 0.09)
        # louvres, and two steps up her side
        for z in np.linspace(3.27, 3.51, 7): m.box((8.31, 8.6), sorted((q * 0.94, q * 0.953)), (z, z + 0.012), 'seam', 0.002)
        for x in (8.05, 7.66): m.box((x - 0.045, x + 0.045), sorted((q * 0.94, q * 1.0)), (3.36, 3.66), 'white', 0.01); m.box((x - 0.02, x + 0.02), sorted((q * 1.0, q * 1.006)), (3.42, 3.6), 'steel', 0.002)
        m.box((7.68, 8.03), sorted((q * 0.95, q * 1.03)), (3.33, 3.36), 'white', 0.006)
        # the long locker on the saloon roof beside it, open along its side
        m.box((8.28, 9.28), sorted((q * 0.93, q * 1.42)), (3.215, 3.25), 'white', 0.01); m.box((8.28, 9.28), sorted((q * 0.93, q * 1.42)), (3.05, 3.085), 'white', 0.01); m.box((8.3, 9.26), sorted((q * 0.93, q * 1.36)), (3.085, 3.215), 'gap', 0); [m.box((x, x + 0.02), sorted((q * 0.93, q * 1.42)), (3.05, 3.25), 'white', 0.004) for x in (8.28, 9.26)]; m.box((8.35, 9.2), sorted((q * 1.0, q * 1.36)), (2.98, 3.05), 'white', 0.006)
    wall(m, [flip(C1(Z0), -1), C1(Z0), C1(Z1), flip(C1(Z1), -1)], [(10.101, -0.303, 4.016), (10.101, 0.303, 4.016), (10.485, 0.402, 4.76), (10.485, -0.402, 4.76)], 0.09)
    # the back of it, judged: a door between two windows
    B = lambda y, z: V((C3(z).x, y, z)); w = lambda z: C3(z).y
    for s in (1, -1):
        g = [B(s * w(Z0), Z0), B(s * 0.33, Z0), B(s * 0.33, Z1), B(s * w(Z1), Z1)]; c = [B(s * 0.86, 3.95), B(s * 0.45, 3.95), B(s * 0.45, 4.7), B(s * 0.94, 4.7)]; g, c = (g, c) if s > 0 else ([g[1], g[0], g[3], g[2]], [c[1], c[0], c[3], c[2]]); wall(m, g, c, 0.08)
    wall(m, [B(0.33, 3.0), B(-0.33, 3.0), B(-0.33, Z1), B(0.33, Z1)], [B(0.22, 3.95), B(-0.22, 3.95), B(-0.22, 4.7), B(0.22, 4.7)], 0.08); m.sheet([[(7.6, y, z) for y in np.linspace(-0.945, 0.945, 5)] for z in (2.3, 3.76)], 'white')
    # inside it, judged: a floor, a shelf under the windows with a wheel, screens and a seat
    m.sheet([[(x, y, 3.2) for y in (-0.93, 0, 0.93)] for x in (7.62, 9.64)], 'floor'); m.slab([(9.95, -0.4, 3.82), (9.95, 0.4, 3.82), (9.7, 0.9, 3.82), (9.35, 0.9, 3.82), (9.35, -0.9, 3.82), (9.7, -0.9, 3.82)], (0, 0, 0.03), 'dark', 0.006); m.box((9.35, 9.38), (-0.9, 0.9), (3.2, 3.82), 'cream', 0.004)
    m.box((9.55, 9.62), (0.05, 0.42), (3.86, 4.12), 'dark', 0.012); m.box((9.55, 9.6), (-0.8, -0.5), (3.86, 4.06), 'dark', 0.012); c = V((9.27, -0.3, 3.75)); m.tube([c + V((0.06 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 31)], 0.014, 'wood', 8); [m.tube([c, c + V((0.06 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a)))], 0.009, 'wood', 6) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; m.tube([c, c + V((0.1, 0, -0.03))], 0.02, 'steel', 8)
    m.tube([(8.55, -0.3, 3.2), (8.55, -0.3, 3.65)], 0.04, 'steel', 12); m.box((8.34, 8.78), (-0.53, -0.07), (3.65, 3.76), 'dark', 0.03); m.box((8.3, 8.38), (-0.51, -0.09), (3.74, 4.2), 'dark', 0.03)
    # its roof, standing out all round, pale blue, with her name on the front
    lo = [V((10.633, 0.578, 4.878)), V((10.287, 1.218, 4.84)), V((7.152, 1.24, 4.858))]; hi = [V((10.576, 0.571, 5.053)), V((10.142, 1.135, 4.978)), V((7.187, 1.22, 4.93))]; full = lambda P: [V((P[0].x, 0, P[0].z))] + P + [V((P[2].x, 0, P[2].z))]
    for q in (1, -1):
        a, b = [[flip(p, q) for p in full(P)] for P in (lo, hi)]; m.sheet([a[1:], b[1:]], 'sky2', smooth=False); m.sheet([a[:2], b[:2]], 'white', smooth=False); inn = [V((p.x * 0.98 + 0.17, p.y * 0.55, 4.885)) for p in a]; m.sheet([a, inn], 'white', smooth=False)
        X = [10.576, 10.36, 10.142, 9.5, 8.8, 8.0, 7.187]; Y = lambda x: float(np.interp(x, (7.187, 10.142, 10.576), (1.22, 1.135, 0.571))); Z = lambda x: float(np.interp(x, (7.187, 10.142, 10.576), (4.93, 4.978, 5.053))); m.sheet([[flip((x, Y(x) * k, Z(x) + (0.03 if 7.2 < x < 10.5 else 0) * (1 - k * k)), q) for k in np.linspace(0, 1, 7)] for x in X], 'sky2')
    ro = V((10.633, 0, 4.878)).lerp(V((10.576, 0, 5.053)), 0.24); up = V((-0.057, 0, 0.175)); m.title([('SEAHORSE', 0, 1)], ro + V((0.0, -0.03, 0.0)), (0, 1, 0), up, 0.112, 'red2', SCHOLA, 1.02)
    # the mast: a hollow fin, flared at the foot, a shelf before it for the scanner
    F = Curve((4.96, 5.05, 5.2, 5.44, 5.88, 6.49), (8.5, 8.34, 8.12, 7.97, 7.81, 7.68)); A = Curve((4.96, 5.44, 5.88, 6.49), (7.73, 7.67, 7.55, 7.44)); T = Curve((4.96, 5.44, 6.49), (0.17, 0.13, 0.085)); zs = np.r_[4.94, 5.05, 5.12, 5.2, 5.32, 5.44, 5.65, 5.88, 6.2, 6.49]
    m.sheet([[((float(F(z)) + float(A(z))) / 2 + (float(F(z)) - float(A(z))) / 2 * math.cos(t), float(T(z)) * math.sin(t) * (1 - 0.35 * abs(math.cos(t)) ** 3), z) for t in np.linspace(0, 2 * math.pi, 27)] for z in np.maximum(zs, 4.96)], 'white')
    m.slab([(7.38, -0.11, 6.49), (7.38, 0.11, 6.49), (7.79, 0.09, 6.49), (7.79, -0.09, 6.49)], (0, 0, 0.018), 'white', 0.004); m.slab([(7.72, -0.2, 5.425), (7.72, 0.2, 5.425), (8.52, 0.12, 5.425), (8.52, -0.12, 5.425)], (0, 0, 0.02), 'white', 0.004)
    for y in (0.11, -0.13): m.slab([(8.5, y, 5.425), (8.0, y, 5.425), (8.12, y, 5.19), (8.38, y, 5.25)], (0, 0.02, 0), 'white', 0.004); m.turned([(-0.001, 0.045), (0.0, 0.0)], (8.31, y + (0.022 if y > 0 else -0.002), 5.34), (0, 1 if y > 0 else -1, 0), 'seam', 16)
    c = V((8.55, 0, 5.44)); m.turned([(0, 0.13), (0.02, 0.15), (0.13, 0.27), (0.17, 0.29), (0.2, 0.29), (0.25, 0.25), (0.275, 0.1), (0.29, 0.07), (0.33, 0.07)], c, (0, 0, 1), 'tub', 34); a, b = V((8.95, -0.5, 5.77)), V((8.09, 0.487, 5.77)); d = (b - a).normalized(); n = V((-d.y, d.x, 0)); m.slab([a + n * o + V((0, 0, z)) for o, z in ((0.05, 0.0), (0.062, 0.03), (0.055, 0.085), (0.03, 0.1), (-0.03, 0.1), (-0.055, 0.085), (-0.062, 0.03), (-0.05, 0.0))], b - a, 'tub', 0.006)
    m.title([('FURUNO', 0, 1)], a.lerp(b, 0.5) - n * 0.0605 + V((0, 0, 0.015)), d, (0, 0, 1), 0.07, 'blue', FONT, 0.68)
    # on the mast: the lantern, the whip and its post
    m.turned([(0, 0.05), (0.015, 0.06), (0.03, 0.05), (0.14, 0.05), (0.155, 0.062), (0.19, 0.055), (0.2, 0)], (7.63, 0, 6.505), (0, 0, 1), 'dark', 20); m.turned([(0.035, 0.052), (0.135, 0.052)], (7.63, 0, 6.505), (0, 0, 1), 'glow', 20)
    m.tube([(7.48, 0, 6.5), (7.48, 0, 6.87)], 0.02, 'white', 12); m.tube([(7.48, 0, 6.86), (7.48, 0, 6.97)], 0.032, 'dark', 14); m.tube([(7.48, 0, 6.97), (7.45, 0, 7.4), (7.35, 0, 8.0)], [0.009, 0.006, 0.003], 'whip', 8); m.box((7.42, 7.47), (-0.03, 0.03), (6.62, 6.75), 'white', 0.01)
    # on the roof: the searchlight, the horn, two aerials, a dome, a grab rail
    c = V((10.15, -0.47, 5.32)); m.turned([(-0.13, 0), (-0.125, 0.07), (-0.08, 0.115), (0.05, 0.128), (0.09, 0.132), (0.095, 0.12), (0.06, 0.115)], c, (1, 0.05, 0.05), 'dark', 28); m.turned([(0.06, 0.116), (0.065, 0)], c, (1, 0.05, 0.05), 'lens', 24); m.tube([c + V((0, 0.145, 0.03)), c + V((0, 0.14, -0.08)), c + V((0, 0.08, -0.18)), c + V((0, 0, -0.215)), c + V((0, -0.08, -0.18)), c + V((0, -0.14, -0.08)), c + V((0, -0.145, 0.03))], 0.011, 'dark', 8); m.turned([(0, 0.07), (0.05, 0.05), (0.08, 0.02)], c - V((0, 0, 0.29)), (0, 0, 1), 'dark', 16)
    m.turned([(-0.3, 0.03), (-0.1, 0.03), (0.0, 0.05), (0.05, 0.1), (0.06, 0.1), (0.04, 0.06), (0.0, 0)], (8.45, -0.31, 5.157), (1, 0, 0), 'tub', 22); m.box((8.2, 8.26), (-0.34, -0.28), (4.97, 5.14), 'white', 0.006)
    m.tube([(10.48, 0.5, 5.05), (9.89, 0.48, 6.26)], [0.012, 0.006], 'cream', 8); m.tube([(7.24, -1.0, 4.95), (7.44, -0.96, 5.5)], 0.011, 'dark', 8); m.tube([(7.44, -0.96, 5.5), (7.49, -0.95, 5.65)], 0.02, 'white', 10)
    m.turned([(0, 0.05), (0.01, 0.035), (0.05, 0.03), (0.055, 0.045), (0.08, 0.035), (0.1, 0)], (7.43, 0.7, 4.95), (0, 0, 1), 'white', 16); m.turned([(0, 0.07), (0.03, 0.06), (0.045, 0)], (7.75, 0.7, 4.95), (0, 0, 1), 'white', 18); m.rail([(9.6, 0.6, 4.98), (9.57, 0.6, 5.04), (9.12, 0.6, 5.03), (9.09, 0.6, 4.97)], 0.012, 0.03)
    for y in (0.0, 0.8, -0.8):  # her wipers
        p, d = (V((10.38, 0.27, 4.63)), V((-0.25, -0.12, -0.48))) if y == 0 else (flip((10.23, 0.83, 4.72), 1 if y > 0 else -1), flip((-0.2, 0.06, -0.55), 1 if y > 0 else -1)); p = p + V((0.03, y * 0.03, 0)); m.tube([p, p + d], 0.007, 'dark', 6); m.beam(p + d * 0.45, p + d * 1.12, 0.018, 0.012, 'dark')

def house(m):  # the after house, the deck on top of it, and the way down
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f((x, 0.96, z)) for z in (FLOOR, 1.4, 2.095)] for x in (8.65, 7, 5.41)], 'white'); m.sheet([[f((x, y, z)) for y, z in ((0.96, 2.09), (1.165, 2.295), (1.17, 2.305), (1.17, 2.35), (1.16, 2.355))] for x in (7.66, 5.2)], 'white', smooth=False); m.sheet([[f((7.66, 0.96, 2.09)), f((7.66, 0.96, 2.35))], [f((7.66, 1.165, 2.295)), f((7.66, 1.17, 2.35))]], 'white')
        for x in (7.09, 5.745):  # the oval lights, each with its three clips
            e = lambda a, k=1.0: f((x + 0.075 * k * math.cos(a), 0.968, 1.955 + 0.095 * k * math.sin(a))); t = np.linspace(0, 2 * math.pi, 25); m.slab([e(a) for a in t[:-1]], (0, 0.002 * q, 0), 'gap', 0); m.tube([e(a, 1.08) for a in t], 0.009, 'dark', 6); [m.box((x + dx - 0.02, x + dx + 0.02), sorted((q * 0.96, q * 0.985)), (1.955 + dz - 0.02, 1.955 + dz + 0.02), 'dark', 0.004) for dx, dz in ((-0.13, -0.12), (0.13, -0.12), (0, 0.17))]
        # rails round the deck, lifebuoys hung on them
        for z, x in ((3.36, 5.3), (3.07, 5.25), (2.8, 5.25), (2.53, 5.25)): m.tube([f((7.68, 1.16, z)), f((x, 1.16, z))], 0.021 if z > 3.3 else 0.016, 'white', 10)
        for x in (7.68, 6.71, 5.92, 5.61): m.tube([f((x, 1.16, 2.34)), f((x, 1.16, 3.36))], 0.019, 'white', 10)
        lifebuoy(m, f((7.17, 1.235, 2.93)), 0.4, (0, q, 0), 0.29); lifebuoy(m, (7.53 - 0.0, 0.42 * q, 3.12), 0.2, (-1, 0, 0.12), 0.29)
        # the upright with rungs between the saloon and the after deck, by which they climb to the wheelhouse
        for x, y in ((7.75, 1.1), (7.61, 1.03)): m.tube([f((x, y, 1.66)), f((x, y, 3.53))], 0.017, 'white', 10)
        for z in np.arange(1.85, 3.5, 0.24): m.tube([f((7.8, 1.125, z)), f((7.56, 1.0, z))], 0.011, 'white', 8)
    m.sheet([[(5.41, y, z) for y in (-0.96, 0, 0.96)] for z in (FLOOR, 2.095)], 'white'); m.sheet([[(x, y, z) for y in (-1.165, 0, 1.165)] for x, z in ((5.41, 2.09), (5.205, 2.295), (5.2, 2.305), (5.2, 2.35), (5.21, 2.355))], 'white', smooth=False); m.sheet([[(x, y, 2.355) for y in (-1.16, 0, 1.16)] for x in (7.66, 5.21)], 'rusty')
    m.slab([(5.4, y - 0.25, z + 1.42) for y, z in rounded(0.62, 1.4, 0.1)], (-0.02, 0, 0), 'white', 0.004); m.tube([(5.385, y - 0.25, z + 1.42) for y, z in rounded(0.64, 1.42, 0.11) + rounded(0.64, 1.42, 0.11)[:1]], 0.007, 'seam', 6); m.box((5.35, 5.385), (0.0, 0.03), (1.4, 1.5), 'bright', 0.006)
    # stairs down into the well, judged but for their rails
    for y in (0.36, 0.98): m.beam((5.2, y, 2.33), (4.25, y, FLOOR), 0.03, 0.09, 'white', up=(0, 0, 1)); m.rail([(5.61, y, 3.36), (5.3, y, 3.05), (5.08, y, 2.74), (4.1, y, 1.66), (4.06, y, FLOOR)], 0.02, 0.08)
    for k in np.linspace(0.12, 0.9, 7): x, z = 5.2 - 0.95 * k, 2.33 - 1.67 * k; m.box((x - 0.1, x + 0.1), (0.38, 0.96), (z - 0.015, z + 0.015), 'white', 0.005)
    for y in (-0.36, 0.36): m.tube([(5.25, y, 2.35), (5.25, y, 3.36)], 0.019, 'white', 10)
    for z in (3.36, 3.07, 2.8, 2.53): m.tube([(5.25, -1.16, z), (5.25, 0.36, z)], 0.016, 'white', 9)
    # the gas bottle on its stand, an orange float, a long rusty chest
    c = V((6.49, 0.98, 2.76)); m.turned([(0, 0.1), (0.01, 0.125), (0.22, 0.125), (0.27, 0.09), (0.285, 0.055), (0.38, 0.055), (0.385, 0)], c, (0, 0, 1), 'yellow2', 26); m.box((6.2, 6.72), (0.72, 1.12), (2.7, 2.755), 'brown', 0.008); [m.box((x, x + 0.05), (y, y + 0.05), (2.35, 2.7), 'brown', 0.006) for x in (6.2, 6.67) for y in (0.72, 1.07)]
    G.ball(m, V((5.85, -0.85, 3.12)), 0.19, (0.1, 0, 1), 'orange')

def boat():
    m = Vessel('seahorse'); hull(m); side(m); decks(m); saloon(m); wheelhouse(m); house(m); return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    return {**G.looks(), 'hull': g((0.55, 0.013, 0.012), 0.25, 0.1, 0.05, (0.4, 0.2, 0.18), 0.22), 'white': g((0.8, 0.81, 0.8), 0.25, 0.1, 0.03, (0.45, 0.42, 0.36), 0.26), 'blue': g((0.02, 0.17, 0.5), 0.25, 0.14, 0.05, (0.3, 0.36, 0.42), 0.35), 'rubber': g((0.022, 0.023, 0.026), 0.4, 0.25, 0.1, (0.12, 0.12, 0.12), 0.6), 'scuffed': flat((0.12, 0.125, 0.14), 0.7), 'foul': g((0.012, 0.016, 0.075), 0.3, 0.3, 0.1, (0.05, 0.05, 0.08), 0.6), 'sky': g((0.6, 0.7, 0.76), 0.2, 0.15, 0.04, (0.45, 0.45, 0.42), 0.45), 'sky2': g((0.52, 0.68, 0.76), 0.2, 0.1, 0.03, (0.45, 0.45, 0.42), 0.35),
        'band': g((0.62, 0.02, 0.025), 0.2, 0.08, 0.02, rough=0.3), 'yellow': g((0.68, 0.46, 0.13), 0.25, 0.18, 0.05, (0.4, 0.32, 0.2), 0.4), 'yellow2': g((0.75, 0.5, 0.02), 0.2, 0.2, 0.05, rough=0.4), 'deck': g((0.4, 0.42, 0.42), 0.5, 0.3, 0.08, (0.3, 0.28, 0.24), 0.75), 'floor': g((0.36, 0.36, 0.34), 0.5, 0.35, 0.1, (0.25, 0.22, 0.18), 0.8), 'ears': g((0.12, 0.34, 0.29), 0.35, 0.3, 0.1, (0.2, 0.18, 0.12), 0.55), 'bare': g((0.42, 0.4, 0.36), 0.6, 0.3, 0.1, rough=0.8), 'seam': flat((0.1, 0.1, 0.1), 0.6), 'gap': flat((0.012, 0.012, 0.014), 0.9), 'cover': flat((0.05, 0.3, 0.72), 0.6), 'lens': flat((0.09, 0.14, 0.15), 0.1), 'rusty': g((0.4, 0.16, 0.09), 0.5, 0.4, 0.2, (0.25, 0.12, 0.06), 0.75), 'brown': g((0.3, 0.1, 0.04), 0.4, 0.35, 0.15, (0.15, 0.08, 0.05), 0.7), 'bright': lambda p: ((0.6, 0.6, 0.6), 0.25, 1.0, 0.0), 'red2': flat((0.4, 0.015, 0.03), 0.45)}

# where each photograph was taken from (Simplon's 2963, 2967, 2931, 2953 of 22 July 2008 and 09-GH-01): eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (118.683, 45.496, 4.466, 10.374, 0.548, 3.688, 9.4537, 770.0, 512.0, -0.0196), (300, 90, 1360, 890)),
    ('B', (125.104, 38.894, 4.492, 9.562, 0.293, 4.441, 9.3387, 770.0, 512.0, -0.0093), (380, 180, 1220, 960)),
    ('D', (113.054, 43.373, 4.472, 10.031, 1.183, 3.353, 9.3795, 770.0, 512.0, -0.0198), (230, 130, 1260, 900)),
    ('F', (70.904, 69.326, 4.173, 9.195, 1.452, 5.382, 8.8282, 770.0, 512.0, -0.0068), (170, 380, 1300, 940)),
    ('G', (42.335, 12.388, 3.061, 33.606, 8.7, 3.059, 8.0865, 770.0, 512.0, -0.0173), (480, 240, 1330, 870)))
LOOKS = (('nose', (26, -12, 6), (11.5, 0, 1.9), 45), ('aft', (-9, 9, 6.5), (6, 0, 1.8), 42), ('well', (-2.5, -1.2, 4.6), (4.5, 0, 1.2), 28), ('house', (3.5, 7.5, 4.5), (7.6, 0, 2.6), 40), ('fore', (19, 6, 5.5), (13, 0, 2.4), 45), ('high', (15, 5, 8), (9.5, 0, 4.2), 40))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-8.84, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
