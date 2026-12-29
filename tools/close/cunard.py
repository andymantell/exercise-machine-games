# RNLB Cunard (ON 728), St Mary's lifeboat from 1930 to 1953: a 45 ft 6 in Watson with a cabin. The hull and everything on deck were read off the general arrangement and the eight cross
# sections printed in The Life-Boat of March 1933; colours off the builder's model of the class at Royal Museums Greenwich; her name, fenders and lowered mast off a photograph of her under way.
# x runs from the after perpendicular to the bow, y to port, and the water is 0; metres. docs/lifeboat.md lists the sources and what is judged. Helpers come from lifeboat.py.
import lifeboat as B
from lifeboat import *

SHEER = curve([(-0.05, 1.42), (0.3, 1.36), (0.86, 1.27), (2.2, 1.06), (4.2, 0.92), (5.54, 0.87), (6.87, 0.90), (8.21, 1.0), (9.56, 1.12), (10.87, 1.29), (12.22, 1.5), (12.89, 1.61), (13.55, 1.75), (13.9, 1.83)])
STEM = curve([(-1.02, 11.2), (-0.975, 11.92), (-0.815, 12.67), (-0.6, 13.04), (-0.38, 13.3), (0.0, 13.56), (0.71, 13.71), (1.45, 13.85), (2.1, 13.93)])
STERN = curve([(-1.02, 1.55), (-0.95, 1.0), (-0.82, 0.52), (-0.7, 0.3), (-0.58, 0.16), (-0.48, 0.14), (0.0, 0.1), (1.31, 0.0), (1.5, -0.02)])
SECT = [(0.3, {-1.02: .05, -.3: .055, -.2: .07, 0: .17, .2: .25, .6: .4, 1.36: .56}),
  (0.86, {-1.02: .05, -.3: .07, -.2: .17, -.1: .385, 0: .45, .2: .565, .4: .675, .6: .77, 1.27: .97}),
  (2.2, {-1.02: .06, -.7: .06, -.62: .55, -.5: .805, -.4: .89, -.3: .975, -.2: 1.055, -.1: 1.135, 0: 1.21, .1: 1.27, .2: 1.34, .4: 1.41, .6: 1.46, 1.06: 1.49}),
  (4.2, {-1.02: .135, -.75: .14, -.68: .6, -.6: 1.05, -.5: 1.25, -.4: 1.41, -.3: 1.53, -.2: 1.62, -.1: 1.69, 0: 1.74, .1: 1.775, .3: 1.815, .6: 1.84, .92: 1.83}),
  (6.87, {-1.02: .16, -.8: .16, -.73: .6, -.6: 1.19, -.5: 1.49, -.4: 1.62, -.3: 1.715, -.2: 1.785, -.1: 1.83, 0: 1.86, .1: 1.885, .3: 1.9, .6: 1.9, .9: 1.88}),
  (8.21, {-1.02: .155, -.78: .155, -.7: .55, -.6: 1.02, -.5: 1.24, -.4: 1.42, -.3: 1.535, -.2: 1.625, -.1: 1.685, 0: 1.73, .2: 1.78, .4: 1.81, .6: 1.83, 1.0: 1.85}),
  (9.56, {-1.02: .155, -.8: .155, -.7: .43, -.6: .73, -.5: .975, -.4: 1.12, -.3: 1.24, -.2: 1.325, -.1: 1.395, 0: 1.455, .2: 1.535, .4: 1.6, .6: 1.66, 1.12: 1.73}),
  (10.87, {-1.02: .13, -.8: .13, -.7: .27, -.6: .455, -.5: .61, -.4: .73, -.3: .82, -.2: .905, -.1: .98, 0: 1.045, .2: 1.15, .4: 1.245, .6: 1.335, .8: 1.41, 1.29: 1.49}),
  (12.89, {-1.02: .05, -.8: .05, -.5: .06, -.3: .145, -.1: .21, .1: .28, .3: .345, .5: .41, .7: .48, .9: .54, 1.61: .745})]
SECT = [(x, curve(list(d.items()))) for x, d in SECT]
_c = {}
def half(x, z):  # half the breadth at x and z, across the drawing's sections
    z = max(-1.02, min(2.0, z)); k = round(z * 500) / 500
    if k not in _c: a, b = STERN(k), STEM(k); _c[k] = curve([(a, 0.045), (b, 0.045)] + [(s, f(k)) for s, f in SECT if a + 0.1 < s < b - 0.1])
    return _c[k](x)
BEAM = lambda x: half(x, SHEER(x))
def side(t, v):  # t from stern to bow; v from the sheer (0) to the water (1) to the keel (2)
    x = t * 13.8
    for _ in range(6): z = SHEER(x) * (1 - v) if v <= 1 else -1.02 * (v - 1); a, b = STERN(z), STEM(z); x = a + (b - a) * t
    return V((x, half(x, z), z))
def hull_at(x, z, off=0.0):
    e = 0.03; n = V((-(half(x + e, z) - half(x - e, z)) / (2 * e), 1, -(half(x, z + e) - half(x, z - e)) / (2 * e))).normalized(); return V((x, half(x, z), z)) + n * off
B.hull_at = hull_at
deck = lambda x, y=0.0: SHEER(x) + 0.015 + 0.12 * (1 - min(1, abs(y) / max(0.3, BEAM(x))) ** 2)
AFT = curve([(1.75, 0.02), (1.76, 0.55), (1.8, 0.75), (1.9, 0.92), (2.1, 1.05), (2.45, 1.15), (4.75, 1.15), (5.11, 1.06), (5.54, 0.72), (5.83, 0.36), (5.96, 0.02)])  # the cockpits' edges, half breadths
FORE = curve([(10.34, 0.02), (10.35, 0.93), (11.0, 0.93), (11.15, 0.9), (11.43, 0.72), (11.72, 0.4), (11.97, 0.02)])
hole = lambda x: AFT(x) if 1.75 <= x <= 5.96 else FORE(x) if 10.34 <= x <= 11.97 else 0.0
FLOOR = 0.42; FLOOR2 = 0.62
mir = lambda pts: [(p[0], -p[1], p[2]) for p in pts]
lay = lambda x, y, h=0.0: V((x, y, deck(x, y) + h))

def named(q):  # her name runs level with the fender's foot, not with the water
    return lambda s, t, l=0.0: (lambda p: V((p.x, p.y * q, p.z)))(hull_at(12.1 - s * q, SHEER(12.1 - s * q) - 0.78 + t, 0.006 + l))
NAME, FEND, ROLL, LAST = 'R.N.L.B.  CUNARD', (1.0, 1.0), True, 13.3  # her name; her fender's thickness and depth against Cunard's; whether cable is wound over the bow
def hullwork(m):
    ts = [0.5 - 0.5 * math.cos(math.pi * k / 100) for k in range(101)]; vs = [0, 0.045] + [0.045 + 0.955 * k / 13 for k in range(1, 14)] + [1 + k / 14 for k in range(1, 15)]
    for q in (1, -1): m.sheet([[both([side(t, v)], q)[0] for v in vs] for t in ts], 'navy', face=lambda i, j: 'black' if j == 0 else 'navy')
    for t in (ts[0], ts[-1]): m.sheet([[both([side(t, v)], q)[0] for v in vs] for q in (1, -1)], 'navy')  # the edges of stem and stern post, and the keel's foot
    m.sheet([[both([side(t, 2)], q)[0] for q in (1, -1)] for t in ts], 'navy')
    xs = np.concatenate([np.linspace(0.12, 0.9, 12), np.linspace(1.0, 12.9, 90), np.linspace(13.0, 13.62, 12)])
    for q in (1, -1):
        # the great fender of cork under canvas, a half round from end to end, lashed every couple of feet
        prof = [(o * FEND[0], d * FEND[1]) for o, d in [(0.0, 0.0), (0.075, 0.035), (0.125, 0.1), (0.145, 0.19), (0.135, 0.28), (0.1, 0.36), (0.05, 0.42), (0.0, 0.45)]]; ew = lambda x: min(1, 0.62 + 0.38 * min((x - 0.1) / 1.6, (13.62 - x) / 1.9)) * min(1, 0.25 + 8 * min(x - 0.1, 13.63 - x)); fz = lambda x: SHEER(x) - 0.075
        f = lambda x, o, d: (lambda p: V((p.x, p.y, p.z)))(hull_at(x, fz(x) - d * (0.72 + 0.28 * ew(x)), o * ew(x) - 0.004)); m.sheet([[both([f(x, o, d)], q)[0] for o, d in prof] for x in xs], 'fender')
        for x in np.arange(1.0, 13.3, 0.62): m.tube(both([f(x, o + 0.006, d) for o, d in prof], q), 0.009, 'red', 6)
        # the life lines: rope looped from the fender's foot, with a cork or two to hold in the middle
        hang = [0.55 + 1.245 * k for k in range(11)]
        for a, b in zip(hang, hang[1:]):
            pts = [(lambda x, z: hull_at(x, z, 0.03 + 0.1 * abs(2 * s - 1) ** 4))(a + (b - a) * s, fz(a + (b - a) * s) - 0.4 * FEND[1] - 0.42 * (1 - (2 * s - 1) ** 2)) for s in np.linspace(0, 1, 15)]; m.tube(both(pts, q), 0.011, 'rope', 6)
        for x in hang: m.tube(both([f(x, o + 0.012, d) for o, d in prof], q), 0.011, 'rope', 6)
        for a in (hang[5], hang[4]): p = hull_at(a + 0.62, fz(a + 0.62) - 0.83, 0.045); m.turned([(-0.07, 0.02), (-0.06, 0.035), (0.06, 0.035), (0.07, 0.02)], both([p], q)[0], (1, 0, 0), 'white', 12)
        # her bilge rail with its hand holds, and the bilge keel
        for z, a, b, w in ((-0.1, 4.7, 8.6, 0.05), (-0.42, 3.9, 9.4, 0.13)): m.sheet([[both([hull_at(x, z + 0.04, -0.01), hull_at(x, z, w * min(1, (x - a) * 1.6 + 0.05, (b - x) * 1.6 + 0.05)), hull_at(x, z - 0.04, -0.01)], q)[k] for k in range(3)] for x in np.linspace(a, b, 40)], 'navy')
        # cable wound over the bow
        roll = [hull_at(13.12, 1.33, 0.03), hull_at(13.35, 1.4, 0.07), hull_at(13.62, 1.47, 0.1), V((13.86, 0.13, 1.54)), V((13.97, 0.0, 1.57))]
        if ROLL: m.tube(both([V((curve([(k, p.x) for k, p in enumerate(roll)])(s), curve([(k, p.y) for k, p in enumerate(roll)])(s), curve([(k, p.z) for k, p in enumerate(roll)])(s))) for s in np.linspace(0, 4, 22)], q), [0.045 + 0.075 * min(1, s / 12) for s in range(22)], 'cable', 16)
        letters(m, NAME, 'Cabinwght600', 0.135, named(q), 'lettering', 1.12); flag(m, onhull(13.15, 0.72, q, 0.005), 0.24)
        for x, y, z in ((2.02, 0.38, -0.4),): 
            m.tube([(x + 1.6, q * y, z - 0.03), (x, q * y, z)], 0.03, 'bronze', 10); m.turned([(-0.09, 0.02), (-0.06, 0.05), (0.06, 0.055)], (x, q * y, z), (1, 0, 0), 'bronze', 16)
            for k in range(3):
                a = k * 2.0944 + 0.4; u = V((0, math.cos(a), math.sin(a))); w = V((0, -math.sin(a), math.cos(a))); c = V((x, q * y, z)); m.sheet([[c + u * r + w * s * wd + V((s * wd * 0.6 * q, 0, 0)) for s in (-1, 0, 1)] for r, wd in ((0.04, 0.03), (0.12, 0.085), (0.2, 0.1), (0.25, 0.075), (0.28, 0.02))], 'bronze', 0.008)
def rudder(m):
    # the rudder, wide and rounded, on the stern post, and the rod that lifts it
    m.slab([(0.02, -0.022, 0.62), (-0.12, -0.022, 0.6), (-0.42, -0.022, 0.2), (-0.68, -0.022, -0.2), (-0.78, -0.022, -0.55), (-0.74, -0.022, -0.82), (-0.58, -0.022, -0.99), (-0.38, -0.022, -1.02), (-0.18, -0.022, -0.94), (-0.02, -0.022, -0.72), (0.08, -0.022, -0.4)], (0, 0.044, 0), 'navy', 0.012)
    m.tube([(-0.06, 0, 0.3), (-0.1, 0, 1.52)], 0.022, 'bronze', 10); [m.box((-0.13, 0.05), (-0.05, 0.05), (z, z + 0.05), 'bronze', 0.01) for z in (0.45, 1.0, 1.4)]; m.beam((-0.12, -0.42, 1.55), (-0.12, 0.42, 1.55), 0.05, 0.035, 'bronze')
def stemhead(m):
    horn = [(13.5, 1.74), (13.93, 1.78), (14.02, 1.86), (14.035, 1.97), (14.0, 2.05), (13.94, 2.07), (13.88, 2.04), (13.84, 1.97), (13.78, 1.92), (13.62, 1.88), (13.5, 1.86)]  # the stem head: an iron fairlead for the anchor cable, with a roller
    m.box((13.56, 13.95), (-0.08, 0.08), (1.66, 1.84), 'black', 0.03); [m.slab([(x, q * 0.075, z) for x, z in horn], (0, q * 0.03, 0), 'black', 0.008) for q in (1, -1)]; m.turned([(-0.075, 0.055), (0, 0.038), (0.075, 0.055)], (13.93, 0, 1.92), (0, 1, 0), 'galv', 16)
    m.tube(mitre([(12.17, 0, 1.95), (13.6, 0, 1.96), (13.95, 0, 1.985), (14.2, 0, 1.5), (14.32, 0, 0.4), (14.36, 0, -0.8)], 0.14, 6), 0.022, 'cable', 8)  # what she lies to

def decks(m):
    xs = sorted(set([round(x, 3) for x in np.linspace(-0.02, 13.8, 152)] + [1.745, 1.752, 1.77, 1.8, 1.85, 1.9, 5.9, 5.955, 5.965, 10.335, 10.342, 10.352, 11.9, 11.96, 11.975]))
    for q in (1, -1): m.sheet([[(x, q * (hole(x) + (max(0.05, BEAM(x)) - 0.004 - hole(x)) * u), deck(x, hole(x) + (BEAM(x) - hole(x)) * u)) for u in np.linspace(0, 1, 9)] for x in xs], 'deck')
    toe = lambda x, o, h: (lambda b: V((x, b, deck(x, b) + h)))(max(0.02, BEAM(x) - o))
    for q in (1, -1):
        for a, b in ((0.55, 2.0), (2.06, 3.7), (3.76, 5.4), (5.46, 7.1), (7.16, 8.8), (8.86, 10.5), (10.56, 11.9)):  # the varnished foot rail, let stand over gaps that drain the deck
            k = lambda x: 0.075 + 0.0; m.sheet([both([toe(x, 0.13, 0.012), toe(x, 0.125, k(x)), toe(x, 0.165, k(x) + 0.004), toe(x, 0.175, 0.012), toe(x, 0.13, 0.012)], q) for x in np.linspace(a, b, 14)], 'varnish', smooth=False); [m.sheet([both([toe(x, 0.13, 0.012), toe(x, 0.125, 0.075)], q), both([toe(x, 0.175, 0.012), toe(x, 0.165, 0.079)], q)], 'varnish', smooth=False) for x in (a, b)]
        k = curve([(11.95, 0.08), (12.4, 0.15), (13.0, 0.2), (13.62, 0.24)]); bd = lambda x: both([toe(x, 0.022, -0.01), toe(x, 0.01, k(x)), toe(x, 0.05, k(x) + 0.005), toe(x, 0.064, 0.0)], q); m.sheet([bd(x) for x in np.linspace(11.95, 13.62, 18)], 'varnish', smooth=False); m.slab(bd(13.62), (0.012, 0, 0), 'varnish', 0)  # it rises into boards at the bow
        for x in (3.2, 6.1, 9.2, 11.4): p = toe(x, 0.075, 0.0); m.box((x - 0.13, x + 0.13), sorted((q * (p.y - 0.035), q * (p.y + 0.02))), (p.z, p.z + 0.03), 'bronze', 0.008); [m.turned([(0, 0.02), (0.06, 0.018), (0.075, 0.03), (0.09, 0.01)], (x + d, q * (p.y - 0.01), p.z + 0.02), (0, 0, 1), 'bronze', 12) for d in (-0.06, 0.06)]
        x0, x1, y0, y1 = 7.95, 9.06, 0.95, 1.52; m.sheet([[(x, q * y, deck(x, y) + 0.014) for y in np.linspace(y0, y1, 5)] for x in np.linspace(x0, x1, 7)], 'deck', 0.012)  # the hatches over the petrol tanks
        for x in (8.15, 8.86): p = lay(x, 1.5, 0.03); m.box((x - 0.05, x + 0.05), sorted((q * 1.46, q * 1.54)), (p.z - 0.02, p.z), 'bronze', 0.006)
        m.box((x0 + 0.02, x1), sorted((q * 0.9, q * 0.94)), (deck(8.5, 0.9) - 0.05, deck(8.5, 0.9) + 0.035), 'deck', 0.008) if 0 else None
    disc = lambda x, y, z, r=0.085: (m.turned([(0, r + 0.02), (0.008, r + 0.018), (0.012, r)], (x, y, z), (0, 0, 1), 'bronze', 20), m.turned([(0, r), (0.0135, r), (0.0145, r * 0.6)], (x, y, z), (0, 0, 1), 'glass', 20))
    P = lambda dx, dy: (-0.2073 + 0.007186 * dx, (265 - dy) * 0.007186)
    for a in ((1090, 58), (1120, 88), (1050, 98), (1050, 430), (1118, 445), (1090, 470)): x, y = P(*a); disc(x, y, deck(x, y) - 0.002)
    for a in ((900, 200), (900, 328), (995, 307), (1137, 292), (1248, 237), (1310, 246), (1248, 293)): x, y = P(*a); disc(x, y, TOP(x) - 0.002)
    for x, y, r in ((1.24, 0.5, 0.32), (1.24, -0.49, 0.32)): c = lay(x, y, -0.02); m.turned([(0, r), (0.035, r), (0.045, r - 0.03)], c, (0, 0, 1), 'deck', 36); m.turned([(0.03, r * 0.62), (0.055, r * 0.62), (0.06, r * 0.55)], c, (0, 0, 1), 'bronze', 32) if y < 0 else m.tube([c + V((-0.16, -0.2, 0.06)), c + V((0.16, 0.2, 0.06))], 0.012, 'bronze', 8)
    # the casing over the after steering gear, brass, at the very stern
    m.slab([(0.22, -0.3, deck(0.3) - 0.03), (0.78, -0.2, deck(0.8) - 0.05), (0.78, 0.2, deck(0.8) - 0.05), (0.22, 0.3, deck(0.3) - 0.03)], (0, 0, 0.2), 'bronze', 0.03); m.tube(mitre([(0.32, -0.24, 1.63), (0.32, -0.24, 1.72), (0.32, 0.24, 1.72), (0.32, 0.24, 1.63)], 0.05), 0.014, 'bronze', 8); m.tube(mitre([(0.7, -0.17, 1.6), (0.7, -0.17, 1.69), (0.7, 0.17, 1.69), (0.7, 0.17, 1.6)], 0.05), 0.014, 'bronze', 8)

TOP = curve([(5.9, 1.275), (6.8, 1.3), (8.2, 1.375), (9.47, 1.435)])
def middle(m):  # the engine room's casing and the cabin's, funnel, vents, hatch, side lockers
    w = lambda x: 0.75 if x < 7.45 else max(0.61, 0.75 - (x - 7.45) * 1.4) if x < 9.36 else 0.61 - (x - 9.36) ** 2 * 6; xs = [5.6, 5.9, 6.4, 6.9, 7.3, 7.45, 7.5, 7.55, 8.0, 8.6, 9.0, 9.36, 9.42, 9.46, 9.49]
    f = lambda x, u, d: V((x, u, TOP(max(x, 5.9)) - d))
    for q in (1, -1): m.sheet([both([V((x, w(x), deck(x, w(x)) - 0.02)), V((x, w(x), TOP(x) - 0.03)), V((x, w(x) - 0.01, TOP(x) - 0.008)), V((x, w(x) - 0.03, TOP(x)))], q) for x in xs], 'house', smooth=False)
    m.sheet([[f(x, (w(x) - 0.03) * u, 0) for u in np.linspace(-1, 1, 9)] for x in xs], 'house'); m.sheet([[V((9.49, w(9.49) * u, z)) for u in (-1, 0, 1)] for z in (deck(9.49) - 0.03, TOP(9.49))], 'house')
    for q in (1, -1): m.tube(both([V((x, w(x) + 0.004, deck(x, w(x)) + 0.012)) for x in xs], q), 0.014, 'house', 6)
    ell = lambda c, a, b, z, n=36: [V((c + a * math.cos(t), b * math.sin(t), z)) for t in np.linspace(0, 2 * math.pi, n + 1)]
    R = [(6.43, 1.27, 0.0), (6.43, 1.3, 0.03), (6.425, 1.31, 0.0), (6.36, 2.36, 0.0)]; m.sheet([ell(c, 0.27 + g, 0.2 + g, z) for c, z, g in R + [(6.36, 2.37, 0.018), (6.358, 2.41, 0.018), (6.358, 2.42, 0.004), (6.36, 2.38, -0.02), (6.4, 1.7, -0.03)]], 'funnel', face=lambda i, j: 'black' if i >= 6 else 'funnel'); m.sheet([ell(6.4, a, b, 1.75) for a, b in ((0.24, 0.17), (0.01, 0.01))], 'black')
    for z in (1.62, 2.0): m.sheet([ell(6.43 - (z - 1.31) * 0.067, 0.27 + g, 0.2 + g, z + d) for g, d in ((0, 0), (0.008, 0.004), (0.008, 0.03), (0, 0.034))], 'funnel')
    c = V((7.4, 0.43, TOP(7.4))); m.tube(mitre([c, c + V((0, 0, 0.55)), c + V((0.16, 0, 0.55))], 0.12, 8), [0.075] * 6 + [0.08, 0.085, 0.09, 0.098, 0.108], 'funnel', 20, ends=False); m.turned([(0, 0.105), (0.012, 0.112), (0.02, 0.1)], c + V((0.155, 0, 0.55)), (1, 0, 0), 'funnel', 20); m.turned([(0, 0.092), (0.001, 0.09)], c + V((0.172, 0, 0.55)), (1, 0, 0), 'red', 20)
    m.turned([(0, 0.1), (0.02, 0.1), (0.03, 0.06), (0.14, 0.055), (0.17, 0.09), (0.21, 0.14), (0.24, 0.13), (0.27, 0.05)], (7.24, -0.34, TOP(7.24)), (0, 0, 1), 'bronze', 28); m.turned([(0, 0.07), (0.05, 0.06), (0.12, 0.075), (0.15, 0.02)], (8.2, -0.45, TOP(8.2)), (0, 0, 1), 'bronze', 22)
    y0, y1 = 0.02, 0.58; prof = [(7.9, 1.35), (8.02, 1.5), (8.36, 1.86), (8.4, 1.86), (8.6, 1.36)]; [m.slab([(x, y, z) for x, z in prof], (0, 0.02, 0), 'house', 0.004) for y in (y0, y1 - 0.02)]; m.sheet([[(x, y, z) for y in (y0 - 0.02, y1 + 0.02)] for x, z in prof[1:]], 'house', 0.018, smooth=False); m.box((7.88, 7.93), (y0, y1), (1.33, 1.42), 'house', 0.01)  # the hood of the cabin's ladder
    m.tube(mitre([(8.05, 0.2, 1.57), (8.02, 0.2, 1.62), (8.19, 0.2, 1.8), (8.22, 0.2, 1.745)], 0.03), 0.01, 'bronze', 8); [m.tube([(7.98, y, 1.45), (7.84, y, 1.36)], 0.012, 'bronze', 8) for y in (0.1, 0.5)]
    m.slab([(6.72, 0.14, TOP(6.8) - 0.01), (7.12, 0.14, TOP(7.1) - 0.01), (7.12, -0.14 + 0.62, TOP(7.1) - 0.01), (6.72, 0.48, TOP(6.8) - 0.01)], (0, 0, 0.05), 'house', 0.015); [m.tube(mitre([(6.8, y, 1.33), (6.8, y, 1.4), (7.02, y, 1.41), (7.02, y, 1.34)], 0.04), 0.01, 'bronze', 8) for y in (0.22, 0.4)]
    for q in (1, -1):  # the lockers beside the casing: teak, sloped at their after end, a grating for a lid
        a, b, y0, y1 = 5.5, 7.19, 0.8, 1.12; h = 1.225; m.slab([(a, q * y0, deck(a, 1) - 0.03), (b, q * y0, deck(b, 1) - 0.03), (b, q * y0, h), (a + 0.28, q * y0, h)], (0, q * (y1 - y0), 0), 'teak', 0.008)
        for x in np.arange(a + 0.36, b - 0.03, 0.075): m.box((x, x + 0.03), sorted((q * (y0 + 0.02), q * (y1 - 0.02))), (h, h + 0.018), 'teak', 0)
        for y in (0.83, 0.96, 1.09): m.box((a + 0.3, b - 0.02), sorted((q * y - 0.015, q * y + 0.015)), (h, h + 0.02), 'teak', 0)

def dome(m, h, crown, spring, xs, eye, q=0):  # a shelter: upright sides up to `spring`, an arch over them; its after end is open
    def ring(x, o):
        b, c = max(0.02, h(x)) - o, crown(x) - o; s = min(spring, c - 0.03, crown(x) - 0.02); s = max(s, deck(x, b) + 0.02) if c > deck(x, b) + 0.06 else deck(x, b); arch = [(b * abs(math.cos(a)) ** 0.8 * (1 if math.cos(a) > 0 else -1), s + (c - s) * math.sin(a) ** 0.86) for a in np.linspace(0, math.pi, 27)]
        return [V((x, b, deck(x, b) - 0.02)), V((x, b, (deck(x, b) + s) / 2))] + [V((x, y, max(z, deck(x, y) - 0.02))) for y, z in arch] + [V((x, -b, (deck(x, b) + s) / 2)), V((x, -b, deck(x, b) - 0.02))]
    m.sheet([ring(x, 0) for x in xs], 'house'); inner = [x for x in xs if x < xs[0] + (xs[-1] - xs[0]) * 0.93]; m.sheet([ring(x, 0.035) for x in inner], 'lining'); e = ring(xs[0], 0.0175); m.tube(e, 0.024, 'house', 10)
    for x in inner[1:-1:2]: m.tube(ring(x, 0.05), 0.016, 'varnish', 6)
    for x, z in eye:  # round scuttles let into its sides, brass
        r = ring(x, 0); p = next(a.lerp(b, (z - a.z) / (b.z - a.z)) for a, b in zip(r, r[1:]) if a.z <= z <= b.z); u = ring(x + 0.03, 0); g = next(a.lerp(b, (z - a.z) / (b.z - a.z)) for a, b in zip(u, u[1:]) if a.z <= z <= b.z); t = (g - p).normalized(); up = next((b - a) for a, b in zip(r, r[1:]) if a.z <= z <= b.z).normalized(); n = t.cross(up); n = n if n.y > 0 else -n
        for s in (1, -1): c = V((p.x, p.y * s, p.z)); k = V((n.x, n.y * s, n.z)); m.turned([(-0.01, 0.1), (0.014, 0.1), (0.022, 0.088), (0.022, 0.07), (0.01, 0.068)], c, k, 'bronze', 24); m.turned([(0, 0.07), (0.013, 0.07)], c, k, 'glass', 20)
    return ring

def coaming(m, h, a, b, top, floor, back):  # the board round an open cockpit, and the lining down to its floor
    xs = [a + (b - a) * (k / 30) ** 1.6 for k in range(31)]; ends = [V((a, h(a + 0.012) * u, 0)) for u in np.linspace(0, 1, 9)[:-1]]
    for q in (1, -1):
        pts = ends + [V((x, h(x), 0)) for x in xs if h(x) > 0.1]; c = V(((a + b) / 2 + 0.3, 0, 0)); ins = lambda p, o: V((p.x + (o if p.x < a + 0.1 else 0), max(0, p.y - (o if p.x > a + 0.02 else 0)), 0))
        z = lambda p: deck(p.x, p.y); m.sheet([both([V((p.x, p.y, z(p) - 0.03)), V((p.x, p.y, top(p.x))), V((*ins(p, 0.03)[:2], top(p.x))), V((*ins(p, 0.032)[:2], z(p) - 0.04))], q) for p in pts], 'house', smooth=False, face=lambda i, j: 'house' if j < 2 else 'varnish')
        m.sheet([both([V((*ins(p, 0.032)[:2], z(p) - 0.04)), V((*ins(p, 0.034)[:2], floor))], q) for p in pts], 'lining', smooth=False)

def grating(m, x0, x1, y0, y1, z, gap=0.07):
    m.box((x0, x1), (y0, y1), (z - 0.03, z - 0.02), 'black', 0)
    for x in np.linspace(x0 + 0.02, x1 - 0.02, max(2, int((x1 - x0) / gap))): m.box((x - 0.018, x + 0.018), (y0, y1), (z - 0.02, z), 'slats', 0)
    for y in np.linspace(y0 + 0.02, y1 - 0.02, max(2, int((y1 - y0) / gap))): m.box((x0, x1), (y - 0.018, y + 0.018), (z - 0.02, z + 0.001), 'slats', 0)

def cockpits(m):
    crown = curve([(3.92, 2.03), (4.73, 2.03), (5.0, 1.985), (5.25, 1.91), (5.6, 1.755), (5.85, 1.56), (5.97, 1.33)]); wide = lambda x: AFT(min(x, 5.955)) + 0.01
    ring = dome(m, wide, crown, 1.5, [3.92, 4.0, 4.1, 4.25, 4.4, 4.55, 4.7, 4.85, 5.0, 5.11, 5.25, 5.4, 5.54, 5.66, 5.76, 5.83, 5.89, 5.93, 5.955], [(4.78, 1.4), (5.31, 1.38)])
    coaming(m, AFT, 1.75, 4.72, curve([(1.75, 1.42), (2.4, 1.33), (3.0, 1.29), (3.55, 1.33), (3.75, 1.42), (3.86, 1.56), (3.93, 1.8), (4.0, 1.9)]) if 0 else curve([(1.75, 1.42), (2.4, 1.33), (3.0, 1.29), (3.55, 1.33), (3.75, 1.42), (3.88, 1.55), (3.92, 1.62), (4.75, 1.5)]), FLOOR, 1)
    m.box((1.76, 4.72), (-1.12, 1.12), (FLOOR - 0.06, FLOOR - 0.03), 'teak', 0); [grating(m, a, b, -0.72, 0.72, FLOOR + 0.01) for a, b in ((1.98, 2.6), (2.66, 3.12), (3.36, 3.86), (3.94, 4.4))]
    for q in (1, -1): m.box((1.95, 4.66), sorted((q * 0.76, q * 1.1)), (0.8, 0.835), 'teak', 0.008); m.box((1.95, 4.66), sorted((q * 0.77, q * 0.79)), (FLOOR, 0.8), 'teak', 0.004); [m.box((x, x + 0.03), sorted((q * 0.755, q * 1.1)), (0.836, 0.842), 'black', 0) for x in (2.62, 3.3, 3.98)]
    # the engine controls: a black panel across the shelter, gauges on brass plates, throttles, a door in the slope above
    m.box((4.66, 4.72), (-1.1, 1.1), (FLOOR, 1.0), 'panel', 0.004); m.sheet([[(x, y * wide(x) * 0.98, z) for y in np.linspace(-1, 1, 5)] for x, z in ((4.66, 1.0), (5.2, 1.13), (5.8, 1.27))], 'teak')
    for y in (-0.36, 0.36):
        m.sheet([[(4.652, y + a * math.cos(t), 0.78 + b * math.sin(t)) for t in np.linspace(0, 6.2832, 29)] for a, b in ((0.21, 0.1), (0.002, 0.002))], 'bronze', 0.006); [m.turned([(0, 0.034), (0.014, 0.034), (0.018, 0.028)], (4.648, y + dx, 0.78 + dz), (-1, 0, 0), 'bronze', 14) or m.turned([(0.0, 0.027), (0.02, 0.027)], (4.6475, y + dx, 0.78 + dz), (-1, 0, 0), 'white', 14) for dx, dz in ((-0.15, 0), (-0.075, 0.045), (0.0, 0), (0.075, 0.045), (0.15, 0), (-0.075, -0.045), (0.075, -0.045))]
        m.turned([(0, 0.05), (0.03, 0.05), (0.05, 0.075), (0.07, 0.075), (0.08, 0.05)], (4.65, y * 1.02, 0.935), (-1, 0, 0), 'bronze', 18); c = V((5.0, y * 1.35, 1.32)); m.tube([c + V((0, 0, -0.24)), c], 0.018, 'bronze', 8); m.tube([c + V((0.13 * math.cos(t), 0.13 * math.sin(t), 0)) for t in np.linspace(0, 6.2832, 25)], 0.013, 'bronze', 8); [m.tube([c, c + V((0.13 * math.cos(t), 0.13 * math.sin(t), 0))], 0.009, 'bronze', 6) for t in (0, 1.57, 3.14, 4.71)]
    for y in (-0.75, -0.6, 0.0, 0.6, 0.75): m.turned([(0, 0.03), (0.04, 0.025), (0.05, 0.035), (0.07, 0.01)], (4.65, y, 0.66 if y else 0.9), (-1, 0, 0), 'bronze', 12)
    # the wheel, its frame, and the binnacle
    c = V((3.23, 0, 1.33)); R = 0.36; u = lambda t, r: c + V((0, math.cos(t) * r, math.sin(t) * r)); m.tube([u(t, R - 0.07) for t in np.linspace(0, 6.2832, 41)], 0.022, 'bronze', 10); m.turned([(-0.06, 0.03), (-0.05, 0.055), (0.05, 0.055), (0.06, 0.03)], c, (1, 0, 0), 'bronze', 18)
    for k in range(8): t = k * math.pi / 4; m.tube([u(t, 0.03), u(t, 0.29), u(t, 0.31), u(t, 0.37), u(t, 0.43)], [0.013, 0.013, 0.012, 0.019, 0.013], 'bronze', 8)
    for y in (-0.3, 0.3): m.tube([(3.17, y * 0.12, 1.33), (3.02, y, FLOOR)], 0.017, 'bronze', 8); m.tube([(3.17, y * 0.12, 1.33), (3.3, y, FLOOR)], 0.012, 'bronze', 8)
    m.turned([(0, 0.19), (0.03, 0.19), (0.05, 0.12), (0.25, 0.075), (0.7, 0.06), (0.86, 0.075), (0.88, 0.15), (0.92, 0.16), (0.95, 0.11), (1.0, 0.1), (1.13, 0.1), (1.17, 0.08), (1.2, 0.02)], (3.62, 0, FLOOR), (0, 0, 1), 'bronze', 28)
    for y in (-0.05, 0.05): m.tube([(3.15, y, 1.27), (2.0, y * 1.6, 1.44), (0.8, y * 2, 1.52)], 0.007, 'rope', 6)
    # the wind screen on the after shelter's roof, hand rails, the crutch that takes the mast
    m.box((3.96, 3.985), (-0.72, 0.72), (2.06, 2.31), 'cream', 0.004); m.tube(mitre([(3.97, -0.72, 2.0), (3.97, -0.72, 2.32), (3.97, 0.72, 2.32), (3.97, 0.72, 2.0)], 0.02), 0.014, 'house', 8); [m.beam((3.99, y, 2.27), (4.25, y, 2.04), 0.02, 0.02, 'house') for y in (-0.68, 0.68)]
    for q in (1, -1):
        k = 6; pts = [ring(x, -0.045) for x in (4.1, 4.4, 4.7, 5.0, 5.2, 5.4)]; path = [(lambda r: r[7])(r) for r in pts]; m.tube(both(path, q), 0.012, 'bronze', 8)
        for x in (4.1, 4.55, 5.0, 5.4): m.tube(both([ring(x, 0.0)[7], ring(x, -0.05)[7]], q), 0.01, 'bronze', 8)
    for a, b in ((-0.5, -0.27), (-0.27, -0.5)): m.beam((4.2, a, 2.02), (4.2, b, 2.44), 0.035, 0.035, 'galv')
    m.tube([(4.66, 0.3, 2.02), (4.66, 0.3, 2.22)], 0.012, 'bronze', 8); m.turned([(-0.06, 0.03), (-0.05, 0.055), (0.05, 0.055), (0.06, 0.03)], (4.66, 0.3, 2.27), (0, 0, 1), 'bronze', 14)
    # forward: a shelter that points ahead, side lights on its shoulders, a lamp over it
    crown = curve([(10.88, 2.09), (11.15, 2.09), (11.35, 2.03), (11.6, 1.93), (11.8, 1.8), (11.98, 1.6)]); w = lambda x: FORE(min(x, 11.965)) + 0.01
    ring = dome(m, w, crown, 1.66, [10.88, 10.96, 11.05, 11.15, 11.25, 11.35, 11.45, 11.55, 11.65, 11.75, 11.83, 11.9, 11.95, 11.968], []); coaming(m, FORE, 10.345, 11.6, curve([(10.3, 1.42), (10.6, 1.45), (10.78, 1.52), (10.86, 1.62), (11.6, 1.62)]), FLOOR2, 1)
    m.box((10.36, 11.7), (-0.9, 0.9), (FLOOR2 - 0.06, FLOOR2 - 0.03), 'teak', 0); [grating(m, a, b, -0.6, 0.6, FLOOR2 + 0.01) for a, b in ((10.5, 10.95), (11.0, 11.3))]
    for q in (1, -1): m.box((10.4, 11.4), sorted((q * 0.62, q * 0.88)), (1.0, 1.03), 'teak', 0.008)
    for q, mat in ((1, 'red'), (-1, 'green')): m.box((10.92, 11.62), (q * 0.45 - 0.012, q * 0.45 + 0.012), (2.06, 2.25), mat, 0.004); m.box((10.92, 11.62), sorted((q * 0.45, q * 0.56)), (2.045, 2.06), 'house', 0.003); m.turned([(0, 0.045), (0.09, 0.045), (0.12, 0.015)], (11.15, q * 0.51, 2.06), (0, 0, 1), 'bronze', 14); m.beam((10.95, q * 0.45, 2.06), (10.95, q * 0.45, 1.98), 0.02, 0.02, 'house')
    m.tube([(11.87, 0, 1.68), (11.87, 0, 2.42)], 0.014, 'bronze', 8); m.turned([(-0.08, 0.035), (-0.06, 0.055), (0.05, 0.055), (0.07, 0.065), (0.1, 0.02)], (11.87, 0, 2.5), (0, 0, 1), 'bronze', 18); m.turned([(0, 0.04), (0.057, 0.04)], (11.87, 0, 2.5), (1, 0, 0), 'white', 14)

def gear(m):  # posts, rails, the mast laid down, anchor, poles, fenders
    post = lambda x, y, h, a=0.075: [m.sheet([[V((x + sx * r, y + sy * r, lay(x, y).z - 0.03 + z)) for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1), (1, 1))] for z, r in ((0, a), (h * 0.55, a * 0.86), (h - 0.03, a * 1.5), (h, a * 1.5), (h + 0.012, a * 1.3), (h + 0.013, 0.001))], 'varnish', smooth=False)]
    for q in (1, -1): post(1.86, q * 1.02, 0.46); post(10.2, q * 1.02, 0.52); [m.tube([(1.86 + 0.1 * math.cos(t), q * 1.02 + 0.1 * math.sin(t), lay(1.86, 1.02, 0.08 + 0.004 * t).z) for t in np.linspace(0, 25, 90)], 0.014, 'rope', 6)]
    post(12.17, 0, 0.55, 0.1); m.tube([(12.17, -0.24, lay(12.17, 0, 0.3).z), (12.17, 0.24, lay(12.17, 0, 0.3).z)], 0.02, 'galv', 10)
    XS = [2.86, 3.6, 4.35, 5.1, 5.95, 6.8, 7.65, 8.5, 9.35, 10.25, 11.0, 11.85, 12.6]; y = lambda x: BEAM(x) - 0.21; H = 0.84
    for q in (1, -1):
        S = lambda x, h: both([lay(x, y(x), h)], q)[0]
        for x in XS + [2.2]: h = H if x != 2.2 else 0.5; m.tube([S(x, 0), S(x, h)], [0.017, 0.013], 'white', 8); m.turned([(0, 0.045), (0.015, 0.045), (0.03, 0.022)], S(x, 0), (0, 0, 1), 'galv', 12); m.turned([(-0.022, 0.012), (0, 0.024), (0.022, 0.012)], S(x, h), (0, 0, 1), 'white', 10); m.turned([(-0.015, 0.012), (0, 0.021), (0.015, 0.012)], S(x, h * 0.55), (0, 0, 1), 'white', 8)
        def line(a, b, sag=0.03): m.tube([a.lerp(b, t) - V((0, 0, sag * (1 - (2 * t - 1) ** 2))) for t in np.linspace(0, 1, 9)], 0.0085, 'chain', 5)
        for h in (H, H * 0.55): [line(V(S(a, h)), V(S(b, h))) for a, b in zip(XS, XS[1:])]
        line(V(S(2.2, 0.5)), V(S(2.86, H)), 0); line(V(S(2.2, 0.27)), V(S(2.86, H * 0.55)), 0); line(V(S(12.6, H)), V((13.4, q * 0.2, 1.98)), 0); line(V(S(12.6, H * 0.55)), V((13.1, q * 0.32, 1.88)), 0); m.tube([S(12.6, H * 0.98), S(12.15, 0.02)], 0.012, 'white', 8)
        # a long white pole lashed inside the rail
        p = [both([V((x, y(6.6) - 0.05 if 4.9 < x < 8.7 else y(x) - 0.04, lay(x, 1.4, 0.5).z))], q)[0] for x in (4.6, 9.0)]; m.tube([p[0], V(p[0]).lerp(V(p[1]), 0.5) + V((0, q * 0.0, 0)), p[1]], [0.022, 0.03, 0.022], 'white', 10); m.tube([V(p[1]), V(p[1]) + V((0.14, 0, 0.01))], [0.02, 0.006], 'galv', 8)
    for x in (4.35, 5.95, 7.65):  # three fenders over the starboard side, as she wore them in the photograph
        b = hull_at(x, 0.42, 0.24); top = V((x, y(x) + 0.01, lay(x, y(x), H * 0.55).z)); m.tube([V((b.x, -b.y, b.z + 0.24)), V((x, -BEAM(x) - 0.12, SHEER(x) + 0.02)), V((x, -top.y, top.z))], 0.011, 'rope', 6); m.turned([(-0.27, 0.03), (-0.24, 0.085), (-0.1, 0.11), (0.1, 0.11), (0.22, 0.08), (0.26, 0.03)], (b.x, -b.y, b.z), (0.05, 0, 1), 'cable', 16)
    # the mast, lowered: it turns in its tabernacle and lies aft, a little to starboard, in the crutch
    a, b = V((10.5, 0.03, 1.93)), V((2.95, -0.57, 2.5)); k = lambda s: a.lerp(b, s); m.tube([k(s) for s in np.linspace(0, 1, 12)], [0.08 - 0.03 * s ** 2 for s in np.linspace(0, 1, 12)], 'spar', 16); [m.tube([k(s) + V((0, 0.0, 0)), k(s + 0.012)], 0.083 - 0.028 * s, 'bronze', 16) for s in (0.02, 0.3, 0.965)]
    for y0 in (-0.1, 0.12): m.slab([(9.88, y0, lay(10, 0).z - 0.02), (10.2, y0, lay(10, 0).z - 0.02), (10.12, y0, 2.02), (9.94, y0, 2.02)], (0, 0.018, 0), 'galv', 0.003)
    m.tube([(10.03, -0.14, 1.955), (10.03, 0.17, 1.955)], 0.018, 'galv', 10); m.box((9.82, 10.26), (-0.17, 0.2), (lay(10, 0).z - 0.03, lay(10, 0).z + 0.015), 'galv', 0.01)
    c0, c1 = k(0.08) + V((0, 0.0, 0.13)), k(0.9) + V((0, 0, 0.11)); m.tube([c0.lerp(c1, s) + V((0, 0, 0.0)) for s in np.linspace(0, 1, 40)], [0.03 + 0.05 * min(1, 6 * s, 6 * (1 - s)) + 0.007 * math.sin(s * 95) for s in np.linspace(0, 1, 40)], 'sail', 14); [m.tube([k(0.1 + 0.8 * s) + V((0, 0.088 * math.cos(t), 0.058 + 0.148 * math.sin(t))) for t in np.linspace(0, 6.2832, 17)], 0.007, 'rope', 5) for s in np.linspace(0.12, 0.9, 11)]  # her sails, furled and lashed on it
    for d in (0.05, -0.05): m.tube([k(0.97) + V((0, d, 0)), k(0.6) + V((0, d * 2.6, -0.02)), k(0.1) + V((0, d * 2.4, -0.05)), V((10.05, d * 2, 1.4))], 0.007, 'rope', 5)
    # the anchor on the port side forward, its cable flaked beside the post
    c = lay(11.35, 1.12, 0.06); d = V((1, -0.32, 0.2)).normalized(); m.tube([c - d * 0.55, c + d * 0.55], 0.026, 'galv', 10); m.tube([c - d * 0.55 + V((0.06, 0.02, 0.0)) * k0 + V((-0.0, 0.3, 0.06)) * j for k0, j in ((3.2, -1), (0.8, -0.6), (0, 0), (0.8, 0.6), (3.2, 1))], 0.024, 'galv', 8); m.tube([c + d * 0.45 + V((0, -0.3, 0.05)), c + d * 0.45 + V((0, 0.24, 0.0))], 0.018, 'galv', 8); m.tube([c + d * 0.58 + V((0, 0.05 * math.cos(t), 0.05 * math.sin(t))) for t in np.linspace(0, 6.2832, 13)], 0.01, 'galv', 6)
    for z in range(3): m.tube([lay(12.62 + (0.24 - 0.03 * z) * math.cos(t), (0.24 - 0.03 * z) * math.sin(t), 0.025 + 0.035 * z) for t in np.linspace(0, 6.2832, 29)], 0.02, 'cable', 8)
    m.tube([lay(12.4, 0.1, 0.07), lay(12.25, 0.05, 0.25)], 0.02, 'cable', 8); lifebuoy(m, V((9.0, -0.3, TOP(9.0) + 0.06)))

def lifebuoy(m, c): R, r = 0.29, 0.055; m.sheet([[c + V((math.cos(a) * (R + r * 1.2 * math.cos(b)), math.sin(a) * (R + r * 1.2 * math.cos(b)), r * math.sin(b))) for b in np.linspace(0, 6.2832, 13)] for a in np.linspace(0, 6.2832, 41)], 'white', flip=True); m.tube([c + V((math.cos(a) * (R + 0.085), math.sin(a) * (R + 0.085), 0)) for a in np.linspace(0, 6.2832, 33)], 0.007, 'rope', 6)

def paints():
    s = B.LOOKS(); c, plain = s['clean'], s['plain']; out = s['looks']
    def sea(p):  # dark blue over white, parted at the water
        n, w = L.gloss((0.007, 0.014, 0.045), 0.25, 0.1, 0.06, (0.2, 0.19, 0.17), 0.16)(p), L.gloss((0.62, 0.6, 0.5), 0.2, 0.2, 0.06, rough=0.4)(p); z = p.sep[2]; f = p.ramp(z, 0.052, 0.056); weed = p.m('MULTIPLY', p.ramp(p.m('SUBTRACT', 0.05, p.m('ADD', z, p.m('MULTIPLY', p.noise(4, 6), 0.1))), 0.0, 0.1), 0.45)
        return p.mix(f, p.mix(weed, w[0], (0.12, 0.12, 0.05)), n[0]), p.lerp(f, w[1], n[1]), 0.0, p.lerp(f, w[3], n[3])
    def wood(a, b, rough):  # planks under varnish
        def f(p): g = p.noise(24, 6, 0.7, (0.05, 1, 1)); k = p.mix(p.m('MULTIPLY', p.n('ShaderNodeNewGeometry').outputs['Random Per Island'], 0.5), p.mix(g, a, b), tuple(v * 0.6 for v in a)); return p.mix(L.grime(p, 0.5), k, (0.03, 0.022, 0.014)), p.lerp(g, rough, rough + 0.12), 0.0, p.m('MULTIPLY', g, 0.0005)
        return f
    def brass(p): d = p.ramp(p.m('ADD', p.nook(0.05), p.m('MULTIPLY', p.noise(12, 6, 0.7), 0.5)), 0.35, 0.8); return p.mix(d, (0.62, 0.44, 0.18), (0.16, 0.12, 0.06)), p.lerp(d, 0.26, 0.6), 0.85, 0.0
    lay_ = lambda col, sc=60: lambda p: (p.mix(p.m('MULTIPLY', p.ramp(p.n('ShaderNodeTexWave', Vector=p.pos, Scale=sc, Distortion=2.0).outputs[1], 0.2, 0.7), 1.0), tuple(v * 0.35 for v in col), col), 0.9, 0.0, 0.0)
    out.update({'navy': sea, 'black': plain((0.01, 0.012, 0.022), 0.25), 'fender': c((0.36, 0.022, 0.016), 0.3), 'red': c((0.36, 0.022, 0.016), 0.35), 'green': c((0.02, 0.16, 0.05), 0.35), 'deck': L.gloss((0.27, 0.29, 0.32), 0.15, 0.3, 0.3, (0.3, 0.24, 0.17), 0.6), 'house': L.gloss((0.27, 0.29, 0.315), 0.3, 0.15, 0.2, (0.45, 0.43, 0.38), 0.35), 'funnel': c((0.68, 0.44, 0.17), 0.35), 'cream': c((0.66, 0.6, 0.42), 0.35), 'white': c((0.72, 0.72, 0.68), 0.35),
        'varnish': wood((0.42, 0.19, 0.05), (0.52, 0.27, 0.085), 0.22), 'spar': wood((0.44, 0.22, 0.07), (0.55, 0.31, 0.11), 0.22), 'teak': wood((0.13, 0.04, 0.02), (0.2, 0.07, 0.035), 0.35), 'lining': wood((0.28, 0.1, 0.035), (0.36, 0.15, 0.05), 0.35), 'slats': wood((0.38, 0.25, 0.13), (0.48, 0.34, 0.2), 0.65), 'bronze': brass, 'panel': plain((0.012, 0.012, 0.013), 0.35), 'lettering': plain((0.75, 0.68, 0.45), 0.4), 'rope': lay_((0.33, 0.24, 0.14), 90), 'cable': lay_((0.3, 0.23, 0.14), 28), 'chain': plain((0.25, 0.25, 0.25), 0.45, ), 'sail': L.cloth((0.2, 0.085, 0.045)), 'ink': plain((0.006, 0.02, 0.12), 0.4)})
    return out, c, plain
def cunard(): m = Model('cunard'); hullwork(m); rudder(m); stemhead(m); decks(m); middle(m); cockpits(m); gear(m); return m.done(paints()[0])

VIEWS = {'side': ((6.8, 34, 1.6), (6.8, 0, 0.8), 80), 'plan': ((6.8, 0.01, 30), (6.8, 0, 0), 70), 'fore': ((19, 8, 5.5), (8.5, 0, 0.9), 45), 'aft': ((-4.5, 5, 4.8), (3.8, 0, 0.9), 42), 'photo': ((21.5, -13.5, 3.0), (7.0, 0, 1.0), 62), 'well': ((0.9, 0.7, 3.0), (3.9, -0.05, 0.9), 26), 'mid': ((6.5, -6, 4.2), (7.6, 0, 1.2), 34), 'bow': ((16.5, 4, 2.6), (12.4, 0, 1.2), 45)}
if __name__ == '__main__':  # cunard.py [look [views]]
    o = outward(cunard()); print(sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles', o.dimensions)
    if 'look' not in sys.argv: bake(o, int(os.environ.get('SIZE', 4096)))
    else:
        for v in sys.argv[2].split(',') if len(sys.argv) > 2 else VIEWS: e, t, l = VIEWS[v]; picture(o, f'/tmp/s/cunard-{v}.png', e, t, l, 1500, 900, int(os.environ.get('SAMPLES', 12)))
