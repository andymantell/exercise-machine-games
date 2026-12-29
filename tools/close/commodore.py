# Commodore with the brown wheelhouse, as she was at St Martin's in the 1990s. From four photographs solved together, her two sides alike: PUDDI_018 (1994, port), PUDDI_201 and DPEARCE_029 (starboard) at cornishmemory.com, and one of July 2010 at Falmouth (port), where
# only her stem is another colour. They agree to about a pixel, which on boats so small in the picture is 2 to 5 cm along her and up. Seen only from the side and ahead, she is known across less well (10 cm or more).
# Her size is a judgement: 12.5 m, between what the gigs beside her allow (11 to 14 m), the usual size of a radar dome, and the height of the people aboard. Judged too: her beam, everything under water, the floor, benches and what is inside the wheelhouse. x runs from the stern to the bow, y to port; 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve, CubicSpline
from vessel import *
import looks as L, goldenspray as G
flip = lambda p, q: V((p[0], p[1] * q, p[2])); A_, END = 0.05, 12.37; clip = lambda x: min(END, max(A_, x))
E7 = lambda a, b, v: (lambda c: (lambda x: float(c(min(b, max(a, x))))))(CubicSpline(np.linspace(a, b, 7), v))
PY = Curve((0.05, 1.0, 2.1, 4.16, 6.22, 7.9, 8.5, 9.3, 10.33, 11.2, 11.9, 12.37), (1.31, 1.6, 1.745, 1.78, 1.69, 1.5, 1.395, 1.2, 0.89, 0.53, 0.2, 0.05)); PZ = E7(0.05, 12.39, (0.605, 0.552, 0.582, 0.645, 0.75, 0.885, 1.075))  # her red strake
CZ = Curve((0.05, 1.06, 2.07, 3.09, 4.11, 5.13, 6.15, 7.94, 8.2), (0.805, 0.755, 0.745, 0.76, 0.79, 0.822, 0.86, 0.935, 0.945)); BZ = Curve((7.9, 8.2, 9.145, 10.2, 11.25, 12.37), (1.085, 1.11, 1.19, 1.27, 1.375, 1.485))  # the top of her white: along the well, and along the raised fore part
LZ = E7(0.1, 8.4, (0.262, 0.228, 0.22, 0.233, 0.248, 0.287, 0.345)); STEP = lambda x: (7.95, 8.16)[x]  # her low rub, and where the bulwark steps up
WY = Curve((0.05, 1.0, 2.1, 4.16, 6.22, 7.9, 9.3, 10.33, 11.2, 11.9, 12.37), (1.2, 1.49, 1.62, 1.66, 1.56, 1.34, 1.02, 0.7, 0.38, 0.14, 0.05)); BELLY = Curve((0, 1.3, 3.4, 6, 8.5, 10, 11, 11.7, 12.05, 12.37), (-0.2, -0.36, -0.55, -0.63, -0.6, -0.54, -0.47, -0.36, -0.24, -0.05))
def top(x):  # where her side stops: the well's bulwark, a hollow curve up, then the raised part
    if x <= STEP(0): return float(CZ(x))
    if x >= STEP(1): return float(BZ(x))
    t = (x - STEP(0)) / (STEP(1) - STEP(0)); a, b = float(CZ(STEP(0))), float(BZ(STEP(1))); return a + (b - a) * (1 - math.sqrt(max(0, 1 - t * t)))
def at(x, z):  # her side at a height
    x = clip(x); k = float(BELLY(x)); w, p, zp = float(WY(x)), float(PY(x)), float(PZ(x)); u = np.interp(x, (0, 2.6, 6.8, 10.3, 12.37), (0.7, 0.84, 0.88, 0.72, 0.6)); t = float(BZ(max(x, 8.2))) if x > 7.9 else zp + 0.4; y1 = p + (0.03 if x < 11 else 0.03 + 0.03 * math.sin((x - 11) / 1.28 * math.pi))
    pts = [(k, 0.045), (k * 0.6, w * u * 0.8), (min(-0.06, k * 0.2), w * (0.35 + 0.65 * u) if k < -0.3 else w * 0.9), (0.03, w), (zp * 0.5, w + (p - w) * 0.62), (zp, p), (t + 0.15, y1)]; zs, ys = zip(*sorted(pts)); return V((x, max(0.045, float(Curve(zs, ys)(min(max(z, k), zs[-1])))), z))
XS = np.unique(np.r_[np.linspace(A_, 7.95, 38), np.linspace(7.95, 8.16, 14), np.linspace(8.16, 9.3, 7), 9.3 + (END - 9.3) * (1 - (1 - np.linspace(0, 1, 34)[1:]) ** 1.4)])
lean = lambda z: 0.045 - 0.115 * max(-0.3, min(1.0, z)); RX, RY_ = 0.14, 0.36; BULGE = 0.07
def corner(y0, n=9): return [(A_ - RX * math.sin(t), y0 - RY_ * (1 - math.cos(t)), V((-RY_ * math.sin(t), RX * math.cos(t), 0)).normalized()) for t in np.linspace(0, math.pi / 2, n)]  # round her quarter
def stern(z, n=9): y0 = at(A_, z).y; c = corner(y0, n); w = c[-1][1]; return [V((x + lean(z), y, z)) for x, y, _ in c] + [V((A_ - RX - BULGE * (1 - k * k) + lean(z), w * k, z)) for k in np.linspace(1, 0, 8)[1:]]
def out(x, z): a, b = at(x - 0.05, z), at(x + 0.05, z); d = (b - a).normalized(); return V((-d.y, d.x, 0))
def line(xs, z, stern_=True):  # along her side, from the middle of the stern forward, with the way out
    P = []
    if stern_:
        z0 = z(A_); y0 = at(A_, z0).y; c = corner(y0); w = c[-1][1]; P = [(V((A_ - RX - BULGE * (1 - k * k) + lean(z0), w * k, z0)), V((-1, 0.1 * k, 0)).normalized()) for k in np.linspace(0, 1, 9)[:-1]] + [(V((x + lean(z0), y, z0)), n) for x, y, n in c[::-1][:-1]]
    return P + [(at(x, z(x)) + V((lean(z(x)) * max(0, 1 - (x - A_) / 0.8), 0, 0)), out(x, z(x))) for x in xs]
def run(m, P, prof, mat, smooth=True, ends=True, taper=None):  # a moulding along such a line
    for q in (1, -1):
        g = [[flip(p + n * max(o * (taper(p.x) if taper else 1), -p.y + 0.01 if o < 0 and p.x > 6 else -9) + V((0, 0, h * (1 if not taper else 0.4 + 0.6 * taper(p.x)))) if o < 0 else p + n * o * (taper(p.x) if taper else 1) + V((0, 0, h * (1 if not taper else 0.4 + 0.6 * taper(p.x)))), q) for o, h in prof] for p, n in P]; m.sheet(g, mat, smooth=smooth)
        for i in ((0, -1) if ends else ()): m.sheet([[g[i][j], g[i][-1 - j]] for j in range(len(prof) // 2 + 1) if j < len(prof) - 1 - j], mat, smooth=False)
half = lambda r, h, n=9: [(r * max(0, math.cos(t)) - (0.01 if abs(t) > 1.5 else 0), h * math.sin(t)) for t in np.linspace(-1.65, 1.65, n)]

def hull(m):
    for q in (1, -1):
        f = lambda p: flip(p, q); pt = lambda x, z: at(x, z) + V((lean(z) * max(0, 1 - (x - A_) / 0.8), 0, 0))
        for a, b, n, mat in ((lambda x: float(BELLY(x)), lambda x: max(float(BELLY(x)), 0.02), 14, 'boot'), (lambda x: max(float(BELLY(x)), 0.02), PZ, 14, 'hull'), (PZ, top, 7, 'white')):
            m.sheet([[f(pt(x, float(a(x)) + (float(b(x)) - float(a(x))) * k)) for k in np.linspace(0, 1, n)] for x in XS], mat, flip=q > 0)
        zs = np.r_[np.linspace(-0.2, 0.02, 6), np.linspace(0.02, 0.605, 10)[1:], np.linspace(0.605, 0.805, 4)[1:]]
        for i0, i1, mat in ((0, 6, 'boot'), (5, 15, 'hull'), (14, 18, 'white')): m.sheet([[f(p) for p in stern(z)] for z in zs[i0:i1]], mat)
        # the white strip down each corner of her stern
        strip = [[f(at(x, z) + V((lean(z), 0, 0)) + V((0, d, 0))) for x, d in ((0.17, 0.0), (0.165, 0.02), (0.07, 0.02), (0.06, 0.0))] for z in np.linspace(0.04, 0.79, 12)]; m.sheet(strip, 'white', smooth=False)
        for i in (0, -1): m.sheet([[strip[i][0], strip[i][3]], [strip[i][1], strip[i][2]]], 'white', smooth=False)
        # inside of the bulwark round the well and across the stern
        inn = lambda x, z: V((x, max(0.05, at(x, z).y - 0.07), z)); xs = np.linspace(0.25, 8.12, 50)
        m.sheet([[f(inn(x, F_ - 0.02 + (float(CZ(min(x, 8.2))) - F_ + 0.03) * k)) for k in np.linspace(0, 1, 6)] for x in xs], 'inner')
        m.sheet([[f(p + V((0.075, -0.0 if k > 9 else -0.05, 0))) for k, p in enumerate(stern(z))] for z in np.linspace(F_, 0.81, 5)], 'inner')
        for x in np.linspace(1.2, 7.7, 12): m.sheet([[f(inn(x + d, z) + V((0, o, 0))) for d, o in ((-0.032, 0.01), (-0.032, -0.045), (0.032, -0.045), (0.032, 0.01))] for z in np.linspace(F_, float(CZ(x)) - 0.02, 4)], 'inner', smooth=False)  # her frames, judged
    # the rubbing strake, the low rub that dies away under her wheelhouse, the capping of the well
    run(m, line([x for x in XS if x > 0.1] , lambda x: float(PZ(x)) - 0.005), half(0.036, 0.036), 'stripe', ends=False)
    run(m, line(np.linspace(0.1, 8.42, 80), LZ), half(0.045, 0.036), 'hull', ends=False, taper=lambda x: min(1, max(0.02, (8.43 - x) / 0.6)))
    run(m, line(np.r_[np.linspace(0.06, 7.94, 46), np.linspace(7.96, 8.13, 9)], lambda x: top(x)), [(0.0, -0.006), (0.012, 0.0), (0.014, 0.024), (0.004, 0.032), (-0.02, 0.034)], 'white', ends=False)
    run(m, line(np.linspace(0.06, 8.12, 46), lambda x: float(CZ(x))), [(-0.02, 0.0335), (-0.085, 0.036), (-0.1, 0.03), (-0.1, -0.03), (-0.07, -0.032)], 'dark2', ends=False)
    # the deep brown rail along the fore part, its after end rounded off
    fore = line(np.r_[np.linspace(8.02, 9.3, 9), XS[XS > 9.35]], lambda x: float(BZ(x)), False); run(m, fore, [(-0.02, -0.004), (0.03, -0.004), (0.042, 0.01), (0.042, 0.07), (0.03, 0.085), (-0.08, 0.088), (-0.09, 0.076), (-0.09, 0.0)], 'rail')
    # stem: white, with a rounded head standing above the rail
    face = [(12.41, 1.735), (12.46, 1.71), (12.48, 1.65), (12.46, 1.05), (12.43, 0.3), (12.41, 0.02), (12.36, -0.17), (12.2, -0.36), (11.85, -0.53), (11.2, -0.65), (9.8, -0.74), (6.8, -0.8), (1.1, -0.84)]; back = [(12.29, 1.68), (12.27, 1.62), (12.26, 1.56), (12.23, 1.05), (12.23, 0.3), (12.23, 0.02), (12.18, -0.1), (12.0, -0.23), (11.65, -0.35), (11.05, -0.45), (9.7, -0.53), (6.8, -0.59), (1.2, -0.3)]
    for i0, i1, mat in ((0, 6, 'white'), (5, 13, 'boot')):
        g = [[V((b[0], q * 0.055, b[1])) if e else V((a[0] - d, q * w, a[1])) for e, d, w, q in ((1, 0, 0, 1), (0, 0.05, 0.058, 1), (0, 0.012, 0.045, 1), (0, 0, 0.028, 1), (0, 0, 0.028, -1), (0, 0.012, 0.045, -1), (0, 0.05, 0.058, -1), (1, 0, 0, -1))] for a, b in list(zip(face, back))[i0:i1]]; m.sheet(g, mat, smooth=False)
        if not i0: m.sheet([[g[0][0], g[0][7]], [g[0][1], g[0][6]], [g[0][3], g[0][4]]], mat, smooth=False); m.sheet([[r[0], r[7]] for r in g[:4]], mat, smooth=False)
    for i in range(3): m.turned([(0, 0.016), (0.006, 0.014), (0.008, 0)], (12.35, 0.056, 0.4 + 0.45 * i), (0, 1, 0), 'galv', 10); m.turned([(0, 0.016), (0.006, 0.014), (0.008, 0)], (12.35, -0.056, 0.4 + 0.45 * i), (0, -1, 0), 'galv', 10)
    # under water, judged: heel, rudder, screw
    m.sheet([[V((x, y, z)) for y in (0.055, -0.055)] for x, z in ((1.2, -0.3), (1.1, -0.84))], 'boot'); m.slab([(0.35, 0.025, -0.05), (0.87, 0.025, -0.24), (0.87, 0.025, -0.84), (0.3, 0.025, -0.84)], (0, -0.05, 0), 'boot', 0.008)
    m.tube([(2.1, 0, -0.52), (1.12, 0, -0.52)], 0.05, 'boot', 14); m.turned([(-0.06, 0.04), (0, 0.055), (0.06, 0.05), (0.1, 0)], (1.06, 0, -0.52), (-1, 0, 0), 'bronze', 14)
    for i in range(3): a = i * math.pi * 2 / 3 + 0.4; m.slab([V((1.06 + 0.045 * s, 0, -0.52)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.05, 0.02), (-1, 0.17, 0.1), (0, 0.26, 0.03), (1, 0.17, 0.1), (1, 0.05, 0.02))], (0.01, 0, 0), 'bronze', 0.003)

F_ = 0.24; IN = lambda x, z: max(0.02, at(x, z).y - 0.075); DZ = lambda x, y=0.0: float(BZ(max(x, 8.1))) + 0.06 + 0.05 * (1 - min(1, abs(y) / max(0.2, IN(x, 1.15))) ** 2)
def decks(m):
    J = np.linspace(-1, 1, 17); xs = np.linspace(10.42, 12.2, 26); w = lambda x: IN(x, float(BZ(max(8.1, x)))) + 0.02; m.sheet([[(x, w(x) * j, DZ(x, w(x) * j)) for j in J] for x in xs], 'deck')
    for q in (1, -1): f = lambda p: flip(p, q); m.sheet([[f((x, y, DZ(x, y))) for y in np.linspace(w(x), min(w(x) - 0.02, wall_y(x, 1.45) - 0.03) if x < 10.17 else FX(x), 4)] for x in np.linspace(8.2, 10.56, 22)], 'deck')
    m.sheet([[(x, IN(x, F_) * j, F_) for j in np.linspace(-1, 1, 5)] for x in np.linspace(0.12, 10.45, 34)], 'floor')
    for x in np.linspace(1.2, 10.4, 48): m.sheet([[(x + d, IN(x, F_) * j, F_ + 0.001) for d in (-0.003, 0.003)] for j in (-0.99, 0, 0.99)], 'gap', smooth=False)
    # benches down both sides, high against the bulwark, and a back to back one down the middle: judged from how high the people sit
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.linspace(1.2, 7.7, 24); t = 0.65
        for i in range(4): m.sheet([[f((x, IN(x, 0.62) - 0.01 - 0.105 * i - d, h)) for d, h in ((0.0, t - 0.03), (0.0, t), (0.097, t), (0.097, t - 0.03), (0.0, t - 0.03))] for x in xs], 'bench', smooth=False)
        for x in np.linspace(1.35, 7.55, 8): y = IN(x, 0.62) - 0.36; m.box((x - 0.022, x + 0.022), sorted((q * (y - 0.022), q * (y + 0.022))), (F_, t - 0.03), 'bench', 0.004); m.box((x - 0.022, x + 0.022), sorted((q * y, q * (y + 0.36))), (t - 0.075, t - 0.031), 'bench', 0.004)
        for i in range(4): y = 0.06 + 0.1 * i; m.box((3.2, 7.0), sorted((q * y, q * (y + 0.092))), (t - 0.03, t), 'bench', 0.006)
        for x in (3.35, 4.5, 5.7, 6.85): m.box((x - 0.022, x + 0.022), sorted((q * 0.33, q * 0.375)), (F_, t - 0.03), 'bench', 0.004); m.box((x - 0.022, x + 0.022), sorted((0, q * 0.4)), (t - 0.075, t - 0.031), 'bench', 0.004)
        # brown bollards at her quarters
        m.box((0.73, 0.84), sorted((q * 0.85, q * 0.96)), (0.4, 1.0), 'dark2', 0.014); m.tube([(0.785, q * 0.77, 0.92), (0.785, q * 1.04, 0.92)], 0.014, 'galv', 10); c = V((0.785, q * 0.905, 0.81)); [m.tube([c + V((math.cos(a) * 0.085, math.sin(a) * 0.085, 0.024 * i + 0.01 * math.sin(a * 2 + i))) for a in np.linspace(0, 2 * math.pi, 15)], 0.011, 'line', 6) for i in range(3)]
        # the slope of the step at the end of the raised part, seen from inside
        m.sheet([[f((8.12, y, F_ + (DZ(8.2, y) - 0.01 - F_) * k)) for y in np.linspace(IN(8.12, F_ + 0.87 * k), wall_y(8.2, 1.35) - 0.03, 4)] for k in np.linspace(0, 1, 6)], 'inner', smooth=False); m.sheet([[f((x, y, DZ(8.2, y) - 0.002)) for y in np.linspace(IN(8.12, 0.8), wall_y(8.2, 1.35) - 0.03, 4)] for x in (8.11, 8.21)], 'deck')
    # the after deck, brown, at the level of her capping, and on it a long box across her on two feet
    dz = lambda y: 0.765 + 0.04 * (1 - y * y / 2); e = lambda x, j: (lambda yy: V((x, yy, dz(yy))))((IN(max(A_, x), 0.78) - 0.03 if x > 0.12 else 0.9) * j); half_ = [(p.y, p.x + 0.045) for p in stern(0.78)][::-1]; edge_ = lambda y: float(np.interp(abs(y), [a for a, _ in half_], [b for _, b in half_])); ys = np.linspace(-half_[-1][0] + 0.03, half_[-1][0] - 0.03, 41); m.sheet([[(lambda x: (lambda w: V((x, w, dz(w) - 0.004)))(yy * (IN(max(A_, x), 0.78) + 0.045) / half_[-1][0] if x > A_ else yy))(edge_(yy) + (1.0 - edge_(yy)) * k) for yy in ys] for k in np.linspace(0, 1, 10)], 'dark2'); m.sheet([[e(1.0, j) + V((0, 0, -h)) for j in J] for h in (0, 0.06)], 'dark2', smooth=False); n = 15
    for i in range(n): a, b = -1 + 2 * i / n, -1 + 2 * (i + 1) / n; m.sheet([[V((0.97 - d, e(0.98, j).y, z)) for j, d in ((a, 0.012), (a + 0.01, 0), (b - 0.01, 0), (b, 0.012))] for z in (F_, 0.745)], 'inner', smooth=False)
    m.box((0.12, 0.5), (-0.78, 0.78), (0.96, 1.15), 'box', 0.012); m.box((0.095, 0.525), (-0.81, 0.81), (1.15, 1.178), 'boxlid', 0.01); [m.box((x - 0.035, x + 0.035), (y - 0.045, y + 0.045), (0.77, 1.01), 'dark2', 0.008) for x in (0.2, 0.42) for y in (-0.65, 0.65)]
    # foredeck: a square brown post with a pin through it, a cleat, a coil of rope
    p = V((11.29, 0, DZ(11.29))); m.box((11.22, 11.36), (-0.07, 0.07), (p.z - 0.05, 1.765), 'dark2', 0.018); m.tube([(11.29, -0.17, p.z + 0.19), (11.29, 0.17, p.z + 0.19)], 0.015, 'galv', 10)
    for i in range(4): m.tube([V((11.29, 0, p.z + 0.04 + 0.025 * i)) + V((math.cos(a) * 0.125, math.sin(a) * 0.125, 0.012 * math.sin(a + i))) for a in np.linspace(0, 2 * math.pi, 17)], 0.013, 'line', 7)
    for c, r, k in (((10.95, 0.08, 0.02), 0.24, 5), ((10.97, 0.06, 0.1), 0.21, 4), ((10.94, 0.09, 0.16), 0.17, 3)): coil(m, V((c[0], c[1], DZ(10.95) + c[2])), r, k, (0.05, 0.04, 1), 0.8, 'line')
    m.tube([(11.29, 0.12, p.z + 0.1), (11.75, 0.11, p.z + 0.06), (12.05, 0.1, float(BZ(12.05)) + 0.11), (12.17, 0.17, float(BZ(12.17)) + 0.09)], 0.014, 'line', 7)
    for q in (1, -1): c = V((11.85, q * 0.11, DZ(11.85))); m.box((c.x - 0.03, c.x + 0.03), sorted((c.y - 0.02, c.y + 0.02)), (c.z, c.z + 0.05), 'galv', 0.006); m.tube([c + V((-0.1, 0, 0.06)), c + V((0.1, 0, 0.06))], 0.013, 'galv', 8)

# the wheelhouse. Its sides lean in and close towards the front; the front is raked and folded in four panes; the after edge of each side is cut away in a curve
def wall_y(x, z): d = 10.0 - x; return 0.785 + 0.115 * d + (0.022 * d * d if d > 0 else 0) + 0.15 * (2.108 - z)
C1 = lambda z: V((10.0 + 0.3 * (2.108 - z), wall_y(10.0, z), z)); C2 = lambda z: V((10.325 + 0.31 * (2.165 - z), 0.572 + 0.115 * (2.165 - z), z)); C3 = lambda z: V((10.37 + 0.32 * (2.175 - z), 0, z)); FX = lambda x: float(np.interp(x, (10.17, 10.5, 10.56), (0.85, 0.62, 0.0)))
AFT = Curve((1.1, 1.284, 1.5, 1.7, 1.842, 1.95, 2.02, 2.06), (8.05, 8.12, 8.17, 8.215, 8.225, 8.18, 8.1, 7.95))
RYY = lambda x: float(np.interp(x, (7.8, 8.68, 9.26, 10.0, 10.17, 10.38), (1.09, 1.025, 0.935, 0.86, 0.83, 0.6))); RZ = lambda x, y: float(np.interp(x, (7.8, 10.2, 10.5), (2.12, 2.14, 2.16))) + 0.085 * (1 - min(1, abs(y) / max(0.86, RYY(x))) ** 2)
def house(m):
    W = lambda x, z: V((x, wall_y(x, z), z)); hi = 2.09; S0 = 1.34  # head and foot of her window boards
    for q in (1, -1):
        f = lambda p: flip(p, q); o = lambda g: [f(p) for p in (g if q > 0 else [g[1], g[0], g[3], g[2]])]
        # side: seen from outside to port the bow is on the left
        x0, x1 = 9.31, 9.285  # the middle of the post between the two windows, foot and head
        a = [C1(S0), W(x0, S0), W(x1, hi), C1(hi)]; wall(m, o(a), o([W(10.11, 1.475), W(9.345, 1.455), W(9.32, 2.03), W(9.975, 2.045)]), 0.03, 0.035, 'wood')
        b = [W(x0, S0), W(8.5, S0), W(8.6, hi), W(x1, hi)]; wall(m, o(b), o([W(9.275, 1.45), W(8.62, 1.435), W(8.715, 2.0), W(9.25, 2.025)]), 0.03, 0.035, 'wood')
        for d in (0.0, -0.035):
            m.sheet([[f(W(x, z) + V((0, d, 0))) for x in np.linspace(float(AFT(min(z, 2.06))), 8.5 + 0.1 * (z - S0) / 0.75, 4)] for z in np.r_[np.linspace(S0, 1.86, 8), np.linspace(1.88, 2.06, 9), hi]], 'wood', smooth=False)
            m.sheet([[f(W(float(AFT(S0)) * (1 - k) + C1(S0).x * k, z) + V((0, d, 0))) for k in np.linspace(0, 1, 12)] for z in (1.12, 1.22, S0)], 'wood', smooth=False)
        m.sheet([[f(W(float(AFT(min(2.06, z))), z) + V((-0.001, d, 0))) for d in (0.004, -0.04)] for z in np.r_[np.linspace(1.12, 1.86, 9), np.linspace(1.88, 2.06, 9)]], 'wood')
        m.beam(f(W(8.14, S0 + 0.02) + V((0, 0.012, 0))), f(W(10.14, S0 + 0.03) + V((0, 0.012, 0))), 0.022, 0.03, 'dark2')
        # front: a middle pane and a corner one, on each side
        P = lambda A, B, t, z: A(z).lerp(B(z), t)
        a = [C3(1.43), C2(1.43), C2(2.13), C3(2.13)]; wall(m, o(a), o([P(C3, C2, 0.055, 1.56), P(C3, C2, 0.93, 1.54), P(C3, C2, 0.93, 2.09), P(C3, C2, 0.055, 2.1)]), 0.02, 0.035, 'dark2')
        a = [C2(1.43), C1(1.36), C1(2.1), C2(2.13)]; wall(m, o(a), o([P(C2, C1, 0.12, 1.515), P(C2, C1, 0.88, 1.475), P(C2, C1, 0.88, 2.05), P(C2, C1, 0.12, 2.08)]), 0.02, 0.035, 'dark2')
        m.sheet([[f(A(z)) for z in (1.31, 1.36, 1.44)] for A in (C1, C2, C3)], 'dark2', smooth=False)
        m.beam(f(C1(1.32) + V((0.004, 0.004, 0))), f(C1(2.11) + V((0.004, 0.004, 0))), 0.055, 0.045, 'wood'); m.beam(f(C2(1.34) + V((0.006, 0.003, 0))), f(C2(2.14) + V((0.006, 0.003, 0))), 0.045, 0.03, 'dark2')
    m.beam(C3(1.3) + V((0.006, 0, 0)), C3(2.16) + V((0.006, 0, 0)), 0.05, 0.03, 'dark2')
    # roof
    lip = lambda j: float(np.interp(abs(j), (0, 0.55, 0.72, 0.86, 1.0), (10.5, 10.47, 10.42, 10.3, 10.12))); X0 = 7.8; Y = lambda t, j: RYY(X0 + (10.17 - X0) * t); on = lambda x, y: RZ(x, y); top_ = lambda t, j, h=0.0: (lambda x: V((x, Y(t, j) * j, on(x, Y(t, j) * j) + h)))(X0 + (lip(j) - X0) * t)
    J = np.linspace(-1, 1, 29); T_ = np.linspace(0, 1, 18); m.sheet([[top_(t, j) for j in J] for t in T_], 'roof'); m.sheet([[top_(t, j, -0.045) for j in J] for t in T_], 'roofin', flip=True)
    ring = [top_(t, 1) for t in T_] + [top_(1, j) for j in J[::-1][1:]] + [top_(t, -1) for t in T_[::-1][1:]] + [top_(0, j) for j in J[1:]]; cen = V((9.2, 0, 0)); push = lambda p, d: p + (lambda v: V((v.x * 0.3, v.y, 0)).normalized())(p - cen) * d; m.sheet([[push(p, d) + V((0, 0, h)) for p in ring] for d, h in ((0.0, -0.047), (0.018, -0.045), (0.022, -0.028), (0.022, 0.0), (0.012, 0.014), (-0.012, 0.014), (-0.02, 0.0))], 'dark2', smooth=False)
    for y in (-0.52, 0.52): m.sheet([[V((x, (abs(y) + 0.045 * (9.2 - x)) * math.copysign(1, y) + d, on(x, y) + h)) for d, h in ((-0.02, -0.01), (-0.018, 0.026), (0.018, 0.026), (0.02, -0.01))] for x in np.linspace(7.88, 10.1, 14)], 'dark2', smooth=False)  # two battens along it
    z = on(9.4, 0); m.box((9.14, 9.62), (-0.31, 0.31), (z - 0.05, z + 0.05), 'varnish', 0.012); m.box((9.105, 9.655), (-0.345, 0.345), (z + 0.05, z + 0.072), 'varnish', 0.01); m.beam((9.18, 0, z + 0.078), (9.58, 0, z + 0.078), 0.03, 0.016, 'varnish')
    # the scanner on its post, a lamp beside it
    z = on(9.88, 0); m.box((9.78, 9.94), (-0.085, 0.085), (z - 0.03, z + 0.17), 'dark2', 0.012); c = V((9.86, 0, z + 0.17)); R = 0.31; m.turned([(0, 0), (0, 0.18), (0.012, R - 0.05), (0.04, R - 0.012), (0.055, R), (0.225, R - 0.01), (0.26, R - 0.035), (0.28, R - 0.09), (0.287, 0)], c, (0, 0, 1), 'tub', 44); m.turned([(0.05, R + 0.001), (0.056, R + 0.003), (0.062, R + 0.001)], c, (0, 0, 1), 'galv', 44)
    p = V((10.24, 0.2, on(10.24, 0.2))); m.tube([p, p + V((0, 0, 0.1))], 0.013, 'dark', 8); m.turned([(-0.06, 0.03), (-0.03, 0.055), (0.03, 0.07), (0.045, 0.07), (0.046, 0.06)], p + V((0, 0, 0.15)), (1, 0, 0), 'dark', 22); m.turned([(0.04, 0.063), (0.044, 0)], p + V((0, 0, 0.15)), (1, 0, 0), 'lens', 20)
    # the raked mast: two spars lashed at the head, with crosspieces, a lamp, a stay each side; the whip on its after side
    b, t = V((8.86, 0.1, on(8.86, 0.1))), V((8.4, 0.02, 3.68)); m.tube([b, t], [0.034, 0.022], 'dark2', 12); b2 = V((8.68, -0.12, on(8.68, 0.12))); m.tube([b2, b.lerp(t, 0.82)], [0.028, 0.02], 'dark2', 12); m.box((8.6, 8.95), (-0.19, 0.17), (on(8.78, 0) - 0.02, on(8.78, 0) + 0.03), 'dark2', 0.01)
    for k in (0.35, 0.6): u, v = b.lerp(t, k), b2.lerp(b.lerp(t, 0.82), k / 0.82); m.beam(u + (u - v) * 0.3, v - (u - v) * 0.3, 0.032, 0.028, 'dark2')
    for k in (0.8, 0.84): c = b.lerp(t, k); m.tube([c + V((math.cos(a) * 0.042, math.sin(a) * 0.042, 0.0)) for a in np.linspace(0, 2 * math.pi, 15)], 0.009, 'line', 6)
    c = b.lerp(t, 0.66) + V((0.06, 0.02, 0)); m.turned([(0, 0.03), (0.01, 0.036), (0.03, 0.036), (0.09, 0.036), (0.1, 0.03), (0.105, 0)], c, (0, 0, 1), 'tub', 18); m.beam(c, c - V((0.07, 0.01, 0)), 0.02, 0.014, 'dark'); m.turned([(0, 0.02), (0.05, 0.03), (0.06, 0)], t, (-0.2, 0, 1), 'dark2', 14)
    for q in (1, -1): m.tube([b.lerp(t, 0.9), (8.0, q * 0.85, on(8.0, 0.85) + 0.01)], 0.004, 'galv', 5)
    m.tube([b.lerp(t, 0.12) + V((-0.05, 0, 0)), b.lerp(t, 0.3) + V((-0.07, 0, 0))], 0.016, 'tub', 10); m.tube([b.lerp(t, 0.28) + V((-0.07, 0, 0)), (8.2, 0.0, 3.8), (7.8, -0.03, 4.6)], [0.009, 0.007, 0.004], 'tub', 8)
    # inside, judged: a bulkhead forward, a shelf with a compass and a set, the wheel to starboard, a box over the engine, a locker each side
    m.sheet([[(10.42, min(0.8, IN(10.42, z)) * j, z) for j in np.linspace(-1, 1, 5)] for z in np.linspace(F_, 1.43, 6)], 'inner'); m.slab([(10.56, 0, 1.42), (10.53, 0.62, 1.42), (10.2, 0.84, 1.36), (10.0, 0.86, 1.36), (10.0, -0.86, 1.36), (10.2, -0.84, 1.36), (10.53, -0.62, 1.42)], (0, 0, 0.022), 'wood', 0.004); m.box((9.985, 10.01), (-0.86, 0.86), (1.08, 1.37), 'wood', 0.006)
    m.box((8.6, 9.6), (-0.36, 0.36), (F_, 0.76), 'inner', 0.012); m.box((8.56, 9.64), (-0.4, 0.4), (0.76, 0.79), 'dark2', 0.01); m.turned([(0, 0.075), (0.05, 0.075), (0.085, 0.05), (0.095, 0)], (10.25, -0.42, 1.41), (0, 0, 1), 'dark', 20); m.box((10.15, 10.33), (0.05, 0.36), (1.4, 1.6), 'dark', 0.015)
    for q in (1, -1): f = lambda p: flip(p, q); m.sheet([[f((x, IN(x, 0.8) - 0.02 - d, h)) for d, h in ((0, 0.7), (0.38, 0.7), (0.38, F_))] for x in np.linspace(8.2, 9.8, 10)], 'dark2', smooth=False); m.sheet([[f((x, IN(x, z), z)) for z in np.linspace(F_, 1.13, 7)] for x in np.linspace(8.12, 10.42, 20)], 'inner'); m.sheet([[f((x, y, DZ(x, 1.2) - 0.05)) for y in (IN(x, 1.1), wall_y(x, 1.2) - 0.04)] for x in np.linspace(8.14, 10.15, 14)], 'roofin', flip=True)
    c = V((9.9, -0.42, 1.2)); q_ = lambda a: V((0.02 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a))); m.tube([c + q_(a) for a in np.linspace(0, 2 * math.pi, 33)], 0.015, 'varnish', 8); [m.tube([c, c + q_(a) * 1.3], 0.01, 'varnish', 6) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; m.turned([(-0.02, 0.04), (0.02, 0.04), (0.03, 0)], c, (-1, 0, 0), 'bronze', 14); m.tube([c, c + V((0.11, 0, 0))], 0.02, 'bronze', 8)

def gear(m):  # her fenders, as in the photographs: balls on lines, a long blue one lashed level to each bow
    def tie(x, q, e): t = flip(line([x], lambda x: top(x) + (0.085 if x > 8.1 else 0.036), False)[0][0], q); m.tube([e, e.lerp(t, 0.6) + V((0, q * 0.012, 0)), t + V((0, q * (0.047 if x > 8.1 else 0.016), 0)), t - V((0, q * 0.1, -0.005))], 0.008, 'line', 6)
    def ball(x, z, r, q, mat='coral', y=None):
        c = V((x, q * (max(at(x, z).y, at(x, z + r * 0.6).y) + r + 0.025) if y is None else q * y, z)); up = V((0, -q * 0.12, 1)).normalized(); m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.6, 22)] + [(r * 1.08, r * 0.24), (r * 1.22, r * 0.17), (r * 1.26, 0)], c, up, mat, 30); tie(x, q, c + up * r * 1.24)
    def long(x, z, q, mat='navy2'):
        r, h = 0.14, 0.45; c = V((x, q * (at(x, z).y + r + 0.05), z)); ax = (at(x + 0.4, z) - at(x - 0.4, z)).normalized(); ax.y *= q; m.turned([(-h, 0.0), (-h, 0.03), (-h + 0.06, 0.04), (-h + 0.1, 0.09), (-h + 0.2, r)] + [(h - 0.2, r), (h - 0.1, 0.09), (h - 0.06, 0.04), (h, 0.03), (h, 0)], c, ax, mat, 28)
        for s in (1, -1): tie(x + s * (h - 0.05), q, c + ax * s * (h - 0.05))
    for x, z, r in BALLS[1]: ball(x, z, r, 1)
    for x, z, r in BALLS[-1]: ball(x, z, r, -1, 'fend2' if x == 3.93 else 'coral')
    long(9.85, 0.93, 1); long(9.9, 0.9, -1)
BALLS = {1: ((4.14, 0.56, 0.14), (0.96, 0.44, 0.14)), -1: ((0.3, 0.51, 0.14), (1.0, 0.45, 0.14), (3.93, 0.42, 0.14), (7.34, 0.62, 0.17))}

def boat(): m = Vessel('commodore-brown'); hull(m); decks(m); house(m); gear(m); return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    wood = lambda a, b, r=0.35, w=0.12: (lambda p: p.worn(p.mix(p.noise(7, 6, 0.65, (0.12, 1, 1)), a, b), r, p.m('MULTIPLY', p.noise(45, 4, 0.6, (0.1, 1, 1)), 0.0006), tuple(v * 0.4 for v in a), much=w))
    return {**G.looks(), 'hull': g((0.026, 0.2, 0.5), 0.28, 0.16, 0.05, (0.3, 0.33, 0.36), 0.3), 'white': g((0.79, 0.79, 0.76), 0.28, 0.12, 0.05, (0.45, 0.4, 0.33), 0.32), 'boot': g((0.15, 0.03, 0.028), 0.4, 0.3, 0.08, (0.1, 0.05, 0.04), 0.65), 'stripe': g((0.5, 0.03, 0.022), 0.25, 0.12, 0.06, (0.35, 0.18, 0.15), 0.35), 'coral': g((0.72, 0.06, 0.045), 0.15, 0.1, 0.04, (0.5, 0.2, 0.18), 0.35),
        'wood': wood((0.13, 0.042, 0.017), (0.22, 0.08, 0.032), 0.36), 'dark2': wood((0.07, 0.026, 0.013), (0.12, 0.046, 0.022), 0.42), 'rail': wood((0.05, 0.024, 0.014), (0.09, 0.042, 0.024), 0.45), 'inner': wood((0.075, 0.036, 0.021), (0.12, 0.06, 0.034), 0.55), 'varnish': wood((0.32, 0.12, 0.035), (0.46, 0.2, 0.06), 0.3), 'bench': wood((0.24, 0.14, 0.07), (0.36, 0.22, 0.12), 0.6, 0.2), 'box': wood((0.17, 0.045, 0.022), (0.25, 0.075, 0.035), 0.5, 0.2), 'timber': wood((0.4, 0.27, 0.15), (0.52, 0.36, 0.22), 0.6),
        'boxlid': g((0.42, 0.42, 0.39), 0.45, 0.25, 0.08, (0.28, 0.25, 0.2), 0.55), 'roof': g((0.1, 0.052, 0.036), 0.5, 0.25, 0.08, (0.16, 0.12, 0.09), 0.6), 'roofin': flat((0.42, 0.36, 0.28), 0.6), 'deck': g((0.2, 0.2, 0.19), 0.5, 0.3, 0.1, (0.16, 0.13, 0.1), 0.75), 'floor': g((0.2, 0.17, 0.14), 0.55, 0.35, 0.1, (0.13, 0.11, 0.09), 0.8), 'gap': flat((0.02, 0.016, 0.013), 0.9), 'line': rope((0.42, 0.4, 0.34), (0.26, 0.24, 0.2)), 'navy2': g((0.02, 0.035, 0.2), 0.3, 0.2, 0.05, (0.1, 0.12, 0.2), 0.4), 'fend2': g((0.7, 0.66, 0.55), 0.4, 0.2, 0.05, (0.4, 0.34, 0.25), 0.5), 'frame': wood((0.1, 0.034, 0.015), (0.16, 0.058, 0.025), 0.36), 'lens': flat((0.4, 0.42, 0.42), 0.1)}

# where each photograph was taken from: eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (18.5525, 14.6565, 2.2652, 6.7451, -0.6671, 1.1516, 6.8636, 352.0, 264.0, -0.034), (80, 165, 660, 360)),
    ('B', (31.0963, 67.8103, 2.4604, 5.5317, 0.2556, -1.5484, 7.6471, 512.0, 326.0, 0.008), (300, 170, 690, 300)),
    ('C', (28.0382, -70.2505, 5.4447, 0.7822, -2.2244, -1.3556, 7.5656, 512.0, 341.0, 0.0655), (480, 160, 840, 320)),
    ('D', (5.6306, -16.4095, 1.6956, 2.2728, -0.9627, -2.6529, 6.8159, 512.0, 335.0, 0.0472), (350, 0, 1024, 200)))
LOOKS = (('deck', (-1.5, 1.8, 2.6), (0.6, 0, 0.8), 32), ('side', (12.0, 5.5, 2.0), (9.0, 0.8, 1.2), 45), ('nose', (23, -10, 4.5), (8.5, 0, 0.9), 45), ('aft', (-8, 8, 5), (5, 0, 0.8), 42), ('well', (-2.0, -1.0, 3.8), (5, 0, 0.5), 28), ('fore', (15.5, 5, 3.8), (10.0, 0, 1.5), 45), ('high', (13, 9, 9), (7.3, 0, 0.6), 36))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-6.24, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
