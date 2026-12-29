# Crusader, the launch that takes a dozen people round the islands from St Mary's, a Mitchell 31 Mk II (simplonpc.co.uk/Scilly2008.html). Her shape is read from the maker's own scale drawing, on a grid of metres, in the Mitchell Mouldings
# brochure (liverpool.ac.uk/~cmi/boat/MiBroch1.jpg, looked at only). Two photographs were solved together with it: her starboard side off St Mary's quay in July 2009 (flickr.com 3869583779) and her bows at New Grimsby in July 2010 (5579439103), with the lenses their own data gives, and checked against two more, of July 2010 (5616753280) and April 2011 (5766032658). They
# agree with it to about 3 cm; where they differ (her windows and lower rubber are longer) the photographs are followed. The drawing gives 9.45 m by 3.1 m, though the brochure's own figure for her beam is 3.35 m. Judged: inside her, under
# water, her stern, and her port side, which is the starboard one turned over. The telephone number in her lettering is left off.
# x runs from the stern to the bow, y to port. Everything is set out from the drawing's waterline, then let down 12 cm, which is how deep she floats in 2009.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
BOLD = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'; SUNK = 0.12; F = 0.34  # the floor of her well
RIM = Curve(*zip((0, 0.955), (2, 0.967), (3.87, 0.99), (5.15, 1.05), (6.75, 1.16), (8, 1.29), (9.3, 1.455)))  # the top of the black rubber
WIDE = [(0, 1.125), (0.75, 1.24), (1.75, 1.35), (2.75, 1.42), (3.75, 1.465), (4.75, 1.48), (5.75, 1.465), (6.75, 1.4), (7.75, 1.21), (8.3, 0.99), (8.75, 0.7), (9.1, 0.37), (9.26, 0.17), (9.33, 0)]
LEVELS = [([(0, 0.03), (7.9, 0.03), (8.3, 0)], [(0, -0.1), (1.8, -0.19), (3.1, -0.29), (5.3, -0.43), (7, -0.44), (7.9, -0.38), (8.3, -0.25)]), ([(0, 0.72), (2, 0.8), (4.5, 0.84), (6, 0.62), (7.2, 0.3), (8.1, 0.07), (8.42, 0)], [(0, -0.04), (2, -0.14), (4.5, -0.26), (6.5, -0.26), (8.42, -0.12)]),
    ([(0, 1.03), (1.5, 1.2), (3, 1.28), (4.5, 1.29), (5.5, 1.2), (6.5, 0.98), (7.5, 0.6), (8.2, 0.22), (8.57, 0)], [(0, 0.0), (8.57, 0.0)]), ([(0, 1.09), (1.5, 1.27), (3, 1.355), (4.5, 1.38), (5.5, 1.32), (6.75, 1.12), (7.75, 0.76), (8.3, 0.45), (8.86, 0)], [(0, 0.2), (4, 0.2), (5.5, 0.24), (6.75, 0.36), (7.75, 0.5), (8.86, 0.7)]),
    (WIDE, [(x, float(RIM(x)) - 0.06) for x in np.linspace(0, 9.33, 12)])]
HULL = [(Curve(*zip(*a)), Curve(*zip(*b)), a[-1][0]) for a, b in LEVELS]; END = 9.33; RAKE = 0.14
def shell(s, t):  # s: along her, 0 to 1; t: 0 keel, 1 bilge, 2 the water of the drawing, 3 the crease that runs up to the bow, 4 behind the rubber
    i = min(3, int(t)); p = [V((s * e, float(y(s * e)), float(z(s * e)))) for y, z, e in HULL[i:i + 2]]; k = t - i; q = p[0].lerp(p[1], k); q.y += (0.05, 0.07, 0.015 + 0.03 * soft(q.x, 5, 7), 0.03 - 0.055 * soft(q.x, 5, 7.5))[i] * math.sin(math.pi * k) * min(1, (1 - s) * 5); q.x += (0.9 - q.z) * RAKE * max(0, 1 - q.x / 1.5) ** 2; return q
def on(x, h):
    lo, hi = 0.0, 1.0
    for _ in range(26): s = (lo + hi) / 2; lo, hi = (s, hi) if shell(s, 3 + h).x < x else (lo, s)
    return shell(lo, 3 + h)
def high(x, z):
    lo, hi = -1.0, 1.0
    for _ in range(22): h = (lo + hi) / 2; lo, hi = (h, hi) if on(x, h).z < z else (lo, h)
    return on(x, lo)
flip = lambda p, q: V((p[0], p[1] * q, p[2])); S = 1 - (1 - np.linspace(0, 1, 90)) ** 1.7
WY = Curve(*zip(*WIDE)); edge = lambda x: V((x, float(WY(min(max(x, 0), END))), float(RIM(max(0, x)))))
def out(x):
    if x >= END - 1e-6: return V((1, 0, 0))
    a, b = edge(max(0.0, x - 0.03)), edge(min(END, x + 0.03)); d = b - a; d.z = 0; d.normalize(); return V((-d.y, d.x, 0))
DK = lambda x, y=0.0: float(RIM(min(x, END))) + 0.05 + 0.025 * (1 - min(1, abs(y) / 1.4) ** 2)
stern = lambda y: -0.05 * (1 - min(1, abs(y) / 1.125) ** 2)
RUBBER = [(0, -0.125), (0.032, -0.122), (0.054, -0.1), (0.062, -0.062), (0.052, -0.022), (0.022, 0.0), (-0.004, 0.0)]; LIP = [(0.0, -0.005), (0.004, 0.03), (-0.012, 0.062), (-0.035, 0.072), (-0.085, 0.072), (-0.1, 0.05), (-0.1, 0.02)]
WS = lambda x, z: 1.07 - 0.0555 * (x - 3.75) - 0.13 * (z - 1.6)  # the side of the wheelhouse
G = 1.2

def fender(m, p, w=0.036, d=0.045):  # half round black rubber along a line on her side; every point with the way out of the side there
    rows = []
    for i, (c, n) in enumerate(p): a = (p[min(i + 1, len(p) - 1)][0] - p[max(i - 1, 0)][0]).normalized(); u = n.cross(a).normalized(); rows.append([c + u * w * s + n * h * d for s, h in ((-1.05, -0.15), (-1, 0.35), (-0.75, 0.8), (-0.3, 1), (0.3, 1), (0.75, 0.8), (1, 0.35), (1.05, -0.15))])
    m.sheet(rows, 'black'); [m.sheet([r[:4], r[:3:-1]], 'black') for r in (rows[0], rows[-1])]

def hull(m):
    ts = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.33, 2.66, 3, 3.25, 3.5, 3.75, 4]; X = [*np.linspace(0, 8.4, 50), *(8.4 + (END - 0.001 - 8.4) * (1 - (1 - np.linspace(0, 1, 26)[1:]) ** 2))]
    for q in (1, -1):
        f = lambda p: flip(p, q); m.sheet([[f(shell(s, t)) for t in ts[:10]] for s in S], 'hull', flip=q > 0); m.sheet([[f(shell(s, t)) for t in ts[9:]] for s in S], 'hull', flip=q > 0)
        m.sheet([[f(edge(x) + out(x) * o + V((0, 0, z))) for o, z in RUBBER] for x in X], 'black'); m.sheet([[f(edge(x) + out(x) * o + V((0, 0, z))) for o, z in LIP] for x in X if x > 2.9], 'white')
        for k, mat in ((RUBBER, 'black'), (LIP, 'white')): n0 = out(END - 0.001); m.sheet([[f(edge(END) + n0.lerp(V((1, 0, 0)), t).normalized() * o + V((0, 0, z))) for o, z in k] for t in np.linspace(0, 1, 5)], mat)  # round her stemhead
        def at(x, z): p = high(x, z); a, b = high(x + 0.03, z), high(x, z + 0.03); n = (a - p).cross(b - p).normalized(); n = n if n.y > 0 else -n; return f(p), f(n)
        fender(m, [at(x, 0.455 + 0.004 * x) for x in np.linspace(0.075, 4.35, 60)], 0.034, 0.045)
        for x in np.linspace(0.4, 8.8, 22): m.turned([(0, 0.011), (0.004, 0.011), (0.006, 0.0)], f(edge(x) + out(x) * 0.06 + V((0, 0, -0.062))), f(out(x)), 'dark', 10)
    lo = [shell(0, t) for t in ts]; m.sheet([[V((p.x + stern(p.y * k) - stern(p.y), p.y * k, p.z)) for k in np.linspace(-1, 1, 19)] for p in lo], 'hull')
    ys = np.linspace(-1.125, 1.125, 21); m.sheet([[(stern(y) - o, y, 0.955 + z) for o, z in RUBBER] for y in ys], 'black')
    for q in (1, -1): m.sheet([[flip(edge(0) + V((-math.sin(t), math.cos(t), 0)) * o + V((0, 0, z)), q) for o, z in RUBBER] for t in np.linspace(-0.12, math.pi / 2 + 0.12, 9)], 'black')
    m.slab([(x, 0.035, z) for x, z in ((1.05, -0.12), (1.2, -0.51), (1.8, -0.52), (2.35, -0.65), (2.75, -0.8), (4.75, -0.63), (6.75, -0.46), (7.9, -0.36), (6, -0.35), (3, -0.25))], (0, -0.07, 0), 'hull', 0.01)  # her keel
    m.slab([(x, 0.012, z) for x, z in ((0.32, -0.15), (0.36, -0.77), (0.66, -0.76), (0.68, -0.14))], (0, -0.024, 0), 'hull', 0.005); m.tube([(0.7, 0, -0.08), (0.7, 0, -0.8), (1.18, 0, -0.8), (1.25, 0, -0.5)], 0.025, 'hull', 8); m.tube([(1.2, 0, -0.42), (0.82, 0, -0.45)], 0.03, 'steel', 10)
    for i in range(3): a = i * 2 * math.pi / 3; m.slab([V((0.9 + 0.05 * s, 0, -0.44)) + V((0, math.cos(a), math.sin(a))) * r + V((0, -math.sin(a), math.cos(a))) * s * w for s, r, w in ((-1, 0.03, 0.02), (-1, 0.16, 0.08), (0, 0.245, 0.02), (1, 0.16, 0.08), (1, 0.03, 0.02))], (0.006, 0, 0), 'bronze', 0.002)
    # the white moulding round her well: up from the rubber and rolled over, its outside swept in to the wheelhouse from 3 m
    IN = Curve(*zip((0.3, 0.86), (0.4, 0.93), (0.75, 0.985), (1.75, 1.11), (2.75, 1.2), (3.2, 1.2), (3.5, 1.03), (3.7, 0.99))); rows = []
    for x in [*np.linspace(3.8, 0.3, 40), 0.2, 0.1, 0.02]:
        e = edge(x); k = soft(x, 3.05, 3.75); z0 = e.z + 0.05 * soft(x, 2.95, 3.1); foot = V((x, e.y + (1.16 - e.y) * k, z0 - 0.004)); n = out(x).lerp(V((0, 1, 0)), k); inn = float(IN(min(max(x, 0.3), 3.7))); t = V((max(x, 0.12), foot.y - 0.13 + 0.03 * k, G + 0.012)); i = V((max(x, 0.3), min(inn, t.y - 0.03), G + 0.012))
        rows.append([foot, foot - n * 0.02 + V((0, 0, 0.07)), foot - n * 0.055 + V((0, 0, 0.16)), foot.lerp(t, 0.82) + V((0, 0, 0.035)), t, t.lerp(i, 0.5) + V((0, 0, 0.004)), i, i - V((0, 0.018, 0.03)), i - V((0, 0.02, 0.5)), i - V((0, 0.02, 0.88))])
    for y in (1.06, 0.8, 0.5, 0.2, 0.0): foot = V((stern(y), y, 0.951)); t = V((0.13 + stern(y), min(y, 0.99), G + 0.012)); i = V((0.3, min(y, 0.86), G + 0.012)); d = V((1, 0, 0)); rows.append([foot, foot + d * 0.02 + V((0, 0, 0.07)), foot + d * 0.055 + V((0, 0, 0.16)), foot.lerp(t, 0.82) + V((0, 0, 0.035)), t, t.lerp(i, 0.5) + V((0, 0, 0.004)), i, i + V((0.018, 0, -0.03)), i + V((0.02, 0, -0.5)), i + V((0.02, 0, -0.88))])
    for q in (1, -1): m.sheet([[flip(p, q) for p in r] for r in rows], 'white')
    m.sheet([[(x, float(IN(min(max(x, 0.3), 3.7))) * k, F) for k in np.linspace(-1, 1, 7)] for x in np.linspace(0.3, 3.95, 14)], 'sole')

FOOT = [(5.95, 1.0), (6.5, 0.9), (7.1, 0.785), (7.55, 0.705), (7.72, 0.645), (7.785, 0.5), (7.8, 0.25), (7.805, 0.0)]; SHOULDER = [(5.95, 0.93, 1.63), (6.5, 0.83, 1.625), (7.1, 0.715, 1.61), (7.42, 0.65, 1.6), (7.55, 0.585, 1.6), (7.61, 0.45, 1.615), (7.63, 0.22, 1.625), (7.635, 0.0, 1.63)]
CROWN = lambda x: float(np.interp(x, [6.0, 7.0, 7.7], [1.755, 1.735, 1.7]))
def fore(m):  # her fore cabin, its ports and hatch, and the decks
    n = np.arange(8); a, b = Curve(n, SHOULDER), Curve(n, FOOT); ts = [*np.linspace(0, 3, 13), *np.linspace(3.15, 7, 24)]; ts = [(t, 1) for t in ts] + [(t, -1) for t in ts[-2::-1]]
    def P(t, q, h, o=0.0):  # h: 0 her deck, 1 the shoulder of the roof
        s, f = V(a(t)), V((*b(t), 0)); f.z = DK(f.x, f.y) - 0.01; p = f.lerp(s, h); d = V((*(b(min(7, t + 0.02)) - b(max(0, t - 0.02))), 0)).normalized(); return flip(p + V((-d.y, d.x, 0)) * -o * -1, q)
    def roof(t, q, g): s = V(a(t)); k = g * 0.16 / max(0.3, V((s.x - 5.9, s.y)).length if s.y < 0.3 else s.y); y = s.y * (1 - k); x = s.x - (0.16 * g if t > 4.5 else 0.16 * g * max(0, t - 3) / 1.5); c = CROWN(x) - 0.06 * (y / 0.95) ** 2; return flip((x, y, s.z + (c - s.z) * math.sin(g * math.pi / 2)), q)
    m.sheet([[P(t, q, h) for h in (0, 0.3, 0.6, 0.9)] + [V(P(t, q, 1)) + V((0, 0, 0.0))] + [roof(t, q, g) for g in (0.25, 0.5, 0.75, 1)] for t, q in ts], 'white')
    rim = [roof(t, q, 1) for t, q in ts]; half = rim[:len(rim) // 2 + 1]; m.sheet([[(p.x, p.y * k, CROWN(p.x) - 0.06 * (p.y * k / 0.95) ** 2) for k in np.linspace(1, -1, 13)] for p in half], 'white')
    m.sheet([[(x, y, CROWN(5.95) - 0.06 * (y / 0.95) ** 2) for y in np.linspace(-0.9, 0.9, 9)] for x in (5.6, 6.0)], 'white')
    for q in (1, -1):
        turn = lambda c: c if q < 0 else [c[1], c[0], c[3], c[2]]
        def p(x, z): t = float(np.interp(x, a(np.linspace(0, 4, 300))[:, 0], np.linspace(0, 4, 300))); lo, hi = P(t, q, 0).z, P(t, q, 1).z; return P(t, q, (z - lo) / (hi - lo), 0.004)
        for x0, x1, z0, z1, z2, z3 in ((5.95, 6.5, 1.3, 1.335, 1.495, 1.485), (6.62, 7.46, 1.35, 1.4, 1.52, 1.5)): frame(m, turn([p(x0, z0), p(x1, z1), p(x1 - 0.02, z2), p(x0, z3)]), 0.045, mat='white')
        m.turned([(0, 0.085), (0.012, 0.085), (0.02, 0.06), (0.035, 0.06), (0.04, 0.075), (0.055, 0.06), (0.062, 0)], (6.45, q * 0.66, CROWN(6.45) - 0.035), (0, 0, 1), 'white', 24)
        m.sheet([[flip((x, y, DK(x, y)), q) for y in np.linspace(WS(x, 1.1) - 0.04 if x < 5.95 else float(np.interp(x, [k[0] for k in FOOT[:4]], [k[1] for k in FOOT[:4]])) - 0.05, edge(x).y - 0.09, 4)] for x in np.linspace(3.0, 7.55, 30)], 'white')
        # blue tread laid on the side decks in lengths, white between
        for x0, x1 in ((3.95, 4.72), (4.8, 5.6), (5.68, 6.45), (6.53, 7.3)): m.sheet([[flip((x, y, DK(x, y) + 0.004), q) for y in np.linspace((WS(x, 1.1) if x < 5.95 else float(np.interp(x, [k[0] for k in FOOT[:4]], [k[1] for k in FOOT[:4]]))) + 0.04, edge(x).y - 0.15, 4)] for x in np.linspace(x0, x1, 8)], 'tread')
        m.sheet([[flip((x, y, DK(x, y) + 0.004), q) for y in np.linspace(max(0.05 if x > 7.86 else 0.74, 0.0), edge(x).y - 0.15, 5)] for x in [7.38, 7.5, 7.7, 7.86, 7.861, 8.1, 8.3, 8.5]], 'tread')
    m.sheet([[(x, (edge(x).y - 0.09) * k, DK(x, edge(x).y * k)) for k in np.linspace(-1, 1, 11)] for x in np.linspace(7.5, END - 0.1, 24)], 'white')
    z = lambda x, y: CROWN(x) - 0.06 * (y / 0.95) ** 2; m.sheet([[(x, y, z(x, y) + 0.012) for y in np.linspace(-0.29, 0.29, 5)] for x in np.linspace(7.02, 7.48, 5)], 'dark', 0.02)
    for i in range(9): y = -0.26 + 0.065 * i; m.beam((7.03, y, z(7.03, y) + 0.034), (7.47, y, z(7.47, y) + 0.034), 0.035, 0.016, 'black')
    s = lambda h: (V(a(7.0)).lerp(V((7.805, 0, DK(7.8))), 1 - h)); m.title([('CRUSADER', 0, 1)], s(0.4) + V((0.004, 0.01, 0)), (0, 1, 0), (-0.55, 0, 0.83), 0.235, 'ink', BOLD, 1.2, lay=(1, 0, 0.25))
    # the stemhead: a galvanised channel with its roller, a samson post, and a warp thrown down on the deck
    for y in (-0.06, 0.06): m.slab([(8.98, y, 1.47), (9.3, y, 1.49), (9.43, y, 1.56), (9.45, y, 1.66), (9.38, y, 1.67), (9.02, y, 1.56)], (0, 0.01 if y > 0 else -0.01, 0), 'weather', 0.004)
    m.slab([(8.98, -0.06, 1.49), (9.36, -0.06, 1.51), (9.36, 0.06, 1.51), (8.98, 0.06, 1.49)], (0, 0, 0.012), 'weather', 0.003); m.turned([(-0.055, 0.045), (0, 0.032), (0.055, 0.045)], (9.4, 0, 1.6), (0, 1, 0), 'dark', 16)
    m.turned([(0, 0.075), (0.012, 0.075), (0.016, 0.048), (0.17, 0.048), (0.18, 0.055), (0.2, 0.05), (0.205, 0)], (8.64, 0, DK(8.64) - 0.01), (0, 0, 1), 'weather', 20); m.tube([(8.64, -0.12, DK(8.64) + 0.11), (8.64, 0.12, DK(8.64) + 0.11)], 0.012, 'steel', 10)
    for r, c, k in ((0.2, (8.17, 0.05), 6), (0.15, (8.2, -0.25), 6), (0.1, (8.14, 0.02), 5), (0.17, (8.1, 0.33), 5)): coil(m, V((*c, DK(8.17) + 0.015)), r, k, (0.06 * k - 0.3, 0.05, 1), 0.7)
    m.tube([(8.64 + 0.06 * math.cos(t), 0.06 * math.sin(t), DK(8.6) + 0.05 + t * 0.004) for t in np.linspace(0, 12, 50)] + [(8.5, 0.12, DK(8.5) + 0.03), (8.35, 0.02, DK(8.3) + 0.02), (8.3, 0.1, DK(8.3) + 0.02)], 0.012, 'rope', 7)

RT = lambda x, y: 2.29 + 0.075 * (1 - min(1, abs(y) / 1.0) ** 2) - 0.03 * soft(x, 5.4, 5.8)
def house(m):
    top_ = [(3.61, 0.98), (4.2, 0.985), (5.0, 0.945), (5.5, 0.9), (5.68, 0.84), (5.77, 0.6), (5.81, 0.3), (5.82, 0.0)]
    for q in (1, -1):
        P = lambda x, z, o=0.0: flip((x, WS(x, z) + o, z), q); turn = lambda c: c if q < 0 else [c[1], c[0], c[3], c[2]]; aft = lambda z: float(np.interp(z, [F, 1.21, 2.15, 2.3], [3.6, 3.61, 3.89, 3.93])); fr = lambda z: 5.97 - 0.31 * (z - 1.6) / 0.67
        m.sheet([[P(aft(z) + (5.97 - aft(z)) * u, z) for z in (F, 0.95, 1.2, 1.4, 1.6)] for u in np.linspace(0, 1, 16)], 'white'); m.sheet([[P(aft(z) + (5.97 - aft(z)) * u, z, -0.035) for z in (F, 1.0, 1.6)] for u in (0, 1)], 'inside')
        wall(m, turn([P(aft(1.6), 1.6), P(5.97, 1.6), P(fr(2.27), 2.27), P(aft(2.27), 2.27)]), turn([P(4.12, 1.69), P(5.8, 1.69), P(5.5, 2.14), P(4.22, 2.14)]), r=0.07, thick=0.03)
        n = V((0, q, 0.13)).normalized(); [m.beam(P(x, 1.68, 0.003), P(x, 2.15, 0.003), 0.04 if x < 5 else 0.055, 0.03, 'white', n) for x in (4.83, 5.43)]; m.beam(P(4.15, 1.675, 0.012), P(5.8, 1.675, 0.012), 0.02, 0.02, 'white', n)
        m.sheet([[P(aft(z), z, o) for o in (0, -0.035)] for z in np.linspace(F, 2.27, 9)], 'white')
        w = lambda t, x0, x1, z, h: m.title([(t, 0, 1)], P((x0 + x1) / 2, z, 0.004), (-q, 0, 0), (0, -q * 0.13, 1), h, 'ink', BOLD, x1 - x0, lay=(0, q, 0)); w('CRUSADER', 4.4, 5.27, 1.44, 0.095); w('DAILY BOAT TRIPS', 4.38, 5.3, 1.34, 0.06)
        # a handrail by the step up from her well
        m.rail([P(3.99, 2.17, 0.0), P(3.99, 2.17, 0.045), P(3.99, 1.88, 0.045), P(3.99, 1.88, 0.0)], 0.01, 0.03, 'steel')
        # the windscreen: a pane each side, raked and turned back
        A, B, C, D = V((5.97, WS(5.97, 1.6), 1.6)), V((6.15, 0.35, 1.7)), V((5.79, 0.33, 2.33)), V((fr(2.27), WS(fr(2.27), 2.27), 2.27)); g = [V((6.0, 0.83, 1.8)), V((6.09, 0.42, 1.8)), V((5.83, 0.4, 2.225)), V((5.72, 0.8, 2.2))]
        c = [flip(p, q) for p in (A, B, C, D)]; h = [flip(p, q) for p in g]; wall(m, c if q > 0 else [c[1], c[0], c[3], c[2]], h if q > 0 else [h[1], h[0], h[3], h[2]], r=0.06, thick=0.03)
        m.tube([c[0], c[3]], 0.02, 'white', 10); m.tube([c[1], c[2]], 0.02, 'white', 10); a = flip((5.86, 0.62, 2.24), q); b = flip((5.98, 0.5, 2.0), q); m.tube([a, b], 0.006, 'black', 6); d = b - a; m.beam(a.lerp(b, 0.55) + V((0.01, 0, 0)), a.lerp(b, 1.5) + V((0.015, 0, 0)), 0.012, 0.012, 'black')
        m.rail([flip((3.75, 0.9, RT(3.75, 0.9)), q), flip((3.72, 0.91, 2.42), q), flip((5.3, 0.86, 2.415), q), flip((5.36, 0.85, RT(5.36, 0.85)), q)], 0.0125, 0.05, 'steel'); [m.tube([flip((x, 0.9 - 0.02 * (x - 4), RT(x, 0.9)), q), flip((x, 0.9 - 0.02 * (x - 4), 2.415), q)], 0.01, 'steel', 8) for x in (4.27, 4.8)]
    b, c = V((6.15, 0.35, 1.7)), V((5.79, 0.33, 2.33)); g = [(6.055, -0.27, 1.865), (6.055, 0.27, 1.865), (5.835, 0.255, 2.25), (5.835, -0.255, 2.25)]; wall(m, [flip(b, -1), b, c, flip(c, -1)], g, r=0.06, thick=0.03); o = V((0.035, 0, 0.02))  # the middle one is hinged at its top, in a frame of its own
    G4 = [V(p) + o for p in g]; n = (G4[1] - G4[0]).cross(G4[3] - G4[0]).normalized(); ring = ringed(m, G4, 0.06, n); cl = lambda e: e + e[:1]; m.sheet([cl(ring(i, j)) for i, j in ((-0.01, -0.03), (-0.01, 0.0), (0.005, 0.008), (0.035, 0.004), (0.04, -0.04))], 'white'); m.sheet([cl(ring(i, j)) for i, j in ((0.03, -0.012), (0.045, -0.012), (0.045, -0.05))], 'black'); [m.beam((5.8, y - 0.03, 2.3), (5.8, y + 0.03, 2.3), 0.04, 0.025, 'steel') for y in (-0.16, 0.16)]
    m.sheet([[(x, y * j, RT(x, y * j) - 0.001) for j in np.linspace(-1, 1, 15)] for x, y in top_], 'white'); m.sheet([[(x, y * j, RT(x, y * j) - 0.05) for j in np.linspace(-1, 1, 15)] for x, y in top_], 'white')
    loop = [(x, y) for x, y in top_] + [(x, -y) for x, y in top_[-2::-1]] + [(3.61, y) for y in (-0.6, -0.3, 0, 0.3, 0.6, 0.98)]; m.sheet([[(x, y, RT(x, y) - k) for k in (0.05, 0.025, 0.0)] for x, y in loop], 'white'); m.slab([(x, -0.965, z) for x, z in ((3.612, 2.27), (3.63, 2.235), (3.9, 2.12), (4.0, 2.12), (4.0, 2.27))], (0, 1.93, 0), 'white', 0.008); m.sheet([[(3.616, y, z) for z in (RT(3.61, y) - 0.03, 2.24)] for y in np.linspace(-0.96, 0.96, 13)], 'white', 0.012)
    # inside her, closed aft by a bulkhead with a window each side of a doorway
    m.sheet([[(x, y, F + 0.002) for y in (-1.2, 1.2)] for x in (3.6, 5.95)], 'sole'); m.sheet([[(5.93, y, z) for y in (-0.98, 0.98)] for z in (F, 1.66)], 'inside'); m.sheet([[(x, y, 1.66) for y in (-0.93, 0.93)] for x in (5.7, 6.1)], 'dark')
    X = 3.91
    for y0, y1 in ((0.27, 1.02), (-1.02, -0.33)): wall(m, [(X, y1, 1.35), (X, y0, 1.35), (X, y0, 2.26), (X, min(1, max(-1, y1 * 0.93)), 2.26)], [(X, y1 - 0.12 if y1 > 0 else y1 - 0.08, 1.5), (X, y0 + (0.08 if y1 > 0 else 0.14), 1.5), (X, y0 + (0.08 if y1 > 0 else 0.16), 2.12), (X, y1 - (0.15 if y1 > 0 else 0.08), 2.12)], r=0.06, thick=0.03); m.sheet([[(X, y, z) for y in (y0, y1)] for z in (F, 1.35)], 'white', 0.03, smooth=False)
    m.sheet([[(X, y, z) for y in (-0.33, 0.27)] for z in (2.12, 2.3)], 'white', 0.03, smooth=False)
    m.box((4.05, 5.75), (-1.0, -0.45), (F, 0.8), 'inside', 0.03); m.box((4.05, 5.75), (-0.98, -0.47), (0.8, 0.9), 'navy', 0.04); m.box((5.45, 5.92), (0.2, 0.95), (F, 1.45), 'timber', 0.03); m.box((5.5, 5.8), (0.3, 0.85), (1.45, 1.5), 'dark', 0.02)
    c = V((5.38, 0.6, 1.33)); m.tube([c + V((0.05 * math.cos(t), 0.2 * math.sin(t), 0.2 * math.cos(t))) for t in np.linspace(0, 2 * math.pi, 30)], 0.013, 'black', 8); [m.tube([c, c + V((0.05 * math.cos(t), 0.2 * math.sin(t), 0.2 * math.cos(t)))], 0.008, 'steel', 6) for t in (0, 2.1, 4.2)]; m.tube([c, c + V((0.1, 0, -0.03))], 0.025, 'steel', 8)
    m.turned([(0, 0.06), (0.4, 0.03), (0.42, 0.18), (0.5, 0.18), (0.52, 0)], (4.8, 0.6, F), (0, 0, 1), 'navy', 20)

def aloft(m):  # what stands on her roof
    b = V((5.55, 0.0, 2.33)); m.turned([(0, 0.13), (0.02, 0.125), (0.09, 0.08), (0.24, 0.075), (0.285, 0.12), (0.3, 0.13)], b, (0, 0, 1), 'white', 30); m.turned([(0.28, 0.1), (0.3, 0.16), (0.37, 0.25), (0.405, 0.285)], b, (0, 0, 1), 'sky', 36); m.turned([(0.4, 0.285), (0.405, 0.302), (0.44, 0.305), (0.59, 0.292), (0.62, 0.282), (0.632, 0.25), (0.64, 0)], b, (0, 0, 1), 'white', 40)
    foot, top_ = V((5.12, 0.02, 2.35)), V((4.47, 0.02, 3.45)); m.tube([foot, top_], [0.05, 0.036], 'white', 14); m.box((5.03, 5.21), (-0.07, 0.11), (2.34, 2.4), 'frame', 0.01)  # the mast leans aft; a white fender is stowed behind it, and a stay like a ladder runs down before it
    m.box((4.4, 4.56), (-0.04, 0.08), (3.43, 3.46), 'frame', 0.005); m.turned([(0, 0.022), (0.08, 0.022), (0.1, 0.045), (0.15, 0.052), (0.175, 0.04), (0.185, 0)], (4.47, 0.0, 3.45), (0, 0, 1), 'white', 20); m.tube([(4.47, 0.1, 3.4), (4.33, 0.1, 3.42)], 0.012, 'frame', 8)
    for y in (-0.13, 0.0): m.rail([(4.66, y, 3.2), (4.8, y, 3.22), (5.27, y, 2.64), (5.17, y, 2.53), (5.0, y, 2.51)], 0.013, 0.08, 'white')
    for k in np.linspace(0.05, 0.95, 7): p = V((4.8, 0, 3.22)).lerp(V((5.27, 0, 2.64)), k); m.tube([p + V((0, -0.13, 0)), p], 0.01, 'white', 8)
    m.box((4.86, 4.96), (-0.12, -0.02), (3.06, 3.18), 'dark', 0.012); m.box((4.4, 4.62), (-0.1, -0.06), (3.2, 3.23), 'frame', 0.004)
    m.turned([(-0.32, 0.02), (-0.31, 0.045), (-0.27, 0.05), (-0.24, 0.095), (-0.19, 0.115), (0.19, 0.115), (0.24, 0.095), (0.27, 0.05), (0.31, 0.045), (0.32, 0.02)], (4.67, 0.12, 2.82), (-0.36, 0, 0.93), 'white', 24)
    m.tube([(4.98, 0.4, 2.33), (4.94, 0.4, 2.5)], 0.02, 'white', 10); m.tube([(4.94, 0.4, 2.5), (4.5, 0.5, 4.02)], [0.013, 0.006], 'white', 8); m.tube([(4.8, -0.21, 2.36), (4.8, -0.2, 3.52)], [0.008, 0.003], 'dark', 6)
    ensign(m, V((4.32, 0.36, 2.35)), (-0.12, 0, 0.74), (0.46, 0.25), (-0.9, -0.12, -0.3)); m.turned([(0, 0.02), (0.1, 0.022), (0.17, 0.035), (0.2, 0.055), (0.202, 0.05), (0.15, 0.02), (0.15, 0)], (5.18, 0.13, 2.41), (1, 0.1, 0.05), 'rust', 18)  # her flag, flying in July 2010 and April 2011, and a horn
    for q in (1, -1): z = RT(5.45, 0.65); m.box((5.36, 5.5), sorted((q * 0.58, q * 0.72)), (z + 0.01, z + 0.15), 'rust', 0.015); m.turned([(0, 0.055), (0.03, 0.06), (0.035, 0.05), (0.03, 0)], (5.5, q * 0.65, z + 0.08), (1, 0, 0), 'dark', 18)
    lifebuoy(m, (4.68, -0.55, 2.42), 0.3); lifebuoy(m, (4.67, -0.56, 2.52), 1.2); lifebuoy(m, (4.68, 0.62, 2.42), 0.8); coil(m, V((4.0, -0.4, RT(4, 0.4) + 0.01)), 0.13, 4, (0, 0, 1), 0.8, 'line')

def ball(m, p, r, mat, up=(0, 0, 1), rope=None):  # a round buoy fender: a blue neck with an eye in it
    m.turned([(-r, 0)] + [(-r * math.cos(t), r * math.sin(t)) for t in np.linspace(0.15, 2.45, 15)], p, up, mat, 30); u = V(up).normalized(); m.turned([(r * 0.74, r * 0.68), (r * 0.9, r * 0.52), (r * 1.1, r * 0.3), (r * 1.3, r * 0.2), (r * 1.42, r * 0.12), (r * 1.44, 0)], p, up, 'navy', 24)
    if rope: m.tube([V(p) + u * r * 1.4, *[V(k) for k in rope]], 0.007, 'line', 6)

def rails(m):
    H = Curve(*zip((4.44, 1.71), (4.86, 1.75), (5.86, 1.82), (6.66, 1.92), (7.5, 2.03), (8.8, 2.17), (9.5, 2.23))); LOW = Curve(*zip((4.3, 1.39), (5.86, 1.52), (6.94, 1.63), (7.4, 1.69), (8.75, 1.84), (9.4, 1.9)))
    Y = Curve(*zip((4.3, 1.36), (5.9, 1.34), (6.7, 1.25), (7.5, 1.06), (8.2, 0.84), (8.9, 0.56), (9.2, 0.32), (9.5, 0.2)))
    for q in (1, -1):
        f = lambda p: flip(p, q); xs = np.linspace(4.5, 9.32, 30); m.rail([f((4.18, edge(4.18).y - 0.05, DK(4.18) + 0.01)), f((4.42, Y(4.42), 1.68))] + [f((x, Y(x), H(x))) for x in xs] + [f((9.46, 0.2, 2.22)), f((9.48, 0.1, 2.22)), f((9.48, -0.004, 2.22))], 0.0135, 0.09, 'steel')
        m.tube([f((x, Y(x) + 0.01, LOW(x))) for x in np.linspace(4.31, 8.72, 30)], 0.009, 'steel', 8)
        for x0, x1 in ((5.7, 5.96), (7.21, 7.53), (8.65, 8.95)): b = V((x0, edge(x0).y - 0.06, float(RIM(x0)) + 0.07)); m.tube([f(b), f((x1, Y(x1), H(x1)))], 0.0135, 'steel', 8); m.box((x0 - 0.035, x0 + 0.035), sorted((q * (b.y - 0.03), q * (b.y + 0.03))), (b.z - 0.005, b.z + 0.03), 'steel', 0.006)
        # the rail along her coaming with its blue canvas, and her name on it
        y = lambda x: edge(x).y - 0.16; pts = [f((x, y(x), 1.455)) for x in np.linspace(0.6, 2.84, 12)]; m.rail([f((0.52, y(0.52), G))] + pts + [f((2.92, y(2.92), G))], 0.0125, 0.06, 'steel'); [m.tube([f((x, y(x), G)), f((x, y(x), 1.455))], 0.01, 'steel', 8) for x in (1.12, 1.73, 2.33)]
        c = lambda x, z: f((x, y(x) + 0.018 + 0.006 * math.sin(x * 5 + z * 9) * (1.45 - z) * 4, z)); zt = lambda x: 1.45 - 0.05 * max(0, 1 - (x - 0.54) / 0.05) - 0.06 * max(0, 1 - (2.9 - x) / 0.07); m.sheet([[c(x, 1.185 + (zt(x) - 1.185) * k) for k in np.linspace(0, 1, 6)] for x in np.linspace(0.54, 2.9, 50)], 'canvas', 0.004)
        for x in np.linspace(0.68, 2.76, 13): p = V(f((x, y(x), 1.455))); m.tube([p + V((0, q * 0.022, -0.03)), p + V((0, q * 0.012, 0.014)), p + V((0, -q * 0.014, 0)), p + V((0, q * 0.0, -0.03))], 0.004, 'line', 5)
        m.title([('CRUSADER', 0, 1)], c(1.705, 1.222), (-q, 0, 0), (0, 0, 1), 0.195, 'letter', BOLD, 1.53, lay=(0, q, 0))
        for x in (3.05, 0.12):  # posts on her quarters, a cleat by the step
            p = V(f((x, y(3.0) - 0.0 if x > 1 else 0.92, G)))
            if x < 1: m.box((p.x - 0.05, p.x + 0.05), (p.y - 0.05, p.y + 0.05), (G, G + 0.02), 'steel', 0.004); m.turned([(0, 0.03), (0.12, 0.03), (0.13, 0.036), (0.145, 0.03), (0.15, 0)], p, (0, 0, 1), 'steel', 18); m.tube([p + V((0, -0.08, 0.08)), p + V((0, 0.08, 0.08))], 0.009, 'steel', 8)
            else: m.tube([p + V((-0.13, 0, 0.07)), p + V((0.13, 0, 0.07))], [0.012, 0.012], 'steel', 8); [m.tube([p + V((k, 0, 0)), p + V((k, 0, 0.07))], 0.014, 'steel', 8) for k in (-0.04, 0.04)]
        ball(m, f((0.52, edge(0.52).y + 0.17, 0.66)), 0.135, 'white', (0, 0, 1), [f((0.52, edge(0.52).y + 0.09, 1.0)), f((0.5, edge(0.5).y - 0.05, 1.17)), f((0.52, y(0.52), 1.22))]); ball(m, f((4.03, edge(4.03).y + 0.165, 0.64)), 0.135, 'white', (0, 0, 1), [f((4.03, edge(4.03).y + 0.08, 1.0)), f((4.0, edge(4).y - 0.04, 1.08)), f((4.18, edge(4.18).y - 0.05, 1.12))])
        ball(m, f((5.42, 1.22, 1.415)), 0.185, 'orange2', (0.1, 0, 1), [f((5.48, Y(5.48), H(5.48)))]); ball(m, f((6.72, 1.12, 1.46)), 0.225, 'pink', (0.55, 0, 0.8), [f((7.1, Y(7.1), 1.66))])
    m.rail([(0.14, -0.82, G), (0.12, -0.8, 1.52), (0.12, 0.0, 1.545), (0.12, 0.8, 1.52), (0.14, 0.82, G)], 0.0125, 0.12, 'steel'); [m.tube([(0.13, y, G), (0.12, y, 1.535)], 0.01, 'steel', 8) for y in (-0.3, 0.3)]

def well(m):  # slatted benches round her after deck, and the engine's box
    B = F + 0.46; IN = lambda x: float(np.interp(x, [0.4, 0.75, 1.75, 2.75, 3.2], [0.9, 0.95, 1.08, 1.17, 1.17]))
    for q in (1, -1):
        for i in range(5): m.sheet([[flip((x, IN(x) - 0.04 - 0.085 * i - k, B), q) for k in (0, 0.07)] for x in np.linspace(0.45, 3.0, 9)], 'slat', 0.022, smooth=False)
        for x in (0.95, 1.95, 2.9): m.box((x - 0.02, x + 0.02), sorted((q * (IN(x) - 0.4), q * (IN(x) - 0.02))), (B - 0.06, B - 0.012), 'slat', 0.004); m.box((x - 0.02, x + 0.02), sorted((q * (IN(x) - 0.4), q * (IN(x) - 0.36))), (F, B - 0.02), 'slat', 0.004)
    for i in range(5): m.box((0.34 + 0.085 * i, 0.41 + 0.085 * i), (-0.48, 0.48), (B - 0.02, B + 0.002), 'slat', 0.004)
    m.box((2.35, 3.88), (-0.42, 0.42), (F, F + 0.5), 'white', 0.05); m.box((2.33, 3.9), (-0.44, 0.44), (F + 0.44, F + 0.52), 'tread', 0.02); m.box((0.62, 0.98), (-0.18, 0.18), (F, F + 0.012), 'white', 0.01)

def crusader():
    m = Vessel('crusader'); hull(m); house(m); fore(m); aloft(m); rails(m); well(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; m.bend(0, lambda p: p - V((0, 0, SUNK)))
    hi, lo = (lambda p: p.z + SUNK - 0.15 - 0.06 * max(0, p.x - 4.8) - 0.0125 * max(0, 4.8 - p.x)), (lambda p: p.z + SUNK - 0.15 - 0.034 * max(0, p.x - 4.8) - 0.0125 * max(0, 4.8 - p.x)); m.cut('hull', hi, lo)
    def body(p):  # dark blue, a white line that widens to the bow, brighter blue below
        a, b, c = g((0.006, 0.014, 0.075), 0.25, 0.12, 0.05, (0.2, 0.22, 0.25), 0.22)(p), g((0.7, 0.72, 0.71), 0.4, 0.2, 0.05, (0.3, 0.25, 0.2), 0.35)(p), g((0.008, 0.075, 0.36), 0.4, 0.5, 0.2, (0.05, 0.05, 0.04), 0.7)(p); x, z = p.sep[0], p.sep[2]; fwd, aft = p.m('MAXIMUM', p.m('SUBTRACT', x, 4.8), 0.0), p.m('MAXIMUM', p.m('SUBTRACT', 4.8, x), 0.0)
        base = p.m('ADD', 0.15 - SUNK, p.m('MULTIPLY', aft, 0.0125)); u, v = [p.ramp(p.m('SUBTRACT', z, p.m('ADD', base, p.m('MULTIPLY', fwd, k))), -0.004, 0.004) for k in (0.034, 0.06)]; return p.mix(v, p.mix(u, c[0], b[0]), a[0]), p.lerp(v, p.lerp(u, c[1], b[1]), a[1]), 0.0, p.lerp(v, p.lerp(u, c[3], b[3]), a[3])
    mat = lambda c: (lambda p: p.worn(p.mix(p.m('MULTIPLY', p.ramp(p.noise(3, 8, 0.7), 0.45, 0.8), 0.35), c, tuple(k * 1.3 for k in c)), 0.85, p.m('MULTIPLY', p.noise(220, 2), 0.0012), (0.5, 0.5, 0.46), much=0.12)); lineof = lambda c: (lambda p: (p.mix(p.noise(30, 3), c, tuple(k * 0.6 for k in c)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003)))
    rubber = lambda c: g(c, 0.3, 0.4, 0.06, (0.3, 0.2, 0.2), 0.5)
    return m.done({'hull': body, 'white': g((0.76, 0.77, 0.75), 0.35, 0.15, 0.03, (0.45, 0.4, 0.33), 0.28), 'inside': flat((0.5, 0.49, 0.45), 0.6), 'tread': mat((0.2, 0.36, 0.5)), 'sole': mat((0.32, 0.33, 0.32)), 'black': flat((0.022, 0.02, 0.02), 0.55), 'dark': flat((0.025, 0.027, 0.03), 0.5), 'frame': flat((0.55, 0.56, 0.56), 0.35, 0.3), 'steel': L.steel, 'bronze': flat((0.35, 0.2, 0.07), 0.4, 0.8),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.02, 0.018, 0.016), (0.055, 0.05, 0.045)), 0.05, 0.0, 0.0), 'sky': flat((0.05, 0.27, 0.55), 0.35), 'letter': flat((0.78, 0.79, 0.77), 0.4), 'marks': flat((0.7, 0.7, 0.67), 0.7), 'ink': flat((0.03, 0.05, 0.27), 0.35), 'canvas': L.cloth((0.022, 0.026, 0.14)), 'navy': flat((0.012, 0.018, 0.09), 0.5), 'red': flat((0.45, 0.012, 0.01), 0.7), 'orange2': rubber((0.72, 0.03, 0.03)), 'pink': rubber((0.75, 0.2, 0.22)),
        'orange': g((0.62, 0.12, 0.04), 0.3, 0.5, 0.1, rough=0.55), 'tape': flat((0.6, 0.58, 0.55), 0.5), 'line': lineof((0.45, 0.42, 0.35)), 'rope': lineof((0.36, 0.33, 0.25)), 'timber': g((0.17, 0.07, 0.025), 0.3, 0.3, 0.12, (0.2, 0.12, 0.07), 0.35), 'slat': lambda p: p.worn(p.mix(p.noise(6, 8, 0.7, (0.12, 1, 1)), (0.2, 0.12, 0.06), (0.36, 0.25, 0.14)), 0.7, p.m('MULTIPLY', p.noise(30, 6, 0.7, (0.1, 1, 1)), 0.002), (0.35, 0.32, 0.27), much=0.3),
        'rust': lambda p: p.worn(p.mix(p.noise(20, 8, 0.7), (0.16, 0.045, 0.015), (0.3, 0.1, 0.04)), 0.85, p.m('MULTIPLY', p.noise(60, 5), 0.002), (0.1, 0.05, 0.03), much=0.3), 'weather': lambda p: p.worn(p.mix(p.noise(14, 8, 0.7), (0.2, 0.2, 0.19), (0.34, 0.33, 0.3)), 0.7, p.m('MULTIPLY', p.noise(60, 6), 0.0015), (0.2, 0.09, 0.04), much=0.35)})

# where each photograph was taken from (eye, a point it looks at, log of the focal length, centre and tilt, in its own pixels), and the part of it drawn
SHOTS = (('A', (8.0176, -31.9941, 3.2058, 4.2028, 0.918, 1.1406, 8.1147, 546.0, 409.5, -0.0203), (40, 90, 1092, 570)), ('B', (14.5104, 2.7805, 2.7888, 7.1732, -1.0262, 1.4033, 7.0082, 546.0, 409.5, 0.0649), (440, 60, 1020, 690)), ('C', (13.4058, 4.2909, 2.7299, 7.0, 0.9893, 2.064, 7.569, 614, 409.5, 0.0381), (0, 0, 1228, 819)), ('D', (35.666, 13.4961, 2.2523, 7.0, 0.6771, 1.7018, 8.7666, 640, 480, 0.0222), (200, 40, 1240, 840)))
if __name__ == '__main__':
    o = crusader(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, 'crusader')
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (4.7, -20, 3), (4.7, 0, 1.4), 50), ('port', (15, 10, 4.5), (5, 0, 1.3), 45), ('aft', (-6, 5, 4.2), (3.5, 0, 1.2), 42), ('nose', (14, -5, 3.8), (8, 0, 1.4), 45), ('well', (-1.5, 1.5, 3.6), (3, 0, 0.8), 28)):
            if n in sys.argv: picture(o, f'/tmp/s/crusader_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-4.7, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
