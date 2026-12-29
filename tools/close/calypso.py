# Calypso II, which takes a dozen people round the islands from St Mary's quay: a Mitchell 31 Mk III. The hull is Crusader's, which is a Mk II of the same mould (crusader.py, from the maker's scale drawing); the longer house, its windows and
# the fore cabin are measured here. Four photographs were solved together: Calypso II at a quay on 14 August 2015 (mummytravels.com/calypso-boat-trip-around-the-isles-of-scilly) and off Bryher on 8 May 2013 (flickr.com 10823083133), with the lenses
# their own data gives, and both sides of another Mk III (devalk.nl 501663). Corners of the house agree to 1 or 2 cm. Her after end, which neither photograph of her shows, follows the other boat: a wooden bulkhead with a door between two windows.
# Judged: inside her, under water, her stern, and her port side, which is the starboard one turned over. The small print under her name on the house, a telephone number, is left off.
# x runs from the stern to the bow, y to port. Everything is set out from the drawing's waterline, as Crusader is, then let down 12 cm.
import crusader as C
from crusader import *
OUT = [(2.76, 1.093, 2.43), (3.365, 1.162, 1.762), (3.48, 1.11, 2.273), (5.355, 1.067, 2.269), (5.678, 1.099, 1.744)]
SIDE = lambda x, z: (1.165 - 0.045 * soft(x, 3.6, 5.9)) - 0.1 * (z - 1.76) - 0.05 * soft(z, 2.28, 2.45) + 0.02 * soft(1.4 - z, 0, 0.4)  # half the breadth of her house
AFT = lambda z: float(np.interp(z, [F, 1.0, 1.27, 1.7, 2.0, 2.2, 2.32, 2.4, 2.45], [2.7, 2.72, 2.773, 2.9, 2.985, 2.98, 2.9, 2.79, 2.74]))
RT = lambda x, y: 2.53 - 0.095 * min(1, abs(y) / 1.05) ** 2 - 0.05 * soft(x, 4.6, 5.75) + 0.0 * x
FOOT = [(5.5, 1.2), (6.1, 1.155), (6.6, 1.055), (7.1, 0.92), (7.6, 0.755), (7.95, 0.64), (8.1, 0.55), (8.15, 0.4), (8.17, 0.2), (8.175, 0.0)]
SHOULDER = [(5.5, 1.142, 1.72), (6.1, 1.095, 1.705), (6.6, 0.975, 1.685), (7.1, 0.835, 1.67), (7.6, 0.67, 1.66), (7.86, 0.565, 1.655), (7.95, 0.47, 1.66), (7.975, 0.34, 1.67), (7.985, 0.17, 1.68), (7.99, 0.0, 1.685)]
CROWN = lambda x, y=0.0: float(np.interp(x, [6.0, 7.0, 8.0], [1.835, 1.8, 1.755])) - 0.07 * (y / 0.95) ** 2; N = len(FOOT); SA, SB = Curve(np.arange(N), SHOULDER), Curve(np.arange(N), FOOT)

def fore(m):  # her fore cabin with its ports, hatch, grey treads and grab rails, and the decks beside it
    ts = [*np.linspace(0, 5, 20), *np.linspace(5.15, N - 1, 26)]; ts = [(t, 1) for t in ts] + [(t, -1) for t in ts[-2::-1]]
    def P(t, q, h, o=0.0): s, f = V(SA(t)), V((*SB(t), 0)); f.z = DK(f.x, f.y) - 0.01; p = f.lerp(s, h); d = V((*(SB(min(N - 1, t + 0.02)) - SB(max(0, t - 0.02))), 0)).normalized(); return flip(p + V((-d.y, d.x, 0)) * o, q)
    def roof(t, q, g):
        s = V(SA(t)); out_ = V((s.x - 6.9, s.y * 1.6)).normalized() if s.x > 7.3 else V((0, 1)); k = g * 0.07; x, y = s.x - out_.x * k, max(0.0, s.y - out_.y * k); return flip((x, y, s.z + (CROWN(x, y) - s.z) * math.sin(g * math.pi / 2)), q)
    m.sheet([[P(t, q, h) for h in (0, 0.03, 0.3, 0.6, 0.9, 1)] + [roof(t, q, g) for g in (0.25, 0.5, 0.75, 1)] for t, q in ts], 'white'); rim = [roof(t, q, 1) for t, q in ts]; half = rim[:len(rim) // 2 + 1]
    m.sheet([[(p.x, p.y * k, CROWN(p.x, p.y * k)) for k in np.linspace(1, -1, 15)] for p in half], 'white')
    top = lambda x, y, o=0.006: V((x, y, CROWN(x, y) + o)); W = lambda x: float(np.interp(x, [6, 7, 7.6, 7.9], [0.93, 0.76, 0.6, 0.47]))
    def pad(c, r=0.05, mat='tread', o=0.005):  # a tread with rounded corners laid on the cabin's roof
        c = [V((*p, 0)) for p in c]; loop = []
        for i in range(len(c)): p, a, b = c[i], (c[i - 1] - c[i]).normalized(), (c[(i + 1) % len(c)] - c[i]).normalized(); s, e = p + a * r, p + b * r; loop += [s * (1 - t) ** 2 + p * 2 * t * (1 - t) + e * t * t for t in np.linspace(0, 1, 5)]
        L_ = []
        for a, b in zip(loop, loop[1:] + loop[:1]): n = max(1, int((b - a).length / 0.09)); L_ += [a.lerp(b, k / n) for k in range(n)]
        mid = sum(loop, V((0, 0, 0))) / len(loop); m.sheet([[top(p.x, p.y, o) for p in (mid.lerp(q_, k) for k in (0, 0.35, 0.7, 1))] for q_ in L_ + L_[:1]], mat)
    for q in (1, -1):
        s = lambda c: [(x, y * q) for x, y in c]; pad(s([(6.42, 0.55), (6.3, 1.0 - 0.07), (6.9, 0.82), (7.4, 0.7), (7.36, 0.52)])); pad(s([(7.46, 0.5), (7.49, 0.68), (7.86, 0.5), (7.86, 0.43)]), 0.03)
        pad(s([(6.42, 0.0), (6.42, 0.48), (7.55, 0.42), (7.55, 0.31), (6.95, 0.33), (6.88, 0.24), (6.88, 0.0)]), 0.03)
    pad([(7.66, -0.42), (7.66, 0.42), (7.87, 0.38), (7.87, -0.38)], 0.04)
    # the hatch in its rounded frame with five bars, a vent before it
    fr = lambda k, z: [top(7.27 + (x * k), y * k, z) for x, y in rounded(0.5, 0.56, 0.09)]; cl = lambda a: a + a[:1]; m.sheet([cl(fr(k, z)) for k, z in ((1.22, 0.003), (1.18, 0.018), (1.04, 0.022), (1.03, 0.04), (0.94, 0.044), (0.93, 0.03))], 'white'); m.sheet([cl(fr(k, z)) for k, z in ((1.045, 0.024), (1.05, 0.036), (1.03, 0.041))], 'dark'); m.slab(fr(0.94, 0.03), (0, 0, 0.004), 'dark', 0)
    for y in np.linspace(-0.19, 0.19, 5): m.tube([top(7.04, y, 0.04), top(7.07, y, 0.062), top(7.48, y, 0.062), top(7.52, y, 0.04)], 0.009, 'steel', 7)
    [m.box((7.5, 7.56), (y - 0.03, y + 0.03), (CROWN(7.5) + 0.03, CROWN(7.5) + 0.055), 'steel', 0.004) for y in (-0.12, 0.12)]; m.turned([(0, 0.085), (0.02, 0.083), (0.035, 0.07), (0.04, 0.03), (0.041, 0)], top(7.76, 0, 0.0), (0, 0, 1), 'white', 28)
    for q in (1, -1):
        turn = lambda c: c if q < 0 else [c[1], c[0], c[3], c[2]]; xs = SA(np.linspace(0, N - 1, 500))[:, 0]
        def p(x, z): t = float(np.interp(x, xs[:360], np.linspace(0, N - 1, 500)[:360])); lo, hi = P(t, q, 0).z, P(t, q, 1).z; return P(t, q, (z - lo) / (hi - lo), 0.004)
        frame(m, turn([p(6.89, 1.415), p(7.66, 1.455), p(7.6, 1.55), p(6.86, 1.535)]), 0.05, mat='frame')
        frame(m, turn([p(5.57, 1.32), p(6.0, 1.335), p(5.99, 1.505), p(5.57, 1.5)]), 0.045, mat='frame')
        m.rail([top(6.38, q * 0.93, 0.0), top(6.44, q * 0.92, 0.06), top(6.88, q * 0.83, 0.06), top(7.35, q * 0.7, 0.06), top(7.8, q * 0.53, 0.06), top(7.86, q * 0.51, 0.0)], 0.0115, 0.05, 'steel'); [m.tube([top(x, q * y, 0), top(x, q * y, 0.06)], 0.01, 'steel', 7) for x, y in ((6.88, 0.83), (7.35, 0.7))]; [m.turned([(0, 0.03), (0.008, 0.03), (0.014, 0.014), (0.02, 0)], top(x, q * y, 0), (0, 0, 1), 'steel', 14) for x, y in ((6.38, 0.93), (6.88, 0.83), (7.35, 0.7), (7.86, 0.51))]
        foot = lambda x: float(np.interp(x, [k[0] for k in FOOT[:7]], [k[1] for k in FOOT[:7]])) if x > 5.6 else SIDE(x, 1.1)
        m.sheet([[flip((x, y, DK(x, y)), q) for y in np.linspace(foot(x) - 0.05, edge(x).y - 0.09, 4)] for x in np.linspace(2.75, 7.95, 36)], 'white')
        for x0, x1 in ((3.0, 3.75), (3.83, 4.6), (4.68, 5.5), (5.58, 6.35), (6.43, 7.25), (7.33, 7.98)): m.sheet([[flip((x, y, DK(x, y) + 0.004), q) for y in np.linspace(foot(x) + 0.045, edge(x).y - 0.15, 4)] for x in np.linspace(x0, x1, 8)], 'tread')
        m.sheet([[flip((x, y, DK(x, y) + 0.004), q) for y in np.linspace(max(0.05, float(np.interp(x, [7.98, 8.12, 8.2], [0.66, 0.6, 0.05]))), edge(x).y - 0.15, 5)] for x in [8.02, 8.1, 8.2, 8.3, 8.45, 8.6, 8.75, 8.85]], 'tread')
        for x in (3.35, 5.05): p_ = flip((x, edge(x).y - 0.055, float(RIM(x)) + 0.07), q); m.tube([V(p_) + V((-0.12, 0, 0.05)), V(p_) + V((0.12, 0, 0.05))], 0.012, 'steel', 8); [m.tube([V(p_) + V((k, 0, 0)), V(p_) + V((k, 0, 0.05))], 0.013, 'steel', 8) for k in (-0.04, 0.04)]
    m.sheet([[(x, (edge(x).y - 0.09) * k, DK(x, edge(x).y * k)) for k in np.linspace(-1, 1, 11)] for x in np.linspace(7.9, END - 0.1, 20)], 'white')
    face = lambda h: V(SA(N - 1)).lerp(V((8.175, 0, DK(8.17))), 1 - h); m.title([('CALYPSO II', 0, 1)], face(0.5) + V((0.004, 0.02, 0)), (0, 1, 0), (-0.55, 0, 0.83), 0.18, 'ink', BOLD, 1.0, lay=(1, 0, 0.25))
    # on her foredeck: a post, a windlass, two deck pipes, fairleads, the anchor in its roller and a second one stowed upright
    d = DK(8.6); m.turned([(0, 0.075), (0.01, 0.075), (0.014, 0.046), (0.19, 0.046), (0.2, 0.0)], (8.3, 0.06, DK(8.3) - 0.005), (0, 0, 1), 'steel', 24); m.tube([(8.3, -0.06, d + 0.09), (8.3, 0.18, d + 0.09)], 0.01, 'steel', 8)
    m.box((8.46, 8.8), (-0.2, 0.2), (d - 0.005, d + 0.012), 'white', 0.004); m.slab([(8.52, 0.1, d), (8.76, 0.1, d), (8.76, 0.1, d + 0.13), (8.71, 0.1, d + 0.19), (8.6, 0.1, d + 0.2), (8.52, 0.1, d + 0.15)], (0, -0.05, 0), 'white', 0.01); m.slab([(8.52, 0.0, d), (8.76, 0.0, d), (8.76, 0.0, d + 0.13), (8.71, 0.0, d + 0.19), (8.6, 0.0, d + 0.2), (8.52, 0.0, d + 0.15)], (0, -0.05, 0), 'white', 0.01)
    m.turned([(-0.055, 0.075), (-0.05, 0.05), (0, 0.045), (0.05, 0.05), (0.055, 0.075)], (8.64, 0.05, d + 0.1), (0, 1, 0), 'rust', 20); m.turned([(0, 0.05), (0.02, 0.048), (0.05, 0.04), (0.11, 0.045), (0.13, 0.06), (0.14, 0.06), (0.145, 0)], (8.64, -0.05, d + 0.1), (0, -1, 0), 'steel', 22); m.box((8.55, 8.73), (-0.235, -0.195), (d, d + 0.14), 'white', 0.012)
    m.tube([(8.7, 0.05, d + 0.12), (8.85, 0.03, d + 0.05), (9.0, 0.0, d + 0.09)], 0.012, 'rust', 7)
    for x, y in ((8.5, -0.24), (8.62, -0.25)): m.turned([(0, 0.05), (0.006, 0.05), (0.01, 0.03), (0.004, 0.026)], (x, y, d), (0, 0, 1), 'steel', 18); m.turned([(0.003, 0.028), (0.0031, 0)], (x, y, d), (0, 0, 1), 'dark', 14)
    for q in (1, -1): p_ = flip((8.86, edge(8.86).y - 0.19, DK(8.86)), q); a = V((0.86, -0.5 * q, 0.09)).normalized(); m.slab([V(p_) + a * k + V((0, 0, z)) for k, z in ((-0.13, 0), (0.13, 0), (0.12, 0.014), (-0.12, 0.014))], (0, 0.04, 0), 'steel', 0.004); [m.tube([V(p_) + a * k * 0.075 + V((0, 0.02, 0.01)), V(p_) + a * k * 0.085 + V((0, 0.02, 0.05)), V(p_) + a * k * 0.025 + V((0, 0.02, 0.07))], 0.012, 'steel', 8) for k in (-1, 1)]
    for y in (-0.065, 0.065): m.slab([(9.05, y, 1.49), (9.3, y, 1.49), (9.47, y, 1.5), (9.53, y, 1.56), (9.5, y, 1.64), (9.38, y, 1.66), (9.2, y, 1.57)], (0, 0.006 if y > 0 else -0.006, 0), 'steel', 0.002)
    m.slab([(9.02, -0.06, 1.5), (9.42, -0.06, 1.505), (9.42, 0.06, 1.505), (9.02, 0.06, 1.5)], (0, 0, 0.008), 'steel', 0.002); m.turned([(-0.058, 0.042), (-0.02, 0.03), (0.02, 0.03), (0.058, 0.042)], (9.46, 0, 1.56), (0, 1, 0), 'white', 18)
    m.slab([(8.78, -0.012, 1.555), (9.5, -0.012, 1.62), (9.52, -0.012, 1.65), (8.78, -0.012, 1.59)], (0, 0.024, 0), 'galv', 0.004); [m.sheet([[(9.02, 0, 1.575), (9.3, 0, 1.59), (9.45, 0, 1.6)], [(9.0, q * 0.055, 1.545), (9.22, q * 0.065, 1.545), (9.38, q * 0.03, 1.57)]], 'galv', 0.006) for q in (1, -1)]
    c = V((8.62, 0.42, DK(8.6) + 0.02)); [m.turned([(0, 0.03), (0.01, 0.022), (0.06, 0.016), (0.1, 0.02), (0.12, 0.034), (0.13, 0.03), (0.135, 0)], c + V((0, y, 0)), (0, 0, 1), 'steel', 16) for y in (-0.06, 0.06)]; m.slab([c + V((x, y, -0.012)) for x, y in ((-0.06, -0.12), (0.06, -0.12), (0.06, 0.12), (-0.06, 0.12))], (0, 0, 0.012), 'white', 0.004)
    m.beam(c + V((0, 0, 0.02)), c + V((0, 0, 0.47)), 0.022, 0.045, 'galv'); m.slab([c + V((0.0, y, z)) for y, z in ((0, 0.12), (0.045, 0.2), (0.17, 0.24), (0.21, 0.25), (0.16, 0.3), (0.03, 0.36), (-0.03, 0.36), (-0.16, 0.3), (-0.21, 0.25), (-0.17, 0.24), (-0.045, 0.2))], (0.012, 0, 0), 'galv', 0.004)
    m.tube([(8.3 + 0.055 * math.cos(t), 0.06 + 0.055 * math.sin(t), d + 0.03 + t * 0.004) for t in np.linspace(0, 12, 50)] + [(8.32, -0.1, d - 0.005), (8.2, -0.45, d - 0.02), (8.05, -0.75, d - 0.03), (7.9, -0.86, d - 0.045), (7.8, -0.84, d - 0.05), (7.95, -0.74, d - 0.035), (8.2, -0.55, d - 0.02)], 0.011, 'rope', 7)

def house(m):
    for q in (1, -1):
        P = lambda x, z, o=0.0: flip((x, SIDE(x, z) + o, z), q); turn = lambda c: c if q < 0 else [c[1], c[0], c[3], c[2]]; fr = lambda z: float(np.interp(z, [1.7, 2.45], [5.953, 5.5])); lo = 1.68; hi = 2.36
        rows = [[P(AFT(z) + (5.62 - AFT(z)) * u, z, -0.02 * soft(u, 0.93, 1)) for z in (0.95, 1.1, 1.27, 1.45, lo)] for u in np.linspace(0, 1, 20)]; m.sheet(rows, 'white'); m.sheet([[P(AFT(z) + (5.75 - AFT(z)) * u, z, -0.035) for z in (F, 1.0, lo)] for u in np.linspace(0, 1, 5)], 'inside')
        # the long side window in its pale frame, sliding panes behind two bars
        o = turn([P(AFT(lo), lo), P(fr(1.7), lo), P(fr(hi), hi), P(AFT(hi), hi)]); w = [(3.365, 1.762), (5.69, 1.744), (5.36, 2.272), (3.475, 2.275)]; wall(m, o, turn([P(x, z) for x, z in w]), r=0.07, thick=0.035, seal=0.7)
        n = V((0, q, 0.1)).normalized(); m.beam(P(4.42, 1.755, -0.004), P(4.42, 2.28, -0.004), 0.028, 0.02, 'frame', n); m.beam(P(5.285, 1.755, -0.002), P(5.285, 2.28, -0.002), 0.036, 0.026, 'frame', n)
        m.sheet([[P(x, 1.76 + (2.27 - 1.76) * k, -0.02) for k in (0, 1)] for x in (3.42, 4.42)], 'pane'); m.sheet([[P(AFT(z) + (4.0 - AFT(z)) * k, z, 0.0) for z in (hi, 2.4, 2.44)] for k in np.linspace(0, 1, 6)] + [[P(4.0 + (fr(z) - 4.0) * k, z, 0.0) for z in (hi, 2.4, 2.44)] for k in np.linspace(0.1, 1, 9)], 'white')
        m.sheet([[P(AFT(z), z, k) for k in (0, -0.05)] for z in np.linspace(0.96, 2.44, 24)], 'white')
        # her name on the side
        m.title([('CALYPSO II', 0, 1)], P(3.78, 1.46, 0.004), (-q, 0, 0), (0, -q * 0.05, 1), 0.145, 'ink', BOLD, 1.08, lay=(0, q, 0))
        # an outer pane of the windscreen, in its riveted frame, and a pair of wipers on it
        A, B, C_, D = V((5.953, SIDE(5.95, 1.7) - 0.004, 1.69)), V((6.188, 0.39, 1.8)), V((5.724, 0.37, 2.47)), V((5.511, 1.0, 2.42)); g = [V((5.867, 0.993, 1.84)), V((6.093, 0.44, 1.909)), V((5.762, 0.431, 2.398)), V((5.576, 0.95, 2.314))]; c = [flip(p, q) for p in (A, B, C_, D)]; h = [flip(p, q) for p in g]
        wall(m, c if q > 0 else [c[1], c[0], c[3], c[2]], h if q > 0 else [h[1], h[0], h[3], h[2]], r=0.05, thick=0.035, seal=0.8); m.tube([c[0], c[3]], 0.02, 'white', 10); inn = V((-0.016, 0, -0.011)); m.tube([c[1] + inn, c[2] + inn], 0.03, 'white', 14)
        n = (h[1] - h[0]).cross(h[3] - h[0]).normalized() * (1 if q > 0 else -1); ed = [h[3].lerp(h[2], 0.5) + n * 0.012 + V((0, 0, 0.055)), h[3].lerp(h[2], 0.5) + n * 0.012 + V((0, -0.06, 0.055))]; tip = h[0].lerp(h[2], 0.62) + n * 0.03 + V((0, -0.12, 0)); [m.tube([e, e + n * 0.03, tip + V((0, k, 0))], 0.0055, 'black', 6) for e, k in zip(ed, (0.012, -0.012))]; [m.turned([(0, 0.014), (0.03, 0.012), (0.035, 0)], e, n, 'dark', 10) for e in ed]
        dn = (h[0] - h[3]).normalized(); m.beam(tip - dn * 0.17 + n * -0.012, tip + dn * 0.17 + n * -0.012, 0.014, 0.014, 'black')
        ring_ = [h[i].lerp(h[(i + 1) % 4], k) for i in range(4) for k in np.linspace(0, 1, 9)[:-1]]; mid = sum(h, V((0, 0, 0))) / 4; [m.turned([(0, 0.006), (0.003, 0.004), (0.004, 0)], p + (p - mid).normalized() * 0.03 + n * 0.004, n, 'steel', 6) for p in ring_]
        r = lambda x, y: flip((x, y, RT(x, y)), q); up = V((0, 0, 0.07)); m.rail([r(2.85, 0.96), r(2.87, 0.96) + up, r(5.1, 0.92) + up, r(5.16, 0.92)], 0.0115, 0.05, 'steel'); [m.tube([r(x, 0.96 - 0.018 * (x - 2.85)), r(x, 0.96 - 0.018 * (x - 2.85)) + up], 0.01, 'steel', 7) for x in (3.3, 3.85, 4.45)]
    b, c = V((6.188, 0.39, 1.8)), V((5.724, 0.37, 2.47)); g = [(6.123, -0.34, 1.92), (6.123, 0.34, 1.92), (5.796, 0.306, 2.385), (5.796, -0.306, 2.385)]; n = (V(g[1]) - V(g[0])).cross(V(g[3]) - V(g[0])).normalized(); wall(m, [flip(b, -1), b, c, flip(c, -1)], g, r=0.02, thick=0.035, seal=0.3)
    ring = ringed(m, [V(p) + n * 0.0 for p in g], 0.02, n); cl = lambda e: e + e[:1]; m.sheet([cl(ring(i, j)) for i, j in ((-0.012, -0.01), (-0.012, 0.022), (0.03, 0.024), (0.034, 0.0))], 'frame'); [m.box((5.77, 5.81), (y - 0.035, y + 0.035), (2.4, 2.43), 'steel', 0.004) for y in (-0.17, 0.17)]
    e = V((5.76, -0.02, 2.44)); tip = V((5.98, 0.2, 2.17)); [m.tube([e + V((0, k, 0)), e + V((0.03, k, 0.01)), tip + V((0, k * 0.4, 0))], 0.0055, 'black', 6) for k in (0, -0.06)]; m.beam(tip + V((-0.11, 0.0, 0.16)), tip + V((0.11, 0.0, -0.16)), 0.014, 0.014, 'black')
    # the roof: cambered, its edge rolled over, two shallow ribbed panels each side
    X = np.unique(np.concatenate([np.linspace(2.72, 5.76, 30), [2.74]])); wd = lambda x: float(np.interp(x, [2.7, 2.78, 2.9, 5.3, 5.5, 5.6, 5.68, 5.72, 5.735], [0.98, 1.03, 1.045, 1.0, 0.99, 0.95, 0.75, 0.45, 0.0])); J = np.linspace(-1, 1, 21)
    sec = [(2.7, 1.0), (2.76, 1.035), (2.9, 1.045), (3.6, 1.035), (4.4, 1.02), (5.1, 1.005), (5.5, 0.995), (5.575, 0.86), (5.66, 0.62), (5.735, 0.34), (5.745, 0.0)]; m.sheet([[(x, y * j, RT(x, y * j) - (0.018 if abs(j) == 1 else 0)) for j in J] for x, y in sec], 'white'); loop = sec
    for q in (1, -1): m.sheet([[flip((x + o * (0.3 if x < 5.5 else 1), y + (o if x < 5.6 else 0), RT(x, y) - k), q) for o, k in ((0, 0.018), (0.014, 0.036), (0.018, 0.06), (0.0, 0.085))] for x, y in loop], 'white')
    m.sheet([[(2.7 - o, y, RT(2.7, y) - k) for o, k in ((0, 0.0), (0.014, 0.02), (0.012, 0.055), (-0.03, 0.075), (-0.25, 0.08))] for y in np.linspace(-1.0, 1.0, 15)], 'white'); m.sheet([[(x, y * j, RT(x, y * j) - 0.07) for j in J] for x, y in ((2.76, 1.02), (5.5, 0.96), (5.68, 0.4))], 'inside')
    for q in (1, -1):
        for x0, x1 in ((3.0, 3.85), (4.05, 4.95)): m.tube([V((x, y * q, RT(x, y) + 0.001)) for x, y in ((x0 + 0.1, 0.2), (x0, 0.3), (x0, 0.62), (x0 + 0.1, 0.72), (x1 - 0.1, 0.7), (x1, 0.6), (x1, 0.3))], 0.008, 'white', 8)
    # her after bulkhead, varnished, a door between two windows
    X0 = 3.0; z1 = 2.42; m.sheet([[(X0 + 0.02, y, z) for z in (z1, RT(3, 0) - 0.05)] for y in np.linspace(-1.02, 1.02, 7)], 'wood', 0.03)
    for y0, y1, w0, w1, z0 in ((0.27, 1.1, 0.4, 0.9, 1.52), (-0.27, 0.27, -0.17, 0.17, 1.52), (-1.1, -0.27, -0.9, -0.4, 1.52)):
        wall(m, [(X0, y1, 1.35), (X0, y0, 1.35), (X0, y0, z1), (X0, y1 * (0.95 if abs(y1) > 1 else 1), z1)] if y0 > -1 else [(X0, y1, 1.35), (X0, y0, 1.35), (X0, y0 * 0.95, z1), (X0, y1, z1)], [(X0, w1, z0), (X0, w0, z0), (X0, w0, 2.24), (X0, w1, 2.24)], r=0.07, thick=0.03, mat='wood'); m.sheet([[(X0, y, z) for y in (y0, y1)] for z in (F, 1.35)], 'wood', 0.03, smooth=False)
        ring = ringed(m, [V((X0, w1, z0)), V((X0, w0, z0)), V((X0, w0, 2.24)), V((X0, w1, 2.24))], 0.07, V((-1, 0, 0))); m.sheet([cl(ring(i, j)) for i, j in ((-0.004, 0.0), (-0.002, 0.016), (0.028, 0.016), (0.032, 0.0))], 'white')
    for y in (-0.28, 0.28): m.beam((X0 - 0.012, y, F), (X0 - 0.012, y, 2.36), 0.03, 0.02, 'wood', (-1, 0, 0))
    m.tube([(X0 - 0.01, 0.2, 1.36), (X0 - 0.05, 0.2, 1.36), (X0 - 0.05, 0.12, 1.36)], 0.01, 'steel', 8)
    # inside: a wheel and seats, a bench down each side, the dash
    m.sheet([[(x, y, F + 0.002) for y in (-1.12, 1.12)] for x in (3.0, 5.95)], 'sole'); m.sheet([[(x, y, z) for y in (-1.02, 1.02)] for x, z in ((5.45, F), (5.45, 1.55), (5.55, 1.62), (6.08, 1.72))], 'wood'); m.box((5.5, 5.62), (0.25, 0.75), (1.6, 1.72), 'dark', 0.02); m.box((5.6, 5.85), (-0.7, -0.35), (1.62, 1.72), 'dark', 0.02)
    for q in (1, -1): m.box((3.2, 4.7), sorted((q * 0.62, q * 1.06)), (F, 0.8), 'wood', 0.02); m.box((3.2, 4.7), sorted((q * 0.62, q * 1.06)), (0.8, 0.9), 'navy', 0.04)
    c = V((5.36, 0.5, 1.4)); m.tube([c + V((0.07 * math.cos(t), 0.19 * math.sin(t), 0.18 * math.cos(t))) for t in np.linspace(0, 2 * math.pi, 30)], 0.012, 'black', 8); [m.tube([c, c + V((0.07 * math.cos(t), 0.19 * math.sin(t), 0.18 * math.cos(t)))], 0.008, 'steel', 6) for t in (0, 2.1, 4.2)]; m.tube([c, c + V((0.12, 0, -0.03))], 0.02, 'steel', 8)
    for y in (0.5, -0.5): m.turned([(0, 0.14), (0.02, 0.14), (0.04, 0.045), (0.6, 0.045)], (4.95, y, F), (0, 0, 1), 'steel', 18); m.box((4.75, 5.14), (y - 0.21, y + 0.21), (0.94, 1.03), 'navy', 0.04); m.box((4.71, 4.79), (y - 0.2, y + 0.2), (1.03, 1.6), 'navy', 0.04)

def aloft(m):
    r = lambda x, y=0.0: RT(x, y); foot, top = V((3.24, -0.02, 2.62)), V((3.2, -0.01, 3.6))
    # a hollow white mast, flat-sided and round-headed, on a plate; a crosstree with its lights, the aerial and the radar on its own leg
    sh = lambda k, w, d: [foot.lerp(top, k) + V((d * math.cos(t), w * math.sin(t), 0)) for t in np.linspace(0, 2 * math.pi, 25)]; m.sheet([sh(*k) for k in ((-0.02, 0.07, 0.055), (0.3, 0.085, 0.06), (0.55, 0.095, 0.065), (0.9, 0.095, 0.065), (0.96, 0.08, 0.055), (0.99, 0.045, 0.035), (1.0, 0.004, 0.004))], 'white'); [m.tube(sh(k, 0.097, 0.067), 0.007, 'white', 8) for k in (0.64, 0.66, 0.8, 0.82)]
    m.sheet([[(x, y, 2.6) for y in (-0.2, 0.2)] for x in (3.05, 3.95)], 'white', 0.012, smooth=False); [m.tube([(x, y, r(x, y)), (x, y * 0.95, 2.57), (x, y * 0.8, 2.6)], 0.015, 'white', 8) for x in (3.1, 3.9) for y in (-0.24, 0.24)]
    t = 3.585; m.box((3.13, 3.23), (-0.42, 0.4), (t, t + 0.025), 'white', 0.006)
    for y, h in ((-0.33, 0.12), (0.32, 0.12)): m.turned([(0, 0.018), (h - 0.03, 0.018), (h, 0.05), (h + 0.04, 0.055), (h + 0.06, 0.04), (h + 0.065, 0)], (3.18, y, t + 0.02), (0, 0, 1), 'tub', 20)
    m.turned([(0, 0.02), (0.18, 0.02), (0.2, 0.04), (0.28, 0.055), (0.31, 0.045), (0.32, 0)], (3.18, -0.03, t + 0.02), (0, 0, 1), 'tub', 20); m.box((3.24, 3.31), (-0.05, 0.03), (t + 0.05, t + 0.14), 'dark', 0.01); m.box((3.24, 3.3), (0.09, 0.14), (t + 0.02, t + 0.12), 'dark', 0.01)
    m.tube([(3.18, 0.13, t), (3.17, 0.13, t + 0.3), (3.1, 0.05, 5.2)], [0.014, 0.01, 0.004], 'tub', 8)
    c = V((4.0, -0.04, 3.0)); m.tube([(3.72, -0.04, 2.6), (3.9, -0.04, 3.0)], 0.026, 'white', 12); m.turned([(0, 0.05), (0.006, 0.17), (0.03, 0.225), (0.035, 0.235)], c, (0, 0, 1), 'slate', 40); m.turned([(0.034, 0.236), (0.045, 0.247), (0.15, 0.247), (0.19, 0.24), (0.212, 0.215), (0.225, 0.14), (0.23, 0)], c, (0, 0, 1), 'tub', 44); a = V((0.93, -0.37, 0)).normalized(); m.title([('GARMIN', 0, 1)], c + a * 0.25 + V((0, 0, 0.07)), V((0, 0, 1)).cross(a), (0, 0, 1), 0.036, 'dark', FONT, 0.235, lay=a)
    m.box((3.1, 3.22), (-0.4, -0.22), (r(3.3, 0.3) + 0.12, r(3.3, 0.3) + 0.25), 'white', 0.015); m.tube([(3.16, -0.31, r(3.3, 0.3)), (3.16, -0.31, r(3.3, 0.3) + 0.13)], 0.012, 'steel', 8)
    # a life raft in a white box strapped on wooden chocks, to port; a pair of horns; lights port and starboard
    x0, x1, y0, y1 = 4.34, 4.98, 0.33, 0.82; zb = r(4.7, 0.55) + 0.04
    m.box((x0, x1), (y0, y1), (zb, zb + 0.35), 'tub', 0.1); m.box((x0 - 0.012, x1 + 0.012), (y0 - 0.012, y1 + 0.012), (zb + 0.148, zb + 0.172), 'tub', 0.008)
    for x in (4.42, 4.9): m.slab([(x, y, z) for y, z in ((y0 - 0.06, r(x, y0 - 0.06)), (y1 + 0.06, r(x, y1 + 0.06)), (y1 + 0.06, zb + 0.13), (y1 + 0.012, zb + 0.13), (y1 + 0.004, zb), (y0 - 0.004, zb), (y0 - 0.012, zb + 0.13), (y0 - 0.06, zb + 0.13))], (0.035, 0, 0), 'timber', 0.004)
    band = lambda x, mat, w: m.sheet([[(x + k, y, z) for k in (-w, w)] for y, z in [(y0 - 0.014, zb), (y0 - 0.014, zb + 0.26), (y0 + 0.02, zb + 0.32), (y0 + 0.07, zb + 0.336), (y1 - 0.07, zb + 0.336), (y1 - 0.02, zb + 0.32), (y1 + 0.014, zb + 0.26), (y1 + 0.014, zb)]], mat, 0.004); band(4.47, 'steel', 0.014); band(4.66, 'steel', 0.014)
    m.sheet([[(x, 0.6 + k, z) for k in (-0.014, 0.014)] for x, z in ((x1 + 0.014, zb), (x1 + 0.014, zb + 0.26), (x1 - 0.02, zb + 0.32), (x1 - 0.07, zb + 0.337), (4.66, zb + 0.342))], 'strap', 0.004); m.turned([(-0.02, 0.045), (0, 0.05), (0.02, 0.045)], (4.46, 0.56, zb + 0.4), (1, 0, 0.2), 'yellow', 20); m.box((4.44, 4.48), (0.53, 0.59), (zb + 0.33, zb + 0.37), 'dark', 0.005); m.turned([(0, 0.032), (0.002, 0.032), (0.003, 0)], (x1 + 0.0005, 0.42, zb + 0.09), (1, 0, 0), 'orange', 18); m.box((4.36, 4.44), (y0 - 0.004, y0 + 0.002), (zb + 0.19, zb + 0.28), 'dark', 0.001)
    for y in (0.02, 0.15): z = r(4.6, y) + 0.09; m.turned([(0, 0.05), (0.03, 0.058), (0.05, 0.05), (0.06, 0.012), (0.2, 0.014), (0.27, 0.024), (0.31, 0.05), (0.312, 0.045), (0.27, 0.018), (0.26, 0)], (4.5, y, z), (1, 0, -0.03), 'steel', 22); m.tube([(4.54, y, z), (4.54, y, r(4.5, y))], 0.012, 'steel', 8)
    for q in (1, -1): z = r(3.4, 0.9); m.box((3.28, 3.5), sorted((q * 0.83, q * 0.98)), (z - 0.01, z + 0.075), 'white', 0.012); m.slab([(x, q * 0.84, z + h) for x, h in ((3.29, 0.07), (3.46, 0.07), (3.44, 0.2), (3.4, 0.235), (3.34, 0.235), (3.3, 0.2))], (0, q * 0.012, 0), 'white', 0.003); m.box((3.3, 3.45), sorted((q * 0.855, q * 0.94)), (z + 0.07, z + 0.2), 'red' if q > 0 else 'green', 0.025)
    ensign(m, V((2.82, -0.42, 2.45)), (-0.05, 0, 0.44), (0.5, 0.27), (-0.86, -0.25, -0.42))

def rails(m):
    H = Curve(*zip((3.05, 1.67), (3.6, 1.72), (4.44, 1.78), (5.86, 1.85), (6.66, 1.92), (7.5, 2.02), (8.8, 2.17), (9.6, 2.26))); LOW = Curve(*zip((2.95, 1.34), (4.3, 1.42), (5.86, 1.53), (6.94, 1.63), (7.6, 1.72), (8.75, 1.86), (9.45, 1.94)))
    Y = Curve(*zip((2.9, 1.4), (4.3, 1.39), (5.9, 1.33), (6.7, 1.23), (7.5, 1.05), (8.2, 0.84), (8.9, 0.57), (9.3, 0.37), (9.5, 0.24)))
    for q in (1, -1):
        f = lambda p: flip(p, q); deck = lambda x: V((x, edge(x).y - 0.055, float(RIM(x)) + 0.07)); tail = [(9.6, 0.14, 2.262), (9.635, 0.04, 2.266), (9.637, -0.002, 2.266)]
        m.rail([f(deck(2.8)), f((3.0, Y(3.0), 1.66))] + [f((x, Y(x), H(x))) for x in np.linspace(3.15, 9.5, 34)] + [f(p) for p in tail], 0.014, 0.09, 'steel'); m.tube([f((x, Y(x) + 0.01, LOW(x))) for x in np.linspace(2.9, 8.95, 34)] + [f(p) for p in ((9.15, 0.44, 1.93), (9.3, 0.36, 2.02), (9.42, 0.29, 2.14), (9.47, 0.26, 2.23))], 0.0105, 'steel', 8)
        for x0, x1 in ((4.28, 4.45), (5.8, 6.03), (7.34, 7.66), (8.78, 9.1)): b = V(deck(x0)); m.tube([f(b), f((x1, Y(x1), H(x1)))], 0.0135, 'steel', 8); m.turned([(0, 0.034), (0.008, 0.034), (0.014, 0.018), (0.03, 0.017)], f(b), (0, 0, 1), 'steel', 14)
        y = lambda x: edge(x).y - 0.16; m.rail([f((0.5, y(0.5), G)), f((0.5, y(0.5), G + 0.11)), f((1.6, y(1.6), G + 0.11)), f((2.3, y(2.3), G + 0.11)), f((2.3, y(2.3), G))], 0.0125, 0.05, 'steel'); m.tube([f((1.4, y(1.4), G)), f((1.4, y(1.4), G + 0.11))], 0.01, 'steel', 8)
        m.turned([(0, 0.06), (0.01, 0.06), (0.014, 0.034), (0.15, 0.034), (0.155, 0.04), (0.17, 0.04), (0.172, 0)], f((0.2, 0.86, G)), (0, 0, 1), 'steel', 20); p = V(f((2.62, 1.2, G))); m.tube([p + V((-0.12, 0, 0.06)), p + V((0.12, 0, 0.06))], 0.012, 'steel', 8); [m.tube([p + V((k, 0, 0)), p + V((k, 0, 0.06))], 0.013, 'steel', 8) for k in (-0.04, 0.04)]
    # fenders: a long blue one and a white one over her side, a blue one lashed to the port rail
    hang = lambda x, z, L_, R_, mat, q: (m.turned([(-L_, 0.0), (-L_ + 0.02, R_ * 0.45), (-L_ + 0.08, R_ * 0.85), (-L_ + 0.14, R_), (L_ - 0.14, R_), (L_ - 0.08, R_ * 0.85), (L_ - 0.02, R_ * 0.45), (L_ + 0.03, 0.02), (L_ + 0.04, 0)], flip((x, edge(x).y + 0.08 + R_, z), q), (0, 0, 1), mat, 24), m.tube([flip((x, edge(x).y + 0.08 + R_, z + L_), q), flip((x, edge(x).y + 0.03, float(RIM(x)) + 0.06), q), flip((x + 0.05, Y(x), LOW(x)), q)], 0.007, 'line', 6))
    for q in (1, -1): hang(4.75, 0.55, 0.42, 0.13, 'royal', q); hang(3.1, 0.62, 0.3, 0.1, 'tub', q)
    c = V((6.35, 1.16, 1.62)); m.turned([(-0.3, 0.0), (-0.28, 0.06), (-0.2, 0.11), (0.2, 0.11), (0.28, 0.06), (0.3, 0)], c, (0.95, -0.2, 0.1), 'royal', 22)

def well(m):  # benches round her after deck, wooden, and the engine's box
    B = F + 0.46; IN = lambda x: float(np.interp(x, [0.4, 0.75, 1.75, 2.75, 3.2], [0.9, 0.95, 1.08, 1.17, 1.17]))
    for q in (1, -1): m.sheet([[flip((x, IN(x) - 0.03 - k, B), q) for k in (0, 0.4)] for x in np.linspace(0.42, 2.7, 9)], 'wood', 0.03, smooth=False); m.sheet([[flip((x, IN(x) - 0.4, z), q) for z in (F, B - 0.02)] for x in np.linspace(0.42, 2.7, 5)], 'white')
    m.box((0.34, 0.74), (-0.52, 0.52), (B - 0.03, B), 'wood', 0.006); m.sheet([[(0.72, y, z) for z in (F, B - 0.02)] for y in (-0.52, 0.52)], 'white'); m.box((1.5, 2.6), (-0.4, 0.4), (F, F + 0.42), 'white', 0.05); m.box((1.48, 2.62), (-0.42, 0.42), (F + 0.4, F + 0.46), 'wood', 0.02)

def names(m):  # white on her bows
    for q in (1, -1): m.title([('CALYPSO II', 0, 1)], flip(on(7.85, 0.5), q), (-0.85 * q, 0.52, 0) if q > 0 else (0.85, 0.52, 0), (0.2, q * 0.35, 1), 0.2, 'letter', BOLD, 1.5, lay=(0, q, -0.25))

def calypso():
    m = Vessel('calypso'); hull(m); names(m); house(m); fore(m); aloft(m); rails(m); well(m); flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; m.bend(0, lambda p: p - V((0, 0, SUNK)))
    k0, k1 = 0.034, 0.06; hi, lo = (lambda p: p.z + SUNK - 0.15 - k1 * max(0, p.x - 4.8) - 0.0125 * max(0, 4.8 - p.x)), (lambda p: p.z + SUNK - 0.1 - k0 * max(0, p.x - 4.8) - 0.0125 * max(0, 4.8 - p.x)); m.cut('hull', hi, lo)
    def body(p):  # black, a white line that widens to the bow, blue below
        a, b, c = g((0.008, 0.009, 0.012), 0.25, 0.12, 0.05, (0.2, 0.22, 0.25), 0.2)(p), g((0.7, 0.72, 0.71), 0.4, 0.2, 0.05, (0.3, 0.25, 0.2), 0.35)(p), g((0.008, 0.09, 0.22), 0.4, 0.5, 0.2, (0.05, 0.05, 0.04), 0.7)(p); x, z = p.sep[0], p.sep[2]; fwd, aft = p.m('MAXIMUM', p.m('SUBTRACT', x, 4.8), 0.0), p.m('MAXIMUM', p.m('SUBTRACT', 4.8, x), 0.0)
        u, v = [p.ramp(p.m('SUBTRACT', z, p.m('ADD', p.m('ADD', base - SUNK, p.m('MULTIPLY', aft, 0.0125)), p.m('MULTIPLY', fwd, k))), -0.004, 0.004) for base, k in ((0.1, k0), (0.15, k1))]; return p.mix(v, p.mix(u, c[0], b[0]), a[0]), p.lerp(v, p.lerp(u, c[1], b[1]), a[1]), 0.0, p.lerp(v, p.lerp(u, c[3], b[3]), a[3])
    mat = lambda c: (lambda p: p.worn(p.mix(p.m('MULTIPLY', p.ramp(p.noise(3, 8, 0.7), 0.45, 0.8), 0.35), c, tuple(k * 1.3 for k in c)), 0.85, p.m('MULTIPLY', p.noise(220, 2), 0.0012), (0.4, 0.4, 0.38), much=0.12)); lineof = lambda c: (lambda p: (p.mix(p.noise(30, 3), c, tuple(k * 0.6 for k in c)), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))); rub = lambda c: g(c, 0.3, 0.4, 0.06, (0.3, 0.3, 0.3), 0.45)
    wood = lambda p: p.worn(p.mix(p.noise(6, 8, 0.7, (1, 1, 0.12)), (0.26, 0.085, 0.025), (0.42, 0.16, 0.05)), 0.3, p.m('MULTIPLY', p.noise(30, 6, 0.7, (1, 1, 0.1)), 0.001), (0.3, 0.2, 0.12), much=0.15)
    return m.done({'hull': body, 'white': g((0.77, 0.77, 0.74), 0.35, 0.12, 0.02, (0.45, 0.4, 0.33), 0.25), 'inside': flat((0.5, 0.49, 0.45), 0.6), 'tread': mat((0.07, 0.072, 0.08)), 'sole': mat((0.2, 0.2, 0.2)), 'plate': mat((0.1, 0.1, 0.1)), 'black': flat((0.02, 0.02, 0.022), 0.55), 'dark': flat((0.025, 0.027, 0.03), 0.45), 'frame': flat((0.6, 0.62, 0.63), 0.35, 0.3), 'steel': L.steel, 'galv': L.galv, 'bronze': flat((0.35, 0.2, 0.07), 0.4, 0.8), 'pane': flat((0.035, 0.05, 0.05), 0.06),
        'glass': lambda p: (p.mix(p.ramp(p.noise(1.5, 3), 0.4, 0.7), (0.01, 0.012, 0.014), (0.03, 0.034, 0.036)), 0.05, 0.0, 0.0), 'tub': g((0.8, 0.81, 0.79), 0.25, 0.12, 0.02, rough=0.3), 'slate': flat((0.16, 0.2, 0.22), 0.4), 'letter': flat((0.7, 0.71, 0.7), 0.4), 'marks': flat((0.7, 0.7, 0.67), 0.7), 'ink': flat((0.03, 0.08, 0.5), 0.35), 'navy': flat((0.012, 0.018, 0.09), 0.5), 'red': flat((0.45, 0.012, 0.01), 0.7), 'green': flat((0.0, 0.12, 0.05), 0.3), 'orange': flat((0.75, 0.13, 0.03), 0.5), 'yellow': flat((0.6, 0.5, 0.02), 0.4), 'strap': flat((0.02, 0.05, 0.3), 0.7), 'royal': rub((0.01, 0.05, 0.42)),
        'line': lineof((0.45, 0.42, 0.35)), 'rope': lineof((0.36, 0.35, 0.28)), 'timber': g((0.3, 0.17, 0.07), 0.3, 0.3, 0.12, (0.2, 0.12, 0.07), 0.55), 'wood': wood, 'rust': lambda p: p.worn(p.mix(p.noise(20, 8, 0.7), (0.2, 0.12, 0.08), (0.36, 0.24, 0.16)), 0.75, p.m('MULTIPLY', p.noise(60, 5), 0.002), (0.1, 0.05, 0.03), much=0.3)})

# where each photograph was taken from (eye, a point it looks at, log of the focal length, centre and tilt, in its own pixels), and the part of it drawn. A is August 2015, B May 2013; S and T are the other boat's sides
SHOTS = (('A', (13.2304, -2.6513, 4.0132, 6.0, 3.0587, 1.4021, 7.0976, 750.0, 500, -0.0315), (0, 60, 760, 980)), ('B', (24.2568, -8.2589, 3.0198, 5.0, 3.6419, 2.5372, 7.0092, 548.0, 409.5, -0.0711), (200, 240, 500, 560)), ('S', (5.493, -14.9001, 1.6828, 4.577, -0.007, 2.7952, 7.803, 830.0, 210, 0.0525), (0, 0, 1750, 750)), ('T', (12.5372, 46.5005, -2.1985, 4.4575, 0.033, 2.4548, 8.9635, 900.0, 290, 0.0177), (0, 0, 1750, 750)))
if __name__ == '__main__':
    o = calypso(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (4.6, -20, 3), (4.6, 0, 1.4), 50), ('port', (15, 10, 4.5), (5, 0, 1.2), 45), ('aft', (-6, 6, 3.6), (3.5, 0, 1.2), 42), ('nose', (13.5, -6, 4.5), (6.5, 0, 1.3), 45), ('screen', (10.5, -2.5, 3.2), (6.8, 0, 1.75), 45)):
            if n in sys.argv: picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 600, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-4.7, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
