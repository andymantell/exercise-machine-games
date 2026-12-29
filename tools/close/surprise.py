# Surprise, a launch of St Mary's with a wheelhouse, as on 22 July 2008; and with "late", as in the pictures in the accident report of 2016. From four of Ian Boyle's photographs (Simplon Postcards: 2549, 2556, 2876 and 2931) and two in the Marine Accident Investigation Branch's
# report 14/2017 (its figures of the whole boat, at sea and ashore), solved together for where each was taken from and where her points and lines are, her two sides taken as alike: typically 1 to 3 pixels off, which is 1 to 2 cm. Her length, 14.29 m, is the report's; the solved keel came
# out at 0.69 m down against the 0.74 m draught it gives. The wheelhouse inside is from the report's picture of it. Judged: her bottom, the floors, the well's inside before 2016, what of the wheelhouse was there in 2008. The people and what they carried are left out. x runs from the stern to the bow, y to port; 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve, CubicSpline
from vessel import *
from mathutils.geometry import tessellate_polygon
import looks as L, goldenspray as G
LATE = 'late' in sys.argv
flip = lambda p, q: V((p[0], p[1] * q, p[2])); A_, END = 0.07, 14.1; clip = lambda x, b=END: min(b, max(A_, x)); SANS = FONT
E7 = lambda a, b, v: (lambda c: (lambda x: float(c(min(b, max(a, x))))))(CubicSpline(np.linspace(a, b, 7), v))
RY, RZ = E7(0.06, 14.1, (1.45, 1.91, 2.14, 2.06, 1.83, 1.37, -0.08)), E7(0.06, 14.1, (1.14, 1.14, 1.10, 1.11, 1.23, 1.42, 1.74))  # the foot of her rubber aft and of her white forward; y is to the rubber's face
LY, LZ = E7(0.06, 14.0, (1.29, 1.70, 1.96, 1.96, 1.77, 1.23, -0.02)), E7(0.06, 14.0, (0.56, 0.48, 0.44, 0.43, 0.53, 0.73, 1.10))  # the low strake
BY, BZ = E7(7.0, 14.15, (1.21, 1.55, 1.69, 1.64, 1.42, 0.89, -0.07)), E7(7.0, 14.15, (1.53, 1.55, 1.60, 1.69, 1.78, 1.90, 2.04))  # the foot of her blue rail forward, good from 9.4
WA = E7(1, 13.75, (0.9, 1.36, 1.65, 1.75, 1.57, 1.01, 0.0))  # half her width at the water
bent = lambda a, b: (lambda x: float(np.interp(x, a, b)))
FOOT = bent((8.1, 8.78, 9.16, 9.4, 9.8), (1.14, 1.20, 1.535, 1.60, 1.635)); HEAD = bent((8.0, 8.2, 9.24, 9.42, 9.7, 10.04, 11, 11.83, 13, 14.15), (1.14, 1.18, 1.725, 1.748, 1.77, 1.796, 1.846, 1.909, 2.04, 2.18))  # the sloping board that joins her two heights: its foot and its head
foot = lambda x: float(FOOT(max(8.1, x))) if x < 9.6 else BZ(x) if x > 9.8 else float(FOOT(9.6)) + (BZ(9.8) - float(FOOT(9.6))) * (x - 9.6) / 0.2
head = lambda x: float(HEAD(clip(x, 14.15))) if x > 8.05 else RZ(x) + 0.05
TOPY = Curve((7.0, 8.2, 8.78, 9.16, 9.4), (2.0, 1.90, 1.82, 1.745, BY(9.4))); topy = lambda x: RY(x) - 0.05 if x < 7 else float(TOPY(x)) if x < 9.4 else BY(x)
BT = Curve((0, 5, 8, 9.5, 11, 12, 13, 13.7, 14.1), (0.03, 0.03, 0.063, 0.083, 0.108, 0.115, 0.127, 0.147, 0.16)); RF = Curve((0, 6, 6.9, 8, 9.5, 11, 12, 13, 13.7, 14.1), (0.031, 0.031, 0.048, 0.09, 0.132, 0.211, 0.267, 0.328, 0.376, 0.4))  # the top of her navy, and of the white over it
if LATE: BT = Curve((0, 5, 8, 11, 13, 14.1), (0.03, 0.03, 0.05, 0.09, 0.12, 0.15)); RF = Curve((0, 5, 8, 11, 13, 14.1), (0.09, 0.1, 0.14, 0.235, 0.32, 0.38))
KZ = Curve((0.07, 1.0, 3, 6, 9, 12, 13.2, 13.7, 14.1), (-0.14, -0.27, -0.43, -0.53, -0.56, -0.53, -0.43, -0.2, 0.1)); TX = Curve((-0.8, 0.05, 0.25, 0.65, 1.25), (0.55, 0.29, 0.13, 0.10, 0.05))
TRY = Curve((-0.14, 0.05, 0.25, 0.45, 0.65, 0.85, 1.05, 1.25), (0.3, 0.84, 1.10, 1.25, 1.33, 1.37, 1.38, 1.38)); SX = Curve((-0.66, -0.59, -0.48, -0.29, 0.157, 0.62, 1.106, 1.73, 1.95, 2.15, 2.3), (12.93, 13.38, 13.64, 13.81, 13.97, 14.02, 14.08, 14.19, 14.232, 14.244, 14.24))  # her stern's edge; the front of her stem
CAP = 0.075; F_ = 0.3; SEAT = 0.68
def at(x, z):  # her side at a height
    x = clip(x); k = float(KZ(x)); wa = max(0.045, 0.05 + 0.28 * (13.9 - x) if x > 13 else 0, WA(max(1.0, x)) if x > 1 else 0.9 - (1 - x) * 0.14); pts = [(k, 0.045), (k + (0 - k) * 0.4, max(0.05, wa * 0.66)) if k < -0.04 else (k + 0.02, 0.046), (max(0.0, k + 0.04), wa), (LZ(x), max(0.05, LY(x) - 0.03)), (RZ(x), max(0.05, RY(x) - 0.05))]
    zt = max(head(x), RZ(x) + 0.12); pts.append((zt, max(0.05, topy(x)))); zs, ys = zip(*pts); z_ = min(max(z, k), zt); y = float(Curve(zs, ys)(z_)); near = max(0, 1 - (x - A_) / 0.7) ** 1.5; y = y * (1 - near) + float(TRY(min(1.25, max(-0.14, z)))) * near
    s = max(0, 1 - (x - A_) / 0.8); b = max(0, (x - 13.0) / 1.1) ** 2; return V((x + (float(TX(max(-0.8, min(1.25, z)))) - A_) * s + (float(SX(max(-0.66, min(2.3, z)))) - 0.07 - END) * b, max(0.045, y), z))
XS = np.unique(np.r_[8.2, 8.78, 9.16, 9.24, 9.4, np.linspace(A_, 8.0, 40), np.linspace(8.0, 9.8, 31), np.linspace(9.8, 10.5, 5), 10.5 + (END - 10.5) * (1 - (1 - np.linspace(0, 1, 40)[1:]) ** 1.3)].round(4))
def out(x, z): a, b = at(x - 0.06, z), at(x + 0.06, z); d = (b - a).normalized(); return V((-d.y, d.x, 0))
def line(xs, z): return [(at(x, z(x)), out(x, z(x))) for x in xs]
def run(m, P, prof, mat, smooth=True, ends=True, sides=(1, -1)):  # a moulding along her side. prof: [out, up]
    for q in sides:
        g = [[flip(p + n * (max(o, 0.012 - p.y) if o < 0 else o) + V((0, 0, h)), q) for o, h in prof] for p, n in P]; m.sheet(g, mat, smooth=smooth)
        if ends: [m.sheet([[r[j], r[-1 - j]] for j in range((len(prof) + 1) // 2)], mat, smooth=False) for r in (g[0], g[-1])]
round_ = lambda r, h, n=9: [(r * math.cos(t) - (0.01 if abs(t) > 1.5 else 0), h * math.sin(t)) for t in np.linspace(-1.6, 1.6, n)]
rub = lambda h: [(-0.01, 0.0), (0.02, 0.0), (0.042, 0.012), (0.05, h * 0.3), (0.052, h * 0.5), (0.05, h * 0.7), (0.042, h - 0.012), (0.02, h), (-0.01, h)]
SPAN = lambda a, b: np.unique(np.r_[a, [x for x in XS if a < x < b], b])

def hull(m):
    kz = lambda x: float(KZ(x)); bt = lambda x: float(BT(x)); rf = lambda x: float(RF(x)); lip = lambda x: head(x) - 0.01
    for q in (1, -1):
        for a, b, n, mat, x0 in ((kz, bt, 13, 'boot', 0), (bt, rf, 3, 'white', 0 if LATE else 6.0), (bt if False else rf, RZ, 18, 'hull', 0), (RZ, lip, 0, 'white', 8.05)): m.sheet([[flip(at(x, a(x) + (b(x) - a(x)) * k), q) for k in (np.linspace(0, 1, n) if n else (0, 0.12, 0.3, 0.5, 0.7, 0.82, 0.92, 1))] for x in XS if x > x0], mat, flip=q > 0)
        xs = [x for x in XS if x < 8.3]; m.sheet([[flip(at(x, RZ(x) + h), q) for h in (0, CAP)] for x in xs], 'hull', flip=q > 0)
    # the stern, flat
    J = np.linspace(-1, 1, 11)
    for zs, mat in ((np.linspace(-0.14, 0.03, 5), 'boot'), (np.linspace(0.03, 0.09, 3), 'white' if LATE else 'hull'), (np.linspace(0.09, 1.22, 18), 'hull')): m.sheet([[V((at(A_, z).x, at(A_, z).y * j, z)) for j in J] for z in zs], mat)
    m.sheet([[V((at(A_, -0.14).x + 0.35 * k, 0.3 * j * (1 - k), -0.14 - 0.13 * k)) for j in J] for k in (0, 1)], 'boot')
    P = lambda a, b, z: line(SPAN(a, b), z); round_low = [(-0.01, -0.03), (0.02, -0.026), (0.036, -0.01), (0.036, 0.01), (0.02, 0.026), (-0.01, 0.034)]
    run(m, P(0.12, 13.98, LZ), round_low, 'hull')
    # rubber along her side, and round on to the stern in two pieces; forward of it a painted strake
    x1 = 8.42 if LATE else 10.65; run(m, P(0.06, x1, RZ), rub(0.1), 'rubber'); run(m, P(x1, 13.32, RZ), [(-0.01, 0.0), (0.03, 0.0), (0.04, 0.008), (0.04, 0.05), (0.03, 0.06), (-0.01, 0.062)], 'blue' if LATE else 'hull', smooth=False)
    if LATE:  # and up the slope and along her rail to the bow
        g = lambda x: head(x) - 0.105; run(m, [(at(x, max(RZ(x) + 0.02, g(x))), out(x, g(x))) for x in SPAN(8.3, 14.02)], rub(0.1), 'rubber')
    X = float(TX(1.2)); r = rub(0.1)
    for q in (1, -1): m.sheet([[V((X - 0.004 - o, y * q, 1.14 + h)) for o, h in r] for y in np.linspace(0.78 if q > 0 else 0.52, 1.36, 6)], 'rubber'); m.sheet([[V((A_ + 0.02 + (-0.075 - o * 0.6) * math.cos(a) * 1.0, q * (1.365 + (0.05 + o) * math.sin(a)), 1.14 + h)) for o, h in r] for a in np.linspace(0, math.pi * 0.5, 7)], 'rubber')
    # capping aft: a flat board inside the rubber
    run(m, P(0.1, 8.5, RZ), [(0.0, CAP - 0.02), (0.012, CAP), (0.0, CAP + 0.006), (-0.15, CAP + 0.006), (-0.158, CAP), (-0.158, CAP - 0.03), (-0.1, CAP - 0.035)], 'blue', smooth=False)
    # the sloping board and her raised rail
    for q in (1, -1):
        lo = lambda x: max(RZ(x) + 0.06, foot(x)); xs = SPAN(8.1, END); g = []
        for x in xs: a, b, n = at(x, lo(x)), at(x, head(x)), out(x, head(x)); i = lambda p, d: p + n * max(-d, 0.012 - p.y); g.append([flip(p, q) for p in (a - n * 0.0, a + n * 0.026, a + n * 0.032 + V((0, 0, 0.008)), b + n * 0.032 - V((0, 0, 0.012)), b + n * 0.022, i(b, 0.13), i(b, 0.135) - V((0, 0, 0.05)))])
        m.sheet(g, 'blue', smooth=False, face=None if LATE else (lambda i, j: 'iron' if xs[i] > 13.92 and j in (2, 3) else 'blue'))
        # an iron plate's seam down her side
        m.sheet([[flip(at(6.3 + d, z) + out(6.3, z) * 0.002, q) for d in (-0.005, 0.005)] for z in np.linspace(0.53, RZ(6.3) - 0.01, 6)], 'faint', smooth=False)
    # stem: a post with a head above the rail
    zf = [(z, float(SX(z))) for z in (2.24, 2.15, 1.95, 1.73, 1.4, 1.106, 0.8, 0.62, 0.38, 0.157, 0.0, -0.15, -0.29, -0.4, -0.48, -0.56, -0.62)]; keel = [(-0.66, 12.93), (-0.69, 12.2), (-0.7, 8.0), (-0.73, 4.0), (-0.74, 0.7)]
    face = [V((14.2, 0, 2.29)), V((14.235, 0, 2.275))] + [V((x, 0, z)) for z, x in zf] + [V((x, 0, z)) for z, x in keel]; back = [V((14.08, 0, 2.27)), V((14.06, 0, 2.24))] + [V((x - (0.17 if z > -0.05 else 0.3), 0, z + (0 if z > -0.05 else 0.16))) for z, x in zf] + [V((x, 0, float(KZ(clip(x))) + 0.06)) for z, x in keel]
    for i0, i1, mat in ((0, 4, 'stem' if LATE else 'blue'), (3, 6, 'white'), (5, 11, 'hull'), (10, 12, 'white'), (11, 25, 'boot')):
        g = [[b + V((0, 0.06, 0)), f + V((-0.05, 0.062, 0)), f + V((-0.012, 0.05, 0)), f + V((0, 0.03, 0)), f + V((0, -0.03, 0)), f + V((-0.012, -0.05, 0)), f + V((-0.05, -0.062, 0)), b + V((0, -0.06, 0))] for f, b in list(zip(face, back))[i0:i1]]; m.sheet(g, mat, smooth=False)
        if not i0: m.sheet([[g[0][j], g[0][7 - j]] for j in range(4)], mat, smooth=False); m.sheet([[r[0], r[7]] for r in g], mat, smooth=False)
    # rudder, hung on the stern in iron pins; her two screws, one on her centreline and one to starboard as the report has it
    x = lambda z: float(TX(z)); m.slab([(x(0.95) - 0.01, 0.028, 0.95), (x(0.95) - 0.085, 0.028, 0.95), (x(0.4) - 0.1, 0.028, 0.4), (-0.1, 0.028, 0.02), (-0.34, 0.028, -0.2), (-0.34, 0.028, -0.68), (0.18, 0.028, -0.72), (0.27, 0.028, 0.0), (x(0.4) - 0.01, 0.028, 0.4)], (0, -0.056, 0), 'hull', 0.01, ); [m.box((x(z) - 0.1, x(z) + 0.02), (-0.045, 0.045), (z - 0.02, z + 0.02), 'iron', 0.006) for z in (0.85, 0.32)]
    m.slab([(0.6, 0.05, -0.76), (0.6, 0.05, -0.3), (2.5, 0.05, -0.38), (2.5, 0.05, -0.74)], (0, -0.1, 0), 'boot', 0.01)
    for y in (0.0, -0.55):
        c = V((0.46 if y == 0 else 1.35, y, -0.47)); m.turned([(-0.06, 0.04), (0, 0.055), (0.06, 0.05), (0.1, 0)], c, (-1, 0, 0), 'bronze', 14); m.tube([c + V((1.3 if y else 0.4, 0, 0.12 if y else 0)), c], 0.024, 'bronze', 10)
        for i in range(3): a = i * math.pi * 2 / 3 + 0.4; m.slab([c + V((0.045 * s, 0, 0)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.05, 0.02), (-1, 0.15, 0.09), (0, 0.22, 0.03), (1, 0.15, 0.09), (1, 0.05, 0.02))], (0.01, 0, 0), 'bronze', 0.003)

# the letters of her name as they are on her boards, wide with wedges for feet: no face of type was found that has them, so each is drawn by its outline, read off a photograph. Runs of points are smooth curves, joined at corners; (0 to 1) is a letter's height
def curve(p, n=6):
    p = np.array(p, float)
    if len(p) == 2: return p[:1]
    q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); t = np.linspace(0, 1, n, endpoint=False)[:, None]; return np.vstack([0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3) for a, b, c, d in zip(q, q[1:], q[2:], q[3:])])
def hole(x0, x1, y0, y1, r=0.09): return [((x0 + x1) / 2 + a, (y0 + y1) / 2 + b) for a, b in rounded(x1 - x0, y1 - y0, r, 5)]
STEM = [(0.23, 0.01), (0.37, 0.12), (0.45, 0.28), (0.47, 0.5), (0.47, 0.72), (0.41, 0.85), (0.3, 0.975)]  # the left of an R, P or E, from its foot up
GLYPH = {'S': (1.0, [[(0.98, 0.985), (0.93, 0.7)], [(0.93, 0.7), (0.85, 0.79), (0.72, 0.85), (0.52, 0.87), (0.35, 0.855), (0.28, 0.79), (0.33, 0.73), (0.48, 0.69), (0.68, 0.645), (0.86, 0.57), (0.97, 0.46), (1.01, 0.33), (0.97, 0.17), (0.86, 0.06), (0.7, 0.005), (0.53, 0.0), (0.36, 0.035), (0.2, 0.095), (0.01, 0.03)], [(0.01, 0.03), (0.06, 0.39)], [(0.06, 0.39), (0.16, 0.28), (0.3, 0.195), (0.46, 0.15), (0.62, 0.14), (0.74, 0.17), (0.785, 0.24), (0.73, 0.305), (0.58, 0.335), (0.38, 0.375), (0.2, 0.44), (0.09, 0.55), (0.055, 0.68), (0.09, 0.82), (0.2, 0.945), (0.38, 1.01), (0.56, 1.01), (0.7, 0.965), (0.82, 0.9), (0.98, 0.985)]], []),
    'U': (1.26, [[(0.0, 0.975), (0.68, 0.975)], [(0.68, 0.975), (0.53, 0.87), (0.43, 0.72), (0.39, 0.5), (0.385, 0.34), (0.44, 0.22), (0.56, 0.16), (0.7, 0.17), (0.82, 0.25), (0.88, 0.4), (0.9, 0.6), (0.88, 0.8), (0.77, 0.975)], [(0.77, 0.975), (1.26, 0.975)], [(1.26, 0.975), (1.11, 0.84), (1.03, 0.68), (1.0, 0.45), (0.95, 0.24), (0.83, 0.08), (0.64, 0.0), (0.47, 0.0), (0.28, 0.06), (0.16, 0.18), (0.11, 0.35), (0.13, 0.55), (0.14, 0.75), (0.09, 0.88), (0.0, 0.975)]], []),
    'R': (1.33, [STEM, [(0.3, 0.975), (0.97, 0.975)], [(0.97, 0.975), (1.2, 0.95), (1.4, 0.86), (1.49, 0.7), (1.45, 0.56), (1.34, 0.475), (1.2, 0.44)], [(1.2, 0.44), (1.31, 0.33), (1.39, 0.16), (1.53, 0.01)], [(1.53, 0.01), (1.14, 0.01)], [(1.14, 0.01), (1.09, 0.2), (1.04, 0.33), (0.94, 0.37), (0.79, 0.345), (0.73, 0.23), (0.79, 0.12), (0.9, 0.01)], [(0.9, 0.01), (0.23, 0.01)]], [hole(0.77, 1.17, 0.54, 0.805)]),
    'P': (1.29, [STEM, [(0.3, 0.975), (1.05, 0.975)], [(1.05, 0.975), (1.26, 0.93), (1.41, 0.81), (1.46, 0.64), (1.41, 0.49), (1.28, 0.385), (1.1, 0.335), (0.72, 0.32)], [(0.72, 0.32), (0.7, 0.21), (0.77, 0.11), (0.88, 0.01)], [(0.88, 0.01), (0.23, 0.01)]], [hole(0.74, 1.16, 0.485, 0.805)]),
    'I': (0.72, [[(0.0, 0.01), (0.14, 0.12), (0.21, 0.29), (0.225, 0.5), (0.23, 0.7), (0.17, 0.85), (0.04, 0.975)], [(0.04, 0.975), (0.72, 0.975)], [(0.72, 0.975), (0.58, 0.86), (0.505, 0.7), (0.49, 0.5), (0.485, 0.3), (0.53, 0.14), (0.64, 0.01)], [(0.64, 0.01), (0.0, 0.01)]], []),
    'E': (1.14, [STEM, [(0.3, 0.975), (1.43, 0.985)], [(1.43, 0.985), (1.42, 0.64)], [(1.42, 0.64), (1.33, 0.75), (1.18, 0.81), (0.8, 0.82)], [(0.8, 0.82), (0.77, 0.59)], [(0.77, 0.59), (0.93, 0.58), (1.06, 0.61), (1.14, 0.67)], [(1.14, 0.67), (1.12, 0.28)], [(1.12, 0.28), (1.05, 0.37), (0.93, 0.41), (0.73, 0.41)], [(0.73, 0.41), (0.72, 0.16)], [(0.72, 0.16), (1.03, 0.16), (1.24, 0.21), (1.39, 0.37)], [(1.39, 0.37), (1.36, 0.01)], [(1.36, 0.01), (0.23, 0.01)]], [])}
STARTS = (0.0, 1.22, 2.29, 3.67, 4.98, 6.67, 7.52, 8.42)  # where each stands along the board, in heights; the last ends at 9.85
def name(m, put, mat='signred'):  # SURPRISE, each point of it through put(along 0 to 9.85, up 0 to 1)
    for ch, x in zip('SURPRISE', STARTS):
        rings = [np.vstack([curve(s) for s in GLYPH[ch][1]])] + [np.array(h) for h in GLYPH[ch][2]]; V3 = [[V((a, b, 0)) for a, b in r] for r in rings]; flat = [p for r in V3 for p in r]; bm = bmesh.new(); face, back = ([bm.verts.new(put(p.x + x, p.y, d)) for p in flat] for d in (0.0015, 0)); n = 0  # a thin plate, as the lettering of every boat is: pack.mjs knows letters by that
        for t in tessellate_polygon(V3):
            if len(set(t)) == 3: bm.faces.new([face[i] for i in t]); bm.faces.new([back[i] for i in reversed(t)])
        for ring in V3:
            for i in range(len(ring)): j = (i + 1) % len(ring); bm.faces.new((face[n + i], face[n + j], back[n + j], back[n + i]))
            n += len(ring)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, mat)
def names(m):
    S = lambda x, z, o, q: flip(at(x, z) + out(x, z) * o, q); N0, N1 = 12.70, 13.81; lo = Curve((N0, 13.25, N1), (1.665, 1.73, 1.815)); hi = Curve((N0, 13.25, N1), (1.835, 1.9, 1.975))
    for q in (1, -1):
        xs = np.linspace(N0, N1, 26); m.sheet([[S(x, float(lo(x)) + (float(hi(x)) - float(lo(x))) * k, 0.012, q) for k in np.linspace(0, 1, 4)] for x in xs], 'board', smooth=False, flip=q > 0)
        L_ = np.r_[0, np.cumsum([(at(b, 1.8) - at(a, 1.8)).length for a, b in zip(xs, xs[1:])])]
        def put(u, v, d): s = 0.015 + u / 9.85 * (L_[-1] - 0.03); s = s if q < 0 else L_[-1] - s; x = float(np.interp(s, L_, xs)); return S(x, float(lo(x)) + (float(hi(x)) - float(lo(x))) * (0.09 + 0.82 * v), 0.014 + d, q)
        name(m, put); n = len(m.parts); m.words('.8M' if LATE else '0.8M', (0, 0, 0), (1, 0, 0), (0, 0, 1), 0.09, 'ink', SANS, 1.1)
        for part in m.parts[n:]:
            for v in part.vertices: v.co = S(13.76 - q * v.co.x, 0.215 + v.co.z, 0.014 - v.co.y, q)
            part.update()
        if not LATE: m.sheet([[S(x, z, 0.022, q) for z in (0.195, 0.205)] for x in np.linspace(13.63, 13.93, 6)], 'ink', smooth=False, flip=q > 0)
        m.sheet([[S(x, z, 0.012, q) for z in (0.112, 0.142)] for x in (7.13, 7.25, 7.37)], 'white', smooth=False, flip=q > 0)
        if not LATE: pennant(m, q, S)
def pennant(m, q, S):  # a white board with the islands' flag flying across it: blue, with a red cross edged in white
    A, B = [], []  # the board's corners in the photograph the flag was read from, and on her side
    for (x, y), (X, Z) in zip(((235, 665), (775, 860), (750, 1025), (145, 1180)), ((13.08, 1.50), (12.61, 1.345), (12.58, 1.23), (13.05, 1.14))): A += [[x, y, 1, 0, 0, 0, -X * x, -X * y], [0, 0, 0, x, y, 1, -Z * x, -Z * y]]; B += [X, Z]
    h = np.linalg.solve(np.array(A, float), B); pt = lambda x, y, o: S((h[0] * x + h[1] * y + h[2]) / (h[6] * x + h[7] * y + 1), (h[3] * x + h[4] * y + h[5]) / (h[6] * x + h[7] * y + 1), o, q)
    lerp = lambda a, b, t: (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); c = ((235, 665), (775, 860), (750, 1025), (145, 1180)); m.sheet([[pt(*lerp(lerp(c[0], c[1], u), lerp(c[3], c[2], u), v), 0.012) for v in np.linspace(0, 1, 7)] for u in np.linspace(0, 1, 9)], 'board', smooth=False)
    t = np.linspace(0, 1, 8); hi = CubicSpline(t, ((278, 780), (345, 750), (410, 755), (470, 797), (535, 865), (605, 910), (680, 916), (742, 900))); lo = CubicSpline(t, ((228, 1030), (290, 985), (350, 963), (420, 967), (490, 1004), (565, 1032), (645, 1033), (725, 990))); w = lambda u, v: lerp(lo(u), hi(u), v)
    for u0, u1, v0, v1, mat, o in ((0, 1, 0, 1, 'flagblue', 0.016), (0, 1, 0.34, 0.68, 'board', 0.02), (0.33, 0.47, 0, 1, 'board', 0.02), (0, 1, 0.4, 0.62, 'signred', 0.024), (0.37, 0.43, 0, 1, 'signred', 0.024)): m.sheet([[pt(*w(u, v), o) for v in np.linspace(v0, v1, 5)] for u in np.linspace(u0, u1, 30 if u1 - u0 > 0.5 else 5)], mat, smooth=False)

def sphere(m, c, r, mat, axis=(0, 0, 1)): m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.7, 22)] + [(r * 1.05, r * 0.26), (r * 1.2, r * 0.18), (r * 1.22, 0)], c, axis, mat, 32)
def post(m, x, y, z0, z1, w=0.075, mat='bitt'): m.sheet([[V((x + sx * r, y + sy * r, z)) for sx, sy in [(math.cos(t) * (abs(math.cos(t)) ** 4 + abs(math.sin(t)) ** 4) ** -0.25, math.sin(t) * (abs(math.cos(t)) ** 4 + abs(math.sin(t)) ** 4) ** -0.25) for t in np.linspace(0, 2 * math.pi, 25)]] for z, r in ((z0, w), (z0 + (z1 - z0) * 0.55, w * 0.85), (z1 - 0.07, w * 0.98), (z1 - 0.012, w * 1.05), (z1, w * 0.98), (z1 + 0.004, 0.001))], mat, flip=True)
inn = lambda x, z, d=0.09: V((at(x, z).x, max(0.03, at(x, z).y - d), z)); STERN = 1.0; HB = 11.45; crown = lambda x: head(x) + 0.07 * min(1, max(0, topy(x) / 1.0))  # the front of the after deck; the wheelhouse's forward bulkhead; the middle of her foredeck
def inside(m):
    J = np.linspace(-1, 1, 9); m.sheet([[(x, inn(x, F_).y * j, F_) for j in J] for x in np.linspace(0.4, HB + 0.02, 40)], 'floor'); side = 'pale' if LATE else 'inner'
    for q in (1, -1):
        f = lambda p: flip(p, q); top = lambda x: RZ(x) + CAP - 0.02 if x < 8.2 else head(x) - 0.03; xs = SPAN(0.4, HB)
        m.sheet([[f(inn(x, F_ - 0.03 + (top(x) - 0.17 - F_ + 0.03) * k)) for k in np.linspace(0, 1, 6)] for x in xs], side); m.sheet([[f(inn(x, top(x) - 0.19 + h, 0.09 + o)) for o, h in ((0.0, 0.0), (0.03, 0.0), (0.035, 0.01), (0.035, 0.185))] for x in xs], 'blue', smooth=False)  # a deep board round under the rail
        for i, x in enumerate(np.arange(1.7, 10.9, 0.52)):  # her frames, some of them broad knees
            big = i in (4, 8, 12, 15); w = 0.045 if big else 0.022; m.sheet([[f(inn(x + d, z) + V((0, o, 0))) for d, o in ((-w, 0.01), (-w, -0.05 if big else -0.03), (w, -0.05 if big else -0.03), (w, 0.01))] for z in np.linspace(SEAT, top(x) - 0.17, 4)], 'blue' if big else side, smooth=False)
        # a bench along each side, boarded in below
        xs = np.linspace(STERN - 0.05, 10.3, 40); e = lambda x: min(1.46, inn(x, SEAT).y - 0.28) if x < 8 else min(1.32, inn(x, SEAT).y - 0.28); m.sheet([[f(V((x, y, z))) for y, z in ((inn(x, SEAT).y + 0.02, SEAT), (e(x), SEAT), (e(x) - 0.008, SEAT - 0.008), (e(x) - 0.008, SEAT - 0.045), (e(x) + 0.02, SEAT - 0.05))] for x in xs], 'blue', smooth=False); m.sheet([[f(V((x, e(x) + 0.05, z))) for z in (F_, SEAT - 0.04)] for x in xs], side, smooth=False)
        for x in np.arange(1.6, 10.2, 0.86): m.box((x - 0.025, x + 0.025), sorted((q * (e(x) + 0.03), q * (e(x) + 0.055))), (F_, SEAT - 0.05), 'blue', 0.004)
        if LATE: m.slab([f((8.62, inn(8.62, 1.3).y, 1.3)), f((8.62, inn(8.62, 1.3).y - 0.26, 1.3)), f((9.0, inn(9.0, 1.3).y - 0.26, 1.3)), f((9.0, inn(9.0, 1.3).y, 1.3))], (0, 0, 0.03), 'pale', 0.004)
    # two thwarts across her, boxed in, and the engine's casing between them
    for x0, x1 in ((3.8, 4.15), (8.1, 8.42)): w = inn(x0, SEAT).y; m.box((x0, x1), (-w, w), (SEAT, SEAT + 0.04), 'blue', 0.008); m.box((x0 + 0.05, x1 - 0.05), (-w + 0.1, w - 0.1), (F_, SEAT), 'pale', 0.004)
    m.box((5.6, 7.45), (-0.6, 0.6), (F_, 0.78), 'pale', 0.008); [m.box((a, b), (-0.64, 0.64), (0.78, 0.815), 'blue', 0.008) for a, b in ((5.56, 6.5), (6.51, 7.49))]; [m.tube([(x, -0.1, 0.815), (x, -0.08, 0.85), (x, 0.08, 0.85), (x, 0.1, 0.815)], 0.008, 'galv', 6) for x in (6.35, 6.66)]
    if not LATE:  # a slatted seat down her middle
        for x0, x1 in ((2.08, 3.42), (3.53, 4.14)):
            for x in (x0 + 0.08, x1 - 0.08): m.box((x - 0.03, x + 0.03), (-0.025, 0.025), (F_, 1.2), 'blue', 0.005)
            for i in range(4): z = 0.83 + i * 0.105; dz = lambda x: -0.024 * (x - 2.08); m.beam((x0, 0.035, z + dz(x0)), (x1, 0.035, z + dz(x1)), 0.022, 0.075, 'blue'); m.beam((x0, -0.035, z + dz(x0)), (x1, -0.035, z + dz(x1)), 0.022, 0.075, 'blue')
        for q in (1, -1): [m.box((2.08, 3.42), sorted((q * (0.06 + i * 0.1), q * (0.145 + i * 0.1))), (SEAT - 0.03, SEAT), 'blue', 0.005) for i in range(4)]; [m.box((x - 0.025, x + 0.025), sorted((q * 0.03, q * 0.44)), (SEAT - 0.08, SEAT - 0.03), 'blue', 0.004) for x in (2.2, 3.3)]; [m.box((x - 0.025, x + 0.025), sorted((q * 0.36, q * 0.41)), (F_, SEAT - 0.08), 'blue', 0.004) for x in (2.2, 3.3)]
    else: m.box((2.24, 3.7), (-0.1, 0.72), (F_, SEAT - 0.02), 'white', 0.01); m.box((2.29, 3.65), (-0.05, 0.67), (SEAT - 0.02, SEAT), 'grey', 0.006)
    # the locker before the wheelhouse
    m.box((8.4, 10.3), (-0.46, 0.46), (F_, 0.96), 'pale', 0.008); m.box((8.36, 10.3), (-0.5, 0.5), (0.96, 1.0), 'blue' if LATE else 'pale', 0.01)
    if LATE: m.slab([(8.8, -0.462, 0.62), (9.37, -0.462, 0.62), (9.37, -0.462, 0.86), (8.8, -0.462, 0.86)], (0, -0.006, 0), 'board', 0.002); m.words('LIFE JACKETS', (9.085, -0.4685, 0.7), (1, 0, 0), (0, 0, 1), 0.066, 'signred', SANS, 0.86)
    # the after deck: a coaming round it, and a board across under its edge with her name
    y = lambda x: at(x, 1.15).y - 0.09; zt = 1.2; xs = np.linspace(0.05, STERN, 6); m.sheet([[(x, y(x) * j, zt + 0.02 * (1 - j * j)) for j in J] for x in xs], 'pale'); m.box((STERN - 0.05, STERN + 0.09), (-y(1) - 0.0, y(1) + 0.0), (zt - 0.03, zt + 0.045), 'blue', 0.01); m.box((0.05, 0.17), (-1.33, 1.33), (zt - 0.03, zt + 0.045), 'blue', 0.01); m.box((STERN - 0.02, STERN + 0.02), (-inn(1, 0.9).y, inn(1, 0.9).y), (0.84, zt), 'blue', 0.004); m.sheet([[(STERN - 0.02, inn(1, z).y * j, z) for j in J] for z in np.linspace(F_, 0.85, 4)], 'pale')
    if not LATE: name(m, lambda u, v, d: V((STERN + 0.021 + d, -0.35 + u / 9.85 * 0.75, 0.965 + 0.082 * v)))
    [post(m, 0.38, q * 0.82, 1.2, 1.42, 0.065) for q in (1, -1)]
    # the wheelhouse: a raised floor, a boarded bulkhead under the foredeck, a shelf round under the screens, the console with her wheel
    m.sheet([[(x, inn(x, 0.72).y * j, 0.72) for j in J] for x in np.linspace(10.3, HB, 5)], 'pale'); m.sheet([[(10.3, inn(10.3, z).y * j, z) for j in J] for z in (F_, 0.72)], 'pale', smooth=False); m.sheet([[(HB, inn(HB, z).y * j, z) for j in J] for z in np.linspace(0.7, 1.95, 5)], side)
    arc = [(HB - 0.02 - 0.55 * abs(j) ** 2.2, 1.16 * j) for j in np.linspace(-1, 1, 17)]; m.sheet([[V((x - d, y * (1 - d * 0.25), z)) for d, z in ((-0.3 * (1 - (abs(y) / 1.16) ** 3), 1.93), (0.13, 1.93), (0.14, 1.92), (0.14, 1.8), (0.12, 1.79))] for x, y in arc], 'blue')
    m.box((11.0, HB), (-0.12, 0.5), (0.7, 1.72), 'pale', 0.012); c = V((10.92, 0.22, 1.5)); w = lambda r, a, d=0.0: c + V((-d, r * math.cos(a), r * math.sin(a))); m.tube([w(0.17, a) for a in np.linspace(0, 2 * math.pi, 41)], 0.017, 'varnish', 10); m.tube([w(0.17, a, 0.016) for a in np.linspace(0, 2 * math.pi, 41)], 0.006, 'steel', 6); m.turned([(-0.1, 0.02), (-0.02, 0.05), (0.02, 0.045), (0.03, 0.02), (0.032, 0)], c, (-1, 0, 0), 'varnish', 18)
    for i in range(8): a = i * math.pi / 4 + 0.2; m.tube([w(0.04, a), w(0.1, a), w(0.19, a), w(0.23, a), w(0.27, a)], [0.011, 0.015, 0.01, 0.014, 0.009], 'varnish', 8)
    m.box((10.985, 11.005), (-0.1, 0.06), (1.42, 1.62), 'dark', 0.004); m.box((11.0, 11.16), (0.52, 0.68), (0.7, 1.86), 'pale', 0.01); m.turned([(0, 0.05), (0.06, 0.05), (0.08, 0)], (11.08, 0.6, 1.86), (0, 0, 1), 'steel', 14); [m.tube([(11.08, 0.6 + d, 1.9), (11.02, 0.6 + d, 2.06)], 0.006, 'steel', 6) for d in (-0.02, 0.02)]; m.turned([(-0.02, 0), (0, 0.018), (0.02, 0)], (11.02, 0.6, 2.07), (0, 1, 0), 'bitt', 12)
    m.turned([(0, 0.05), (0.06, 0.05), (0.065, 0.044), (0.1, 0.03), (0.115, 0)], (11.5, 0.14, 1.93), (0, 0, 1), 'dark', 18)
    if LATE: m.box((11.36, 11.42), (-0.42, -0.14), (1.96, 2.15), 'dark', 0.012); m.slab([(10.3, 0.62, 0.95), (10.3, 0.02, 0.95), (10.3, 0.02, 1.98), (10.3, 0.1, 2.05), (10.3, 0.54, 2.05), (10.3, 0.62, 1.98)], (0.03, 0, 0), 'pale', 0.006); m.slab([(10.296, 0.5, 1.72), (10.296, 0.36, 1.72), (10.296, 0.36, 1.96), (10.296, 0.5, 1.96)], (-0.003, 0, 0), 'board', 0.001); m.tube([(10.3, 0.0, 0.95), (10.3, 0.0, 2.66)], 0.022, 'white', 10)
    else:
        for x, y_ in ((10.6, -0.45),):  # one tall blue seat to starboard, its back seen through the glass
            m.slab([(x, y_ + a, b) for a, b in ((-0.2, 1.4), (0.2, 1.4), (0.21, 2.05), (0.17, 2.18), (0.08, 2.22), (-0.08, 2.22), (-0.17, 2.18), (-0.21, 2.05))], (-0.07, 0, 0), 'blue3', 0.03); m.box((x - 0.02, x + 0.4), (y_ - 0.21, y_ + 0.21), (1.32, 1.42), 'blue3', 0.02); m.tube([(x + 0.18, y_, 0.72), (x + 0.18, y_, 1.34)], 0.035, 'steel', 12)

W1 = [(9.95, 1.41, 1.89), (11.10, 1.23, 1.99), (10.98, 1.23, 2.495), (9.93, 1.37, 2.51)]; WG = [(11.395, 1.108, 2.02), (11.69, 0.48, 2.08), (11.55, 0.50, 2.61), (11.215, 1.076, 2.57)]; CT = [(11.73, 0.40, 2.10), (11.57, 0.417, 2.64)]
def light(m, o, c, r, thick=0.04, mat='white'):  # a wall of four corners round an open window, as vessel's wall, but its seal only a thin dark line: hers are white to the edge of the glass
    o, c = [V(p) for p in o], [V(p) for p in c]; n = (o[1] - o[0]).cross(o[3] - o[0]).normalized(); c = [p - n * (p - o[0]).dot(n) for p in c]; ring = ringed(m, c, r, n); w = ring(0.0, 0.0); outer = [p for p in o for _ in range(7)]; close = lambda q: q + q[:1]; back = lambda q: [p - n * thick for p in q]
    m.sheet([close(outer), close(w)], mat, smooth=False); m.sheet([close(back(outer)), close(back(w))], mat, smooth=False, flip=True); m.sheet([close(w), close(back(w))], mat); m.sheet([close(ring(g, z)) for g, z in ((-0.004, -0.008), (-0.004, 0.004), (0.006, 0.006), (0.009, 0.0))], 'black')
def house(m):
    BX = 9.86 if LATE else 10.06  # where the lifebuoys lie
    J = np.linspace(-1, 1, 13); xs = [x for x in XS if x > 11.2]; wd = lambda x: max(0.03, at(x, head(x)).y - 0.02); hd = lambda x, j: head(x) - 0.004 + (crown(x) - head(x)) * (1 - j * j)
    m.sheet([[(at(x, head(x)).x, wd(x) * j, hd(x, j)) for j in J] for x in xs], 'deck'); m.sheet([[(xs[0], wd(xs[0]) * j, hd(xs[0], j) - k) for j in J] for k in (0, 0.1)], 'deck', smooth=False)
    up = lambda p: p - V((0, 0, 0.0)); foot_, top_ = [V((9.665, 1.46, 1.76)), V((11.335, 1.205, 1.86)), V((11.765, 0.44, 1.95))], [V((9.59, 1.465, 2.63)), V((11.09, 1.19, 2.645)), V((11.575, 0.455, 2.69))]
    for q in (1, -1):
        f = lambda p: flip(p, q); r = (lambda s: s) if q > 0 else (lambda s: [s[1], s[0], s[3], s[2]])
        # side decks, from the house to the rail
        sx = np.linspace(9.55, 11.25, 14); m.sheet([[f((x, y, hd(x, y / wd(x)) + 0.004)) for y in np.linspace(1.0 if x > 11 else 1.38 - 0.08 * max(0, x - 9.7), wd(x) - 0.004, 4)] for x in sx], 'deck', smooth=False); m.box((9.5, 9.56), sorted((q * 1.36, q * (topy(9.5) - 0.05))), (head(9.5) - 0.09, head(9.5) + 0.02), 'blue', 0.006)
        # a side with its window, a wing of the screen with its own; the after edge a broad rounded post
        o = [foot_[1], foot_[0], top_[0], top_[1]]; h = [W1[1], W1[0], W1[3], W1[2]]; light(m, r([f(p) for p in o]), r([f(p) for p in h]), 0.05); m.tube([f(foot_[0] + V((0, -0.03, 0))), f(top_[0] + V((0, -0.03, 0)))], 0.035, 'white', 12)
        o = [foot_[2], foot_[1], top_[1], top_[2]]; h = [WG[1], WG[0], WG[3], WG[2]]; light(m, r([f(p) for p in o]), r([f(p) for p in h]), 0.02); [m.tube([f(foot_[i]), f(top_[i])], 0.022, 'white', 10) for i in (1, 2)]
    c = lambda p, q: flip(p, q); light(m, [c(foot_[2], -1), c(foot_[2], 1), c(top_[2], 1), c(top_[2], -1)], [c(CT[0], -1), c(CT[0], 1), c(CT[1], 1), c(CT[1], -1)], 0.015); b = V(CT[0]).lerp(V(CT[1]), 0.42); m.beam(c(b, 1), c(b, -1), 0.028, 0.03, 'dark')
    # roof: a cambered sheet with a blue edge
    side = [(9.57, 1.49), (9.8, 1.47), (10.5, 1.39), (11.08, 1.27), (11.2, 1.2), (11.45, 0.85), (11.68, 0.5), (11.73, 0.3)]; g = []
    for x, y in side + [(11.74, 0.0)]: g.append((x, y))
    e = lambda x: 2.635 + 0.045 * max(0, min(1, (x - 9.6) / 2.1)); K_ = np.linspace(-1, 1, 17); rows = [[V((x, y * j, e(x) + 0.028 + 0.035 * (1 - j * j) * min(1, y))) for j in K_] for x, y in side]
    m.sheet(rows, 'roof'); m.sheet([[p - V((0, 0, 0.045)) for p in r] for r in rows], 'white')
    rim = [flip((x, y, 0), 1) for x, y in side] + [flip((x, y, 0), -1) for x, y in reversed(side)]; z = [r[-1].z for r in rows] + [r[0].z for r in reversed(rows)]; m.sheet([[V((p.x, p.y, h)) + V(((p.x - 10.6) * 0.004, p.y * 0.006, 0)) * k for h, k in ((h0 + 0.002, 0), (h0, 1), (h0 - 0.045, 1), (h0 - 0.047, 0))] for p, h0 in zip(rim + rim[:1], z + z[:1])], 'blue', smooth=False)
    zr = lambda x, y: e(x) + 0.028 + 0.035 * (1 - (y / float(np.interp(x, [s[0] for s in side], [s[1] for s in side]))) ** 2)
    for q in (1, -1):  # hand rails
        for a, b in (((9.82, 1.36), (10.95, 1.2)), ((11.17, 1.03), (11.5, 0.6))):
            P = lambda t, h: V((a[0] + (b[0] - a[0]) * t, q * (a[1] + (b[1] - a[1]) * t), 0)) + V((0, 0, zr(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) + h)); m.beam(P(0, 0.055), P(1, 0.055), 0.032, 0.03, 'blue' if LATE else 'white'); [m.beam(P(t - 0.03, 0.02), P(t + 0.03, 0.02), 0.032, 0.05, 'blue' if LATE else 'white') for t in ((0.03, 0.5, 0.97) if a[0] < 10 else (0.06, 0.94))]
        for i, (tu, d) in enumerate(((0.5, 0), (1.7, 0.015))): lifebuoy(m, (BX + d * q, 0.85 * q, zr(BX, 0.85) + 0.058 + 0.102 * i), tu + q, (0.02 * (1 - 2 * i), 0.015, 1))
        t = V((BX, 0.85 * q, zr(10.06, 0.85) + 0.22)); [m.tube([V((BX + dx * 1.6, q * (0.85 + dy * 1.4), zr(10, 0.9) + 0.03)), t + V((dx, q * dy, 0)), t + V((-dx, -q * dy, 0.004)), V((BX - dx * 1.6, q * (0.85 - dy * 1.4), zr(10, 0.6) + 0.02))], 0.007, 'rope3', 6) for dx, dy in ((0.3, 0.15), (-0.1, 0.33))]

def round_words(m, text, d, R, z, high, mat, a0, slope=0.0):  # lettering bent round a scanner
    n = len(m.parts); m.words(text, (0, 0, 0), (1, 0, 0), (0, 0, 1), high, mat, SANS)
    for part in m.parts[n:]:
        for v in part.vertices: t = a0 + v.co.x / R; r = R + 0.0015 + abs(v.co.y) * 0.5 + slope * v.co.z; v.co = d + V((math.cos(t) * r, math.sin(t) * r, z + v.co.z))
        part.update()
def mast(m):
    if LATE:  # the thinner mast of 2016, the scanner on an arm before its head
        a, b = V((10.62, 0, 2.7)), V((10.34, 0, 3.98)); k = lambda t: a.lerp(b, t); m.tube([a, b], 0.024, 'steel', 12); m.turned([(0, 0.06), (0.012, 0.06), (0.014, 0.0)], a, (0, 0, 1), 'steel', 16); d = V((10.84, 0, 3.84)); R = 0.23; m.tube([k(0.72), V((10.5, 0, 3.72)), d - V((0.1, 0, 0.115))], 0.016, 'steel', 10)
        m.turned([(-0.115, 0.0), (-0.113, R - 0.05), (-0.1, R - 0.012), (-0.08, R - 0.006)], d, (0, 0, 1), 'dark', 40); m.turned([(-0.082, R - 0.008), (-0.07, R), (0.06, R - 0.01), (0.085, R - 0.03), (0.1, R - 0.09), (0.106, 0)], d, (0, 0, 1), 'tub', 44); [round_words(m, 'GARMIN', d, R - 0.004, -0.02, 0.055, 'ink', a0) for a0 in (-1.6, 1.6)]
        m.tube([k(0.6), V((10.16, 0, 3.44))], 0.012, 'steel', 8); m.tube([(10.16, 0, 3.42), (10.16, 0, 3.52)], 0.012, 'tub', 8); m.turned([(0, 0.02), (0.02, 0.04), (0.07, 0.04), (0.09, 0.0)], (10.16, 0, 3.5), (0, 0, 1), 'tub', 18); m.box((10.27, 10.37), (-0.04, 0.04), (3.95, 4.05), 'dark', 0.01); m.box((10.6, 10.7), (-0.05, 0.05), (2.95, 3.03), 'dark', 0.012); whip(m, (10.19, 0.0, 2.72), (9.98, 0.02, 4.75)); m.tube([(9.6, 0.5, 2.73), (10.9, -0.5, 2.78)], 0.018, 'timber', 8); return
    a, b = V((10.79, 0, 2.70)), V((10.63, 0, 3.94)); k = lambda t: a.lerp(b, t); m.tube([a, b], [0.034, 0.03], 'white', 14); m.turned([(0, 0.07), (0.015, 0.07), (0.017, 0.0)], a, (0, 0, 1), 'white', 18)
    d = V((11.0, 0, 3.16)); R = 0.24; m.turned([(-0.16, 0.0), (-0.158, 0.12), (-0.14, 0.16), (-0.07, R - 0.022), (-0.03, R - 0.004), (0.0, R), (0.04, R - 0.004), (0.07, R - 0.02), (0.088, R - 0.06), (0.095, 0)], d, (0, 0, 1), 'tub', 48); m.beam(k(0.26), d + V((-0.02, 0, -0.17)), 0.07, 0.03, 'white'); [round_words(m, 'Raymarine', d, R - 0.004, -0.008, 0.042, 'signred', a0) for a0 in (-1.9, 1.9)]
    m.tube([(10.672, -0.21, 3.6), (10.672, 0.21, 3.6)], 0.018, 'white', 10)
    for q in (1, -1): m.tube([(10.672, 0.17 * q, 3.6), (10.672, 0.17 * q, 3.7)], 0.014, 'white', 10); m.turned([(0, 0.016), (0.012, 0.045), (0.04, 0.05), (0.06, 0.035), (0.066, 0)], (10.672, 0.17 * q, 3.68), (0, 0, 1), 'tub', 20)
    def lamp(p, mat='galv', r=0.045): p = V(p); m.turned([(-0.05, 0.0), (-0.048, r * 0.6), (-0.01, r), (0.03, r), (0.032, r * 0.85)], p, (1, 0, -0.1), mat, 20); m.turned([(0.024, r * 0.88), (0.026, 0)], p, (1, 0, -0.1), 'glass', 20)
    for q in (1, -1): lamp((10.78, 0.07 * q, 3.47)); lamp((10.82, 0.12 * q, 2.9), 'dark', 0.05); m.beam(k(0.17), (10.8, 0.12 * q, 2.9), 0.025, 0.012, 'white')
    m.turned([(0, 0.035), (0.03, 0.045), (0.08, 0.045), (0.1, 0.04), (0.104, 0)], (10.7, 0, 3.84), (0, 0, 1), 'dark', 18); m.box((10.64, 10.72), (-0.02, 0.02), (3.82, 3.85), 'white', 0.004); m.tube([(10.62, 0, 3.86), (10.52, 0, 3.9), (10.46, 0, 3.92), (10.44, 0, 3.97)], [0.014, 0.014, 0.02, 0.026], 'white', 10); whip(m, (10.39, 0, 2.70), (9.95, -0.06, 4.65)); m.tube([k(0.02) + V((-0.04, 0.02, 0)), k(0.3) + V((-0.05, 0.03, 0)), k(0.6) + V((-0.035, 0.02, 0)), k(0.95) + V((-0.035, 0.01, 0))], 0.007, 'dark', 6); m.tube([k(0.25) + V((-0.03, 0, 0)), (10.52, -0.04, 3.0), (10.42, -0.02, 2.72)], 0.008, 'tub', 6)
def whip(m, a, b): a, b = V(a), V(b); m.turned([(0, 0.03), (0.02, 0.03), (0.03, 0.018), (0.12, 0.016)], a, b - a, 'white', 12); m.tube([a.lerp(b, t) for t in (0.04, 0.4, 0.75, 1.0)], [0.013, 0.011, 0.009, 0.005], 'tub', 7)

def fittings(m):
    # steel poles and blue posts by the rail, with ropes on them; a post on the foredeck
    for q in (1, -1):
        x, y = 6.3, 1.80 * q; m.box((x - 0.05, x + 0.05), (y - 0.05, y + 0.05), (0.9, 1.36), 'blue', 0.012); m.box((x - 0.065, x + 0.065), (y - 0.065, y + 0.065), (1.33, 1.38), 'blue', 0.012); [m.tube([V((x + math.cos(a) * 0.075, y + math.sin(a) * 0.075, 1.27 - 0.022 * i + 0.01 * math.sin(a * 2 + i))) for a in np.linspace(0, 2 * math.pi, 15)], 0.011, 'rope3', 6) for i in range(3)]; coil(m, V((x, y - q * 0.09, 1.08)), 0.11, 4, (0, -q, 0.15), 1.7, 'rope3')
        m.tube([(6.45, 1.79 * q, 0.9), (6.45, 1.79 * q, 1.94)], 0.019, 'steel', 12); m.turned([(0, 0.022), (0.04, 0.022), (0.044, 0)], (6.45, 1.79 * q, 1.935), (0, 0, 1), 'blue', 12)
        for x in (2.6, 4.9, 7.6): c = flip(at(x, RZ(x)) + V((0, -0.07, CAP + 0.006)), q); m.box((c.x - 0.03, c.x + 0.03), (c.y - 0.012, c.y + 0.012), (c.z, c.z + 0.03), 'galv', 0.004); m.tube([c + V((-0.075, 0, 0.035)), c + V((0.075, 0, 0.035))], 0.009, 'galv', 8)
    zd = lambda x: crown(x) - 0.01; post(m, 13.1 if not LATE else 13.2, 0, zd(13.1), 2.40, 0.09 if not LATE else 0.08)
    if LATE: coil(m, V((13.2, -0.05, zd(13.2) + 0.015)), 0.26, 6, (-0.06, 0, 1), 0.85, 'rope3'); [m.box((14.12, 14.3), sorted((q * 0.065, q * 0.095)), (2.2, 2.4), 'stem', 0.01) for q in (1, -1)]
    else:
        [m.tube([V((13.1 + 0.115 * math.cos(a), 0.115 * math.sin(a), zd(13.1) + 0.07 + 0.045 * i + 0.012 * math.sin(a + i))) for a in np.linspace(0, 2 * math.pi, 19)], 0.022, 'rope3', 8) for i in range(3)]; coil(m, V((12.95, -0.3, zd(12.9) + 0.0)), 0.2, 4, (-0.05, -0.05, 1), 0.8, 'rope3')
        m.tube([(13.18, 0.05, 2.2), (13.45, 0.1, zd(13.45) + 0.03), (13.75, 0.02, zd(13.75) + 0.03), (13.98, 0.08, zd(13.98) + 0.05)], 0.028, 'rope3', 10)
        c = V((12.7, 0.12, zd(12.7) + 0.13)); m.turned([(-0.135 * math.cos(s), max(0.001, 0.135 * math.sin(s))) for s in np.linspace(0, 2.6, 20)], c, (-0.6, 0.2, 0.5), 'orange', 28); m.turned([(0.12, 0.068), (0.15, 0.035), (0.17, 0.0)], c, (-0.6, 0.2, 0.5), 'navy2', 18); sausage(m, V((13.86, 0.06, zd(13.8) + 0.12)), V((0.35, 1, 0.1)), 0.4, 0.09, 'navy2', 'navy2')
        # boathook along the side deck
        m.tube([(10.95, -1.47, head(10.95) + 0.04), (12.45, -1.13, head(12.45) + 0.05)], 0.02, 'bitt', 8); guard(m)
    # aft: bars across the deck that the raft's cradle sits on, the loudhailer on its pole, ropes
    for x in (0.4, 0.66): m.box((x - 0.035, x + 0.035), (-0.55, 0.55), (1.21, 1.27), 'blue', 0.01)
    coil(m, V((0.62, -1.08, 1.235)), 0.26, 7, (0, 0, 1), 0.8, 'rope3'); coil(m, V((0.6, -1.06, 1.29)), 0.2, 4, (0.05, 0, 1), 0.85, 'rope3')
    if not LATE: coil(m, V((0.55, 1.08, 1.235)), 0.2, 5, (0, 0, 1), 0.9, 'redrope'); case(m)
    p, t = V((0.95, -0.125, 1.22)), V((0.98, -0.18, 1.93)); m.tube([p, t], 0.017, 'galv', 10); c = t + V((0.02, 0, 0.06)); g = [[c + V((x, s * w, u * k)) for s, u in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))] for x, w, k in ((-0.17, 0.045, 0.05), (-0.02, 0.05, 0.055), (0.12, 0.13, 0.085), (0.125, 0.125, 0.08), (0.0, 0.05, 0.045))]; m.sheet(g, 'cream', smooth=False); m.sheet([[c + V((-0.17, s * 0.045, u * 0.05)) for s in (-1, 1)] for u in (-1, 1)], 'cream', smooth=False); m.turned([(0, 0.025), (0.1, 0.05), (0.102, 0)], c, (1, 0, 0), 'grey', 14)
def guard(m):  # a steel rail round her bow from abreast of the wheelhouse, a red ball on its after end
    S_ = ((10.0, 1.63, 2.32, 9.7, 1.6), (10.85, 1.59, 2.34, 10.8, 1.55), (12.0, 1.40, 2.42, 11.98, 1.30), (12.86, 1.08, 2.55, 12.83, 0.96), (13.9, 0.54, 2.70, 13.92, 0.37))
    for q in (1, -1):
        p = [V((x, y * q, z)) for x, y, z, _, _ in S_]; aft = [V((9.23, 1.73 * q, 2.08)), V((9.36, 1.71 * q, 2.18)), V((9.62, 1.67 * q, 2.28)), V((9.85, 1.64 * q, 2.32))]; m.tube(aft + p[:1], 0.017, 'bitt', 10); sm = CubicSpline([v.x for v in p] + [14.36], np.array([tuple(v) for v in p] + [(14.36, 0.3 * q, 2.745)])); m.tube([V(sm(x)) for x in np.linspace(10.0, 14.36, 30)] + [V((14.56, 0.16 * q, 2.76)), V((14.62, 0.0, 2.765))], 0.017, 'galv', 10)
        for x, y, z, X, Y in S_: m.tube([V((X, Y * q, head(X) + 0.0)), V((x, y * q, z))], 0.014, 'galv', 9); m.turned([(0, 0.035), (0.01, 0.035), (0.012, 0)], V((X, Y * q, head(X))), (0, 0, 1), 'galv', 14)
        c = V((9.27, 1.78 * q, 1.88)); r = 0.21; m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.8, 26)] + [(r * 1.04, r * 0.2), (r * 1.15, r * 0.14), (r * 1.16, 0)], c, (0, 0, 1), 'orange', 36)
def case(m):  # the life raft in its white case, athwart on a blue cradle, with dark bands and a grey strap in a V
    c = V((0.52, -0.07, 1.6)); r = 0.3; h = 0.7; Y, X, Z = V((0, 1, 0)), V((1, 0, 0)), V((0, 0, 1)); m.turned([(-h, 0), (-h + 0.002, 0.2), (-h + 0.02, 0.225), (-h + 0.1, r - 0.012), (-h + 0.14, r)] + [(s + d, r + o) for s in (-0.3, 0.0, 0.3) for d, o in ((-0.035, 0), (-0.028, 0.007), (0.028, 0.007), (0.035, 0))] + [(h - 0.14, r), (h - 0.1, r - 0.012), (h - 0.02, 0.225), (h - 0.002, 0.2), (h, 0)], c, Y, 'tub', 48)
    m.slab([c + Y * a + X * b - Z * 0.03 for a, b in ((h + 0.02, 0.18), (h - 0.05, r - 0.01), (h - 0.18, r + 0.03), (-h + 0.18, r + 0.03), (-h + 0.05, r - 0.01), (-h - 0.02, 0.18), (-h - 0.02, -0.18), (-h + 0.05, -r + 0.01), (-h + 0.18, -r - 0.03), (h - 0.18, -r - 0.03), (h - 0.05, -r + 0.01), (h + 0.02, -0.18))], Z * 0.045, 'tub', 0.008)
    ring = lambda s, w, mat, r2: m.sheet([[c + Y * (s + d) + (X * math.cos(t) + Z * math.sin(t)) * (r2 + (0.03 * max(0, 1 - abs(math.sin(t)) * 6))) for d in (-w, w)] for t in np.linspace(0, 2 * math.pi, 49)], mat); [ring(s, 0.009, 'band', r + 0.011) for s in (0.47, 0.17, -0.17, -0.47)]
    for s in (1, -1): m.sheet([[c + Y * (-0.12 + s * (0.02 + 0.2 * math.sin(max(0, t)) ** 1.5) + d) + (X * math.cos(t) + Z * math.sin(t)) * (r + 0.014 + 0.03 * max(0, 1 - abs(math.sin(t)) * 6)) for d in (-0.024, 0.024)] for t in np.linspace(-0.1, math.pi * 0.62, 26)], 'strap')
    for y in (-0.42, 0.42): m.slab([(c.x + s, y - 0.035, z) for s, z in ((-0.36, 1.21), (0.36, 1.21), (0.38, 1.32), (0.25, 1.42), (0.12, 1.33), (0, 1.3), (-0.12, 1.33), (-0.25, 1.42), (-0.38, 1.32))], (0, 0.07, 0), 'blue', 0.008)

def sausage(m, c, along, L_, r, mat, end): along = V(along).normalized(); h = L_ / 2; m.turned([(-h, 0), (-h + 0.002, r * 0.32), (-h + 0.03, r * 0.42)], c, along, end, 20); m.turned([(-h + 0.028, r * 0.42), (-h + 0.05, r * 0.72), (-h + 0.1, r * 0.95), (-h + 0.16, r), (h - 0.16, r), (h - 0.1, r * 0.95), (h - 0.05, r * 0.72), (h - 0.028, r * 0.42)], c, along, mat, 28); m.turned([(h - 0.03, r * 0.42), (h - 0.002, r * 0.32), (h, 0)], c, along, end, 20)
def gear(m):  # her fenders, each on lines from the rail
    def tie(x, q, e, top=None):
        z = lambda x: RZ(x) + 0.1 if x < 8.4 else head(x); up = x > 8.4; t = at(x, z(x)); n = out(x, z(x)); P = lambda o, h: flip(t + n * o + V((0, 0, h)), q); m.tube([e, P(0.056, -0.02), P(0.045, 0.012), P(-0.14, 0.014 if up else -0.01), P(-0.19, -0.02 if up else -0.05), P(-0.2, -0.14 if not up else -0.02)], 0.008, 'line', 6)
    def rest(x, z, r): return max(at(x, z + d * r).y + 0.0 - r * (1 - math.sqrt(max(0, 1 - d * d))) for d in (-0.6, 0, 0.5, 0.8))
    def ball(x, z, r, q, mat, top=None):
        y = max(rest(x, z, r), (RY(x) + 0.004 - r * (1 - math.sqrt(max(0, 1 - ((RZ(x) + 0.04 - z) / r) ** 2)))) if abs(RZ(x) + 0.04 - z) < r else 0, LY(x) + 0.01 - r * (1 - math.sqrt(max(0, 1 - ((LZ(x) - z) / r) ** 2))) if abs(LZ(x) - z) < r else 0); c = V((at(x, z).x, q * (y + r + 0.004), z)); up = V((0, -q * 0.1, 1)).normalized(); m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.6, 22)], c, up, mat, 32); m.turned([(r * 1.004 * math.cos(s), r * 1.004 * math.sin(s)) for s in (0.75, 0.6, 0.45, 0.36)] + [(r * 1.08, r * 0.24), (r * 1.22, r * 0.17), (r * 1.26, 0)], c, up, top or mat, 28); tie(x, q, c + up * r * 1.22)
    def roll(x, z, L_, r, q, mat, end):
        c = at(x, z); n = out(x, z); y = max(0.004, max((at(x, z + d).y - c.y) for d in (-0.1, 0, 0.1))); c = c + n * (r + y + (0.055 if x < 8.5 and abs(RZ(x) + 0.05 - z) < 0.17 else 0.03 if x > 8.5 else 0)); d = V((n.y, -n.x, 0)); d.z = (head(x + 0.1) - head(x - 0.1)) / 0.2 * 0.8 if x > 9.5 else 0; d.normalize(); sausage(m, flip(c, q), flip(d, q), L_, r, mat, end); [tie(x + s * (L_ / 2 + 0.06), q, flip(c + d * s * L_ / 2, q)) for s in (1, -1)]
    if LATE:
        for q in (1, -1):
            roll(0.62, 0.95, 0.5, 0.115, q, 'fend2', 'ink'); [roll(x, 0.93, 0.5, 0.11, q, 'navy2', 'navy2') for x in (5.5, 6.4, 7.3)]; ball(8.13, 0.72, 0.17, q, 'pink', 'navy2'); ball(11.85, 0.9, 0.225, q, 'coral', 'navy2')
        ball(2.07, 0.78, 0.17, -1, 'pink', 'navy2'); ball(3.18, 0.86, 0.12, -1, 'orange', 'dark'); return
    ball(4.68, 0.73, 0.16, -1, 'orange2', 'navy2'); [roll(x, z, 0.5, 0.12, -1, 'navy2', 'navy2') for x, z in ((6.64, 0.88), (7.47, 0.92), (8.27, 0.96))]; ball(9.95, 0.96, 0.165, -1, 'orange', 'dark'); roll(11.47, 1.59, 0.5, 0.115, -1, 'fend2', 'ink'); roll(12.35, 1.78, 0.5, 0.12, -1, 'navy2', 'navy2'); roll(0.55, 0.93, 0.5, 0.12, -1, 'fend2', 'ink')
    ball(10.02, 1.0, 0.17, 1, 'pink', 'navy2'); [roll(x, z, 0.5, 0.12, 1, 'navy2', 'navy2') for x, z in ((6.87, 0.92), (7.7, 0.92), (8.4, 0.96))]; ball(5.2, 0.72, 0.16, 1, 'orange', 'dark'); roll(0.57, 0.95, 0.5, 0.12, 1, 'fend2', 'ink'); roll(12.4, 1.75, 0.5, 0.12, 1, 'navy2', 'navy2'); roll(11.5, 1.63, 0.5, 0.115, 1, 'fend2', 'ink')

def boat(): m = Vessel('surprise-late' if LATE else 'surprise-2008'); hull(m); names(m); inside(m); house(m); mast(m); fittings(m); gear(m); return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))); under = (0.4, 0.38, 0.34)
    k = {**G.looks(), 'hull': g((0.29, 0.005, 0.013), 0.22, 0.13, 0.04, (0.3, 0.1, 0.08), 0.27), 'blue': g((0.05, 0.28, 0.66), 0.25, 0.15, 0.06, (0.35, 0.42, 0.46), 0.34), 'inner': g((0.035, 0.2, 0.52), 0.25, 0.15, 0.06, (0.3, 0.36, 0.42), 0.38), 'pale': g((0.2, 0.52, 0.72), 0.25, 0.15, 0.05, under, 0.4), 'deck': g((0.3, 0.56, 0.7), 0.4, 0.22, 0.07, under, 0.5), 'roof': g((0.08, 0.32, 0.66), 0.3, 0.16, 0.05, under, 0.4), 'white': g((0.78, 0.8, 0.79), 0.25, 0.14, 0.05, (0.45, 0.42, 0.36), 0.3), 'boot': g((0.012, 0.03, 0.13), 0.3, 0.25, 0.06, (0.05, 0.06, 0.08), 0.5),
        'rubber': g((0.025, 0.025, 0.028), 0.4, 0.3, 0.05, (0.08, 0.08, 0.08), 0.6), 'bitt': g((0.3, 0.01, 0.016), 0.3, 0.2, 0.08, (0.3, 0.12, 0.08), 0.35), 'floor': g((0.16, 0.14, 0.12), 0.5, 0.35, 0.1, (0.1, 0.09, 0.08), 0.8), 'iron': g((0.12, 0.2, 0.19), 0.6, 0.5, 0.35, (0.24, 0.12, 0.05), 0.65), 'stem': g((0.25, 0.2, 0.15), 0.5, 0.35, 0.1, (0.14, 0.11, 0.08), 0.75), 'grey': g((0.32, 0.34, 0.36), 0.4, 0.25, 0.08, under, 0.55), 'blue3': flat((0.02, 0.09, 0.36), 0.5), 'varnish': g((0.3, 0.11, 0.03), 0.3, 0.1, 0.05, (0.2, 0.09, 0.03), 0.22),
        'board': flat((0.8, 0.82, 0.8), 0.35), 'signred': flat((0.55, 0.012, 0.02), 0.4), 'flagblue': flat((0.02, 0.14, 0.62), 0.4), 'faint': flat((0.2, 0.05, 0.05), 0.6), 'navy2': g((0.014, 0.03, 0.22), 0.3, 0.2, 0.03, (0.1, 0.12, 0.25), 0.42), 'band': flat((0.02, 0.05, 0.16), 0.6), 'strap': flat((0.33, 0.34, 0.35), 0.85), 'sleeve': rope((0.5, 0.14, 0.09), (0.36, 0.2, 0.14)), 'redrope': rope((0.5, 0.03, 0.05), (0.3, 0.02, 0.03)), 'pink': g((0.62, 0.05, 0.06), 0.2, 0.2, 0.05, (0.5, 0.3, 0.28), 0.45), 'orange': g((0.85, 0.09, 0.03), 0.2, 0.2, 0.02, rough=0.42), 'orange2': g((0.62, 0.05, 0.03), 0.3, 0.2, 0.03, rough=0.5), 'coral': g((0.8, 0.12, 0.1), 0.2, 0.2, 0.02, rough=0.42),
        'line': rope((0.4, 0.4, 0.38), (0.2, 0.2, 0.2)), 'rope3': rope((0.5, 0.48, 0.42), (0.3, 0.28, 0.23)), 'fend2': g((0.68, 0.67, 0.61), 0.5, 0.35, 0.07, (0.3, 0.28, 0.24), 0.45), 'cream': g((0.72, 0.68, 0.54), 0.4, 0.2, 0.05, (0.4, 0.35, 0.25), 0.4)}
    if LATE: k.update({'hull': g((0.235, 0.008, 0.028), 0.22, 0.12, 0.03, (0.3, 0.1, 0.08), 0.24), 'blue': g((0.018, 0.026, 0.2), 0.25, 0.13, 0.04, (0.15, 0.17, 0.3), 0.3), 'pale': g((0.16, 0.5, 0.68), 0.25, 0.14, 0.04, under, 0.38), 'deck': g((0.34, 0.6, 0.7), 0.4, 0.2, 0.05, under, 0.48), 'roof': g((0.5, 0.54, 0.68), 0.35, 0.2, 0.05, under, 0.4), 'boot': g((0.01, 0.014, 0.12), 0.3, 0.2, 0.05, (0.05, 0.06, 0.08), 0.5), 'pink': g((0.75, 0.2, 0.19), 0.2, 0.2, 0.05, (0.5, 0.3, 0.28), 0.45)}); k['bitt'] = k['blue']
    return k

# where each photograph was taken from: eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('A', (66.17, -39.859, 3.85, 6.907, 0.035, 2.857, 9.088, 758.31, 470.18, -0.002), (140, 240, 1370, 920)), ('B', (71.091, -16.931, 2.821, 7.834, 0.314, 1.812, 9.325, 811.95, 524.06, -0.006), (180, 40, 1240, 940)),
    ('D', (62.744, 25.208, 3.033, 7.216, 0.247, 1.853, 9.19, 771.52, 507.3, 0.018), (120, 70, 1400, 900)), ('E', (58.429, 34.326, 3.497, 6.228, 0.609, 2.154, 8.861, 879.29, 512.86, -0.012), (210, 230, 1330, 820)),
    ('G', (-7.225, -17.871, 6.646, 5.788, 0.635, 0.671, 7.634, 607.84, 472.65, 0.011), (60, 70, 1200, 680)))
LOOKS = (('nose', (24, -10, 5), (10, 0, 1.4), 45), ('aft', (-8, 7, 5), (4.5, 0, 0.9), 42), ('well', (-1.5, -1.0, 4.2), (6, 0, 0.8), 28), ('helm', (8.2, 0.7, 2.3), (12.2, -0.1, 1.8), 30), ('fore', (17.5, 5, 4.6), (12.0, 0, 2.2), 45), ('high', (12, 8, 9), (7, 0, 0.9), 38))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-7.145, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
