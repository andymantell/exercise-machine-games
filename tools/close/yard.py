# What stands about the boats at Par Beach: the white boat with a grey hood, the blue one under its sheet, the red cradle, the grey cart and an empty trailer.
# x runs from the stern (or the back) to the bow (or the towing end), the ground is 0. From the same photograph as the rest; undersides and far sides are judged.
from kit import *
from boats import Hull, light_trailer, outboard
import looks as L

def white():  # a cathedral hull: two sponsons and a keel between, square across the bow
    m = Model('white'); K = 0.5; m.at = Matrix.Translation((0, 0, K)); LEN = 4.4
    half = lambda t: 0.93 * (0.95 + 0.05 * min(1, t / 0.3)) * (1 - 0.3 * max(0, (t - 0.55) / 0.45) ** 2.6); lift = lambda t: 0.4 * max(0, (t - 0.6) / 0.4) ** 1.8; top = lambda t: 0.72 + 0.12 * t * t
    prof = [(0.0, 0.05), (0.12, 0.1), (0.26, 0.24), (0.4, 0.31), (0.52, 0.27), (0.62, 0.1), (0.7, 0.01), (0.78, 0.03), (0.86, 0.13), (0.93, 0.33), (0.97, 0.36), (0.985, 0.62), (1.0, 1.0)]
    side = lambda t: [(s * half(t), (lambda z: z * top(t) + lift(t) * (1 - z) * (1.0 if s > 0.15 else 1.15))(z)) for s, z in prof]
    def ring(t): x = t * LEN + 0.16 * max(0, (t - 0.8) / 0.2) ** 2; q = side(t); return [(x + 0.1 * (z / top(t)) * max(0, t - 0.7) / 0.3, -y, z) for y, z in q[::-1]] + [(x + 0.1 * (z / top(t)) * max(0, t - 0.7) / 0.3, y, z) for y, z in q[1:]]
    ts = np.linspace(0, 1, 50); m.sheet([ring(t) for t in ts], 'gel', flip=True); m.slab(ring(1.0), (0.012, 0, 0), 'gel', 0); m.slab(ring(0.0)[::-1], (0.03, 0, 0), 'gel', 0)
    # deck with a well: side decks, foredeck, the liner down to a floor
    w0, w1 = 0.1, 2.75; well = lambda t: half(t) - 0.19
    for q in (1, -1):
        m.sheet([[(x, q * (half(x / LEN) - 0.005), top(x / LEN) + 0.002), (x, q * (half(x / LEN) - 0.06), top(x / LEN) + 0.035), (x, q * well(x / LEN), top(x / LEN) + 0.035), (x, q * (well(x / LEN) - 0.02), top(x / LEN) + 0.015), (x, q * (well(x / LEN) - 0.05), 0.24)] for x in np.linspace(0.02, w1, 24)], 'gel', flip=q > 0)
        m.tube([(ring(t)[0][0], q * (half(t) + 0.008), top(t) - 0.015) for t in np.linspace(0, 1, 40)], 0.021, 'navy', 8); m.tube([(x, q * (half(x / LEN) - 0.13), top(x / LEN) + z) for x, z in ((1.6, 0.03), (1.62, 0.12), (1.7, 0.16), (2.3, 0.17), (2.4, 0.13), (2.42, 0.03))], 0.012, 'steel', 8)
        m.tube([(0.12, q * 0.5, 0.75), (0.1, q * 0.5, 1.0), (0.1, q * 0.8, 1.0), (0.12, q * 0.82, 0.75)], 0.012, 'steel', 8)
    m.sheet([[(x, half(min(1, x / LEN)) * w * 0.998, top(min(1, x / LEN)) + 0.002 + 0.04 * (1 - w ** 8) * min(1, (LEN + 0.26 - x) / 0.35)) for w in np.linspace(-1, 1, 33)] for x in list(np.linspace(w1, LEN, 14)) + [LEN + 0.12, LEN + 0.2, LEN + 0.262]], 'gel'); m.sheet([[(w1, well(w1 / LEN) * w, z) for w in np.linspace(-1, 1, 5)] for z in (0.24, top(w1 / LEN) + 0.04)], 'gel')
    m.sheet([[(x, well(x / LEN) * w, 0.25) for w in (-1, 0, 1)] for x in np.linspace(0.04, w1, 8)], 'floor'); m.box((0.02, 0.4), (-0.7, 0.7), (0.24, 0.5), 'gel', 0.02); m.box((1.0, 1.35), (-0.68, 0.68), (0.25, 0.52), 'gel', 0.03)
    m.box((0.55, 0.95), (0.3, 0.62), (0.26, 0.45), 'orange', 0.05); m.box((0.6, 0.98), (0.0, 0.26), (0.26, 0.42), 'orange', 0.05); m.box((3.3, 4.15), (-0.45, 0.45), (0.835, 0.862), 'gel', 0.01)
    for y in (-0.42, 0.42): m.box((3.0, 3.12), (y - 0.02, y + 0.02), (0.83, 0.87), 'steel', 0.006)
    # the hood, five flat sides of grey canvas over a frame
    a, b, c, d = 2.95, 2.45, 1.35, 1.0; lo, hi = 0.82, 1.22; B = [(a, 0.6, lo + 0.02), (a, -0.6, lo + 0.02), (b, -0.36, hi), (b, 0.36, hi)]
    def flap(p, n=12): m.sheet([[tuple(V(p[0]).lerp(V(p[1]), u).lerp(V(p[3]).lerp(V(p[2]), u), v) - V((0, 0, 0.03 * math.sin(u * math.pi) * math.sin(v * math.pi)))) for u in np.linspace(0, 1, n)] for v in np.linspace(0, 1, n)], 'hood', 0.004)
    flap(B); flap([B[3], B[2], (c, -0.4, hi - 0.04), (c, 0.4, hi - 0.04)])
    for q in (1, -1): flap([(a, q * 0.6, lo + 0.02), (b, q * 0.36, hi), (c, q * 0.4, hi - 0.04), (d, q * 0.72, lo - 0.03)]); m.tube([(c, q * 0.4, hi - 0.045), (d + 0.1, q * 0.72, lo - 0.03)], 0.011, 'steel', 8)
    m.tube([(c, -0.4, hi - 0.045), (c, 0.4, hi - 0.045)], 0.011, 'steel', 8)
    m.at = Matrix.Translation((-0.04, -0.2, K + 0.72)) @ Matrix.Rotation(math.radians(24), 4, 'Y') @ Matrix.Scale(1.0, 4); outboard(m); m.at = Matrix.Translation((-0.03, 0.45, K + 0.7)) @ Matrix.Rotation(math.radians(30), 4, 'Y') @ Matrix.Scale(0.7, 4); outboard(m)
    light_trailer(m)
    return m.done({'gel': L.gloss((0.7, 0.71, 0.69), 0.35, 0.15, 0.12, rough=0.22), 'navy': L.gloss((0.02, 0.03, 0.07)), 'floor': L.inside((0.45, 0.45, 0.42)), 'orange': L.gloss((0.6, 0.09, 0.02), rough=0.5), 'hood': L.cloth((0.085, 0.13, 0.13)), 'steel': L.steel, 'cowl': L.cowl, 'black': L.black, 'galv': L.galv, 'timber': L.timber, 'rubber': L.rubber})

def covered():  # an open boat under a blue sheet, roped down
    m = Model('covered'); K = 0.48; h = Hull(4.2, 1.6, 0.85, (0.6, 0.55, 0.74), 0.1, 0.4, 2.4, 0.6); m.at = Matrix.Translation((0, 0, K)); ts = np.linspace(0, 1, 60)
    for q in (1, -1):
        m.sheet([[(lambda p: (p.x, p.y * q, p.z))(h.at(t, v)) for v in np.linspace(0, 1, 28)] for t in ts], 'hull', flip=q > 0)
        rows = []
        for t in np.linspace(-0.012, 1.0, 120):
            p = h.at(min(max(t, 0), 0.995), 1); x = t * 4.24; ridge = 0.2 + 0.05 * math.sin(t * 7 + 1) - 0.12 * max(0, (t - 0.8) / 0.2); fold = lambda s: 0.016 * math.sin(x * 9 + 2.6 * math.sin(x * 2.1 + q)) * s + 0.01 * math.sin(x * 23 + q) * s; w = p.y + 0.03; line = []
            for k in range(12): s = k / 11; line.append((p.x + (t * 0.03), q * w * s, p.z + 0.03 + ridge * (1 - s) ** 1.15 * (1 - 0.15 * math.sin(s * math.pi)) + fold(s * 0.7)))
            drop = 0.24 + 0.05 * math.sin(x * 3.1 + q) + 0.02 * math.sin(x * 11)
            for k in range(1, 8): s = k / 7; e = h.at(min(max(t, 0), 0.995), max(0.4, 1 - s * 0.35)); line.append((p.x, q * (e.y + 0.035 + fold(1) * 1.4 * s), p.z + 0.02 - drop * s))
            rows.append(line)
        m.sheet(rows, 'sheet', 0.004, flip=q < 0)
    for x in (0.55, 1.6, 2.7, 3.5):
        t = x / 4.24; p = h.at(t, 1); path = [(x, 0, p.z + 0.265 + 0.05 * math.sin(t * 7 + 1))] ; over = [(x, q * (p.y * s + (0.075 if s == 1 else 0)), z) for q, s, z in ((-1, 0.5, p.z - 0.55), (-1, 1, p.z - 0.18), (-1, 1, p.z + 0.03), (-1, 0.5, p.z + 0.17))]; m.tube(over + path + [(a, -b, c) for a, b, c in over[::-1]], 0.008, 'cord', 6)
    m.slab([(0, -0.02, 0.02), (0, -0.02, -0.06), (3.2, -0.02, -0.06), (3.75, -0.02, 0.06), (3.9, -0.02, 0.3), (3.7, -0.02, 0.2), (3.0, -0.02, 0.03)], (0, 0.04, 0), 'hull', 0.006); m.slab([(0, y, z) for y, z in [(p.y, p.z) for p in (h.at(0, k / 20) for k in range(21))] + [(-p.y, p.z) for p in (h.at(0, k / 20) for k in range(20, 0, -1))]], (0.03, 0, 0), 'hull', 0)
    light_trailer(m)
    return m.done({'hull': L.gloss((0.03, 0.12, 0.3), 0.4, 0.4, 0.4), 'sheet': L.cloth((0.012, 0.11, 0.42)), 'cord': L.inside((0.5, 0.5, 0.46)), 'galv': L.rust, 'timber': L.timber, 'rubber': L.rubber})

def cradle():  # the long red frame a gig-sized boat is moved on
    m = Model('cradle'); z = 0.46; W = 1.08; R = 'red'
    for q in (1, -1):
        m.beam((0, q * W, z), (5.1, q * W, z), 0.1, 0.18, R); m.beam((5.08, q * W, z), (7.3, q * 0.06, z), 0.1, 0.16, R)
        for x, up in ((0.15, 1.05), (1.9, 0.95), (3.4, 0.9), (4.9, 1.0)): m.tube([(x, q * (W + 0.02), z), (x, q * (W + 0.02), z + up)], 0.03, R, 12); m.box((x - 0.07, x + 0.07), sorted((q * (W - 0.06), q * (W + 0.1))), (z + 0.09, z + 0.11), R, 0.004)
        for x in (1.35, 2.75): m.tyre((x, q * (W - 0.32), 0.33), 0.33, 0.19, rim='rust')
        m.beam((6.35, q * 0.42, z + 0.05), (6.6, q * 0.03, z + 0.95), 0.06, 0.06, R)
    for x in (0.05, 1.1, 2.1, 3.1, 4.1, 5.05): m.beam((x, -W, z - 0.01), (x, W, z - 0.01), 0.09, 0.15, R)
    m.beam((1.35, -0.95, 0.33), (1.35, 0.95, 0.33), 0.07, 0.07, 'rust'); m.beam((2.75, -0.95, 0.33), (2.75, 0.95, 0.33), 0.07, 0.07, 'rust'); m.beam((6.6, 0, z - 0.4), (6.6, 0, z + 1.35), 0.08, 0.08, R); m.turned([(-0.03, 0.08), (0.03, 0.08)], (7.42, 0, z), (0, 0, 1), R, 16)
    m.tube([(0.0, W + 0.06, z + 1.0), (2.3, W + 0.05, z + 0.93), (3.6, W + 0.06, z + 0.88)], 0.032, 'pale', 12); m.tube([(3.2, W + 0.05, z + 0.93), (5.4, W + 0.03, z + 1.0)], 0.032, 'pale', 12)
    m.beam((0.3, -1.6, z + 0.2), (3.6, -0.9, z + 0.13), 0.1, 0.05, 'zinc'); m.tube([(6.5 + 0.13 * math.cos(a), 0.14 * math.sin(a), z + 0.12 + a * 0.004) for a in np.linspace(0, 25, 150)], 0.011, 'rope', 6)
    return m.done({'red': L.redoxide, 'rust': L.rust, 'pale': L.inside((0.3, 0.42, 0.5)), 'zinc': L.zinc, 'rubber': L.rubber, 'rope': L.inside((0.42, 0.33, 0.2))})

def cart():  # a small box trailer of pressed zinc
    m = Model('cart'); x1, w, z0, z1 = 1.95, 0.56, 0.46, 0.84
    for q in (1, -1):
        m.box((0, x1), sorted((q * w, q * (w - 0.02))), (z0, z1), 'zinc', 0.003); m.box((-0.015, x1 + 0.015), sorted((q * (w + 0.018), q * (w - 0.035))), (z1 - 0.01, z1 + 0.02), 'zinc', 0.006); m.box((-0.01, x1 + 0.01), sorted((q * (w + 0.012), q * w)), (z0 - 0.02, z0 + 0.04), 'zinc', 0.004)
        for x in np.linspace(0.06, x1 - 0.06, 6): m.box((x - 0.02, x + 0.02), sorted((q * (w + 0.014), q * w)), (z0, z1), 'zinc', 0.004)
        m.tyre((0.85, q * 0.7, 0.26), 0.26, 0.15, rim='rust'); arc = [(0.85 + 0.33 * math.cos(a), 0.26 + 0.33 * math.sin(a)) for a in np.linspace(0.15, 3.0, 16)]; m.sheet([[(x, q * 0.6, z), (x, q * 0.8, z)] for x, z in arc], 'black', 0.006)
        m.beam((x1 - 0.3, q * 0.45, z0 - 0.04), (3.05, q * 0.03, 0.42), 0.05, 0.05, 'galv')
    for x in (0.0, x1 - 0.02): m.box((x, x + 0.02), (-w, w), (z0, z1), 'zinc', 0.003); m.box((x - 0.012, x + 0.032), (-w - 0.01, w + 0.01), (z1 - 0.01, z1 + 0.02), 'zinc', 0.006)
    m.box((0, x1), (-w, w), (z0, z0 + 0.012), 'timber', 0); m.box((-0.03, -0.012), (-0.48, 0.48), (0.4, 0.47), 'black', 0.004); m.beam((0.85, -0.62, 0.32), (0.85, 0.62, 0.32), 0.05, 0.05, 'galv')
    for y in (-0.45, 0.45): m.box((-0.045, -0.02), (y - 0.06, y + 0.06), (0.41, 0.465), 'red', 0.006)
    m.turned([(-0.1, 0.03), (0.06, 0.04), (0.12, 0.02)], (3.1, 0, 0.42), (1, 0, 0), 'galv', 14); m.tube([(2.75, 0.09, 0.62), (2.75, 0.09, 0.1)], 0.022, 'galv'); m.tyre((2.75, 0.09, 0.09), 0.09, 0.05, rim='galv')
    return m.done({'zinc': L.zinc, 'galv': L.galv, 'rust': L.rust, 'black': L.black, 'timber': L.timber, 'rubber': L.rubber, 'red': L.gloss((0.4, 0.01, 0.01))})

def inflatable(name='inflatable', k=1.0, tube=(0.75, 0.5, 0.01), shade=0.2):  # flat on the ground, with its motor tipped up; the yellow one is small, k draws it out longer
    m = Model(name); r = 0.2; side = [(-0.32, 0.56), (-0.2, 0.56), (0.0, 0.56), (0.6, 0.57), (1.2, 0.56), (1.65, 0.5), (2.0, 0.38), (2.22, 0.2), (2.3, 0.0)]
    pts = [V((x * k, y, r + 0.02 + 0.13 * max(0, (x - 1.3) / 1.0) ** 2)) for x, y in side]; path = pts + [V((p.x, -p.y, p.z)) for p in pts[-2::-1]]; fine = []
    for i in range(len(path) - 1):
        a, b, c, d = path[max(0, i - 1)], path[i], path[i + 1], path[min(len(path) - 1, i + 2)]
        for h in range(6): t = h / 6; fine.append(0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    fine.append(path[-1]); n = len(fine); m.tube(fine, [r * min(1, 0.12 + 0.95 * math.sqrt(min(1, min(i, n - 1 - i) / 6))) for i in range(n)], 'yellow', 28)
    m.tube([p + V((0, 0, r * 0.75)) + V((-(0) , math.copysign(r * 0.72, p.y) if abs(p.y) > 0.05 else 0, 0)) for p in fine[8:-8]], 0.017, 'black', 8)
    inner = lambda x: 0.5 if x < 1.2 else max(0.03, 0.5 * (1 - ((x - 1.2) / 1.0) ** 2) ** 0.5 if x < 2.2 else 0.03)
    m.sheet([[(x * k, inner(x) * w, 0.1 + 0.06 * abs(w) ** 2 + 0.1 * max(0, x - 1.4) ** 2) for w in np.linspace(-1, 1, 13)] for x in np.linspace(0.02, 2.15, 30)], 'floor', 0.01)
    m.box((-0.02, 0.02), (-0.45, 0.45), (0.06, 0.5), 'timber', 0.006); m.box((0.8 * k - 0.05, 0.8 * k + 0.18), (-0.62, 0.62), (0.4, 0.425), 'timber', 0.008)
    for q in (1, -1):
        for x in (0.35, 1.25): m.box((x * k - 0.09, x * k + 0.09), sorted((q * 0.7, q * 0.772)), (0.2, 0.3), 'black', 0.01)
        m.tube([(-0.1, q * 0.5, 0.42), (0.9, q * 0.46, 0.45)], 0.018, 'timber', 10); m.box((0.85, 1.35), sorted((q * 0.4, q * 0.53)), (0.445, 0.46), 'timber', 0.006)
    m.at = Matrix.Translation((-0.05, 0, 0.5)) @ Matrix.Rotation(math.radians(58), 4, 'Y') @ Matrix.Scale(0.62, 4); outboard(m)
    return m.done({'yellow': L.gloss(tube, 0.3, shade, 0.05, rough=0.42), 'floor': L.inside((0.03, 0.03, 0.032)), 'black': L.black, 'timber': L.timber, 'cowl': L.cowl, 'steel': L.steel})

def tender(): return inflatable('tender', 1.3, (0.40, 0.41, 0.41))  # the usual grey one, 3 m: nine of them on Town Beach

def trailer(): m = Model('trailer'); light_trailer(m); return m.done({'galv': L.galv, 'timber': L.timber, 'rubber': L.rubber})

if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = globals()[name]()
        if 'look' in sys.argv: picture(o, f'/tmp/s/{name}.png', (9.5, 5.5, 5), (2 if name != 'cradle' else 3.6, 0, 0.6), 60 if name != 'cradle' else 45, 900, 600)
        else: bake(o, int(os.environ.get('SIZE', 2048)))
