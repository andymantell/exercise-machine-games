# Swordfish II, a launch of St Mary's, once a liberty boat of HMS Woolwich: as she was from the 1960s to 1991, open from end to end; and with "cabin", as she was from March 1992 to 1997, with a cabin aft and a deck on top of it. From photographs on her skipper's own site
# (scillyoldboatman.uk) and one on Flickr (39987162843), six of them solved together for where each was taken from and where her points and lines are, her two sides taken as alike: typically 1 to 2 pixels off, which is 1 to 3 cm. Her length, 45 feet, is the skipper's. Judged: her bottom, the floors,
# the inside of the cabin and its after end, and everything under the foredeck. The people, dogs and what they carried are left out. x runs from the stern to the bow, y to port; 0 is the water.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L, goldenspray as G
CABIN = 'cabin' in sys.argv
flip = lambda p, q: V((p[0], p[1] * q, p[2])); A_, END = 0.06, 13.66; clip = lambda x, b=END: min(b, max(A_, x))
X_ = (0.06, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 11.5, 12, 12.5, 13, 13.3, 13.66); C = lambda *v: (lambda c: (lambda x: float(c(clip(x)))))(Curve(X_, v))
RY, RZ = C(1.30, 1.42, 1.52, 1.62, 1.685, 1.715, 1.73, 1.74, 1.744, 1.739, 1.721, 1.684, 1.573, 1.438, 1.231, 0.954, 0.615, 0.383, 0.075), C(1.12, 1.095, 1.078, 1.055, 1.058, 1.081, 1.112, 1.143, 1.182, 1.235, 1.297, 1.363, 1.438, 1.489, 1.553, 1.624, 1.698, 1.746, 1.806)  # the foot of her red rail
PY, PZ = C(1.22, 1.33, 1.42, 1.52, 1.59, 1.64, 1.68, 1.70, 1.706, 1.693, 1.645, 1.549, 1.384, 1.262, 1.098, 0.866, 0.549, 0.324, 0.05), C(0.845, 0.83, 0.822, 0.816, 0.823, 0.84, 0.868, 0.906, 0.953, 1.007, 1.068, 1.136, 1.218, 1.27, 1.329, 1.394, 1.461, 1.505, 1.56)  # where her white meets her blue
LY, LZ = C(1.13, 1.23, 1.32, 1.45, 1.545, 1.615, 1.66, 1.69, 1.70, 1.685, 1.64, 1.555, 1.40, 1.262, 1.08, 0.835, 0.53, 0.315, 0.05), C(0.68, 0.628, 0.579, 0.522, 0.506, 0.517, 0.539, 0.566, 0.601, 0.646, 0.704, 0.779, 0.871, 0.922, 0.979, 1.051, 1.139, 1.196, 1.262)  # a rounded strake along her
WA = C(0.42, 0.62, 0.82, 1.14, 1.34, 1.46, 1.53, 1.56, 1.56, 1.53, 1.45, 1.30, 1.05, 0.88, 0.68, 0.46, 0.25, 0.14, 0.03)  # half her width at the water
KZ = Curve((0.06, 1.0, 3, 6, 9, 12, 13, 13.4, 13.66), (-0.1, -0.3, -0.48, -0.58, -0.6, -0.55, -0.42, -0.22, 0.05)); SX = Curve((-0.62, -0.5, -0.3, -0.1, 0.18, 0.41, 1.0, 1.56, 1.81, 2.1), (12.7, 13.2, 13.48, 13.6, 13.66, 13.68, 13.72, 13.747, 13.755, 13.76)); TX = Curve((-0.5, -0.1, 0.4, 0.8, 1.3), (0.75, 0.42, 0.17, 0.07, 0.03))
BT = Curve((0, 4, 8, 11, 13.75), (0.04, 0.05, 0.08, 0.13, 0.177)); BU = Curve((0, 8.8, 9.6, 11, 12.5, 13.75), (0.03, 0.08, 0.115, 0.205, 0.31, 0.407))  # the top of the red or dark of her bottom, and of the white wedge over it forward
CAP, F_, SEAT = 0.13, 0.3, 0.72
def at(x, z):  # her side at a height
    x = clip(x); k = float(KZ(x)); wa = max(0.04, WA(x)); pts = [(k, 0.04), (k + (0 - k) * 0.4, max(0.045, wa * 0.7)) if k < -0.04 else (k + 0.01, 0.042), (max(0.0, k + 0.03), wa), (LZ(x), max(0.05, LY(x) - 0.02)), (PZ(x), max(0.05, PY(x))), (RZ(x), max(0.05, RY(x) - 0.005)), (RZ(x) + CAP, max(0.05, RY(x) + 0.01))]
    zs, ys = zip(*pts); z_ = min(max(z, k), zs[-1]); y = float(Curve(zs, ys)(z_)); s = max(0, 1 - (x - A_) / 1.0); b = max(0, (x - 12.7) / (END - 12.7)) ** 2; return V((x + (float(TX(max(-0.5, min(1.3, z)))) - A_) * s + (float(SX(max(-0.62, min(2.1, z)))) - 0.06 - END) * b, max(0.04, y), z))
XS = np.unique(np.r_[np.linspace(A_, 1.0, 9), np.linspace(1.0, 10.5, 46), 10.5 + (END - 10.5) * (1 - (1 - np.linspace(0, 1, 38)[1:]) ** 1.25)].round(4)); SPAN = lambda a, b: np.unique(np.r_[a, [x for x in XS if a < x < b], b])
def out(x, z): a, b = at(x - 0.06, z), at(x + 0.06, z); d = (b - a).normalized(); return V((-d.y, d.x, 0))
def line(xs, z): return [(at(x, z(x)), out(x, z(x))) for x in xs]
def run(m, P, prof, mat, smooth=True, ends=True, sides=(1, -1), face=None):  # a moulding along her side. prof: [out, up]
    for q in sides:
        g = [[flip(p + n * (max(o, 0.012 - p.y) if o < 0 else o) + V((0, 0, h)), q) for o, h in prof] for p, n in P]; m.sheet(g, mat, smooth=smooth, face=face)
        if ends: [m.sheet([[r[j], r[-1 - j]] for j in range((len(prof) + 1) // 2)], mat, smooth=False) for r in (g[0], g[-1])]
top = lambda x: RZ(x) + CAP
RAIL = [(-0.005, -0.004), (0.02, -0.004), (0.045, 0.006), (0.058, 0.03), (0.06, 0.06), (0.052, 0.09), (0.036, 0.106), (0.012, 0.112)]; BLUE = [(0.03, 0.104), (0.03, CAP - 0.008), (0.02, CAP), (-0.1, CAP), (-0.112, CAP - 0.008), (-0.112, CAP - 0.045), (-0.09, CAP - 0.05)]  # her rail, red outside and blue on top

def hull(m):
    kz = lambda x: float(KZ(x)); bt = lambda x: float(BT(x)); bu = lambda x: max(bt(x) + 0.001, float(BU(x)))
    for q in (1, -1):
        for a, b, n, mat, x0 in ((kz, bt, 12, 'boot', 0), (bt, bu, 3, 'white', 8.7), (bu, PZ, 16, 'hull', 0), (PZ, lambda x: RZ(x) + 0.05, 5, 'white', 0)): m.sheet([[flip(at(x, a(x) + (b(x) - a(x)) * k), q) for k in np.linspace(0, 1, n)] for x in XS if x >= x0], mat, flip=q > 0)
    # the stern: a flat board, its corners round
    J = np.linspace(-1, 1, 13); g = lambda z, j: V((at(A_, z).x - 0.07 * (1 - j ** 4), at(A_, z).y * j, z)); b0, p0 = float(BT(0)), PZ(A_)
    for zs, mat in ((np.linspace(-0.1, b0, 4), 'boot'), (np.linspace(b0, p0, 12), 'hull'), (np.linspace(p0, RZ(A_) + 0.05, 5), 'white')): m.sheet([[g(z, j) for j in J] for z in zs], mat)
    m.sheet([[V((g(-0.1, j).x + 0.5 * k, at(A_, -0.1).y * j * (1 - 0.8 * k), -0.1 - 0.17 * k)) for j in J] for k in (0, 1)], 'boot')
    P = lambda a, b, z: line(SPAN(a, b), z); shut = lambda l, x, y: l + [(V((x, y, l[-1][0].z)), l[-1][1])]; run(m, shut(P(0.08, 13.65, LZ), 13.7, 0.03), [(-0.012, -0.05), (0.004, -0.044), (0.017, -0.024), (0.022, 0.0), (0.018, 0.022), (0.006, 0.04), (-0.012, 0.05)], 'hull')
    rail = shut(P(0.1, 13.66, RZ), 13.73, 0.0); run(m, rail, RAIL, 'red'); run(m, rail, BLUE, 'blue', smooth=False)
    # the rail goes on round her stern
    path = [(at(0.1, RZ(0.1)), out(0.1, RZ(0.1)))] + [(V((0.03 - 0.07 * (1 - abs(j) ** 4), at(A_, 1.1).y * j, RZ(A_) + 0.012 * (1 - j * j))), V((-1, 0.55 * j ** 5, 0)).normalized()) for j in np.linspace(0.985, -0.985, 21)] + [(flip(at(0.1, RZ(0.1)), -1), flip(out(0.1, RZ(0.1)), -1))]
    for prof, mat, sm in ((RAIL, 'red', True), (BLUE, 'blue', False)): m.sheet([[p + n * o + V((0, 0, h)) for o, h in prof] for p, n in path], mat, smooth=sm)
    # her plank ends: two seams down her side, seen in 1992
    if CABIN: [m.sheet([[flip(at(x + d, z) + out(x, z) * 0.002, q) for d in (-0.005, 0.005)] for z in np.linspace(a, b, 6)], 'seam', smooth=False) for q in (1, -1) for x, a, b in ((5.55, 0.62, 1.1), (7.9, 0.68, 1.22))]
    # the stem
    zf = [(z, float(SX(z))) for z in (1.75, 1.56, 1.3, 1.0, 0.7, 0.407, 0.29, 0.177, 0.0, -0.1, -0.2, -0.3, -0.4, -0.5, -0.57, -0.62)]; keel = [(-0.66, 12.1), (-0.7, 9.0), (-0.72, 5.0), (-0.72, 0.7)]
    face = [V((x, 0, z)) for z, x in zf + keel]; back = [V((x - (0.17 if z > -0.05 else 0.3), 0, z + (0 if z > -0.05 else 0.16))) for z, x in zf] + [V((x, 0, float(KZ(clip(x))) + 0.06)) for z, x in keel]
    for i0, i1, mat in ((0, 2, 'white'), (1, 6, 'hull'), (5, 8, 'white'), (7, 20, 'boot')): m.sheet([[b + V((0, 0.055, 0)), f + V((-0.03, 0.05, 0)), f + V((-0.008, 0.044, 0)), f + V((0, 0.03, 0)), f + V((0, -0.03, 0)), f + V((-0.008, -0.044, 0)), f + V((-0.03, -0.05, 0)), b + V((0, -0.055, 0))] for f, b in list(zip(face, back))[i0:i1]], mat, smooth=False)
    m.slab([(13.795, 0.045, 1.77), (13.795, -0.045, 1.77), (13.76, -0.075, 1.77), (13.56, -0.075, 1.77), (13.56, 0.075, 1.77), (13.76, 0.075, 1.77)], (-0.015, 0, 0.24), 'red', 0.014); m.beam((13.62, 0.17, 1.96), (13.40, 0.19, 1.93), 0.02, 0.05, 'galv'); m.turned([(-0.05, 0.035), (0, 0.025), (0.05, 0.035)], (13.55, 0.15, 1.98), (0, 1, 0), 'galv', 16); m.slab([(13.62, 0.2, 1.93), (13.48, 0.2, 1.93), (13.5, 0.2, 2.05), (13.56, 0.2, 2.09)], (0, 0.014, 0), 'galv', 0.004)
    # rudder and screw
    x = lambda z: float(TX(z)) - 0.07; m.slab([(x(0.9), 0.03, 0.9), (x(0.9) - 0.08, 0.03, 0.9), (x(0.35) - 0.1, 0.03, 0.35), (-0.05, 0.03, 0.0), (-0.2, 0.03, -0.2), (-0.2, 0.03, -0.66), (0.42, 0.03, -0.7), (0.45, 0.03, -0.1), (x(0.35), 0.03, 0.35)], (0, -0.06, 0), 'hull', 0.01); [m.box((x(z) - 0.1, x(z) + 0.02), (-0.05, 0.05), (z - 0.02, z + 0.02), 'galv', 0.006) for z in (0.78, 0.3)]
    m.slab([(0.75, 0.05, -0.74), (0.75, 0.05, -0.25), (3.0, 0.05, -0.4), (3.0, 0.05, -0.74)], (0, -0.1, 0), 'boot', 0.01); c = V((0.62, 0, -0.45)); m.turned([(-0.06, 0.04), (0, 0.055), (0.06, 0.05), (0.1, 0)], c, (-1, 0, 0), 'bronze', 14); m.tube([c + V((0.4, 0, 0)), c], 0.024, 'bronze', 10)
    for i in range(3): a = i * math.pi * 2 / 3 + 0.4; m.slab([c + V((0.045 * s, 0, 0)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.05, 0.02), (-1, 0.15, 0.09), (0, 0.23, 0.03), (1, 0.15, 0.09), (1, 0.05, 0.02))], (0.01, 0, 0), 'bronze', 0.003)

def names(m):  # SWORDFISH II on a white board on each bow, screwed on
    S = lambda x, z, o, q: flip(at(x, z) + out(x, z) * o, q); N0, N1 = 12.92, 13.46; xs = np.linspace(N0, N1, 20); lo = lambda x: PZ(x) + 0.022; hi = lambda x: lo(x) + 0.145; L_ = np.r_[0, np.cumsum([(at(b, 1.55) - at(a, 1.55)).length for a, b in zip(xs, xs[1:])])]
    for q in (1, -1):
        m.sheet([[S(x, lo(x) + (hi(x) - lo(x)) * k, o, q) for k, o in ((0, 0), (0, 0.008), (0.03, 0.01), (0.5, 0.01), (0.97, 0.01), (1, 0.008), (1, 0))] for x in xs], 'board', smooth=False, flip=q > 0)
        n = len(m.parts); m.words('SWORDFISH', (-0.06, 0, 0), (1, 0, 0), (0, 0, 1), 0.076, 'red2', FONT, 0.74); w = max(v.co.x for p in m.parts[n:] for v in p.vertices); a = w + 0.043
        for x0 in (a, a + 0.036): m.box((x0, x0 + 0.02), (-0.002, 0.0), (0, 0.076), 'red2', 0)
        [m.box((a - 0.009, a + 0.065), (-0.002, 0.0), z, 'red2', 0) for z in ((0, 0.012), (0.065, 0.076))]; b = min(v.co.x for p in m.parts[n:] for v in p.vertices); e = a + 0.065; k = (L_[-1] - 0.09) / (e - b)
        for part in m.parts[n:]:
            for v in part.vertices: s = 0.045 + (v.co.x - b) * k; s = s if q < 0 else L_[-1] - s; x = float(np.interp(s, L_, xs)); v.co = S(x, lo(x) + 0.035 + v.co.z, 0.0112 - v.co.y, q)
            part.update()
        for s in (0.04, 0.5, 0.96): [m.turned([(0, 0.006), (0.002, 0.005), (0.0025, 0)], S(N0 + (N1 - N0) * s, z, 0.01, q), flip(out(N0 + (N1 - N0) * s, z), q), 'galv', 8) for z in (lo(N0 + (N1 - N0) * s) + 0.014, hi(N0 + (N1 - N0) * s) - 0.014)]

inn = lambda x, z, d=0.09: V((at(x, z).x, max(0.03, at(x, z).y - d), z)); DA = 10.4  # where her foredeck begins
hd = lambda x, y: top(x) - 0.012 + 0.09 * min(1, RY(x)) * (1 - (y / max(0.05, RY(x) - 0.08)) ** 2)
def inside(m):
    J = np.linspace(-1, 1, 9); m.sheet([[(x, inn(x, F_).y * j, F_) for j in J] for x in np.linspace(0.75, 11.7, 40)], 'floor'); [m.box((0.8, 11.6), (y - 0.004, y + 0.004), (F_ - 0.005, F_ + 0.0015), 'seam', 0) for y in np.arange(-1.05, 1.1, 0.21)]
    m.sheet([[V((0.09 + 0.62 * k, inn(0.3 + 0.45 * k, 1.05 - 0.77 * k).y * j, 1.1 - 0.82 * k)) for j in J] for k in np.linspace(0, 1, 6)], 'inner')
    a0 = 0.7 if not CABIN else 5.02
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = SPAN(0.1, 11.8); m.sheet([[f(inn(x, F_ - 0.03 + (top(x) - 0.15 - F_ + 0.03) * k)) for k in np.linspace(0, 1, 7)] for x in xs], 'inner'); m.sheet([[f(inn(x, top(x) - 0.19 + h, 0.09 + o)) for o, h in ((0.0, 0.0), (0.03, 0.0), (0.036, 0.008), (0.036, 0.185))] for x in xs], 'blue2', smooth=False)  # a deep board round under the rail
        # slatted benches along her sides
        inner = lambda x: min(1.30, inn(x, SEAT).y - 0.36); [m.sheet([[f(V((x, y0(x) + o, SEAT + h))) for o, h in ((0.004, -0.028), (0, -0.004), (0.004, 0), (0.07, 0), (0.074, -0.004), (0.07, -0.028))] for x in np.linspace(max(a0, 0.85), 10.3, 40)], 'slat', smooth=False) for y0 in [(lambda x, i=i: inner(x) + i * 0.092) for i in range(4)]]
        for x in np.arange(a0 + 0.35, 10.2, 1.12):  # under each: a leg and a bearer; and over it a blue knee up to the rail
            m.box((x - 0.022, x + 0.022), sorted((q * (inner(x) + 0.01), q * (inner(x) + 0.06))), (F_, SEAT - 0.03), 'slat', 0.004); m.box((x - 0.022, x + 0.022), sorted((q * inner(x), q * inn(x, SEAT).y)), (SEAT - 0.075, SEAT - 0.03), 'slat', 0.004)
            y = lambda z: inn(x + 0.3, z).y; m.slab([f((x + 0.3, *p)) for p in ((y(SEAT) + 0.01, SEAT + 0.004), (y(SEAT) - 0.2, SEAT + 0.004), (y(SEAT) - 0.13, SEAT + 0.05), (y(0.9) - 0.07, 0.9), (y(1.05) - 0.055, top(x) - 0.19), (y(1.05) + 0.01, top(x) - 0.19))], (0.045, 0, 0), 'blue2', 0.006)
    for x0, x1 in (((2.1, 2.42),) if not CABIN else ()) + ((5.62, 5.95), (7.75, 8.08)): w = inn(x0, SEAT).y; m.box((x0, x1), (-w, w), (SEAT + 0.002, SEAT + 0.045), 'slat', 0.01); [m.box((x0 + 0.08, x1 - 0.08), (y - 0.03, y + 0.03), (F_, SEAT), 'slat', 0.004) for y in (-0.75, 0.75)]
    m.box((6.42, 7.5), (-0.8, 0.66), (F_, 0.82), 'inner', 0.01); m.box((6.38, 7.54), (-0.84, 0.7), (0.82, 0.86), 'pale', 0.012); [m.tube([(x, -0.17, 0.86), (x, -0.15, 0.9), (x, 0.01, 0.9), (x, 0.03, 0.86)], 0.008, 'galv', 6) for x in (6.6, 7.32)]  # the engine's casing
    if not CABIN:
        for i in range(8): y = -0.45 + i * 0.122; m.box((3.3, 5.1), (y - 0.043, y + 0.043), (SEAT - 0.028, SEAT), 'slat', 0.005)
        for x in (3.5, 4.9): m.box((x - 0.03, x + 0.03), (-0.5, 0.45), (SEAT - 0.09, SEAT - 0.03), 'slat', 0.004); [m.box((x - 0.03, x + 0.03), (y - 0.03, y + 0.03), (F_, SEAT - 0.09), 'slat', 0.004) for y in (-0.45, 0.4)]
        c = V((2.85, -0.2, F_)); m.turned([(0, 0.27), (0.02, 0.285), (0.3, 0.3), (0.32, 0.31), (0.34, 0.3), (0.62, 0.3), (0.72, 0.29), (0.76, 0.27), (0.765, 0)], c, (0, 0, 1), 'drum', 40); lifebuoy(m, c + V((0, 0, 0.825)), 0.4)  # a blue drum with a lifebuoy on it
    # under the foredeck: her bulkhead each side of the opening, a shelf and the wheel
    for q in (1, -1):
        f = lambda p: flip(p, q); y = lambda z: inn(DA + 0.05, z).y; m.slab([f((DA + 0.03, *p)) for p in ((y(F_), F_), (0.86, F_), (0.86, 1.05), (0.90, 1.22), (1.0, 1.36), (1.0, hd(DA, 1.0) - 0.05), (y(1.3), hd(DA, y(1.3)) - 0.05))], (0.035, 0, 0), 'blue2', 0.006)
    m.sheet([[(11.72, inn(11.72, z).y * j, z) for j in J] for z in np.linspace(F_, 1.68, 5)], 'blue2', smooth=False); m.box((11.35, 11.72), (-0.85, 0.85), (1.44, 1.47), 'blue2', 0.006); c = V((11.22, 0.3, 1.3)); w = lambda r, a, d=0.0: c + V((-d, r * math.cos(a), r * math.sin(a)))
    m.tube([w(0.2, a) for a in np.linspace(0, 2 * math.pi, 41)], 0.016, 'varnish', 10); m.turned([(-0.5, 0.02), (-0.02, 0.03), (-0.015, 0.05), (0.02, 0.045), (0.03, 0.02), (0.032, 0)], c, (-1, 0, 0), 'varnish', 18); [m.tube([w(0.04, a), w(0.1, a), w(0.2, a), w(0.25, a), w(0.29, a)], [0.011, 0.015, 0.01, 0.014, 0.009], 'varnish', 8) for a in np.arange(6) * math.pi / 3 + 0.2]
    m.box((11.42, 11.6), (-0.3, -0.05), (1.47, 1.72), 'black', 0.012); m.turned([(0, 0.07), (0.05, 0.07), (0.09, 0.045), (0.1, 0)], (11.45, 0.3, 1.47), (0, 0, 1), 'galv', 20)

SH = -0.2 if CABIN else 0.0  # her windscreen stood a hand's length further aft from 1992
WT, WB, CT_, CB = V((11.44 + SH, 0.916, 2.26)), V((11.57 + SH, 1.03, 1.80)), V((11.69 + SH, 0, 2.305)), V((11.88 + SH, 0, 1.86))
def fore(m):
    J = np.linspace(-1, 1, 15); xs = SPAN(11.62, 13.60); wd = lambda x: max(0.03, RY(x) - 0.085); m.sheet([[(at(x, top(x)).x, wd(x) * j, hd(x, wd(x) * j)) for j in J] for x in xs], 'deck')
    for q in (1, -1):  # the side decks run back past the screen, a coaming round the helmsman's place
        xs = SPAN(DA, 11.62); m.sheet([[(x, q * (1.0 + (wd(x) - 1.0) * k), hd(x, 1.0 + (wd(x) - 1.0) * k)) for k in np.linspace(0, 1, 5)] for x in xs], 'deck'); m.box((DA - 0.02, DA + 0.03), sorted((q * 0.98, q * (wd(DA) + 0.01))), (hd(DA, 1.2) - 0.1, hd(DA, 1.2) + 0.012), 'blue', 0.006); m.box((DA, 11.64), sorted((q * 0.975, q * 1.005)), (1.34, 1.60), 'blue2', 0.006)
        m.sheet([[(x, q * (wd(x) - 0.045 + d), hd(x, wd(x) - 0.045) + h) for d, h in ((-0.018, -0.01), (-0.014, 0.016), (0.014, 0.016), (0.018, -0.01))] for x in SPAN(DA, 13.45)], 'blue', smooth=False)
    m.sheet([[(11.62 - 0.012, 1.0 * j, z) for j in J] for z in (1.45, 1.63)], 'blue2', smooth=False)
    # the screen: two panes meeting at a broad post, red frames on a white foot
    for q in (1, -1):
        f = lambda p: flip(p, q); a, b, c, d = f(WB), f(CB), f(CT_), f(WT); n = (b - a).cross(d - a).normalized() * (-1 if q > 0 else 1); n = n if n.x > 0 else -n; P = lambda u, v: (a + (b - a) * u) * (1 - v) + (d + (c - d) * u) * v; o = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)]; h = [P(0.09, 0.14), P(0.915, 0.14), P(0.905, 0.86), P(0.09, 0.86)]
        for k in range(4): i = (k + 1) % 4; m.sheet([[o[k] - n * 0.02, o[k] + n * 0.02, h[k] + n * 0.02, h[k] - n * 0.02, o[k] - n * 0.02], [o[i] - n * 0.02, o[i] + n * 0.02, h[i] + n * 0.02, h[i] - n * 0.02, o[i] - n * 0.02]], 'red', smooth=False)
        g = lambda x, y: V((x, y, hd(max(DA, x), min(abs(y), wd(x))) - 0.01)); m.sheet([[P(u, 0) + n * 0.012, g(*(P(u, 0) + n * 0.02)[:2])] for u in np.linspace(0, 1, 9)], 'white', smooth=False); m.sheet([[P(u, 0) - n * 0.012, g(*(P(u, 0) - n * 0.02)[:2])] for u in np.linspace(0, 1, 9)], 'white', smooth=False)
        e = V((WB.x - 0.0, q * WB.y, 0)); m.beam(f(WT) + V((0, 0, 0.0)), f(WB), 0.05, 0.05, 'red'); m.slab([f(p) for p in ((WB.x + 0.01, 1.03, WB.z + 0.01), (WB.x + 0.01, 1.03, hd(WB.x, 1.03) - 0.01), (WB.x - 0.16, 1.03, hd(WB.x - 0.16, 1.03) - 0.01), (WB.x - 0.05, 1.0, WB.z + 0.05))], (0, -0.022 * q, 0), 'white', 0.004)
    m.beam(CT_ + V((0.012, 0, 0.005)), CB + V((0.02, 0, -0.03)), 0.08, 0.05, 'red', (1, 0, 0)); m.slab([(CT_.x + 0.0, 0.05, 2.312), (CT_.x + 0.0, -0.05, 2.312), (CT_.x - 0.09, -0.05, 2.312), (CT_.x - 0.09, 0.05, 2.312)], (0, 0, 0.006), 'galv', 0.002)
    if not CABIN: m.tube([(CT_.x - 0.06, 0, 2.2), (CT_.x - 0.06, 0, 2.52)], 0.017, 'white', 12); m.turned([(0, 0.022), (0.1, 0.02), (0.13, 0.008)], (CT_.x - 0.06, 0, 2.52), (0, 0, 1), 'white', 14); m.tube([(CT_.x - 0.06, 0, 2.6), (CT_.x - 0.07, 0, 4.3)], [0.006, 0.0025], 'white', 6); [m.box((CT_.x - 0.09, CT_.x - 0.03), (s - 0.012, s + 0.012), (2.3, 2.42), 'galv', 0.004) for s in (-0.045, 0.045)]
    # the bitt: red, waisted, with a cap
    z0 = hd(12.72, 0) - 0.01; sq = lambda w, d, z: [V((12.72 + d * s * 0.5, w * t * 0.5, z0 + z)) for s, t in ((-1, -1), (-1, 1), (1, 1), (1, -1), (-1, -1))]; m.sheet([sq(w, w * 0.8, z) for z, w in ((0, 0.175), (0.05, 0.165), (0.11, 0.11), (0.14, 0.11), (0.25, 0.175), (0.265, 0.172), (0.27, 0.0))], 'red', smooth=False)
    if not CABIN: ring(m, (12.42, -0.08, hd(12.42, 0.08) + 0.05), 0.3); coil(m, V((12.15, 0.75, hd(12.15, 0.75) + 0.02)), 0.17, 6, (0, 0.06, 1), mat='rope2'); coil(m, V((11.95, -0.62, hd(11.95, 0.62) + 0.015)), 0.2, 4, (0, -0.06, 1), mat='rope3')
    else: ring(m, (12.36, 0.0, hd(12.36, 0) + 0.05), 0.3); coil(m, V((12.95, -0.1, hd(12.95, 0) + 0.02)), 0.17, 5, (0.03, 0, 1), mat='rope3')
def ring(m, at_, R=0.3, r=0.062, axis=(0, 0, 1), words=True):  # her lifebuoy: red and white by turns, her name round it
    c = V(at_); q = V((0, 0, 1)).rotation_difference(V(axis)).to_matrix(); n = 64; m.sheet([[c + q @ V((math.cos(a) * (R + r * 1.25 * math.cos(b)), math.sin(a) * (R + r * 1.25 * math.cos(b)), r * math.sin(b))) for b in np.linspace(0, 2 * math.pi, 15)] for a in np.linspace(0, 2 * math.pi, n + 1)], 'white', face=lambda i, j: 'red' if (i + 3) % 16 < 6 else 'white', flip=True)
    m.tube([c + q @ V((math.cos(a) * (R + 0.09 + 0.02 * abs(math.sin(2 * a))), math.sin(a) * (R + 0.09 + 0.02 * abs(math.sin(2 * a))), 0.0)) for a in np.linspace(0, 2 * math.pi, 40)], 0.006, 'rope2', 6)
def ball(m, x, z, r, q, mat='orange'):  # a round fender on a line from the rail
    y = max(at(x, z + d * r).y - r * (1 - math.sqrt(1 - d * d)) for d in (-0.6, -0.3, 0, 0.3, 0.6)); h = RZ(x) + 0.06 - z; y = max(y, at(x, RZ(x)).y + 0.06 - r * (1 - math.sqrt(max(0, 1 - (h / r) ** 2)))) if abs(h) < r else y; c = V((at(x, z).x, q * (y + r + 0.004), z)); up = V((0, -q * 0.12, 1)).normalized(); m.turned([(-r * math.cos(s), max(0.001, r * math.sin(s))) for s in np.linspace(0, 2.75, 24)] + [(r * 1.04, r * 0.22), (r * 1.2, r * 0.16), (r * 1.22, 0)], c, up, mat, 36); tie(m, x, q, c + up * r * 1.18)
def tie(m, x, q, e, mat='line'):
    t = at(x, RZ(x)); n = out(x, RZ(x)); P = lambda o, h: flip(t + n * o + V((0, 0, h)), q); m.tube([e, P(0.07, 0.06), P(0.05, CAP - 0.01), P(0.02, CAP + 0.008), P(-0.1, CAP + 0.008), P(-0.125, CAP - 0.02), P(-0.125, 0.0)], 0.007, mat, 6)
def roll(m, x, z, L_, r, q, mat='fend'):  # a long blue one, lying along her
    c = at(x, z); n = out(x, z); y = max((at(x, z + d).y - c.y) for d in (-0.12, 0, 0.12)); c = c + n * (r + y + (0.036 if abs(LZ(x) - z) < 0.12 else 0.005)); d = V((n.y, -n.x, (RZ(x + 0.2) - RZ(x - 0.2)) / 0.4)).normalized(); h = L_ / 2; f = lambda p: flip(p, q); m.turned([(-h, 0), (-h + 0.002, r * 0.3), (-h + 0.03, r * 0.4), (-h + 0.04, r * 0.7), (-h + 0.08, r * 0.92), (-h + 0.13, r), (h - 0.13, r), (h - 0.08, r * 0.92), (h - 0.04, r * 0.7), (h - 0.03, r * 0.4), (h - 0.002, r * 0.3), (h, 0)], f(c), f(d) - V((0, 0, 0)), mat, 30); [tie(m, x + s * (h + 0.02), q, f(c + d * s * (h - 0.01))) for s in (1, -1)]
def post(m, x, y, z0, h, w, mat='red'): m.box((x - w, x + w), (y - w, y + w), (z0, z0 + h * 0.78), mat, 0.012); m.box((x - w - 0.008, x + w + 0.008), (y - w - 0.008, y + w + 0.008), (z0 + h * 0.74, z0 + h), mat, 0.02)
def gear(m):
    for q in (1, -1): post(m, 0.4, q * 1.28, top(0.4) - 0.03, 0.31, 0.07); m.tube([V((0.4, q * 1.15, top(0.4) + 0.12)), V((0.4, q * 1.41, top(0.4) + 0.12))], 0.012, 'galv', 8)
    if CABIN:
        for q in (1, -1): [ball(m, x, z, 0.155, q) for x, z in ((2.8, 0.95), (4.45, 1.02), (6.25, 1.08), (8.25, 1.13), (10.05, 1.25))]; ball(m, 11.95, 1.47, 0.155, q, 'orange') if q < 0 else None; roll(m, 0.95, 0.86, 0.62, 0.13, q)
    else:
        for q in (1, -1): [roll(m, x, z, 0.72, 0.13, q) for x, z in ((10.15, 0.98), (7.0, 0.84), (1.6, 0.85))]
        # a post aft with her horn and her lamp on a crossbar
        m.box((0.55, 0.61), (-0.03, 0.03), (F_ + 0.3, 2.62), 'red', 0.006); m.box((0.55, 0.61), (-0.33, 0.33), (2.58, 2.65), 'red', 0.008)
        for y in (-0.29, 0.29): m.tube([(0.58, y, 2.64), (0.58, y, 2.74)], 0.012, 'black', 8); m.turned([(-0.05, 0.035), (-0.02, 0.07), (0.02, 0.088), (0.05, 0.092), (0.056, 0.08), (0.04, 0.025), (0.06, 0.02), (0.062, 0)], (0.58, y, 2.81), (1, 0, 0), 'black', 28)
        ensign(m, V((0.02, 0.5, top(0.1) - 0.02)))

def cabin(m):
    # each side: four corners, its foot on the rail, leaning in a little; blue below, two windows, and a white board above a brown strip round the top deck
    B = lambda x, z: 1.462 + (x - 0.947) * 0.0717 - (z - 1.44) * 0.026  # y of the side
    fr = lambda z: 4.923 + (z - 1.442) * 0.334; af = lambda z: 0.947 + (z - 1.438) * 0.24; P = lambda x, z, q=1: V((x, q * B(x, z), z)); ZT, ZD = 2.306, 2.44; HX = [((4.357, 1.495), (4.51, 2.04), (3.37, 2.04), (3.39, 1.483)), ((2.797, 1.485), (2.842, 2.042), (1.776, 2.042), (1.657, 1.497))]
    for q in (1, -1):
        f = lambda x, z: P(x, z, q)
        for a, b, mat, o in ((None, 1.44, 'hull', 0.004), (ZT - 0.012, ZT + 0.022, 'wood', 0.02), (ZT + 0.02, ZD, 'white', 0.0)):  # foot, strip, board
            xs = np.linspace(0, 1, 24); lo = lambda u: (top(4.85 * u + 0.92 * (1 - u)) - 0.01) if a is None else a; k = V((0, q * o, 0)); g = [[f(af(z) + (fr(z) - af(z)) * u, z) + d for z, d in ((lo(u), k), (b, k), (b, V((0, -q * 0.04, 0))), (lo(u), V((0, -q * 0.04, 0))), (lo(u), k))] for u in xs]; m.sheet(g, mat, smooth=False); [m.sheet([[r[0], r[3]], [r[1], r[2]]], mat, smooth=False) for r in (g[0], g[-1])]
        mid = lambda z: 3.1 + 0 * z; r = (lambda s: s) if q > 0 else (lambda s: [s[1], s[0], s[3], s[2]])
        for (x0, x1), c in (((mid, fr), HX[0]), ((af, mid), HX[1])): light(m, r([f(x1(1.44), 1.44), f(x0(1.44), 1.44), f(x0(ZT), ZT), f(x1(ZT), ZT)]), r([f(*c[0]), f(*c[3]), f(*c[2]), f(*c[1])]), 0.03)
        for e in (fr, af): m.beam(f(e(1.2), 1.2), f(e(ZD), ZD), 0.045, 0.045, 'white')
        x, z = 4.75, 2.15; m.box((x - 0.035, x + 0.035), sorted((q * (B(x, z) + 0.0), q * (B(x, z) + 0.06))), (z - 0.05, z + 0.05), 'black', 0.015)  # a small lamp
        m.sheet([[f(3.1 + d, z) + V((0, q * 0.003, 0)) for d in (-0.004, 0.004)] for z in np.linspace(top(3.1), 1.44, 3)], 'seam', smooth=False)
    # the front: a doorway to port of the mast with a brown door slid half across it, and a window to starboard
    X = lambda y, z, o=0.0: V((fr(z) + o, y, z)); W = lambda z: B(fr(z), z); rows = lambda y0, y1, z0, z1, mat, o=0.0, thick=0.035: m.slab([X(y0, z0, o), X(y1, z0, o), X(y1, z1, o), X(y0, z1, o)], (-thick, 0, 0), mat, 0.003)
    rows(0.33, 1.60, 2.13, ZT, 'white'); rows(-0.2, 0.33, 1.2, ZT, 'white'); rows(-W(1.2), -0.56, 1.2, ZT, 'white'); rows(-0.56, -0.2, 1.2, 1.58, 'white'); rows(-0.56, -0.2, 2.03, ZT, 'white'); rows(1.60, W(1.2), 1.2, ZT, 'white'); hull_y = lambda z: inn(fr(z), z, 0.095).y
    for a, b in ((-1, -0.2), (-0.2, 0.33), (1.6, 1)):  # and below the rail, cut to the shape of her side
        zs = np.linspace(F_, 1.2, 6); side = lambda e, z: e * hull_y(z) if abs(e) == 1 else min(e, hull_y(z)); [m.sheet([[X(side(a, z), z, o), X(side(b, z), z, o)] for z in zs], 'white', smooth=False) for o in (0.0, -0.035)]
    [rows(a, b, z0, z1, 'wood', 0.012, 0.05) for a, b, z0, z1 in ((0.30, 0.34, 1.0, 2.16), (0.30, 1.62, 2.12, 2.16))]
    rows(0.97, 1.62, 1.0, 2.13, 'door', -0.03, 0.03); rows(0.97, 1.45, F_ + 0.02, 1.0, 'door', -0.03, 0.03); c = X(1.2, 1.93, -0.03); face_ = (1, 0, -0.334); m.turned([(0, 0.13), (0.012, 0.13), (0.018, 0.118), (0.018, 0.1), (0.01, 0.095)], c, face_, 'white', 32); m.turned([(0.0, 0.094), (0.006, 0.094), (0.007, 0)], c, face_, 'glass', 28)
    # the after end, judged; the floor and the benches inside
    A = lambda y, z: V((af(z), y, z)); w = lambda z: B(af(z), z); m.sheet([[A(w(z) * j, z) for j in np.linspace(-1, 1, 9)] for z in (1.2, 1.44)], 'hull', smooth=False); light(m, [A(w(1.44), 1.44), A(-w(1.44), 1.44), A(-w(ZT), ZT), A(w(ZT), ZT)], [A(0.95, 1.55), A(-0.95, 1.55), A(-0.93, 2.04), A(0.93, 2.04)], 0.03); m.sheet([[A(w(z) * j, z) + V((-0.012 * o, 0, 0)) for j in np.linspace(-1, 1, 9)] for z, o in ((ZT + 0.02, 0), (ZD, 0))], 'white', smooth=False); m.beam(A(w(ZT), ZT + 0.005) + V((-0.01, 0, 0)), A(-w(ZT), ZT + 0.005) + V((-0.01, 0, 0)), 0.03, 0.034, 'wood')
    for q in (1, -1):  # benches down each side, cut to her
        xs = np.linspace(1.35, 4.5, 14); e = lambda x: inn(x, 0.62, 0.1).y; g = lambda x: e(x) - 0.42; m.sheet([[(x, q * y, z) for y, z in ((g(x) + 0.02, F_), (g(x) + 0.02, 0.66), (g(x), 0.665), (g(x) - 0.005, 0.7), (g(x), 0.75), (g(x) + 0.03, 0.765), (e(x), 0.765))] for x in xs], 'white', face=lambda i, j: 'white' if j < 1 else 'drum')
    # aft of the cabin a short blue deck to the stern
    m.sheet([[V((x, (RY(x) - 0.09) * j, 1.2)) for j in np.linspace(-1, 1, 9)] for x in (0.08, 0.4, 0.95)], 'deck')
    # the top deck: boards, a rail of brown wood on square posts, with a gap at the ladder
    m.sheet([[P(af(2.36) + 0.02 + (fr(2.36) - af(2.36) - 0.04) * u, 2.36, j) for j in np.linspace(-1, 1, 9)] for u in np.linspace(0, 1, 9)], 'grey'); m.sheet([[P(af(2.3) + 0.02 + (fr(2.3) - af(2.3) - 0.04) * u, 2.31, j) for j in np.linspace(-1, 1, 5)] for u in np.linspace(0, 1, 5)], 'white')
    [rows(a, b, ZT + 0.02, ZD, 'white') for a, b in ((-0.76, B(5.2, 2.3)),)]; rows(-B(5.2, 2.3), B(5.2, 2.3), ZT - 0.012, ZT + 0.022, 'wood', 0.015)
    T = 3.2; sy = lambda x: 1.334 + (x - 1.24) * 0.0725; C4 = [V((5.2, -1.62, T)), V((1.24, -1.334, T + 0.03)), V((1.24, 1.334, T + 0.03)), V((5.2, 1.62, T)), V((5.2, -0.76, T))]; [m.beam(a, b, 0.07, 0.045, 'wood') for a, b in zip(C4, C4[1:])]
    for q in (1, -1): [m.beam((x, q * (B(x, 2.4) - 0.035), 2.37), (x + 0.05, q * sy(x + 0.05), T), 0.055, 0.04, 'wood', (1, 0, 0)) for x in (1.22, 2.18, 3.06, 3.97, 4.84)]
    [m.beam((5.19, y, 2.37), (5.2, y, T), 0.055, 0.04, 'wood', (1, 0, 0)) for y in (1.6, 1.0, 0.45, -0.15, -0.74)]; [m.beam((1.22, y, 2.37), (1.24, y, T + 0.02), 0.055, 0.04, 'wood', (1, 0, 0)) for y in (-0.45, 0.45)]
    m.box((5.18, 5.27), (1.6, 1.68), (0.62, 2.36), 'white', 0.008)  # a post from the rail to the deck's corner
    # the ladder, two boards with treads, a hand rail each side of it held by struts
    a, b = (lambda t: V((5.1 + 1.2 * t, 0, 2.37 - 1.9 * t))), 1.0
    for y in (-1.58, -0.8):
        m.beam(a(0) + V((0, y, 0)), a(b) + V((0, y, 0)), 0.045, 0.17, 'wood'); h0, h1 = V((5.2, y - 0.0, T)), V((6.42, y, 1.2)); m.beam(h0, h1, 0.055, 0.045, 'wood')
        for t, s in ((0.16, 0.42), (0.16, 0.0), (0.62, 0.42), (0.62, 0.86)): m.beam(a(t) + V((0, y, 0)), h0.lerp(h1, s if s else 0.42), 0.035, 0.04, 'wood') if s else None
    for t in np.linspace(0.12, 0.93, 6): p = a(t); m.box((p.x - 0.1, p.x + 0.1), (-1.57, -0.81), (p.z - 0.016, p.z + 0.016), 'wood', 0.005)
    # on the deck: a blue bench down its middle with white top, a white locker, a stack of blue chairs, a lifebuoy on the rail
    m.box((1.8, 3.72), (0.05, 0.75), (2.36, 2.72), 'drum', 0.012); m.box((1.76, 3.78), (0.0, 0.8), (2.72, 2.80), 'pale', 0.025); m.box((3.85, 4.3), (-0.95, -0.35), (2.36, 3.05), 'white', 0.02); m.box((3.83, 4.32), (-0.97, -0.33), (3.05, 3.08), 'white', 0.01)
    ring(m, (2.84, 1.40, 2.90), 0.27, 0.055, (0.0, 1, 0.05)); m.tube([(2.84, 1.44, 3.17), (2.84, 1.44, 3.21)], 0.008, 'rope2', 6)
    # a short wooden rail on the gunwale beside the ladder, on white posts
    for x in (6.55, 7.25): m.box((x - 0.035, x + 0.035), (-RY(x) + 0.09, -RY(x) + 0.13), (0.95, 1.63), 'white', 0.006)
    m.beam((6.43, -RY(6.8) + 0.1, 1.65), (7.35, -RY(6.8) + 0.1, 1.67), 0.09, 0.05, 'wood')
    # the mast, a scanner before it, and behind it a wind generator on an arm
    c = V((5.33, 0.05, 0)); m.tube([c + V((0, 0, F_)), c + V((0, 0, 4.4))], 0.05, 'white', 18); m.tube([c + V((0, 0, 4.38)), c + V((0, 0, 5.3))], 0.02, 'white', 12); m.turned([(0, 0.05), (0.03, 0.02)], c + V((0, 0, 4.4)), (0, 0, 1), 'white', 18); m.box((5.18, 5.3), (0.0, 0.1), (2.36, 2.42), 'white', 0.01); m.turned([(0, 0.032), (0.035, 0.032), (0.04, 0.02), (0.07, 0.024), (0.1, 0.022), (0.115, 0)], c + V((0, 0, 5.3)), (0, 0, 1), 'black', 14); m.tube([c + V((0, 0, 5.13)), c + V((0.18, 0.02, 5.17))], 0.008, 'galv', 6); m.turned([(0, 0.02), (0.05, 0.02), (0.052, 0)], c + V((0.18, 0.02, 5.14)), (0, 0, 1), 'black', 10)
    d = c + V((0.27, 0.03, 4.36)); m.turned([(0, 0.0), (0.001, 0.09), (0.05, 0.15), (0.1, 0.215), (0.13, 0.225), (0.15, 0.228), (0.19, 0.222), (0.225, 0.2), (0.235, 0.14), (0.24, 0)], d, (0, 0, 1), 'white', 40); m.turned([(0.128, 0.227), (0.13, 0.2295), (0.142, 0.2295), (0.144, 0.228)], d, (0, 0, 1), 'seam', 40); m.beam(c + V((0.02, 0, 4.33)), d + V((0.1, 0, -0.012)), 0.1, 0.02, 'white'); m.tube([c + V((0.04, 0, 4.12)), d + V((0.02, 0, -0.02))], 0.012, 'galv', 8)
    e = c + V((-0.74, 0, 0)); m.beam(c + V((0, 0, 4.42)), e + V((-0.1, 0, 4.42)), 0.07, 0.08, 'white'); m.tube([e + V((0, 0, 4.42)), e + V((0, 0, 5.02))], 0.03, 'white', 12); m.tube([c + V((-0.05, 0, 4.05)), e + V((0.15, 0, 4.38))], 0.016, 'white', 8); t = V((0.5, -0.8, 0)).normalized(); s = t.cross(V((0, 0, 1))); h = e + V((0, 0, 5.12)); m.turned([(-0.2, 0.02), (-0.18, 0.06), (-0.05, 0.11), (0.05, 0.12), (0.09, 0.1), (0.13, 0.05), (0.14, 0)], h, t, 'grey2', 28); m.slab([h - t * 0.18 + V((0, 0, k)) for k in (-0.03, 0.03)] + [h - t * 0.55 + V((0, 0, k)) for k in (0.16, -0.1)], s * 0.006, 'white', 0.002)
    for i in range(6): a = i * math.pi / 3 + 0.12; r_ = s * math.cos(a) + V((0, 0, 1)) * math.sin(a); o = r_.cross(t); m.sheet([[h + t * (0.07 + k * tw) + r_ * r + o * k * w for k in (-1, 0, 1)] for r, w, tw in ((0.08, 0.03, 0.02), (0.2, 0.04, 0.016), (0.45, 0.028, 0.006))], 'grey2', thick=0.006)
def light(m, o, c, r, thick=0.035, mat='white'):  # a wall of four corners round an open window with a thin dark seal, as in surprise.py
    o, c = [V(p) for p in o], [V(p) for p in c]; n = (o[1] - o[0]).cross(o[3] - o[0]).normalized(); c = [p - n * (p - o[0]).dot(n) for p in c]; ring_ = ringed(m, c, r, n); w = ring_(0.0, 0.0); outer = [p for p in o for _ in range(7)]; close = lambda q: q + q[:1]; back = lambda q: [p - n * thick for p in q]
    m.sheet([close(outer), close(w)], mat, smooth=False); m.sheet([close(back(outer)), close(back(w))], mat, smooth=False, flip=True); m.sheet([close(w), close(back(w))], mat); m.sheet([close(ring_(g, z)) for g, z in ((-0.004, -0.02), (-0.004, -0.012), (0.004, -0.012), (0.009, -0.016))], 'black')

def boat():
    m = Vessel('swordfish-cabin' if CABIN else 'swordfish-open'); hull(m); names(m); inside(m); fore(m); gear(m)
    if CABIN: cabin(m)
    return m.done(looks())
def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))); under = (0.4, 0.38, 0.34)
    k = {**G.looks(), 'hull': g((0.018, 0.09, 0.36), 0.25, 0.14, 0.05, (0.2, 0.24, 0.3), 0.3), 'white': g((0.76, 0.77, 0.74), 0.3, 0.14, 0.06, (0.45, 0.42, 0.36), 0.32), 'boot': g((0.05, 0.014, 0.011) if not CABIN else (0.33, 0.04, 0.025), 0.3, 0.25, 0.06, (0.1, 0.07, 0.06), 0.55), 'red': g((0.5, 0.036, 0.02), 0.25, 0.16, 0.09, (0.3, 0.2, 0.14), 0.33), 'red2': flat((0.42, 0.012, 0.014), 0.4), 'blue': g((0.07, 0.23, 0.55), 0.25, 0.16, 0.08, (0.32, 0.3, 0.26), 0.36), 'blue2': g((0.03, 0.13, 0.42), 0.25, 0.15, 0.07, (0.3, 0.32, 0.35), 0.38), 'deck': g((0.28, 0.45, 0.64), 0.4, 0.2, 0.08, under, 0.5), 'inner': g((0.42, 0.56, 0.62), 0.25, 0.14, 0.05, under, 0.45),
        'slat': g((0.55, 0.62, 0.6), 0.3, 0.18, 0.09, (0.3, 0.24, 0.17), 0.45), 'pale': g((0.6, 0.67, 0.66), 0.3, 0.15, 0.05, under, 0.42), 'floor': g((0.13, 0.11, 0.09), 0.5, 0.35, 0.1, (0.1, 0.09, 0.08), 0.8), 'drum': g((0.03, 0.09, 0.3), 0.3, 0.2, 0.04, (0.1, 0.12, 0.2), 0.42), 'board': flat((0.78, 0.79, 0.76), 0.35), 'seam': flat((0.03, 0.04, 0.06), 0.7), 'wood': g((0.24, 0.085, 0.035), 0.35, 0.12, 0.05, (0.2, 0.12, 0.07), 0.38), 'door': g((0.13, 0.03, 0.016), 0.3, 0.1, 0.03, (0.2, 0.12, 0.07), 0.32), 'varnish': g((0.3, 0.11, 0.03), 0.3, 0.1, 0.05, (0.2, 0.09, 0.03), 0.22), 'grey': g((0.32, 0.34, 0.36), 0.4, 0.25, 0.08, under, 0.55), 'grey2': flat((0.45, 0.46, 0.47), 0.4),
        'orange': g((0.8, 0.1, 0.025), 0.2, 0.2, 0.02, rough=0.42), 'fend': g((0.03, 0.09, 0.36), 0.3, 0.2, 0.03, (0.1, 0.12, 0.25), 0.4), 'line': rope((0.1, 0.1, 0.1), (0.05, 0.05, 0.05)), 'rope2': rope((0.5, 0.42, 0.26), (0.3, 0.24, 0.14)), 'rope3': rope((0.12, 0.17, 0.18), (0.07, 0.1, 0.11))}
    return k

# where each photograph was taken from: eye, target, log of the lens in pixels, middle of the picture, roll; then the part to draw
SHOTS = (('L', (19.995, -14.236, 1.692, 7.925, -0.097, 1.898, 7.314, 475.14, 307.76, -0.049), (0, 20, 944, 540)), ('M', (28.837, 7.584, 0.758, 9.757, 0.976, 1.546, 8.085, 578.9, 370.55, 0.04), (60, 90, 1040, 734)), ('Q', (19.034, -1.433, 3.93, 9.581, 0.191, 1.389, 7.11, 367.36, 482.58, -0.025), (90, 290, 630, 960)),
    ('R', (28.071, -1.444, 2.632, 9.261, 1.132, 0.17, 7.339, 593.03, 384.97, -0.01), (330, 160, 720, 480)), ('S', (35.556, 12.739, 2.328, 8.293, -0.057, 2.519, 7.492, 450.66, 201.51, -0.032), (250, 30, 720, 360)), ('J', (8.338, 38.19, 5.822, 4.646, 1.384, 3.197, 7.317, 615.52, 403.06, -0.009), (230, 290, 800, 540)))
LOOKS = (('nose', (24, -10, 5), (10, 0, 1.4), 45), ('aft', (-8, 7, 5), (4.5, 0, 1.4), 42), ('well', (-1.5, -1.0, 4.2), (6, 0, 0.8), 28), ('fore', (17.5, 5, 4.6), (12.0, 0, 1.8), 45), ('high', (12, 8, 9), (7, 0, 1.2), 38), ('front', (9.5, -2.5, 3.2), (5, 0.1, 1.7), 30), ('under', (-6, -7, 0.5), (3, 0, 0.6), 35))
if __name__ == '__main__':
    o = boat(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv: [picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 1000, 600, 6) for n, eye, to, lens in LOOKS if n in sys.argv]
    else: bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-6.86, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
