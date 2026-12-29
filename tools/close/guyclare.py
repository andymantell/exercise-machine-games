# RNLB Guy and Clare Hunter (ON 926), St Mary's lifeboat from 1955 to 1981: a 46 ft 9 in Watson, 14.25 by 3.89 m, steered from amidships, as she was once her wheel was closed in (from 1960)
# and she had radar (1965). No drawing of the type was found online. Everything above the water was measured off photographs of her: one of her port side under way, three of her ashore, and one of
# her bow in Penlee's boathouse; expect 5 to 10 cm. Under water she has Cunard's sections (cunard.py), drawn out to her length and breadth: the same designers, a generation on.
# x runs from the stern to the bow, y to port, and the water is 0; metres. docs/lifeboat.md says what is judged.
import cunard as C
from cunard import *

LONG_, K = 14.25, 14.25 / 13.93
C.SHEER = SHEER = curve([(-0.05, 1.16), (0.5, 1.1), (1.6, 1.0), (3.2, 0.92), (5.0, 0.88), (6.8, 0.91), (8.4, 1.01), (10.0, 1.17), (11.4, 1.35), (12.6, 1.53), (13.6, 1.7), (14.25, 1.82)])
C.STEM = STEM = curve([(-1.02, 11.5), (-0.975, 12.25), (-0.815, 13.0), (-0.6, 13.4), (-0.38, 13.63), (0.0, 13.84), (0.71, 14.02), (1.45, 14.17), (2.1, 14.27)])
C.STERN = STERN = curve([(z, s) for z, s in ((-1.02, 1.55), (-0.95, 1.0), (-0.82, 0.52), (-0.7, 0.3), (-0.58, 0.16), (-0.48, 0.14), (0.0, 0.1), (1.16, 0.0), (1.5, -0.02))])
C.SECT = [(x * K, (lambda f: lambda z: f(z) * 1.021)(f)) for x, f in C.SECT]; C._c.clear(); BEAM = C.BEAM = lambda x: half(x, SHEER(x))
WELL = 0.6; hole = C.hole = lambda x: min(0.78, half(x, WELL) - 0.07) if 0.62 <= x <= 1.42 else 0.0
lay = lambda x, y, h=0.0: V((x, y, C.deck(x, y) + h)); deck = C.deck

def hull(m):
    ts = [0.5 - 0.5 * math.cos(math.pi * k / 100) for k in range(101)]; vs = [k / 13 for k in range(14)] + [1 + k / 14 for k in range(1, 15)]
    for q in (1, -1): m.sheet([[both([side(t, v)], q)[0] for v in vs] for t in ts], 'navy')
    for t in (ts[0], ts[-1]): m.sheet([[both([side(t, v)], q)[0] for v in vs] for q in (1, -1)], 'navy')
    m.sheet([[both([side(t, 2)], q)[0] for q in (1, -1)] for t in ts], 'navy'); xs = np.concatenate([np.linspace(0.06, 0.9, 12), np.linspace(1.0, 13.0, 84), np.linspace(13.1, 14.08, 14)])
    for q in (1, -1):
        # the red belt: a round rubber over a flat one, with a white line under the gunwale
        ew = lambda x: min(1, 0.3 + 5 * min(x, 14.12 - x)); fz = lambda x: SHEER(x) - 0.05; f = lambda x, o, d: hull_at(x, fz(x) - d, o * ew(x) - 0.004)
        m.sheet([[both([f(x, o, d)], q)[0] for o, d in ((0, 0), (0.05, 0.012), (0.085, 0.05), (0.092, 0.09), (0.075, 0.13), (0.045, 0.15), (0.042, 0.19), (0.03, 0.215), (0, 0.22))] for x in xs], 'fender'); m.sheet([[both([f(x, o, d)], q)[0] for o, d in ((0.02, -0.035), (0.03, -0.022), (0.02, -0.006))] for x in xs], 'white')
        m.sheet([[both([f(x, o, d)], q)[0] for o, d in ((0, 0.235), (0.006, 0.24), (0.006, 0.256), (0, 0.26))] for x in xs], 'navy')
        # life lines: white rope in deep loops from eyes on the belt
        hang = [0.35 + 1.18 * k for k in range(12)]
        for a, b in zip(hang, hang[1:]): pts = [(lambda x, z: hull_at(x, z, 0.02 + 0.1 * abs(2 * s - 1) ** 5))(a + (b - a) * s, fz(a + (b - a) * s) - 0.1 - 0.46 * (1 - (2 * s - 1) ** 2)) for s in np.linspace(0, 1, 17)]; m.tube(both(pts, q), 0.0125, 'line', 7)
        for x in hang: c = V(both([f(x, 0.1, 0.09)], q)[0]); m.turned([(-0.012, 0.024), (0.006, 0.026), (0.014, 0.012)], c, (0, q, 0), 'galv', 12); m.tube(both([f(x, 0.095, 0.0), f(x, 0.112, 0.06), f(x, 0.105, 0.13)], q), 0.012, 'line', 6)
        for z, a, b, w in ((-0.14, 3.6, 7.9, 0.09), (-0.46, 3.9, 9.4, 0.17)): m.sheet([[both([hull_at(x, z + 0.04, -0.01), hull_at(x, z, w * min(1, (x - a) * 1.2 + 0.05, (b - x) * 1.2 + 0.05)), hull_at(x, z - 0.04, -0.01)], q)[k] for k in range(3)] for x in np.linspace(a, b, 40)], 'navy')
        nm = lambda s, t, l=0.0: (lambda x: (lambda p: V((p.x, p.y * q, p.z)))(hull_at(x, SHEER(x) - 0.56 + t, 0.006 + l)))(11.95 - s * q)
        letters(m, 'R.N.L.B. GUY AND CLARE HUNTER', 'FiraSanswght600', 0.135, nm, 'yellow', 1.0); fl = onhull(13.3, 0.82, q, 0.006); flag(m, fl, 0.3); m.tube([fl(-0.165 * q, z, 0.004) if 0 else hull_at(13.3 + 0.16, 0.82 + z, 0.008) * 1 if q > 0 else (lambda p: V((p.x, -p.y, p.z)))(hull_at(13.3 - 0.16, 0.82 + z, 0.008)) for z in (-0.3, 0, 0.17)], 0.008, 'yellow', 6)
        st = lambda s, t, l=0.0: (lambda x: (lambda p: V((p.x, p.y * q, p.z)))(hull_at(x, SHEER(x) - 0.5 + t, 0.006 + l)))(1.15 - s * q); letters(m, "ST. MARY'S", 'FiraSanswght600', 0.13, st, 'yellow', 1.0)
        x, y, z = 2.1, 0.4, -0.42; m.tube([(x + 1.6, q * y, z), (x, q * y, z)], 0.03, 'bronze', 10); m.turned([(-0.09, 0.02), (-0.06, 0.05), (0.06, 0.055)], (x, q * y, z), (1, 0, 0), 'bronze', 16)
        for k in range(3): a = k * 2.0944 + 0.4; u = V((0, math.cos(a), math.sin(a))); w = V((0, -math.sin(a), math.cos(a))); c = V((x, q * y, z)); m.sheet([[c + u * r + w * s * wd + V((s * wd * 0.6 * q, 0, 0)) for s in (-1, 0, 1)] for r, wd in ((0.04, 0.03), (0.12, 0.085), (0.2, 0.1), (0.25, 0.075), (0.28, 0.02))], 'bronze', 0.008)
    # the rudder, the bow pudding of rope in its lashings, the brass fairlead with its two horns, the anchor cable she lies to
    m.slab([(0.02, -0.025, 0.62), (-0.14, -0.025, 0.6), (-0.42, -0.025, 0.4), (-0.62, -0.025, 0.05), (-0.7, -0.025, -0.35), (-0.62, -0.025, -0.7), (-0.42, -0.025, -0.93), (-0.2, -0.025, -0.98), (0.02, -0.025, -0.8), (0.1, -0.025, -0.4)], (0, 0.05, 0), 'navy', 0.012); m.tube([(-0.05, 0, 0.5), (-0.07, 0, 1.3)], 0.028, 'galv', 10); [m.box((-0.12, 0.06), (-0.06, 0.06), (z, z + 0.06), 'galv', 0.01) for z in (0.4, 0.85, 1.15)]
    z0 = 1.6; key = [hull_at(12.95, z0 - 0.17, 0.04), hull_at(13.3, z0 - 0.11, 0.1), hull_at(13.75, z0 - 0.03, 0.15), V((14.18, 0.27, z0 + 0.02)), V((14.36, 0.0, z0 + 0.03))]; key = key + [V((p.x, -p.y, p.z)) for p in key[-2::-1]]; ax = [curve([(k, p[i]) for k, p in enumerate(key)]) for i in range(3)]; P = lambda s: V([a(s) for a in ax]); R = lambda s: 0.05 + 0.1 * min(1, s / 1.4, (8 - s) / 1.4)
    m.tube([P(s) for s in np.linspace(0, 8, 60)], [R(s) for s in np.linspace(0, 8, 60)], 'cable', 20)
    for s in np.linspace(0.7, 7.3, 14): t = (P(s + 0.05) - P(s - 0.05)).normalized(); u = t.cross(V((0, 0, 1))).normalized(); w = t.cross(u); m.tube([P(s) + (u * math.cos(a) + w * math.sin(a)) * (R(s) + 0.008) for a in np.linspace(0, 6.2832, 21)], 0.012, 'line', 6)
    for a in (0.6, 1.5, 2.4, 3.6, 4.6): m.tube([(lambda s, t, u, w: P(s) + (u * math.cos(a) + w * math.sin(a)) * (R(s) + 0.01))(s, *(lambda t: (t, t.cross(V((0, 0, 1))).normalized(), t.cross(t.cross(V((0, 0, 1))).normalized())))((P(s + 0.05) - P(s - 0.05)).normalized())) for s in np.linspace(0.3, 7.7, 44)], 0.01, 'line', 5)
    for q in (1, -1):  # cast plates that carry the bulwark round, each with an eye through it, and between them the horns and roller
        pl = lambda x, h: (lambda b: V((x, q * max(0.1, b), SHEER(min(x, 14.2)) + h)))(BEAM(min(x, 14.1)) - 0.02 - 0.1 * max(0, x - 13.4)); top_ = curve([(13.55, 0.2), (13.8, 0.27), (14.0, 0.3), (14.14, 0.31)]); m.sheet([[pl(x, -0.03 + (top_(x) + 0.03) * s) for s in np.linspace(0, 1, 5)] for x in np.linspace(13.55, 14.14, 12)], 'bronze', 0.03)
        c = V(pl(13.9, 0.15)); u = (V(pl(14.05, 0.15)) - V(pl(13.75, 0.15))).normalized(); n = V((-u.y * q, u.x * q, 0)).normalized(); m.tube([c + n * 0.02 + u * 0.125 * math.cos(a) + V((0, 0, 0.085 * math.sin(a))) for a in np.linspace(0, 6.2832, 25)], 0.024, 'bronze', 10); m.sheet([[c + n * 0.022 + u * 0.115 * r * math.cos(a) + V((0, 0, 0.07 * r * math.sin(a))) for r in (0.01, 1)] for a in np.linspace(0, 6.2832, 25)], 'panel')
        m.slab([(13.95, q * 0.09, 1.76), (14.3, q * 0.09, 1.8), (14.36, q * 0.09, 1.95), (14.33, q * 0.09, 2.15), (14.27, q * 0.09, 2.24), (14.2, q * 0.09, 2.15), (14.12, q * 0.09, 2.05), (13.95, q * 0.09, 2.02)], (0, q * 0.035, 0), 'bronze', 0.012)
    m.turned([(-0.085, 0.06), (0, 0.04), (0.085, 0.06)], (14.24, 0, 1.95), (0, 1, 0), 'galv', 16); m.tube(mitre([(12.6, 0, SHEER(12.6) + 0.3), (13.9, 0, 2.03), (14.26, 0, 2.03), (14.52, 0, 1.5), (14.62, 0, 0.4), (14.66, 0, -0.8)], 0.14, 6), 0.02, 'chain', 8)

def decks(m):
    xs = sorted(set([round(x, 3) for x in np.linspace(-0.02, 14.2, 150)] + [0.615, 0.621, 1.419, 1.425]))
    for q in (1, -1): m.sheet([[(x, q * (hole(x) + (max(0.05, BEAM(x)) - 0.004 - hole(x)) * u), deck(x, hole(x) + (BEAM(x) - hole(x)) * u)) for u in np.linspace(0, 1, 9)] for x in xs], 'deck')
    toe = lambda x, o, h: (lambda b: V((x, b, deck(x, b) + h)))(max(0.02, BEAM(x) - o)); hi = curve([(0.1, 0.11), (3, 0.12), (8, 0.14), (11, 0.17), (13.55, 0.2)])
    for q in (1, -1):  # varnished boards along the gunwale, with brass straps at the joints and freeing gaps under them
        for a, b in ((0.12, 2.3), (2.33, 4.6), (4.63, 6.9), (6.93, 9.2), (9.23, 11.4), (11.43, 13.58)):
            r = lambda x, g=0.0: both([toe(x, 0.035 - g, 0.02 - g), toe(x, 0.03 - g, hi(x) + g), toe(x, 0.07 + g, hi(x) + g), toe(x, 0.075 + g, 0.02 - g), toe(x, 0.035 - g, 0.02 - g)], q); m.sheet([r(x) for x in np.linspace(a, b, 16)], 'varnish', smooth=False); [m.sheet([r(x)[:2], r(x)[3:1:-1]], 'varnish', smooth=False) for x in (a, b)]; [m.sheet([r(x, 0.004) for x in (c - 0.03, c + 0.03)], 'brassy', smooth=False) for c in (a + 0.12, (a + b) / 2, b - 0.12)]
        for x in (2.0, 5.4, 10.6, 12.7): p = toe(x, 0.16, 0.0); m.box((x - 0.14, x + 0.14), sorted((q * (p.y - 0.035), q * (p.y + 0.03))), (p.z, p.z + 0.03), 'bronze', 0.008); [m.turned([(0, 0.024), (0.07, 0.022), (0.085, 0.036), (0.1, 0.012)], (x + d, q * p.y, p.z + 0.02), (0, 0, 1), 'bronze', 12) for d in (-0.07, 0.07)]
    # the well right aft, where the emergency wheel and the way into the cabin are
    rim = [(x, hole(x)) for x in np.linspace(0.62, 1.42, 7)]; pts = [(x, -y) for x, y in rim] + rim[::-1] + [(rim[0][0], -rim[0][1])]; out_ = [(-0.04 if x < 0.63 else 0.04 if x > 1.41 else 0, 0.04 if y > 0 else -0.04) for x, y in pts]; m.sheet([[V((x, y, WELL)), V((x, y, deck(x, 0.4) + 0.12 if 1 else 0))] for x, y in pts], 'house', smooth=False); m.sheet([[V((x + dx, y + dy, deck(x, y) - 0.02)), V((x + dx * 0.6, y + dy * 0.6, deck(x, 0.4) + 0.125)), V((x, y, deck(x, 0.4) + 0.125))] for (x, y), (dx, dy) in zip(pts, out_)], 'varnish', smooth=False)
    m.sheet([[(x, y * u, WELL) for u in (-1, 1)] for x, y in rim], 'panel'); [grating(m, a, b, -hole(a) + 0.03, hole(a) - 0.03, WELL + 0.03) for a, b in ((0.66, 0.9), (0.92, 1.14), (1.16, 1.38))]; m.box((1.42, 1.5), (-0.76, 0.76), (WELL, 1.4), 'house', 0)
    for q in (1, -1): m.box((0.3, 0.57), sorted((q * 0.06, q * 0.32)), (deck(0.4, 0.3) - 0.02, deck(0.4, 0.3) + 0.22), 'varnish', 0.012)
    for q in (1, -1): p = lay(12.0, 0, 0); m.box((11.88, 12.12), (q * 0.13 - 0.05, q * 0.13 + 0.05), (p.z - 0.03, p.z + 0.36), 'galv', 0.012)
    m.tube([(12.0, -0.3, lay(12.0, 0, 0.24).z), (12.0, 0.3, lay(12.0, 0, 0.24).z)], 0.045, 'galv', 14); [m.turned([(0, 0.075), (0.02, 0.05), (0.14, 0.05), (0.16, 0.075), (0.175, 0.07)], (12.0, q * 0.18, lay(12.0, 0, 0.24).z), (0, q, 0), 'galv', 18) for q in (1, -1)]  # the windlass

def turtle(m, xs, w, crown, spring, mat='house', n=2.3, lean=0.06):
    def ring(x):
        b, c, s = w(x), crown(x), spring(x); b2 = b - lean; return [V((x, b, deck(x, b) - 0.02))] + [V((x, b2 * abs(math.cos(a)) ** (2 / n) * (1 if math.cos(a) > 0 else -1), s + (c - s) * math.sin(a) ** (2 / n))) for a in np.linspace(0, math.pi, 25)] + [V((x, -b, deck(x, b) - 0.02))]
    m.sheet([ring(x) for x in xs], mat); return ring
def endcap(m, r, mat='house'): c = sum(r, V((0, 0, 0))) / len(r); m.sheet([[p, V((p.x, p.y * 0.02, c.z + (p.z - c.z) * 0.02))] for p in r], mat)
def port_(m, c, n, r=0.075): m.turned([(-0.01, r + 0.03), (0.014, r + 0.03), (0.022, r + 0.018), (0.022, r), (0.01, r - 0.002)], c, n, 'house', 24); m.turned([(0, r), (0.013, r)], c, n, 'glass', 20)
def cowl(m, x, y, z, h, a=0.09, turn=1):  # a ventilator: an upright pipe with a round hood that looks ahead or astern
    c = V((x, y, z - 0.02)); m.turned([(0, a + 0.03), (0.03, a + 0.03), (0.035, a), (h * 0.55, a), (h * 0.56, a * 1.45), (h * 0.85, a * 1.5), (h * 0.96, a * 1.25), (h, a * 0.5), (h + 0.004, 0.001)], c, (0, 0, 1), 'house', 24); m.turned([(0, a * 1.02), (0.05, a * 1.08), (0.055, a * 0.92), (0.02, a * 0.9), (0.02, 0.001)], c + V((turn * a * 1.25, 0, h * 0.76)), (turn, 0, 0), 'house', 20, )

def house(m):
    # the after cabin: a turtle back, falling away aft to the well
    w = curve([(1.45, 0.86), (1.6, 0.98), (2.0, 1.08), (3.0, 1.17), (4.0, 1.2), (6.0, 1.18), (6.6, 1.12)]); crown = curve([(1.45, 1.55), (1.55, 1.72), (1.8, 1.85), (2.4, 1.98), (3.2, 2.07), (3.8, 2.1)]); spring = lambda x: min(crown(x) - 0.12, 1.42)
    r = turtle(m, [1.45, 1.5, 1.56, 1.65, 1.8, 2.0, 2.3, 2.6, 3.0, 3.4, 3.75], w, crown, spring); endcap(m, r(1.45)); m.box((1.385, 1.45), (-0.3, 0.3), (WELL + 0.12, 1.5), 'varnish', 0.012); m.turned([(0, 0.02), (0.04, 0.02), (0.05, 0.035), (0.065, 0.01)], (1.385, 0.2, 1.1), (-1, 0, 0), 'bronze', 12)
    side_ = lambda x, z: next(a.lerp(b, (z - a.z) / (b.z - a.z)) for a, b in zip(r(x), r(x)[1:]) if a.z <= z <= b.z)
    for x, z in ((2.35, 1.55), (2.95, 1.6)): p = side_(x, z); [port_(m, V((p.x, p.y * s, p.z)), (0, s, 0.25)) for s in (1, -1)]
    for q in (1, -1): [m.tube(both([V((x, side_(x, 1.82).y + 0.045, 1.82)) if 1 else 0 for x in np.linspace(1.95, 3.4, 10)], q), 0.013, 'white', 8), [m.tube(both([side_(x, 1.8), V((x, side_(x, 1.82).y + 0.045, 1.82))], q), 0.01, 'white', 6) for x in (1.95, 2.45, 2.95, 3.4)]]
    # ahead of the wheel the turtle back again, low, over the engine room, down to the casing
    cf = curve([(5.6, 1.98), (6.0, 1.9), (6.5, 1.74), (6.9, 1.6)]); wf = lambda x: 1.16 - 0.03 * max(0, x - 5.6); rf = turtle(m, np.linspace(5.6, 6.9, 10), wf, cf, lambda x: min(1.42, cf(x) - 0.1)); 
    # the casing over the engines, a flat grey top; the lockers of varnished slats along its sides
    a, b, h = 6.6, 8.45, 1.56; m.slab([(a, -0.74, h), (b, -0.74, h - 0.03), (b, 0.74, h - 0.03), (a, 0.74, h)], (0, 0, -0.6), 'house', 0.03); m.box((8.45, 9.45), (-0.55, 0.55), (deck(9, 0.5) - 0.05, 1.42), 'house', 0.03); m.slab([(8.52, -0.48, 1.42), (9.36, -0.48, 1.42), (9.36, 0.48, 1.42), (8.52, 0.48, 1.42)], (0, 0, 0.035), 'house', 0.012)
    for q in (1, -1):
        y0, y1 = 0.75, 1.14; m.box((6.02, 8.38), sorted((q * y0, q * (y1 - 0.03))), (deck(7, 1) - 0.03, 1.46), 'panel', 0); [m.box((6.0, 8.4), sorted((q * (y1 - 0.03), q * y1)), (z, z + 0.075), 'varnish', 0.006) for z in np.arange(deck(7, 1) + 0.03, 1.4, 0.105)]; [m.box((x - 0.03, x + 0.03), sorted((q * y1, q * (y1 + 0.02))), (deck(7, 1), 1.49), 'varnish', 0.004) for x in (6.03, 6.8, 7.6, 8.37)]
        [m.box((x, x + 0.03), sorted((q * y0, q * y1)), (deck(7, 1), 1.47), 'varnish', 0.004) for x in (6.0, 8.38)]; m.box((5.98, 8.43), sorted((q * (y0 - 0.02), q * (y1 + 0.03))), (1.48, 1.52), 'cream', 0.01)
        cowl(m, 6.72, q * 0.42, h, 0.52, 0.06); cowl(m, 7.25, q * 0.42, h, 0.52, 0.06); cowl(m, 8.6, q * 0.72, deck(8.6, 0.7), 0.66, 0.1); cowl(m, 10.95, q * 0.62, deck(10.95, 0.62), 0.6, 0.11); cowl(m, 11.85, q * 0.62, deck(11.85, 0.62), 0.56, 0.085); [m.turned([(0, 0.05), (0.06, 0.05), (0.07, 0.11), (0.13, 0.115), (0.19, 0.08), (0.21, 0.02)], (x, q * y, deck(x, y) - 0.01), (0, 0, 1), 'house', 22) for x, y in ((12.75, 0.42), (13.05, 0.3))]
    # the fore cabin's housing: upright ahead, rounded at the shoulder, sloping away aft
    prof = [(10.55, 0), (10.55, 0.55), (10.5, 0.72), (10.38, 0.84), (10.22, 0.89), (10.06, 0.86), (9.95, 0.78), (9.5, 0.25), (9.42, 0.02)]; W = 0.5; zz = lambda x: deck(x, 0.4) - 0.02; m.slab([(x, -W, zz(x) + h_) for x, h_ in prof], (0, 2 * W, 0), 'house', 0.045)
    m.slab([(9.93, -0.3, zz(9.9) + 0.785), (9.53, -0.3, zz(9.5) + 0.315), (9.53, 0.3, zz(9.5) + 0.315), (9.93, 0.3, zz(9.9) + 0.785)], (-0.03, 0, 0.025), 'house', 0.012); [m.tube([V((9.86, q * 0.4, zz(9.9) + 0.74)), V((9.8, q * 0.4, zz(9.9) + 0.8)), V((9.56, q * 0.4, zz(9.5) + 0.5)), V((9.6, q * 0.4, zz(9.5) + 0.42))], 0.012, 'white', 7) for q in (1, -1)]; [port_(m, V((10.2, q * (W + 0.004), zz(10.2) + 0.5)), (0, q, 0), 0.065) for q in (1, -1)]

def wheelhouse(m):
    # walls of plate: two round clear-view screens ahead, a window and an open doorway a side, a boarded back
    F0, F1, A0, A1, TOP_ = 5.98, 5.64, 3.62, 3.78, 2.82; y0, y1 = 1.12, 0.9; Z0 = 1.5
    wy = lambda z: y0 + (y1 - y0) * (z - Z0) / (TOP_ - Z0); fx = lambda z: F0 + (F1 - F0) * (z - Z0) / (TOP_ - Z0); ax = lambda z: A0 + (A1 - A0) * (z - Z0) / (TOP_ - Z0); P = lambda x, z, q, o=0.0: V((x, q * (wy(z) + o), z))
    def pane(q, X0, X1, z0, z1, mat='house', o=0.0, th=0.03): m.sheet([[P(X0(z), z, q, o), P(X1(z), z, q, o)] for z in np.linspace(z0, z1, 5)], mat, th, smooth=False)
    c = lambda v: (lambda z: v); wb = lambda z: 4.78; wf = lambda z: fx(z) - 0.1
    for q in (1, -1):
        pane(q, c(4.68), fx, Z0 - 0.1, 2.22); pane(q, c(4.68), wb, 2.22, 2.7); pane(q, wf, fx, 2.22, 2.7); pane(q, ax, fx, 2.7, TOP_); pane(q, ax, c(4.02), 1.0, 2.7); m.sheet([[P(wb(z), z, q, -0.012), P(wf(z), z, q, -0.012)] for z in (2.22, 2.7)], 'glass', smooth=False)
        fr = [P(4.79, 2.23, q, 0.022), P(wf(2.23), 2.23, q, 0.022), P(wf(2.69), 2.69, q, 0.022), P(4.79, 2.69, q, 0.022)]; m.tube(mitre(fr + fr[:1], 0.04), 0.014, 'panel', 6)
        m.tube(mitre([P(4.02, 1.02, q, 0.02), P(4.02, 2.68, q, 0.02), P(4.68, 2.68, q, 0.02), P(4.68, 1.02, q, 0.02)], 0.05), 0.018, 'house', 8)
        m.box((4.0, 4.7), sorted((q * 0.75, q * 1.22)), (0.98, 1.03), 'deck', 0.01)
        cl = [P(4.08 + 0.012 * math.sin(z * 9), z, q, 0.02) for z in np.linspace(1.15, 2.6, 12)]; m.tube(cl, [0.045 + 0.012 * math.sin(3 * i) for i in range(12)], 'oil', 10)  # the weather cloth, rolled and tied back
    # ahead: three panes, with the spinning glasses in the outer two
    fp = lambda u, z, o=0.0: V((fx(z) + o + 0.1 * (1 - u * u), u * wy(z), z)); us = np.linspace(-1, 1, 13)
    for z0, z1 in ((Z0 - 0.1, 2.22), (2.7, TOP_)): m.sheet([[fp(u, z) for u in us] for z in (z0, z1)], 'house', 0.02)
    for a, b in ((-1, -0.92), (-0.36, -0.3), (0.3, 0.36), (0.92, 1)): m.sheet([[fp(u, z) for u in np.linspace(a, b, 3)] for z in (2.22, 2.7)], 'house', 0.02)
    for a, b in ((-0.92, -0.36), (-0.3, 0.3), (0.36, 0.92)):
        m.sheet([[fp(u, z, -0.01) for u in np.linspace(a, b, 5)] for z in (2.22, 2.7)], 'glass'); 
        if a * b > 0: k = fp((a + b) / 2, 2.46, 0.012); n = (fp((a + b) / 2 + 0.05, 2.46) - fp((a + b) / 2 - 0.05, 2.46)).cross(V((0, 0, 1)) + V(((F1 - F0) / (TOP_ - Z0), 0, 0))).normalized(); n = n if n.x > 0 else -n; m.turned([(-0.005, 0.2), (0.016, 0.2), (0.022, 0.185), (0.016, 0.17), (0.004, 0.17)], k, n, 'panel', 32); m.turned([(0.0, 0.035), (0.03, 0.03), (0.035, 0.01)], k, n, 'panel', 14); u_ = n.cross(V((0, 0, 1))).normalized(); m.tube([k + n * 0.01 - u_ * 0.18, k + n * 0.01 + u_ * 0.18], 0.012, 'panel', 6)
    m.sheet([[V((ax(z), u * wy(z), z)) for u in (-1, 0, 1)] for z in (1.9, TOP_)], 'house', 0.02); RT = lambda x, u: V((x, u * (y1 + 0.03), TOP_ + 0.075 * (1 - u * u))); xs = np.linspace(A1 - 0.06, F1 + 0.14, 8)
    m.sheet([[RT(x, u) for u in us] for x in xs], 'house', 0.03); m.tube([RT(xs[-1], u) for u in us], 0.02, 'house', 8); [m.tube([RT(x, q) for x in xs], 0.02, 'house', 8) for q in (1, -1)]
    # inside: the floor, the wheel, the control desk with its dials, a seat, the coxswain's binnacle
    m.box((3.75, 5.9), (-1.05, 1.05), (0.98, 1.0), 'slats', 0); m.slab([(5.62, -0.85, 1.0), (5.62, -0.85, 2.0), (5.3, -0.85, 1.85), (5.36, -0.85, 1.0)], (0, 1.7, 0), 'panel', 0.01); c_ = V((5.22, 0.0, 1.92)); m.tube([c_ + V((0.1 * math.sin(t) * 0, 0.3 * math.cos(t), 0.3 * math.sin(t))) for t in np.linspace(0, 6.2832, 33)], 0.018, 'varnish', 10); [m.tube([c_, c_ + V((0, 0.36 * math.cos(t), 0.36 * math.sin(t)))], 0.013, 'varnish', 7) for t in np.arange(6) * math.pi / 3]; m.turned([(-0.05, 0.05), (0.04, 0.05), (0.1, 0.03)], c_, (1, 0, 0), 'bronze', 14)
    for y in (-0.65, -0.5, -0.35, 0.35, 0.5, 0.65): m.turned([(0, 0.055), (0.015, 0.055), (0.02, 0.045)], (5.42, y, 1.93), (-0.4, 0, 1), 'bronze', 16); m.turned([(0.0, 0.044), (0.021, 0.044)], (5.42, y, 1.93), (-0.4, 0, 1), 'white', 16)
    m.box((3.85, 4.2), (-0.45, 0.45), (1.45, 1.52), 'varnish', 0.02); m.box((3.9, 4.12), (-0.4, 0.4), (1.0, 1.45), 'house', 0.01)
    # a ladder of battens up the back quarter; on the roof the lamp, the horn, and the aerials in their struts
    for q in (1, -1): [m.beam(P(3.86, z, q, 0.035), P(4.0, z, q, 0.035), 0.03, 0.02, 'white') for z in np.arange(1.7, 2.65, 0.16)]
    m.turned([(0, 0.05), (0.1, 0.05), (0.11, 0.1), (0.25, 0.11), (0.3, 0.06)], (5.2, 0.0, TOP_ + 0.07), (0, 0, 1), 'white', 20); m.box((4.1, 4.4), (-0.18, 0.18), (TOP_ + 0.05, TOP_ + 0.2), 'house', 0.02); m.tube([(5.45, 0.4, TOP_ + 0.12), (5.72, 0.4, TOP_ + 0.13), (5.8, 0.4, TOP_ + 0.13)], [0.03, 0.035, 0.07], 'bronze', 14)
    for x, y, h, k in ((5.25, 0.74, 2.35, 0), (4.95, -0.74, 5.2, 1), (4.45, 0.74, 2.8, 0), (4.1, -0.74, 5.6, 1)):
        p = V((x, y, TOP_ + 0.02)); q = p + V((-0.2 * h, 0, h)); m.turned([(0, 0.05), (0.02, 0.05), (0.03, 0.028), (0.16, 0.024)], p, q - p, 'white', 14); m.tube([p, p.lerp(q, 0.4), q], [0.017, 0.013, 0.006], 'white', 7)
        if k: f = p.lerp(q, 0.2); m.tube([p, p.lerp(q, 0.42)], 0.02, 'panel', 8); [m.tube([f, V((x + 0.45, y + d, TOP_ + 0.03))], 0.012, 'white', 6) for d in (-0.02, 0.45)]
    # the radar: a scanner on a drum, four legs under it on the cabin's back
    b_ = V((3.18, 0, 3.0)); [m.beam((3.18 + sx * 0.24, sy * 0.24, 2.02), (3.18 + sx * 0.07, sy * 0.07, 2.96), 0.05, 0.05, 'house') for sx in (1, -1) for sy in (1, -1)]; [m.sheet([[(3.18 + s * a, t * a2, z) for s in (-1, 1)] for z, a, a2 in ((2.05, 0.22, 0.24), (2.9, 0.08, 0.085))], 'house', 0.008) for t in (1, -1)]
    m.turned([(-0.06, 0.12), (-0.02, 0.2), (0.06, 0.235), (0.2, 0.235), (0.27, 0.2), (0.32, 0.09), (0.36, 0.08)], b_, (0, 0, 1), 'white', 32); m.turned([(0.1, 0.237), (0.105, 0.24), (0.13, 0.24), (0.135, 0.237)], b_, (0, 0, 1), 'panel', 32); m.box((3.12, 3.24), (-0.62, 0.62), (3.36, 3.45), 'white', 0.02)

def gear(m):
    # the mast, which is the engines' funnel too: a pipe that opens at its head, with a cage over it, and a whip aerial
    a, b = V((8.98, 0, 1.45)), V((8.7, 0, 3.75)); at = lambda s: a.lerp(b, s); m.tube([at(0), at(0.1), at(0.86), at(0.95), at(1)], [0.1, 0.072, 0.068, 0.125, 0.165], 'white', 24); m.tube([at(0.975), at(1.0), at(1.035)], [0.15, 0.172, 0.172], 'panel', 24)
    for t in np.arange(6) * math.pi / 3: o = V((math.cos(t), math.sin(t), 0)) * 0.13; m.tube([at(1.03) + o, at(1.1) + o], 0.01, 'panel', 5)
    m.turned([(0, 0.15), (0.015, 0.15), (0.02, 0.1)], at(1.1), (0, 0, 1), 'panel', 24); m.tube([at(1.1), at(1.1) + V((-0.05, 0, 1.3))], [0.01, 0.004], 'panel', 6); [m.beam((9.3, q * 0.36, 1.44), at(0.16), 0.04, 0.04, 'white') for q in (1, -1)]
    for p in ((10.55, 0.4, 1.95), (10.55, -0.4, 1.95), (7.6, 0.6, 1.6), (7.6, -0.6, 1.6)): m.tube([at(0.93), p], 0.006, 'chain', 5)
    m.turned([(0, 0.05), (0.1, 0.055), (0.12, 0.03)], at(0.8) + V((0.12, 0, 0)), (0, 0, 1), 'white', 14)
    # guard rails: stanchions in brass shoes on the boards, two chains
    XS = [0.35, 0.95, 1.9, 2.9, 3.85, 4.85, 5.85, 6.85, 7.85, 8.85, 9.85, 10.85, 11.85, 12.75, 13.45]; H = lambda x: 0.88 if x < 13.2 else 0.62; y = lambda x: max(0.18, BEAM(x) - 0.055)
    for q in (1, -1):
        S = lambda x, h: V((x, q * (y(x) - 0.03 * h), SHEER(x) + 0.03 + h))
        for x in XS: m.tube([S(x, 0), S(x, H(x))], [0.017, 0.012], 'galv', 8); m.turned([(-0.024, 0.012), (0, 0.025), (0.024, 0.012)], S(x, H(x)), (0, 0, 1), 'galv', 10); m.turned([(-0.015, 0.012), (0, 0.022), (0.015, 0.012)], S(x, H(x) * 0.52), (0, 0, 1), 'galv', 8); m.slab([(x - 0.07, q * (y(x) + 0.028), SHEER(x) + 0.14), (x + 0.07, q * (y(x) + 0.028), SHEER(x) + 0.14), (x + 0.03, q * (y(x) + 0.028), SHEER(x) + 0.03), (x - 0.03, q * (y(x) + 0.028), SHEER(x) + 0.03)], (0, q * 0.018, 0), 'brassy', 0.006)
        ln = lambda p, r, sag=0.035: m.tube([p.lerp(r, t) - V((0, 0, sag * (1 - (2 * t - 1) ** 2))) for t in np.linspace(0, 1, 9)], 0.008, 'chain', 5); [ln(S(a_, H(a_) * k), S(b_, H(b_) * k)) for k in (1, 0.52) for a_, b_ in zip(XS, XS[1:]) if not (a_ == 3.85)]; [ln(S(3.85, H(4) * k), S(4.85, H(4) * k), 0.02) for k in (0.52, 1)]
        m.tube([S(12.75, 0.85), S(12.2, 0.02)], 0.011, 'galv', 7); m.tube([S(0.35, 0.85), S(0.95, 0.02)], 0.011, 'galv', 7)
        L_ = lambda x, h: V((x, q * (y(x) - 0.09), SHEER(x) + 0.03 + h)); m.tube([L_(6.2, 0.3), L_(8.2, 0.31), L_(10.2, 0.33)], [0.022, 0.028, 0.022], 'white', 9); m.tube([L_(10.2, 0.33), L_(10.36, 0.34)], [0.018, 0.006], 'galv', 7)  # the boat hook, lashed inside
        c = V((5.35, q * 1.2, 1.5)); Rr, r = 0.31, 0.06  # a lifebuoy on the wheelhouse's side, in red and white quarters
        for k in range(8): ts = np.linspace(k * math.pi / 4 - math.pi / 8, (k + 1) * math.pi / 4 - math.pi / 8, 7); m.tube([c + V((Rr * math.cos(t), 0, Rr * math.sin(t))) for t in ts], r, 'red' if k % 2 == 0 else 'white', 14)
        m.tube([c + V(((Rr + 0.085) * math.cos(t), q * 0.02, (Rr + 0.085) * math.sin(t) * (1 - 0.05 * math.sin(4 * t) ** 2))) for t in np.linspace(0, 6.2832, 41)], 0.008, 'line', 6)
    m.tube([V((0.12, y_, SHEER(0.1) + 0.9 - 0.02)) for y_ in np.linspace(-0.3, 0.3, 5)], 0.008, 'chain', 5); [m.tube([(0.12, q * 0.3, SHEER(0.1)), (0.12, q * 0.3, SHEER(0.1) + 0.88)], 0.015, 'galv', 8) for q in (1, -1)]; [m.tube([V((0.12, q * 0.3, SHEER(0.1) + 0.03 + 0.88 * k)), V((0.35, q * (y(0.35) - 0.03), SHEER(0.35) + 0.03 + 0.88 * k))], 0.008, 'chain', 5) for q in (1, -1) for k in (0.52, 0.97)]
    # stowed about her: a stretcher in its orange canvas and a red drum by the mast, a red buoy on the quarter, the anchor, a line in its flakes, ropes on their pins
    c = V((8.05, 0.12, 1.6)); m.tube([c + V((-0.75, 0.1, 0.05)), c + V((-0.4, 0.1, 0.09)), c + V((0.25, 0.1, 0.09)), c + V((0.5, 0.1, 0.05))], [0.07, 0.13, 0.13, 0.07], 'oil', 16); [m.tube([c + V((x, 0.1 + 0.14 * math.cos(t), 0.085 + 0.14 * math.sin(t))) for t in np.linspace(0, 6.2832, 17)], 0.01, 'line', 5) for x in (-0.45, -0.1, 0.22)]
    m.turned([(-0.2, 0.05), (-0.19, 0.19), (-0.17, 0.2), (-0.16, 0.12), (0.16, 0.12), (0.17, 0.2), (0.19, 0.19), (0.2, 0.05)], (8.0, -0.3, 1.75), (0, 1, 0), 'red', 28); [m.tube([V((8.0 + r * math.cos(t), -0.3 + 0.15 * math.sin(t * 0.137), 1.75 + r * math.sin(t))) for t in np.linspace(0, 6.2832 * 12, 260)], 0.012, 'line', 5) for r in (0.14,)]
    m.turned([(-0.2, 0.02), (-0.19, 0.06), (-0.14, 0.14), (0.0, 0.2), (0.14, 0.14), (0.19, 0.06), (0.24, 0.045), (0.26, 0.02)], (1.78, 1.16, 1.42), (0, 0.15, 1), 'red', 26); m.tube([(1.78, 1.2, 1.68), (1.8, y(1.8), SHEER(1.8) + 0.88)], 0.009, 'line', 5)
    p = lay(11.2, -0.25, 0.05); m.tube([p, p + V((1.0, 0.1, 0.02))], 0.028, 'galv', 10); m.tube([p + V((-0.02, -0.32, 0.12)), p + V((-0.1, 0, 0)), p + V((-0.02, 0.32, 0.12))], 0.03, 'galv', 8); m.tube([p + V((0.9, 0.1, -0.02)), p + V((0.9, 0.1, 0.4))], 0.018, 'galv', 8); [m.sheet([[p + V((-0.02 + 0.16 * a_, s * 0.32 + b_ * 0.07, 0.12 + 0.05 * a_)) for b_ in (-1, 1)] for a_ in (0, 1)], 'galv', 0.012) for s in (1, -1)]
    for x, y_, rr in ((11.5, 0.45, 0.24), (12.35, -0.4, 0.2), (0.45, -0.95, 0.0)): rr and [m.tube([lay(x + (rr - 0.02 * j) * math.cos(t), y_ + (rr - 0.02 * j) * math.sin(t), 0.02 + 0.03 * j) for t in np.linspace(0, 6.2832, 25)], 0.015, 'line', 6) for j in range(5)]
    # side lights on the wheelhouse, the ensign staff's socket aft
    for q, mat in ((1, 'red'), (-1, 'green')): m.box((5.1, 5.42), sorted((q * 0.95, q * 0.97)), (2.86, 3.02), mat, 0.004); m.box((5.1, 5.42), sorted((q * 0.95, q * 1.08)), (2.845, 2.862), 'house', 0.003); m.turned([(0, 0.045), (0.09, 0.045), (0.12, 0.015)], (5.2, q * 1.02, 2.86), (0, 0, 1), mat, 14)

def guyclare():
    m = Model('guyclare'); hull(m); decks(m); house(m); wheelhouse(m); gear(m); s, c, plain = paints(); g = (0.36, 0.38, 0.39)
    lay_ = lambda col, sc=60: lambda p: (p.mix(p.ramp(p.n('ShaderNodeTexWave', Vector=p.pos, Scale=sc, Distortion=2.0).outputs[1], 0.2, 0.7), tuple(v * 0.5 for v in col), col), 0.9, 0.0, 0.0)
    s.update({'house': L.gloss(g, 0.3, 0.15, 0.2, (0.45, 0.4, 0.34), 0.35), 'deck': L.gloss((0.25, 0.27, 0.28), 0.15, 0.35, 0.3, (0.3, 0.24, 0.17), 0.65), 'fender': c((0.4, 0.018, 0.018), 0.3), 'yellow': plain((0.72, 0.43, 0.03), 0.35), 'brassy': plain((0.6, 0.4, 0.06), 0.38), 'line': lay_((0.62, 0.59, 0.5), 80), 'oil': L.cloth((0.72, 0.27, 0.03))}); return m.done(s)

VIEWS = {'side': ((6.8, 34, 3.4), (6.8, 0, 1.6), 82), 'fore': ((19, 8, 5.5), (8.5, 0, 1.2), 45), 'aft': ((-4.5, 5, 4.8), (3.8, 0, 1.3), 42), 'ashore': ((19.5, 9.0, 1.6), (8.2, 0, 1.4), 52), 'mid': ((8.5, 8, 4.0), (5.6, 0, 1.7), 36), 'bow': ((17.5, 4, 2.9), (12.6, 0, 1.4), 45), 'top': ((3, -9, 9), (7, 0, 1.2), 52)}
if __name__ == '__main__':  # guyclare.py [look [views]]
    o = outward(guyclare()); print(sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles', o.dimensions)
    if 'look' not in sys.argv: bake(o, int(os.environ.get('SIZE', 4096)))
    else:
        for v in sys.argv[2].split(',') if len(sys.argv) > 2 else VIEWS: e, t, l = VIEWS[v]; picture(o, f'/tmp/s/guyclare-{v}.png', e, t, l, 1500, 900, int(os.environ.get('SAMPLES', 12)))
