# The hut behind the boat sheds: tarred boards between dashed white piers, a ribbed brown roof with lichen along its ridge. x runs from the
# gable with the window to the back; the ground is 0. Size from the laser survey, everything else from the photograph off Cruthers Hill; the back is judged.
import random
from kit import *
import looks as L
LONG, HALF, EAVE, RIDGE, BASE = 5.64, 2.1, 2.25, 4.3, -0.6
def make():
    m, r = Model('hut'), random.Random(4); slope = (RIDGE - EAVE) / HALF; top = lambda y: RIDGE - abs(y) * slope
    m.box((-0.02, LONG + 0.02), (-HALF - 0.03, HALF + 0.03), (BASE, 0.12), 'concrete', 0.02)
    m.box((0.1, LONG - 0.1), (-HALF + 0.12, HALF - 0.12), (0, EAVE), 'black', 0)
    for x0, s in ((0.0, -1), (LONG, 1)):  # the gables: boards from the floor to a rail, and others lapped over them up to the roof
        for lo, hi, off in ((0.1, 2.08, 0.0), (2.02, None, 0.028)):
            y = -HALF + 0.02
            while y < HALF - 0.03:
                w = 0.142 + r.uniform(-0.006, 0.006); a, b = y + 0.004, min(y + w - 0.004, HALF - 0.02); y += w; out = off + r.uniform(0, 0.007); holed = s < 0 and lo < 1 and b > -0.62 and a < 0.6
                spans = [(lo, 1.02), (1.98, hi)] if holed else [(lo, hi)]
                for z0, z1 in spans:
                    f = lambda q: (x0 + s * out, q); ta, tb = (z1, z1) if z1 else (top(a) - 0.02, top(b) - 0.02); z0 += r.uniform(-0.008, 0.008)
                    if min(ta, tb) - z0 < 0.03: continue
                    line = [(x0 + s * out, a, z0), (x0 + s * out, b, z0), (x0 + s * out, b, tb), (x0 + s * out, a, ta)]
                    if a < 0 < b and not z1: line.insert(3, (x0 + s * out, 0, RIDGE - 0.02))
                    m.slab(line, (s * 0.022, 0, 0), 'boards', 0.003)
        for q in (-1, 1): m.box(sorted((x0 - s * 0.35, x0 + s * 0.07)), sorted((q * (HALF - 0.53), q * (HALF + 0.05))), (BASE, EAVE - 0.03 + 0.0), 'dash', 0.015)
    for q in (-1, 1):  # the long sides: boards set back between piers
        x = 0.35
        while x < LONG - 0.36: w = 0.14; m.box((x + 0.003, min(x + w - 0.003, LONG - 0.35)), sorted((q * (HALF - 0.14), q * (HALF - 0.115 + r.uniform(0, 0.006)))), (0.1, EAVE - 0.02), 'boards', 0.003); x += w
        for k in range(1, 5): c = k * LONG / 5; m.box((c - 0.2, c + 0.2), sorted((q * (HALF - 0.2), q * (HALF + 0.04))), (BASE, EAVE - 0.04), 'dash', 0.015)
        m.box((-0.22, LONG + 0.22), sorted((q * (HALF + 0.05), q * (HALF + 0.085))), (EAVE - 0.17, EAVE - 0.0), 'white', 0.004)
        d = V((0, q * HALF, EAVE - RIDGE)).normalized(); n = V((0, q * -d.z, abs(d.y))); n.normalize(); long = math.hypot(HALF, RIDGE - EAVE) + 0.2; base = V((0, 0, RIDGE + 0.03)); at = lambda x, u, h: V((x, 0, 0)) + base + d * u + n * h
        rows = []; ribs = 7; xs = []
        for k in range(ribs + 1):
            c = -0.26 + k * (LONG + 0.52) / ribs
            for o, h in ((-0.028, 0), (-0.017, 0.03), (0.017, 0.03), (0.028, 0)): xs.append((min(max(c + o, -0.27), LONG + 0.27), h))
        for u in np.linspace(0, long, 40): rows.append([at(x, u, h + 0.004 * math.sin(u * 5 + x * 1.7) + (0.012 if u > long * 0.52 else 0.024)) for x, h in xs])
        m.sheet(rows, 'felt', 0.008, smooth=False, flip=q < 0)
        for x0, x1 in ((-0.24, -0.2), (LONG + 0.2, LONG + 0.24)): m.slab([at(x0, 0.0, -0.13), at(x0, long, -0.13), at(x0, long, 0.0), at(x0, 0.0, 0.0)], (x1 - x0, 0, 0), 'boards', 0.004)
        for x in (-0.25, LONG + 0.25): m.slab([at(x - 0.05, 0, 0.0), at(x - 0.05, long + 0.02, 0.0), at(x - 0.05, long + 0.02, 0.055), at(x - 0.05, 0, 0.055)], (0.1, 0, 0), 'verge', 0.012)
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
    m.tube([(LONG * 0.5, HALF + 0.12, EAVE - 0.06), (LONG * 0.5, HALF + 0.12, 0.05)], 0.034, 'black')
    return m.done({'boards': L.boards, 'dash': L.dash, 'felt': L.felt, 'lichen': L.lichen, 'verge': L.verge, 'upvc': L.upvc, 'glass': L.glass, 'white': L.white, 'black': L.black, 'galv': L.galv, 'concrete': L.concrete})
if __name__ == '__main__':
    o = make()
    if 'look' in sys.argv: picture(o, '/tmp/s/hut.png', (-11, 7, 5.5), (2, 0, 1.9), 55)
    else: bake(o, int(os.environ.get('SIZE', 4096)))
