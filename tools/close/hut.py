# The public toilets behind the boat sheds: tarred boards between dashed white piers, a roof of grey waved tiles with lichen along its ridge. x runs from
# the gable with the double window (P226) to the one with two windows and a hatch over them (P803); the ground is 0. Size from the laser survey; the long
# side towards the sheds, its three windows and the tiles from P784; the doors on the other long side from P803, which shows them end on: their widths are judged.
import random
from kit import *
from building import Wall
import looks as L
LONG, HALF, EAVE, RIDGE, BASE = 5.64, 2.1, 2.25, 4.3, -0.6
def make():
    m, r = Model('hut'), random.Random(4); slope = (RIDGE - EAVE) / HALF; top = lambda y: RIDGE - abs(y) * slope
    m.box((-0.02, LONG + 0.02), (-HALF - 0.03, HALF + 0.03), (BASE, 0.12), 'concrete', 0.02)
    m.box((0.1, LONG - 0.1), (-HALF + 0.4, HALF - 0.4), (0, EAVE), 'black', 0)
    for x0, s in ((0.0, -1), (LONG, 1)):  # the gables: boards from the floor to a rail, and others lapped over them up to the roof
        for lo, hi, off in ((0.1, 2.08, 0.0), (2.02, None, 0.028)):
            y = -HALF + 0.02
            while y < HALF - 0.03:
                w = 0.142 + r.uniform(-0.006, 0.006); a, b = y + 0.004, min(y + w - 0.004, HALF - 0.02); y += w; out = off + r.uniform(0, 0.007); holed = lo < 1 and (b > -0.62 and a < 0.6 if s < 0 else (b > -0.71 and a < -0.11) or (b > 0.03 and a < 0.65))
                spans = [(lo, 1.02), (1.98, hi)] if holed else [(lo, hi)]
                for z0, z1 in spans:
                    f = lambda q: (x0 + s * out, q); ta, tb = (z1, z1) if z1 else (top(a) - 0.02, top(b) - 0.02); z0 += r.uniform(-0.008, 0.008)
                    if min(ta, tb) - z0 < 0.03: continue
                    line = [(x0 + s * out, a, z0), (x0 + s * out, b, z0), (x0 + s * out, b, tb), (x0 + s * out, a, ta)]
                    if a < 0 < b and not z1: line.insert(3, (x0 + s * out, 0, RIDGE - 0.02))
                    m.slab(line, (s * 0.022, 0, 0), 'boards', 0.003)
        for q in (-1, 1): m.box(sorted((x0 - s * 0.48, x0 + s * 0.07)), sorted((q * (HALF - 0.53), q * (HALF + 0.05))), (BASE, EAVE - 0.03 + 0.0), 'dash', 0.015)
    bays = [(0.48, 1.72), (2.2, 3.44), (3.92, 5.16)]; piers = [(1.72, 2.2), (3.44, 3.92)]; head = EAVE - 0.1
    for q in (-1, 1):
        for a, b in piers: m.box((a, b), sorted((q * (HALF - 0.25), q * (HALF + 0.04))), (BASE, EAVE - 0.04), 'dash', 0.015)
        m.box((0, LONG), sorted((q * (HALF - 0.2), q * (HALF + 0.03))), (head, EAVE - 0.01), 'white', 0.004); w = Wall(m, (0, q * (HALF - 0.17), 0), (1, 0, 0), (0, q, 0), 7)
        for k, (a, b) in enumerate(bays):
            if q < 0:  # three windows, frosted: one light whole, the other with a small one over it that hangs out
                m.box((a, b), (-HALF + 0.14, -HALF + 0.17), (1.02, 1.1), 'upvc', 0.005); w.boards(a, b, 0.1, 1.05, 'boards', 0.142); c = a + 0.53 * (b - a) if k < 2 else a + 0.47 * (b - a); split, whole = ((a, c), (c, b)) if k < 2 else ((c, b), (a, c))
                m.box((a, b), (-HALF + 0.1, -HALF + 0.18), (1.04, 1.08), 'upvc', 0.006)
                for u, v, z0, z1 in ((*split, 1.08, 1.76), (*split, 1.76, head), (*whole, 1.08, head)): w.light(u + 0.004, v - 0.004, z0, z1, 0.055, 'upvc', off=0.045 if z0 > 1.5 or u == whole[0] else 0.03, glass='frosted')
            else:  # doors and what is between them, set back in the shade
                w.boards(a, b, 0.1, head, 'boards', 0.142, off=-0.12); c = a + 0.12 if k == 1 else b - 0.92
                if k != 1: w.plate([(c, 0.12), (c + 0.8, 0.12), (c + 0.8, 2.08), (c, 2.08)], -0.1, -0.05, 'door'); w.light(c + 0.16, c + 0.64, 1.15, 1.95, 0.04, 'door', off=-0.03, thick=0.03, glass='frosted'); w.plate([(c + 0.25, 0.95), (c + 0.45, 0.95), (c + 0.45, 1.05), (c + 0.25, 1.05)], -0.05, -0.045, 'white', 0.001); m.tube([(c + 0.72, HALF - 0.2, 1.0), (c + 0.72, HALF - 0.15, 1.0), (c + 0.62, HALF - 0.15, 1.0)], 0.01, 'galv', 8)
                else: w.light(c + 0.3, c + 0.72, 0.75, 2.05, 0.045, 'upvc', off=-0.05, glass='frosted')
        # gutter and pipe
        g = HALF + 0.135; m.sheet([[(x, q * (g + 0.062 * math.cos(t)), EAVE - 0.03 - 0.062 * math.sin(t)) for t in np.linspace(-0.1, math.pi + 0.1, 11)] for x in (-0.24, LONG + 0.24)], 'white', 0.004, flip=q > 0)
        for x in (-0.24, LONG + 0.24): m.slab([(x, q * (g + 0.062 * math.cos(t)), EAVE - 0.03 - 0.062 * math.sin(t)) for t in np.linspace(0, math.pi, 9)], (0.004 if x > 0 else -0.004, 0, 0), 'white', 0)
        for x in np.linspace(0.3, LONG - 0.3, 6): m.box((x - 0.012, x + 0.012), sorted((q * (g - 0.06), q * (g + 0.068))), (EAVE - 0.1, EAVE - 0.02), 'white', 0.003)
        px = LONG - 0.1; m.tube([(px, q * g, EAVE - 0.08), (px, q * g, EAVE - 0.16), (px, q * (HALF + 0.085), EAVE - 0.28), (px, q * (HALF + 0.085), 0.06), (px, q * (HALF + 0.15), 0.0)], 0.034, 'white')
        for z in (0.75, 1.6): m.tube([(px, q * (HALF + 0.085), z), (px, q * (HALF + 0.085), z + 0.05)], 0.04, 'white')
        # tiles: eight courses, each waved, its foot standing on the one below
        d = V((0, q * HALF, EAVE - RIDGE)).normalized(); n = V((0, q * -d.z, abs(d.y))); n.normalize(); long = math.hypot(HALF, RIDGE - EAVE) + 0.17; base = V((0, 0, RIDGE + 0.03)); at = lambda x, u, h: V((x, 0, 0)) + base + d * u + n * h
        N = 8; step = long / N; pitch = 0.15; A, B = -0.27, LONG + 0.27; xs = np.linspace(A, B, int(round((B - A) / pitch)) * 8 + 1)
        wave = lambda x: 0.013 * (1 - abs(math.sin(math.pi * (x - A) / pitch)) ** 0.7 * 1.6)
        for c in range(N):
            jog = [r.uniform(-0.0025, 0.0025) for _ in range(60)]; lift = lambda x: jog[int((x - A) / 0.3 + (c % 2) * 0.5)]
            rows = [[at(x, c * step + step * f * 1.06, wave(x) + 0.004 + 0.032 * f + lift(x)) for x in xs] for f in (0.0, 0.5, 0.96, 1.0)] + [[at(x, c * step + step * 1.06, wave(x) + 0.012 + lift(x)) for x in xs]]
            m.sheet(rows, 'tiles', 0, flip=q > 0)
        m.sheet([[at(x, u, -0.012) for x in (A, B)] for u in (0, long)], 'black', 0.004, flip=q > 0)
        for x0, x1 in ((-0.24, -0.2), (LONG + 0.2, LONG + 0.24)): m.slab([at(x0, 0.0, -0.13), at(x0, long, -0.13), at(x0, long, 0.0), at(x0, 0.0, 0.0)], (x1 - x0, 0, 0), 'boards', 0.004)
        for x in (-0.255, LONG + 0.255): m.slab([at(x - 0.03, 0, -0.02), at(x - 0.03, long + 0.02, -0.02), at(x - 0.03, long + 0.02, 0.05), at(x - 0.03, 0, 0.05)], (0.06, 0, 0), 'verge', 0.01)
    n = 14
    for k in range(n): a = -0.32 + k * (LONG + 0.64) / n; m.tube([(a, 0, RIDGE + 0.05), (a + (LONG + 0.64) / n + 0.03, 0, RIDGE + 0.062)], [0.095, 0.105], 'lichen', 18)
    # the window, right of the middle seen from outside: white plastic, one light fixed, the other with a hopper over it
    y0, y1, z0, z1 = -0.64, 0.6, 1.02, 1.97; F = lambda a, b, c, d, x: [(x, b, c), (x, a, c), (x, a, d), (x, b, d)]; mid = -0.02
    share = lambda a, b, c, d, e: (e / (b - a), 1 - e / (b - a), e / (d - c), 1 - e / (d - c))
    m.pane(F(mid, y1, z0, z1, -0.05), share(mid, y1, z0, z1, 0.055), 0.09, 'upvc', 0.006); m.pane(F(y0, mid, z0, 1.6, -0.05), share(y0, mid, z0, 1.6, 0.055), 0.09, 'upvc', 0.006); m.pane(F(y0, mid, 1.6, z1, -0.05), share(y0, mid, 1.6, z1, 0.055), 0.09, 'upvc', 0.006)
    for a, b, c, d in ((mid, y1, z0, z1), (y0, mid, z0, 1.6), (y0, mid, 1.6, z1)): a, b, c, d = a + 0.045, b - 0.045, c + 0.045, d - 0.045; m.pane(F(a, b, c, d, -0.062), share(a, b, c, d, 0.05), 0.05, 'upvc', 0.008, 'glass', 'black')
    m.box((-0.12, 0.0), (y0 - 0.05, y1 + 0.05), (z0 - 0.05, z0 - 0.002), 'upvc', 0.006)
    m.box((-0.075, -0.045), (1.12, 1.44), (2.2, 2.42), 'white', 0.004); m.box((-0.07, -0.05), (-0.36, 0.36), (2.52, 2.55), 'white', 0.003)
    m.tube([(2.4, 1.15, 3.2), (2.4, 1.2, 3.5), (2.42, 1.2, 3.75)], 0.012, 'galv'); m.tube([(2.2, 1.2, 3.72), (2.65, 1.2, 3.74)], 0.008, 'galv')
    for k in range(4): m.tube([(2.24 + k * 0.12, 1.08, 3.73), (2.24 + k * 0.12, 1.32, 3.73)], 0.004, 'galv', 6)
    # the other gable: a pair of windows, a hatch, a lamp; a bin and blocks at its foot, and a chest by the doors
    e = Wall(m, (LONG, 0, 0), (0, 1, 0), (1, 0, 0), 9)
    for u, v in ((-0.72, -0.1), (0.02, 0.66)):
        for z0, z1 in ((1.02, 1.62), (1.62, 1.98)): e.light(u, v, z0, z1, 0.055, 'upvc', off=0.035 if z0 < 1.5 else 0.05, glass='frosted')
        e.plate([(u - 0.03, 0.97), (v + 0.03, 0.97), (v + 0.03, 1.03), (u - 0.03, 1.03)], 0.02, 0.09, 'upvc', 0.006)
    e.plate([(-0.82, 1.0), (0.76, 1.0), (0.76, 2.0), (-0.82, 2.0)], -0.03, -0.004, 'boards', 0); e.plate([(-0.42, 2.58), (0.22, 2.58), (0.22, 3.55), (-0.42, 3.55)], 0.05, 0.072, 'hatch'); [e.plate(p, 0.07, 0.09, 'hatch') for p in ([(-0.45, 2.54), (0.25, 2.54), (0.25, 2.6), (-0.45, 2.6)], [(-0.45, 3.53), (0.25, 3.53), (0.25, 3.59), (-0.45, 3.59)], [(-0.45, 2.58), (-0.39, 2.58), (-0.39, 3.55), (-0.45, 3.55)], [(0.19, 2.58), (0.25, 2.58), (0.25, 3.55), (0.19, 3.55)])]
    m.turned([(0, 0.065), (0.05, 0.065), (0.075, 0.05), (0.085, 0.0)], (LONG + 0.05, 0.62, 3.33), (1, 0, 0), 'white', 20); e.plate([(-1.58, 0.1), (-1.28, 0.1), (-1.28, 2.04), (-1.58, 2.04)], 0.02, 0.045, 'hatch')
    m.box((LONG + 0.1, LONG + 0.55), (-1.75, -0.95), (0.0, 0.52), 'hatch', 0.01); m.box((LONG + 0.07, LONG + 0.58), (-1.79, -0.91), (0.52, 0.56), 'boards', 0.008)
    for y0, y1, z0, z1, x1 in ((0.98, 1.4, 0.0, 0.5, 0.5), (1.18, 1.56, 0.5, 0.78, 0.32), (1.0, 1.12, 0.5, 0.66, 0.3)): m.box((LONG + 0.08, LONG + x1), (y0, y1), (z0, z1), 'dash', 0.02)
    m.box((3.95, 4.85), (HALF + 0.12, HALF + 0.62), (0.05, 0.72), 'teal', 0.02); m.box((3.92, 4.88), (HALF + 0.1, HALF + 0.65), (0.72, 0.78), 'teal', 0.015)
    for x in (4.12, 4.58): m.box((x - 0.07, x + 0.07), (HALF + 0.62, HALF + 0.625), (0.35, 0.6), 'white', 0.001)
    m.turned([(0, 0.055), (0.5, 0.055), (0.5, 0.075), (0.58, 0.075), (0.6, 0.0)], (2.9, 1.35, 2.85), (0, 0, 1), 'grey', 18)
    return m.done({'boards': L.boards, 'dash': L.dash, 'tiles': L.tiles, 'frosted': L.frosted, 'door': L.grey, 'grey': L.grey, 'teal': L.gloss((0.02, 0.2, 0.18)), 'hatch': L.hatch, 'lichen': L.lichen, 'verge': L.verge, 'upvc': L.upvc, 'glass': L.glass, 'white': L.white, 'black': L.black, 'galv': L.galv, 'concrete': L.concrete})
if __name__ == '__main__':
    o = make()
    if 'look' in sys.argv: [picture(o, f'/tmp/s/hut{i}.png', eye, (2.8, 0, 1.9), 40) for i, eye in enumerate(((-5, -11, 4.5), (15, 8, 3.5), (-10, 5, 4.5)))]
    else: bake(o, int(os.environ.get('SIZE', 4096)))
