# Two fishing boats of Tresco and Bryher that share their colours, from one photograph of them dried out together at New Grimsby quay on 29 September 2006 (Jerry Quartley, flickr.com/photos/quartley/2172863647): Our Karenza, PZ35, 6.16 m, built in plastic in 2002 (the government's list of fishing vessels, December 2026; her roof has only "Karenza" on it), and the bigger SC169 behind her, `karenza.py sc169`, whose name on her roof cannot be read and who is in neither list we have (2017, 2026).
# Where it was taken from was worked out from the windows and corners of each cabin, alike on both sides, the lens, the horizon, Our Karenza's length, and for SC169 the height of the same camera over the same water: 1 to 2 pixels off, 2 to 3 cm; the scale is good to about a tenth.
# Measured: sheer, bow, cabin, windows, roof, gantry, mast, boom and yard, hauler, legs, lettering. Judged: the port sides (taken as the starboard), sterns, after faces of the cabins, decks, what is under water, and SC169's stern and length (9.0 m), hidden behind the other. The crest on SC169's stem is only a patch of its colours. x runs from the stern to the bow, y to port, 0 is the water.
from gallos import *

class Craft: pass
def craft(X, H, tips, ends, keel, bx, body, scale):  # H: rows of the line's y and z, her top's y and z, the boot's y, from sheer.py
    return Shape(X, H[0], H[1] + [tips[1][1]], H[2], H[3] + [tips[2][1]], ends[0], ends[1], ends[2], (tips[0][0], tips[1][0], tips[2][0]), *keel, bx, body)

def trunk(m, s, hi, x0, x1, lean, floor, inner):  # the raised foredeck: its after face leans forward. hi: the height of its top; inner: half the opening in it
    U2 = np.concatenate([np.linspace(0, 0.8, 30), np.linspace(0.83, 1, 14)]); y0 = lambda x: max(0.015, float(s.gy(min(x, s.stem[2]))) - 0.04)
    top = lambda x: max(hi(x), float(s.gz(min(x, s.stem[2]))) + 0.006); y1 = lambda x: max(0.0, y0(x) - 0.12 * min(1, (top(x) - float(s.gz(min(x, s.stem[2])))) / 0.4)); at = lambda u, t: lerp(x0 + lean * t, x1, u)
    for q in (1, -1):
        def p(u, t, o=0.0): x = at(u, t); return V((x, q * max(0, lerp(y0(x), y1(x), t) - o), lerp(float(s.gz(min(x, s.stem[2]))) - 0.015, top(x), t)))
        m.sheet([[p(u, 0), p(u, 0.5), p(u, 0.95), p(u, 0.99, 0.008), p(u, 1, 0.024)] for u in U2], 'white', flip=q > 0); m.sheet([[V((at(u, 1), p(u, 1, 0.024).y * w, top(at(u, 1)) + 0.03 * (1 - w * w) * min(1, y1(at(u, 1)) * 2))) for w in np.linspace(0, 1, 6)] for u in U2], 'white', flip=q < 0)
        a, b = p(0, 0), p(0, 1, 0.024); foot = x0 - lean * 0.6; m.sheet([[V((lerp(foot, x0, t), q * lerp(inner, abs(w), k), lerp(floor, a.z, t))) for k in (0, 1)] for t in np.linspace(0, 1, 7) for w in (within(s, lerp(foot, x0, t), lerp(floor, a.z, t), abs(a.y)),)] + [[V((x0 + lean, q * inner, b.z)), b]], 'grey', smooth=False, flip=q < 0)
        m.slab([(foot, q * inner, floor), (x0, q * inner, a.z), (x0 + lean, q * inner, b.z), (x0 + lean + 0.58, q * inner, b.z), (x0 + lean + 0.58, q * inner, floor)], (0, q * 0.012, 0), 'grey', 0)
        m.sheet([[(x, q * lerp(0.0, float(s.gy(x)) + 0.01, t), float(s.gz(x)) + 0.012) for t in (0, 0.5, 1)] for x in np.linspace(x1 - 0.12, s.stem[2] - 0.004, 12)], 'trim', flip=q < 0)

def house(m, s, W, hi, base, e, wins, front, roof, floor, door):  # her cabin. W: half its width at (x, z); e: the foot and head of its windows; wins: side windows, each (after x, forward x) at the foot and at the head; front: (x at the middle, x at the corner) at the foot and at the head, and the windows across it as (from y, to y); roof: see below
    E0, E1 = e; T = roof['z'] + 0.02; (fm0, fc0), (fm1, fc1), panes = front; k = lambda z: (z - E0) / (E1 - E0); yc = lambda z: W(fc0, z)
    FX = lambda y, z: lerp(lerp(fm0, fc0, min(1, abs(y) / yc(z)) ** 2.2), lerp(fm1, fc1, min(1, abs(y) / yc(z)) ** 2.2), k(z)); rows = lambda x, up: (E1, roof['z'] + roof.get('tilt', 0) - 0.012, T) if up else (base, min(E0 - 0.008, hi(x) + 0.04), E0)  # with a row just clear of the deck and of the roof, whose shade would show as teeth in the light model
    aft = lambda z: roof['aft'][0] + roof['aft'][1] * (z - E0)
    for q in (1, -1):
        P = lambda x, z, o=0.0: flip((x, W(x, z) + o, z), q); r = (lambda c: c) if q < 0 else (lambda c: [c[1], c[0], c[3], c[2]]); fx = lambda z: FX(yc(z), z)
        for k_ in (0, 1): m.sheet([[P(lerp(aft(z), fx(z), u), z) for z in rows(lerp(aft(E0), fx(E0), u), k_)] for u in np.linspace(0, 1, 9)], 'white', 0.03, flip=q > 0, smooth=False)
        edges = [aft] + [(lambda z, a=a, b=b: lerp((a[0][1] + b[0][0]) / 2, (a[1][1] + b[1][0]) / 2, k(z))) for a, b in zip(wins, wins[1:])] + [fx]
        for w, a, b in zip(wins, edges, edges[1:]): wall(m, r([P(b(E0), E0), P(a(E0), E0), P(a(E1), E1), P(b(E1), E1)]), r([P(w[0][1], E0 + 0.02), P(w[0][0], E0 + 0.02), P(w[1][0], E1 - 0.02), P(w[1][1], E1 - 0.02)]), 0.05, 0.03)
        F_ = lambda y, z: flip((FX(y, z), y, z), q); ys = [0.0 if panes[0][0] > 0 else None] + [(a[1] + b[0]) / 2 for a, b in zip(panes, panes[1:])]
        for k_ in (0, 1): m.sheet([[F_(y if y < 1 else yc(z), z) for z in rows(fc0, k_)] for y in list(np.linspace(0, yc(E0) * 0.96, 7)) + [2.0]], 'white', 0.03, flip=q < 0, smooth=False)
        cuts = [0.0 if y is None else y for y in ys] + [None]
        for (a, b), y0, y1 in zip(panes, cuts, cuts[1:]):
            if a < 0: continue
            g0, g1 = (lambda z, y0=y0: y0), (lambda z, y1=y1: yc(z) if y1 is None else y1); o = [F_(g0(E0), E0), F_(g1(E0), E0), F_(g1(E1), E1), F_(g0(E1), E1)]; c = [F_(a, E0 + 0.02), F_(b, E0 + 0.02), F_(b, E1 - 0.02), F_(a, E1 - 0.02)]; j = (lambda l: l) if q > 0 else r; wall(m, j(o), j(c), 0.05, 0.03)
        # the after face: open behind the wheel on her starboard side, a window to port
        if q > 0: m.slab([(aft(z), y, z) for y, z in ((W(0, base) - 0.01, base), (W(0, T) - 0.01, T), (door[1], T), (door[1], base))], (0.03, 0, 0), 'white', 0); frame(m, [V((aft(z), y, z)) for y, z in ((W(0, E0) - 0.12, E0 + 0.03), (door[1] + 0.12, E0 + 0.03), (door[1] + 0.12, E1 - 0.03), (W(0, E1) - 0.12, E1 - 0.03))], 0.05)
        else: m.slab([(aft(z), y, z) for y, z in ((door[0], base), (door[0], T), (-W(0, T) + 0.01, T), (-W(0, base) + 0.01, base))], (0.03, 0, 0), 'white', 0)
    m.box((aft(T), aft(T) + 0.03), (door[0], door[1]), (E1 + 0.02, T), 'white', 0)
    if panes[0][0] < 0: F_ = lambda y, z: V((FX(y, z), y, z)); y1 = (panes[0][1] + panes[1][0]) / 2; a = panes[0][1]; wall(m, [F_(-y1, E0), F_(y1, E0), F_(y1, E1), F_(-y1, E1)], [F_(-a, E0 + 0.02), F_(a, E0 + 0.02), F_(a, E1 - 0.02), F_(-a, E1 - 0.02)], 0.05, 0.03)
    # her roof, with a deep sloping edge: (x, y) round it from the middle of its front, low and high
    z0, z1, zp = roof['z'], roof['top'], roof['peak']; lo, hi = [(x, y, z0 + roof.get('tilt', 0) * (roof['low'][0][0] - x)) for x, y in roof['low']], [(x, y, z1 + roof.get('tilt', 0) * (roof['low'][0][0] - x)) for x, y in roof['high']]
    for q in (1, -1):
        m.sheet([[flip(p, q) for p in lo], [flip(p, q) for p in hi]], 'roof', smooth=False, flip=q < 0); m.sheet([[flip(p, q) for p in hi], [(p[0], p[1] * 0.5 * q, lerp(p[2], zp, 0.75)) for p in hi], [(p[0], 0, lerp(p[2], zp, 1)) for p in hi]], 'roof', smooth=False, flip=q < 0); m.sheet([[flip(p, q) for p in lo], [(p[0], 0, p[2] + 0.002) for p in lo]], 'white', smooth=False, flip=q > 0); [m.tube([flip(p, q) for p in l], w, 'roof', 8) for l, w in ((hi, 0.012), (lo, 0.009))]
    xf = fc0 - 0.05; m.sheet([[(x, t * within(s, x, floor, W(x, base) - 0.04), floor + 0.008) for t in (-1, 0, 1)] for x in np.linspace(aft(E0) + 0.05, xf, 5)], 'dark', flip=True); m.box((xf - 0.32, xf - 0.02), (-W(xf, base) + 0.04, W(xf, base) - 0.04), (floor + 0.3, E0 - 0.02), 'grey', 0.02); m.box((xf - 0.22, xf - 0.1), (0.08, 0.3), (E0 - 0.02, E0 + 0.14), 'dark', 0.015); m.turned([(-0.01, 0.14), (0.0, 0.15), (0.01, 0.14)], (xf - 0.38, -0.22, E0 - 0.04), (-1, 0, 0.3), 'dark', 24)
    y = -W(xf, E0) - 0.02
    return FX, aft

def crossed(m, at, r, turn): m.box((at[0] - 0.05, at[0] + 0.05), sorted((at[1], at[1] + 0.08 * turn)), (at[2] - 0.05, at[2] + 0.05), 'black', 0.012)

def frames(m, s, xs, feet, y, z, brace, r, colour='gantry', plates=False):  # the gantry over her stern: xs, the places of its after and forward legs at the top
    for q in (1, -1):
        for x, f in zip(xs, feet): m.tube([(x, q * y, z), (f, q * (float(s.gy(f)) - 0.03), float(s.gz(f)) + 0.01)], r, colour, 14); m.box((f - r * 2.2, f + r * 2.2), sorted((q * (float(s.gy(f)) - 0.09), q * (float(s.gy(f)) + 0.03))), (float(s.gz(f)) + 0.014, float(s.gz(f)) + 0.03), 'steel', 0.003)
        t = [(z - brace) / (z - float(s.gz(f))) for f in feet]; m.tube([(lerp(x, f, k), q * lerp(y, float(s.gy(f)) - 0.03, k), brace) for x, f, k in zip(xs, feet, t)], r * 0.7, colour, 10); m.tube([(xs[0], q * y, z), (xs[1], q * y, z)], r, colour, 12)
    for x in xs: m.tube([(x, -y - 0.04, z), (x, y + 0.04, z)], r * 1.05, colour, 14)

def mizzen(m, x, foot, top, r, fork, arm, whips, boom, yard, lamps, stays, bulk):  # the mast on the gantry with its fork of aerials, and the tan sail furled between boom and yard
    m.tube([(x, 0, foot), (x + 0.02, 0, top)], r, 'spar', 16)
    for q, h in zip((1, -1), whips): e = V((x + 0.02, q * arm[0], arm[1])); m.tube([(x + 0.02, 0, fork), e], r * 0.55, 'spar', 10); m.tube([(x + 0.02, q * arm[0], arm[1] - 0.03), (x + 0.02, q * arm[0], arm[1] + 0.16)], r * 0.6, 'spar', 10); m.turned([(0, 0.012), (0.12, 0.012), (0.13, 0.007), (h - arm[1] - 0.16, 0.003)], e + V((0, 0, 0.16)), (0, 0, 1), 'marks', 8)
    m.turned([(0, r), (0.01, r * 1.5), (0.08, r * 1.5), (0.1, 0)], (x + 0.02, 0, top - 0.005), (0, 0, 1), 'marks', 16)
    for z, w in lamps: m.tube([(x + 0.01, -w, z), (x + 0.01, w, z)], 0.012, 'spar', 8); [(m.turned([(-0.07, 0.03), (-0.03, 0.06), (0.03, 0.065), (0.035, 0.05)], (x + 0.03, q * w, z - 0.02), (0.6, q * 0.3, -0.7), 'dark', 18)) for q in (1, -1)]
    a, b = V(boom[0]), V(boom[1]); c, d = V(yard[0]), V(yard[1]); m.tube([a, b], 0.028, 'marks', 12); m.tube([c, d], 0.026, 'marks', 12); rng = np.random.default_rng(4)
    rows = []  # the sail in its folds: a loose roll, thin at the after end, tied every little way
    for i, u in enumerate(np.linspace(0.02, 0.96, 46)):
        lo, hi = a.lerp(b, u), c.lerp(d, u); mid = lo.lerp(hi, 0.42); h = (hi - lo).length * 0.42; w = bulk * (1 - 0.55 * u) * (0.8 + 0.2 * abs(math.sin(u * math.pi * 7))); rows.append([mid + V((0, w * math.cos(t) * (1 + 0.13 * math.sin(5 * t + u * 9)), h * (0.85 + 0.15 * abs(math.sin(u * math.pi * 7))) * math.sin(t) * (1 + 0.08 * math.sin(4 * t - u * 14)))) for t in np.linspace(0, 2 * math.pi, 25)])
    m.sheet(rows, 'sail', flip=True)
    for u in np.arange(0.1, 0.95, 1 / 7): lo, hi = a.lerp(b, u), c.lerp(d, u); mid = lo.lerp(hi, 0.42); h = (hi - lo).length * 0.5; w = bulk * (1 - 0.55 * u); m.tube([mid + V((0, (w + 0.01) * math.cos(t), (h + 0.01) * math.sin(t) + 0.02)) for t in np.linspace(0, 2 * math.pi, 22)], 0.006, 'line', 5)
    for p, q in stays: m.tube([V(p), V(q)], 0.005, 'line', 5)

def roller(m, c, w, r, r2):  # the hauler that hangs from the gantry: a long black roller, a shorter one over it, hoses to its motor
    c = V(c); m.turned([(-w, 0), (-w, r * 0.9), (-w + 0.02, r), (-w * 0.42, r), (-w * 0.40, r * 0.94), (w * 0.93, r * 0.94), (w * 0.95, r), (w, r * 0.96), (w, 0)], c, (0, 1, 0), 'rubber', 34); m.turned([(-w * 0.62, r * 1.02), (-w * 0.45, r * 1.02)], c, (0, 1, 0), 'alloy', 34)
    for k in range(8): a = k * math.pi / 4; m.beam(c + V((r * math.cos(a), -w * 0.38, r * math.sin(a))), c + V((r * math.cos(a), w * 0.9, r * math.sin(a))), 0.03, 0.018, 'rubber', (math.cos(a), 0, math.sin(a)))
    u = c + V((0, -0.05, r + r2 + 0.02)); m.turned([(-w * 0.55, 0), (-w * 0.55, r2), (w * 0.5, r2), (w * 0.5, 0)], u, (0, 1, 0), 'rubber', 28); [m.slab([c + V((x, y, z)) for x, z in ((-0.05, -0.05), (0.05, -0.05), (0.05, r + 2 * r2 + 0.08), (-0.05, r + 2 * r2 + 0.08))], (0, 0.012, 0), 'steel', 0.003) for y in (-w - 0.015, w + 0.005)]
    m.turned([(0, 0.08), (0.16, 0.08), (0.17, 0.05), (0.2, 0.045)], c + V((0, -w - 0.015, 0)), (0, -1, 0), 'steel', 20)
    for k in range(3): hose(m, [c + V((0.03 * k, -w - 0.12, 0.05)), c + V((0.05 + 0.03 * k, -w - 0.2 - 0.03 * k, 0.2)), c + V((0.02, -w - 0.1 - 0.05 * k, 0.42)), c + V((-0.05, -w + 0.2, 0.44 + 0.02 * k))], 0.013, 'black', 24)

def legs(m, s, x, w, top, low, mat):  # a leg each side, to stand her upright on the sand
    for q in (1, -1): n = min(np.linspace(0, 1, 60), key=lambda t: abs(s.side(x / s.stem[1], t).z - top)); y = float(s.ly(x)) + 0.028; m.box((x - w / 2, x + w / 2), sorted((q * y, q * (y + w * 0.55))), (low, top), mat, 0.012); m.turned([(0, 0.035), (0.02, 0.035), (0.022, 0)], (x, q * (y + w * 0.55), top - 0.16), (0, q, 0), 'steel', 14); m.box((x - w * 0.8, x + w * 0.8), sorted((q * (y - w * 0.3), q * (y + w * 0.9))), (low - 0.03, low), mat, 0.008)

def lettered(m, s, text, x0, x1, z, dz, high, mat, font, shade=None):
    for q in (1, -1):
        tree = m.wall()
        for off, c_ in (((0.012, -0.012), shade), ((0, 0), mat)) if shade else (((0, 0), mat),):
            k = len(m.parts); c = V(((x0 + x1) / 2 + off[0], 0, z + off[1])); a = V((-q * 1.0, 0, q * dz)).normalized(); m.words(text, c + V((0, 0, -high / 2)), tuple(a), (0, 0, 1), high, c_, font, 1.0); vs = [v.co.dot(a) for o in m.parts[k:] for v in o.vertices]; w = max(vs) - min(vs); mid = (max(vs) + min(vs)) / 2; want = abs(x0 - x1); up = 0.008 if c_ is mat and shade else 0.004 if c_ is mat else 0.0015
            def laid(p): d = abs(p.y); e = p.dot(a) - mid; g = p + a * (e * (want / w - 1)) + a * (c.dot(a) - mid); h = tree.ray_cast(V((g.x, q * 3, g.z)), V((0, -q, 0)))[0]; return h + V((0, q * (d + up), 0))
            m.bend(k, laid)

def tub(m, x, y, l, w, z, h, mat):
    m.sheet([[(x + sx * (l / 2 - 0.05 * (1 - t) + o), y + sy * (w / 2 - 0.05 * (1 - t) + o), z + h * t) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))] for t, o in ((0, -0.2), (0, 0), (1, 0), (1, 0.025), (0.95, 0.025), (0.95, -0.015), (0.03, -0.03), (0.03, -0.2))], mat, smooth=False)

def heap(m, x, y, z, sx, sy, sz, mats, seed, n=90):  # net and rope lying in a heap
    r = np.random.default_rng(seed); h = lambda a, b: z + sz * max(0, 1 - (a / sx) ** 2 - (b / sy) ** 2) ** 0.5; m.sheet([[(x + a, y + b, h(a, b) * 1.0 + 0.012 * math.sin(31 * a + 17 * b)) for b in np.linspace(-sy, sy, 13)] for a in np.linspace(-sx, sx, 17)], mats[0], flip=False)
    for k in range(n): a, b = r.uniform(-0.8, 0.8) * sx, r.uniform(-0.8, 0.8) * sy; p, w = r.uniform(0, 6), r.uniform(0.07, 0.17); m.tube([(x + a + w * math.cos(t + p), y + b + w * 0.8 * math.sin(1.2 * t + p), h(a, b) + 0.012 + 0.012 * math.sin(3 * t + p)) for t in np.linspace(0, 5, 16)], 0.007, mats[1 + k % (len(mats) - 1)], 5)

KX = [0.0, 0.6, 1.4, 2.2, 3.0, 3.8, 4.6, 5.2, 5.6, 5.9]
KS = craft(KX, [[1.044, 1.12, 1.19, 1.235, 1.25, 1.24, 1.17, 0.961, 0.66, 0.34], [0.714, 0.647, 0.578, 0.558, 0.615, 0.742, 0.887, 0.996, 1.07, 1.108], [1.055, 1.131, 1.202, 1.247, 1.262, 1.252, 1.182, 0.973, 0.672, 0.352], [0.811, 0.737, 0.668, 0.656, 0.717, 0.83, 0.968, 1.09, 1.165, 1.21]], ((5.566, 0.12), (6.115, 1.125), (6.16, 1.237)), ([0.05, 0.6, 1.4, 2.2, 3.0, 3.8, 4.6, 5.2], [0.99, 1.06, 1.12, 1.155, 1.15, 1.07, 0.82, 0.44], [0.09, 0.12]), ([0.0, 0.6, 2.6, 4.6, 5.2, 5.45, 5.566], [-0.50, -0.50, -0.48, -0.44, -0.38, -0.28, 0.10]), [0.0, 0.8, 2.2, 3.4, 4.4, 5.1, 5.45, 5.566], [-0.03, -0.14, -0.27, -0.31, -0.31, -0.26, -0.14, 0.10], 1)
def karenza():
    m = Vessel('karenza'); s = KS; f = 0.30; shell(m, s, band=0.085, belt=0.026, thick=0.05, floor=f, fore=4.3, snug=True); W = lambda x, z: 0.672 - 0.012 * (x - 4.9) - 0.02 * (z - 1.5)
    lettered(m, s, 'PZ35', 5.48, 4.68, 0.805, -0.19, 0.235, 'maroon', SERIF, 'ink'); lettered(m, s, 'PZ35', 1.05, 0.38, 0.40, 0.10, 0.27, 'maroon', SERIF, 'ink')
    HI = lambda x: 1.165 + 0.055 * max(0, x - 4.6)
    trunk(m, s, HI, 4.27, 6.06, 0.30, f, 0.34)
    house(m, s, W, HI, 1.15, (1.25, 1.725), [((4.40, 4.73), (4.385, 4.72)), ((4.95, 5.19), (4.915, 5.255))], ((5.39, 5.235), (5.43, 5.315), [(-0.165, 0.165), (0.315, 0.578)]), dict(z=1.82, top=1.955, peak=1.985, aft=(4.335, -0.08), low=[(5.45, 0), (5.44, 0.3), (5.355, 0.70), (4.8, 0.70), (4.17, 0.69), (4.17, 0)], high=[(5.38, 0), (5.37, 0.28), (5.285, 0.645), (4.8, 0.645), (4.20, 0.635), (4.20, 0)]), f, (-0.52, 0.06))
    a, b = V((5.452, 0, 1.82)), V((5.38, 0, 1.955)); k = len(m.parts); m.words('KARENZA', a.lerp(b, 0.2) + V((0.003, 0, 0.002)), (0, 1, 0), tuple(b - a), 0.095, 'ink', SERIF, 1.0); m.bend(k, lambda p: (lambda y: V((p.x - 0.01 / 0.3 * min(abs(y), 0.3) - max(0, abs(y) - 0.3) * 0.085 / 0.4, y, p.z)))(p.y * 1.4))
    for q in (1, -1): m.sheet([[(5.36 + 0.004, q * 0.655, 1.835), (5.395, q * 0.545, 1.835)], [(5.335, q * 0.615, 1.925), (5.355, q * 0.565, 1.925)]], 'black', 0.004, smooth=False, flip=q > 0); crossed(m, (4.80, q * W(4.8, 1.76), 1.775), 0.05, q)
    m.turned([(0, 0.10), (0.03, 0.12), (0.035, 0.09), (0.06, 0.09)], (5.08, 0, 1.97), (0, 0, 1), 'steel', 24); m.turned([(0.0, 0.20), (0.02, 0.235), (0.07, 0.24), (0.075, 0.244), (0.085, 0.24), (0.17, 0.215), (0.205, 0.17), (0.215, 0.0)], (5.08, 0, 2.035), (0, 0, 1), 'marks', 40)
    g = lambda t, q: V((5.08 + 0.236 * math.cos(t), q * 0.236 * math.sin(t), 2.14)); m.box((4.42, 4.55), (-0.35, 0.35), (1.955, 1.985), 'marks', 0.008); [m.tube([(4.48, y, 1.97), (4.52, y * 0.3, 2.16)], 0.014, 'steel', 8) for y in (-0.3, 0.3)]
    frames(m, s, (0.69, 1.085), (0.57, 1.115), 1.09, 1.915, 1.12, 0.03); m.tube([(0.63, -1.105, 1.13), (1.0, -1.10, 1.88)], 0.012, 'gantry', 8); roller(m, (0.90, 0.0, 1.53), 0.54, 0.14, 0.10); m.slab([(0.72, -0.42, 1.97), (1.08, -0.42, 2.10), (1.08, 0.42, 2.10), (0.72, 0.42, 1.97)], (-0.01, 0, 0.03), 'panel', 0.006)
    mizzen(m, 0.885, 1.94, 5.10, 0.03, 4.50, (0.29, 4.84), (6.48, 6.40), ((0.86, 0, 2.06), (-0.60, 0, 2.10)), ((0.86, 0, 2.23), (-0.76, 0, 2.31)), ((3.98, 0.12), (4.42, 0.08)), [ ((0.9, 0, 4.30), (0.65, 1.08, 1.93)), ((0.9, 0, 4.30), (0.65, -1.08, 1.93)), ((0.9, 0, 4.30), (-0.70, 0, 2.31)), ((0.9, 0, 4.24), (-0.3, 0, 2.28)), ((0.9, 0, 4.20), (0.2, 0, 2.26))], 0.075)
    m.tube([(0.9, 0, 4.40), (4.55, 0, 2.06)], 0.013, 'hemp', 8)
    for y, h in ((0.15, 4.98), (-0.15, 5.0)): m.tube([(0.905, 0, 4.62), (0.905, y, 4.86), (0.905, y, h)], 0.012, 'spar', 8)
    m.tube([(1.085, 1.09, 1.9), (1.0, 0.97, 2.62)], 0.016, 'gantry', 10)
    lifebuoy(m, (0.98, 0.92, 2.36), 0.3, (1, -0.25, 0.22), 0.265, 0.05); legs(m, s, 3.09, 0.15, 0.575, -0.62, 'leg')
    # on her deck: the pot hauler with its plate wheel by the cabin, its gear box, fish boxes, a hose in an arch, net
    m.turned([(-0.06, 0.05), (-0.055, 0.215), (-0.02, 0.10), (0.02, 0.10), (0.055, 0.215), (0.06, 0.05)], (3.62, -0.42, 1.20), (0.25, 1, 0), 'reel', 32); m.turned([(-0.066, 0.0), (-0.064, 0.17)], (3.62, -0.42, 1.20), (0.25, 1, 0), 'maroon', 24); m.beam((3.60, -0.38, f), (3.60, -0.38, 1.18), 0.09, 0.07, 'steel', (1, 0, 0)); m.box((2.75, 3.2), (-0.60, -0.24), (0.80, 1.13), 'motor', 0.06); m.turned([(0, 0.13), (0.34, 0.13), (0.36, 0.1), (0.4, 0.05)], (2.76, -0.41, 0.98), (-1, 0, 0), 'motor', 24); m.box((2.8, 3.15), (-0.55, -0.27), (f, 0.82), 'steel', 0.01); m.turned([(-0.09, 0.07), (-0.08, 0.085), (0.08, 0.085), (0.09, 0.07)], (2.98, -0.42, 1.21), (1, 0, 0), 'greenhose', 20)
    tub(m, 2.55, -0.62, 0.55, 0.42, f, 0.44, 'bluetub'); tub(m, 2.0, -0.35, 0.8, 0.5, f, 0.34, 'bluetub'); tub(m, 1.45, -0.62, 0.7, 0.42, f, 0.34, 'redtub'); tub(m, 2.05, 0.5, 0.8, 0.55, f, 0.38, 'bluetub'); heap(m, 2.0, -0.35, f + 0.28, 0.42, 0.27, 0.17, ('hemp', 'hemp', 'netline'), 3); heap(m, 2.05, 0.5, f + 0.30, 0.4, 0.27, 0.14, ('net', 'netline', 'hemp'), 5)
    hose(m, [(0.50, -0.5, f), (0.54, -0.5, 0.85), (0.78, -0.5, 1.15), (1.20, -0.5, 1.17), (1.48, -0.5, 0.88), (1.52, -0.5, f)], 0.016, 'bluehose'); m.tube([(0.98, -0.98, 0.5), (0.98, -0.98, 1.24)], 0.02, 'bluehose', 10)
    m.box((5.68, 5.75), (-0.04, 0.04), (1.22, 1.36), 'steel', 0.008); m.tube([(5.715, -0.1, 1.32), (5.715, 0.1, 1.32)], 0.012, 'steel', 8); m.tube([(5.715, 0, 1.31), (5.95, -0.13, 1.27), (6.0, -0.32, 1.22), (6.02, -0.36, 1.05), (6.06, -0.40, 0.85)], 0.010, 'hemp', 8)
    return m.done(paints())

SX = [0.0, 1.0, 2.2, 3.4, 4.6, 5.8, 6.9, 7.7, 8.3, 8.7]
SS = craft(SX, [[1.556, 1.685, 1.774, 1.803, 1.771, 1.657, 1.447, 1.204, 0.90, 0.58], [1.10, 1.01, 0.935, 0.915, 0.98, 1.157, 1.375, 1.52, 1.60, 1.628], [1.568, 1.697, 1.785, 1.813, 1.783, 1.67, 1.458, 1.216, 0.912, 0.592], [1.24, 1.15, 1.088, 1.085, 1.165, 1.329, 1.53, 1.67, 1.745, 1.775]], ((8.418, 0.2), (8.963, 1.642), (9.0, 1.791)), ([0.05, 1.0, 2.2, 3.4, 4.6, 5.8, 6.9, 7.7, 8.15], [1.46, 1.59, 1.675, 1.705, 1.67, 1.52, 1.18, 0.72, 0.32], [0.12, 0.2]), ([0.0, 0.8, 3.6, 6.8, 7.8, 8.25, 8.418], [-0.95, -0.95, -0.90, -0.80, -0.72, -0.58, 0.17]), [0.0, 1.2, 3.2, 5.0, 6.5, 7.6, 8.25, 8.418], [-0.03, -0.24, -0.44, -0.52, -0.52, -0.44, -0.22, 0.17], 1)
def sc169():
    m = Vessel('sc169'); s = SS; f = 0.50; shell(m, s, band=0.2, belt=0.034, thick=0.07, floor=f, fore=6.1, snug=True); W = lambda x, z: 1.10 + 0.004 * (x - 7.0) - 0.0 * z; sans = '/usr/share/fonts/truetype/liberation/LiberationSansNarrow-Bold.ttf'
    if not os.path.exists(sans): sans = FONT
    lettered(m, s, 'SC169', 7.84, 6.80, 1.29, -0.2, 0.33, 'ink', sans); k = len(m.parts)
    HI = lambda x: 1.85 + 0.05 * max(0, x - 6.6)
    trunk(m, s, HI, 6.05, 8.975, 0.45, f, 0.45)
    house(m, s, W, HI, 1.82, (2.115, 2.635), [((6.215, 6.565), (6.195, 6.525)), ((6.705, 7.045), (6.68, 7.015)), ((7.185, 7.53), (7.165, 7.515))], ((7.79, 7.69), (7.81, 7.68), [(0.055, 0.475), (0.57, 1.005)]), dict(z=2.735, top=2.92, peak=3.03, aft=(6.10, -0.06), low=[(8.03, 0), (8.02, 0.5), (7.93, 1.24), (6.7, 1.24), (5.48, 1.235), (5.47, 0)], high=[(7.93, 0), (7.92, 0.48), (7.83, 1.16), (6.7, 1.16), (5.50, 1.155), (5.49, 0)]), 0.95, (-0.85, 0.1))
    m.box((5.47, 5.52), (-1.2, 1.2), (2.74, 2.97), 'roof', 0.01)
    for q in (1, -1): crossed(m, (7.50, q * 1.10, 2.685), 0.05, q)
    # the raft on the roof, lashed on a cradle with a yellow end piece
    c = V((6.75, 0, 3.17)); m.turned([(-0.44, 0), (-0.435, 0.08), (-0.40, 0.12), (-0.34, 0.135), (0.34, 0.135), (0.40, 0.12), (0.435, 0.08), (0.44, 0)], c, (0.35, 1, 0), 'marks', 34); d = V((0.35, 1, 0)).normalized(); [m.box(((c + d * t).x - 0.12, (c + d * t).x + 0.12), ((c + d * t).y - 0.035, (c + d * t).y + 0.035), (2.98, 3.08), 'black', 0.01) for t in (-0.25, 0.1)]; [m.tube([c + d * t + V((0.14 * math.cos(a), 0, 0.142 * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 30)], 0.008, 'black', 6) for t in (-0.25, 0.1)]; m.slab([(6.86, 0.52, 2.99), (7.05, 0.52, 2.99), (7.02, 0.52, 3.2), (6.94, 0.52, 3.2)], (0, 0.02, 0), 'roof', 0.004)
    frames(m, s, (0.84, 1.452), (0.74, 1.44), 1.745, 2.81, 1.56, 0.05); roller(m, (1.16, 0.0, 2.40), 0.85, 0.19, 0.12); m.box((0.7, 1.0), (-1.05, -0.25), (2.90, 2.98), 'steel', 0.02); m.box((0.7, 1.0), (0.35, 1.15), (2.90, 2.98), 'steel', 0.02)
    mizzen(m, 1.16, 2.86, 8.0, 0.045, 7.10, (0.43, 7.62), (8.95, 8.15), ((1.10, 0, 3.14), (-1.60, 0, 3.31)), ((1.10, 0, 3.42), (-1.68, 0, 3.67)), ((5.44, 0.25), (6.85, 0.08)), [((1.18, 0, 6.95), (7.5, 0.0, 3.02)), ((1.18, 0, 6.9), (0.8, 1.74, 2.83)), ((1.18, 0, 6.9), (0.8, -1.74, 2.83)), ((1.18, 0, 6.9), (-1.62, 0, 3.67)), ((1.18, 0, 6.85), (-1.0, 0, 3.61)), ((1.18, 0, 6.8), (-0.4, 0, 3.56)), ((1.18, 0, 6.75), (0.2, 0, 3.5))], 0.15)
    cone(m, (1.62, 0.12, 6.28), (1.66, 0.14, 5.85), (1.70, 0.16, 5.44), 0.16); m.tube([(1.2, 0.03, 6.92), (1.62, 0.12, 6.28)], 0.004, 'line', 5); m.tube([(1.70, 0.16, 5.44), (1.45, 1.2, 2.85)], 0.004, 'line', 5); m.sheet([[(1.13 - 0.12 * u, 0.01 + 0.02 * math.sin(5 * u + 3 * t), 6.75 - 0.32 * t - 0.12 * u) for t in np.linspace(0, 1, 6)] for u in np.linspace(0, 1, 6)], 'maroon', 0.003)
    legs(m, s, 4.19, 0.25, 0.84, -1.08, 'greyleg')
    for x in (3.55, 2.75):  # the flaps over her scuppers
        n = min(np.linspace(0, 1, 80), key=lambda t: abs(s.side(x / 8.963, t).z - 0.46)); p, a, b = [s.side((x + o) / 8.963, n) for o in (0, 0.14, -0.14)]
        for q in (1, -1): m.slab([flip(v + V((0, 0.004, h)), q) for v, h in ((b, -0.025), (a, -0.025), (a, 0.025), (b, 0.025))][::-q], (0, q * 0.012, 0), 'black', 0.004)
    # stripes behind a crest on her bow
    for q in (1, -1):
        tree = m.wall(); on = lambda x, z, o: (lambda h: h + V((0, q * o, 0)))(tree.ray_cast(V((x + 0.38 * (z - 1.5), q * 3, z)), V((0, -q, 0)))[0])  # leaning with her stem
        plate = lambda pts, mat: m.slab([on(x, z, 0.003) for x, z in pts], (0, q * 0.0025, 0), mat, 0)  # in short plates, flat enough for letters.mjs to keep them whole
        for x0, x1, z0, z1 in ((8.05, 8.80, 1.405, 1.50), (8.25, 8.79, 1.345, 1.41), (8.42, 8.78, 1.285, 1.325)):
            n = round((x1 - x0) / 0.055); c = lambda t, k: (lerp(x0, x1, t), lerp(z0, z1, t) + k * 0.016 * (0.35 + 0.65 * t))
            for i in range(n): a, b = i / n, (i + 1) / n + (0.004 if i < n - 1 else 0); plate([c(lerp(a, b, w / 3), -1) for w in range(4)] + [c(lerp(b, a, w / 3), 1) for w in range(4)], 'ink')
        for x0, x1, mat in ((8.815, 8.8448, 'ink'), (8.8452, 8.8648, 'gold'), (8.8652, 8.89, 'maroon')):
            for z0, z1 in ((1.27, 1.3848), (1.3852, 1.50)): plate([(x0, z0), (x1, z0), (x1, (z0 + z1) / 2), (x1, z1), (x0, z1), (x0, (z0 + z1) / 2)], mat)
    # on her deck: a hauler under a blue cover behind the cabin, between two hoops; a long blue tub, pots and rope
    from scipy.interpolate import CubicSpline; ring = [(4.62, 1.50), (4.50, 1.75), (4.50, 2.15), (4.62, 2.38), (4.82, 2.42), (5.05, 2.28), (5.62, 1.72), (5.52, 1.45), (5.1, 1.36)]; loop = CubicSpline(range(10), np.array(ring + ring[:1]), bc_type='periodic')(np.linspace(0, 9, 46)); ys = (-0.96, -0.955, -0.93, -0.87, -0.74, -0.62, -0.5, -0.37, -0.31, -0.285, -0.28); c = V((5.0, 0, 1.8)); m.sheet([[c + (V((x, 0, z)) - c) * k + V((0.02 * math.sin(7 * y + 3 * z), y, 0)) for x, z in loop] for y, k in zip(ys, (0.0, 0.7, 0.88, 0.97, 1.01, 1.02, 1.01, 0.97, 0.88, 0.7, 0.0))], 'cover'); m.box((4.75, 5.3), (-0.8, -0.44), (f, 1.45), 'steel', 0.02)
    for y in (-1.02, -0.22): m.rail([(4.42, y, f), (4.36, y, 1.8), (4.42, y, 2.40), (4.58, y, 2.44), (4.62, y, 2.2), (4.62, y, f)], 0.022, 0.09, 'steel')
    tub(m, 3.75, -0.55, 1.5, 1.15, f, 0.98, 'bluetub'); tub(m, 3.6, 0.85, 1.2, 0.9, f, 0.75, 'navytub'); m.box((2.55, 2.95), (-1.0, 0.2), (1.35, 1.44), 'marks', 0.03); tub(m, 2.75, -0.4, 0.45, 1.2, f, 0.85, 'marks')
    def pot(x, y, z, turn): 
        a = V((math.cos(turn), math.sin(turn), 0)); b = V((-a.y, a.x, 0)); at = lambda u, v, w: V((x, y, z)) + a * u + b * v + V((0, 0, w)); arch = lambda u: [at(u, 0.24 * math.cos(t), 0.04 + 0.33 * math.sin(t)) for t in np.linspace(0, math.pi, 13)]
        [m.tube(arch(u), 0.012, 'black', 7) for u in (-0.32, 0, 0.32)]; [m.tube([at(-0.32, 0.24 * math.cos(t), 0.04 + 0.33 * math.sin(t)), at(0.32, 0.24 * math.cos(t), 0.04 + 0.33 * math.sin(t))], 0.004, 'netline', 4, False) for t in np.linspace(0, math.pi, 15)]; [m.beam(at(-0.34, v, 0.02), at(0.34, v, 0.02), 0.04, 0.025, 'black') for v in (-0.24, 0, 0.24)]
        for u in np.linspace(-0.32, 0.32, 13): m.tube(arch(u), 0.003, 'netline', 4, False)
    for x, y, z, t in ((1.9, -0.95, 0, 0.1), (1.9, -0.3, 0, 0.05), (1.9, 0.4, 0, -0.05), (1.9, 1.05, 0, 0.1), (1.9, -0.65, 0.4, 0.0), (1.9, 0.05, 0.4, 0.12), (1.88, 0.75, 0.4, 0.02), (1.1, 0.9, 0, 0.1), (1.1, 0.2, 0, 0.0)): pot(x, y, f + z, t)
    heap(m, 1.0, -0.75, f - 0.02, 0.5, 0.5, 0.3, ('hemp', 'hemp', 'netline', 'line'), 7, 120); hose(m, [(2.6, 0.5, f), (2.62, 0.45, 1.4), (2.85, 0.3, 1.95), (3.2, 0.1, 1.9), (3.4, 0.0, 1.45)], 0.02, 'bluehose'); hose(m, [(1.75, 0.6, 1.25), (1.95, 0.5, 1.66), (2.3, 0.35, 1.72), (2.6, 0.2, 1.4)], 0.02, 'yellow')
    # at her bow: a bollard, fairleads, a rail round the stem, her chain
    m.box((8.13, 8.27), (-0.07, 0.07), (1.92, 2.15), 'steel', 0.012); m.tube([(8.2, -0.2, 2.09), (8.2, 0.2, 2.09)], 0.02, 'steel', 10); [m.tube([(8.2, 0, 2.08), (8.55, 0.0, 2.05), (8.85, y, 1.99), (8.97, y * 1.2, 1.9), (9.02, y * 1.2, 1.62)], 0.014, 'line', 8) for y in (0.1, 0.16)]
    for q in (1, -1): m.rail([(8.45, q * 0.42, 1.95), (8.45, q * 0.42, 2.03), (8.86, q * 0.14, 2.03), (8.86, q * 0.14, 1.93)], 0.014, 0.04, 'steel')
    return m.done(paints())

def paints():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); d = looks()
    d.update({'hull': L.gloss((0.215, 0.475, 0.505), 0.2, 0.25, 0.04, (0.16, 0.34, 0.36), 0.3), 'belt': L.gloss((0.022, 0.023, 0.034), 0.3, 0.4, 0.06, (0.16, 0.15, 0.14), 0.5), 'trim': L.gloss((0.50, 0.48, 0.45), 0.3, 0.35, 0.06, rough=0.5), 'inside': L.gloss((0.045, 0.055, 0.10), 0.4, 0.35, 0.05, (0.2, 0.2, 0.2), 0.55), 'roof': L.gloss((0.82, 0.73, 0.19), 0.2, 0.2, 0.05, rough=0.35), 'foul': L.gloss((0.24, 0.022, 0.026), 0.4, 0.45, 0.05, (0.12, 0.07, 0.05), 0.8),
        'maroon': flat((0.16, 0.012, 0.022), 0.45), 'ink': flat((0.014, 0.012, 0.016), 0.45), 'spar': L.gloss((0.30, 0.27, 0.24), 0.3, 0.3, 0.05, rough=0.5), 'panel': flat((0.10, 0.12, 0.15), 0.3), 'rubber': L.gloss((0.018, 0.018, 0.02), 0.3, 0.3, 0.0, rough=0.55), 'leg': L.gloss((0.16, 0.075, 0.032), 0.4, 0.45, 0.05, rough=0.7), 'greyleg': L.gloss((0.24, 0.25, 0.26), 0.4, 0.45, 0.05, rough=0.7), 'motor': L.gloss((0.10, 0.11, 0.115), 0.35, 0.4, 0.05, rough=0.55), 'reel': flat((0.05, 0.05, 0.055), 0.45, 0.4), 'sail': d['sail'], 'cover': L.gloss((0.012, 0.030, 0.26), 0.25, 0.3, 0.0, rough=0.6), 'navytub': L.gloss((0.018, 0.022, 0.06), 0.3, 0.3, 0.03, rough=0.5), 'yellow': flat((0.62, 0.40, 0.03), 0.5), 'gold': flat((0.55, 0.32, 0.05), 0.45),
        'orange': L.gloss((0.72, 0.08, 0.012), 0.1, 0.35, 0.05, rough=0.45), 'tape': flat((0.62, 0.64, 0.66), 0.3)}); return d

SHOTS = {'karenza': ('A', [32.0655, -20.901, 3.828, 4.7176, 2.3455, 2.6691, 7.9733, 546.0, 409.5, -0.0127], (90, 60, 490, 660)), 'sc169': ('A', [37.337, -32.1096, 3.3427, 3.6318, -0.8406, 2.3459, 7.9671, 546.0, 409.5, -0.014], (350, 0, 870, 620))}
if __name__ == '__main__':
    big, which = 'big' in sys.argv, 'sc169' in sys.argv; o = sc169() if which else karenza(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); k = 1.5 if which else 1.0; half = 4.5 if which else 3.08
    if 'photos' in sys.argv: sys.argv.append('A'); photos(o, [SHOTS[o.name]], o.name)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('port', (7.6, 8.6, 2.6), (3.0, 0, 1.4), 45), ('star', (8.6, -8.6, 2.6), (3.0, 0, 1.4), 45), ('aft', (-4.6, 5.0, 3.8), (2.4, 0, 1.0), 44), ('well', (-1.2, -2.6, 3.4), (2.6, 0, 0.7), 34), ('low', (8, 5, -1.2), (3, 0, 0.3), 45)):
            if n in sys.argv[2:]: picture(o, f'/tmp/s/{o.name}_{n}.png', tuple(k * v for v in eye), tuple(k * v for v in to), lens, *((1500, 850, 12) if big else (900, 510, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-half, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
