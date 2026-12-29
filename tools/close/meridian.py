# Meridian (2003), a K50 by Kingfisher Boats, Falmouth, 50 ft: the last of the four on St Mary's, with a door in each side of her wheelhouse and a deck for passengers over it and behind. From three of Ian Boyle's photographs at
# simplonpc.co.uk/Scilly2008.html: two of 22 July 2008, off her port bow and her port side, and an older one of her starboard bow under way, solved together. About 100 points on her agree to a pixel in the middle, 1 to 2 cm. She has Osprey's hull
# (osprey.py), a second rubber along the step in her bow, and drain slots of her own. Judged, for no photograph looks down into her or at her from behind: the benches and boxes in her well, the back and inside of the wheelhouse, the console and floor of the deck above, the foot of the ladder up to it, and what is under water.
# The starboard side of her wheelhouse is not as the port one: a short window over a varnished door. Her lettering is close to Palatino, drawn here from TeX Gyre Pagella Bold (apt install fonts-texgyre). x runs from the stern to the bow, y to port.
import osprey as O
from osprey import *
LIFT, DECK, PAL = 0.02, 3.3, '/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrepagella-bold.otf'
RIMZ = [(0, 1.787), (1.9, 1.731), (4.5, 1.643), (7, 1.65), (9.2, 1.755), (11.35, 1.952), (12.3, 2.064), (13.05, 2.157), (13.7, 2.232), (14.2, 2.289), (14.88, 2.38)]; R1 = 1.787
# her stem stands a little further aft than Osprey's at the foot and at the rail, and her rail is a little finer at the bow
back = lambda pts, x0, x1, a, b=0.0: [(x - a * max(0, (x - x0) / (x1 - x0)) ** 2, y * (1 - b * max(0, (x - x0) / (x1 - x0)) ** 2)) for x, y in pts]
K.shape(O.LEVELS[:2] + [(back(y, 11, 13.9, 0.13), back(z, 11, 13.9, 0.13)) for y, z in O.LEVELS[2:4]] + O.LEVELS[4:6] + [(back(O.LEVELS[6][0], 12, 14.93, 0.05, 0.05), RIMZ)]); O.LOW = Curve((0, 5.5, 11.6, 13), (0.26, 0.252, 0.204, 0.188))
SLOTS = [(x, z, 0.385, 0.038) for x, z in ((1.8, 0.936), (3.235, 0.918), (6.705, 0.877), (7.405, 0.874), (9.445, 0.858))] + [(5.71, 0.885, 0.82, 0.03), (11.18, 1.311, 0.64, 0.024)]
GREEN = (('boot', (0, 0.5, 1, 1.5, 2, 2.5, 3)), ('hull', (3, 3.02, 3.25, 3.5, 3.75, 4, 4.5, 5, 5.03, 5.25, 5.5, 5.75, 6)))

def strakes(m):  # the rubber along the step in her bow, with a green cap at each end
    line_ = Curve((11.9, 12.8, 13.6, 14.4), (1.312, 1.395, 1.47, 1.533)); a, b = 11.93, 14.42; xs = np.linspace(a, b, 34); c = [at(x, float(line_(x))) for x in xs]
    for q in (1, -1):
        rows = []
        for i, p in enumerate(c):
            t = (c[min(i + 1, len(c) - 1)] - c[max(i - 1, 0)]).normalized(); n = t.cross(V((0, 0, 1))).normalized(); n = n * (1 if n.y > 0 else -1); rows.append([flip(p + n * (0.005 + 0.062 * math.cos(w)) + V((0, 0, 0.062 * math.sin(w))), q) for w in np.linspace(-1.75, 1.75, 10)])
        m.sheet(rows, 'rubber', flip=q > 0)
        for i, d in ((0, c[0] - c[1]), (-1, c[-1] - c[-2])): p = c[i]; n = V((-d.y, d.x, 0)).normalized(); n = n * (1 if n.y > 0 else -1); m.turned([(-0.05, 0.066), (0.05, 0.066), (0.12, 0.06), (0.17, 0.042), (0.185, 0)], flip(p + n * 0.012, q), flip(d, q), 'cap', 18)

def names(m):
    def put(at_, lean=0.0, splay=0.16, mat='letter', wide=1.0):  # the word laid out flat, u from 0 to 1 along it and v from 0 to 1 up its capital, then set down where at_ says; the M stands with its legs apart, as hers does
        n0 = len(m.parts); m.words('Meridian', (0, 0, 0), (1, 0, 0), (0, 0, 1), 1.0, mat, PAL); vs = [v for o in m.parts[n0:] for v in o.vertices]; x0, x1 = min(v.co.x for v in vs), max(v.co.x for v in vs); w = x1 - x0; em = 0.215
        for v in vs:
            u, k, h = (v.co.x - x0) / w, v.co.z / 0.965, v.co.y
            if u < em: u += splay * em * 0.5 * (0.5 - k) * ((u / em) * 2 - 1)
            v.co = at_(u, k, -h)
        [o.update() for o in m.parts[n0:]]
    ps = [at(x, 1.7) for x in np.linspace(14.2, 12.2, 80)]; L_ = np.r_[0, np.cumsum([(b - a).length for a, b in zip(ps, ps[1:])])]; S_ = lambda x: float(np.interp(-x, [-p.x for p in ps], L_)); X = lambda s: float(np.interp(s, L_, [p.x for p in ps]))
    # port: from the M's foot at the bow to the n's; starboard: the M is the after end
    for q, (xa, za), (xb, zb), high, lean in ((1, (13.821, 1.78), (12.76, 1.622), 0.195, -0.022), (-1, (12.777, 1.647), (13.858, 1.804), 0.195, -0.032)):
        sa, sb = S_(xa), S_(xb)
        def on(u, k, h): s = sa + (sb - sa) * u + lean * k * (-1 if sb < sa else 1) * (1 if q > 0 else -1); p = at(X(s), za + (zb - za) * u + high * k); n = V((0.4, 1, -0.2)).normalized(); return flip(p + n * (0.0035 + abs(h) * 0.5), q)
        put(on)
    # across the front of the deck above, on an arch
    a, b = V((12.535, 0, 3.405)), V((12.26, 0, 4.205)); up = (b - a).normalized(); n = V((up.z, 0, -up.x)); arch = Curve((-0.58, -0.31, -0.148, 0.03, 0.233, 0.352, 0.565), (0.366, 0.423, 0.44, 0.444, 0.43, 0.412, 0.368))
    def front(u, k, h): y = -0.575 + 1.14 * u; t = (float(arch(min(0.56, y + 0.01))) - float(arch(max(-0.57, y - 0.01)))) / 0.02; return a + V((0, y - t * k * 0.195, 0)) + up * (float(arch(max(-0.58, min(0.565, y)))) + 0.205 * k) + n * (0.004 + abs(h) * 0.5)
    put(front)
    for q in (1, -1):
        for s, z, mat, x0 in (('1.4M', 0.275, 'letter', 0.0), ('1.2M', 0.055, 'dark', 0.0)):
            c = [at0(x, max(0.1, z)) for x in np.linspace(13.9, 13.3, 60)]; l_ = np.cumsum([0] + [(d - e).length for d, e in zip(c, c[1:])]); on = lambda k: V([float(np.interp(k, l_, [p[i] for p in c])) for i in range(3)]); p = on(0.21); p.z = z; d = (on(0.08) - on(0.34)).normalized(); m.title([(s, 0, 1)], flip(p, q), V((-d.x, -d.y, 0)) if q > 0 else V((d.x, -d.y, 0)), (0, 0, 1), 0.1, mat, FONT, 0.27, lay=(0.9, q, 0), on=m.skin)

# the wheelhouse, whose walls lean out as they rise: k is the height over 3.0. The after part, the recess with the door, the forward part with its slanting and front faces
EDGE = dict(aft=lambda k: V((8.134 + 0.451 * k, 1.545 + 0.182 * k, 3 + k)), jamb=lambda k: V((10.955 + 0.066 * k, 1.512 + 0.182 * k, 3 + k)), post=lambda k: V((11.64 - 0.04 * k, 1.487 + 0.115 * k, 3 + k)), slant=lambda k: V((12.35 + 0.23 * k, 1.485 + 0.115 * k, 3 + k)), front=lambda k: V((12.84 + 0.45 * k, 0.925 + 0.01 * k, 3 + k)))
C_ = lambda n, z: EDGE[n](z - 3.0); LEDGE, HI, DOOR = 2.09, 3.16, 1.215
EAVE = [V((6.058, 1.648, 3.245)), V((8.2, 1.655, 3.2)), V((12.5, 1.657, 3.165)), V((13.005, 0.985, 3.155)), V((13.005, 0, 3.155))]
BASE = [V((8.215, 1.585, 3.335)), V((12.13, 1.31, 3.385)), V((12.535, 0.94, 3.405)), V((12.535, 0, 3.405))]; TOP = [V((8.461, 1.55, 3.644)), V((11.91, 1.265, 4.165)), V((12.26, 0.95, 4.205)), V((12.26, 0, 4.205))]; STEP = V((9.1, 1.5, 3.638))
def house(m, q):
    f = lambda p: flip(p, q); turn = lambda c: [f(p) for p in (c if q > 0 else [c[1], c[0], c[3], c[2]])]; g = 0.018
    P = lambda a, b: (lambda x, z: C_(a, z).lerp(C_(b, z), (x - C_(a, z).x) / (C_(b, z).x - C_(a, z).x)))
    def panes(P, W, cuts, ends, lo, r=0.075):  # windows as seen from outside, the bow on the left: fore and aft at the foot, aft and fore at the head
        for i, w in enumerate(W):
            a0, a1 = (ends[0](lo), ends[0](HI)) if i == 0 else (P(cuts[i - 1], lo), P(cuts[i - 1], HI)); b0, b1 = (ends[1](lo), ends[1](HI)) if i == len(W) - 1 else (P(cuts[i], lo), P(cuts[i], HI)); h = [P(x + s * g, z + t * g) for (x, z), s, t in zip(w, (-1, 1, 1, -1), (1, 1, -1, -1))]; wall(m, turn([a0, b0, b1, a1]), turn(h), r=r, thick=0.05, seal=1.5)
    side = P('aft', 'jamb'); J, A = (lambda z: C_('jamb', z)), (lambda z: C_('aft', z)); W = [[(10.686, 2.274), (10.228, 2.274), (10.252, 3.046), (10.716, 3.043)], [(10.046, 2.266), (9.361, 2.266), (9.399, 3.07), (10.044, 3.065)], [(9.163, 2.274), (8.443, 2.277), (8.526, 3.085), (9.184, 3.08)]]
    if q > 0: panes(side, W, (10.14, 9.28), (J, A), 2.2); m.sheet([[f(side(x, z)) for x in np.linspace(C_('aft', z).x, C_('jamb', z).x, 7)] for z in (LEDGE, 2.2)], 'white', smooth=False)
    else:
        panes(side, W[1:], (9.28,), (lambda z: side(10.14, z), A), 2.2); short = [[(10.7, 2.735), (10.225, 2.745), (10.252, 3.046), (10.73, 3.046)]]; panes(side, short, (), (J, lambda z: side(10.14, z)), 2.68)
        m.sheet([[f(side(x, z)) for x in np.linspace(C_('aft', z).x, 10.14, 6)] for z in (LEDGE, 2.2)], 'white', smooth=False); m.sheet([[f(side(x, z)) for x in (10.14, 10.33)] for z in (LEDGE, 2.2, 2.68)], 'white', smooth=False); m.sheet([[f(side(x, z)) for x in (10.9, C_('jamb', z).x)] for z in (LEDGE, 2.2, 2.68)], 'white', smooth=False)
        # the varnished door under the short window
        y = 1.29; m.box((10.33, 10.9), sorted((q * y, q * (y + 0.03))), (SIDE + 0.02, 2.66), 'door', 0.008); [m.box((10.41, 10.82), sorted((q * (y + 0.028), q * (y + 0.036))), z, 'door', 0.01) for z in ((1.4, 1.9), (2.0, 2.55))]; m.sheet([[f(side(x, 2.68)), f(V((x, y, 2.68)))] for x in (10.33, 10.9)], 'white', smooth=False); m.turned([(0, 0.024), (0.03, 0.02), (0.04, 0)], f(V((10.4, y + 0.036, 1.95))), (0, q, 0), 'steel', 14)
        for x in (10.33, 10.9): m.sheet([[f(side(x, z)), f(V((x, y, z)))] for z in (LEDGE, 2.4, 2.68)], 'white', smooth=False)
    # the recess: its white face looking forward, the varnished door sliding in it with its window, the frame round
    m.sheet([[f(C_('jamb', z)), f(V((10.87 + 0.05 * (z - 2), DOOR - 0.02, z)))] for z in (LEDGE, 2.6, HI + 0.04)], 'white', smooth=False); m.sheet([[f(V((10.9, 1.335, z))), f(V((10.87, DOOR - 0.02, z)))] for z in (SIDE, LEDGE)], 'white', smooth=False)
    m.sheet([[f(C_('post', z)), f(V((C_('post', z).x, DOOR - 0.02, z)))] for z in (SIDE, 2.2, HI + 0.04)], 'white', smooth=False)
    D = lambda x, z: V((x, DOOR, z)); wall(m, turn([D(11.66, SIDE + 0.03), D(10.98, SIDE + 0.03), D(10.98, 3.12), D(11.66, 3.12)]), turn([D(11.5, 2.51), D(11.075, 2.51), D(11.075, 3.0), D(11.5, 3.0)]), r=0.07, thick=0.045, mat='door'); m.box((10.87, 10.99), sorted((q * (DOOR - 0.03), q * (DOOR + 0.022))), (SIDE, 3.16), 'door', 0.006)
    m.tube([f(V((11.07, DOOR + 0.05, z))) for z in (1.95, 2.25)], 0.011, 'steel', 8); [m.tube([f(V((11.07, DOOR, z))), f(V((11.07, DOOR + 0.05, z)))], 0.009, 'steel', 8) for z in (1.96, 2.24)]; m.box((10.88, 11.66), sorted((q * (DOOR - 0.03), q * (DOOR + 0.16))), (SIDE, SIDE + 0.05), 'door', 0.006)
    # the forward part: a window in its side, one on the slant, one of three across the front
    panes(P('post', 'slant'), [[(12.189, 2.478), (11.805, 2.472), (11.811, 3.016), (12.257, 3.017)]], (), (lambda z: C_('slant', z), lambda z: C_('post', z)), 2.4)
    def spot(y, z): a, b = C_('front', z), C_('slant', z); return a.lerp(b, (y - a.y) / (b.y - a.y))
    wall(m, turn([C_('front', 2.4), C_('slant', 2.4), C_('slant', HI), C_('front', HI)]), turn([spot(1.0, 2.48), spot(1.318, 2.48), spot(1.4, 3.0), spot(1.015, 3.0)]), r=0.075, thick=0.05, seal=1.5)
    X = lambda y, z: V((C_('front', z).x, y, z)); wall(m, turn([X(0.295, 2.4), C_('front', 2.4), C_('front', HI), X(0.295, HI)]), turn([X(0.395, 2.478), X(0.785, 2.478), X(0.797, 2.985), X(0.392, 2.985)]), r=0.075, thick=0.05, seal=1.5)
    for a, b in (('post', 'slant'), ('slant', 'front')): m.sheet([[f(C_(a, z).lerp(C_(b, z), k)) for k in np.linspace(0, 1, 4)] for z in (SIDE, 2.0, 2.4)], 'white', smooth=False)
    m.sheet([[X(q * y, z) for y in (0, 0.5, C_('front', z).y)] for z in (FORE - 0.05, 2.0, 2.4)], 'white', smooth=False); [m.tube([f(C_(n, z)) for z in (2.0 if n == 'front' else 1.7, HI)], 0.013, 'white', 8) for n in ('slant', 'front', 'post')]; [m.tube([f(C_(n, z)) for z in (LEDGE, HI)], 0.013, 'white', 8) for n in ('jamb', 'aft')]
    # under the after part a ledge, and the narrower casing that runs on aft, with a varnished edge
    m.sheet([[f(C_(n, LEDGE)), f(C_(n, LEDGE) + V((0, 0.012, -0.012))), f(V((C_(n, LEDGE).x, C_(n, LEDGE).y + 0.008, LEDGE - 0.05))), f(V((C_(n, LEDGE).x, 1.335, LEDGE - 0.055)))] for n in ('aft', 'jamb')], 'white', smooth=False)
    m.sheet([[f(V((x, y, z))) for z, y in ((F, 1.32), (2.09, 1.335))] for x in np.linspace(AFT, 10.9 if q > 0 else 10.33, 9)], 'white', smooth=False); m.box((AFT, AFT + 0.05), sorted((q * 0.46, q * 1.335)), (F, 2.09), 'white', 0.004); m.box((AFT, 8.0), sorted((q * 0.46, q * 0.5)), (F, 2.09), 'white', 0.004); m.box((AFT - 0.02, 7.95), sorted((q * 0.44, q * 1.325)), (2.07, 2.1), 'white', 0.004)
    m.box((AFT - 0.03, 7.72), sorted((q * 1.27, q * 1.365)), (2.09, 2.13), 'wood', 0.008); m.box((AFT - 0.03, AFT + 0.06), sorted((q * 0.44, q * 1.365)), (2.09, 2.13), 'wood', 0.008); p = f(V((6.29, 1.31, 2.13))); m.tube([p, p + V((0, 0, 1.06))], 0.024, 'steel', 12); m.turned([(0, 0.05), (0.008, 0.048), (0.01, 0.025)], p, (0, 0, 1), 'steel', 14)
    # a blind of dark canvas rolled up under the edge of the roof; a lamp at the corner by the door; the builder's mark
    c = [V((x, 1.5 + 0.01 * math.sin(x * 9), 3.09 - 0.012 * math.sin((x - 6.1) * 1.9))) for x in np.linspace(6.16, 8.05, 24)]; m.tube([f(p) for p in c], [0.066 + 0.004 * math.sin(i * 1.3) + (0.02 if i < 2 else 0) for i in range(24)], 'canvas', 12); [m.tube([f(V((x, 1.5 + 0.073 * math.cos(a), 3.09 + 0.073 * math.sin(a)))) for a in np.linspace(0, 2 * math.pi, 13)], 0.006, 'dark', 6) for x in (6.5, 7.1, 7.7)]
    p = f(V((10.88, 1.6, 3.08))); m.turned([(-0.05, 0.0), (-0.045, 0.035), (0.0, 0.05), (0.04, 0.052), (0.045, 0.044), (0.04, 0)], p, (0.3, q, -0.35), 'tub', 18); m.beam(p, p + V((0, -q * 0.05, 0.08)), 0.02, 0.02, 'steel')
    p = side(8.13, 2.33); u = (side(8.13, 2.43) - p).normalized(); m.words('Kingfisher K50', f(p + V((-0.17, 0.004, 0.0))), (-q, 0, 0), flip(u, q), 0.036, 'faint', '/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf'); m.slab([f(p + V((dx + 0.06, 0.004, dz))) for dx, dz in ((0, -0.075), (0.02, -0.02), (0.012, 0.05), (-0.012, 0.08), (-0.025, 0.02))], (0, q * 0.002, 0), 'faint', 0)

def above(m):  # the roof, the bulwark round the forward part of the deck on it, the screen, the white line
    for q in (1, -1):
        f = lambda p: flip(p, q); e, b, t = [[f(p) for p in c] for c in (EAVE, BASE, TOP)]; dn = V((0, 0, -0.05)); st = f(STEP); sb = f(BASE[0].lerp(BASE[1], (9.1 - 8.215) / 3.915))
        n_ = lambda c: [a.lerp(d, k) for a, d in zip(c, c[1:]) for k in np.linspace(0, 1, 9)[:-1]] + [c[-1]]; m.sheet([[p + dn, p] for p in n_(e[1:])], 'roof', smooth=False); [m.sheet([[a.lerp(c, k), d.lerp(h, k)] for k in np.linspace(0, 1, 9)], 'roof') for a, c, d, h in zip(e[1:], e[2:], b, b[1:])]
        m.sheet([[b[0], t[0]], [sb, st], [b[1], t[1]]], 'roof', smooth=False); m.sheet([[r, k] for r, k in zip(b[1:], t[1:])], 'roof', smooth=False); tt = [t[0], st] + t[1:]
        inn = [V((p.x - (0.05 if i > 2 else 0), p.y - q * (0.05 if i < 4 else 0), p.z)) for i, p in enumerate(tt)]; low = [V((r.x - (0.03 if i else 0), r.y, DECK)) for i, r in enumerate(inn)]; m.sheet([[a, c, d] for a, c, d in zip(tt, inn, low)], 'roof', smooth=False); m.slab([b[0], t[0], inn[0], V((b[0].x, b[0].y - q * 0.05, DECK - 0.02))], (0.004, 0, 0), 'roof', 0)
        m.sheet([[p, V((p.x, 0, p.z + 0.006))] for p in low[:4]], 'sole', smooth=False); m.sheet([[p, V((p.x, 0, p.z + 0.006))] for p in low[3:5]], 'sole', smooth=False); m.sheet([[p + dn, V((min(p.x, 12.7), min(abs(p.y), 1.5) * q * 0.9, 3.19)), V((min(p.x, 12.7), 0, 3.19))] for p in e], 'under', smooth=False)
        # the after part: flat, bevelled all round
        z1 = DECK; y1 = 1.49; m.sheet([[e[0] + dn, e[0], f(V((6.3, y1, z1)))], [e[1] + dn, e[1], f(V((8.24, y1, z1)))]], 'roof', smooth=False); m.sheet([[V((e[0].x, e[0].y * k, e[0].z)) + dn, V((e[0].x, e[0].y * k, e[0].z)), V((6.3, q * y1 * k, z1))] for k in (0, 1)], 'roof', smooth=False); m.sheet([[(x, q * y, z1 + 0.006 * (1 - y / y1)) for y in (0, 0.75, y1)] for x in (6.3, 7.3, 8.5)], 'sole')
        # the white line: level aft, then rising with the bulwark, and across the front
        n = (b[1] - b[0]).cross(st - b[0]).normalized(); n = n * (1 if n.y * q > 0 else -1); hit = lambda p, o=b[0]: (lambda v: v - n * (v - o).dot(n) + n * 0.003)(f(V(p))); hi, lo_ = 0.017, -0.017
        for a, c in (((8.302, 1.57, 3.44), (9.138, 1.54, 3.436)), ((9.138, 1.54, 3.436), (11.95, 1.29, 3.999))): m.slab([hit((a[0] + (0.012 if a[0] < 8.4 and k > 0 else 0), a[1], a[2] + k)) for k in (lo_, hi)] + [hit((c[0], c[1], c[2] + k)) for k in (hi, lo_)], n * 0.001, 'letter', 0)
        for i, (za, zb) in ((1, (3.999, 4.046)), (2, (4.046, 4.046))):
            o = b[i]; w = (b[i + 1] - o).cross(t[i] - o).normalized(); w = w * (1 if w.x > 0 else -1); on = lambda j, z: b[j].lerp(t[j], (z - b[j].z) / (t[j].z - b[j].z)) + w * 0.003; m.slab([on(i, za - 0.017), on(i, za + 0.017), on(i + 1, zb + 0.017), on(i + 1, zb - 0.017)], w * 0.001, 'letter', 0)
        p = f(V((11.722, 1.33, 4.03))); m.box((p.x - 0.05, p.x + 0.05), (p.y - 0.045, p.y + 0.045), (p.z - 0.065, p.z + 0.065), 'oak2', 0.01); m.turned([(0, 0.035), (0.02, 0.033), (0.03, 0)], p + V((0.03, q * 0.044, 0)), (0.4, q, 0), 'red' if q > 0 else 'green', 14)
        # the screen of dark perspex, its dark rail on top running down on to the bulwark
        sc = [f(V(p)) for p in ((12.42, 0.99, 4.51), (12.13, 1.27, 4.455), (10.9, 1.29, 4.14))]; ft = [f(V(p)) for p in ((12.24, 0.93, 4.2), (11.9, 1.24, 4.16), (10.9, 1.3, 3.97))]; m0, m1 = V((12.42, 0, 4.515)), V((12.24, 0, 4.2)); m.sheet([[m1, m0], [ft[0], sc[0]], [ft[1], sc[1]], [ft[2], sc[2]]], 'smoke', 0.006, smooth=False)
        m.rail([m0, sc[0], sc[1], f(V((10.2, 1.29, 3.965))), f(V((10.1, 1.36, 3.83)))], 0.0145, 0.05, 'dark'); [m.beam(a, c, 0.028, 0.018, 'dark') for a, c in zip(ft, sc)]; m.beam(m1 + V((0, q * 0.42, 0)), m0 + V((0, q * 0.42, 0)), 0.024, 0.016, 'dark')
    # the lamp before the screen
    c = V((12.4, 0, 4.25)); m.box((c.x - 0.03, c.x + 0.1), (-0.1, 0.1), (c.z - 0.055, c.z + 0.075), 'tub', 0.025); m.box((c.x + 0.098, c.x + 0.11), (-0.08, 0.08), (c.z - 0.04, c.z + 0.06), 'steel', 0.01); m.box((c.x + 0.106, c.x + 0.114), (-0.05, 0.05), (c.z - 0.02, c.z + 0.04), 'slate', 0.004); m.turned([(0, 0.06), (0.012, 0.07), (0.03, 0.04), (0.06, 0.03)], c - V((0.0, 0, 0.115)), (0, 0, 1), 'tub', 18); m.slab([c + V((x, -0.04, z)) for x, z in ((-0.13, -0.07), (0.05, -0.1), (0.05, -0.12), (-0.1, -0.16))], (0, 0.08, 0), 'tub', 0.004); m.tube([c + V((0.02, 0, -0.1)), c + V((0.04, 0.01, -0.2)), c + V((-0.02, 0.02, -0.26))], 0.006, 'dark', 6)
    # three white seats in a row behind it, with a slot in the back of each
    for y in (-0.94, 0.0, 0.95):
        back = [(-0.2, 0.0), (-0.205, 0.3), (-0.17, 0.52), (-0.1, 0.6), (0.1, 0.6), (0.17, 0.52), (0.205, 0.3), (0.2, 0.0)]; o = V((10.83, y, 3.81)); place = lambda u, w, d=0.0: o + V((-0.1 * w / 0.6 - 0.02 + d + 0.05 * (abs(u) / 0.2) ** 2, u, w))
        hole = [(0.075 * math.cos(a), 0.5 + 0.03 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)]; ring = [(u, w) for u, w in zip(np.interp(np.linspace(0, 1, 25), np.linspace(0, 1, 8), [p[0] for p in back]), np.interp(np.linspace(0, 1, 25), np.linspace(0, 1, 8), [p[1] for p in back]))]
        bw = [(x, 0.0) for x in np.linspace(0.2, -0.2, 9)][1:-1]; outer = ring + bw; k = len(outer); c0 = (0.0, 0.5); inner = []
        for u, w in outer: a = math.atan2((w - c0[1]) / 0.03, (u - c0[0]) / 0.075); inner.append((0.075 * math.cos(a), 0.5 + 0.03 * math.sin(a)))
        loop = lambda pts, d: [place(u, w, d) for u, w in pts + pts[:1]]
        m.sheet([loop(outer, 0.0), loop(outer, 0.05), loop(inner, 0.05), loop(inner, 0.0), loop(outer, 0.0)], 'seatw'); m.box((10.8, 11.24), (y - 0.21, y + 0.21), (3.72, 3.84), 'seatw', 0.045, steps=4); [m.box((10.84, 11.2), sorted((y + s * 0.175, y + s * 0.215)), (3.8, 3.9), 'seatw', 0.018) for s in (1, -1)]; m.turned([(0, 0.17), (0.02, 0.16), (0.04, 0.05), (0.42, 0.045)], (11.0, y, DECK), (0, 0, 1), 'steel', 20)
    # judged: a console with a wheel before the middle seat
    m.box((11.7, 12.0), (-0.45, 0.45), (DECK, 4.08), 'white', 0.04); c = V((11.62, 0.0, 3.98)); m.tube([c + V((0.04 * math.sin(a), 0.18 * math.cos(a), 0.18 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 25)], 0.013, 'dark', 8); m.tube([c, c + V((0.1, 0, 0))], 0.02, 'steel', 8); [m.tube([c, c + V((0.04 * math.sin(a), 0.18 * math.cos(a), 0.18 * math.sin(a)))], 0.007, 'steel', 6) for a in (0.5, 2.6, 4.7)]

def deck(m):  # the passengers' deck: rails with a varnished top, a plank to sit on down each side, a lifebuoy each side, the ladder up from the well
    y_ = Curve((6.1, 6.3, 7.355, 8.16, 9.5, 11.0), (1.27, 1.28, 1.36, 1.39, 1.385, 1.32)); top, mid, low = 4.215, 3.945, 3.657
    for q in (1, -1):
        p = lambda x, z: V((x, q * float(y_(x)), z))
        m.tube([p(x, top) for x in np.linspace(6.3, 10.9, 24)], 0.019, 'steel', 10); m.rail([p(10.8, top), p(10.98, top - 0.02), p(11.02, 4.0)], 0.019, 0.08, 'steel'); xs = np.linspace(6.24, 9.42, 22); m.sheet([[p(x, top + 0.03) + V((0, dy, dz)) for dy, dz in ((-0.045, -0.014), (0.045, -0.014), (0.045, 0.01), (0.03, 0.022), (-0.03, 0.022), (-0.045, 0.01), (-0.045, -0.014))] for x in xs], 'rail2', smooth=False, flip=True); [m.slab([p(x, top + 0.03) + V((0, dy, dz)) for dy, dz in ((-0.045, -0.014), (0.045, -0.014), (0.045, 0.01), (0.03, 0.022), (-0.03, 0.022), (-0.045, 0.01))], (0.001, 0, 0), 'rail2', 0) for x in (6.24, 9.42)]
        m.tube([p(x, mid) for x in np.linspace(6.22, 9.8, 20)], 0.013, 'steel', 9); m.tube([p(x, low) for x in np.linspace(6.22, 8.2, 12)], 0.013, 'steel', 9)
        for x in (6.3, 7.355, 8.16, 9.0): z0 = DECK if x < 8.3 else 3.63; m.tube([p(x, z0), p(x, top)], 0.0165, 'steel', 10); m.turned([(0, 0.045), (0.008, 0.043), (0.01, 0.02)], p(x, z0), (0, 0, 1), 'steel', 14)
        m.sheet([[p(x, 3.71) + V((0, -q * dy, dz)) for dy, dz in ((0.03, -0.018), (0.3, -0.018), (0.3, 0.014), (0.03, 0.014), (0.03, -0.018))] for x in np.linspace(6.28, 9.6, 16)], 'rail2', smooth=False, flip=q > 0); [m.slab([p(x, 3.71) + V((0, -q * dy, dz)) for dy, dz in ((0.03, -0.018), (0.3, -0.018), (0.3, 0.014), (0.03, 0.014))], (0.001, 0, 0), 'rail2', 0) for x in (6.28, 9.6)]; [m.tube([p(x, DECK) + V((0, -q * 0.26, 0)), p(x, 3.69) + V((0, -q * 0.26, 0))], 0.015, 'steel', 9) for x in (6.4, 7.355, 8.16, 9.2)]
        buoy(m, V((7.36, q * 1.475, 3.76)), q)
        c = [V((7.4, q * 1.45, 3.42)), V((7.38, q * 1.42, 3.36)), V((7.42, q * 1.36, 3.33)), V((7.6, q * 1.33, 3.325)), V((7.85, q * 1.37, 3.325)), V((7.7, q * 1.3, 3.33)), V((7.45, q * 1.32, 3.335))]; m.tube(c, 0.017, 'rope2', 7); m.tube([V((7.4, q * 1.45, 3.42)), V((7.37, q * 1.4, 3.657))], 0.012, 'rope2', 7)
    # across the after end, open in the middle at the ladder. Judged
    for q in (1, -1): [m.tube([V((6.3, q * 1.28, z)), V((6.3, q * 0.42, z))], r, 'steel', 9) for z, r in ((top, 0.019), (mid, 0.013), (low, 0.013))]; m.tube([V((6.3, q * 0.42, DECK)), V((6.3, q * 0.42, top))], 0.0165, 'steel', 10)
    for q in (1, -1): m.rail([V((5.72, q * 0.4, F)), V((6.03, q * 0.4, 3.2)), V((6.06, q * 0.4, 3.98)), V((6.3, q * 0.42, 4.0))], 0.02, 0.12, 'steel')
    for z in np.arange(1.12, 3.2, 0.26): x = 5.72 + 0.31 * (z - F) / 2.34; m.box((x - 0.045, x + 0.045), (-0.4, 0.4), (z - 0.014, z + 0.014), 'steel', 0.006)

def buoy(m, at_, q, R=0.285, r=0.078):  # red at the head and foot, white at the sides
    n = 48; m.sheet([[at_ + V((-q * math.sin(a) * (R + r * math.cos(b)), 0.62 * r * math.sin(b) * q, math.cos(a) * (R + r * math.cos(b)))) for b in np.linspace(0, 2 * math.pi, 15)] for a in np.linspace(0, 2 * math.pi, n + 1)], 'redb', face=lambda i, j: 'redb' if (i + 6) % 24 < 12 else 'tub'); [m.tube([at_ + V((math.sin(a) * (R + 0.09 + 0.03 * math.sin(2 * (a - a0)) ** 2), 0, math.cos(a) * (R + 0.09 + 0.03 * math.sin(2 * (a - a0)) ** 2))) for a in np.linspace(a0, a0 + math.pi / 2, 12)], 0.006, 'line', 6) for a0 in np.radians((45, 135, 225, 315))]

def aloft(m):
    r = 0.021; hoop = lambda foot, top: m.rail([V(foot), V(top), flip(V(top), -1), flip(V(foot), -1)], r, 0.2, 'steel'); A, B = ((9.3, 1.455, 3.68), (9.47, 1.12, 5.11)), ((9.943, 1.4, 3.83), (9.76, 1.04, 5.12)); hoop(*A); hoop(*B); mix = lambda h, k: V(h[0]).lerp(V(h[1]), k)
    for q in (1, -1):
        f = lambda p: flip(V(p), q); [m.turned([(0, 0.05), (0.01, 0.048), (0.014, 0.024)], f(h[0]), (0, 0, 1), 'steel', 14) for h in (A, B)]; m.tube([f(mix(A, 0.73)), f(mix(B, 0.7))], 0.013, 'steel', 8); m.tube([f((9.62, 0.52, DECK)), f((9.62, 0.52, 5.11))], 0.02, 'steel', 10); m.turned([(0, 0.05), (0.01, 0.048), (0.014, 0.024)], f((9.62, 0.52, DECK)), (0, 0, 1), 'steel', 14)
    [m.beam((9.47, y, 5.112), (9.76, y, 5.122), 0.05, 0.012, 'steel') for y in (-0.88, -0.64, -0.42, -0.14, 0.14, 0.43, 0.66, 0.8)]
    for x in (9.44, 9.66): m.rail([(x, 0.31, 5.12), (x, 0.31, 5.415), (x, -0.31, 5.415), (x, -0.31, 5.12)], 0.014, 0.12, 'steel')
    m.box((9.4, 9.7), (-0.16, 0.16), (5.42, 5.434), 'steel', 0.003); c = V((9.55, 0, 5.434)); m.turned([(0, 0.17), (0.004, 0.19), (0.075, 0.225), (0.08, 0.232)], c, (0, 0, 1), 'blue2', 44); m.turned([(0.078, 0.232), (0.084, 0.256), (0.1, 0.262), (0.15, 0.26), (0.2, 0.245), (0.228, 0.2), (0.24, 0.1), (0.242, 0)], c, (0, 0, 1), 'tub', 44)
    for a0 in (0.5, 2.6, 4.7):
        n0 = len(m.parts); m.words('Raymarine', (0, 0, 0), (1, 0, 0), (0, 0, 1), 0.034, 'blue2', wide=1.35)
        for me in m.parts[n0:]:
            for v in me.vertices: a = a0 + v.co.x / 0.262; rr = 0.264 - v.co.y * 0.4; v.co = c + V((rr * math.cos(a), rr * math.sin(a), 0.105 + v.co.z))
    for y in (-0.13, 0.13): m.turned([(0, 0), (0, 0.05), (0.09, 0.05), (0.1, 0.04), (0.1, 0)], (9.56, y, 5.23), (0, 0, -1), 'dark', 18)
    for y, z0, z1 in ((-1.17, 4.72, 5.95), (-0.42, 5.12, 6.22), (0.43, 5.12, 6.22)): b = V((9.53, y, z0)); m.tube([b, b + V((0, 0, 0.14))], 0.018, 'steel', 10); m.tube([b + V((0, 0, 0.1)), b + V((0, 0.002, 0.5)), V((9.525, y + 0.03, z1))], [0.017, 0.014, 0.008], 'whip', 9)
    m.tube([(9.57, -0.64, 5.12), (9.575, -0.65, 5.86)], 0.013, 'slate', 9); m.box((9.555, 9.6), (-0.675, -0.625), (5.85, 5.91), 'grey2', 0.008)
    for y, x in ((-0.885, 9.55), (0.76, 9.42)): m.tube([(x, y, 5.12), (x, y, 5.24)], 0.012, 'tub', 8); m.turned([(0, 0.03), (0.02, 0.062), (0.045, 0.068), (0.06, 0.06), (0.068, 0)], (x, y, 5.24), (0, 0, 1), 'tub', 22)
    m.turned([(-0.06, 0.0), (-0.055, 0.05), (0.0, 0.055), (0.05, 0.035), (0.12, 0.024), (0.24, 0.03), (0.33, 0.06), (0.4, 0.105), (0.41, 0.108), (0.405, 0.09), (0.36, 0.04), (0.3, 0.015), (0.3, 0)], (9.44, 0.655, 5.24), (1, 0, 0), 'tub', 26); [m.box((x - 0.02, x + 0.02), (0.63, 0.68), (5.12, 5.2), 'tub', 0.006) for x in (9.47, 9.72)]; m.box((9.36, 9.5), (0.58, 0.74), (5.13, 5.2), 'tub', 0.02); m.tube([(9.5, 0.62, 5.28), (9.5, 0.62, 5.5)], 0.005, 'whip', 6)

AFT = 6.14
def cabin(m):
    for q in (1, -1): house(m, q)
    X = lambda y, z: V((C_('front', z).x, y, z)); wall(m, [X(-0.295, 2.4), X(0.295, 2.4), X(0.295, HI), X(-0.295, HI)], [X(-0.195, 2.478), X(0.195, 2.478), X(0.193, 2.985), X(-0.193, 2.985)], r=0.075, thick=0.05, seal=1.5)
    def wiper(o, d, out_, s=1.0): o = V(o) + V(out_) * 0.03; d = V(d); m.box((o.x - 0.03, o.x + 0.03), (o.y - 0.04, o.y + 0.04), (o.z - 0.025, o.z + 0.03), 'dark', 0.008); b = o + d * 0.62; m.tube([o, o.lerp(b, 0.5) + V(out_) * 0.02, b], 0.008, 'dark', 6); m.beam(o + d * 0.3 + V((0, 0.035, 0)), o + d + V((0, 0.02, 0)), 0.014, 0.014, 'dark'); m.tube([o + V((0, 0.05, -0.01)), b + V((0, 0.03, 0))], 0.005, 'dark', 6)
    for y in (-0.52, 0.0, 0.5): wiper(X(y, 3.05), X(y - 0.12, 2.62) - X(y, 3.05), (1, 0, -0.4))
    for q in (1, -1): a = C_('front', 3.05).lerp(C_('slant', 3.05), 0.45); b = C_('front', 2.65).lerp(C_('slant', 2.65), 0.2); wiper(flip(a, q), flip(b - a, q), flip(V((0.75, 0.6, -0.3)), q))
    # the back of it, judged: a doorway with a varnished frame, a window each side
    B = lambda y, z: V((C_('aft', z).x, y, z)); yo = lambda z: C_('aft', z).y
    for q in (1, -1):
        c = [B(q * 0.42, LEDGE), B(q * yo(LEDGE), LEDGE), B(q * yo(HI), HI), B(q * 0.42, HI)]; h = [B(q * 0.6, 2.32), B(q * 1.2, 2.32), B(q * 1.32, 3.02), B(q * 0.6, 3.02)]; r = (lambda c: [c[1], c[0], c[3], c[2]]) if q > 0 else (lambda c: c); wall(m, r(c), r(h), r=0.07, thick=0.04); m.slab([B(q * 0.36, LEDGE - 0.02), B(q * 0.46, LEDGE - 0.02), B(q * 0.46, HI), B(q * 0.36, HI)], (0.06, 0, 0), 'door', 0.004)
    m.slab([B(-0.36, 3.06), B(0.36, 3.06), B(0.36, HI), B(-0.36, HI)], (0.06, 0, 0), 'door', 0.004); m.box((AFT + 0.05, 7.76), (-0.47, 0.47), (F, F + 0.02), 'sole', 0); [m.box((7.76 + 0.3 * i, 8.1 + 0.3 * i), (-0.46, 0.46), (F, F + 0.13 + 0.13 * i), 'white', 0.006) for i in range(2)]
    # inside, judged: floor, linings, a dash across the front, the wheel, a seat each side
    m.box((8.3, 12.3), (-1.18, 1.18), (1.22, 1.26), 'sole', 0); m.box((11.9, 12.4), (-0.88, 0.88), (2.1, 2.42), 'dash', 0.05); m.sheet([[(12.3, y, z) for y in (-0.88, 0.88)] for z in (1.24, 2.25)], 'inside')
    for q in (1, -1): m.sheet([[(x, q * 1.28, z) for z in (1.24, 2.2)] for x in (8.0, 10.3)], 'inside'); m.box((8.6, 10.2), sorted((q * 0.75, q * 1.25)), (1.26, 1.72), 'door', 0.02); m.box((8.6, 10.2), sorted((q * 0.75, q * 1.25)), (1.72, 1.8), 'dash', 0.03); m.box((8.6, 10.2), sorted((q * 1.17, q * 1.26)), (1.8, 2.2), 'dash', 0.03)
    [m.box((12.0, 12.07), (y - 0.16, y + 0.16), (2.4, 2.62), 'dark', 0.015) for y in (-0.2, 0.3)]; c = V((11.8, -0.45, 2.2)); m.tube([c + V((0.05 * math.sin(a), 0.22 * math.cos(a), 0.22 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 29)], 0.014, 'dark', 8); [m.tube([c, c + V((0.05 * math.sin(a), 0.22 * math.cos(a), 0.22 * math.sin(a)))], 0.008, 'steel', 6) for a in (0.5, 2.6, 4.7)]
    m.tube([(11.2, -0.45, 1.24), (11.2, -0.45, 1.85)], 0.04, 'steel', 12); m.box((10.98, 11.42), (-0.67, -0.23), (1.85, 1.95), 'dark', 0.04); m.box((10.95, 11.04), (-0.66, -0.24), (1.95, 2.42), 'dark', 0.035)

def gear(m):
    top = lambda x, o=0.06, h=0.03: edge(x) - out(x) * o + V((0, 0, h)); foot = lambda p: m.turned([(0, 0.032), (0.006, 0.031), (0.008, 0.016)], p, (0, 0, 1), 'steel', 12)
    def rail(a, b, h, posts, q, lean=0.09, r=0.0145):
        mid = [flip(top(x) + V((0, 0, h)), q) for x in np.linspace(a + lean, b - lean, max(3, int((b - a) / 0.35)))]; m.rail([flip(top(a), q)] + mid + [flip(top(b), q)], r, 0.09, 'steel')
        for x in list(posts) + [a, b]:
            p = flip(top(x), q); foot(p)
            if x in posts: m.tube([p, p + V((0, 0, h))], r * 0.9, 'steel', 9)
    coil = lambda p, q, n=8, w=0.2: [m.tube([p + V(((w + 0.02 * math.sin(i * 1.7)) * math.cos(a) * 1.1, -q * (0.0 + 0.012 * i) + (0.1 + 0.01 * i) * math.sin(a) * 0.6, 0.012 + 0.018 * (i // 2) + 0.03 * math.sin(a * 2 + i) ** 2)) for a in np.linspace(0, 2 * math.pi, 26)], 0.013, 'manila', 7) for i in range(n)]
    for q in (1, -1):
        f = lambda p: flip(p, q); rail(0.56, 4.83, 0.215, (2.03, 3.43), q); rail(5.3, 6.01, 0.215, (), q, 0.07); rail(6.17, 10.1, 0.25, (8.27,), q); rail(10.92, 11.52, 0.24, (), q, 0.07)
        # two high rails each side of her bow
        for path, posts in (((11.93, 0.0), (12.0, 0.39), (12.6, 0.395), (13.2, 0.4), (13.33, 0.0)), ()), (((13.93, 0.0), (14.02, 0.43), (14.25, 0.445), (14.55, 0.45), (14.7, 0.0)), ()): m.rail([f(top(x) + V((0, 0, h))) for x, h in path], 0.0165, 0.09, 'steel'); [foot(f(top(path[i][0]))) for i in (0, -1)]
        for x, h in ((0.284, 0.21), (5.147, 0.19), (10.59, 0.2)):  # posts to tie up to
            p = f(top(x, 0.075)); m.box((p.x - 0.055, p.x + 0.055), (p.y - 0.055, p.y + 0.055), (p.z - 0.3, p.z + h), 'post', 0.02); coil(p, q, 6, 0.17)
    b = lambda y: V((0.07, y, R1 + 0.03)); m.rail([b(2.02)] + [b(y) + V((0, 0, 0.235)) for y in np.linspace(1.93, -1.93, 9)] + [b(-2.02)], 0.0145, 0.09, 'steel'); [(m.tube([b(y), b(y) + V((0, 0, 0.235))], 0.013, 'steel', 9), foot(b(y))) for y in (0.72, -0.72)]; [foot(b(y)) for y in (2.02, -2.02)]
    # the bow: the anchor's roller between two cheeks, twin bits on a plate
    e = V((14.93, 0, 2.42)); [m.slab([e + V((x, y, z)) for x, z in ((-0.32, 0.0), (-0.2, 0.09), (-0.09, 0.2), (-0.05, 0.215), (0.02, 0.17), (0.1, 0.1), (0.1, 0.0))], (0, 0.01, 0), 'bar', 0.002) for y in (-0.092, 0.082)]; m.box((14.5, 15.02), (-0.09, 0.09), (2.413, 2.43), 'steel', 0.003); m.turned([(-0.07, 0.06), (-0.04, 0.038), (0, 0.032), (0.04, 0.038), (0.07, 0.06)], e + V((0.05, 0, 0.09)), (0, 1, 0), 'bronze', 16)
    m.box((13.2, 13.7), (-0.28, 0.28), (FORE, FORE + 0.02), 'white', 0.01); [m.turned([(0, 0.06), (0.03, 0.05), (0.22, 0.05), (0.25, 0.066), (0.27, 0.066), (0.29, 0.04), (0.29, 0)], (13.45, y, FORE + 0.02), (0, 0, 1), 'steel', 20) for y in (-0.135, 0.135)]; m.tube([(13.45, -0.24, FORE + 0.16), (13.45, 0.24, FORE + 0.16)], 0.016, 'steel', 10)
    # her fenders: two kept on the bow, two balls and a long one over the starboard side
    def ball(c, r, axis, mat, cap): a = V(axis).normalized(); c = V(c); m.turned([(-r * math.cos(t), max(0.001, r * math.sin(t))) for t in np.linspace(0, math.pi * 0.84, 22)], c, a, mat, 36); m.turned([(r * 0.876, r * 0.482), (r * 1.0, r * 0.4), (r * 1.2, r * 0.22), (r * 1.33, r * 0.15), (r * 1.4, r * 0.13), (r * 1.41, 0)], c, a, cap, 30); return c + a * r * 1.38
    ball((13.0, 1.33, 2.12), 0.33, (-0.6, 0.35, -0.2), 'tub', 'fender'); ball((13.35, -1.35, 2.38), 0.33, (0.7, 0.2, 0.25), 'tub', 'fender')
    for x, z, r in ((11.7, 0.867, 0.235), (13.3, 0.752, 0.315)): y = max(at(x, max(z, 0.4)).y + r * 0.93, edge(x).y + 0.1); e = ball((x, -y, z), r, (0, 0.02, 1), 'tub', 'fender'); t = flip(top(x, 0.02), -1); m.tube([e, flip(edge(x) + out(x) * 0.11 + V((0, 0, -0.1)), -1), t + V((0, 0, 0.02)), flip(top(x, 0.06), -1) + V((0, 0, 0.36 if x > 12 else 0.2))], 0.01, 'line', 7)
    x, r = 10.18, 0.125; c = V((x, -max(at(x, 0.95).y + r, edge(x).y + 0.11), 0.7)); m.turned([(-0.31, 0), (-0.3, 0.05), (-0.27, r * 0.9), (-0.2, r), (0.2, r), (0.27, r * 0.9), (0.3, 0.05), (0.31, 0)], c, (0, 0, 1), 'tub', 24); m.turned([(0.24, r * 0.98), (0.285, r * 0.8), (0.33, 0.05), (0.36, 0.03), (0.37, 0)], c, (0, 0, 1), 'fender', 24); m.turned([(0.25, r * 0.96), (0.3, r * 0.6), (0.33, 0)], c, (0, 0, -1), 'fender', 24); m.tube([c + V((0, 0, 0.35)), flip(edge(x) + out(x) * 0.11 + V((0, 0, -0.1)), -1), flip(top(x), -1) + V((0, 0, 0.03))], 0.01, 'line', 7)
    ensign(m, V((0.06, 0.0, R1 + 0.02)), (-0.28, 0.0, 1.22), (0.75, 0.42), (0.36, 0.06, -0.92))

def boat():
    m = Vessel('meridian'); O.hull(m, GREEN, SLOTS, ((4.626, 0.926), (10.083, 0.872)), ((1.052, 0.958), (8.081, 0.914), (11.609, 1.442)), ((6.13, 5.29, 0.92), (11.5, 10.86, 1.33)), {1: (14.55, 1.985), -1: (14.55, 1.985)}, 12.78, R1, 0.26); m.skin = m.wall(); strakes(m)
    O.well(m, AFT + 0.06, R1, (0.65, 1.3, 1.95, 2.6, 3.25, 3.9, 4.55, 5.2, 6.8, 7.5, 8.2, 8.9, 9.6, 10.3, 12.35, 12.95, 13.5), ((0.5, 5.1),), ((1.3, 2.9), (3.4, 5.0))); cabin(m); names(m); above(m); deck(m); aloft(m); gear(m); m.bend(0, lambda p: p + V((0, 0, LIFT))); return finish(m)
def finish(m):
    L_ = L.gloss; flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); return m.done({**O.looks(), 'hull': L_((0.003, 0.062, 0.033), 0.16, 0.12, 0.03, (0.05, 0.14, 0.1), 0.2), 'roof': L_((0.022, 0.135, 0.085), 0.4, 0.3, 0.04, (0.07, 0.22, 0.16), 0.42), 'lowcap': L_((0.05, 0.05, 0.035), 0.3, 0.3, 0.1, (0.16, 0.12, 0.05), 0.5), 'cap': L_((0.02, 0.15, 0.09), 0.3, 0.2, 0.05, (0.1, 0.25, 0.18), 0.35), 'boot': L_((0.42, 0.6, 0.64), 0.4, 0.35, 0.12, (0.3, 0.4, 0.38), 0.5), 'topside': flat((0.6, 0.6, 0.6)), 'seam': flat((0.003, 0.028, 0.016), 0.6), 'oval': flat((0.004, 0.035, 0.02), 0.5), 'bar': L_((0.3, 0.26, 0.18), 0.3, 0.3, 0.1, (0.2, 0.18, 0.12), 0.5), 'rail2': O.grain((0.075, 0.018, 0.012), (0.14, 0.036, 0.022)), 'canvas': flat((0.012, 0.022, 0.035), 0.85), 'seatw': L_((0.62, 0.62, 0.58), 0.3, 0.12, 0.02, rough=0.4), 'redb': L_((0.62, 0.02, 0.015), 0.3, 0.3, 0.04, rough=0.45), 'rope2': flat((0.02, 0.16, 0.5), 0.8), 'blue2': flat((0.012, 0.05, 0.2), 0.35)})

# where each photograph was taken from, as in k50.py: Simplon's 2836 and 2935, and 09-GH-01
SHOTS = (('P', (129.3367, 67.347, 4.5464 + LIFT, 7.5282, 0.3861, 2.268 + LIFT, 9.5488, 770.0, 512.0, -0.0162), (240, 60, 1320, 800)), ('Q', (53.1658, 71.0943, 3.6016 + LIFT, 6.9128, 0.4782, 4.9936 + LIFT, 8.5209, 770.0, 512.0, -0.0071), (310, 400, 1190, 840)), ('R', (41.244, -21.2758, 4.1726 + LIFT, 7.8908, 0.2966, 2.4838 + LIFT, 8.0049, 770.0, 512.0, 0.0385), (320, 220, 1170, 780)))
if __name__ == '__main__': O.run(boat(), SHOTS)
