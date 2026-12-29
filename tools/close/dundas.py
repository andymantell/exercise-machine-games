# The four lifeboats called Henry Dundas that St Mary's had under oars and sail, 1874 to 1919. NAME= dundas74, dundas90, dundas91 (self-righting boats) or dundas99 (a Watson).
# Hulls and decks were read off the drawings of these types in The Life-Boat: April 1869, p. 67; August 1901, p. 244; February 1902, p. 291; lengths and breadths are each boat's own, from the
# RNLI's records. The drawings are small, so good to about 5 cm. The 1874 boat's colours are the RNLI's printed rule of the 1860s (The Life-Boat, vol. 5, p. 145: white floor, sky blue above, vermilion wale, white inside); the later
# boats' are those of the 1885 model at Royal Museums Greenwich (rmgc-object-67123). x runs from the stern to the bow, y to port, the water is 0; metres.
# docs/lifeboat.md lists the sources and what is judged.
import cunard as C
from cunard import *

FT = 0.3048
# Each type on its drawing: heights and lengths as shares, turned into metres by TYPES below. sheer: height over the keel's foot at shares of the length; body: half breadths at shares of the depth.
def shape(L, W, sheer, draught, stem, stern, plan, full, fore=1.0):
    up = lambda pts: curve([(x * L, z - draught) for x, z in pts]); C.SHEER = up(sheer); C.STEM = curve([(z - draught, x * L) for x, z in stem]); C.STERN = curve([(z - draught, x * L) for x, z in stern]); C._c.clear()
    B0 = curve([(x * L, y * W / 2) for x, y in plan]); F = curve([(x * L, n) for x, n in full])
    def half(x, z):  # breadth at the gunwale by the plan, filled out below by a curve that is full amidships and sharp at the ends
        lo, hi = -draught + 0.12, C.SHEER(x); k = min(1.0, max(0.0, (z - lo) / (hi - lo))); a, b = C.STERN(max(-draught, z)), C.STEM(max(-draught, z)); n = F(x); y = B0(x) * (1 - (1 - k) ** n) ** (1 / max(1.05, n * 0.62)); e = min(1.0, max(0.0, min(x - a, b - x) / (0.11 * L))); return max(0.04, y * (e ** 0.62))
    C.half = half; C.BEAM = lambda x: half(x, C.SHEER(x)); C.SPAN = L; C.DEEP = draught; return half

RIGHT69 = dict(sheer=[(0, 1.61), (0.05, 1.5), (0.15, 1.28), (0.25, 1.13), (0.4, 1.03), (0.5, 1.0), (0.6, 1.02), (0.75, 1.13), (0.85, 1.28), (0.95, 1.5), (1.0, 1.62)],
    stem=[(0.88, 0.0), (0.92, 0.04), (0.955, 0.2), (0.98, 0.5), (0.99, 0.9), (0.997, 1.7), (1.0, 2.0)], stern=[(0.13, 0.0), (0.09, 0.04), (0.06, 0.2), (0.045, 0.5), (0.03, 0.9), (0.004, 1.65), (0.0, 1.9)],
    plan=[(0, 0.03), (0.05, 0.32), (0.1, 0.55), (0.18, 0.8), (0.28, 0.95), (0.4, 1.0), (0.6, 1.0), (0.72, 0.95), (0.82, 0.8), (0.9, 0.55), (0.95, 0.32), (1, 0.03)], full=[(0, 1.3), (0.15, 1.7), (0.3, 3.0), (0.5, 4.2), (0.7, 3.0), (0.85, 1.7), (1, 1.3)])
RIGHT90 = dict(sheer=[(0, 1.5), (0.05, 1.36), (0.12, 1.24), (0.2, 1.17), (0.3, 1.1), (0.4, 1.06), (0.5, 1.05), (0.6, 1.06), (0.7, 1.1), (0.8, 1.17), (0.88, 1.25), (0.95, 1.38), (1.0, 1.52)],
    stem=[(0.8, 0.0), (0.86, 0.06), (0.92, 0.28), (0.96, 0.62), (0.985, 1.05), (1.0, 1.65), (1.003, 1.85)], stern=[(0.2, 0.0), (0.14, 0.05), (0.08, 0.27), (0.04, 0.62), (0.015, 1.05), (0.0, 1.6), (-0.002, 1.8)],
    plan=[(0, 0.03), (0.05, 0.31), (0.1, 0.5), (0.18, 0.72), (0.28, 0.9), (0.4, 0.99), (0.5, 1.0), (0.6, 0.99), (0.72, 0.9), (0.82, 0.72), (0.9, 0.5), (0.95, 0.31), (1, 0.03)], full=[(0, 1.3), (0.15, 1.7), (0.3, 3.2), (0.5, 4.6), (0.7, 3.2), (0.85, 1.7), (1, 1.3)])
WATSON = dict(sheer=[(0, 1.4), (0.08, 1.34), (0.2, 1.28), (0.35, 1.245), (0.46, 1.24), (0.6, 1.255), (0.75, 1.31), (0.88, 1.395), (0.96, 1.46), (1.0, 1.5)],
    stem=[(0.88, 0.0), (0.915, 0.05), (0.945, 0.25), (0.968, 0.6), (0.982, 1.0), (0.998, 1.7), (1.0, 1.9)], stern=[(0.11, 0.0), (0.075, 0.06), (0.055, 0.25), (0.04, 0.5), (0.02, 1.0), (0.0, 1.55), (-0.006, 1.7)],
    plan=[(0, 0.03), (0.04, 0.33), (0.08, 0.52), (0.15, 0.75), (0.25, 0.92), (0.36, 0.99), (0.46, 1.0), (0.58, 0.99), (0.7, 0.91), (0.8, 0.74), (0.88, 0.5), (0.94, 0.27), (1, 0.03)], full=[(0, 1.4), (0.15, 1.8), (0.3, 2.5), (0.47, 2.9), (0.7, 2.2), (0.85, 1.5), (1, 1.2)])
# length, breadth, draught, the type; the end boxes' lengths and rise over the gunwale; thwarts; built
TYPES = {'dundas74': (37, 9, 0.4, RIGHT69, 1.95, 1.95, 'box', 5), 'dundas90': (42, 11, 0.46, RIGHT90, 2.35, 2.35, 'round', 6), 'dundas91': (38, 8, 0.39, RIGHT90, 2.15, 2.15, 'round', 6), 'dundas99': (38, 9 + 4 / 12, 0.6, WATSON, 1.65, 2.3, 'low', 6)}

def build(name):
    ft, wd, dr, kind, ea, ef, ends, n = TYPES[name]; L_, W = ft * FT, wd * FT; k = {**kind}
    if name == 'dundas90': k['sheer'] = [(x, z * 1.14) for x, z in kind['sheer']]; k['stem'] = [(x, z * 1.14) for x, z in kind['stem']]; k['stern'] = [(x, z * 1.14) for x, z in kind['stern']]  # a deeper boat: depth in step with her breadth
    half = shape(L_, W, k['sheer'], dr, k['stem'], k['stern'], k['plan'], k['full']); S, BM = C.SHEER, C.BEAM; hull_ = C.hull_at = B.hull_at = lambda x, z, off=0.0: (lambda e, p: p + V((-(half(x + e, z) - half(x - e, z)) / (2 * e), 1, -(half(x, z + e) - half(x, z - e)) / (2 * e))).normalized() * off)(0.03, V((x, half(x, z), z)))
    m = Model(name); watson = ends == 'low'; X0, X1 = C.STERN(S(0)), C.STEM(S(L_)); FL = 0.055 if not watson else 0.15; low = name == 'dundas74'; fa, fb = ea, L_ - ef
    # ---- the hull: planked, blue over white, a red line under the gunwale, the cork fender
    PL = lambda x: 0.05 + 0.3 * (abs(x - L_ / 2) / (L_ / 2)) ** 2.2  # white up to the water, and swept up at bow and stern
    def side(t, v):  # v: 0 the gunwale, 1 the line where the blue meets the white, 2 the foot of the keel
        x = t * L_
        for _ in range(6): z = S(x) + (PL(x) - S(x)) * v if v <= 1 else PL(x) - (dr + PL(x)) * (v - 1); a, b = C.STERN(z), C.STEM(z); x = a + (b - a) * t
        return V((x, half(x, z), z))
    ts = [0.5 - 0.5 * math.cos(math.pi * i / 96) for i in range(97)]; vs = [i / 12 for i in range(13)] + [1 + i / 9 for i in range(1, 10)]
    for q in (1, -1): m.sheet([[both([side(t, v)], q)[0] for v in vs] for t in ts], 'navy', face=lambda i, j: 'navy' if j < 12 else 'hullwhite'); m.sheet([[both([side(t, 2)], q)[0], V((side(t, 2).x, 0, -dr))] for t in ts], 'hullwhite')
    m.sheet([[(x, y, z) for y, z in ((-0.045, -dr + 0.02), (-0.045, -dr - 0.13), (0.045, -dr - 0.13), (0.045, -dr + 0.02))] for x in np.linspace(L_ * 0.12, L_ * 0.88, 12)], 'galv')  # the iron keel
    for f, s in ((C.STEM, 1), (C.STERN, -1)): m.sheet([[(f(z) + s * d, y, z) for d, y in ((-0.05, 0.05), (0.055, 0.035), (0.055, -0.035), (-0.05, -0.05))] for z in np.linspace(-dr + 0.02, S(L_ if s > 0 else 0) + 0.2, 27)], 'navy', smooth=False, face=lambda i, j: 'hullwhite' if -dr + 0.02 + (i + 0.5) / 26 * (S(L_ if s > 0 else 0) + 0.18 + dr) < 0.35 else 'navy'); z = S(L_ if s > 0 else 0) + 0.2; m.box((min(f(z) - 0.05, f(z) + 0.055), max(f(z) - 0.05, f(z) + 0.055)), (-0.05, 0.05), (z - 0.01, z + 0.03), 'varnish', 0.01)
    if watson: prof = [(0, 0.0), (0.07, 0.03), (0.095, 0.1), (0.095, 0.17), (0.07, 0.24), (0, 0.27)]; fz = lambda x: S(x) - 0.07
    else: prof = [(0, 0.0), (0.03, 0.008), (0.044, 0.03), (0.044, 0.05), (0.03, 0.072), (0, 0.08)]; fz = lambda x: S(x) - 0.12
    ew = lambda x: min(1, 0.6 + 0.4 * min(x, L_ - x) / 1.6) * min(1, 0.2 + 7 * max(0, min(x - X0 - 0.2, X1 - 0.2 - x))); f = lambda x, o, d: hull_(x, fz(x) - d, o * ew(x) - 0.003); xs = np.linspace(X0 + 0.2, X1 - 0.2, 110)
    for q in (1, -1):
        m.sheet([[both([f(x, o, d)], q)[0] for o, d in prof] for x in xs], 'fender'); watson and [m.tube(both([f(x, o + 0.005, d) for o, d in prof], q), 0.007, 'fender2', 5) for x in np.arange(0.7, L_ - 0.6, 0.46)]
        m.sheet([both([V((x, BM(x) + 0.035, S(x) - 0.03)), V((x, BM(x) + 0.035, S(x) + 0.022)), V((x, max(0.0, BM(x) - 0.06), S(x) + 0.022)), V((x, max(0.0, BM(x) - 0.06), S(x) - 0.06))], q) for x in np.linspace(X0 + 0.04, X1 - 0.04, 110)], 'enddeck', smooth=False)
        hang = [0.55 + (L_ - 1.1) / 10 * i for i in range(11)]; foot = prof[-1][1]
        for i, (a, b) in enumerate(zip(hang, hang[1:])): dip = 0.4 if i in (4, 5) else 0.27; pts = [(lambda x, z: hull_(x, z, 0.02 + 0.08 * abs(2 * s - 1) ** 4))(a + (b - a) * s, fz(a + (b - a) * s) - foot + 0.03 - dip * (1 - (2 * s - 1) ** 2)) for s in np.linspace(0, 1, 13)]; m.tube(both(pts, q), 0.0105, 'rope', 6)
        r = lambda s, t, l=0.0: (lambda p: V((p.x, p.y * q, p.z)))(hull_(L_ * 0.79 - s * q, S(L_ * 0.79 - s * q) - (0.56 if watson else 0.4) + t, 0.006 + l)); letters(m, 'HENRY DUNDAS', 'Cabinwght600', 0.115, r, 'lettering', 1.12)
        r2 = lambda s, t, l=0.0: (lambda p: V((p.x, p.y * q, p.z)))(hull_(L_ * 0.125 - s * q, S(L_ * 0.125 - s * q) - (0.56 if watson else 0.4) + t, 0.006 + l)); letters(m, 'ST. MARY\'S', 'Cabinwght600', 0.1, r2, 'lettering', 1.12)
        rx, rz = L_ * 0.925, S(L_ * 0.925) - (0.56 if watson else 0.42); on = lambda a, d, l: (lambda p: V((p.x, p.y * q, p.z)))(hull_(rx - q * d * math.cos(a), rz + d * math.sin(a), l))  # the Institution's badge at the bow
        for d0, d1, mat, l in ((0, 0.085, 'red', 0.004), (0.085, 0.142, 'badge', 0.004), (0.142, 0.15, 'gold', 0.005)): m.sheet([[on(a, d, l) for d in (d0, (d0 + d1) / 2, d1)] for a in np.linspace(0, 2 * math.pi, 37)], mat)
        letters(m, 'ROYAL NATIONAL LIFE-BOAT INSTITUTION', 'Cabinwght600', 0.031, lambda s_, t, l=0.0: on(math.pi / 2 - s_ / 0.112, 0.102 + t, 0.006 + l), 'gold', 1.0)
    # ---- the end boxes and the decks
    lev = lambda x: max(0.03, S(0 if x < L_ / 2 else L_) + (0.06 if ends == 'box' else 0.1) - S(x)); hump, sh, ex = {'box': (lev, 2.6, 0.62), 'round': (lev, 4.0, 0.55), 'low': (lambda x: 0.1 + 0.16 * min(1, (min(x, L_ - x) + 0.1) / 1.5), 2, 1)}[ends]  # the older boats' boxes are level with the stem heads
    top = lambda x, y, h=0.0: V((x, y, S(min(max(x, 0), L_)) + 0.02 + hump(x) * (1 - min(1, abs(y) / max(0.03, 0.985 * BM(x))) ** sh) ** ex + h))
    us = [-math.cos(math.pi * i / 22) for i in range(23)]
    for a, b, e, sg in ((X0 + 0.012, fa, fa, 1), (fb, X1 - 0.012, fb, -1)):
        ed = (lambda u: fb + 0.12 - 1.15 * abs(u) ** 1.5) if watson and sg < 0 else (lambda u: e); at_ = lambda u, s: (lambda x: top(x, BM(x) * 0.985 * u))(ed(u) + ((b if sg < 0 else a) - ed(u)) * s); m.sheet([[at_(u, s) for u in us] for s in np.linspace(0, 1, 22)], 'enddeck')
        g = [top(e, BM(e) * 0.985 * u) for u in us]; m.sheet([g] + [[(lambda z: V((p.x, math.copysign(min(abs(p.y), half(e, z) - 0.04), u), z)))(p.z + (FL - p.z) * k2) for p, u in zip(g, us)] for k2 in (0.34, 0.67, 1)], 'enddeck'); g = [at_(u, 0) for u in us]; d = V((0.03 * sg, 0, 0)); m.sheet([[p + V((0, 0, 0.012)) for p in g], [p + V((0, 0, 0.012)) + d for p in g], [p + V((0, 0, -0.07)) + d for p in g]], 'varnish', smooth=False)
        for y in np.arange(-W / 2 + 0.2, W / 2 - 0.15, 0.17): z = top(e, y).z - 0.08; abs(y) < BM(e) * 0.9 and m.box((e + 0.004 * sg - 0.004, e + 0.004 * sg + 0.004), (y - 0.003, y + 0.003), (next(k2 for k2 in np.linspace(FL, z, 30) if half(e, k2) > abs(y) + 0.06 or k2 == z), z), 'crease', 0)
        for q in (1, -1):  # hand grips on the boxes
            p = lambda x: top(x, BM(x) * 0.6); X = np.linspace(a + 0.35 if sg > 0 else a + 0.15, b - (0.15 if sg > 0 else 0.45), 9); m.sheet([both([p(x) + V((0, -0.018, 0.05)), p(x) + V((0, 0.018, 0.05))], q) for x in X], 'varnish', 0.02, smooth=False); [m.box((x - 0.03, x + 0.03), sorted((q * p(x).y - 0.015, q * p(x).y + 0.015)), (p(x).z - 0.02, p(x).z + 0.035), 'varnish', 0) for x in X[::2]]
    if ends == 'round':  # the sides rise from the waist to the boxes, and an iron crutch stands at each end for the steering oar
        for e, sg in ((fa, 1), (fb, -1)):
            for q in (1, -1): m.sheet([both([V((x, BM(x) - 0.015, S(x) + 0.02)), V((x, BM(x) - 0.03, z)), V((x, BM(x) - 0.065, z)), V((x, BM(x) - 0.06, S(x) + 0.0))], q) for s in np.linspace(0, 1, 14) for x in [e + sg * 1.15 * s] for z in [S(x) + 0.026 + 0.3 * (0.5 + 0.5 * math.cos(math.pi * s))]], 'enddeck', smooth=False)
            x = L_ * (0.085 if sg > 0 else 0.915); p = top(x, 0.0, -0.02); m.turned([(0, 0.06), (0.02, 0.06), (0.03, 0.024), (0.24, 0.02)], p, (0, 0, 1), 'galv', 14); m.tube([p + V((0, 0.075 * math.cos(t), 0.315 + 0.075 * math.sin(t))) for t in np.linspace(-3.9, 0.76, 13)], 0.015, 'galv', 8)
    # ---- the well: deck, side air cases, thwarts, stretchers, relieving tubes
    wl = np.linspace(fa, fb, 40); sidew = 0.3 if not watson else 0.5; inn = lambda x: BM(x) - sidew; TH = lambda x: S(x) - 0.2
    m.sheet([[(x, u * (min(half(x, FL), BM(x)) - 0.05), FL) for u in (-1, 0, 1)] for x in wl], 'deckpaint'); [m.box((x0, x1), (y - 0.003, y + 0.003), (FL, FL + 0.003), 'crease', 0) for y in np.arange(-0.8, 0.81, 0.16) for X in [[x for x in wl if half(x, FL) > abs(y) + 0.09]] if X for x0, x1 in ((X[0], X[-1]),)]
    for q in (1, -1): m.sheet([both([V((x, BM(x) - 0.055, S(x) - 0.03)), V((x, BM(x) - 0.06, TH(x) - 0.03)), V((x, inn(x), TH(x) - 0.03)), V((x, min(inn(x), half(x, FL + 0.1) - 0.05), FL + 0.1)), V((x, min(inn(x) - 0.03, half(x, FL) - 0.05), FL))], q) for x in wl], 'enddeck', smooth=False); [m.box((x - 0.022, x + 0.022), sorted((q * (BM(x) - 0.052), q * (BM(x) - 0.09))), (TH(x) - 0.03, S(x) - 0.02), 'enddeck', 0.004) for x in wl[1:-1:2]]
    gap = (fb - fa) / (n + 1); T = [fa + gap * (i + 1) for i in range(n)]
    for x in T:
        w = BM(x) - 0.07; m.box((x - 0.11, x + 0.11), (-w, w), (TH(x) - 0.03, TH(x) + 0.015), 'enddeck' if not watson else 'varnish', 0.01); [m.box((x - 0.03, x + 0.03), (y - 0.03, y + 0.03), (FL, TH(x) - 0.03), 'enddeck', 0.004) for y in (-0.42, 0.42)]
        for q in (1, -1):
            m.beam((x - 0.5, q * 0.25, FL + 0.1), (x - 0.5, q * (inn(x) - 0.02), FL + 0.1), 0.05, 0.05, 'varnish'); X = x - 0.33; y = BM(X) - 0.012  # stretchers; and an iron crutch for the oar that pulls from here
            m.box((X - 0.09, X + 0.09), sorted((q * (y - 0.045), q * (y + 0.04))), (S(X) + 0.02, S(X) + 0.07), 'varnish', 0.01); m.tube([(X, q * y, S(X) + 0.06), (X, q * y, S(X) + 0.13)], 0.014, 'galv', 8); m.tube([V((X + 0.055 * math.cos(t), q * y, S(X) + 0.185 + 0.055 * math.sin(t))) for t in np.linspace(-3.9, 0.76, 13)], 0.0125, 'galv', 8)
    for i in range(1, n - 1): x = (T[i] + T[i + 1]) / 2 + 0.1; [m.turned([(0, 0.088), (0.012, 0.088), (0.016, 0.075), (0.004, 0.07)], (x, q * 0.36, FL), (0, 0, 1), 'galv', 18) or m.turned([(0, 0.07), (0.005, 0.07)], (x, q * 0.36, FL), (0, 0, 1), 'crease', 16) for q in (1, -1)]
    m.box((L_ / 2 - 0.3, L_ / 2 + 0.3), (-0.13, 0.13), (FL, FL + 0.03), 'varnish', 0.006); m.turned([(0, 0.05), (0.3, 0.05), (0.31, 0.065), (0.36, 0.065), (0.37, 0.02)], (L_ / 2 - 0.65, 0.12, FL), (0, 0, 1), 'bronze', 16)
    if watson:  # two drop keels, their cases down the middle, and the tackles on them
        for x in (L_ * 0.36, L_ * 0.655): m.box((x - 0.45, x + 0.45), (-0.05, 0.05), (FL, TH(x) + 0.03), 'enddeck', 0.01); m.tube([(x + 0.35, 0, TH(x) + 0.03), (x + 0.35, 0, TH(x) + 0.2)], 0.012, 'rope', 6)
    # ---- masts lowered? She lies with both stepped, sails furled to them, oars laid along the thwarts, blue to port and white to starboard
    r = L_ / 11.6; lay = {0: (fa + 0.55, -0.24), 1: (fa + 1.0, 0.12)}; M = [(fb - 0.32, 5.9 * r, 0.075), (fa + 0.42 if not watson else fa + 0.5, 4.5 * r, 0.058)]
    ring = lambda p, a, ax, mat='rope': (lambda x: (lambda y: m.tube([p + (y * math.cos(t) + x.cross(y) * math.sin(t)) * a for t in np.linspace(0, 6.2832, 15)], 0.007, mat, 5))(x.orthogonal().normalized()))(ax.normalized())
    furl = lambda p, q, a, w=90.0: m.tube([p.lerp(q, s) for s in np.linspace(0, 1, 34)], [a * min(1, 0.35 + 5 * s, 0.35 + 5 * (1 - s)) + 0.006 * math.sin(s * w) for s in np.linspace(0, 1, 34)], 'sail', 14)
    tops = []
    for i, (x, h, a) in enumerate(M):  # the oldest boat has hers lowered along the thwarts, as in the model of her type made in 1877
        p, q = V((x, 0, FL)), V((x - 0.05 * h, 0, FL + h))
        if low: p = V((lay[i][0], lay[i][1], TH(L_ / 2) + 0.12)); q = p + V((h, 0, 0.0))
        at = lambda s: p.lerp(q, s); tops.append(q); m.tube([at(s) for s in np.linspace(0, 1, 9)], [a - 0.35 * a * s for s in np.linspace(0, 1, 9)], 'spar', 16); m.turned([(0, a * 0.8), (0.04, a * 0.85), (0.06, a * 0.4)], q, q - p, 'bronze', 14); ring(at(0.17), a * 1.08, q - p, 'galv'); m.box((x - 0.13, x + 0.13), (0.07 - BM(x), BM(x) - 0.07), (TH(x) - 0.03, TH(x) + 0.016), 'enddeck' if not watson else 'varnish', 0.01)
        y0, y1 = at(0.2) + V((0.05, 0.11, 0)), at(0.86) + V((0.1, 0.1, 0)); m.tube([y0, y0.lerp(y1, 0.5), y1], [0.028, 0.036, 0.022], 'spar', 10); g0, g1 = y0.lerp(y1, 0.06) + V((-0.02, 0.075, 0)), y0.lerp(y1, 0.95) + V((-0.02, 0.06, 0)); furl(g0, g1, 0.075); [ring(g0.lerp(g1, s) - V((0, 0.04, 0)), 0.122, g1 - g0) for s in np.linspace(0.1, 0.92, 8)]
        if low: continue
        for q2 in (1, -1):
            for dx in (-0.55, -0.95): F_ = V((x + dx, q2 * (BM(x + dx) - 0.02), S(x + dx) + 0.03)); m.tube([q - V((0, 0, 0.12)), F_.lerp(q, 0.09)], 0.006, 'rope', 5); m.tube([F_, F_.lerp(q, 0.09)], 0.009, 'rope', 5); m.turned([(-0.04, 0.02), (0, 0.035), (0.04, 0.02)], F_.lerp(q, 0.09), q - F_, 'varnish', 10)
        for o in (0.08, -0.07): m.tube([q - V((0, 0, 0.1)), at(0.5) + V((-0.08, o, 0)), at(0.14) + V((-0.1, o, 0))], 0.006, 'rope', 5)
    if not low: m.tube([tops[0], V((X1 - 0.02, 0, S(L_) + 0.2))], 0.0065, 'rope', 5)
    for q, mat in ((1, 'navy2'), (-1, 'white')):
        for i in range(n): y = q * (0.52 + 0.085 * (i % 3)) if not watson else q * (0.98 + 0.085 * (i % 3)); z = TH(L_ / 2) + 0.06 + 0.055 * (i // 3) + (0.012 if i % 3 == 1 else 0); d = 0.18 * (i % 2); a_, b_ = V((L_ / 2 - 2.55 - d, y, z + 0.03)), V((L_ / 2 + 2.45 - d, y * (0.96 if not watson else 0.93), z + 0.03)); m.tube([a_, a_.lerp(b_, 0.5), b_], [0.022, 0.031, 0.026], mat if i < n - 1 else 'varnish', 9); m.slab([b_ + V((-0.03, -0.02, 0)), b_ + V((-0.03, 0.02, 0)), b_ + V((0.85, 0.07, 0)), b_ + V((0.85, -0.07, 0))], (0, 0, 0.015), mat, 0.004); m.tube([a_, a_ + V((-0.16, 0, 0))], 0.017, 'varnish', 8)
    # ---- the rudder and its yoke, posts at the bow and quarters, cable, grapnel, life buoys, the cork jackets on the after box
    zr = S(0) + 0.16; k_ = C.STERN; aft = curve([(-dr - 0.28, k_(0) - 0.22), (-dr - 0.2, k_(0) - 0.42), (-dr * 0.5, k_(0) - 0.5), (0.15, k_(0.15) - 0.42), (S(0) * 0.6, k_(S(0) * 0.6) - 0.24), (zr, k_(zr) - 0.17)]); foot = -dr - (0.26 if not watson else 0.02)
    for z0, z1, mat in ((foot, 0.35, 'hullwhite'), (0.35, zr, 'navy')): Z = np.linspace(z0, z1, 14); m.slab([(k_(max(z, -dr * 0.6)) - 0.06 - 0.35 * max(0, -dr * 0.6 - z), -0.02, z) for z in Z] + [(aft(z), -0.02, z) for z in Z[::-1]], (0, 0.04, 0), mat, 0.006)
    for z in (0.15, S(0) * 0.7): m.box((k_(z) - 0.2, k_(z) + 0.05), (-0.035, 0.035), (z, z + 0.045), 'galv', 0.008)
    m.beam((k_(zr) - 0.12, -0.42, zr + 0.02), (k_(zr) - 0.12, 0.42, zr + 0.02), 0.055, 0.035, 'navy'); [m.tube([(k_(zr) - 0.12, q * 0.4, zr + 0.04), top(fa * 0.5, q * 0.4, 0.05), top(fa, q * 0.3, 0.05), (fa + 0.25, q * 0.3, S(fa) + 0.1)], 0.009, 'white', 6) for q in (1, -1)]
    def post(x, y, z0, h, a): m.turned([(0, a), (h * 0.6, a * 0.9), (h * 0.66, a * 0.62), (h * 0.76, a * 0.62), (h * 0.84, a * 1.05), (h * 0.95, a * 0.95), (h, a * 0.3)], (x, y, z0), (0, 0, 1), 'enddeck', 18)
    post(fb - 0.12, 0.0 if not watson else 0.28, FL, top(fb, 0).z - FL + 0.32, 0.075); [post(fa + 0.12, q * min(BM(fa) * 0.72, half(fa + 0.12, FL) - 0.1), FL, top(fa, BM(fa) * 0.7).z - FL + 0.24, 0.06) for q in (1, -1)]
    px, py = fb - 0.12, 0.0 if not watson else 0.28; pz = top(fb, py).z + 0.1; m.tube([(px + 0.085 * math.cos(t), py + 0.085 * math.sin(t), pz - 0.05 + 0.005 * t) for t in np.linspace(0, 19, 60)], 0.015, 'cable', 7); zb = S(L_) + 0.2; m.tube(mitre([(px + 0.08, py, pz), top(L_ - ef * 0.5, 0.05, 0.06), (X1 - 0.03, 0.08, zb - 0.02), (X1 + 0.18, 0.06, zb - 0.45), (X1 + 0.3, 0, 0.1), (X1 + 0.33, 0, -0.8)], 0.14, 6), 0.02, 'cable', 8)
    [m.tube([(fb - 0.75 + (0.24 - 0.018 * j) * math.cos(t), 0.42 + (0.2 - 0.018 * j) * math.sin(t), FL + 0.025 + 0.034 * j) for t in np.linspace(0, 6.2832, 25)], 0.018, 'cable', 7) for j in range(5)]
    c = V((fb - 0.55, -0.45, FL + 0.05)); m.tube([c + V((-0.35, 0, 0)), c + V((0.35, 0.05, 0.03))], 0.018, 'galv', 8); [m.tube([c + V((-0.35, 0, 0)), c + V((-0.33, 0.17 * math.cos(t), 0.17 * abs(math.sin(t)) * 0.7)), c + V((-0.17, 0.24 * math.cos(t), 0.24 * abs(math.sin(t)) * 0.7))], 0.014, 'galv', 7) for t in (0.2, 1.7, 2.9, 4.2)]
    C.lifebuoy(m, top(fa * (0.55 if ends != 'round' else 0.74), 0.0, 0.07)); C.lifebuoy(m, V((T[0] + 0.02, -BM(T[0]) * 0.55, TH(T[0]) + 0.08)))
    # ---- a boat hook on the thwarts, two canvas buckets, the bailer and a heaving line coiled on the cable's side
    z = TH(L_ / 2) + 0.04 + (0.2 if low else 0); m.tube([(T[1] - 0.3, 0.27, z + 0.02), (T[-1] + 0.2, 0.22, z + 0.02)], 0.018, 'varnish', 8); h = V((T[-1] + 0.2, 0.22, z + 0.02)); m.tube([h, h + V((0.16, 0, 0))], 0.012, 'galv', 7); m.tube([h + V((0.05, 0, 0)), h + V((0.1, -0.05, 0)), h + V((0.06, -0.08, 0))], 0.009, 'galv', 6)
    for x, y in ((T[0] - 0.36, 0.2), (T[0] - 0.3, -0.12)): m.turned([(0, 0.1), (0.24, 0.13), (0.245, 0.12), (0.03, 0.09), (0.03, 0.0)], (x, y, FL), (0, 0, 1), 'canvas', 20); m.tube([V((x + 0.125 * math.cos(t), y, FL + 0.24 + 0.1 * math.sin(t))) for t in np.linspace(0, math.pi, 9)], 0.008, 'rope', 5)
    [m.tube([(T[-1] + 0.02 + (0.17 - 0.012 * j) * math.cos(t), -0.02 + (0.15 - 0.012 * j) * math.sin(t), TH(T[-1]) + 0.026 + 0.018 * j) for t in np.linspace(0, 6.2832, 21)], 0.0095, 'rope', 6) for j in range(4)]
    s, c, plain = paints(); s.update({'canvas': L.cloth((0.36, 0.33, 0.26)), 'fender': c((0.33, 0.024, 0.018), 0.4), 'fender2': c((0.24, 0.018, 0.014), 0.5), 'navy': c((0.115, 0.27, 0.47) if low else (0.012, 0.024, 0.085), 0.3), 'hullwhite': c((0.66, 0.66, 0.62), 0.35), 'badge': c((0.012, 0.02, 0.06), 0.4), 'gold': plain((0.62, 0.42, 0.12), 0.35), 'red': c((0.33, 0.024, 0.018), 0.35), 'enddeck': L.gloss((0.6, 0.6, 0.56), 0.25, 0.2, 0.3, rough=0.42), 'deckpaint': L.gloss((0.47, 0.47, 0.43), 0.15, 0.3, 0.3, (0.3, 0.22, 0.14), 0.6), 'crease': plain((0.02, 0.018, 0.015), 0.8), 'navy2': c((0.012, 0.03, 0.12), 0.35), 'lettering': plain((0.7, 0.69, 0.63), 0.4)}); return m.done(s)

VIEWS = {'side': ((5.8, 36, 2.4), (5.8, 0, 2.2), 78), 'fore': ((16.5, 7, 5.6), (7.0, 0, 1.0), 42), 'aft': ((-4, 5, 5.2), (3.8, 0, 0.9), 40), 'well': ((1.2, 1.4, 3.2), (6.2, -0.1, 0.5), 24), 'bow': ((14, 4.2, 2.4), (10.2, 0, 0.8), 45)}
if __name__ == '__main__':  # NAME=dundas99 dundas.py [look [views]]
    name = os.environ.get('NAME') or 'dundas99'; o = outward(build(name)); print(sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles', o.dimensions)
    if 'look' not in sys.argv: bake(o, int(os.environ.get('SIZE', 4096)))
    else:
        for v in sys.argv[2].split(',') if len(sys.argv) > 2 else VIEWS: e, t, l = VIEWS[v]; picture(o, f'/tmp/s/{name}-{v}.png', e, t, l, 1500, 900, int(os.environ.get('SAMPLES', 12)))
