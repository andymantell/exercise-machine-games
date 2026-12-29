# Tents and what campers keep about them, for St Martin's campsite in summer: python tents.py NAME [look]. From photographs of the field in the 1990s, about 2010 and the 2010s:
# a frame tent with its awning, a ridge tent, a hooped tunnel, a small dome, a bell tent, a windbreak, chairs and a table. No maker's own model is meant. x is the way in.
# Pure green takes one colour where each is placed, pure magenta the other (close.js, `dye` and `trim`).
import random
from boats import *
ONE, TWO = (0.0, 0.7, 0.0), (0.7, 0.0, 0.7)
nylon = lambda col, rough=0.5: lambda p: (p.mix(p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(3, 6, 0.7), p.m('MULTIPLY', p.nook(0.1), 0.5)), 0.5, 0.95), 0.22), col, (0.12, 0.115, 0.095)), rough, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(420, 2), 0.0002), p.m('MULTIPLY', p.noise(7, 5, 0.6), 0.02)))
LOOKS = {'one': nylon(ONE), 'two': nylon(TWO), 'canvas': L.cloth((0.60, 0.54, 0.40)), 'cream': nylon((0.62, 0.58, 0.47), 0.65), 'mud': nylon((0.06, 0.065, 0.06), 0.7), 'dark': lambda p: ((0.014, 0.013, 0.012), 0.9, 0.0, 0.0), 'inner': nylon((0.34, 0.27, 0.15), 0.8), 'clear': lambda p: (p.mix(p.noise(4, 3), (0.05, 0.07, 0.085), (0.13, 0.16, 0.18)), 0.12, 0.0, p.m('MULTIPLY', p.noise(5, 3), 0.02)),
         'steel': L.galv, 'pole': L.black, 'cord': L.twine((0.5, 0.42, 0.1), (0.62, 0.55, 0.2)), 'zip': lambda p: ((0.02, 0.02, 0.022), 0.6, 0.0, 0.0), 'wood': L.timber, 'blue': L.gloss((0.012, 0.07, 0.32), 0.2, 0.3, 0.15, rough=0.4), 'white': L.white, 'red': nylon((0.36, 0.02, 0.02)), 'navy': nylon((0.02, 0.03, 0.09)), 'yellow': nylon((0.5, 0.33, 0.03)), 'green': nylon((0.02, 0.09, 0.04))}
lerp = lambda a, b, t: V(a) * (1 - t) + V(b) * t

def guy(m, a, b, slack=0.0):  # a cord from the cloth to a peg
    a, b = V(a), V(b); m.tube([a, lerp(a, b, 0.5) - V((0, 0, slack)), b], 0.0035, 'cord', 4); d = (b - a); d.z = 0; d = d.normalized() if d.length > 0.01 else V((1, 0, 0)); m.tube([b + d * 0.03 + V((0, 0, -0.06)), b - d * 0.025 + V((0, 0, 0.05))], 0.005, 'steel', 5)
def panel(m, c, mat, nu=14, nv=14, sag=0.02, seed=0, face=None, flip=False, thick=0):  # cloth between four corners (along the foot, then up), pulled hollow in the middle, with creases running from its corners
    c = [V(p) for p in c]; n = (c[1] - c[0]).cross(c[3] - c[0]).normalized() * (-1 if flip else 1); r = random.Random(seed); ph = [r.uniform(0, 6) for _ in range(4)]
    def at(u, v): e = min(u, 1 - u, v, 1 - v) * 2; w = 0.012 * math.sin(9 * u + 5 * v + ph[0]) + 0.007 * math.sin(21 * u - 13 * v + ph[1]) + 0.005 * math.sin(17 * v + 6 * u + ph[2]); return lerp(lerp(c[0], c[1], u), lerp(c[3], c[2], u), v) - n * (sag * 4 * min(1, u * (1 - u) * 4) * min(1, v * (1 - v) * 4) * 0.5 + w * min(1, e * 3))
    m.sheet([[at(j / nu, i / nv) for j in range(nu + 1)] for i in range(nv + 1)], mat, thick, flip=not flip, face=face and (lambda i, j: face((j + 0.5) / nu, (i + 0.5) / nv))); return at

def ridge():  # two upright poles, a flysheet pegged close to the grass, one end drawn out to a slope
    m = Model('tentridge'); A, B, H, W, E = -1.35, 1.35, 1.42, 1.12, -2.0; top = lambda x: H - 0.05 * math.sin(math.pi * (x - A) / (B - A)); hem = 0.05
    for q in (1, -1):
        rows = []
        for i in range(33):
            t = i / 32; x = A + (B - A) * t; out = W + 0.05 * abs(math.cos(math.pi * t * 4)) ** 3; rows.append([(x + (0.1 * s if t > 0.98 else 0), q * out * s, hem * s + top(x) * (1 - s) - 0.05 * math.sin(math.pi * s) * (1 + 0.4 * math.sin(math.pi * t)) + 0.008 * math.sin(x * 14 + s * 8 + q) * math.sin(math.pi * s) + 0.02 * s ** 6 * abs(math.sin(math.pi * t * 4))) for s in np.linspace(0, 1, 15)])
        m.sheet(rows, 'one', 0.004, flip=q > 0)
        for x in np.linspace(A, B + 0.1, 5): guy(m, (x, q * (W + 0.05), hem), (x, q * (W + 0.17), 0.0))
        panel(m, [(A, q * (W + 0.05), hem), (E, q * 0.42, hem), (E, q * 0.42, hem + 0.001), (A, 0, H)], 'one', 12, 12, 0.03, 3 + q, flip=q < 0, thick=0.004)
    panel(m, [(E, 0.42, hem), (E, -0.42, hem), (A, 0, H), (A, 0, H)], 'one', 10, 12, 0.03, 7, flip=True, thick=0.004)
    F = B - 0.16  # the front, set back under the fly: one flap shut, the other tied aside
    panel(m, [(F, -0.03, 0.02), (F, W * 0.9, 0.02), (F, 0.02, H - 0.13), (F, -0.0, H - 0.13)], 'inner', 14, 14, 0.02, 11, flip=False, thick=0.003)
    panel(m, [(F - 0.01, -W * 0.9, 0.02), (F - 0.01, -0.62, 0.02), (F - 0.01, -0.33, 0.62), (F - 0.01, -0.02, H - 0.13)], 'inner', 8, 14, 0.03, 12, thick=0.003)
    m.slab([(F - 0.12, -W * 0.9, 0.02), (F - 0.12, 0.1, 0.02), (F - 0.12, 0, H - 0.15)], (0.004, 0, 0), 'dark', 0); m.tube([(F + 0.03, -0.66, 0.5), (F + 0.05, -0.42, 0.56), (F + 0.02, -0.3, 0.68)], [0.05, 0.075, 0.03], 'inner', 9)
    m.tube([(B - 0.02, 0, -0.03), (B - 0.02, 0, H + 0.05)], 0.0125, 'steel', 10); m.tube([(A + 0.02, 0, 1.2), (A + 0.02, 0, H + 0.04)], 0.0125, 'steel', 8)
    guy(m, (B, 0, H + 0.02), (B + 1.5, 0, 0)); guy(m, (A, 0, H + 0.02), (E - 0.9, 0, 0)); m.box((A - 0.4, F), (-W * 0.85, W * 0.85), (0.0, 0.02), 'navy', 0.004); return m.done(LOOKS)

def frame():  # the big family tent on a steel frame: upright walls, a shallow roof, windows with curtains, an awning on two poles
    m = Model('tentframe'); L2, W2, E, T = 2.3, 1.6, 1.72, 2.14; foot = 0.13; r = 0.7
    base = [(-L2 - foot, -W2 - foot), (L2 + 0.02, -W2 - foot), (L2 + 0.02, W2 + foot), (-L2 - foot, W2 + foot)]; eave = [(-L2, -W2), (L2, -W2), (L2, W2), (-L2, W2)]; peak = [(-L2 + r, 0), (L2 - r * 0.6, 0)]
    win = lambda a, b, lo, hi, base='one': lambda u, v: 'mud' if v < 0.05 else 'clear' if a < u < b and lo < v < hi else 'cream' if a - 0.045 < u < b + 0.045 and lo - 0.045 < v < hi + 0.045 else 'two' if 0.05 <= v < 0.2 or u < 0.03 or u > 0.97 else base
    for k, (f, nu) in enumerate(((win(0.1, 0.42, 0.45, 0.85), 40), (None, 0), (win(0.55, 0.88, 0.45, 0.85), 40), (win(0.3, 0.7, 0.62, 0.85), 28))):
        if f is None: continue
        a, b = k, (k + 1) % 4; panel(m, [(*base[a], 0.02), (*base[b], 0.02), (*eave[b], E), (*eave[a], E)], 'one', nu, 22, 0.035, k, f)
    x0, x1 = L2 + 0.02, L2  # the front: a window, and the door rolled up beside it
    for y0, y1, f in ((-W2 - foot, -0.35, win(0.2, 0.85, 0.42, 0.85)), (0.75, W2 + foot, win(0.3, 0.75, 0.42, 0.85))): g = lambda y: max(-W2, min(W2, y)); panel(m, [(x0, y0, 0.02), (x0, y1, 0.02), (x1, g(y1), E), (x1, g(y0), E)], 'one', 24, 22, 0.02, 9, f)
    m.box((x1 - 0.5, x1 - 0.49), (-W2 + 0.03, W2 - 0.03), (0.0, E), 'dark', 0); panel(m, [(x1 - 0.42, -0.4, 0.0), (x1 - 0.42, 0.8, 0.0), (x1 - 0.42, 0.8, E), (x1 - 0.42, -0.4, E)], 'inner', 14, 14, 0.05, 21, lambda u, v: 'dark' if 0.42 < u < 0.58 + 0.12 * (1 - v) else 'inner'); m.box((x1 - 0.5, x1 - 0.02), (-W2, W2), (0.0, 0.012), 'navy', 0.003)
    m.tube([(x1 + 0.03, 0.75 + 0.02 * math.sin(z * 9), z) for z in np.linspace(0.05, E - 0.02, 12)], [0.045 + 0.012 * math.sin(z * 14) for z in np.linspace(0.05, E - 0.02, 12)], 'one', 9)
    for z in (0.5, 1.1): m.tube([(x1 + 0.03 + 0.058 * math.cos(a), 0.75 + 0.058 * math.sin(a), z) for a in np.linspace(0, 6.28, 12)], 0.006, 'cord', 5)
    e = lambda p, z=E: V((*p, z)); ov = 0.07  # the roof, over the walls and down past them a hand's breadth, its edge scalloped by its ties
    o = [V((x + (ov if x > 0 else -ov), y + (ov if y > 0 else -ov), E - 0.07)) for x, y in eave]; P0, P1 = V((*peak[0], T)), V((*peak[1], T))
    for c, nu, s in (([o[0], o[1], P1, P0], 34, 31), ([o[2], o[3], P0, P1], 34, 32), ([o[3], o[0], P0, P0], 20, 33), ([o[1], o[2], P1, P1], 20, 34)): panel(m, c, 'two', nu, 14, 0.05, s, thick=0.004)
    for a in range(4):
        for t in np.linspace(0, 1, 6 if a % 2 == 0 else 4)[:-1]: p = lerp(o[a], o[(a + 1) % 4], t); d = V((p.x / (L2 + ov), p.y / (W2 + ov), 0)); m.tube([p, p - V((0, 0, 0.12)) - d * 0.05], 0.005, 'cord', 4)
        q = V((*eave[a], E)); d = V((1 if q.x > 0 else -1, 1 if q.y > 0 else -1, 0)); guy(m, q + d * 0.06, V((q.x, q.y, 0)) + d * 0.95) if a in (0, 3) else None
    Q = L2 + 2.0; H = 1.95  # the awning
    c = [V((L2 + 0.04, -W2, E + 0.02)), V((L2 + 0.04, W2, E + 0.02)), V((Q, W2 * 0.95, H - 0.12)), V((Q, -W2 * 0.95, H - 0.12))]; at = panel(m, [c[0], c[3], c[2], c[1]], 'two', 24, 24, 0.09, 41, thick=0.004)
    panel(m, [c[3] - V((0, 0, 0.17)), c[2] - V((0, 0, 0.17)), c[2], c[3]], 'one', 26, 3, 0, 42, thick=0.003)
    for q in (1, -1): p = V((Q - 0.03, q * W2 * 0.95, H - 0.12)); m.tube([(p.x, p.y, -0.02), p + V((0, 0, 0.09))], 0.0125, 'steel', 10); guy(m, p + V((0, 0, 0.06)), (p.x + 1.15, p.y + q * 0.35, 0)); guy(m, p + V((0, 0, 0.06)), (p.x + 0.1, p.y + q * 1.1, 0)); m.tube([(L2 + 0.02, q * W2, E), p], 0.011, 'steel', 8)
    for x, y in base: m.tube([(x * 0.99, y * 0.99, 0.0), (x + (0.03 if x > 0 else -0.03), y, 0.05)], 0.006, 'steel', 5)
    return m.done(LOOKS)

def tunnel():  # three hoops in a row, a sloped back, an open porch in front with the door drawn aside
    m = Model('tenttunnel'); hoops = [(-2.75, 0.5, 0.55), (-1.9, 1.22, 1.72), (0.1, 1.32, 2.0), (1.75, 1.3, 1.92), (2.55, 1.18, 1.62)]; N = 41
    def arc(x, w, h, s): a = math.pi * s; c, k = math.cos(a), math.sin(a); return V((x, w * math.copysign(abs(c) ** 0.8, c), h * abs(k) ** 0.72))
    rows, who = [], []
    for k in range(len(hoops) - 1):
        a, b = hoops[k], hoops[k + 1]; n = max(6, int((b[0] - a[0]) / 0.09))
        for i in range(n + (k == len(hoops) - 2)):
            t = i / n; f = 1 - 0.045 * math.sin(math.pi * t); w = [a[j] + (b[j] - a[j]) * (t if k or j == 0 else math.sin(t * math.pi / 2)) for j in range(3)]; rows.append([(lambda p, s: p + V((0, 0, 0.02)) - V((0, p.y, p.z)).normalized() * 0.012 * math.sin(w[0] * 13 + s * 19) * math.sin(math.pi * s) * math.sin(math.pi * t))(arc(w[0], w[1] * f, w[2] * f, s), s) for s in np.linspace(0, 1, N)]); who.append((k, t))
    def face(i, j):
        k, t = who[i]; s = (j + 0.5) / (N - 1); low = min(s, 1 - s)
        if low < 0.035: return 'mud'
        if k == 1 and 0.3 < t < 0.7 and 0.13 < low < 0.24: return 'clear'
        if k == 1 and 0.24 < t < 0.76 and 0.11 < low < 0.26: return 'cream'
        return 'two' if k in (0, 3) or low < 0.12 else 'one'
    m.sheet(rows, 'one', 0.004, face=face, flip=False)
    p0 = [rows[0][j] for j in range(N)]; m.slab(p0, (0.004, 0, 0), 'two', 0)
    for x, w, h in hoops[1:]: m.tube([arc(x, w + 0.012, h + 0.012, s) + V((0, 0, 0.02)) for s in np.linspace(0, 1, 36)], 0.016, 'pole', 8)
    x, w, h = hoops[3]; y = lambda s: arc(x - 0.1, w * 0.985, h * 0.985, s)  # the inner wall with its door: dark behind a zip
    m.slab([y(s) + V((0, 0, 0.01)) for s in np.linspace(0, 1, 30)], (-0.004, 0, 0), 'inner', 0)
    D = [(x - 0.092, -0.42 + 0.84 * u, 0.12 + 1.5 * math.sin(math.pi * min(1, max(0, 0.5 + (u - 0.5) * 0.92))) ** 0.35) for u in np.linspace(0, 1, 15)]; m.slab([(x - 0.092, -0.42, 0.12), *D, (x - 0.092, 0.42, 0.12)], (0.004, 0, 0), 'dark', 0); m.tube([(x - 0.085, -0.42, 0.12), *D, (x - 0.085, 0.42, 0.12)], 0.008, 'zip', 6)
    x, w, h = hoops[4]; m.tube([(x + 0.02, w * 0.93, 0.1), (x + 0.03, w * 0.96, 0.6), (x + 0.02, w * 0.86, 1.1), (x, w * 0.55, 1.45)], [0.05, 0.07, 0.06, 0.03], 'one', 9)
    m.box((hoops[1][0], x - 0.1), (-1.1, 1.1), (0.0, 0.018), 'navy', 0.004)
    for i, (x, w, h) in enumerate(hoops[1:]):
        for q in (1, -1): p = arc(x, w, h, 0.5 - q * 0.29); guy(m, p + V((0, 0, 0.02)), (x + (0.5 if i == 3 else -0.35 if i == 0 else 0), q * (w + 0.75), 0))
        for q in (1, -1): m.tube([(x, q * w, 0.03), (x, q * (w + 0.06), -0.02)], 0.005, 'steel', 5)
    guy(m, (2.55, 0, 1.63), (4.0, 0, 0)); guy(m, (-2.7, 0, 0.55), (-3.7, 0, 0)); return m.done(LOOKS)

def dome():  # two crossed poles and a third holding out the porch
    m = Model('tentdome'); A, B, H = 1.25, 1.05, 1.22; N = 72
    def rim(a): c, s = math.cos(a), math.sin(a); k = (abs(c) ** 3.2 + abs(s) ** 3.2) ** (-1 / 3.2); return A * c * k, B * s * k, abs(math.sin(2 * a)) ** 1.5  # near 1 along the poles
    def at(a, s): x, y, p = rim(a); k = 1 - (1 - p) * 0.13 * math.sin(math.pi * s) ** 0.8; r = math.cos(s * math.pi / 2) ** 0.95; z = H * math.sin(s * math.pi / 2) ** 1.12; return V((x * r * k, y * r * k, 0.03 + z * (1 - (1 - p) * 0.05 * math.sin(math.pi * s)) + 0.006 * math.sin(a * 23 + s * 15) * math.sin(math.pi * s)))
    def face(i, j):
        a, s = (j + 0.5) / N * 2 * math.pi, (i + 0.5) / 22; return 'mud' if s < 0.05 else 'two' if s < 0.2 or abs(math.sin(2 * a)) > 0.985 else 'one'
    m.sheet([[at(a, s) for a in np.linspace(0, 2 * math.pi, N + 1)] for s in np.linspace(0, 1, 23)], 'one', 0, face=face, flip=False)
    for a in (math.pi / 4, 3 * math.pi / 4): m.tube([at(a, s) + V((0, 0, 0.012)) for s in np.linspace(0, 1, 20)] + [at(a + math.pi, s) + V((0, 0, 0.012)) for s in np.linspace(1, 0, 20)][1:], 0.0065, 'pole', 7)
    # the porch: a hoop leaning out over the way in, cloth from it back to the dome, its mouth half open
    hp = lambda s: V((1.62 + 0.1 * math.sin(math.pi * s), 0.86 * math.copysign(abs(math.cos(math.pi * s)) ** 0.85, math.cos(math.pi * s)), 0.03 + 0.98 * math.sin(math.pi * s) ** 0.8)); bk = lambda s: at((0.5 - s) * 1.5, 0.01 + 0.72 * math.sin(math.pi * s)) * 0.93
    m.sheet([[lerp(bk(s), hp(s), t) - V((0, 0, 0.03 * math.sin(math.pi * t) * math.sin(math.pi * s))) for s in np.linspace(0, 1, 30)] for t in np.linspace(0, 1, 10)], 'one', 0.003, face=lambda i, j: 'mud' if min(j, 28 - j) < 1 else 'one', flip=True)
    m.tube([hp(s) for s in np.linspace(0, 1, 30)], 0.0075, 'pole', 7)
    m.sheet([[hp(s * 0.56) * (1 - t) + V((2.05, 0.5 - 0.62 * s, 0.03 + 0.45 * s)) * t for t in np.linspace(0, 1, 9)] for s in np.linspace(0.02, 1, 14)], 'two', 0.003, flip=True)
    m.slab([V((1.3, hp(s).y * 0.8, hp(s).z * 0.86 + 0.01)) for s in np.linspace(0, 1, 24)], (-0.004, 0, 0), 'dark', 0)
    for a in (math.pi / 4, 3 * math.pi / 4, -math.pi / 4, -3 * math.pi / 4): p = at(a, 0.45); d = V((p.x, p.y, 0)).normalized(); guy(m, p, V((p.x, p.y, 0)) + d * 1.0)
    guy(m, hp(0.5), (2.75, 0, 0)); return m.done(LOOKS)

def bell():  # cream cotton round one pole, drawn into points by a ring of guys
    m = Model('tentbell'); R, H, W, G = 2.05, 2.62, 0.62, 14; N = G * 8; w = lambda a: math.pi * 2 * ((a * G / (2 * math.pi)) % 1); rr = lambda a: 1 - 0.022 * (1 - math.cos(w(a))) / 2
    def roof(a, s): r = R * 1.04 * rr(a) * s; z = W - 0.06 + (H - W + 0.06) * (1 - s) ** 1.16 - 0.03 * (1 - math.cos(w(a))) / 2 * s ** 2; return V((r * math.cos(a), r * math.sin(a), z + 0.012 * math.sin(a * 5 + s * 9) * s * (1 - s)))
    way = lambda a: abs((a + math.pi) % (2 * math.pi) - math.pi) < 0.23
    m.sheet([[roof(a, s) for a in np.linspace(0, 2 * math.pi, N + 1)] for s in np.linspace(0.02, 1, 26)], 'canvas', 0.004, flip=True, face=lambda i, j: None if way((j + 0.5) / N * 2 * math.pi) and i > 7 else 'canvas')
    m.sheet([[(R * rr(a) * (1 + 0.03 * (1 - z)) * math.cos(a), R * rr(a) * (1 + 0.03 * (1 - z)) * math.sin(a), 0.02 + z * W) for a in np.linspace(0, 2 * math.pi, N + 1)] for z in np.linspace(0, 1, 8)], 'canvas', 0.003, face=lambda i, j: None if way((j + 0.5) / N * 2 * math.pi) else 'mud' if i < 1 else 'canvas', flip=False)
    D, dw, dh = R + 0.14, 0.52, 1.62  # the way in: two poles leaning to a point, a flap to either side
    for q in (1, -1):
        m.tube([(D + 0.03, q * dw, 0.0), (D - 0.06, 0, dh + 0.05)], 0.013, 'wood', 8); panel(m, [(D, q * dw, 0.03), (R * 0.95, q * dw * 1.25, 0.03), (R * 0.38, q * dw * 0.45, 1.92), (D - 0.06, 0, dh)], 'canvas', 12, 14, 0.03, 5 + q, flip=q < 0, thick=0.003)
        panel(m, [(D + 0.02, q * dw, 0.03), (D + 0.05, q * dw * (0.05 if q > 0 else 0.72), 0.03), (D - 0.04, q * 0.02, dh - 0.02), (D - 0.04, q * 0.04, dh)], 'canvas', 10, 14, 0.03, 15 + q, flip=q > 0, thick=0.003)
    m.slab([(D - 0.35, -dw, 0.02), (D - 0.35, dw, 0.02), (D - 0.35, 0.0, dh)], (-0.004, 0, 0), 'dark', 0); m.turned([(0, 0.06), (0.05, 0.075), (0.16, 0.03), (0.22, 0.02)], (0, 0, H - 0.05), (0, 0, 1), 'canvas', 14)
    for k in range(G): a = (k + 0.0) / G * 2 * math.pi + math.pi / G * 0; (guy(m, roof(a, 0.995), (3.15 * math.cos(a), 3.15 * math.sin(a), 0)) if k else guy(m, (D - 0.06, 0, dh), (3.9, 0, 0)))
    m.turned([(0, 1.9), (0.015, 1.9)], (0, 0, 0), (0, 0, 1), 'inner', 40); return m.done(LOOKS)

def windbreak():  # striped cotton on wooden stakes, hammered in on a slight curve
    m = Model('windbreak'); P_ = [V((-1.9, 0.35, 0)), V((-0.68, 0.06, 0)), V((0.62, 0.0, 0)), V((1.85, 0.3, 0))]; cols = ['navy', 'yellow', 'red', 'white', 'green', 'white', 'red', 'yellow', 'navy', 'white', 'green', 'yellow']
    for i, p in enumerate(P_): m.tube([p + V((0, 0, -0.05)), p + V((0.015 * (i - 1.5), 0.02, 1.32))], 0.014, 'wood', 9)
    for i in range(3):
        a, b = P_[i], P_[i + 1]; n = V((b.y - a.y, a.x - b.x, 0)).normalized(); m.sheet([[lerp(a, b, u) + n * (0.09 * math.sin(math.pi * u) * (0.6 + 0.4 * v) + 0.012 * math.sin(u * 17 + v * 5)) + V((0, 0, 0.1 + 1.08 * v - 0.035 * math.sin(math.pi * u) * v)) for u in np.linspace(0, 1, 21)] for v in np.linspace(0, 1, 7)], 'navy', 0.003, face=lambda r, j: cols[(i * 4 + j // 5) % 12])
    return m.done({**LOOKS, 'white': nylon((0.6, 0.58, 0.52))})

def camp():  # two folding chairs, a low table, a cool box, a water carrier, a gas bottle
    m = Model('campkit')
    def chair(x, y, t, col):
        m.at = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(t, 4, 'Z')
        for q in (1, -1): m.tube([(0.24, q * 0.26, 0), (-0.22, q * 0.26, 0.42)], 0.009, 'pole', 7); m.tube([(-0.24, q * 0.26, 0), (0.22, q * 0.26, 0.42), (0.23, q * 0.27, 0.62)], 0.009, 'pole', 7); m.tube([(-0.2, q * 0.26, 0.4), (-0.34, q * 0.27, 0.9)], 0.009, 'pole', 7); panel(m, [(-0.27, q * 0.24, 0.62), (0.24, q * 0.24, 0.63), (0.24, q * 0.31, 0.63), (-0.27, q * 0.31, 0.62)], col, 8, 3, 0.01, 1, thick=0.006)
        for u in (0.2, -0.2): m.tube([(u, -0.26, 0.02 if u > 0 else 0.03), (u * 0.2, 0.26, 0.21)], 0.007, 'pole', 6)
        m.sheet([[(0.22 - 0.42 * s, -0.25 + 0.5 * u, 0.42 - 0.07 * math.sin(math.pi * u) - 0.02 * s) for u in np.linspace(0, 1, 11)] for s in np.linspace(0, 1, 7)], col, 0.006); m.sheet([[(-0.2 - 0.14 * s - 0.05 * math.sin(math.pi * u), -0.255 + 0.51 * u, 0.42 + 0.48 * s) for u in np.linspace(0, 1, 11)] for s in np.linspace(0, 1, 8)], col, 0.006); m.at = Matrix()
    chair(-0.7, 0.55, -0.5, 'navy'); chair(-0.55, -0.75, 0.6, 'green'); m.box((0.05, 0.65), (-0.42, 0.42), (0.43, 0.455), 'wood', 0.006)
    for q in (1, -1): m.tube([(0.1, q * 0.36, 0), (0.6, q * 0.36, 0.43)], 0.01, 'steel', 7); m.tube([(0.6, q * 0.36, 0), (0.1, q * 0.36, 0.43)], 0.01, 'steel', 7)
    m.box((0.95, 1.3), (0.15, 0.7), (0.0, 0.32), 'blue', 0.03, steps=3); m.box((0.94, 1.31), (0.14, 0.71), (0.325, 0.38), 'white', 0.02, steps=3)
    m.turned([(0, 0.13), (0.02, 0.15), (0.34, 0.15), (0.42, 0.11), (0.46, 0.05), (0.5, 0.04)], (1.15, -0.55, 0), (0, 0, 1), 'blue', 22); m.turned([(0, 0.09), (0.09, 0.09)], (1.15, -0.55, 0.46), (0, 0, 1), 'steel', 14); m.box((0.62, 0.8), (-0.95, -0.7), (0.0, 0.34), 'white', 0.03, steps=3); m.turned([(0, 0.03), (0.04, 0.03)], (0.66, -0.82, 0.34), (0, 0, 1), 'blue', 12)
    m.turned([(0, 0.035), (0.09, 0.04), (0.09, 0.036), (0.01, 0.03)], (0.3, 0.1, 0.455), (0, 0, 1), 'white', 14); m.turned([(0, 0.09), (0.09, 0.1), (0.1, 0.02), (0.13, 0.015)], (0.42, -0.2, 0.455), (0, 0, 1), 'steel', 18); return m.done(LOOKS)

ALL = {'tentridge': ridge, 'tentframe': frame, 'tenttunnel': tunnel, 'tentdome': dome, 'tentbell': bell, 'windbreak': windbreak, 'campkit': camp}
if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = ALL[name](); s = {'tentframe': 1.6, 'tenttunnel': 1.5, 'tentbell': 1.35}.get(name, 0.85)
        if 'look' in sys.argv: picture(o, f'/tmp/s/{name}.png', (5.6 * s, 4.6 * s, 2.2 * s), (0.4 * s, 0, 0.55 * s), 45, 900, 600); picture(o, f'/tmp/s/{name}_b.png', (-5.6 * s, 4.0 * s, 2.2 * s), (0.1, 0, 0.55 * s), 45, 900, 600)
        else: bake(o, int(os.environ.get('SIZE', 2048)))
