# Gry Maritha, the freight ship: built by Moen Slip in 1981, carrying Scilly's goods since 1989. 37.6 m by 9.82 m (Wikipedia); everything between is measured. Five photographs were solved
# together for where each was taken from and where some forty points of the ship are, both sides taken as alike: Ashley Middleton's from the side at sea (August 2015), Andrew Abbott's of the bow
# (geograph.org.uk 3241852, 2174967) and the quarter (2174969), and John Luxton's of November 1990; two more of his show the deck in April 1993. Mostly within 5 cm of them, the stern within 10.
# Judged: under water, the port side of the deck, the cargo. She is lettered and painted as in August 2015; `old` is the navy and white of 1990. x runs from the transom to the bow, y to port,
# z is up from the top of her red boot (UP lifts her to float), so the sea is at -0.5.
from scipy.interpolate import PchipInterpolator as Curve
from vessel import *
import looks as L
UP, DECK = 0.5, 3.42; OLD = 'old' in sys.argv
TOP = Curve([25.3, 29, 32.6, 35.2, 37.6], [4.02, 4.27, 4.42, 4.45, 4.45])  # the bulwark's edge, forward of the step
YD = Curve([0, 1.5, 4, 9, 25, 29, 31.5, 34.0, 35.7, 36.9, 37.4, 37.6], [4.4, 4.62, 4.83, 4.9, 4.9, 4.8, 4.58, 4.03, 3.3, 2.4, 1.55, 0.0])  # half her width at the deck
YB = Curve([0, 1.5, 5, 18, 22, 27.5, 31.0, 33.3, 34.45], [4.25, 4.45, 4.7, 4.75, 4.5, 3.3, 1.75, 0.72, 0.0])  # and at the boot
LV = 4.45  # the height YD is drawn at
def side(u, z):  # a point of her starboard side at height z, u from 0 to 1 along her
    k = (z / LV); xd, xb = 37.6 * u, 34.45 * u; yd, yb = float(YD(min(xd, 37.6))), float(YB(min(xb, 34.45)))
    if k < 0:
        z = max(z, -1.6 * min(1, 0.12 + 0.88 * max(0, u - 0.004) / 0.12)); k = z / LV  # her bottom rises to the stern
        return V((xb + k * 0.8 * u ** 6, -yb * max(0, 1 - 0.5 * k * k * (1 + 3 * u ** 3)), z))
    b = k if u > 0.7 else k ** (0.45 + 0.55 * max(0, u - 0.45) / 0.25); return V((xb + (xd - xb) * k, -(yb + (yd - yb) * b), z))
def hull_at(x, z, q=-1):  # where her side is at x
    a, b = 0.0, 1.0
    for _ in range(40):
        c = (a + b) / 2
        if side(c, z).x < x: a = c
        else: b = c
    p = side(a, z); return V((x, -q * p.y if q > 0 else p.y, z))
flip = lambda p, q: V((p[0], p[1] if q < 0 else -p[1], p[2]))

def shell(m):
    us = np.concatenate([np.linspace(0, 25.3 / 37.6, 46), np.linspace(25.3 / 37.6, 0.9, 26)[1:], np.linspace(0.9, 1, 26)[1:]])
    low = [-1.6, -1.1, -0.7, -0.35, 0.0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, DECK]
    for q in (-1, 1):
        m.sheet([[flip(side(u, z), q) for z in low] for u in us], 'hull', flip=q > 0)
        f = [u for u in us if u * 37.6 >= 25.3 - 1e-6]; tops = [[flip(side(u, DECK + (float(TOP(min(37.6, max(25.3, u * 37.6)))) - DECK) * t), q) for t in np.linspace(0, 1, 5)] for u in f]
        m.sheet(tops, 'hull', flip=q > 0); m.sheet([[V((v.x - 0.05 * min(1, max(0, v.x - 35)), v.y - q * 0.03 if abs(v.y) > 0.03 else 0, v.z)) for v in p] for p in tops if p[-1].x > 32.0], 'white', flip=q < 0)
        m.tube([p[-1] for p in tops], 0.035, 'hull', 8); m.tube([flip(side(u, DECK), q) for u in us if u * 37.6 < 25.35], 0.03, 'hull', 8)
        p = flip(side(25.3 / 37.6, DECK), q); m.beam(p, V((p.x, p.y, 4.03)), 0.05, 0.05, 'hull')
        # the half-round ribs along her
        for z, a, b, r in ((2.38, 0.02, 29.3, 0.1), (3.13, 25.2, 30.9, 0.1), (0.3, 0.02, 17.2, 0.09), (0.3, 18.0, 29.3, 0.09)):
            pts = [flip(hull_at(x, z), q) for x in np.linspace(a, b, 60)]; m.tube(pts, [r * min(1, 0.25 + (b - p.x) * 1.2) for p in pts], 'hull', 10)
        m.tube([flip(hull_at(0.02, 1.7), q), flip(hull_at(1.0, 0.68), q)], 0.07, 'hull', 10)
        m.tube([flip(side(0, z), q) for z in np.linspace(-0.9, DECK, 8)], 0.05, 'hull', 8)
    m.sheet([[flip(side(0, z), q) for q in (-1, 1)] for z in low], 'hull'); m.sheet([[flip(side(0, z), q) for q in (-1, 1)] for z in (DECK - 0.0001, DECK)], 'hull')
    m.sheet([[flip(side(u, low[0]), q) for q in (-1, 1)] for u in us], 'hull', flip=True)
    # decks: the main one, and the bow's inside its bulwark
    m.sheet([[V((side(u, DECK).x, side(u, DECK).y * -w, DECK - 0.02 + 0.06 * (1 - w * w))) for w in np.linspace(-1, 1, 9)] for u in us if u * 37.6 < 27], 'deck'); m.sheet([[V((side(u, 3.6).x, side(u, 3.6).y * -w, 3.6)) for w in np.linspace(-1, 1, 7)] for u in us if u * 37.6 > 31.9], 'deck')
    for q in (-1, 1):
        for x in (33.6, 34.8, 35.9, 36.8): p = flip(hull_at(x, 4.4), q); f = flip(hull_at(x, 3.62), q); m.slab([p + V((-0.05, -q * 0.09, -0.05)), f + V((-0.05, -q * 0.09, 0)), f + V((0, -q * 0.45, 0)), p + V((0, -q * 0.12, -0.05))], (0.012, 0, 0), 'white', 0)

def anchorage(m):
    for q in (-1, 1):
        P = lambda x, z, o=0.0: (lambda p: p + V((0.35, q * 0.9, -0.25)).normalized() * o)(flip(hull_at(x, z), q)); top = P(34.98, 2.42); down = (P(34.84, 1.65) - top).normalized(); out = V((0.35, q * 0.9, -0.25)).normalized()
        m.turned([(-0.1, 0.24), (0.03, 0.26), (0.06, 0.2), (0.05, 0.14), (-0.05, 0.12)], top, out, 'rust', 24); m.beam(top + out * 0.02, P(34.8, 1.72, 0.1), 0.16, 0.14, 'rust', out)
        m.beam(P(34.47, 1.8, 0.1), P(35.13, 1.56, 0.1), 0.2, 0.18, 'rust', out)
        for x, z, u, w in ((34.53, 1.8, 34.66, 2.62), (35.07, 1.6, 35.42, 2.3)): a, t = P(x, z, 0.12), P(u, w, 0.12); d = (t - a).normalized(); c = d.cross(out).normalized(); m.slab([a - c * 0.13, a + c * 0.13, a + d * 0.35 + c * 0.14, t + c * 0.03, t - c * 0.03, a + d * 0.35 - c * 0.14], out * 0.07, 'rust', 0.012)
        for x, w in ((32.3, 0.62), (33.42, 0.62)):  # two louvres and a round light under the edge
            p = flip(hull_at(x, 3.66), q); o1 = (flip(hull_at(x + 0.3, 3.66), q) - flip(hull_at(x - 0.3, 3.66), q)).normalized(); up = (flip(hull_at(x, 3.9), q) - flip(hull_at(x, 3.4), q)).normalized(); n = o1.cross(up) * (1 if q < 0 else -1)
            m.slab([p + o1 * i * w / 2 + up * j * 0.23 + n * 0.004 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], n * 0.02, 'buff', 0); [m.beam(p - o1 * w * 0.45 + up * j + n * 0.03, p + o1 * w * 0.45 + up * j + n * 0.03, 0.035, 0.075, 'buff', n + up * 0.6) for j in (-0.16, -0.05, 0.06, 0.17)]
        p = flip(hull_at(32.2, 4.13), q); m.turned([(0, 0.13), (0.02, 0.13), (0.025, 0.1), (0.005, 0.09), (0.004, 0.0)], p, (0, q, 0), 'buff', 20)
    # windlass and fairleads on her bow deck, the staff and its stay
    m.box((34.2, 34.9), (-0.9, 0.9), (3.6, 3.75), 'green'); [m.turned([(-0.3, 0.3), (-0.27, 0.32), (-0.25, 0.2), (0.25, 0.2), (0.27, 0.32), (0.3, 0.3)], (34.55, y, 4.05), (0, 1, 0), 'green', 20) for y in (-0.55, 0.55)]; m.box((34.4, 34.75), (-0.16, 0.16), (3.75, 4.3), 'green', 0.03)
    for q in (-1, 1): [m.turned([(0, 0.12), (0.45, 0.12), (0.46, 0.17), (0.5, 0.17), (0.51, 0.05)], (35.6 + k, q * 1.4, 3.6), (0, 0, 1), 'white', 16) for k in (0, 0.42)]
    m.tube([(37.3, 0, 4.3), (37.45, 0, 6.77)], 0.04, 'white', 12); m.tube([(36.4, 0, 4.0), (37.4, 0, 5.62)], 0.025, 'white', 8)

def house(m):
    E = lambda x: float(TOP(x)) - 0.03; W = lambda x: abs(hull_at(x, E(x)).y) - 0.015
    for q in (-1, 1):
        lean = lambda x, z: x + (max(0, 26.5 - x) / 1.1) * 0.42 * (z - 4) / 1.45
        xs = np.linspace(25.4, 32.1, 12); m.sheet([[V((lean(x, z), q * W(x), z)) for z in np.linspace(E(max(x, 25.4)), 5.45, 5)] for x in xs], 'buff', flip=q > 0)
        for x in (27.27, 27.95, 30.32, 31.04): m.window((x, q * W(x), 4.75), (-q, 0, 0), (0, 0, 1), 0.3, 0.46, 0.12)
        m.sheet([[V((32.1, q * min(W(32.1), abs(hull_at(32.1, min(z, E(32.1))).y) - 0.06), z)), V((32.1, q * 3.0, z))] for z in (3.6, 4.0, E(32.1), 5.45)], 'buff', flip=q > 0); m.sheet([[V((x, q * 3.05, z)) for z in (3.6, 5.45)] for x in (32.09, 32.56)], 'buff', flip=q > 0)
        m.beam((32.3, q * 3.7, 3.7), (32.12, q * 4.35, 5.5), 0.3, 0.05, 'green', (1, 0, 0))  # the steps down to the bow
        # rails round the house's top, a solid wing at the forward corner
        y = q * 4.62; bar = [(26.05, q * 2.0), (26.05, q * 4.72), (31.0, q * 4.6)]
        for z, r in ((6.4, 0.022), (6.1, 0.014), (5.8, 0.014)): m.rail([(x, b, z) for x, b in bar], r)
        for x in np.linspace(26.05, 31.0, 7): m.beam((x, q * (4.72 - 0.024 * (x - 26)), 5.45), (x, q * (4.72 - 0.024 * (x - 26)), 6.4), 0.05, 0.012, 'white', (1, 0, 0))
        wing = [V((31.0, q * 4.6, 0))] + [V((31.55 + 0.52 * math.sin(a), q * (4.08 + 0.52 * math.cos(a)), 0)) for a in np.linspace(0, math.pi / 2, 9)] + [V((32.07, q * 3.05, 0))]
        for z, r in ((6.4, 0.024), (6.18, 0.018), (5.96, 0.018), (5.74, 0.018), (5.54, 0.018)): m.tube([p + V((0, 0, z)) for p in wing], r, 'white', 10)
        for p in wing[::3] + [wing[-1] + V((0, q * 0.5, 0))]: m.beam(p + V((0, 0, 5.45)), p + V((0, 0, 6.4)), 0.05, 0.014, 'white', (1, 0, 0))
        m.slab([V((p.x, p.y, 5.4)) for p in wing] + [V((31.0, q * 3.05, 5.4))], (0, 0, 0.05), 'buff', 0); m.tube([(32.1, q * 3.6, 6.38), (33.6, q * 3.75, 4.35)], 0.025, 'white', 8)
        lifebuoy(m, (30.6, q * 4.66, 5.95), 0.3, (0, q, 0))
        for x in (27.3, 28.8):  # life rafts on their cradles, red lockers under them
            m.turned([(-0.55, 0.2), (-0.52, 0.27), (-0.1, 0.28), (-0.08, 0.3), (0.08, 0.3), (0.1, 0.28), (0.52, 0.27), (0.55, 0.2)], (x, q * 4.05, 6.3), (1, 0, 0), 'tub', 24); [m.beam((x + d, q * 4.05, 5.45), (x + d, q * 4.05, 6.05), 0.05, 0.4, 'white', (0, 1, 0)) for d in (-0.35, 0.35)]; [m.tube([(x + d, q * 4.05 + 0.305 * math.cos(a), 6.3 + 0.305 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)], 0.008, 'black', 6) for d in (-0.3, 0.3)]
        m.box((26.7, 29.4), sorted((q * 3.0, q * 3.55)), (5.45, 6.1), 'red', 0.02)
    m.sheet([[V((25.82, y, z)) if z > 5 else V((25.42, y, z)) for z in (3.42, 5.45)] for y in (-4.82, 4.82)], 'buff', flip=True); m.sheet([[V((x, y, 5.45)) for y in (-4.79, 0, 4.79)] if x < 28.2 else [V((x, -4.57 if x > 31 else -4.77, 5.45)), V((x, 0, 5.45)), V((x, 4.57 if x > 31 else 4.77, 5.45))] for x in (25.8, 28, 29, 32.1)], 'deck')
    m.box((25.45, 25.52), (-3.4, -2.6), (3.45, 5.2), 'white', 0.01); m.box((25.45, 25.52), (2.6, 3.4), (3.45, 5.2), 'white', 0.01)
    # the wheelhouse: broad across the front with seven windows, narrower behind under the same roof
    front = lambda y: 32.87 - 0.034 * y * y; ys = np.linspace(-3.05, 3.05, 25); rake = lambda z: (z - 5.45) * 0.06 - 0.06
    m.sheet([[V((front(y) + rake(5.45), y, z)) for z in (3.6, 5.45)] for y in ys], 'buff', flip=True); m.sheet([[V((front(y) + rake(z), y, z)) for z in (5.45, 6.0, 6.6, 7.25)] for y in ys], 'white', flip=True)
    for q in (-1, 1):
        m.sheet([[V((x + (rake(z) if x > 32 else 0), q * 3.05, z)) for z in (5.45, 6.4, 7.25)] for x in (30.6, 31.6, front(3.05))], 'white', flip=q > 0); m.sheet([[V((30.6, q * y, z)) for z in (5.45, 7.25)] for y in (2.3, 3.05)], 'white', flip=q < 0); m.sheet([[V((x, q * 2.3, z)) for z in (5.45, 7.25)] for x in (27.4, 30.6)], 'white', flip=q > 0)
        for x in (31.16, 31.9): m.window((x, q * 3.05, 6.85), (-q, 0, 0), (0, 0, 1), 0.44, 0.58, 0.12)
        m.pane([(29.75, q * 2.33, 5.5), (30.42, q * 2.33, 5.5), (30.42, q * 2.33, 7.15), (29.75, q * 2.33, 7.15)][::1 if q < 0 else -1], (0.2, 0.8, 0.5, 0.88), 0.05, 'frame', glass='glass')
        lifebuoy(m, (28.9, q * 2.38, 6.6), 0.1, (0, q, 0))
        for y in (-2.48, -1.8, -1.12): t = V((0.068 * q * y * -1, 1, 0)); yy = -q * y; m.window((front(yy) + rake(6.82), yy, 6.82), (0.068 * -yy, 1, 0), (0.06, 0, 1), 0.44, 0.62, 0.13)
    m.window((front(0) + rake(6.8) + 0.002, -0.05, 6.8), (0, 1, 0), (0.06, 0, 1), 0.94, 0.62, 0.12); m.sheet([[V((27.4, y, z)) for z in (5.45, 7.25)] for y in (-2.3, 2.3)], 'white'); m.box((27.36, 27.4), (-1.8, -1.1), (5.5, 7.05), 'frame', 0.01)
    m.box((front(0.3) + 0.02, front(0.3) + 0.2), (0.2, 0.6), (5.95, 6.2), 'black', 0.03)  # a floodlight under the windows
    # the roof and its sloping band
    ring = lambda g, z, a=27.25: [V((a - g, -3.08 - g, z)), *[V((front(y * 3.05 / 3.08) + 0.03 + g + (0 if g else -0.05), y * (3.08 + g) / 3.08, z)) for y in np.linspace(-3.08, 3.08, 17)], V((a - g, 3.08 + g, z))]
    lo, hi = ring(0.14, 7.2), ring(-0.02, 7.66); m.sheet([[a, b] for a, b in zip(lo + lo[:1], hi + hi[:1])], 'visor', smooth=False, flip=False); m.sheet([[p, V((p.x, 0, p.z))] for p in hi], 'deck'); m.sheet([[V((p.x, 0, p.z)), p] for p in lo], 'white')
    path = [V((27.5, -2.9, 0)), V((32.4, -2.9, 0)), V((32.75, 0, 0)), V((32.4, 2.9, 0)), V((27.5, 2.9, 0)), V((27.5, -2.9, 0))]
    for z, r in ((8.45, 0.02), (8.18, 0.013), (7.92, 0.013)): m.rail([p + V((0, 0, z)) for p in path], r)
    for a, b in zip(path, path[1:]): [m.tube([a.lerp(b, t) + V((0, 0, 7.6)), a.lerp(b, t) + V((0, 0, 8.45))], 0.017, 'white', 8) for t in np.linspace(0, 1, 5 if (b - a).length > 4 else 4)[:-1]]
    for x, y, h, r in ((31.9, 1.1, 1.25, 0.24), (31.7, -0.5, 0.7, 0.27)): m.tube([(x, y, 7.6), (x, y, 8.1)], 0.07, 'white', 12); m.turned([(0, 0.1), (0.06, r * 0.85), (h * 0.35, r), (h * 0.75, r * 0.95), (h * 0.95, r * 0.6), (h, 0.05)], (x, y, 9.0 - (1.25 - h) - h * 0.75), (0, 0, 1), 'cover', 16)
    for x, y, h in ((32.4, -2.2, 10.2), (30.6, 2.4, 10.3), (27.6, -2.3, 10.2), (31.4, 2.6, 9.7)): m.tube([(x, y, 7.6), (x, y, h)], [0.022, 0.007], 'white', 8)

def mast(m):
    w = 0.3; prof = [(27.57, 7.6), (28.79, 7.6), (28.78, 9.73), (28.6, 9.73), (28.1, 9.1), (27.73, 8.63)]; m.slab([(x, -w, z) for x, z in prof], (0, 2 * w, 0), 'white', 0.02); m.tube([(28.68, 0, 7.6), (28.68, 0, 11.5), (28.68, 0, 14.38)], [0.12, 0.1, 0.06], 'white', 16); m.tube([(28.68, 0, 14.3), (28.67, 0, 16.4)], [0.02, 0.006], 'white', 8)
    for z, l in ((9.26, 1.25), (10.62, 1.32)):  # blue brackets with a radar on each
        m.slab([(28.72, -0.22, z - 0.3), (28.72, -0.22, z), (28.7 + l, -0.16, z), (28.7 + l, -0.16, z - 0.06)], (0, 0.4, 0), 'visor', 0.01); m.turned([(0, 0.17), (0.18, 0.17), (0.24, 0.1), (0.34, 0.1)], (28.5 + l, 0.02, z), (0, 0, 1), 'tub', 20)
    m.box((28.95, 30.55), (-0.04, 0.12), (9.6, 9.72), 'tub', 0.03); a = 0.7; m.beam((29.82 - 0.7 * math.cos(a), 0.02 - 0.7 * math.sin(a), 11.02), (29.82 + 0.7 * math.cos(a), 0.02 + 0.7 * math.sin(a), 11.02), 0.09, 0.1, 'tub')
    m.tube([(29.92, 0, 7.6), (29.92, 0, 9.0)], 0.035, 'white', 10); m.tube([(29.95, -0.1, 9.0), (31.6, -1.9, 7.66)], 0.012, 'white', 6)
    for z, y in ((13.95, 0.55), (12.75, 0.36), (11.5, 0.36)): m.tube([(28.68, -y, z), (28.68, y, z)], 0.02, 'white', 8)
    for z in (13.35, 12.9, 11.45, 11.05): m.tube([(28.68, 0, z - 0.08), (28.24, 0, z - 0.08)], 0.018, 'white', 6); m.turned([(0, 0.07), (0.05, 0.08), (0.06, 0.065), (0.17, 0.065), (0.18, 0.08), (0.21, 0.05)], (28.22, 0, z - 0.08), (0, 0, 1), 'red' if z > 12.8 else 'black', 14)
    for z, a in ((13.9, 0.2), (13.75, 2.2), (13.55, 4.1), (13.4, 1.1), (13.1, 5.2), (12.55, 2.9)): d = V((math.cos(a), math.sin(a), 0)); f = V((28.68, 0, z)); m.tube([f, f + d * 0.3], 0.016, 'white', 6); m.turned([(0, 0.1), (0.07, 0.12), (0.08, 0.09), (0.2, 0.09), (0.21, 0.12), (0.24, 0.04)], f + d * 0.3, (0, 0, 1), 'tub', 14)
    for z, y in ((14.0, -0.5), (14.0, 0.5), (13.6, 0.0)): m.turned([(0, 0.05), (0.13, 0.05), (0.16, 0.02)], (28.72, y, z), (0, 0, 1), 'tub', 12)
    for k in (-1, 1): m.tube([(29.02, k * 0.17, 9.9), (29.0, k * 0.17, 13.5)], 0.013, 'white', 6)
    for z in np.arange(10.0, 13.5, 0.3): m.tube([(29.02, -0.17, z), (29.02, 0.17, z)], 0.009, 'white', 6)
    for z in np.arange(11.7, 13.4, 0.4): m.tube([(29.02 + 0.46 * math.sin(a), 0.32 * -math.cos(a), z) for a in np.linspace(0, math.pi, 13)], 0.01, 'white', 6)
    for a in (0.7, 1.57, 2.44): m.tube([(29.02 + 0.46 * math.sin(a), -0.32 * math.cos(a), z) for z in (11.7, 13.3)], 0.009, 'white', 6)
    # the floodlights at the back of the house
    for q in (-1, 1): m.tube([(26.0, q * 3.6, 5.45), (26.0, q * 3.6, 7.1)], 0.05, 'buff', 12); m.box((25.55, 25.65), sorted((q * 3.2, q * 4.1)), (6.62, 7.08), 'black', 0.02); m.beam((25.62, q * 3.6, 6.85), (26.0, q * 3.6, 6.85), 0.05, 0.05, 'black')
    m.tube([(25.95, -2.4, 5.45), (25.95, -2.4, 8.3)], 0.045, 'white', 12); m.box((25.75, 26.15), (-2.75, -2.05), (8.3, 8.42), 'white', 0.03)

def crane(m):
    c = V((14.4, -3.4, 0)); m.turned([(DECK, 0.78), (DECK + 0.05, 0.78), (DECK + 0.08, 0.64), (4.72, 0.64), (4.74, 0.8), (4.86, 0.8)], c, (0, 0, 1), 'drum', 40); [m.turned([(0, 0.03), (0.03, 0.03)], c + V((0.72 * math.cos(a), 0.72 * math.sin(a), 4.86)), (0, 0, 1), 'drum', 6) for a in np.linspace(0, 6.28, 17)[:-1]]
    for y in (-3.86, -3.0): m.slab([(13.95, y, 4.86), (14.98, y, 4.86), (15.68, y, 6.92), (15.05, y, 7.05), (14.2, y, 5.6)], (0, 0.06, 0), 'crane', 0.01)
    m.slab([(14.75, -3.84, 4.88), (15.0, -3.84, 4.88), (15.66, -3.84, 6.85), (15.45, -3.84, 6.9)], (0, 0.88, 0), 'crane', 0.02); m.box((13.95, 14.5), (-2.94, -2.3), (4.9, 6.15), 'crane', 0.03); m.box((13.96, 13.99), (-2.86, -2.38), (5.35, 6.0), 'glass', 0)
    m.turned([(-0.3, 0.3), (-0.28, 0.32), (-0.25, 0.2), (0.25, 0.2), (0.28, 0.32), (0.3, 0.3)], (14.0, -3.4, 7.36), (0, 1, 0), 'black', 24); m.box((13.85, 14.15), (-3.6, -3.2), (6.95, 7.15), 'black'); m.box((13.85, 13.98), (-3.0, -2.85), (4.86, 6.7), 'black'); m.tube([(15.55, -2.9, 6.35), (15.9, -2.9, 7.35)], 0.17, 'cover', 16); m.turned([(0, 0.17), (0.1, 0.16), (0.16, 0.08)], (15.9, -2.9, 7.33), (0.35, 0, 1), 'cover', 16); [m.tube([(14.2, y, 7.2), (14.7, y - 0.1, 7.55), (15.2, y, 7.0)], 0.018, 'black', 8) for y in (-3.6, -3.45, -3.3, -3.2)]
    y0, y1 = -3.62, -3.18; top, bot = [(15.3, 6.92), (14.3, 6.96), (11.2, 7.2), (6.4, 6.93), (1.55, 6.62)], [(1.55, 6.38), (6.4, 6.38), (11.2, 6.44), (14.3, 6.5), (15.3, 6.62)]; m.slab([(x, y0, z) for x, z in top + bot], (0, y1 - y0, 0), 'boom', 0.02)
    m.box((6.2, 6.5), (y0 - 0.03, y1 + 0.03), (6.42, 6.9), 'boom', 0.01); m.tube([(11.4, -3.4, 6.36), (12.5, -3.4, 5.66)], 0.075, 'steel', 14); m.tube([(12.3, -3.4, 5.79), (13.95, -3.4, 4.75)], 0.115, 'boom', 16); m.beam((13.9, -3.86, 4.8), (13.9, -2.94, 4.8), 0.16, 0.16, 'crane')
    m.slab([(1.6, -3.66, 6.3), (1.6, -3.66, 6.7), (1.25, -3.66, 6.75), (1.02, -3.66, 6.5), (1.1, -3.66, 6.2), (1.35, -3.66, 6.2)], (0, 0.52, 0), 'tip', 0.03)
    for y in (-3.5, -3.3): m.tube([(1.18, y, 6.25), (1.18, y, 5.35)], 0.009, 'black', 6)
    m.turned([(-0.08, 0.2), (-0.06, 0.25), (0.06, 0.25), (0.08, 0.2)], (1.18, -3.4, 5.2), (0, 1, 0), 'tip', 20); m.tube([(1.18, -3.4, 4.98), (1.18, -3.4, 4.82), (1.26, -3.4, 4.7), (1.2, -3.4, 4.6), (1.1, -3.4, 4.64)], 0.028, 'tip', 10)
    for x in (4.0, 8.6, 10.6, 12.8): m.tube([(x - 0.09, -3.4, 6.7 + 0.03 * min(x, 11.2)), (x, -3.4, 6.85 + 0.03 * min(x, 11.2)), (x + 0.09, -3.4, 6.7 + 0.03 * min(x, 11.2))], 0.018, 'boom', 8)

def afterdeck(m):
    # the starboard house with the company's board, a crutch for the crane, her two exhausts
    m.box((2.92, 8.2), (-4.76, -3.2), (DECK, 5.35), 'buff', 0.03); [m.box((x, x + 0.26), (-4.86, -4.74), (DECK, 5.4), 'buff', 0.02) for x in (2.9, 7.92)]; m.box((3.18, 7.9), (-4.83, -4.74), (3.44, 5.27), 'board', 0.012)
    m.box((2.86, 2.92), (-4.35, -3.6), (3.6, 5.2), 'buff', 0.04); m.box((8.2, 8.26), (-4.35, -3.6), (3.6, 5.2), 'buff', 0.04); m.box((5.9, 6.75), (-3.75, -3.05), (5.35, 5.9), 'buff', 0.03); m.box((6.25, 6.45), (-3.7, -3.1), (5.9, 6.42), 'buff', 0.02)
    for y in (-4.35, -4.05): m.rail([(6.0, y, 5.35), (6.0, y, 6.95), (5.72, y, 7.12)], 0.06, 0.2, 'black')
    for z, r in ((6.2, 0.02), (5.9, 0.013), (5.62, 0.013)): m.rail([(3.0, -3.3, z), (3.0, -4.68, z), (8.1, -4.68, z), (8.1, -3.3, z)], r, 0.05, 'buff')
    for x, y in [(3.0, -3.3), (3.0, -4.68), (4.3, -4.68), (5.6, -4.68), (6.9, -4.68), (8.1, -4.68), (8.1, -3.3)]: m.tube([(x, y, 5.35), (x, y, 6.2)], 0.02, 'buff', 8)
    m.box((3.4, 5.4), (-4.2, -3.5), (5.45, 5.7), 'timber', 0.01)
    # the port one, right aft
    m.box((1.0, 4.6), (2.5, 4.25), (DECK, 5.6), 'buff', 0.03); m.box((0.95, 1.0), (3.2, 3.95), (3.6, 5.3), 'white', 0.02); m.box((2.6, 3.4), (2.44, 2.5), (3.6, 5.3), 'white', 0.02)
    for z, r in ((6.5, 0.02), (6.2, 0.013), (5.9, 0.013)): m.rail([(4.5, 2.58, z), (1.1, 2.58, z), (1.1, 4.17, z), (4.5, 4.17, z), (4.5, 2.58, z)], r, 0.05)
    for x in (1.1, 2.23, 3.37, 4.5): [m.tube([(x, y, 5.6), (x, y, 6.5)], 0.02, 'white', 8) for y in (2.58, 4.17)]
    m.box((3.0, 4.3), (2.75, 4.0), (6.75, 6.85), 'dark', 0.02); m.tube([(3.6, 3.4, 5.6), (3.6, 3.4, 6.8)], 0.06, 'white', 10)
    for y in (-2.6, 1.6): m.turned([(0, 0.3), (0.65, 0.3), (0.66, 0.5), (0.7, 0.5), (0.86, 0.1)], (0.95, y, DECK), (0, 0, 1), 'white', 20)
    for x, y in ((0.6, -3.9), (0.6, 3.9), (10.0, -4.4), (10.0, 4.4), (22.0, -4.4), (22.0, 4.4)): m.box((x - 0.4, x + 0.4), (y - 0.13, y + 0.13), (DECK, DECK + 0.06), 'black'); [m.turned([(0, 0.1), (0.38, 0.1), (0.39, 0.14), (0.43, 0.14), (0.44, 0.03)], (x + d, y, DECK), (0, 0, 1), 'black', 14) for d in (-0.22, 0.22)]
    # rails: flat posts and three bars
    edge = lambda x, q: V((x, q * (float(YD(x)) - 0.12), DECK))
    for q, a, b in ((-1, 0.12, 2.85), (-1, 8.35, 25.2), (1, 0.12, 25.2)):
        xs = np.linspace(a, b, max(3, int((b - a) / 1.35) + 1)); [m.beam(edge(x, q) + V((0, 0, -0.05)), edge(x, q) + V((0, 0, 0.8)), 0.09, 0.022, 'white', (0, 1, 0)) for x in xs]
        for z, r in ((0.8, 0.026), (0.53, 0.018), (0.27, 0.018)): m.tube([edge(x, q) + V((0, 0, z)) for x in np.linspace(a, b, 40)], r, 'white', 8)
    for z, r in ((0.8, 0.026), (0.53, 0.018), (0.27, 0.018)): m.tube([(0.12, -4.29, DECK + z), (0.12, 4.29, DECK + z)], r, 'white', 8)
    [m.beam((0.12, y, DECK - 0.05), (0.12, y, DECK + 0.8), 0.09, 0.022, 'white') for y in np.linspace(-4.29, 4.29, 8)]; lifebuoy(m, (0.06, -3.2, DECK + 0.42), 0.2, (-1, 0, 0)); lifebuoy(m, (0.06, 3.0, DECK + 0.42), 0.5, (-1, 0, 0))
    k = len(m.parts); f = V((0.25, 0.9, DECK)); ensign(m, f)
    for me in m.parts[k:]: me.transform(Matrix.Translation(f) @ Matrix.Scale(1.9, 4) @ Matrix.Translation(-f))
    # the hold's hatch, and what stands on it: her cargo
    m.box((9.6, 24.2), (-2.0, 3.1), (DECK, 4.05), 'green', 0.03); [m.box((x, x + 0.08), (-2.06, 3.16), (DECK, 4.0), 'green', 0.01) for x in np.arange(10.2, 24.2, 1.4)]; m.box((9.5, 24.3), (-2.1, 3.2), (4.05, 4.15), 'green', 0.02)
    for i in range(12):  # the company's blue boxes, two high
        x, y, z, w, d, h = 23.5 - 1.28 * (i // 2), 0.9, 4.17 + 1.27 * (i % 2), 1.2, 2.3, 1.22; m.box((x - w / 2, x + w / 2), (y - d / 2, y + d / 2), (z + 0.08, z + h), 'crate', 0.012, steps=1)
        for s in (-1, 1):
            [m.box((x + k * (w / 2 - 0.03) - 0.05, x + k * (w / 2 - 0.03) + 0.05), sorted((y + s * (d / 2 - 0.03), y + s * (d / 2 + 0.03))), (z, z + h + 0.01), 'crate', 0.008, steps=1) for k in (-1, 1)]; [m.box((x - w / 2, x + w / 2), sorted((y + s * (d / 2 - 0.03), y + s * (d / 2 + 0.03))), (z + e, z + e + 0.09), 'crate', 0.008, steps=1) for e in (0.06, 0.6, h - 0.09)]
        m.box((x - 0.2, x + 0.2), (y - d / 2 - 0.012, y - d / 2), (z + 0.75, z + 0.95), 'marks', 0)
    for x, y, w, d, h, mat in ((22.6, -1.2, 1.2, 1.0, 1.1, 'wrap'), (20.9, -1.2, 1.2, 1.0, 0.8, 'wrap'), (18.9, -1.2, 1.2, 1.0, 1.0, 'timber'), (15.0, 1.8, 1.2, 1.0, 1.0, 'wrap'), (12.6, 1.9, 2.6, 1.0, 0.7, 'timber'), (12.4, 0.2, 1.2, 1.0, 0.9, 'wrap'), (10.6, 0.3, 1.2, 1.0, 1.1, 'red'), (13.9, 0.2, 1.1, 1.0, 1.05, 'wrap')):
        [m.box((x - w / 2, x + w / 2), (y + k - 0.05, y + k + 0.05), (4.15, 4.27), 'timber', 0.004, steps=1) for k in (-d / 2 + 0.05, 0, d / 2 - 0.05)]; m.box((x - w / 2, x + w / 2), (y - d / 2, y + d / 2), (4.27, 4.3), 'timber', 0.004, steps=1); m.box((x - w / 2 + 0.04, x + w / 2 - 0.04), (y - d / 2 + 0.04, y + d / 2 - 0.04), (4.3, 4.3 + h), mat, 0.05)
    for x in (16.6, 17.3, 18.0, 18.7, 19.4): m.turned([(0, 0.28), (0.02, 0.29), (0.3, 0.29), (0.31, 0.3), (0.6, 0.29), (0.87, 0.29), (0.88, 0.27)], (x, -3.6, DECK), (0, 0, 1), 'boom', 20)

def lettering(m):
    first = len(m.parts); wall = m.wall(); ink = 'letters'
    for q in (-1, 1):
        a = (-q, 0, 0); on = wall; m.title([('GRY MARITHA', 0, 1)], (16.18, q * 5.05, 2.5), a, (0, 0, 1), 1.16, ink, FONT, 9.45, (0, q, 0), on)
        p, r = flip(hull_at(33.95, 3.85), q), flip(hull_at(35.95, 3.85), q); d = (r - p).normalized(); out = d.cross(V((0, 0, 1))) * (1 if q < 0 else -1); m.title([('GRY MARITHA', 0, 1)], (p + r) / 2 + out * 0.4 - V((0, 0, 0.1)), d if q < 0 else -d, (0, 0, 1), 0.2, 'marks', FONT.replace('-Bold', '-Regular'), 1.9, out, on)
        for k, n in enumerate(('10', '11', '12', '13', '14')): p, r = (flip(hull_at(x + k * 0.2, -0.34 + k * 0.305), q) for x in (33.85, 34.15)); d = (r - p).normalized(); out = d.cross(V((0, 0, 1))) * (1 if q < 0 else -1); m.title([(n, 0, 1)], p + out * 0.3 - V((0, 0, 0.08)), d if q < 0 else -d, (0, 0, 1), 0.15, 'marks', FONT, 0.18, out, on)
    m.title([('GRY MARITHA', 0, 1)], (-0.2, -0.1, 2.5), (0, -1, 0), (0, 0, 1), 0.2, 'marks', FONT, 2.28, (-1, 0, 0), wall); m.title([('SCILLY', 0, 1)], (-0.2, -0.1, 1.98), (0, -1, 0), (0, 0, 1), 0.2, 'marks', FONT, 0.95, (-1, 0, 0), wall)
    if OLD: m.title([('ISLES OF SCILLY STEAMSHIP COMPANY', 0, 1)], (6.3, -3.63, 6.53), (1, 0, 0), (0, 0, 1), 0.26, 'navy', FONT, 8.6)
    if not OLD:  # the company's board: Isles of Scilly Steamship Group and its two waves
        reg = FONT.replace('-Bold', '-Regular'); at = lambda x, z: V((3.18 + x, -4.8315, 3.44 + z)); m.title([('Steamship', 0, 1)], at(2.36, 0.84), (1, 0, 0), (0, 0, 1), 0.86, 'grey', reg, 4.4); m.title([('Isles of Scilly', 0, 1)], at(2.2, 1.53), (1, 0, 0), (0, 0, 1), 0.27, 'grey', reg, 2.4); m.title([('GROUP', 0, 1)], at(3.95, 0.56), (1, 0, 0), (0, 0, 1), 0.13, 'grey', reg, 0.75)
        for x, z, w, mat, s in ((1.55, 0.36, 1.35, 'navy', 1), (1.9, 0.2, 1.1, 'navy', 1), (3.0, 0.32, 1.25, 'red', -1), (2.85, 0.14, 1.3, 'red', -1)): m.sheet([[at(x + w * t, z + s * 0.16 * math.sin(math.pi * (t * 0.75 + (0.1 if s > 0 else 0.0))) + e * (0.03 + 0.11 * math.sin(math.pi * t))) for e in (0, 1)] for t in np.linspace(0, 1, 18)], mat, flip=True)

def paint(top, letters=None):
    def f(p):
        a, b = L.gloss(top, 0.5, 0.15, 0.4, (0.16, 0.065, 0.03), 0.4)(p), L.gloss((0.27, 0.045, 0.025), 0.4, 0.5, 0.3, (0.12, 0.05, 0.03), 0.6)(p); u = p.ramp(p.sep[2], UP - 0.012, UP + 0.012); weed = p.m('MULTIPLY', p.ramp(p.sep[2], 0.12, -0.1), p.ramp(p.noise(3, 8, 0.7), 0.3, 0.6)); run = p.m('MULTIPLY', p.ramp(p.noise(2.6, 7, 0.75, (1, 1, 0.05)), 0.62, 0.74), 0.5)
        c = p.mix(run, p.mix(u, b[0], a[0]), (0.13, 0.055, 0.025)); return p.mix(p.m('MULTIPLY', weed, 0.6), c, (0.03, 0.04, 0.015)), p.lerp(u, b[1], a[1]), 0.0, p.lerp(u, b[3], a[3])
    return f

def gry():
    m = Vessel('gry-1990' if OLD else 'gry'); shell(m); anchorage(m); house(m); mast(m); crane(m); afterdeck(m); lettering(m)
    for me in m.parts: me.transform(Matrix.Translation((0, 0, UP)))
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = lambda c, r=0.3: L.gloss(c, 0.4, 0.2, 0.3, (0.17, 0.07, 0.03), r); white = g((0.72, 0.73, 0.71)); buff = white if OLD else g((0.62, 0.36, 0.115))
    blue = (0.007, 0.012, 0.07) if OLD else (0.003, 0.088, 0.21); green = g((0.02, 0.05, 0.2)) if OLD else g((0.012, 0.085, 0.04), 0.45)
    m.cut('hull', lambda p: p.z - UP)
    return m.done({'hull': paint(blue), 'white': white, 'buff': buff, 'visor': white if OLD else g((0.02, 0.12, 0.33)), 'deck': lambda p: p.worn((0.045, 0.1, 0.07) if not OLD else (0.05, 0.07, 0.12), 0.8, p.m('MULTIPLY', p.noise(160, 2), 0.001), (0.15, 0.07, 0.035), much=0.4), 'green': green, 'drum': green, 'crane': white if OLD else green, 'boom': white if OLD else buff,
        'board': white, 'glass': lambda p: (p.mix(p.ramp(p.noise(1.2, 3), 0.4, 0.7), (0.012, 0.016, 0.018), (0.035, 0.042, 0.045)), 0.05, 0.0, 0.0), 'frame': flat((0.5, 0.52, 0.52), 0.4, 0.5), 'black': L.rubber, 'dark': flat((0.02, 0.02, 0.022), 0.6), 'rust': L.rust, 'red': g((0.4, 0.025, 0.02), 0.4), 'tip': g((0.55, 0.05, 0.02) if not OLD else (0.02, 0.06, 0.25), 0.4), 'tub': L.gloss((0.74, 0.75, 0.74), 0.15, 0.1, 0.02), 'cover': L.cloth((0.012, 0.025, 0.2)),
        'steel': L.steel, 'timber': L.timber, 'crate': L.gloss((0.012, 0.045, 0.11), 0.4, 0.4, 0.4, (0.2, 0.08, 0.04), 0.5), 'wrap': lambda p: (p.mix(p.noise(4, 6, 0.7), (0.36, 0.36, 0.34), (0.6, 0.6, 0.58)), 0.3, 0.0, p.m('MULTIPLY', p.noise(14, 5, 0.6), 0.006)), 'orange': L.gloss((0.72, 0.06, 0.012), 0.1, 0.35, 0.05, rough=0.45), 'tape': flat((0.7, 0.71, 0.7), 0.25), 'navy': flat((0.01, 0.025, 0.14), 0.45), 'marks': flat((0.72, 0.73, 0.72), 0.45), 'grey': flat((0.17, 0.18, 0.19), 0.45), 'letters': g((0.72, 0.73, 0.71)) if OLD else L.gloss((0.6, 0.4, 0.03), 0.3, 0.3, 0.3, (0.02, 0.08, 0.2), 0.4)})

if __name__ == '__main__':
    o = gry(); print('triangles', sum(len(p.vertices) - 2 for p in o.data.polygons)); big = 'big' in sys.argv
    if 'photos' in sys.argv:  # from where each photograph was taken: where, which way, how long a lens, and the part of the picture
        import json
        for name, q in json.load(open('/tmp/w/gry.json'))['cams'].items():
            if len(sys.argv) > 2 and name not in sys.argv: continue
            (w, h) = {'A': (1228, 819), 'B': (640, 478), 'C': (640, 480), 'D': (640, 480), 'E': (1229, 690)}[name]; px, py, pz, yaw, pit, roll, f = q; F = V((math.cos(yaw) * math.cos(pit), math.sin(yaw) * math.cos(pit), math.sin(pit))); r = V((math.sin(yaw), -math.cos(yaw), 0)); u = r.cross(F); r, u = r * math.cos(roll) + u * math.sin(roll), u * math.cos(roll) - r * math.sin(roll)
            picture(o, f'/tmp/s/gry_{name}.png', (2, -2, 1), (0, 0, 0), w=64, h=32, samples=1); c = bpy.context.scene.camera; c.data.sensor_width = 36; c.data.lens = f * 36; c.data.clip_end = 2000; mat = Matrix((r, u, -F)).transposed().to_4x4(); mat.translation = (px, py, pz + UP); c.matrix_world = mat; s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = 1228, int(1228 * h / w); s.cycles.samples = 5; bpy.ops.render.render(write_still=True)
    elif 'look' in sys.argv:
        for n, eye, to, lens in (('side', (18, -62, 8), (18.5, 0, 5), 50), ('bow', (62, -26, 9), (24, 0, 4), 45), ('aft', (-20, -22, 15), (12, 0, 4), 42), ('deck', (6, 14, 16), (15, 0, 4), 30), ('house', (45, -14, 11), (30, 0, 6), 45)):
            if n in sys.argv: picture(o, f'/tmp/s/gry_{n}.png', eye, to, lens, *((1500, 850, 12) if big else (1000, 560, 6)))
    else:
        bake(o, int(os.environ.get('SIZE', 4096))); o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-18.8, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
