# A moulded plastic kayak of the kind one sits on, as hired from the yard: seat, foot wells and a well for luggage sunk into its deck. Baked in white, and
# coloured where it is placed (close.js). x from the stern to the bow, its keel at 0. Shape and size judged from the photograph off Cruthers Hill.
from kit import *
import looks as L
LONG, HALF = 3.4, 0.38
step = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (v - a) / (b - a))))
def pit(x, y, x0, x1, half, deep, soft=0.09): return deep * step(x, x0, x0 + soft) * step(-x, -x1, -x1 + soft) * step(-abs(y), -half, -half + soft * 0.7)
def half(x): t = 2 * x / LONG - 1; return HALF * max(0.0, 1 - abs(t) ** 2.6) ** 0.72 + 0.012
def rim(x): t = 2 * x / LONG - 1; return 0.25 + 0.1 * abs(t) ** 2.6 + 0.03 * max(0, t)
def keel(x): t = 2 * x / LONG - 1; return 0.15 * abs(t) ** 3.4
def deck(x, y):
    b = half(x); z = rim(x) + 0.045 * (1 - (y / b) ** 2) - 0.012 * step(abs(y / b), 0.86, 0.93)
    z -= pit(x, y, 1.05, 1.62, 0.23, 0.15) + pit(x, y, 0.32, 0.92, 0.2 * min(1, b / 0.3), 0.11) + pit(x, y, 1.6, 2.62, 0.25, 0.1, 0.12) * (1 - 0.75 * step(-abs(y), -0.075, -0.045))
    for k in range(4): z += 0.02 * step(-abs(x - 1.98 - 0.16 * k), -0.035, -0.012) * step(abs(y), 0.09, 0.12) * step(-abs(y), -0.2, -0.17)
    return z - 0.012 * step(-abs(math.hypot((x - 2.86) / 1.0, y) - 0.1), -0.02, -0.006)
def make():
    m = Model('kayak'); xs = [LONG * (0.5 - 0.5 * math.cos(math.pi * i / 90)) * 0.5 + LONG * i / 90 * 0.5 for i in range(91)]; rows = []
    for x in xs:
        b, r, k = half(x), rim(x), keel(x); n = 34; ring = [(x, b * (2 * j / n - 1), deck(x, b * (2 * j / n - 1))) for j in range(n + 1)]
        for j in range(1, 20): a = math.pi * j / 20; y = b * math.cos(a) * (1 + 0.04 * math.sin(2 * a) ** 2); s = math.sin(a) ** 0.62; ring.append((x, y, r - (r - k) * s + 0.028 * math.exp(-((abs(y) - b * 0.5) / (0.05 + b * 0.05)) ** 2) * s * step(b, 0.1, 0.3)))
        rows.append(ring + [ring[0]])
    m.sheet(rows, 'shell', smooth=True)
    m.tube([(x, half(x) + 0.004, rim(x) - 0.004) for x in xs[1:-1]] + [(x, -half(x) - 0.004, rim(x) - 0.004) for x in xs[-2:0:-1]] + [(xs[1], half(xs[1]) + 0.004, rim(xs[1]) - 0.004)], 0.011, 'shell', 8)
    for q in (-1, 1):
        m.tube([(1.5, q * 0.355, rim(1.5) + 0.02), (1.53, q * 0.385, rim(1.5) + 0.055), (1.66, q * 0.385, rim(1.6) + 0.055), (1.69, q * 0.355, rim(1.7) + 0.02)], 0.011, 'black', 8)
        m.tube([(1.1, q * 0.18, deck(1.0, 0.18) + 0.03), (0.92, q * 0.3, deck(0.9, 0.3) + 0.012)], 0.008, 'web', 6)
    rows = [[(1.02 - 0.09 * v + 0.07 * (1 - (u * 2 - 1) ** 2) * -1, 0.24 * (u * 2 - 1), deck(1.2, 0) + 0.02 + 0.3 * v - 0.05 * v * (u * 2 - 1) ** 2) for u in np.linspace(0, 1, 14)] for v in np.linspace(0, 1, 8)]; m.sheet(rows, 'web', 0.028)
    m.sheet([[(1.1 + 0.4 * v, 0.2 * (u * 2 - 1), deck(1.1 + 0.4 * v, 0.2 * (u * 2 - 1)) + 0.02) for u in np.linspace(0, 1, 10)] for v in np.linspace(0, 1, 8)], 'web', 0.016, flip=False)
    c = [(0.36, 0.17), (0.86, -0.19), (0.86, 0.19), (0.36, -0.17)]; m.tube([(x, y, deck(x, math.copysign(half(x) * 0.7, y)) + 0.014) for x, y in c + c[:1]], 0.005, 'black', 6)
    for x, s in ((0.1, -1), (LONG - 0.1, 1)): m.tube([(x, 0, deck(x, 0) + 0.0), (x + s * 0.05, 0, deck(x, 0) + 0.05), (x + s * 0.12, 0, deck(x, 0) + 0.02)], 0.007, 'black', 6); m.tube([(x + s * 0.12, -0.05, deck(x, 0) + 0.02), (x + s * 0.12, 0.05, deck(x, 0) + 0.02)], 0.012, 'black', 8)
    return m.done({'shell': L.plastic, 'black': L.black, 'web': L.webbing})
if __name__ == '__main__':
    o = make()
    if 'look' in sys.argv: picture(o, '/tmp/s/kayak.png', (4.6, -2.4, 1.7), (1.7, 0, 0.15), 50)
    else: bake(o, int(os.environ.get('SIZE', 2048)))
