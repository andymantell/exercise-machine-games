# The big boarded shed at Middle Town, St Martin's, with a greenhouse and a low shop leaning against its south end (glassshed).
# x runs south along the ridge and y east; the origin is the north-west corner of the shed and 0 is 10.2 m above the sea. The size of the shed and its roofs are from the
# laser survey; the south and east sides from two photographs of 2017 whose cameras were solved from the shed's own corners, good to about 25 cm. The north end, the
# west side and what is inside are judged. The panes are see-through and go in glassshed_glass.json (pack.mjs).
from building import *
import looks as L, json
LONG, DEEP, EAVE, RIDGE, LOW = 14.0, 7.6, 3.9, 4.92, -0.55; MID = DEEP / 2
FRONT, SPLIT, SHOP, GT, GF = 18.65, 0.5, -2.6, 3.2, 1.55  # the front of both leans, the wall between them, the shop's west side; the greenhouse roof's top and front
GLASS = []

def sheets(m, y0, y1, xa, za, xb, zb, mat, seed, lap=0.55):  # corrugated sheets down a slope from (xa, za) to (xb, zb), their waves running down it
    r = random.Random(seed); d = V((xb - xa, 0, zb - za)); long = d.length; d.normalize(); up = V((-d.z, 0, d.x)) * (1 if d.x > 0 else -1); n = int((y1 - y0) / 0.146 * 8)
    for u0, u1, lift in ((lap * long - 0.12, long, 0.0), (0.0, lap * long, 0.012)):
        sag = [r.uniform(-0.006, 0.006) for _ in range(20)]; rows = []
        for k in range(6):
            u = u0 + (u1 - u0) * k / 5; rows.append([V((xa, y1 - (y1 - y0) * i / n, za)) + d * (u + (sag[i // 56] * 2 if k == 5 else 0)) + up * (0.03 + 0.027 * math.cos((y1 - y0) * i / n / 0.146 * 2 * math.pi) + lift + sag[i // 56] * 0.5) for i in range(n + 1)])
        m.sheet(rows, mat, 0.007, smooth=True, flip=d.x < 0)
        for i in range(int((y1 - y0) / 0.438)): m.turned([(0, 0.016), (0.008, 0.014), (0.014, 0.004)], V((xa, y1 - 0.146 * (3 * i + 1), za)) + d * (u1 - 0.09) + up * (0.059 + lift), up, 'bolt', 8)

def quad(*p): GLASS.append([tuple(map(float, q)) for q in p])

def plant(m, r, x, y, z, high, wide, n):  # something in a pot: stems, and leaves about them
    m.turned([(0, 0.06), (0.0, 0.075), (0.13, 0.1), (0.13, 0.11), (0.16, 0.112), (0.16, 0.09), (0.12, 0.085)], (x, y, z), (0, 0, 1), 'clay', 14)
    for k in range(3): m.tube([(x, y, z + 0.1), (x + r.uniform(-0.1, 0.1) * wide * 2, y + r.uniform(-0.1, 0.1) * wide * 2, z + 0.12 + high * r.uniform(0.7, 1))], 0.006, 'leaf', 5)
    for k in range(n):
        t = r.uniform(0, 6.28); h = r.uniform(0.15, 1) * high; q = wide * math.sin(min(1, h / high + 0.15) * 2.6) * r.uniform(0.3, 1); c = V((x + q * math.cos(t), y + q * math.sin(t), z + 0.13 + h)); o = V((math.cos(t), math.sin(t), r.uniform(-0.5, 0.3))).normalized(); s = o.cross(V((0, 0, 1))).normalized() * r.uniform(0.02, 0.04); l = r.uniform(0.07, 0.15)
        m.sheet([[c - s, c + s], [c + o * l * 0.6 - s * 1.2, c + o * l * 0.6 + s * 1.2], [c + o * l - s * 0.1 - V((0, 0, 0.02)), c + o * l + s * 0.1 - V((0, 0, 0.02))]], 'leaf', 0.001, smooth=False)

def glassshed():
    GLASS.clear(); m = Model('glassshed'); r = random.Random(41); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed)
    back = lambda w, pts: w.plate(pts, -0.06, -0.012, 'dark', 0); S = (RIDGE - EAVE) / MID; top = lambda a: RIDGE - 0.06 - S * abs(a)
    # ---- the shed's south gable, above and behind the leans; its north end the same
    for x, along, out, seed in ((LONG, (0, 1, 0), (1, 0, 0), 5), (0, (0, -1, 0), (-1, 0, 0), 6)):
        w = W(x, MID, along, out, seed); back(w, [(-MID, LOW), (MID, LOW), (MID, top(MID)), (0, top(0)), (-MID, top(MID))]); w.boards(-MID, MID, -0.4, top, 'pale', 0.125, 0.02)
        for a, b in ((-MID - 0.22, 0), (0, MID + 0.22)): w.plate([(a, top(a) - 0.27), (b, top(b) - 0.27), (b, top(b) + 0.02), (a, top(a) + 0.02)], 0.13, 0.16, 'barge', 0.005)  # deep boards along the roof's edge
    if 1:  # north end: one pair of doors, judged
        w = W(0, MID, (0, -1, 0), (-1, 0, 0), 9); w.boards(-1.3, 1.3, -0.35, 2.7, 'warm', 0.16, 0.02, 0.03)
        for q in (-1.3, 0.0, 1.24): w.plate([(q, -0.35), (q + 0.06, -0.35), (q + 0.06, 2.75), (q, 2.75)], 0.05, 0.07, 'warm', 0.003)
    corrugated(m, 0, LONG, MID, EAVE, RIDGE, over=0.16, verge=0.17, y=MID)
    # ---- the east side: a = LONG - x
    f = W(LONG, DEEP, (0, 0, 0) if 0 else (-1, 0, 0), (0, 1, 0), 3); D = [LONG - 9.1, LONG - 6.8, LONG - 4.5]
    back(f, [(0, LOW), (LONG, LOW), (LONG, EAVE - 0.1), (0, EAVE - 0.1)])
    f.boards(0.0, D[0], -0.3, 3.25, 'warm', 0.155, 0.02, 0.0, step=0.012); f.boards(D[2], LONG, -0.1, 3.25, 'warm', 0.155, 0.02, 0.0, step=0.012)
    f.plate([(0, 3.2), (LONG, 3.2), (LONG, 3.44), (0, 3.44)], 0.0, 0.055, 'pale', 0.006); f.plate([(-0.02, 3.44), (LONG, 3.44), (LONG, 3.72), (-0.02, 3.72)], 0.0, 0.1, 'pale', 0.006); f.plate([(-0.02, 3.42), (LONG, 3.42), (LONG, 3.455), (-0.02, 3.455)], 0.0, 0.125, 'pale', 0.004)
    for a, b, lean in ((D[0], D[1], 0.95), (D[1], D[2], -0.95)):  # a pair of big doors, their boards aslant and meeting at the middle
        f.slanted(a + 0.01, b - 0.01, -0.05, 3.18, lean, 'plank', 0.115, 0.02, 0.0)
        for q in (a + 0.005, b - 0.095): f.plate([(q, -0.05), (q + 0.09, -0.05), (q + 0.09, 3.18), (q, 3.18)], 0.018, 0.034, 'warm', 0.003)
    f.plate([(D[0] - 0.06, -0.1), (D[0], -0.1), (D[0], 3.2), (D[0] - 0.06, 3.2)], 0.0, 0.05, 'pale', 0.004)
    for q in (D[0] + 0.25, D[1] - 0.25, D[1] + 0.25, D[2] - 0.25): f.plate([(q - 0.025, 2.95), (q + 0.025, 2.95), (q + 0.025, 3.19), (q - 0.025, 3.19)], 0.034, 0.04, 'rust', 0.002)
    a, b = LONG - 12.6, LONG - 11.8; f.plate([(a - 0.05, 2.02), (b + 0.05, 2.02), (b + 0.05, 2.08), (a - 0.05, 2.08)], 0.02, 0.07, 'pale', 0.004); f.light(a, b, 0.95, 2.02, 0.05, 'warm', 0.035, 0.03, 'pane', bars=(0.5,))  # a boarded-in window behind the bush
    gutter(m, (-0.1, DEEP + 0.1, EAVE - 0.1), (LONG + 0.12, DEEP + 0.1, EAVE - 0.17), (0, 1, 0)); pipe(m, [(0.05, DEEP + 0.17, EAVE - 0.16), (0.05, DEEP + 0.14, EAVE - 0.4), (0.05, DEEP + 0.06, 3.1), (0.05, DEEP + 0.06, 0.1)], (2.6, 1.2))
    s = W(0, 0, (1, 0, 0), (0, -1, 0), 8); back(s, [(0, LOW), (LONG, LOW), (LONG, EAVE - 0.1), (0, EAVE - 0.1)]); s.boards(0, 11, -0.1, EAVE - 0.1, 'pale', 0.15); gutter(m, (11.0, -0.1, EAVE - 0.1), (-0.1, -0.1, EAVE - 0.16), (0, -1, 0))
    # ---- the low shop on the west: its roof runs down to the front, and behind the ridge back along the shed
    TOPX, TOPZ = 13.85, 3.4; FALL = (TOPZ - 1.76) / (18.86 - TOPX); up = lambda x: TOPZ - 0.05 - FALL * (x - TOPX) if x > TOPX else TOPZ - 0.05 - 0.2 * (TOPX - x)
    sheets(m, SHOP - 0.16, SPLIT + 0.02, TOPX, TOPZ, 18.86, 1.76, 'shoproof', 3); sheets(m, SHOP - 0.16, -0.03, TOPX, TOPZ, 10.5, TOPZ - 0.2 * 3.35, 'shoproof', 4)
    m.turned([(0, 0.075), (SPLIT - SHOP + 0.2, 0.075)], (TOPX, SHOP - 0.17, TOPZ + 0.03), (0, 1, 0), 'shoproof', 16)
    for y, out in ((SPLIT + 0.02, 1), (SHOP - 0.16, -1)): m.slab([(TOPX, y, TOPZ - 0.17), (18.88, y, 1.76 - 0.17), (18.88, y, 1.76 + 0.09), (TOPX, y, TOPZ + 0.09)], (0, 0.03 * out, 0), 'edge', 0.004)
    m.slab([(TOPX, SHOP - 0.16, TOPZ - 0.17), (10.48, SHOP - 0.16, TOPZ - 0.84), (10.48, SHOP - 0.16, TOPZ - 0.58), (TOPX, SHOP - 0.16, TOPZ + 0.09)], (0, -0.03, 0), 'edge', 0.004)
    w = W(0, SHOP, (1, 0, 0), (0, -1, 0), 12); back(w, [(10.7, LOW), (FRONT, LOW), (FRONT, up(FRONT) - 0.02), (TOPX, up(TOPX) - 0.02), (10.7, up(10.7) - 0.02)]); w.boards(10.7, FRONT, -0.45, up, 'grey', 0.15)
    w = W(10.7, 0, (0, -1, 0), (-1, 0, 0), 13); back(w, [(0, LOW), (-SHOP, LOW), (-SHOP, 2.7), (0, 2.7)]); w.boards(0, -SHOP, -0.3, 2.7, 'grey', 0.15)
    w = W(0, SPLIT, (1, 0, 0), (0, 1, 0), 14); back(w, [(LONG, LOW), (FRONT, LOW), (FRONT, up(FRONT) - 0.02), (LONG, up(LONG) - 0.02)]); w.boards(LONG, FRONT, -0.3, up, 'grey', 0.15)
    w = W(FRONT, 0, (0, 1, 0), (1, 0, 0), 15); G0, G1, Z0, Z1 = -1.68, 0.02, 0.26, 1.2
    back(w, [(SHOP, LOW), (G0, LOW), (G0, 1.72), (SHOP, 1.72)]); back(w, [(G1, LOW), (SPLIT, LOW), (SPLIT, 1.72), (G1, 1.72)]); back(w, [(G0, LOW), (G1, LOW), (G1, Z0), (G0, Z0)]); back(w, [(G0, Z1), (G1, Z1), (G1, 1.72), (G0, 1.72)])
    w.boards(SHOP, G0, -0.5, 1.3, 'pale', 0.15); w.boards(G1, SPLIT + 0.1, -0.5, 1.3, 'pale', 0.15); w.boards(G0, G1, -0.5, Z0 - 0.02, 'pale', 0.15)
    w.plate([(SHOP - 0.14, 1.27), (SPLIT + 0.12, 1.27), (SPLIT + 0.12, 1.66), (SHOP - 0.14, 1.66)], 0.02, 0.075, 'pale', 0.006)  # the deep board over the front, and the sign on it (too small in the photograph to read)
    w.plate([(-1.72, 1.36), (-0.5, 1.36), (-0.5, 1.6), (-1.72, 1.6)], 0.076, 0.094, 'cream', 0.003)
    w.plate([(G0 - 0.05, Z0 - 0.06), (G1 + 0.05, Z0 - 0.06), (G1 + 0.05, Z0), (G0 - 0.05, Z0)], -0.05, 0.07, 'white', 0.004)
    for k in range(4): y = G0 + (G1 - G0) * k / 3; w.plate([(y - 0.035, Z0), (y + 0.035, Z0), (y + 0.035, Z1), (y - 0.035, Z1)], -0.05, 0.035, 'white', 0.004)
    w.plate([(G0 - 0.035, Z1), (G1 + 0.035, Z1), (G1 + 0.035, Z1 + 0.06), (G0 - 0.035, Z1 + 0.06)], -0.05, 0.035, 'white', 0.004)
    for k in range(3): a, b = G0 + (G1 - G0) * k / 3 + 0.03, G0 + (G1 - G0) * (k + 1) / 3 - 0.03; quad(w.at(a, Z0), w.at(b, Z0), w.at(b, Z1), w.at(a, Z1))
    m.box((14.05, FRONT - 0.07), (SHOP + 0.07, SPLIT - 0.07), (-0.5, -0.3), 'slab', 0); m.box((16.4, 16.45), (SHOP + 0.07, SPLIT - 0.07), (-0.3, 2.4), 'cream', 0)  # inside the shop: a partition, shelves with jars and pots
    for z in (0.3, 0.75, 1.2, 1.65):
        m.box((16.46, 16.72), (SHOP + 0.15, SPLIT - 0.15), (z, z + 0.025), 'plank', 0.002); y = SHOP + 0.3
        while y < SPLIT - 0.3: h = r.uniform(0.09, 0.24); q = r.uniform(0.035, 0.075); m.turned([(0, q * 0.8), (h * 0.3, q), (h * 0.75, q * 0.85), (h, q * r.uniform(0.4, 0.9))], (16.59, y, z + 0.025), (0, 0, 1), r.choice(('clay', 'cream', 'blue')), 12); y += q * 2 + r.uniform(0.03, 0.2)
    m.box((17.7, 18.3), (-1.6, -0.2), (0.32, 0.37), 'plank', 0.004); [m.box((x, x + 0.06), (y, y + 0.06), (-0.3, 0.32), 'plank', 0.003) for x in (17.74, 18.2) for y in (-1.55, -0.31)]
    # ---- the greenhouse: white posts on a low concrete kerb, bars down the roof, all of it glazed
    K = 0.12; E = DEEP; slope = (GT - GF) / (FRONT - LONG); roof = lambda x: GT - slope * (x - LONG)
    m.box((FRONT - 0.12, FRONT + 0.05), (SPLIT, E + 0.05), (LOW, K), 'concrete', 0.012, steps=8); m.box((15.05, FRONT - 0.12), (E - 0.12, E + 0.05), (LOW, K - 0.1), 'concrete', 0.012, steps=6); m.box((LONG, FRONT - 0.1), (SPLIT, E - 0.1), (LOW, -0.12), 'slab', 0)
    posts = [0.62, 1.26, 1.66, 2.06, 2.47, 2.9, 3.38, 3.82, 4.27, 4.71, 5.16, 5.63, 6.08, 6.55, 6.99, 7.55]; w = W(FRONT, 0, (0, 1, 0), (1, 0, 0), 20)
    for k, y in enumerate(posts): h = 0.05 if k in (1, 15) else 0.027; w.plate([(y - h, K), (y + h, K), (y + h, GF - 0.1), (y - h, GF - 0.1)], -0.07, 0.02, 'white', 0.005)
    w.plate([(SPLIT + 0.06, K), (E, K), (E, K + 0.07), (SPLIT + 0.06, K + 0.07)], -0.08, 0.05, 'white', 0.005); w.plate([(SPLIT + 0.06, GF - 0.13), (E + 0.04, GF - 0.13), (E + 0.04, GF - 0.02), (SPLIT + 0.06, GF - 0.02)], -0.08, 0.04, 'white', 0.005)
    for a, b in zip(posts, posts[1:]): quad(w.at(a, K + 0.05, -0.02), w.at(b, K + 0.05, -0.02), w.at(b, GF - 0.12, -0.02), w.at(a, GF - 0.12, -0.02))
    d = V((FRONT + 0.1 - LONG, 0, -slope * (FRONT + 0.1 - LONG))); n = V((slope, 0, 1)).normalized(); P = lambda y, t, h=0.0: V((LONG + 0.02, y, GT)) + d * t + n * h; bars = [SPLIT + 0.09 + (E - 0.05 - SPLIT - 0.09) * k / 12 for k in range(13)]
    for k, y in enumerate(bars): m.beam(P(y, 0), P(y, 1), 0.055 if 0 < k < 12 else 0.09, 0.07 if 0 < k < 12 else 0.13, 'white', up=n, round=0.005)
    for a, b in zip(bars, bars[1:]):
        for t, u, h in ((0, 0.345, 0.022), (0.335, 0.675, 0.016), (0.665, 1.012, 0.01)): quad(P(a + 0.02, t, h), P(a + 0.02, u, h), P(b - 0.02, u, h), P(b - 0.02, t, h))  # three panes to a bay, each lapped over the next
    m.beam(P(SPLIT + 0.05, 0.5, -0.09), P(E - 0.02, 0.5, -0.09), 0.05, 0.11, 'white', up=n); m.box((LONG + 0.02, LONG + 0.05), (SPLIT, E), (GT + 0.03, GT + 0.16), 'lead', 0.003)
    for y in (2.9, 5.2): m.beam((16.3, y, -0.1), (16.3, y, roof(16.3) - 0.13), 0.07, 0.07, 'white')
    w = W(0, E, (-1, 0, 0), (0, 1, 0), 21); side = [18.6, 18.12, 17.68, 17.25, 16.83, 16.42, 16.0, 15.56]; DO, DC, HEAD = 15.05, 14.08, 1.9  # the glazed side, and its door by the shed
    for x in side: w.plate([(-x - 0.022, -0.02), (-x + 0.022, -0.02), (-x + 0.022, roof(x) - 0.08), (-x - 0.022, roof(x) - 0.08)], -0.06, 0.015, 'white', 0.004)
    for x in (DO, DC): w.plate([(-x - 0.045, -0.2), (-x + 0.045, -0.2), (-x + 0.045, roof(x) - 0.08), (-x - 0.045, roof(x) - 0.08)], -0.07, 0.025, 'white', 0.004)
    w.plate([(-FRONT, -0.02), (-DO, -0.02), (-DO, 0.06), (-FRONT, 0.06)], -0.07, 0.04, 'white', 0.004); w.plate([(-DO, HEAD), (-DC, HEAD), (-DC, HEAD + 0.08), (-DO, HEAD + 0.08)], -0.07, 0.045, 'white', 0.004); w.plate([(-14.6, HEAD), (-14.55, HEAD), (-14.55, roof(14.57) - 0.08), (-14.6, roof(14.6) - 0.08)], -0.05, 0.01, 'white', 0.003)
    w.plate([(-FRONT, 0.93), (-DO, 0.93), (-DO, 0.965), (-FRONT, 0.965)], -0.05, 0.0, 'white', 0.003)
    for a, b in zip(side + [DO], side[1:] + [DO]):
        if a > b: quad(w.at(-a, 0.04, -0.02), w.at(-b, 0.04, -0.02), w.at(-b, roof(b) - 0.07, -0.02), w.at(-a, roof(a) - 0.07, -0.02))
    quad(w.at(-DO, HEAD + 0.05, -0.02), w.at(-DC, HEAD + 0.05, -0.02), w.at(-DC, roof(DC) - 0.07, -0.02), w.at(-DO, roof(DO) - 0.07, -0.02))
    w.plate([(-LONG - 0.05, LOW), (-DC + 0.04 - 0.05, LOW), (-LONG, -0.1), (-LONG - 0.05, -0.1)][::1], -0.05, -0.02, 'concrete', 0)
    w = W(0, E, (-1, 0, 0), (0, 1, 0), 22); a, b, z0, z1, o = -13.98, -13.12, -0.12, 1.84, 0.08; w.plate([(a, z0), (b, z0), (b, z0 + 0.62), (a, z0 + 0.62)], o, o + 0.04, 'white', 0.005); w.plate([(a, z1 - 0.1), (b, z1 - 0.1), (b, z1), (a, z1)], o, o + 0.04, 'white', 0.005)  # the door, folded back against the shed
    for k in range(4): q = a + 0.045 + (b - a - 0.09) * k / 3; w.plate([(q - 0.045, z0 + 0.62), (q + 0.045, z0 + 0.62), (q + 0.045, z1 - 0.1), (q - 0.045, z1 - 0.1)], o, o + 0.04, 'white', 0.005)
    w.plate([(a + 0.02, z0 + 0.6), (b - 0.02, z0 + 0.6), (b - 0.02, z1 - 0.08), (a + 0.02, z1 - 0.08)], o + 0.01, o + 0.02, 'pane', 0)
    m.box((14.05, 15.0), (E + 0.0, E + 0.75), (LOW, -0.2), 'concrete', 0.02, steps=5)
    # inside: slatted benches along the front and the back, pots, a vine by the door
    for x0, x1, y0, y1, z in ((17.65, 18.45, 1.0, 7.2, 0.62), (14.15, 14.85, 0.8, 5.9, 0.75)):
        for k in range(7): x = x0 + (x1 - x0) * (k + 0.5) / 7; m.beam((x, y0, z), (x, y1, z), (x1 - x0) / 9, 0.025, 'grey')
        for y in np.arange(y0 + 0.2, y1, 1.35): [m.beam((x, y, -0.12), (x, y, z - 0.01), 0.05, 0.05, 'grey') for x in (x0 + 0.08, x1 - 0.08)]; m.beam((x0, y, z - 0.04), (x1, y, z - 0.04), 0.05, 0.05, 'grey', up=(0, 0, 1))
        y = y0 + 0.2
        while y < y1 - 0.15: plant(m, r, r.uniform(x0 + 0.15, x1 - 0.15), y, z + 0.012, r.uniform(0.2, 0.5) if x0 > 16 else r.uniform(0.3, 0.9), r.uniform(0.1, 0.22), r.randint(16, 34)); y += r.uniform(0.27, 0.6)
    for k in range(5): plant(m, r, 16.3 + r.uniform(-0.5, 0.5), 2.0 + k * 0.95, -0.12, r.uniform(0.9, 1.7), r.uniform(0.25, 0.4), 60)
    for k in range(430): x, y, z = 14.12 + abs(r.gauss(0, 0.16)), r.uniform(6.0, 7.35), r.uniform(0.2, 2.85); c = V((x, y, z)); o = V((r.uniform(0.2, 1), r.uniform(-0.7, 0.7), r.uniform(-0.8, 0.1))).normalized(); s = o.cross(V((0, 0, 1))).normalized() * r.uniform(0.045, 0.08); l = r.uniform(0.1, 0.17); m.sheet([[c - s * 0.5, c + s * 0.5], [c + o * l * 0.45 - s, c + o * l * 0.45 + s], [c + o * l - s * 0.15, c + o * l + s * 0.15]], 'leaf', 0.001, smooth=False)
    for k in range(4): m.tube([(14.12, 6.2 + k * 0.32, -0.1)] + [(14.12 + r.uniform(0, 0.1), 6.2 + k * 0.32 + r.uniform(-0.12, 0.12), z) for z in (0.7, 1.5, 2.2, 2.8)], 0.014, 'grey', 6)
    def dark(p):  # the shed's roof: brown sheets gone black in the hollows, yellowed clear ones among them, half way down the east slope
        g = L.sheeting((0.13, 0.11, 0.095), (0.3, 0.265, 0.235))(p); x, y = p.sep[0], p.sep[1]; band = p.m('MULTIPLY', p.m('GREATER_THAN', y, 5.15), p.m('LESS_THAN', y, 6.45)); every = p.m('ADD', p.m('MULTIPLY', p.m('GREATER_THAN', x, 9.9), p.m('LESS_THAN', x, 11.95)), p.m('MULTIPLY', p.m('GREATER_THAN', x, 5.6), p.m('LESS_THAN', x, 7.7)))
        return p.mix(p.m('MULTIPLY', p.m('MULTIPLY', band, every), 0.85), g[0], p.mix(p.noise(6, 7), (0.5, 0.47, 0.22), (0.68, 0.64, 0.42))), g[1], 0.0, g[3]
    def shop(p):  # the same over the shop, with one clear sheet gone white
        g = L.sheeting((0.1, 0.085, 0.075), (0.2, 0.175, 0.155))(p); x, y = p.sep[0], p.sep[1]; on = p.m('MULTIPLY', p.m('MULTIPLY', p.m('GREATER_THAN', x, 14.7), p.m('LESS_THAN', x, 17.1)), p.m('MULTIPLY', p.m('GREATER_THAN', y, -1.05), p.m('LESS_THAN', y, -0.3))); return p.mix(p.m('MULTIPLY', on, 0.9), g[0], p.mix(p.noise(6, 7), (0.5, 0.5, 0.47), (0.72, 0.72, 0.69))), g[1], 0.0, g[3]
    def tinted(k, c): return lambda p: (lambda g: (p.mix(1.0, g[0], c, 'MULTIPLY'), *g[1:]))(L.silver(k)(p))
    def barge(p):  # deep edge boards: orange lichen and moss creeping over old brown wood
        l = L.lichen(p); g = p.ramp(p.m('ADD', p.noise(7, 9, 0.75), p.m('MULTIPLY', p.noise(1.5, 3), 0.4)), 0.82, 0.92); t = tinted(0.42, (1.15, 1.02, 0.85))(p); moss = p.ramp(p.noise(10, 8, 0.75, shift=4), 0.42, 0.62); return p.mix(p.m('MULTIPLY', g, 0.85), p.mix(p.m('MULTIPLY', moss, 0.75), t[0], (0.15, 0.15, 0.05)), l[0]), 0.92, 0.0, p.m('ADD', t[3], p.m('MULTIPLY', g, 0.003))
    clay = lambda p: (p.mix(L.own(p), (0.3, 0.12, 0.06), (0.46, 0.2, 0.1)), 0.9, 0.0, 0.0)
    return m.done({'pale': tinted(0.95, (1.1, 1.07, 1.02)), 'warm': tinted(0.72, (1.22, 1.06, 0.88)), 'plank': tinted(0.85, (1.3, 1.08, 0.92)), 'grey': L.silver(0.8), 'dark': L.black, 'barge': barge, 'edge': tinted(0.5, (1.2, 1.05, 0.85)), 'sheeting': dark, 'ridge': L.ridge(0), 'trim': L.lichen, 'bolt': L.rust, 'rafter': L.timber, 'rust': L.rust,
                   'shoproof': shop, 'white': L.white, 'cream': L.gloss((0.66, 0.6, 0.45), 0.2, 0.2, 0.2, rough=0.5), 'pane': L.pane, 'concrete': L.concrete, 'slab': L.concrete, 'lead': L.dullblack, 'black': L.dullblack, 'galv': L.galv, 'leaf': L.leaf, 'clay': clay, 'blue': L.gloss((0.05, 0.12, 0.3), 0.1, 0.1, 0.1)})

if __name__ == '__main__':
    o = glassshed(); os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in q] for q in GLASS], open('/tmp/close/glassshed_glass.json', 'w'))
    if 'look' in sys.argv:
        me = bpy.data.meshes.new('glass'); me.from_pydata([p for q in GLASS for p in q], [], [list(range(k * 4, k * 4 + 4)) for k in range(len(GLASS))]); g = bpy.data.objects.new('glass', me); bpy.context.scene.collection.objects.link(g)
        t = bpy.data.materials.new('see'); t.use_nodes = True; b = t.node_tree.nodes['Principled BSDF']; b.inputs['Alpha'].default_value = 0.2; b.inputs['Roughness'].default_value = 0.04; b.inputs['Base Color'].default_value = (0.05, 0.11, 0.085, 1); me.materials.append(t)
        picture(o, '/tmp/s/glassshed.png', (29.5, 11.5, 1.6), (15.5, 3.4, 1.5), 32, 1100, 700); picture(o, '/tmp/s/glassshed2.png', (13, 30, 8.5), (11, 5, 1.5), 45, 1100, 700)
    else: bake(o, int(os.environ.get('SIZE', 4096)))
