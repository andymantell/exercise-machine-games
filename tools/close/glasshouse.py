# The white glasshouse by the lane at Middle Town, St Martin's, and the slate-roofed store and small granite house it is built on to (glasshouse).
# x runs south along the ridge and y east; the origin is the north-west corner of the house and 0 is 12.2 m above the sea. Its length and width are from the map, the slate
# roofs from the laser survey; the glass end, its low bunker and the east wall from five photographs (2010 to 2019), three with cameras solved from its own corners, good to about 20 cm. The house's north end, and what is inside, are judged. Clear panes go in glasshouse_glass.json, the roof's whitened ones in glasshouse_wash.json (pack.mjs).
from building import *
import looks as L, json
from toilets import slate, render
from glassshed import plant
WIDE, HOUSE, LINK, END = 5.65, 4.6, 11.8, 23.55; MID = WIDE / 2; LOW = -0.6
SILL, EAVE, RIDGE = 1.65, 2.1, 4.15; S = (RIDGE - EAVE) / MID; top = lambda y: RIDGE - S * abs(y - MID)
DEEP, NW, NT = 2.4, 2.4, 1.05  # the bunker in front of the glass end: how far out, how wide, how high at its front
CLEAR, WASH = [], []
BAYS = [0.13, 0.6, 1.05, 1.5, 1.94, 2.39, MID, 3.33, 3.8, 4.26, 4.7, 5.12]; DOOR = (2.44, 3.28)

def quad(*p): CLEAR.append([tuple(map(float, q)) for q in p])

def roof(m, x0, x1, eave, ridge, seed, over=0.14):  # slates on both slopes of a plain roof
    s = (ridge - eave) / MID; half = MID + over; long = half * math.hypot(1, s); h = (x1 - x0) / 2; r = random.Random(seed)
    for q in (-1, 1):
        d = V((0, q, -s)).normalized(); n = V((0, q * s, 1)).normalized(); o = V(((x0 + x1) / 2, MID, ridge)); e = V((-q, 0, 0)); at = lambda a, u: o + e * a + d * u
        slates(m, at, n, [[(-h, 0.0), (h, 0.0), (h, long), (-h, long)]], seed + q, long); m.slab([at(*p) - n * 0.03 for p in ((-h + 0.02, 0.04), (h - 0.02, 0.04), (h - 0.02, long - 0.03), (-h + 0.02, long - 0.03))], n * 0.028, 'dark', 0)
    hiptiles(m, (x0, MID, ridge + 0.03), (x1, MID, ridge + 0.03), r, half=0.12)

def leaning(m, r, x, y, z, high, n, wide=0.35):  # a tall plant up a string: tomatoes, a vine
    m.tube([(x, y, z), (x + r.uniform(-0.04, 0.04), y + r.uniform(-0.05, 0.05), z + high * 0.5), (x, y, z + high)], 0.008, 'leaf', 5)
    for k in range(n):
        h = r.uniform(0.08, 1) * high; t = r.uniform(0, 6.28); q = r.uniform(0.02, wide); c = V((x + q * math.cos(t), y + q * math.sin(t), z + h)); o = V((math.cos(t), math.sin(t), r.uniform(-0.9, 0.0))).normalized(); s = o.cross(V((0, 0, 1))).normalized() * r.uniform(0.045, 0.085); l = r.uniform(0.12, 0.2)
        m.sheet([[c - s * 0.5, c + s * 0.5], [c + o * l * 0.45 - s, c + o * l * 0.45 + s], [c + o * l - s * 0.15, c + o * l + s * 0.15]], 'leaf', 0.001, smooth=False)

def crate(m, at, turn, mat, w=0.6, d=0.4, h=0.23, tip=0.0):  # a plastic fish or flower crate: thin walls with ribs, a lip, holes for the hands
    old = m.at; m.at = old @ Matrix.Translation(V(at)) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(tip, 4, 'Y'); a, b = w / 2, d / 2
    m.box((-a + 0.02, a - 0.02), (-b + 0.02, b - 0.02), (0, 0.012), mat, 0.003)
    for q in (-1, 1):
        for z0, z1 in ((0, h - 0.09), (h - 0.05, h)): m.box(sorted((q * (a - 0.012), q * a)), (-b, b), (z0, z1), mat, 0.003); m.box((-a, a), sorted((q * (b - 0.012), q * b)), (z0, z1), mat, 0.003)
        for t in (-0.36, -0.2, 0.2, 0.36): m.box(sorted((q * (a - 0.012), q * (a + 0.012))), (t * d * 1.2 - 0.02, t * d * 1.2 + 0.02), (0, h), mat, 0.003); m.box((t * w * 1.2 - 0.02, t * w * 1.2 + 0.02), sorted((q * (b - 0.012), q * (b + 0.012))), (0, h), mat, 0.003)
        m.box(sorted((q * a, q * (a + 0.018))), (-b - 0.018, b + 0.018), (h - 0.022, h), mat, 0.004); m.box((-a - 0.018, a + 0.018), sorted((q * b, q * (b + 0.018))), (h - 0.022, h), mat, 0.004)
    m.at = old

def glasshouse():
    CLEAR.clear(); WASH.clear(); m = Model('glasshouse'); r = random.Random(57); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed)
    south, north, west, east = ((0, 1, 0), (1, 0, 0)), ((0, 1, 0), (-1, 0, 0)), ((1, 0, 0), (0, -1, 0)), ((1, 0, 0), (0, 1, 0))
    # ---- the granite house: 3.1 to its eaves, 5.05 to its ridge
    HE, HR = 3.1, 5.05; hs = (HR - HE) / MID; ht = lambda y: HR - 0.03 - hs * abs(y - MID); roof(m, -0.06, HOUSE + 0.05, HE, HR, 11)
    BIG, WEE = (1.7, 3.3, 1.25, 2.4), (2.46, 3.3, 2.56, 2.98); w = W(0, 0, *west, 5); w.blocks([(0, LOW + 0.3), (HOUSE, LOW + 0.3), (HOUSE, HE - 0.02), (0, HE - 0.02)], [BIG, WEE], size=(0.5, 0.24), ends=(-1, 1), joint=0.012, flush=0.003, proud=(0.006, 0.028), small=0.8)
    a, b, z0, z1 = BIG; w.plate([(a - 0.12, z1 - 0.0), (b + 0.12, z1 - 0.0), (b + 0.12, z1 + 0.11), (a - 0.12, z1 + 0.11)], -0.1, 0.035, 'grey', 0.006); w.plate([(a - 0.05, z0 - 0.07), (b + 0.05, z0 - 0.07), (b + 0.05, z0), (a - 0.05, z0)], -0.1, 0.07, 'white', 0.006)
    for (a, b, z0, z1), n, bars in ((BIG, 3, (0.5,)), (WEE, 2, ())):
        w.plate([(a, z0), (b, z0), (b, z1), (a, z1)], -0.2, -0.19, 'room', 0); f = (b - a) / n
        for k in range(n): w.light(a + f * k + 0.012, a + f * (k + 1) - 0.012, z0 + 0.012, z1 - 0.012, 0.05, 'white', -0.09, 0.045, 'pane', bars=bars if k else ())
        if bars: [w.plate([(a + f * k + 0.05, z0 + (z1 - z0) * t - 0.01), (a + f * (k + 1) - 0.05, z0 + (z1 - z0) * t - 0.01), (a + f * (k + 1) - 0.05, z0 + (z1 - z0) * t + 0.01), (a + f * k + 0.05, z0 + (z1 - z0) * t + 0.01)], -0.085, -0.05, 'white', 0.002) for k in range(n) for t in ((0.35, 0.67) if k else (0.25, 0.5, 0.75))]
    w.plate([(WEE[0] - 0.05, WEE[2] - 0.07), (WEE[1] + 0.05, WEE[2] - 0.07), (WEE[1] + 0.05, WEE[2]), (WEE[0] - 0.05, WEE[2])], -0.1, 0.05, 'grey', 0.005)
    gutter(m, (-0.05, -0.14, HE - 0.13), (HOUSE + 0.05, -0.14, HE - 0.17), (0, -1, 0)); pipe(m, [(HOUSE - 0.06, -0.2, HE - 0.17), (HOUSE - 0.06, -0.2, HE - 0.24), (HOUSE - 0.06, -0.075, HE - 0.4), (HOUSE - 0.06, -0.075, 0.3)], (2.2, 1.0))
    gable = lambda lo: [(0, lo), (WIDE, lo), (WIDE, ht(WIDE)), (MID, ht(MID)), (0, ht(0))]
    for x, d, out in ((0, north[0], north[1]), (HOUSE, south[0], south[1])): g = W(x, 0, d, out, 7); g.plate(gable(LOW + 0.3 if x == 0 else 1.6), -0.25, 0.02, 'render', 0.004); [g.plate([(p, ht(p) - 0.14), (q, ht(q) - 0.14), (q, ht(q) + 0.02), (p, ht(p) + 0.02)], 0.02, 0.045, 'dark', 0.003) for p, q in ((-0.12, MID), (MID, WIDE + 0.12))]
    e = W(0, WIDE, *east, 8); e.blocks([(0, 0.2), (HOUSE, 0.2), (HOUSE, HE - 0.02), (0, HE - 0.02)], (), size=(0.55, 0.28), ends=(-1,), joint=0.012, flush=0.003, proud=(0.006, 0.028), small=0.6); gutter(m, (HOUSE + 0.05, WIDE + 0.14, HE - 0.13), (-0.05, WIDE + 0.14, HE - 0.17), (0, 1, 0))
    # ---- the store between: a lower slate roof, a long strip of windows to the lane, and its east wall all one with the glasshouse's
    LE, LR = 1.88, 3.95; roof(m, HOUSE + 0.02, LINK + 0.02, LE, LR, 23); w = W(0, 0, *west, 15); G0, G1, Z0, Z1 = HOUSE + 0.12, LINK - 0.1, 0.95, 1.72
    w.plate([(HOUSE, LOW + 0.2), (LINK, LOW + 0.2), (LINK, Z0 - 0.05), (HOUSE, Z0 - 0.05)], -0.2, 0.0, 'render', 0.004); w.plate([(HOUSE, Z0 - 0.05), (LINK, Z0 - 0.05), (LINK, Z0), (HOUSE, Z0)], -0.12, 0.05, 'white', 0.005); w.plate([(HOUSE, Z1), (LINK, Z1), (LINK, LE + 0.02), (HOUSE, LE + 0.02)], -0.12, 0.02, 'white', 0.005); n = 13
    w.plate([(G0, Z0), (G1, Z0), (G1, Z1), (G0, Z1)], -0.3, -0.29, 'room', 0); w.plate([(HOUSE, Z0), (G0, Z0), (G0, Z1), (HOUSE, Z1)], -0.12, 0.0, 'white', 0.004); w.plate([(G1, Z0), (LINK, Z0), (LINK, Z1), (G1, Z1)], -0.12, 0.0, 'white', 0.004)
    for k in range(n + 1): p = G0 + (G1 - G0) * k / n; w.plate([(p - 0.022, Z0), (p + 0.022, Z0), (p + 0.022, Z1), (p - 0.022, Z1)], -0.08, 0.0, 'white', 0.003)
    w.plate([(G0, Z0), (G1, Z0), (G1, Z1), (G0, Z1)], -0.05, -0.044, 'pane', 0)
    e = W(0, WIDE, *east, 9); e.blocks([(HOUSE, 0.15), (END, 0.0), (END, EAVE - 0.03), (HOUSE, EAVE - 0.03 if 0 else LE)], (), size=(0.62, 0.33), ends=(1,), joint=0.012, flush=0.003, proud=(0.006, 0.028), small=0.55, thick=0.3); gutter(m, (END + 0.1, WIDE + 0.12, EAVE - 0.05), (HOUSE, WIDE + 0.14, LE - 0.1), (0, 1, 0))
    g = W(LINK, 0, *south, 3); g.plate([(0.02, LOW), (WIDE - 0.02, LOW), (WIDE - 0.02, top(WIDE) - 0.05), (MID, RIDGE - 0.05), (0.02, top(0) - 0.05)], -0.04, 0.0, 'whitewall', 0)
    # ---- the glasshouse's west side: a low wall, and glass between it and the eaves
    w = W(0, 0, *west, 17); w.plate([(LINK, LOW), (END, LOW), (END, 1.28), (LINK, 1.28)], -0.2, 0.0, 'render', 0.004); w.plate([(LINK, 1.28), (END, 1.28), (END, 1.35), (LINK, 1.35)], -0.16, 0.05, 'white', 0.005); w.plate([(LINK, EAVE - 0.09), (END, EAVE - 0.09), (END, EAVE + 0.02), (LINK, EAVE + 0.02)], -0.12, 0.02, 'white', 0.005); n = 24
    for k in range(n + 1): p = LINK + (END - LINK) * k / n; t = 0.05 if k in (0, n) else 0.02; w.plate([(p - t, 1.35), (p + t, 1.35), (p + t, EAVE - 0.09), (p - t, EAVE - 0.09)], -0.09, 0.012, 'white', 0.003)
    for k in range(n): p, q = (LINK + (END - LINK) * (k + i) / n for i in (0, 1)); quad(w.at(p, 1.35, -0.03), w.at(q, 1.35, -0.03), w.at(q, EAVE - 0.09, -0.03), w.at(p, EAVE - 0.09, -0.03))
    gutter(m, (LINK, -0.12, EAVE - 0.05), (END + 0.12, -0.12, EAVE - 0.08), (0, -1, 0))
    # ---- its roof: bars down the slopes, whitened panes lapped between them, a flat black cap along the ridge
    n = 25; rr = random.Random(5)
    for q in (-1, 1):
        d = V((0, q, -S)).normalized(); up = V((0, q * S, 1)).normalized(); long = (MID + 0.13) * math.hypot(1, S); at = lambda x, u, h=0.0: V((x, MID, RIDGE)) + d * u + up * h
        for k in range(n + 1): x = LINK + 0.03 + (END - LINK - 0.03) * k / n; m.beam(at(x, 0.05, -0.02), at(x, long, -0.02), 0.032 if k < n else 0.05, 0.06, 'white', up=up)
        for u in (0.95, 2.05): m.beam(at(LINK, u, -0.09), at(END, u, -0.09), 0.09, 0.05, 'white', up=up)
        m.beam(at(LINK, long - 0.09, -0.07), at(END, long - 0.09, -0.07), 0.07, 0.06, 'white', up=up)
        for k in range(n):
            x0, x1 = (LINK + 0.03 + (END - LINK - 0.03) * (k + i) / n for i in (0, 1)); u = 0.08; step = 0.47
            while u < long - 0.05:
                v = min(long + 0.02, u + step + 0.03); base = rr.uniform(0.74, 0.93) if rr.random() > 0.06 else rr.uniform(0.3, 0.5); tone = rr.uniform(0.86, 1.0); jig = rr.uniform(-0.02, 0.02); lift = lambda t: 0.004 + 0.008 * t
                for i in range(3):
                    for j in range(3):
                        c = [(x0 + (x1 - x0) * a / 3, u + (v + jig - u) * b / 3, b / 3) for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))]; WASH.append([[tuple(map(float, at(x, y, lift(t)))) for x, y, t in c], [round(max(0.15, min(0.97, base - 0.32 * abs(math.sin(x * 37.1 + q) * math.cos(y * 23.7 + x * 9)) ** 3 - 0.12 * (t > 0.9))), 3) for x, y, t in c], tone])
                u += step
    m.box((LINK, END + 0.06), (MID - 0.17, MID + 0.17), (RIDGE - 0.0, RIDGE + 0.035), 'black', 0.006); m.box((LINK, END + 0.03), (MID - 0.13, MID + 0.13), (RIDGE - 0.16, RIDGE), 'white', 0.006)
    # ---- the glass end: posts, panes to the slope, the door
    g = W(END, 0, *south, 4); head = lambda y: top(y) - 0.13; sl = lambda y: SILL if y < 2.42 else 1.2
    for p, q in ((-0.14, MID), (MID, WIDE + 0.14)): g.plate([(p, top(p) - 0.17), (q, top(q) - 0.17), (q, top(q) + 0.035), (p, top(p) + 0.035)], -0.07, 0.05, 'white', 0.006)
    m.box((END - 0.02, END + 0.075), (MID - 0.165, MID + 0.165), (RIDGE - 0.2, RIDGE + 0.0), 'white', 0.006); [m.box((END + 0.07, END + 0.085), (MID + s * 0.15 - 0.018, MID + s * 0.15 + 0.018), (RIDGE - 0.22, RIDGE), 'white', 0.003) for s in (-1, 1)]
    g.plate([(0, SILL - 0.4), (0.15, SILL - 0.4), (0.15, top(0.15) - 0.1), (0, top(0) - 0.1)], -0.12, 0.02, 'white', 0.005)
    for k, y in enumerate(BAYS[1:], 1):
        t = 0.05 if k in (5, 7, 11) else 0.026; z0 = 2.68 if k == 6 else (0.3 if k in (5, 7) else sl(y)); g.plate([(y - t, z0), (y + t, z0), (y + t, top(y + t) - 0.1), (y, top(y) - 0.1), (y - t, top(y - t) - 0.1)], -0.08, 0.025, 'white', 0.004)
    for a, b in zip(BAYS, BAYS[1:]):
        over = 2.35 < (a + b) / 2 < 3.32; z0 = 2.72 if over else sl((a + b) / 2); pts = [(a, z0), (b, z0), (b, head(b)), (a, head(a))]; quad(*[g.at(p, z, -0.03) for p, z in pts])
        if not over:
            for z in (2.12, 1.66) if a > 3 else (2.12,): 
                if z < min(head(a), head(b)): g.plate([(a, z - 0.012), (b, z - 0.012), (b, z + 0.012), (a, z + 0.012)], -0.05, 0.004, 'white', 0.002)
    g.plate([(2.34, 2.62), (3.38, 2.62), (3.38, 2.72), (2.34, 2.72)], -0.09, 0.045, 'white', 0.005); g.plate([(0, SILL - 0.07), (2.42, SILL - 0.07), (2.42, SILL), (0, SILL)], -0.14, 0.08, 'white', 0.006); g.plate([(3.3, 1.12), (WIDE - 0.42, 1.12), (WIDE - 0.42, 1.2), (3.3, 1.2)], -0.14, 0.04, 'white', 0.005)
    # white board in the corner above the granite pier; the wall under the glass, with a long rough sill
    g.plate([(5.12, EAVE - 0.02), (WIDE, EAVE - 0.02), (WIDE, top(WIDE) - 0.03), (5.12, top(5.12) - 0.1)], -0.06, 0.012, 'white', 0.004)
    g.blocks([(5.14, 0.0), (WIDE, 0.0), (WIDE, EAVE - 0.03), (5.14, EAVE - 0.03)], (), size=(0.5, 0.33), ends=(1,), joint=0.012, flush=0.003, proud=(0.006, 0.028), small=0.4); g.blocks([(3.38, 0.0), (5.14, 0.0), (5.14, 0.93), (3.38, 0.93)], (), size=(0.45, 0.25), joint=0.012, flush=0.003, proud=(0.006, 0.028), small=0.8); m.box((END - 0.1, END + 0.2), (3.3, 5.32), (0.92, 1.11), 'concrete', 0.03, steps=4)
    g.plate([(0, LOW), (2.42, LOW), (2.42, SILL - 0.07), (0, SILL - 0.07)], -0.12, -0.0, 'whitewall', 0)
    # the door: two columns of four panes over a boarded foot, standing a hand's breadth open
    old = m.at; m.at = old @ Matrix.Translation(V((END - 0.03, DOOR[1], 0))) @ Matrix.Rotation(math.pi + math.radians(17), 4, 'Z') @ Matrix.Translation(V((-(END - 0.03), -DOOR[0], 0))); a, b, z0, z1 = DOOR[0], DOOR[1], 0.62, 2.6; d = W(END - 0.03, 0, *south, 6)
    for y0, y1, q0, q1 in ((a, a + 0.08, z0, z1), (b - 0.08, b, z0, z1), (a, b, z1 - 0.08, z1), (a, b, z0, z0 + 0.75), ((a + b) / 2 - 0.015, (a + b) / 2 + 0.015, z0, z1), *[(a, b, z0 + 0.75 + (z1 - z0 - 0.83) * k / 4 - 0.015, z0 + 0.75 + (z1 - z0 - 0.83) * k / 4 + 0.015) for k in (1, 2, 3)]): d.plate([(y0, q0), (y1, q0), (y1, q1), (y0, q1)], -0.02, 0.02, 'white', 0.004)
    CLEAR.append([tuple(map(float, m.at @ d.at(p, z))) for p, z in ((a, z0 + 0.7), (b, z0 + 0.7), (b, z1), (a, z1))]); m.at = old
    # ---- the bunker of concrete blocks in front, its lid of felted boards sloping down from the sill
    X = END + DEEP; b0 = W(X, 0, *south, 31); zt = lambda x: NT + (SILL - 0.12 - NT) * (X - x) / DEEP; blocks = lambda w, a0, a1, zfn, seed: None
    def coursed(w, a0, a1, up, z0, seed):  # blocks laid in bond, their joints rubbed flush and hollowed by weather. up(a): the top
        rr = random.Random(seed); z = z0; k = 0
        w.plate([(a0 + 0.01, z0), (a1 - 0.01, z0), (a1 - 0.01, up(a1) - 0.005), (a0 + 0.01, up(a0) - 0.005)], -0.2, -0.004, 'mortar', 0)
        while z < max(up(a0), up(a1)):
            a = a0 - 0.224 * (k % 2)
            while a < a1:
                p = [(max(a, a0) + (0 if a <= a0 else 0.004), z + 0.004), (min(a + 0.448, a1) - (0 if a + 0.448 >= a1 else 0.004), z + 0.004), (min(a + 0.448, a1) - (0 if a + 0.448 >= a1 else 0.004), z + 0.22), (max(a, a0) + (0 if a <= a0 else 0.004), z + 0.22)]
                p = clip(p, (a1, up(a1)), (a0, up(a0)))
                p = [q for i, q in enumerate(p) if math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > 0.004]
                if len(p) > 2 and max(q[0] for q in p) - min(q[0] for q in p) > 0.02: w.plate(p, -0.05, rr.uniform(0.0, 0.003), 'block', 0.005)
                a += 0.448
            z += 0.224; k += 1
    coursed(b0, 0, NW, lambda a: NT, -0.45, 2); coursed(W(0, 0, *west, 32), END - 0.06, X, zt, -0.45, 3); coursed(W(0, NW, *east, 33), END, X, zt, -0.2, 4)
    lid = lambda x, y, h: V((x, y, zt(x) + 0.03 + h)); cuts = [-0.1, 0.62, 1.27, 1.9, NW + 0.13]
    for a, b in zip(cuts, cuts[1:]): rows = [[lid(END + 0.02 + (DEEP + 0.13) * i / 12, a + (b - a + 0.03) * j / 5, 0.012 + 0.006 * rr.random() + (0.012 if j == 5 else 0)) for j in range(6)] for i in range(13)]; m.sheet(rows, 'felt', 0.008, smooth=True, flip=False)
    m.slab([lid(END + 0.02, -0.07, -0.02), lid(X + 0.1, -0.07, -0.02), lid(X + 0.1, NW + 0.1, -0.02), lid(END + 0.02, NW + 0.1, -0.02)], (0, 0, 0.028), 'grey', 0.003); m.box((X + 0.08, X + 0.115), (-0.12, NW + 0.15), (NT - 0.12, NT + 0.02), 'black', 0.006); m.box((X + 0.11, X + 0.135), (-0.12, 1.15), (NT - 0.09, NT + 0.045), 'grey', 0.005); m.beam((END, -0.115, zt(END) - 0.03), (X + 0.1, -0.115, NT - 0.05), 0.03, 0.12, 'grey')
    # ---- the slatted gate beside it, and the step behind
    for k in range(9): y = NW + 0.07 + k * 0.105; m.box((END + 0.62, END + 0.64), (y, y + 0.08), (0.42 + r.uniform(-0.01, 0.01), 1.32 + r.uniform(-0.015, 0.015)), 'redwood', 0.004)
    for z in (0.58, 1.12): m.box((END + 0.585, END + 0.62), (NW + 0.05, 3.42), (z, z + 0.07), 'redwood', 0.004)
    m.box((END - 0.05, END + 1.7), (NW, 3.42), (-0.2, 0.42), 'concrete', 0.02); m.box((LINK, END - 0.02), (0.05, WIDE - 0.1), (LOW, 0.55), 'floor', 0)
    # ---- inside: staging of old brown battens on both sides, ties across, pots, tomatoes up strings, a vine
    F = 0.55
    for x in np.arange(LINK + 1.4, END - 0.3, 2.05):
        for y in (1.05, WIDE - 1.05): m.beam((x, y, F), (x, y, top(y) - 0.12), 0.07, 0.07, 'white')
        m.beam((x, 0.66, 2.42), (x, WIDE - 0.66, 2.42), 0.05, 0.08, 'redwood', up=(0, 0, 1)); m.beam((x, 1.52, 3.02), (x, WIDE - 1.52, 3.02), 0.045, 0.07, 'grey', up=(0, 0, 1))
    for y0, y1, z in ((0.25, 1.05, 1.42), (WIDE - 1.1, WIDE - 0.35, 1.05), (0.2, 0.62, 1.98)):
        for k in range(6 if z < 1.9 else 3): y = y0 + (y1 - y0) * (k + 0.5) / (6 if z < 1.9 else 3); m.beam((LINK + 0.6, y, z), (END - 0.25, y, z), 0.09, 0.022, 'redwood', up=(0, 0, 1))
        x = LINK + 0.9
        while x < END - 0.35: plant(m, r, x, r.uniform(y0 + 0.12, y1 - 0.12), z + 0.012, r.uniform(0.12, 0.5) if z < 1.9 else 0.14, r.uniform(0.08, 0.2), r.randint(10, 26)); x += r.uniform(0.3, 0.85)
        if z < 1.9: [m.beam((x, y, F), (x, y, z), 0.05, 0.05, 'grey') for x in np.arange(LINK + 0.8, END - 0.2, 1.9) for y in (y0 + 0.05, y1 - 0.05)]
    for k in range(9): leaning(m, r, END - 0.7 - k * 1.05, 3.72 + r.uniform(-0.1, 0.15), F, r.uniform(1.3, 2.0), 46)
    for k in range(5): leaning(m, r, END - 1.3 - k * 1.9, 1.5, F, r.uniform(1.0, 1.7), 34)
    m.tube([(END - 0.35, 4.9, F), (END - 0.3, 4.85, 1.6), (END - 0.4, 4.4, 2.5), (END - 0.5, 3.6, 3.0), (END - 0.45, 2.7, 3.2)], 0.018, 'grey', 7)
    for k in range(230): t = r.random(); y = 4.95 - 2.2 * t; z = 1.3 + 1.95 * min(1, t * 1.5); c = V((END - 0.38 + r.gauss(0, 0.1), y + r.gauss(0, 0.12), z + r.gauss(0, 0.17))); o = V((r.uniform(-0.4, 1), r.uniform(-0.7, 0.7), r.uniform(-0.9, 0.1))).normalized(); s = o.cross(V((0, 0, 1))).normalized() * r.uniform(0.045, 0.08); l = r.uniform(0.1, 0.17); m.sheet([[c - s * 0.5, c + s * 0.5], [c + o * l * 0.45 - s, c + o * l * 0.45 + s], [c + o * l - s * 0.15, c + o * l + s * 0.15]], 'leaf', 0.001, smooth=False)
    # ---- what stands by the pier: crates, a drum, a pallet against the wall and old pipe along its foot
    for k, (mat, z) in enumerate((('cgrey', 0.42), ('cgrey', 0.64), ('cgrey', 0.86), ('cred', 1.08))): crate(m, (END + 0.62 + 0.03 * k, 3.95 + 0.04 * (k % 2), z), 1.5 + 0.07 * (k % 3), mat, tip=0.05 if k == 3 else 0)
    crate(m, (END + 0.6, 5.1, 0.47), 1.45, 'cbright', 0.7, 0.45, 0.16); crate(m, (END + 0.58, 5.06, 0.6), 1.6, 'cgreen', 0.68, 0.43, 0.14); m.turned([(0, 0.15), (0.0, 0.16), (0.02, 0.165), (0.36, 0.165), (0.38, 0.15), (0.42, 0.145), (0.42, 0.02)], (END + 0.55, 4.5, 0.44), (0, 0, 1), 'cwhite', 24)
    x = END - 5.2
    for k in range(7): q = k * 0.17; m.beam((x, WIDE + 0.36 - q * 0.17, 0.5 + q), (x + 1.0, WIDE + 0.36 - q * 0.17, 0.5 + q), 0.1, 0.02, 'pallet', up=(0, 1, 0.17))
    for k in (0.04, 0.5, 0.96): m.beam((x + k, WIDE + 0.3, 0.45), (x + k, WIDE + 0.12, 1.55), 0.09, 0.07, 'pallet', up=(0, 1, 0.17))
    for k in range(5): m.tube([(END - 2.9 + r.uniform(-0.3, 0.3), WIDE + 0.12 + 0.07 * k, 0.5 + 0.05 * (k % 2)), (END - 0.8 + r.uniform(-0.3, 0.2), WIDE + 0.14 + 0.08 * k, 0.47 + 0.05 * (k % 2))], 0.028, 'galv', 9)
    def peeling(p):  # white paint on old timber, flaked to grey wood and gone green in the corners
        g = L.gloss((0.76, 0.76, 0.73), 0.3, 0.1, 0.75, under=(0.23, 0.21, 0.18), rough=0.42)(p); f = p.m('MULTIPLY', p.ramp(p.noise(26, 8, 0.72, (1, 1, 0.45)), 0.61, 0.66), 0.8); return p.mix(f, g[0], p.mix(p.noise(30, 4), (0.22, 0.2, 0.17), (0.36, 0.33, 0.28))), g[1], 0.0, p.m('SUBTRACT', g[3], p.m('MULTIPLY', f, 0.0007))
    def lidfelt(p): n = p.noise(7, 8, 0.72); return p.mix(p.m('MULTIPLY', p.ramp(n, 0.45, 0.75), 0.7), p.mix(p.noise(2.2, 5), (0.022, 0.022, 0.023), (0.05, 0.049, 0.047)), (0.12, 0.115, 0.1)), 0.86, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(140, 3), 0.0012), p.m('MULTIPLY', p.noise(5, 5), 0.004))
    def block(p):  # concrete blocks, grey-brown, blackened below and furred with lichen
        n = p.noise(4, 9, 0.74); c = p.mix(p.m('ADD', p.m('MULTIPLY', L.own(p), 0.4), p.m('MULTIPLY', n, 0.6)), (0.15, 0.142, 0.122), (0.32, 0.305, 0.265)); k = p.ramp(p.m('ADD', p.noise(9, 9, 0.76, shift=2), p.m('MULTIPLY', p.noise(1.4, 3), 0.4)), 0.74, 0.86); c = p.mix(p.m('MULTIPLY', k, 0.6), c, (0.06, 0.058, 0.047)); l = p.ramp(p.noise(18, 8, 0.75, shift=7), 0.62, 0.68); return p.mix(p.m('MULTIPLY', l, 0.5), c, (0.42, 0.42, 0.36)), 0.95, 0.0, p.m('MULTIPLY', p.noise(70, 5, 0.7), 0.004)
    def stone(p): g = L.granite(p); k = p.ramp(p.noise(8, 8, 0.74, shift=9), 0.4, 0.72); return p.mix(p.m('MULTIPLY', k, 0.55), p.mix(0.45, g[0], (0.235, 0.228, 0.205)), (0.09, 0.088, 0.078)), *g[1:]  # greyer than most, and stained dark
    def mossy(p):  # slates; over the store's west slope yellow-green with lichen, towards the lane
        g = slate(p); x, y = p.sep[0], p.sep[1]; on = p.m('MULTIPLY', p.m('GREATER_THAN', x, HOUSE + 0.03), p.m('LESS_THAN', y, MID)); f = p.m('MULTIPLY', on, p.ramp(p.m('ADD', p.noise(9, 9, 0.75, (0.6, 1, 1)), p.m('MULTIPLY', p.noise(0.9, 3), 0.55)), 0.62, 0.86)); return p.mix(p.m('MULTIPLY', f, 0.8), g[0], p.mix(p.noise(14, 6), (0.24, 0.215, 0.1), (0.36, 0.33, 0.19))), g[1], 0.0, g[3]
    plain = lambda c, rough=0.45: lambda p: (p.mix(L.grime(p, 0.6), p.mix(p.m('MULTIPLY', p.noise(3, 6, 0.7), 0.5), c, tuple(min(1, v * 0.8 + 0.12) for v in c)), (0.06, 0.055, 0.045)), rough, 0.0, p.m('MULTIPLY', p.noise(80, 3), 0.0004)); clay = lambda p: (p.mix(L.own(p), (0.3, 0.12, 0.06), (0.46, 0.2, 0.1)), 0.9, 0.0, 0.0)
    red = lambda p: (lambda g: (p.mix(1.0, g[0], (1.15, 0.62, 0.42), 'MULTIPLY'), *g[1:]))(L.silver(0.55)(p)); ash = lambda p: (lambda g: (p.mix(1.0, g[0], (1.25, 1.02, 0.75), 'MULTIPLY'), *g[1:]))(L.silver(0.85)(p))
    return m.done({'slate': mossy, 'hip': lambda p: (p.mix(p.noise(9, 7, 0.7), (0.12, 0.115, 0.105), (0.27, 0.26, 0.23)), 0.95, 0.0, p.m('MULTIPLY', p.noise(50, 5), 0.003)), 'granite': stone, 'mortar': lambda p: (lambda g: (p.mix(0.6, g[0], (0.2, 0.19, 0.165)), *g[1:]))(L.mortar(p)), 'render': render, 'white': peeling, 'whitewall': lambda p: (p.mix(L.grime(p, 0.7), (0.62, 0.61, 0.56), (0.2, 0.2, 0.14)), 0.9, 0.0, p.m('MULTIPLY', p.noise(30, 5), 0.003)),
                   'room': lambda p: ((0.03, 0.03, 0.03), 0.9, 0.0, 0.0), 'pane': L.pane, 'dark': L.black, 'black': L.dullblack, 'grey': L.silver(0.75), 'pallet': ash, 'redwood': red, 'felt': lidfelt, 'block': block, 'concrete': L.concrete, 'floor': lambda p: (p.mix(p.noise(4, 8, 0.7), (0.12, 0.1, 0.075), (0.25, 0.22, 0.17)), 0.95, 0.0, p.m('MULTIPLY', p.noise(30, 6), 0.006)), 'leaf': L.leaf, 'clay': clay, 'galv': L.galv,
                   'cgrey': plain((0.17, 0.18, 0.19)), 'cred': plain((0.2, 0.02, 0.035)), 'cbright': plain((0.55, 0.03, 0.03)), 'cgreen': plain((0.02, 0.16, 0.12)), 'cwhite': plain((0.66, 0.66, 0.62))})

if __name__ == '__main__':
    o = glasshouse(); os.makedirs('/tmp/close', exist_ok=True); turn = lambda q: [[x, z, -y] for x, y, z in q]; json.dump([turn(q) for q in CLEAR], open('/tmp/close/glasshouse_glass.json', 'w')); json.dump([[turn(q), a, t] for q, a, t in WASH], open('/tmp/close/glasshouse_wash.json', 'w'))
    if 'look' in sys.argv:
        for quads, col, alpha, rough in ((CLEAR, (0.05, 0.11, 0.085, 1), 0.2, 0.04), ([q for q, _, _ in WASH], (0.8, 0.8, 0.78, 1), 0.8, 0.5)):
            me = bpy.data.meshes.new('glass'); me.from_pydata([p for q in quads for p in q], [], [list(range(k * 4, k * 4 + 4)) for k in range(len(quads))]); g = bpy.data.objects.new('glass', me); bpy.context.scene.collection.objects.link(g)
            t = bpy.data.materials.new('see'); t.use_nodes = True; b = t.node_tree.nodes['Principled BSDF']; b.inputs['Alpha'].default_value = alpha; b.inputs['Roughness'].default_value = rough; b.inputs['Base Color'].default_value = col; me.materials.append(t)
        picture(o, '/tmp/s/gh1.png', (34, -2.0, 1.75), (24, 2.6, 1.6), 38, 1100, 750); picture(o, '/tmp/s/gh2.png', (-5, -9, 2.6), (9, 1, 2.0), 32, 1100, 700); picture(o, '/tmp/s/gh3.png', (33, 10.5, 2.4), (21.5, 4, 1.6), 38, 1100, 700)
    else: bake(o, int(os.environ.get('SIZE', 4096)))
