# The green ketch: an old wooden motor sailer, green over red, on a mooring at St Mary's on 27 July 2012. One photograph, of her port side from abeam and about 100 m off (Nicholas Kaye, flickr.com/photos/nickkaye/7902907540). Her name is not known.
# So far off every height and length along her can be read straight off it. Her lifebuoy, taken as the usual 30 inches, gives the scale: 18.4 m on deck, good to about 1 m. Andy's list has her as one of the boats worth modelling.
# Seen: sheer, bow, stern, paint lines, bulwark planks, both masts, booms, bowsprit, rolled red jib, white staysail, hatches, wheelhouse and its windows, chain plates and rigging. Judged: her beam (5 m), how round her bow and stern are, her starboard side, the deck, the ends of the wheelhouse, and what is under water. x runs from the stern to the bow, y to port, 0 is the water.
from gallos import *
S_ = 39.5; X_ = lambda px: (1017 - px) / S_; Z_ = lambda py: (655 - py) / S_; XZ = lambda px, py: (X_(px), Z_(py))
def line(pts): a = sorted(XZ(*p) for p in pts); return Curve([p[0] for p in a], [p[1] for p in a], extrapolate=True)
RAIL = line([(290, 516), (300, 526), (325, 534), (350, 540), (400, 556), (450, 563.5), (500, 571), (550, 577), (600, 582), (650, 585), (700, 587), (750, 588.5), (800, 589), (850, 588.5), (900, 586), (950, 583), (1003, 576.5), (1014, 575)])
PLANK = line([(288, 554), (300, 558), (325, 566), (350, 572.5), (400, 581), (450, 588.5), (500, 595), (550, 601), (600, 607), (650, 611), (700, 614), (750, 615.5), (800, 616), (850, 615.5), (900, 613), (950, 608.5), (1000, 602.5), (1018, 600)])
RED = line([(300, 590.5), (325, 601), (350, 612), (375, 619.5), (400, 626), (450, 638.5), (500, 646), (550, 648.5), (650, 648.5), (850, 648.5), (950, 648), (1018, 647)])
STEM = Curve([-1.9, -1.5, -0.8] + [Z_(y) for y in (655, 640, 620, 600, 580, 560, 540, 515)], [14.2, 16.2, 17.3] + [X_(x) for x in (317.5, 313, 307, 301, 297, 293.5, 291, 290)]); AFT = Curve([-1.9, -1.2, -0.5] + [Z_(y) for y in (655, 648, 640, 620, 605, 600, 576)], [1.9, 1.6, 1.0] + [X_(x) for x in (1002, 1011, 1015.5, 1016.5, 1014, 1010.5, 1003.5)])
WIDE = Curve([-1.9, -1.5, -1.1, -0.6, 0.0, 0.7, 1.5, 3.6], [0.07, 0.10, 0.62, 1.55, 2.2, 2.45, 2.5, 2.5])
def half(x, z):  # half her width at a place on her side
    a, f = float(AFT(z)), float(STEM(z)); v = min(1, max(0, (x - a) / (f - a))); w = soft(z, -0.4, 2.0); af = 0.30 + 0.12 * (1 - w); p = lerp(1.7, 2.6, w); aft = (1 - (1 - min(1, v / af)) ** p) ** (1 / lerp(1.35, 2.1, w)); fore = 1 - max(0, (v - 0.45) / 0.55) ** lerp(1.9, 2.9, w); return float(WIDE(z)) * aft * fore
K = np.concatenate([0.10 * np.linspace(0, 1, 12)[:-1] ** 1.9, np.linspace(0.10, 0.90, 46), 1 - 0.10 * np.linspace(0.94, 0, 13) ** 1.5])
def on(v, z, o=0.0, q=1):  # a place on her side: v from her stern to her stem along the line z, a curve or a height; o: further out
    f = z if callable(z) else (lambda x: z); x = 18.4 * v
    for _ in range(12): h = float(f(x)); x = lerp(float(AFT(h)), float(STEM(h)), v)
    return V((x, q * (half(x, h) + o * min(1, 6 * min(v, 1 - v) + 0.2)), h))
mid = lambda a, b, t, o=0.0: (lambda x: lerp(float(a(x)), float(b(x)), t) + o)
DECK = lambda x: float(RAIL(x)) - 0.78

def hull(m):
    for q in (1, -1):
        skin = lambda a, b, n, mat, o=0.0: m.sheet([[on(v, mid(a, b, t), o, q) for t in np.linspace(0, 1, n)] for v in K], mat, flip=q > 0)
        water = lambda h: (lambda x: h)
        for lo, hi, n in ((-1.48, -1.1, 4), (-1.1, -0.5, 6), (-0.5, 0.0, 5)): skin(water(lo), water(hi), n, 'foul')
        skin(water(0.0), RED, 6, 'foul'); skin(RED, PLANK, 12, 'hull')
        # the bulwark: three planks of bare wood above a dark seam, each standing a little proud of the next
        m.sheet([[on(v, mid(PLANK, RAIL, t), -0.006, q) for t in (-0.03, 0.34, 0.68, 0.99)] for v in K], 'seam', flip=q > 0)
        for k, (t0, t1) in enumerate(((0.03, 0.34), (0.35, 0.67), (0.68, 0.965))): o = 0.012 + 0.006 * (k == 0); m.sheet([[on(v, mid(PLANK, RAIL, t), d, q) for t, d in ((t0, 0.0), (t0 + 0.004, o), (lerp(t0, t1, 0.5), o + 0.003), (t1 - 0.004, o), (t1, 0.0))] for v in K], f'old{k}', flip=q > 0)
        m.tube([on(v, PLANK, 0.008, q) for v in K], 0.022, 'black', 8); cap = lambda o, h: [on(v, RAIL, o, q) + V((0, 0, h)) for v in K]; R = [cap(*c) for c in ((0.05, -0.035), (0.055, 0.01), (0.045, 0.02), (-0.13, 0.02), (-0.14, 0.01), (-0.135, -0.035), (0.05, -0.035))]; m.sheet([list(r) for r in zip(*R)], 'cap', flip=q > 0, smooth=False)
        m.sheet([[on(v, mid(RAIL, RAIL, 0, -d), -0.10 - 0.02 * d, q) for d in (0, 0.25, 0.5, 0.8)] for v in K], 'inside', flip=q < 0)
        m.tube([on(v, RED, 0.0, q) for v in K], 0.005, 'foul', 5)
    edge = [on(v, DECK, -0.12) for v in K[2:-2]]; m.sheet([[(p.x, p.y * t, p.z + 0.06 * (1 - t * t)) for t in np.linspace(-1, 1, 15)] for p in edge], 'deck')
    # keel, stem and stern posts
    for z0, z1, w in ((-1.95, -1.46, 0.10),): m.slab([(1.75, -w, z0), (1.75, -w, z1 + 0.1), (16.35, -w, z1 + 0.1), (14.1, -w, z0)], (0, 2 * w, 0), 'foul', 0.02)
    for zs, mat in ((np.linspace(-1.5, Z_(594), 14), 'foul'), (np.linspace(Z_(594), Z_(513), 12), 'stem')): m.sheet([[(float(STEM(z)) + dx, y, z + 0.0) for dx, y in ((-0.16, -0.13), (0.03, -0.10), (0.075, -0.05), (0.075, 0.05), (0.03, 0.10), (-0.16, 0.13))] for z in zs], mat if mat == 'stem' else 'stem')
    m.box((X_(296), X_(288.5)), (-0.09, 0.09), (Z_(522), Z_(513)), 'stem', 0.02); m.slab([(0.95, -0.03, -1.75), (1.62, -0.03, -1.75), (1.42, -0.03, 0.1), (0.9, -0.03, 0.1)], (0, 0.06, 0), 'foul', 0.02); c = V((1.72, 0, -0.95)); m.tube([c, c + V((0.5, 0, 0.05))], 0.05, 'foul', 12)
    for k in range(3): a = k * 2.094; u = V((0, math.cos(a), math.sin(a))); w = V((0, -math.sin(a), math.cos(a))); m.slab([c + u * 0.07 - w * 0.05, c + u * 0.36 - w * 0.14 + V((0.06, 0, 0)), c + u * 0.44 + V((0.03, 0, 0)), c + u * 0.33 + w * 0.13 - V((0.05, 0, 0)), c + u * 0.07 + w * 0.05], (0.014, 0, 0), 'bronze', 0.004)
    # freeing ports in the lowest plank, and a hawse hole forward
    for q in (1, -1):
        tree = m.wall(); hit = lambda x, z, o: tree.ray_cast(V((x, q * 5, z)), V((0, -q, 0)))[0] + V((0, q * o, 0))
        for x0, x1 in ((700, 723), (764, 788)): m.slab([hit(X_(x), Z_(y), 0.004) for x, y in ((x0, 612.5), (x1, 613), (x1, 609), (x0, 608.5))], (0, q * 0.006, 0), 'black', 0)
        h = hit(X_(452), Z_(576), 0.0); m.turned([(-0.03, 0.075), (0.012, 0.075), (0.02, 0.06), (0.014, 0.045), (0.006, 0)], h, (0, q, 0), 'iron', 20); [m.box((X_(x + 3), X_(x - 3)), sorted((q * (half(X_(x), 1.5) - 0.04), q * (half(X_(x), 1.5) + 0.03))), (Z_(613), Z_(591)), 'rusty', 0.006) for x in (793, 827)]; m.turned([(0.008, 0.045), (0.017, 0.0)], h, (0, q, 0), 'black', 20)

def chains(m, px, top, r=0.013, low=625, q=1, mat='wire'):  # a shroud down to its dead eyes, and the strap down her side
    x = X_(px); z = float(RAIL(x)); tree = CH['tree']; foot = V((x, q * (half(x, z) + 0.09), z + 0.05)); d = (V(top) - foot).normalized(); a, b = foot + d * 0.12, foot + d * 0.95
    m.tube([b, V(top)], r, mat, 6)
    for p in (a, b): m.turned([(-0.05, 0.05), (-0.035, 0.09), (0.035, 0.09), (0.05, 0.05)], p, (0.15, q, 0), 'block', 18); m.turned([(-0.052, 0.0), (-0.052, 0.045)], p, (0.15, q, 0), 'black', 12)
    for k in (-0.045, 0, 0.045): m.tube([a + V((k, 0, 0)), b + V((-k * 0.6, 0, 0))], 0.008, 'hemp', 5)
    zs = np.linspace(z + 0.14, Z_(low), 9); path = [V((x + 0.10 * (z - h), q * (half(x + 0.10 * (z - h), h) + 0.03), h)) for h in zs]; m.tube(path, 0.022, 'iron', 7); m.turned([(0, 0.035), (0.02, 0.03), (0.025, 0)], path[-1], (0, q, 0), 'iron', 10)
CH = {}

def spar(m, a, b, r, mat='spar', n=20): a, b = V(a), V(b); m.sheet([[a.lerp(b, t) + (b - a).to_track_quat('X', 'Z').to_matrix() @ V((0, rr * math.cos(w), rr * math.sin(w))) for w in np.linspace(0, 2 * math.pi, 19)] for t, rr in zip(np.linspace(0, 1, n), r if callable(r) is False and len(np.shape(r)) else [r] * n)], mat, flip=True); [m.turned([(0, e), (0.01, e * 0.7), (0.014, 0)], p, d, mat, 18) for p, d, e in ((b, b - a, (r[-1] if len(np.shape(r)) else r)), (a, a - b, (r[0] if len(np.shape(r)) else r)))]

def furl(m, a, b, r0, r1, mat, seed, ties=12, sag=0.0, n=90):  # a sail rolled up along a boom: full at a, thin at b, tied
    a, b = V(a), V(b); d = (b - a); q = d.to_track_quat('X', 'Z').to_matrix(); rng = np.random.default_rng(seed); ph = rng.uniform(0, 6, 8); tie = np.linspace(0.06, 0.96, ties); rows = []
    for t in np.linspace(0, 1, n): pinch = 1 - 0.22 * max(math.exp(-((t - k) / 0.008) ** 2) for k in tie); R = lerp(r0, r1, t) * pinch * (0.9 + 0.1 * math.sin(23 * t + ph[0])); rows.append([a + d * t - V((0, 0, sag * math.sin(math.pi * t))) + q @ V((0, R * math.cos(w) * (1 + 0.16 * math.sin(3 * w + ph[1] + 9 * t) + 0.09 * math.sin(7 * w - 14 * t + ph[2])), R * 1.25 * math.sin(w) * (1 + 0.13 * math.sin(4 * w + ph[3] - 11 * t)))) for w in np.linspace(0, 2 * math.pi, 29)])
    m.sheet(rows, mat, flip=True)
    for k in tie: R = lerp(r0, r1, k) * 0.93; c = a + d * k; m.tube([c + q @ V((0, R * math.cos(w), R * 1.27 * math.sin(w))) for w in np.linspace(0, 2 * math.pi, 20)], 0.012, 'line', 5)

def rig(m):
    CH['tree'] = None; M, Z = X_(499), X_(907); deckM, deckZ = DECK(M), DECK(Z); mt, zt = V((X_(503.5), 0, Z_(108))), V((X_(903), 0, Z_(231)))
    taper = lambda a, b, n=20: [lerp(a, b, t ** 1.4) for t in np.linspace(0, 1, n)]
    spar(m, (M, 0, deckM), mt, taper(0.155, 0.105), 'mast'); spar(m, (Z, 0, deckZ), zt, taper(0.14, 0.095), 'mast')
    for c, r in ((mt, 0.115), (zt, 0.105)): m.turned([(-0.25, r), (-0.24, r + 0.02), (-0.12, r + 0.02), (-0.11, r)], c, (0, 0, 1), 'iron', 22)
    at = lambda px0, top, dk: (lambda z: V((lerp(px0, top.x, (z - dk) / (top.z - dk)), 0, z))); main, miz = at(M, mt, deckM), at(Z, zt, deckZ)
    for z in (Z_(162), Z_(197), Z_(217), Z_(238)): c = main(z); m.turned([(-0.05, 0.14), (-0.045, 0.16), (0.045, 0.16), (0.05, 0.14)], c, (0, 0, 1), 'iron', 22); m.tube([c, c + V((-0.27, 0, -0.02))], 0.018, 'iron', 8); m.turned([(-0.04, 0.04), (-0.03, 0.075), (0.03, 0.075), (0.04, 0.04)], c + V((-0.28, 0, -0.12)), (0, 1, 0), 'block', 16)
    # the aerial pole on the fore side of her main mast, with its wind vane, and the spare spar hoisted below it
    c = main(Z_(205)); spar(m, c + V((0.20, 0, 0)), (X_(497.5), 0, Z_(96)), 0.032, 'iron', 2); [m.tube([(X_(497.5) - 0.02, 0, z), main(z)], 0.014, 'iron', 6) for z in (Z_(200), Z_(150), Z_(116))]; t = V((X_(497.5), 0, Z_(96))); m.tube([t, t + V((0, 0, 0.16))], 0.008, 'iron', 6); m.tube([t + V((-0.24, 0, 0.17)), t + V((0.3, 0, 0.13))], 0.008, 'iron', 6); m.slab([t + V((-0.3, 0, 0.10)), t + V((-0.14, 0, 0.13)), t + V((-0.14, 0, 0.21)), t + V((-0.3, 0, 0.25))], (0, 0.004, 0), 'iron', 0); m.turned([(0, 0.05), (0.14, 0.05), (0.16, 0)], t + V((0, 0, -0.14)), (0, 0, 1), 'marks', 14)
    spar(m, (X_(497), 0.12, Z_(470)), (X_(496.5), 0.10, Z_(197)), 0.045, 'grey', 4)
    # bowsprit and its gear; the big jib rolled in its red cover, the staysail in white
    b0, b1 = V((X_(345), 0, Z_(545))), V((X_(132), 0, Z_(497))); spar(m, b0, b1, [lerp(0.13, 0.085, t) for t in np.linspace(0, 1, 20)], 'grey'); m.turned([(-0.05, 0.095), (-0.04, 0.12), (0.04, 0.12), (0.05, 0.095)], b1.lerp(b0, 0.02), b1 - b0, 'iron', 20)
    st = V((X_(313), 0, Z_(636))); m.tube([b1.lerp(b0, 0.03), st + V((0.08, 0, 0))], 0.02, 'iron', 8)
    for q in (1, -1): x = X_(318); m.tube([b1.lerp(b0, 0.03), (x, q * (half(x, 2.75) + 0.02), 2.75)], 0.013, 'wire', 6)
    def rolled(a, b, r0, r1, mat, turns, sag=0.0, n=100):
        a, b = V(a), V(b); d = b - a; q = d.to_track_quat('X', 'Z').to_matrix(); m.sheet([[a + d * t - V((0, 0, sag * math.sin(math.pi * t))) + q @ V((0, rr * math.cos(w), rr * math.sin(w))) for w in np.linspace(0, 2 * math.pi, 15) for rr in (lerp(r0, r1, t) * min(1, 0.35 + 14 * t, 0.35 + 14 * (1 - t)) * (1 + 0.10 * math.sin(w - turns * t)),)] for t in np.linspace(0, 1, n)], mat, flip=True)
    head = V((X_(498), 0, Z_(114))); j0, j1 = V((X_(161), 0, Z_(491))), V((X_(477), 0, Z_(150))); m.tube([b1.lerp(b0, 0.10), j0], 0.02, 'iron', 8); m.turned([(0, 0.05), (0.02, 0.12), (0.05, 0.12), (0.07, 0.06), (0.2, 0.06)], j0 - (j1 - j0).normalized() * 0.18, j1 - j0, 'iron', 20); rolled(j0, j1, 0.085, 0.055, 'jib', 160, 0.28); m.tube([j1, head], 0.013, 'wire', 6)
    s0, s1, h2 = V((X_(401), 0, Z_(505))), V((X_(460), 0, Z_(302))), main(Z_(210)); m.tube([V((X_(394), 0, DECK(X_(394)))), s0], 0.018, 'iron', 8); rolled(s0, s1, 0.07, 0.035, 'canvas', 120); m.tube([s1, h2], 0.012, 'wire', 6); m.tube([(X_(430), 0.5, DECK(X_(430)) + 0.1), main(Z_(207))], 0.01, 'wire', 5)
    for q in (1, -1): m.tube([j0.lerp(j1, 0.39), (X_(405), q * 1.5, Z_(520)), (X_(470), q * 2.2, Z_(566))], 0.011, 'hemp', 5)
    # main boom on its gallows, the sail stowed along it
    g0, g1 = V((X_(503) - 0.2, 0, Z_(521))), V((X_(806), 0, Z_(500))); spar(m, g0, g1, [0.10 + 0.02 * math.sin(math.pi * t) for t in np.linspace(0, 1, 20)], 'mast'); furl(m, (X_(512), 0, Z_(511)), (X_(765), 0, Z_(499)), 0.15, 0.085, 'canvas', 3, 14); m.sheet([[V((X_(516) - 0.9 * u, 0.10 * math.sin(3 * u + 5 * t) * (1 - t) + 0.05, Z_(508) - t * (0.62 - 0.5 * u))) for t in np.linspace(0, 1, 9)] for u in np.linspace(0, 1, 11)], 'canvas', 0.012)
    gx = X_(748); [m.beam((gx, y, DECK(gx)), (gx, y, Z_(513)), 0.13, 0.12, 'brown', (1, 0, 0)) for y in (-0.95, 0.95)]; m.beam((gx, -1.15, Z_(511)), (gx, 1.15, Z_(511)), 0.16, 0.14, 'brown'); [m.slab([(gx - 0.05, y, Z_(524)), (gx - 0.05, y + s * 0.3, Z_(513)), (gx - 0.05, y, Z_(513))], (0.1, 0, 0), 'brown', 0.006) for y, s in ((-0.95, 1), (0.95, -1))]
    for px, top in ((633, main(Z_(238))), (672, main(Z_(238))), (790, mt - V((0, 0, 0.35)))): e = g0.lerp(g1, (g0.x - X_(px)) / (g0.x - g1.x)) + V((0, 0, 0.16)); m.tube([e, e + (top - e).normalized() * 0.35], 0.018, 'hemp', 6); m.turned([(-0.05, 0.05), (-0.03, 0.085), (0.03, 0.085), (0.05, 0.05)], e + (top - e).normalized() * 0.42, (0, 1, 0), 'block', 16); m.tube([e + (top - e).normalized() * 0.42, top], 0.010, 'hemp', 5)
    # mizzen boom and its tan sail, run out over the stern
    h0, h1 = V((X_(912) - 0.1, 0, Z_(523))), V((X_(1060), 0, Z_(518))); spar(m, h0, h1, [lerp(0.085, 0.055, t) for t in np.linspace(0, 1, 20)], 'mast'); furl(m, (X_(914), 0, Z_(527)), (X_(1050), 0, Z_(520)), 0.20, 0.13, 'tan', 8, 9); m.sheet([[V((X_(1000) - 1.15 * u, 0.13 * math.cos(6 * t) * math.sin(math.pi * u), Z_(523) - 0.72 * t * math.sin(math.pi * (0.12 + 0.8 * u)) ** 0.8)) for t in np.linspace(0, 1, 11)] for u in np.linspace(0, 1, 15)], 'tan', 0.02)
    m.tube([h1.lerp(h0, 0.05), zt - V((0, 0, 0.3))], 0.010, 'hemp', 5); m.tube([h1.lerp(h0, 0.3), (1.0, 0, float(RAIL(1.0)))], 0.012, 'hemp', 5)
    # shrouds and backstays on both sides
    for q in (1, -1):
        for px, top, low in ((483, main(Z_(217)), 618), (543, main(Z_(217)), 621), (513, mt - V((0, 0, 0.35)), 607)): chains(m, px, top + V((0, q * 0.1, 0)), low=low, q=q)
        chains(m, 617, mt - V((0, 0, 0.3)), low=627, q=q); chains(m, 858, miz(Z_(262)) + V((0, q * 0.1, 0)), low=640, q=q); chains(m, 890, miz(Z_(262)) + V((0, q * 0.1, 0)), low=611, q=q); chains(m, 935, miz(Z_(250)) + V((0, q * 0.1, 0)), low=630, q=q); m.tube([mt - V((0, 0, 0.4)), (X_(741), q * half(X_(741), 1.68), 1.72)], 0.010, 'wire', 5)
    c = main(Z_(320)); m.tube([c + V((-0.13, 0.35, 0.9)), V((X_(513), 2.45, Z_(565)))], 0.006, 'hemp', 4)  # the little flag at her main mast, red, yellow and red
    for a, b, mat in ((0, 0.25, 'red'), (0.25, 0.75, 'gold'), (0.75, 1, 'red')): m.sheet([[c + V((-0.17 - 0.38 * u, 0.42 + 0.035 * math.sin(7 * u + 2 * t), 0.13 - 0.26 * t)) for t in (a, (a + b) / 2, b)] for u in np.linspace(0, 1, 9)], mat, 0.003)
    f = V((X_(997), 0, float(RAIL(0.5)) + 0.02)); m.tube([f, f + V((-0.14, 0, 0.9))], 0.014, 'brown', 8); e = f + V((-0.14, 0, 0.86)); m.sheet([[e + V((-0.38 * u - 0.10 * t, 0.07 * math.sin(6 * u + 3 * t), -0.80 * t - 0.25 * u)) for t in np.linspace(0, 1, 9)] for u in np.linspace(0, 1, 9)], 'red', 0.003); m.sheet([[e + V((-0.19 * u - 0.05 * t, 0.07 * math.sin(3 * u + 1.5 * t) + 0.006, -0.40 * t - 0.125 * u)) for t in np.linspace(0, 1, 5)] for u in np.linspace(0, 1, 5)], 'navy', 0.006)

def house(m):
    x0, x1 = X_(900), X_(764); z0, z1 = DECK(6) - 0.02, Z_(512); w = 1.15; wins = [(X_(801), X_(790), Z_(537), Z_(519)), (X_(873), X_(862), Z_(535), Z_(520))]; seed = np.random.default_rng(2)
    # upright boards, cut round the two arched lights
    for q in (1, -1):
        xs = np.arange(x0, x1, 0.128)
        for i, x in enumerate(xs):
            b = min(x + 0.124, x1); cut = [s for s in wins if s[0] < b - 0.01 and s[1] > x + 0.01]; spans = [(z0, z1)] if not cut else [(z0, cut[0][2]), (cut[0][3], z1)]
            for lo, hi in spans: m.box((x, b), sorted((q * (w - 0.03), q * (w + 0.004 * seed.random()))), (lo, hi), 'board', 0.004)
        for a, b, c, d in wins: arch = [(a - 0.02, c - 0.02), (b + 0.02, c - 0.02)] + [((a + b) / 2 + (b - a + 0.04) / 2 * math.cos(t), d - 0.10 + 0.12 * math.sin(t)) for t in np.linspace(0, math.pi, 11)]; inner = [((x - (a + b) / 2) * 0.72 + (a + b) / 2, (z - (c + d) / 2) * 0.84 + (c + d) / 2) for x, z in arch]; close = lambda r, y: [V((x, q * y, z)) for x, z in r + r[:1]]; m.sheet([close(arch, w - 0.02), close(arch, w + 0.022), close(inner, w + 0.022), close(inner, w - 0.02)], 'brown', flip=q < 0, smooth=False); m.slab([(x, q * (w - 0.015), z) for x, z in inner], (0, q * 0.005, 0), 'glass', 0)
        a, b, c, d = X_(840), X_(826), Z_(534), Z_(517); m.slab([(a, q * (w + 0.005), c), (b, q * (w + 0.005), c), (b, q * (w + 0.005), d), (a, q * (w + 0.005), d)], (0, q * 0.01, 0), 'pale', 0.004); m.box((a - 0.02, b + 0.02), sorted((q * (w + 0.005), q * (w + 0.03))), (d, d + 0.05), 'steel', 0.004)
        m.tube([(X_(890), q * (w + 0.07), Z_(573)), (X_(809), q * (w + 0.07), Z_(573))], 0.016, 'steel', 10); [m.tube([(X_(p), q * w, Z_(573)), (X_(p), q * (w + 0.07), Z_(573))], 0.012, 'steel', 8) for p in (887, 850, 812)]; m.box((X_(837), X_(833)), sorted((q * w, q * (w + 0.05))), (Z_(589), Z_(573)), 'pale', 0.008); m.box((X_(901), X_(898.5)), sorted((q * (w - 0.03), q * (w + 0.03))), (z0, z1), 'brown', 0.006); m.box((X_(766), X_(763.5)), sorted((q * (w - 0.03), q * (w + 0.03))), (z0, z1), 'brown', 0.006)
    lifebuoy(m, (X_(850.5), w + 0.07, Z_(546)), 0.4, (0, 1, 0), 0.30, 0.058)
    # her ends: three lights forward, a door and a light aft
    for x, d in ((x1, 1), (x0, -1)):
        holes = [(-0.95, -0.38, 2.75, 3.30), (-0.28, 0.28, 2.75, 3.30), (0.38, 0.95, 2.75, 3.30)] if d > 0 else [(0.25, 0.8, 2.75, 3.25)]
        for y in np.arange(-w, w - 0.02, 0.128):
            e = min(y + 0.124, w); cut = [h for h in holes if h[0] < e - 0.01 and h[1] > y + 0.01]; spans = [(z0, z1)] if not cut else [(z0, cut[0][2]), (cut[0][3], z1)]
            for lo, hi in spans: m.box(sorted((x - d * 0.03, x + d * 0.004 * seed.random())), (y, e), (lo, hi), 'board', 0.004)
        for a, b, c, e in holes: m.slab([(x - d * 0.02, a, c), (x - d * 0.02, b, c), (x - d * 0.02, b, e), (x - d * 0.02, a, e)], (d * 0.005, 0, 0), 'glass', 0); [m.box(sorted((x - d * 0.02, x + d * 0.025)), ys, zs, 'brown', 0.005) for ys, zs in (((a - 0.05, b + 0.05), (c - 0.05, c + 0.01)), ((a - 0.05, b + 0.05), (e - 0.01, e + 0.05)), ((a - 0.05, a + 0.01), (c, e)), ((b - 0.01, b + 0.05), (c, e)))]
    m.box((x0 - 0.06, x0 - 0.02), (-0.75, -0.05), (z0 + 0.12, 3.3), 'brown', 0.006); m.turned([(0, 0.03), (0.05, 0.03), (0.06, 0)], (x0 - 0.06, -0.15, 2.2), (-1, 0, 0), 'bronze', 12)
    R = lambda x, y: z1 + 0.10 - 0.09 * (y / 1.3) ** 2; xs, ys = np.linspace(x0 - 0.10, x1 + 0.14, 3), np.linspace(-1.27, 1.27, 13); m.sheet([[(x, y, R(x, y)) for y in ys] for x in xs], 'pale', 0.05, smooth=False); m.turned([(0, 0.10), (0.02, 0.10), (0.03, 0.06), (0.32, 0.055), (0.33, 0.0)], (X_(880), -0.5, z1 + 0.06), (0, 0, 1), 'iron', 20)

def hatch(m, aft, fore, top, curve, w, mat='white'):  # a companionway hatch: white sides with a rounded fore edge, a dark wooden after end
    X0, X1, T = X_(aft), X_(fore), Z_(top); d = DECK((X0 + X1) / 2) - 0.05; edge = [(X0, d), (X0, T)] + [(X0 + (X1 - X0) * (curve + (1 - curve) * math.sin(t)), d + (T - d) * (math.cos(t) ** 0.8)) for t in np.linspace(0, math.pi / 2 - 0.02, 14)] + [(X1, d)]
    for q in (1, -1): m.slab([(x, q * w, z) for x, z in edge], (0, -q * 0.04, 0), mat, 0.006)
    m.sheet([[(x, y, z + 0.012) for y in (-w - 0.02, w + 0.02)] for x, z in edge[1:]], mat, 0.03, smooth=False); m.box((X0 - 0.02, X0 + 0.02), (-w + 0.03, w - 0.03), (d, T - 0.04), 'board', 0.004)
    for q in (1, -1): m.beam((X0 - 0.03, q * (w - 0.04), d), (X0 - 0.03, q * (w - 0.04), T + 0.03), 0.09, 0.09, 'brown', (1, 0, 0))
    m.beam((X0 - 0.03, -w, T + 0.02), (X0 - 0.03, w, T + 0.02), 0.09, 0.08, 'brown')

def deck(m):
    hatch(m, 422, 367, 517, 0.25, 0.62); hatch(m, 606, 566, 541, 0.35, 0.6); f = lambda x: DECK(x) + 0.05
    x = X_(478); m.slab([(X_(503), -0.55, f(x)), (X_(503), -0.55, Z_(566)), (X_(455), -0.55, Z_(560)), (X_(455), -0.55, f(x))], (0, 1.1, 0), 'white', 0.05)
    # a white bag of sail lashed upright in her bow, the windlass, bollards
    p = [(330, 540), (325, 532), (323.5, 520), (323, 508), (323, 497), (325, 487), (330, 477), (336, 471)]; r = [0.10, 0.16, 0.14, 0.12, 0.13, 0.12, 0.10, 0.04]; rr = np.interp(np.linspace(0, 7, 40), range(8), r); pts = [V((X_(np.interp(k, range(8), [q[0] for q in p])), 0.35, Z_(np.interp(k, range(8), [q[1] for q in p])))) for k in np.linspace(0, 7, 40)]; m.sheet([[c + V((R * math.cos(w) * (1 + 0.15 * math.sin(3 * w + i * 0.4)), R * math.sin(w) * (1 + 0.15 * math.cos(4 * w - i * 0.3)), 0)) for w in np.linspace(0, 2 * math.pi, 17)] for i, (c, R) in enumerate(zip(pts, rr))], 'canvas', flip=False)
    wx = X_(356); m.box((wx - 0.2, wx + 0.2), (-0.5, -0.38), (f(wx) - 0.05, Z_(530)), 'iron', 0.02); m.box((wx - 0.2, wx + 0.2), (0.38, 0.5), (f(wx) - 0.05, Z_(530)), 'iron', 0.02); m.turned([(-0.72, 0.0), (-0.72, 0.13), (-0.6, 0.09), (-0.5, 0.13), (-0.4, 0.13), (-0.2, 0.17), (0.2, 0.17), (0.4, 0.13), (0.5, 0.13), (0.6, 0.09), (0.72, 0.13), (0.72, 0)], (wx, 0, Z_(534)), (0, 1, 0), 'iron', 28)
    for px, y in ((395, 1.35), (470, 2.1), (655, 2.2), (870, 2.15), (975, 1.5)):
        for q in (1, -1): x = X_(px); y_ = half(x, float(RAIL(x))) - 0.28; m.beam((x, q * y_, DECK(x)), (x, q * y_, float(RAIL(x)) + 0.16), 0.13, 0.13, 'brown', (1, 0, 0)); m.tube([(x - 0.18, q * y_, float(RAIL(x)) + 0.06), (x + 0.18, q * y_, float(RAIL(x)) + 0.06)], 0.022, 'iron', 8)
    # blocks and rope round the mast, the blue cloth
    rng = np.random.default_rng(5); mx = X_(513)
    for k in range(5): coil(m, V((X_(508) - 0.09, -0.72 + 0.36 * k, 2.56 + 0.05 * rng.random())), 0.15, 4, (1, 0.15, 0), 1.6, 'hemp')
    m.beam((X_(508), -1.0, 2.75), (X_(508), 1.0, 2.75), 0.11, 0.09, 'brown'); [m.beam((X_(508), y, DECK(X_(508))), (X_(508), y, 2.8), 0.11, 0.11, 'brown', (1, 0, 0)) for y in (-0.9, 0.9)]
    c = V((X_(557), 0.5, DECK(X_(568)))); m.sheet([[c + V((0.45 * math.cos(w) * s * (1 + 0.12 * math.sin(5 * w)), 0.5 * math.sin(w) * s, h + 0.05 * math.sin(4 * w + 5 * s) * s)) for w in np.linspace(0, 2 * math.pi, 25)] for s, h in ((1.05, 0.02), (1.0, 0.6), (0.95, 1.05), (0.8, 1.33), (0.5, 1.42), (0.05, 1.46))], 'blue', flip=False)
    for px, sx, sy, sz in ((725, 0.8, 0.5, 0.95), (690, 0.5, 0.4, 0.5)): x = X_(px); k = np.random.default_rng(px); m.box((x - sx * 0.6, x + sx * 0.6), (0.6, 1.3), (DECK(x), DECK(x) + sz - 0.18), 'brown', 0.02); coil(m, V((x, 0.95, DECK(x) + sz - 0.16)), 0.3, 6, (0, 0, 1), 1.0, 'hemp')
    # three cloths drying on a line between her shrouds and the gallows
    l0, l1 = V((X_(642), 1.0, Z_(521))), V((X_(747), 0.95, Z_(520))); hang = lambda t: l0.lerp(l1, t) - V((0, 0, 0.10 * math.sin(math.pi * t))); m.tube([hang(t) for t in np.linspace(0, 1, 15)], 0.006, 'hemp', 5); m.tube([l0, (X_(640), 1.9, Z_(560))], 0.006, 'hemp', 5)
    for t0, t1, h, mat in ((0.10, 0.23, 0.30, 'washed'), (0.27, 0.41, 0.50, 'pinkish'), (0.46, 0.62, 0.40, 'washed')): m.sheet([[hang(lerp(t0, t1, u)) + V((0.1 * v * (0.5 - u), 0.05 * math.sin(9 * u + 3 * v) * v, -h * v * (1 - 0.35 * abs(u - 0.4)))) for v in np.linspace(0, 1, 7)] for u in np.linspace(0, 1, 9)], mat, 0.004)
    # the rail and wheel aft: two wires on posts round her stern
    for q in (1, -1):
        v = lambda px: (lambda x: V((x, q * (half(x, float(RAIL(x))) - 0.1), float(RAIL(x)))))(X_(px)); ps = [v(p) for p in (944, 965, 985, 998)]; [m.tube([p, p + V((0, 0, 0.62))], 0.014, 'steel', 8) for p in ps]; [m.tube([p + V((0, 0, h)) for p in ps], 0.007, 'wire', 5) for h in (0.3, 0.6)]
    tx = X_(952); m.box((tx - 0.12, tx + 0.12), (-0.2, 0.2), (DECK(tx), DECK(tx) + 0.95), 'brown', 0.02); wc = V((tx - 0.2, 0, DECK(tx) + 0.85)); m.tube([wc + V((0, 0.38 * math.cos(a), 0.38 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 36)], 0.02, 'brown', 9); [m.tube([wc, wc + V((0, 0.5 * math.cos(a), 0.5 * math.sin(a)))], 0.012, 'brown', 7) for a in np.linspace(0, 2 * math.pi, 9)[:-1]]
    for px, h in ((931, 30), (925, 22)): x = X_(px); m.tube([(x, 1.7, Z_(525)), (x, 1.9, Z_(576))], 0.008, 'hemp', 5); [m.turned([(-0.07, 0.03), (-0.04, 0.075), (0.04, 0.075), (0.07, 0.03)], (x, 1.8, Z_(y)), (0, 0, 1), 'hemp', 14) for y in (548, 556, 564, 572)[: h // 8]]

def greenketch():
    m = Vessel('greenketch'); hull(m); rig(m); house(m); deck(m)
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); d = looks()
    def old(tone):  # bare planks lying along her, silvered, dark in the grain
        def f(p): g = p.noise(14, 7, 0.75, (0.06, 0.06, 1)); k = p.mix(p.ramp(g, 0.35, 0.68), tuple(0.42 * t for t in tone), tone); k = p.mix(p.m('MULTIPLY', p.ramp(p.noise(2.5, 6, 0.7, (0.4, 1, 1), shift=3), 0.5, 0.75), 0.6), k, (0.055, 0.042, 0.032)); return k, 0.88, 0.0, p.m('MULTIPLY', g, 0.006)
        return f
    def green(p):  # green on wide planks: the seams show, and rust weeps from the fastenings amidships in patches and runs
        c, r, _, h = L.gloss((0.006, 0.150, 0.036), 0.5, 0.15, 0.06, (0.15, 0.055, 0.02), 0.42)(p); seam = p.m('PINGPONG', p.m('ADD', p.sep[2], p.m('MULTIPLY', p.m('POWER', p.m('SUBTRACT', p.sep[0], 7.5), 2.0), -0.0085)), 0.075); c = p.mix(p.m('MULTIPLY', p.ramp(seam, 0.007, 0.0), 0.45), c, (0.004, 0.03, 0.012))
        where = p.ramp(p.noise(0.55, 3, 0.5, shift=5), 0.40, 0.55); spot = p.ramp(p.noise(3.6, 8, 0.72, (1, 1, 0.8), shift=2), 0.53, 0.63); run = p.ramp(p.noise(11, 5, 0.6, (1, 1, 0.10), shift=9), 0.54, 0.70); k = p.m('MULTIPLY', p.m('MAXIMUM', spot, p.m('MULTIPLY', run, 0.7)), where); return p.mix(p.m('MULTIPLY', k, 0.9), c, (0.085, 0.036, 0.013)), p.lerp(k, r, 0.8), 0.0, h
    def wood(tone, rusty):  # upright boards, their varnish gone
        def f(p): g = p.noise(15, 7, 0.75, (1, 1, 0.06)); k = p.mix(p.ramp(g, 0.35, 0.7), tuple(0.35 * t for t in tone), tone); k = p.mix(p.m('MULTIPLY', p.ramp(p.noise(2.2, 6, 0.7), 0.5, 0.72), rusty), k, (0.17, 0.062, 0.022)); k = p.mix(p.m('MULTIPLY', L.own(p), 0.35), k, (0.02, 0.016, 0.012)); return k, 0.75, 0.0, p.m('MULTIPLY', g, 0.004)
        return f
    d.update({'hull': green, 'rusty': L.rust, 'seam': flat((0.05, 0.045, 0.04), 0.9), 'washed': flat((0.6, 0.58, 0.55), 0.9), 'pinkish': flat((0.52, 0.33, 0.30), 0.9), 'foul': L.gloss((0.50, 0.022, 0.008), 0.5, 0.15, 0.15, (0.13, 0.05, 0.03), 0.7), 'old0': old((0.20, 0.18, 0.165)), 'old1': old((0.235, 0.215, 0.20)), 'old2': old((0.185, 0.165, 0.155)), 'cap': old((0.16, 0.14, 0.125)), 'inside': L.gloss((0.30, 0.29, 0.26), 0.4, 0.4, 0.05, rough=0.6), 'deck': old((0.27, 0.24, 0.20)), 'stem': L.gloss((0.022, 0.022, 0.024), 0.3, 0.4, 0.05, rough=0.6), 'board': wood((0.115, 0.078, 0.046), 0.7), 'brown': wood((0.17, 0.095, 0.05), 0.5), 'mast': wood((0.19, 0.125, 0.08), 0.35), 'grey': L.gloss((0.20, 0.20, 0.20), 0.3, 0.3, 0.05, rough=0.55), 'iron': L.gloss((0.045, 0.042, 0.042), 0.4, 0.4, 0.1, (0.17, 0.065, 0.025), 0.65), 'wire': flat((0.36, 0.35, 0.32), 0.6), 'block': flat((0.13, 0.085, 0.05), 0.65), 'canvas': L.cloth((0.62, 0.58, 0.50)), 'tan': L.cloth((0.30, 0.095, 0.045)), 'jib': L.gloss((0.50, 0.032, 0.035), 0.3, 0.3, 0.0, rough=0.6), 'pale': L.gloss((0.42, 0.45, 0.46), 0.3, 0.3, 0.05, rough=0.5), 'blue': L.cloth((0.022, 0.06, 0.28)), 'gold': flat((0.72, 0.42, 0.03), 0.7), 'red': flat((0.42, 0.014, 0.018), 0.7), 'tape': flat((0.7, 0.7, 0.68), 0.4), 'orange': L.gloss((0.60, 0.11, 0.06), 0.1, 0.35, 0.05, rough=0.5)})
    return m.done(d)

SHOTS = [('A', [10.203, 106.1, 5.1, 10.203, 2.5, 6.215, 8.339, 614, 409.5, 0.0], (120, 70, 1080, 690))]
if __name__ == '__main__':
    o = greenketch(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv: photos(o, SHOTS, 'greenketch')
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('port', (29, 17, 5.5), (9.5, 0, 3.2), 38), ('star', (-7, -17, 6.5), (8.5, 0, 3), 38), ('well', (4, 5.5, 7.5), (10.5, 0, 1.8), 30), ('bow', (27, 7, 4), (16, 0, 2.2), 42), ('aft', (-9, 9, 5), (3, 0, 2), 40)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/greenketch_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-9.2, 0, 0)); bpy.ops.export_scene.gltf(filepath='/tmp/close/greenketch.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
