# Britannia, an open launch of St Mary's, as in July 2008. From five of Ian Boyle's photographs (Simplon Postcards: 0322, 2639, 2655 and 2660 of 22 July 2008, and 09-GH-01) solved together for where each was taken from and where some forty points and four lines along
# her are, her two sides taken as alike: typically 1 to 1.5 pixels off, which is 1 to 2 cm; the pictures had been cropped, so the middle of each was solved for too. Her length, 14.33 m, is the published one (docs/ferries.md); her draught is from her own marks, 0.7 m at the bow and 1.0 m at the stern.
# Judged: what is under water, the well's floor beneath the seats, the inside of her engine casing. The people, the dog and their coats are left out. x runs from the stern to the bow, y to port; 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve, CubicSpline
from vessel import *
import looks as L, goldenspray as G
OLD = 'old' in sys.argv  # as she is taken to have been from 1966 to 1999: no photograph of those years is on record, so it is the same boat in the plainer paint judged for her before (blue to the rail, one red line, white boot), without her scanner, raft and loudhailers
flip = lambda p, q: V((p[0], p[1] * q, p[2])); A_, END = 0.05, 14.15; clip = lambda x, b=END: min(b, max(A_, x)); SANS = FONT
E7 = lambda a, b, v: (lambda c: (lambda x: float(c(min(b, max(a, x))))))(CubicSpline(np.linspace(a, b, 7), v))
RY, RZ = E7(0.05, 14.2, (1.31, 1.73, 1.87, 1.85, 1.72, 1.29, -0.06)), E7(0.05, 14.2, (1.145, 1.1, 1.14, 1.26, 1.44, 1.68, 2.02))  # the top of her red strake
WY, WZ = E7(0.05, 14.15, (1.265, 1.54, 1.7, 1.78, 1.68, 1.16, -0.05)), E7(0.05, 14.15, (0.865, 0.83, 0.88, 1.01, 1.21, 1.42, 1.77))  # the foot of the white
LY, LZ = E7(0.05, 14.1, (1.19, 1.33, 1.58, 1.78, 1.68, 1.15, -0.09)), E7(0.05, 14.1, (0.525, 0.44, 0.49, 0.62, 0.83, 1.06, 1.37))  # her low rub
BY = Curve((0.05, 0.6, 1.5, 3.6, 5.6, 7.7, 9.8, 11.9, 13.1, 13.95, 14.15), (0.8, 0.97, 1.16, 1.46, 1.63, 1.68, 1.4, 0.79, 0.37, 0.09, 0.05)); BZ = Curve((0.05, 0.6, 1.5, 3.6, 5.6, 7.7, 9.8, 11.9, 13.9, 14.15), (0.22, 0.12, 0.075, 0.05, 0.075, 0.14, 0.2, 0.235, 0.285, 0.335))  # her boot
KZ = Curve((0.05, 1.0, 3, 6, 9, 12, 13.3, 13.9, 14.15), (-0.12, -0.3, -0.52, -0.6, -0.56, -0.42, -0.32, -0.12, 0.2)); TX = Curve((-0.8, -0.1, 0.06, 0.258, 0.527, 1.38), (0.4, 0.27, 0.19, 0.117, 0.055, 0.04))  # the turn of her bottom; the rake of her stern
SX = Curve((-0.45, -0.3, -0.1, 0.1, 0.335, 0.48, 1.385, 2.02, 2.2), (12.9, 13.62, 13.98, 14.08, 14.143, 14.158, 14.206, 14.25, 14.27))  # the front of her stem
RED = 0.108; CAP = 0.05; F_ = 0.52; SEAT = 1.02
def at(x, z):  # her side at a height
    x = clip(x); k = float(KZ(x)); by, bz = float(BY(x)), float(BZ(x)); pts = [(k, 0.045), (k + (bz - k) * 0.35, max(0.05, by * 0.62)), (bz, max(0.05, by)), (LZ(x), max(0.05, LY(x) - 0.03)), (WZ(x), max(0.05, WY(x))), (RZ(x), max(0.05, RY(x) - 0.025)), (RZ(x) + 0.5, max(0.05, RY(x) - 0.01))]
    zs, ys = zip(*pts); y = max(0.045, float(Curve(zs, ys)(min(max(z, k), zs[-1])))); s = max(0, 1 - (x - A_) / 0.8); b = max(0, (x - 13.0) / 1.15) ** 2; return V((x + (float(TX(max(-0.8, min(1.45, z)))) - A_) * s + (float(SX(max(-0.45, min(2.2, z)))) - 0.07 - END) * b, y, z))
XS = np.r_[np.linspace(A_, 10.5, 54), 10.5 + (END - 10.5) * (1 - (1 - np.linspace(0, 1, 40)[1:]) ** 1.3)]
def out(x, z): a, b = at(x - 0.06, z), at(x + 0.06, z); d = (b - a).normalized(); return V((-d.y, d.x, 0))
def line(xs, z): return [(at(x, z(x)), out(x, z(x))) for x in xs]
def run(m, P, prof, mat, smooth=True, ends=True, sides=(1, -1)):  # a moulding along her side. prof: [out, up]
    for q in sides:
        g = [[flip(p + n * (max(o, 0.012 - p.y) if o < 0 else o) + V((0, 0, h)), q) for o, h in prof] for p, n in P]; m.sheet(g, mat, smooth=smooth)
        if ends: [m.sheet([[r[j], r[-1 - j]] for j in range((len(prof) + 1) // 2)], mat, smooth=False) for r in (g[0], g[-1])]
round_ = lambda r, h, n=9: [(r * math.cos(t) - (0.01 if abs(t) > 1.5 else 0), h * math.sin(t)) for t in np.linspace(-1.6, 1.6, n)]
wedge = lambda x: float(BZ(x)) + 0.142 * max(0, min(1, (x - 12.45) / 1.6)) ** 1.1

def hull(m):
    red = lambda x: RZ(x) - RED; bz = lambda x: float(BZ(x))
    for q in (1, -1):
        for a, b, n, mat, x0 in ((lambda x: float(KZ(x)), bz, 13, 'boot', 0), (bz, wedge, 3, 'white', 12.5), (wedge, WZ, 16, 'hull', 0), (WZ, red, 4, 'white', 0), (red, RZ, 3, 'red2', 0)):
            if OLD and x0 == 0: mat = {'white': 'hull', 'boot': 'white'}.get(mat, mat)
            m.sheet([[flip(at(x, a(x) + (b(x) - a(x)) * k), q) for k in np.linspace(0, 1, n)] for x in XS if x > x0], mat, flip=q > 0)
    # the stern, flat, with a white band across it and the red strakes' ends returned round its corners
    e = lambda z: at(A_, z); J = np.linspace(-1, 1, 11)
    for zs, mat in ((np.linspace(-0.12, 0.22, 8), 'white' if OLD else 'boot'), (np.linspace(0.22, 0.861, 14), 'hull'), (np.linspace(0.861, 1.04, 4), 'hull' if OLD else 'white'), (np.linspace(1.04, 1.364, 6), 'hull')): m.sheet([[V((e(z).x, e(min(z, 1.18)).y * j * (1 if z < 1.18 else 1 + 0.02 * (z - 1.18)), z)) for j in J] for z in zs], mat)
    m.sheet([[V((e(-0.12).x + 0.35 * k, 0.4 * j * (1 - k), -0.12 - 0.13 * k)) for j in J] for k in (0, 1)], 'boot')
    for q in (1, -1): m.slab([flip(V((e(z).x - 0.035, y, z)), q) for y, z in ((1.345, 1.148), (1.29, 1.148), (1.26, 0.865), (1.305, 0.885), (1.345, 1.025))], (0.075, 0, 0), 'red2', 0.012)
    P = lambda a, b, n, z: line([x for x in XS if a <= x <= b], z)
    run(m, P(0.05, 14.1, 0, lambda x: RZ(x) - RED / 2), [(-0.01, -0.052), (0.02, -0.052), (0.032, -0.04), (0.034, 0.045), (0.028, 0.052), (-0.01, 0.054)], 'red2', smooth=False)
    run(m, P(0.05, 14.1, 0, LZ), round_(0.05, 0.04), 'hull')
    # her capping, a broad board
    run(m, P(0.05, 14.06, 0, RZ), [(0.0, 0.0), (0.036, 0.0), (0.044, 0.008), (0.044, CAP - 0.012), (0.034, CAP), (-0.15, CAP + 0.004), (-0.158, CAP - 0.006), (-0.158, 0.0), (-0.07, -0.004)], 'blue', smooth=False)
    # two straps down her sides: rusty chain plates
    for x, z1 in ((5.87, 0.5), (8.88, 0.82)):
        for q in (1, -1): m.sheet([[flip(at(x + d, z) + out(x, z) * o, q) for d, o in ((-0.045, 0), (-0.04, 0.014), (0.04, 0.014), (0.045, 0))] for z in np.linspace(z1, RZ(x) - RED, 14)], 'hull', smooth=False, face=(lambda i, j: 'rust2' if i > 9 else 'hull') if x < 7 else None, flip=q > 0)
    # stem: a post with a head above the rail, iron along its front
    zf = [(z, float(SX(z))) for z in (2.02, 1.7, 1.385, 0.95, 0.48, 0.335, 0.2, 0.05, -0.1, -0.22, -0.32, -0.4)]; keel = [(-0.44, 12.7), (-0.47, 11.0), (-0.6, 7.0), (-0.72, 2.5), (-0.76, 0.55)]
    face = [V((14.31, 0, 2.177)), V((14.268, 0, 2.1))] + [V((x, 0, z)) for z, x in zf] + [V((x, 0, z)) for z, x in keel]; back = [V((14.14, 0, 2.177)), V((14.11, 0, 2.1))] + [V((x - (0.16 if z > -0.05 else 0.3), 0, z + (0 if z > -0.05 else 0.16))) for z, x in zf] + [V((x, 0, float(KZ(clip(x))) + 0.06)) for z, x in keel]
    for i0, i1, mat in ((0, 7, 'hull'), (6, 8, 'white'), (7, 19, 'white' if OLD else 'boot')):
        g = [[b + V((0, 0.06, 0)), f + V((-0.05, 0.062, 0)), f + V((-0.012, 0.05, 0)), f + V((0, 0.03, 0)), f + V((0, -0.03, 0)), f + V((-0.012, -0.05, 0)), f + V((-0.05, -0.062, 0)), b + V((0, -0.06, 0))] for f, b in list(zip(face, back))[i0:i1]]; m.sheet(g, mat, smooth=False)
        if not i0: m.sheet([[g[0][j], g[0][7 - j]] for j in range(4)], mat, smooth=False); m.sheet([[r[0], r[7]] for r in g], mat, smooth=False)
    m.sheet([[p + V((0.006, y, 0)) for y in (-0.034, 0.034)] for p in face[2:12]], 'iron', smooth=False); m.sheet([[p + V((0.006 - 0.03 * k, y, 0)) for k in (0, 1)] for y in (0.034,) for p in face[2:12]], 'iron', smooth=False); m.sheet([[p + V((0.006 - 0.03 * k, -0.034, 0)) for k in (0, 1)] for p in face[2:12]], 'iron', smooth=False, flip=True)
    m.box((14.2, 14.35), (0.04, 0.08), (2.03, 2.12), 'iron', 0.01); m.slab([(14.33, 0.045, 2.05), (14.42, 0.045, 2.09), (14.44, 0.045, 2.15), (14.4, 0.045, 2.19), (14.33, 0.045, 2.13)], (0, 0.03, 0), 'iron', 0.006); m.turned([(-0.03, 0.026), (0.03, 0.026)], (14.41, 0.06, 2.14), (0, 1, 0), 'iron', 14)
    # rudder, hung on the stern in iron pins, and what shows of its stock; the screw
    for y in (0.065, -0.065): m.tube([(0.0, y, 1.3), (0.02, y, 0.9), (0.06, y, 0.2), (0.12, y, -0.1)], 0.015, 'weed', 10)
    m.tube([(-0.045, 0.0, 1.43), (-0.03, 0.0, 0.6), (0.0, 0.0, -0.7)], 0.028, 'weed', 12); m.box((-0.07, 0.03), (-0.045, 0.045), (1.33, 1.46), 'blue', 0.01); m.box((-0.055, 0.035), (-0.13, 0.13), (0.955, 1.005), 'iron', 0.01); m.box((-0.05, 0.05), (-0.13, 0.13), (0.3, 0.34), 'weed', 0.01); m.box((0.0, 0.16), (-0.2, 0.2), (1.366, 1.372), 'dark', 0.001)
    m.slab([(-0.02, 0.022, 0.16), (-0.02, 0.022, -0.74), (-0.42, 0.022, -0.72), (-0.46, 0.022, -0.2), (-0.3, 0.022, 0.1)], (0, -0.044, 0), 'boot', 0.01); m.slab([(0.55, 0.05, -0.76), (0.55, 0.05, -0.3), (2.5, 0.05, -0.45), (2.5, 0.05, -0.7)], (0, -0.1, 0), 'boot', 0.01); m.slab([(0.0, 0.03, -0.74), (0.0, 0.03, -0.79), (0.8, 0.03, -0.79), (0.8, 0.03, -0.74)], (0, -0.06, 0), 'iron', 0.006)
    m.turned([(-0.06, 0.04), (0, 0.055), (0.06, 0.05), (0.1, 0)], (0.42, 0, -0.52), (-1, 0, 0), 'bronze', 14); m.tube([(0.8, 0, -0.52), (0.42, 0, -0.52)], 0.03, 'bronze', 10)
    for i in range(3): a = i * math.pi * 2 / 3 + 0.4; m.slab([V((0.42 + 0.045 * s, 0, -0.52)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.05, 0.02), (-1, 0.15, 0.09), (0, 0.23, 0.03), (1, 0.15, 0.09), (1, 0.05, 0.02))], (0.01, 0, 0), 'bronze', 0.003)
    m.sheet([[V((float(TX(0.325)) - o, -0.25 + r * math.cos(a), 0.325 + r * math.sin(a))) for r, o in ((0.085, -0.02), (0.088, 0.03), (0.06, 0.034), (0.052, 0.0), (0.05, -0.02))] for a in np.linspace(0, 2 * math.pi, 25)], 'iron'); m.turned([(0, 0.052), (0.001, 0)], (float(TX(0.325)) + 0.0, -0.25, 0.325), (-1, 0, 0), 'dark', 24)

def board(m, a, b, c, text, high, wide=1.0, edge=False):  # a white name board: foot at both ends as seen from in front (left, right), and the head at the left
    a, b, c = V(a), V(b), V(c); n = (b - a).cross(c - a).normalized(); m.slab([a, b, b + c - a, c], n * 0.012, 'board', 0.003); mid = (b + c) / 2 + n * 0.0125; k = len(m.parts); m.words(text, mid - (c - a).normalized() * high * 0.5, b - a, c - a, high, 'signred', SANS, wide); return n
def names(m):
    S = lambda x, z, o=0.012: flip(at(x, z) + out(x, z) * o, 1)
    for q in (1, -1) if OLD else ():
        c = at(13.45, 1.52); n = out(13.45, 1.52); d = flip(at(13.75, 1.565) - at(13.15, 1.475), q) * -q; m.title((('BRITANNIA', 0, 1),), flip(c, q), d, (0, 0, 1), 0.13, 'white', SANS, 0.86, lay=(0, q, 0))
    if OLD: m.words('BRITANNIA', (float(TX(1.2)) - 0.004, 0.6, 1.14), (0, -1, 0), (-0.015, 0, 1), 0.1, 'white', SANS, 1.05); return
    for q in (1, -1):
        A, B, C = (S(13.295, 1.441), S(13.755, 1.516), S(13.29, 1.584)); A, B, C = (V((p.x, p.y * q, p.z)) for p in (A, B, C)); D = B + C - A
        if q > 0: A, B, C = B, A, D
        board(m, A, B, C, 'BRITANNIA', 0.092, 1.0)
        # Britannia herself, gold on a small blue plaque: a seated figure with her shield, cut to the outline that can be made out
        a, b = V(flip(S(13.785, 1.49, 0.01), q)), V(flip(S(13.935, 1.513, 0.01), q)); u = (b - a) * q * -1; u.normalize(); w = V((0, 0, 1)); n = u.cross(w).normalized(); o = (a + b) / 2; f = lambda s, t, d=0.0: o + u * s + w * t + n * d; m.slab([f(s, t) for s, t in rounded_(-0.078, 0.078, 0.0, 0.2, 0.02)], n * 0.014, 'blue', 0.003)
        fig = [(-0.05, 0.02), (0.05, 0.02), (0.046, 0.05), (0.03, 0.07), (0.034, 0.1), (0.022, 0.125), (0.02, 0.145), (0.022, 0.165), (0.012, 0.182), (-0.004, 0.18), (-0.012, 0.165), (-0.008, 0.148), (-0.02, 0.13), (-0.035, 0.135), (-0.04, 0.16), (-0.048, 0.16), (-0.046, 0.12), (-0.03, 0.105), (-0.026, 0.08), (-0.044, 0.055)]; m.slab([f(-s if q < 0 else s, t, 0.014) for s, t in fig], n * 0.006, 'gold', 0.002)
        # draught marks, and the short white line of her load mark
        c = at(13.66, 0.345); n_ = out(13.66, 0.345); p = flip(c + n_ * 0.004, q); acr = flip(at(13.8, 0.36) - at(13.54, 0.36), q) * (-q); m.words('0.7M', p, acr, (0, 0, 1), 0.09, 'ink', SANS, 1.05); g0, g1 = flip(at(13.54, 0.305) + n_ * 0.006, q), flip(at(13.79, 0.305) + n_ * 0.006, q); m.sheet([[g + V((0, 0, h)) for h in (0, 0.012)] for g in (g0, g1)], 'ink', smooth=False, flip=q > 0)
        m.sheet([[flip(at(x, z) + out(x, z) * 0.004, q) for z in (0.186, 0.214)] for x in (6.81, 6.95, 7.09)], 'white', smooth=False, flip=q > 0)
    up = V((-0.015, 0, 1)); x = lambda z: float(TX(z)) - 0.004
    board(m, (x(1.11), 0.87, 1.112), (x(1.11), 0.3, 1.112), (x(1.25), 0.87, 1.25), 'BRITANNIA', 0.095, 1.03); m.words('1.0M', (x(0.34), 0.55, 0.292), (0, -1, 0), (-0.25, 0, 1), 0.11, 'ink', SANS, 1.05); m.sheet([[(x(z) - 0.002, y, z) for y in (0.69, 0.41)] for z in (0.258, 0.273)], 'ink', smooth=False)
    board(m, (BOX + 0.003, -0.31, 1.165), (BOX + 0.003, 0.25, 1.165), (BOX + 0.003, -0.31, 1.29), 'BRITANNIA', 0.09, 1.03)
rounded_ = lambda x0, x1, z0, z1, r: [((x0 + x1) / 2 + a, (z0 + z1) / 2 + b) for a, b in rounded(x1 - x0, z1 - z0, r)]

def sphere(m, c, r, mat, axis=(0, 0, 1)): m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.7, 22)] + [(r * 1.05, r * 0.26), (r * 1.2, r * 0.18), (r * 1.22, 0)], c, axis, mat, 32)
BOX = 0.92; inn = lambda x, z, d=0.075: V((at(x, z).x, max(0.03, at(x, z).y - d), z)); CUD = 11.87; CZ_ = lambda x: 1.67 + 0.12 * max(0, (x - 11.87) / 2.3)  # the front of the stern's box, the cuddy's bulkhead and its deck
def inside(m):
    J = np.linspace(-1, 1, 9); m.sheet([[(x, inn(x, F_).y * j, F_) for j in J] for x in np.linspace(0.3, CUD + 0.02, 40)], 'floor')
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.linspace(0.5, 13.98, 64); m.sheet([[f(inn(x, F_ - 0.03 + (RZ(x) - F_ + 0.05) * k)) for k in np.linspace(0, 1, 7)] for x in xs], 'pale')
        for x in np.arange(1.5, 11.9, 0.43): m.sheet([[f(inn(x + d, z) + V((0, o, 0))) for d, o in ((-0.028, 0.01), (-0.028, -0.04), (0.028, -0.04), (0.028, 0.01))] for z in np.linspace(F_, 0.97, 4)], 'pale', smooth=False)  # her frames, seen under the seats
        # a shelf along each side at seat height: seen from her second thwart to the cuddy, taken to run aft as well
        xs = np.linspace(8.0, CUD - 0.02, 20); w = 0.42; m.sheet([[f(inn(x, SEAT - h) + V((0, -d + 0.03, 0))) for d, h in ((0, 0.0), (w, 0.0), (w + 0.006, 0.006), (w + 0.006, 0.035), (w - 0.02, 0.04), (0, 0.04))] for x in xs], 'grey', smooth=False)
        for x in (8.6, 9.8, 11.0): y = inn(x, 0.9).y - w + 0.05; m.box((x - 0.025, x + 0.025), sorted((q * (y - 0.025), q * (y + 0.025))), (F_, SEAT - 0.03), 'pale', 0.004)
        if q < 0: m.box((3.2, 3.95), (-1.3, -0.98), (F_, 0.84), 'blue', 0.01); m.box((6.35, 6.75), (-1.52, -1.2), (F_, 1.0), 'blue', 0.01)  # two steps by her side
        else: m.box((7.72, 8.1), (0.88, 1.5), (SEAT + 0.005, SEAT + 0.035), 'blue', 0.006); m.box((8.08, 8.12), (1.18, 1.52), (SEAT, 1.36), 'blue', 0.006)
    # thwarts, each with a boarded panel under it
    for x0, x1 in ((4.1, 4.5), (7.7, 8.1)):
        w = lambda x: inn(x, SEAT).y + 0.02; m.sheet([[(x, w(x) * j, h) for j in J] for x, h in ((x0 + 0.02, SEAT - 0.045), (x0, SEAT - 0.04), (x0, SEAT - 0.006), (x0 + 0.006, SEAT), (x1 - 0.006, SEAT), (x1, SEAT - 0.006), (x1, SEAT - 0.04), (x1 - 0.02, SEAT - 0.045), (x0 + 0.02, SEAT - 0.045))], 'grey', smooth=False)
        x = x0 + 0.1; w = lambda z: inn(x, z).y; zz = np.linspace(F_, SEAT - 0.04, 4); n = 18
        for i in range(n): a, b = -1 + 2 * i / n, -1 + 2 * (i + 1) / n; m.sheet([[(x - d, w(z) * k, z) for k, d in ((a, 0), (a + 0.008, 0.008), (b - 0.008, 0.008), (b, 0))] for z in zz], 'pale' if x0 > 5 else 'blue', smooth=False)
        m.sheet([[(x + 0.02, w(z) * j, z) for j in (-1, 1)] for z in zz], 'blue', smooth=False, flip=True)
    m.box((7.76, 7.8), (-0.12, 0.22), (F_, SEAT - 0.05), 'blue', 0.004)
    # the casing over her engine, grey topped in two lids; a slatted seat before the second thwart, a lifebuoy lying on it; a red bottle on the casing
    for x0, x1, y0, y1 in ((2.75, 4.46, -0.9, 0.28), (4.52, 6.12, -0.7, 0.24)): m.box((x0, x1), (y0, y1), (F_, 1.0), 'blue', 0.01); m.box((x0 - 0.03, x1 + 0.01), (y0 - 0.04, y1 + 0.04), (1.0, 1.042), 'grey', 0.008)
    m.box((6.09, 6.15), (0.16, 0.28), (F_, 1.02), 'pale', 0.006)
    for i in range(9): y = -0.5 + i * 0.105; m.box((8.14, 9.75), (y, y + 0.075), (SEAT - 0.03, SEAT), 'grey', 0.006)
    for x in (8.2, 9.55): m.box((x - 0.03, x + 0.03), (-0.5, 0.42), (SEAT - 0.09, SEAT - 0.03), 'pale', 0.005); [m.box((x - 0.03, x + 0.03), (y - 0.03, y + 0.03), (F_, SEAT - 0.08), 'pale', 0.005) for y in (-0.45, 0.37)]
    lifebuoy(m, (8.55, -0.08, SEAT + 0.055), 0.6); lifebuoy(m, (8.72, 0.02, SEAT + 0.15), 1.9, (0.1, 0.08, 1))
    c = V((3.85, -0.34, 1.042)); m.turned([(0, 0.05), (0.03, 0.05), (0.035, 0.04), (0.12, 0.045), (0.125, 0.055), (0.17, 0.055), (0.175, 0)], c, (0, 0, 1), 'red2', 18)
    m.box((11.05, 11.45), (0.36, 1.12), (SEAT + 0.1, SEAT + 0.13), 'blue', 0.008); [m.box((11.1, 11.4), (y - 0.02, y + 0.02), (F_, SEAT + 0.1), 'blue', 0.006) for y in (0.43, 1.05)]  # the helmsman's seat
    # the after deck: a shallow box over the stern, pale boards below its front edge
    y0 = lambda x: 1.304 + 0.106 * (x - 0.04) / 0.9; h = lambda x: 1.364 - 0.055 * x; xs = np.linspace(0.04, BOX, 5); m.sheet([[(x, y0(x) * j, h(x)) for j in J] for x in xs], 'blue')
    for q in (1, -1): m.sheet([[flip((x, y0(x), z), q) for x in xs] for z in (1.08, h(BOX) + 0.0)], 'blue', smooth=False, flip=q > 0); m.sheet([[flip((x, y0(x), z), q) for z in (h(BOX), h(x))] for x in xs], 'blue', smooth=False)
    m.box((BOX - 0.03, BOX), (-y0(BOX), y0(BOX)), (1.04, h(BOX)), 'blue', 0.004); [m.sheet([[(BOX - 0.05, inn(BOX, z).y * k, z) for k in (a + 0.004, b - 0.004)] for z in np.linspace(F_, 1.08, 5)], 'pale', smooth=False) for a, b in zip(np.linspace(-1, 1, 5), np.linspace(-1, 1, 5)[1:])]
    # the cuddy: her deck forward, the bulkhead with its door, notices, a console with instruments
    xs = np.linspace(CUD - 0.03, 14.0, 16); wd = lambda x: inn(x, CZ_(x), 0.05).y; m.sheet([[(x, wd(x) * j, CZ_(x) + 0.03 * (1 - j * j) * min(1, wd(x))) for j in J] for x in xs], 'deck'); m.sheet([[(CUD - 0.03 + d, wd(CUD) * j, CZ_(CUD) + 0.03 * (1 - j * j) - k) for j in J] for d, k in ((0, 0.0), (-0.012, 0.012), (-0.012, 0.07), (0, 0.08))], 'blue', smooth=False)
    m.sheet([[(CUD, inn(CUD, z).y * j, z) for j in J] for z in np.linspace(F_, 1.69, 6)], 'blue2'); m.box((CUD - 0.03, CUD - 0.008), (-0.6, 0.12), (F_ + 0.06, 1.55), 'blue2', 0.006); m.box((CUD - 0.05, CUD - 0.028), (-0.04, 0.0), (1.0, 1.1), 'dark', 0.006); [m.box((CUD - 0.045, CUD - 0.02), (-0.62, -0.5), (z, z + 0.04), 'galv', 0.004) for z in (0.7, 1.3)]
    c = V((11.73, 0.36, 1.32)); q_ = lambda a: V((0.03 * math.sin(a), 0.2 * math.cos(a), 0.2 * math.sin(a))); m.tube([c + q_(a) for a in np.linspace(0, 2 * math.pi, 33)], 0.014, 'dark', 8); [m.tube([c, c + q_(a)], 0.009, 'steel', 6) for a in np.linspace(0, 2 * math.pi, 4)[:-1]]; m.tube([c, c + V((0.14, 0, 0))], 0.025, 'steel', 10)
    m.box((13.5, 13.78), (-0.08, 0.08), (CZ_(13.8) - 0.01, CZ_(13.8) + 0.06), 'cream', 0.01)
    if OLD: return
    m.slab([(CUD - 0.031, 0.02, 1.4), (CUD - 0.031, -0.4, 1.4), (CUD - 0.031, -0.4, 1.5), (CUD - 0.031, 0.02, 1.5)], (-0.004, 0, 0), 'sign', 0.001); m.words('Beware of the Dog', (CUD - 0.036, -0.19, 1.433), (0, -1, 0), (0, 0, 1), 0.036, 'ink', SANS, 0.95)
    for a, b in ((0.06, -0.19), (-0.22, -0.47)):  # two printed notices: only their boxes and lines can be made out
        m.slab([(CUD - 0.031, a, 1.03), (CUD - 0.031, b, 1.03), (CUD - 0.031, b, 1.36), (CUD - 0.031, a, 1.36)], (-0.003, 0, 0), 'board', 0.001)
        for i in range(8): y = a - 0.02; z = 1.33 - i * 0.036; m.sheet([[(CUD - 0.0348, y - d, z - e) for d in (0, 0.21 - 0.05 * (i % 3 == 2))] for e in (0, 0.012)], 'faint', smooth=False)
    sphere(m, V((11.42, -0.97, 1.24)), 0.25, 'red2', (0.1, 0.05, 1)); m.tube([(11.42, -0.97, 1.5), (11.7, -0.95, 1.68), (11.86, -1.0, 1.7)], 0.01, 'line', 6)
    m.box((11.82, 12.17), (-0.29, 0.11), (1.67, 1.91), 'blue2', 0.012); m.box((11.84, 11.99), (-0.24, -0.04), (1.91, 1.97), 'dark', 0.02); m.box((11.8, 11.94), (0.55, 0.72), (1.69, 1.85), 'dark', 0.02); m.tube([(11.91, 0.05, 1.91), (11.91, 0.05, 2.03)], 0.018, 'red2', 10)

def fittings(m):
    # wind screens in pale blue frames: a tall one to starboard, a low one to port
    def screen(P, w=0.05, t=0.03):
        P = [V(p) for p in P]; n = (P[1] - P[0]).cross(P[3] - P[0]).normalized(); c = sum(P, V((0, 0, 0))) / 4; I = [p + (c - p).normalized() * w * 1.5 for p in P]
        # its pane is left out: clear glass, seen through in every photograph
        for i in range(4): j = (i + 1) % 4; a = [P[i], P[j], I[j], I[i]]; m.slab(a, n * t, 'pale', 0.004)
    screen([(11.88, -0.9, 1.75), (12.17, 0.05, 1.76), (12.06, 0.045, 2.215), (11.84, -0.7, 2.195)]); screen([(12.14, 0.53, 1.74), (11.89, 1.03, 1.72), (11.85, 0.99, 1.87), (12.1, 0.53, 1.89)], 0.03)
    if not OLD: scanner(m)
    posts(m)
def scanner(m):
    # mast, raked aft: the scanner on a bracket before it, two lamps, a whip
    a, b = V((12.36, 0.085, 1.7)), V((11.937, 0.139, 3.09)); k = lambda t: a.lerp(b, t); m.tube([a, k(0.62), b], [0.036, 0.034, 0.022], 'blue', 14); m.turned([(0, 0.03), (0.03, 0.034), (0.07, 0.034), (0.075, 0)], b - V((0, 0, 0.03)), b - a, 'dark', 14); m.box((12.28, 12.44), (0.01, 0.17), (1.69, 1.73), 'blue', 0.008)
    d = V((12.34, 0.133, 2.695)); R = 0.215; m.beam(k(0.62) + V((0, 0, 0)), d + V((0, 0, -0.17)), 0.06, 0.05, 'blue'); m.turned([(-0.17, 0.04), (-0.165, 0.11), (-0.12, 0.155), (-0.055, 0.17)], d, (0, 0, 1), 'navy3', 36); m.turned([(-0.06, 0.15), (-0.055, R - 0.02), (-0.045, R), (0.07, R - 0.006), (0.09, R - 0.025), (0.1, R - 0.1), (0.104, 0)], d, (0, 0, 1), 'tub', 44)
    for a0 in (0.0, 2.1, 4.2):
        n = len(m.parts); m.words('FURUNO', (0, 0, 0), (1, 0, 0), (0, 0, 1), 0.058, 'navy3', SANS)
        for part in m.parts[n:]:
            for v in part.vertices: t = a0 - 0.8 + v.co.x / R; r = R + 0.0015 + abs(v.co.y) * 0.5; v.co = d + V((math.cos(t) * r, math.sin(t) * r, -0.02 + v.co.z))
            part.update()
    m.box((12.24, 12.39), (0.04, 0.11), (2.22, 2.29), 'dark', 0.012); m.box((12.11, 12.25), (0.05, 0.15), (2.48, 2.54), 'dark', 0.012); w = V((11.92, 0.09, 2.6)); m.beam(k(0.6), w, 0.02, 0.012, 'galv'); m.tube([w + V((0, 0, -0.03)), w + V((0, 0, 0.1))], 0.013, 'tub', 10); m.tube([w + V((0, 0, 0.1)), w + V((-0.06, 0, 0.5)), w + V((-0.12, 0, 0.95))], [0.006, 0.0045, 0.003], 'tub', 6)
    m.tube([k(0.0) + V((-0.03, 0.03, 0.02)), k(0.3) + V((-0.03, 0.02, 0)), k(0.6) + V((-0.03, 0.02, 0))], 0.008, 'dark', 6)
def posts(m):
    # red posts: one forward, one at each quarter; blue ones by the rail with lines on them, and a steel pole at each
    def post(x, y, z0, z1, w=0.075): m.sheet([[V((x + sx * r, y + sy * r, z)) for sx, sy in [(math.cos(t) * (abs(math.cos(t)) ** 4 + abs(math.sin(t)) ** 4) ** -0.25, math.sin(t) * (abs(math.cos(t)) ** 4 + abs(math.sin(t)) ** 4) ** -0.25) for t in np.linspace(0, 2 * math.pi, 25)]] for z, r in ((z0, w), (z0 + (z1 - z0) * 0.55, w * 0.9), (z1 - 0.07, w * 0.98), (z1 - 0.012, w * 1.05), (z1, w * 0.98), (z1 + 0.004, 0.001))], 'red2', flip=True)
    post(13.25, 0.083, 1.68, 2.22); [post(0.27, q * 1.057, 1.33, 1.614) for q in (1, -1)]
    for x, y, px, py in ((5.752, -1.7, 6.04, -1.686), (5.783, 1.76, 6.085, 1.747)):
        q = 1 if y > 0 else -1; m.box((x - 0.05, x + 0.05), (y - q * 0.1 - 0.05, y - q * 0.1 + 0.05), (0.9, 1.41), 'blue', 0.012); m.box((x - 0.065, x + 0.065), (y - q * 0.1 - 0.065, y - q * 0.1 + 0.065), (1.385, 1.425), 'blue', 0.012); c = V((x, y - q * 0.1, 1.3)); [m.tube([c + V((math.cos(a) * 0.075, math.sin(a) * 0.075, -0.022 * i + 0.01 * math.sin(a * 2 + i))) for a in np.linspace(0, 2 * math.pi, 15)], 0.011, 'rope3', 6) for i in range(3)]; coil(m, c + V((0.02, -q * 0.09, -0.17)), 0.12, 4, (0, -q, 0.15), 1.5, 'rope3')
        m.tube([(px, py - q * 0.03, 0.95), (px, py - q * 0.03, 2.02)], 0.019, 'steel', 12); m.turned([(0, 0.022), (0.03, 0.022), (0.034, 0)], (px, py - q * 0.03, 2.01), (0, 0, 1), 'dark', 12)
    coil(m, V((12.5, -0.47, 1.745)), 0.27, 6, (0.03, -0.05, 1), 0.75, 'rope3'); coil(m, V((0.45, -0.83, 1.35)), 0.31, 6, (0, 0, 1), 0.85, 'rope3'); coil(m, V((0.43, -0.82, 1.4)), 0.25, 4, (0.05, 0, 1), 0.85, 'rope3')
    m.tube([(0.27, -1.14, 1.39), (0.18, -1.27, 1.38), (0.09, -1.39, 1.23), (0.07, -1.44, 1.13)], 0.011, 'rope3', 7); m.tube([(0.33, 1.15, 1.38), (0.55, 1.0, 1.345), (0.8, 0.95, 1.33), (0.94, 1.02, 1.29), (1.02, 1.17, 1.15)], 0.009, 'rope3', 6)
    # cleats and short lines on the capping
    for q in (1, -1):
        for x in (2.6, 4.7, 7.4, 9.5, 11.7): c = flip(at(x, RZ(x)) + V((0, -0.06, CAP + 0.004)), q); m.box((c.x - 0.03, c.x + 0.03), (c.y - 0.012, c.y + 0.012), (c.z, c.z + 0.03), 'galv', 0.004); m.tube([c + V((-0.075, 0, 0.035)), c + V((0.075, 0, 0.035))], 0.009, 'galv', 8)

def raft(m):  # the life raft in its white case on a blue cradle, red straps round it; the flagstaff, and a pair of loudhailers on a post
    if not OLD: case(m)
    staff(m)
def case(m):
    c = V((0.4, 0.0, 1.79)); r = 0.285; h = 0.692; Y, X, Z = V((0, 1, 0)), V((1, 0, 0)), V((0, 0, 1)); m.turned([(-h, 0), (-h + 0.004, 0.17), (-h + 0.03, 0.235), (-h + 0.08, r - 0.012), (-h + 0.14, r)] + [(s + d, r + o) for s in (-0.3, 0.0, 0.3) for d, o in ((-0.035, 0), (-0.028, 0.007), (0.028, 0.007), (0.035, 0))] + [(h - 0.14, r), (h - 0.08, r - 0.012), (h - 0.03, 0.235), (h - 0.004, 0.17), (h, 0)], c, Y, 'tub', 48)
    m.slab([c + Y * a + X * b - Z * 0.03 for a, b in ((h + 0.02, 0.17), (h - 0.05, r - 0.01), (h - 0.16, r + 0.03), (-h + 0.16, r + 0.03), (-h + 0.05, r - 0.01), (-h - 0.02, 0.17), (-h - 0.02, -0.17), (-h + 0.05, -r + 0.01), (-h + 0.16, -r - 0.03), (h - 0.16, -r - 0.03), (h - 0.05, -r + 0.01), (h + 0.02, -0.17))], Z * 0.045, 'tub', 0.008)
    ring = lambda s, w, mat, r2, lean=0.0: m.sheet([[c + Y * (s + d + lean * math.sin(t)) + (X * math.cos(t) + Z * math.sin(t)) * (r2 + (0.03 * max(0, 1 - abs(math.sin(t)) * 6))) for d in (-w, w)] for t in np.linspace(0, 2 * math.pi, 49)], mat, flip=False)
    [ring(s, 0.008, 'blue2', r + 0.011) for s in (0.52, 0.2, -0.16, -0.5)]; [ring(s, 0.026, 'strapred', r + 0.013, l) for s, l in ((0.27, -0.12), (-0.27, 0.12))]
    m.tube([c + Y * s + X * (r + 0.02) + Z * z for s, z in ((0.62, -0.04), (0.45, -0.12), (0.2, -0.17), (-0.05, -0.1), (-0.12, -0.16))], 0.007, 'rope3', 6); sphere(m, c + V((r + 0.03, -0.12, -0.17)), 0.035, 'gold')
    for y in (-0.42, 0.42): m.slab([(c.x + s, y - 0.035, z) for s, z in ((-0.38, 1.33), (0.42, 1.31), (0.42, 1.4), (0.26, 1.48), (0.16, 1.55), (0, 1.52), (-0.16, 1.55), (-0.26, 1.48), (-0.38, 1.4))], (0, 0.07, 0), 'blue', 0.008)
    for x in (0.15, 0.64): m.box((x - 0.035, x + 0.035), (-0.55, 0.55), (1.42, 1.48), 'blue', 0.006)
def staff(m):
    a, b = V((0.02, -0.21, 1.35)), V((-0.666, -0.274, 3.044)); m.tube([a, b], [0.026, 0.019], 'blue', 12); m.turned([(0, 0.02), (0.01, 0.045), (0.03, 0.045), (0.04, 0)], b, b - a, 'blue', 16); m.box((-0.03, 0.09), (-0.27, -0.15), (1.34, 1.43), 'blue', 0.01)
    n = len(m.parts); ensign(m, b - V((-0.36, 0, 1.12)) * 1.0, (-0.36, 0, 1.12), (0.95, 0.52), (-0.42, 0.06, -0.9)); drop = [p for p in m.parts[n:n + 2]]; [m.parts.remove(p) for p in drop]  # her own staff stands in for the one it comes with
    if OLD: return
    p = V((0.69, 0.47, 1.32)); t = V((0.736, 0.352, 2.25)); m.beam(p, t, 0.075, 0.06, 'blue', (1, 0, 0)); m.box((0.69, 0.77), (0.31, 0.39), (2.24, 2.32), 'dark', 0.012); m.slab([(0.6, 0.5, 1.32), (0.82, 0.5, 1.32), (0.75, 0.47, 1.52), (0.66, 0.47, 1.52)], (0, 0.03, 0), 'blue', 0.004); m.beam((0.76, 0.31, 2.16), (0.78, 0.6, 2.16), 0.03, 0.03, 'galv')
    for y in (0.36, 0.58): c = V((0.82, y, 2.15)); m.turned([(-0.1, 0.0), (-0.098, 0.035), (-0.05, 0.042), (-0.02, 0.045), (0.02, 0.055), (0.1, 0.085), (0.12, 0.092), (0.122, 0.086), (0.05, 0.05), (0.02, 0.03)], c, (1, 0.05, 0), 'tub', 28); m.turned([(0.03, 0.055), (0.06, 0.035), (0.075, 0)], c, (1, 0.05, 0), 'faint', 18)

def gear(m):  # her fenders, each on a line from the capping
    def tie(x, q, e): t = at(x, RZ(x)); n = out(x, RZ(x)); P = lambda o, h: flip(t + n * o + V((0, 0, h)), q); m.tube([e, e.lerp(P(0.055, 0), 0.6), P(0.056, CAP * 0.6), P(0.03, CAP + 0.012), P(-0.14, CAP + 0.014), P(-0.17, CAP - 0.02), P(-0.17, -0.12)], 0.008, 'line', 6)
    def ball(x, z, r, q, mat, top=None):
        y = max(at(x, z + d * r).y + 0.036 - r * (1 - math.sqrt(max(0, 1 - d * d))) for d in (-0.6, 0, 0.5, 0.8)); c = V((at(x, z).x, q * (y + r + 0.004), z)); up = V((0, -q * 0.14, 1)).normalized(); m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.6, 22)], c, up, mat, 32); m.turned([(r * 1.004 * math.cos(s), r * 1.004 * math.sin(s)) for s in (0.75, 0.6, 0.45, 0.36)] + [(r * 1.08, r * 0.24), (r * 1.22, r * 0.17), (r * 1.26, 0)], c, up, top or mat, 28); tie(x, q, c + up * r * 1.22)
    def pear(x, z, q, r=0.105):
        y = max(at(x, z + d).y for d in (-0.1, 0, 0.1, 0.2)) + 0.03; c = V((x, q * (y + r), z - 0.03)); up = V((0, -q * 0.1, 1)).normalized(); m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, math.pi * 0.5, 10)] + [(r * 0.6, r * 0.93), (r * 1.2, r * 0.74), (r * 1.7, r * 0.48), (r * 1.95, r * 0.3), (r * 2.08, r * 0.17), (r * 2.1, 0)], c, up, 'fend', 24); tie(x, q, c + up * r * 2.0)
    for q in (1, -1): [pear(x, z, q) for x, z in ((8.12, 1.06), (6.3, 0.95), (4.44, 0.84), (3.21, 0.8), (1.87, 0.81))]; ball(11.69, 1.37, 0.17, q, 'fend2')
    ball(9.98, 1.2, 0.185, -1, 'pink', 'navy2'); ball(0.1, 0.93, 0.19, -1, 'fend2'); ball(0.1, 0.93, 0.19, 1, 'navy2'); ball(9.98, 1.2, 0.185, 1, 'fend2', 'navy2')

def boat(): m = Vessel('britannia-old' if OLD else 'britannia'); hull(m); names(m); inside(m); fittings(m); raft(m); gear(m); return m.done(looks())
def looks():
    k = looks_(); return {**k, 'grey': G.looks()['boards'], 'pale': k['deck']} if OLD else k
def looks_():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    return {**G.looks(), 'hull': g((0.012, 0.125, 0.45), 0.25, 0.14, 0.04, (0.2, 0.3, 0.42), 0.27), 'blue': g((0.02, 0.18, 0.55), 0.25, 0.15, 0.06, (0.3, 0.38, 0.45), 0.33), 'blue2': g((0.008, 0.07, 0.27), 0.25, 0.14, 0.05, (0.15, 0.2, 0.3), 0.35), 'pale': g((0.24, 0.56, 0.7), 0.25, 0.15, 0.05, (0.35, 0.42, 0.44), 0.4), 'white': g((0.78, 0.79, 0.76), 0.25, 0.14, 0.05, (0.45, 0.42, 0.36), 0.3), 'red2': g((0.48, 0.012, 0.018), 0.2, 0.12, 0.05, (0.35, 0.12, 0.1), 0.3), 'boot': g((0.17, 0.02, 0.022), 0.3, 0.3, 0.08, (0.1, 0.05, 0.04), 0.6),
        'grey': g((0.42, 0.45, 0.47), 0.4, 0.25, 0.08, (0.27, 0.27, 0.26), 0.55), 'floor': g((0.16, 0.14, 0.12), 0.5, 0.35, 0.1, (0.1, 0.09, 0.08), 0.8), 'deck': g((0.4, 0.55, 0.6), 0.4, 0.25, 0.08, (0.3, 0.33, 0.33), 0.55), 'iron': g((0.05, 0.05, 0.045), 0.4, 0.4, 0.3, (0.16, 0.08, 0.04), 0.7), 'weed': g((0.03, 0.09, 0.08), 0.4, 0.4, 0.2, (0.12, 0.07, 0.04), 0.7), 'rust2': g((0.45, 0.3, 0.12), 0.6, 0.5, 0.2, (0.3, 0.12, 0.04), 0.7),
        'board': flat((0.8, 0.8, 0.78), 0.35), 'signred': flat((0.5, 0.015, 0.02), 0.4), 'gold': flat((0.55, 0.36, 0.08), 0.4), 'sign': flat((0.75, 0.5, 0.02), 0.45), 'faint': flat((0.4, 0.42, 0.44), 0.5), 'navy2': flat((0.012, 0.014, 0.07), 0.45), 'navy3': flat((0.015, 0.05, 0.25), 0.35), 'strapred': flat((0.5, 0.05, 0.02), 0.7), 'pink': g((0.72, 0.12, 0.1), 0.2, 0.15, 0.05, (0.5, 0.3, 0.28), 0.45), 'line': rope((0.12, 0.13, 0.15), (0.05, 0.05, 0.06)), 'rope3': rope((0.46, 0.44, 0.38), (0.26, 0.25, 0.21)), 'fend2': g((0.72, 0.7, 0.63), 0.4, 0.2, 0.05, (0.4, 0.36, 0.28), 0.45), 'fend': g((0.47, 0.45, 0.4), 0.5, 0.35, 0.08, (0.35, 0.31, 0.25), 0.5)}

# where each photograph was taken from: eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (16.9563, -30.2662, 5.2703, 7.3675, -3.5785, 1.9839, 7.9558, 659.2243, 500.4193, 0.016), (60, 340, 1460, 690)), ('B', (94.8584, -45.134, 4.8011, 8.1861, -0.152, 1.4644, 9.5326, 829.6699, 512.9477, 0.0155), (140, 260, 1340, 770)),
    ('D', (-39.5353, -8.4618, 8.6323, 8.5907, 0.6978, 0.7782, 8.9791, 769.5546, 507.1522, -0.0155), (250, 60, 1250, 910)), ('E', (-80.8033, -29.7347, 8.408, 7.4049, 2.2779, 2.2492, 9.4198, 719.0991, 510.7966, -0.0148), (420, 380, 1400, 900)), ('F', (22.5473, -6.5284, 3.8905, 9.3444, 0.4937, 1.2368, 7.763, 818.4773, 532.3126, 0.0017), (140, 190, 1320, 970)))
LOOKS = (('nose', (24, -10, 5), (10, 0, 1), 45), ('aft', (-8, 7, 5), (4.5, 0, 0.9), 42), ('well', (-1.5, -1.0, 4.2), (6, 0, 0.8), 28), ('helm', (8.6, 0.9, 2.6), (12.2, -0.1, 1.5), 30), ('fore', (17.5, 4, 4.2), (12.6, 0, 1.8), 45), ('high', (12, 8, 9), (7, 0, 0.7), 38))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-7.165, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
