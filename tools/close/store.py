# Dinghies laid up on the grass at St Martin's campsite, beside the toilet block, from a photograph of about 2010: python store.py NAME [look]. Aft is x = 0, the bow is
# towards x. Paint in pure green takes the colour given where each is placed (close.js, `dye`).
import random
from boats import *
DYE = (0.0, 0.7, 0.0)
off = lambda p, q=1: (p.x, p.y * q, p.z)

def jockey(m, h, K, axle, long, wheel='redhub', r=0.21, track=0.7):  # a launching trolley: two wheels under the boat's middle, a tube forward to a crossed handle
    z = r + 0.02
    m.tube([(axle, 0.08 - track, z), (axle, track - 0.08, z)], 0.021, 'galv', 12); m.tube([(axle, 0, z), (long * 0.72, 0, z + 0.03), (long + 0.02, 0, z - 0.02)], 0.021, 'galv', 12)
    for q in (1, -1):
        m.tyre((axle, q * track, r), r, 0.1, rim=wheel); m.tube([(axle, q * 0.5, z), (long * 0.6, q * 0.05, z + 0.02)], 0.017, 'galv', 10); p = h.at(axle / h.L, 0.42); m.beam((axle - 0.16, q * p.y, p.z + K - 0.045), (axle + 0.16, q * p.y, p.z + K - 0.045), 0.07, 0.05, 'rubber', (0, -q * 0.5, 0.8)); m.tube([(axle, q * p.y, z), (axle, q * p.y, p.z + K - 0.06)], 0.017, 'galv', 10)
    m.tube([(long + 0.02, 0, z - 0.02), (long + 0.0, 0, 0.0)], 0.019, 'galv', 10); m.tube([(long + 0.02, 0, z - 0.02), (long + 0.1, 0, z + 0.44)], 0.02, 'galv', 12); m.tube([(long + 0.1, -0.26, z + 0.44), (long + 0.1, 0.26, z + 0.44)], 0.019, 'galv', 12)
    for q in (1, -1): m.tube([(long + 0.1, q * 0.15, z + 0.44), (long + 0.1, q * 0.28, z + 0.44)], 0.024, 'grip', 12)

def cloaked():  # a racing dinghy on its trolley under a fitted cover, a shock cord round its hem and folds where it is loose
    m = Model('cloaked'); K = 0.36; h = Hull(4.3, 1.5, 0.9, (0.46, 0.45, 0.6), 0.12, 0.28, 2.3, 0.55); m.at = Matrix.Translation((0, 0, K)); r = random.Random(5); ph = [r.uniform(0, 6) for _ in range(8)]
    skin(m, h, 'white', 'white', 0.02, n=48); m.slab([(-0.004, *(p.y * q, p.z)) for q, ks in ((1, range(19)), (-1, range(18, -1, -1))) for p in [h.at(0, k / 18) for k in ks]][1:-1], (0.03, 0, 0), 'white', 0.004)
    ts = np.linspace(-0.012, 1.004, 150)
    for q in (1, -1):
        rows = []
        for t in ts:
            u = min(max(t, 0), 0.995); p = h.at(u, 1); x = t * h.L; ridge = 0.19 + 0.05 * math.exp(-((x - 2.9) / 0.35) ** 2) - 0.13 * max(0, (t - 0.72) / 0.28) - 0.05 * max(0, 0.15 - t) / 0.15; w = p.y + 0.025
            fold = lambda s: s * (0.012 * math.sin(x * 11 + 2.2 * math.sin(x * 2.3 + ph[0] + q) + s * 3) + 0.006 * math.sin(x * 29 + ph[1] * q + s * 5)); sag = 0.05 * math.sin(math.pi * 0.5) * (0.6 + 0.4 * math.sin(x * 1.9 + ph[2]))
            line = [(x, q * w * s, p.z + 0.02 + ridge * (1 - s) ** 1.05 - sag * math.sin(math.pi * s) * 0.8 + fold(min(1, s * 1.6))) for s in np.linspace(0, 1, 16)]; drop = 0.25 + 0.03 * math.sin(x * 2.7 + ph[3]) + 0.015 * math.sin(x * 9 + ph[4] * q)
            for k in range(1, 10): s = k / 9; e = h.at(u, max(0.3, 1 - s * 0.42)); line.append((x + (0.012 if t > 1 else -0.012 if t < 0 else 0), q * (e.y + 0.028 + 0.9 * fold(1) + 0.012 * s), p.z + 0.01 - drop * s))
            rows.append(line)
        m.sheet(rows, 'cover', 0.004, flip=q < 0); hem = [V(l[-1]) + V((0, q * 0.004, 0)) for l in rows]; m.tube(hem[::2], 0.007, 'cord', 6)
        for a in (0.9, 2.1, 3.2): i = int(a / h.L * 149); m.tube([rows[i][-1], (a, q * 0.42, 0.06), (a, 0, -0.03)], 0.005, 'cord', 5)
    for k, i in enumerate((0, -1)): m.slab([(ts[i] * h.L, y, z) for y, z in [(p[1], p[2]) for p in rows[i]] + [(-p[1], p[2]) for p in rows[i][::-1]]], (0.004 if k else -0.004, 0, 0), 'cover', 0)
    m.at = Matrix(); jockey(m, h, K, 1.7, 4.3, 'galv')
    return m.done({'cover': L.cloth(DYE), 'cord': L.black, 'white': L.white, 'galv': L.galv, 'rubber': L.rubber, 'grip': L.black})

def upturned():  # a dinghy lying keel up on two old timbers
    m = Model('upturned'); h = Hull(3.9, 1.5, 0.92, (0.45, 0.44, 0.56), 0.12, 0.3, 2.3, 0.56); K = 0.66; m.at = Matrix.Translation((0, 0, K)) @ Matrix.Rotation(math.pi, 4, 'X')
    skin(m, h, 'paint', 'inside', 0.02, n=60); transom(m, h, 'paint', 'inside', 0.03)
    for q in (1, -1): rail(m, h, 0.017, 'rail', q, dz=-0.004, out=0.012); m.tube([off(h.at(t, 0.36, 0.012), q) for t in np.linspace(0.04, 0.62, 30)], 0.011, 'paint', 8)
    m.tube([(h.at(1, v).x - 0.006, 0, h.at(1, v).z) for v in np.linspace(0, 1, 24)], 0.02, 'paint', 10)
    m.slab([(0.0, -0.014, 0.0), (2.9, -0.014, 0.0), (3.3, -0.014, 0.03), (3.55, -0.014, 0.1), (3.5, -0.014, 0.13), (0.0, -0.014, 0.03)], (0, 0.028, 0), 'paint', 0.006); m.box((1.5, 2.45), (-0.009, 0.009), (-0.004, 0.02), 'slot', 0.002)
    for x, y in ((0.02, 0.35), (0.02, -0.35)): m.turned([(0, 0.03), (0.02, 0.03), (0.024, 0.02)], (-0.004, y, 0.22), (-1, 0, 0), 'slot', 14)
    m.at = Matrix()
    for x, a in ((0.55, 0.06), (2.9, -0.05)): m.beam((x - a, -0.95, 0.1), (x + a, 0.95, 0.12), 0.13, 0.17, 'timber')
    return m.done({'paint': L.gloss(DYE, 0.3, 0.12, 0.25, (0.5, 0.48, 0.42), 0.32), 'inside': L.inside((0.5, 0.5, 0.47)), 'rail': L.timber, 'slot': L.black, 'timber': L.timber})

def rowdinghy():  # a white moulded dinghy with three thwarts and fenders along its sides, on a trolley with red wheels
    m = Model('rowdinghy'); K = 0.27; h = Hull(3.2, 1.45, 0.86, (0.56, 0.53, 0.72), 0.12, 0.34, 2.35, 0.6); m.at = Matrix.Translation((0, 0, K)); skin(m, h, 'white', 'inside', 0.028, strakes=6, step=0.008, n=56); transom(m, h, 'white', 'inside', 0.04, dip=0.07)
    for q in (1, -1):
        rail(m, h, 0.016, 'navy', q, dz=0.004, out=0.012)
        rows = [[off(h.at(t, 1) + V((0, (0.0 if w else 0.01) - w, 0.016 + (0.0 if w else 0))), q) for w in (0.0, 0.035, 0.07)] for t in np.linspace(0.0, 0.93, 40)]; m.sheet(rows, 'white', 0.012, flip=q > 0)
        for t, l in ((0.1, 0.2), (0.32, 0.22), (0.56, 0.24), (0.78, 0.22)):  # soft grey fenders tied along the side
            a, b = h.at(t, 0.8, 0.05), h.at(t + l / 3.2, 0.8, 0.05); m.sheet([[off(a.lerp(b, s) + V((0, 0.045 * f * math.cos(g), 0.05 * f * math.sin(g))), q) for g in np.linspace(0, 2 * math.pi, 15)] for s, f in ((0, 0.0), (0.01, 0.5), (0.08, 0.92), (0.2, 1), (0.8, 1), (0.92, 0.92), (0.99, 0.5), (1, 0.0))], 'fender', flip=q > 0); m.tube([off(a.lerp(b, 0.5) + V((0, 0, 0.04)), q), off(h.at(t + l / 6.4, 1) + V((0, 0.02, 0.02)), q)], 0.005, 'rope', 5)
        for z, w in ((0.7, 0.012), (0.66, 0.006)): m.sheet([[off(h.at(t, z + s, 0.0125), q) for s in (0, w)] for t in np.linspace(0.02, 0.24, 14)], 'navy', 0, flip=q > 0)
        p = h.at(0.45, 1); m.box((p.x - 0.07, p.x + 0.07), sorted((q * (p.y - 0.06), q * (p.y + 0.0))), (p.z + 0.012, p.z + 0.05), 'fender', 0.006); m.tube([(p.x, q * (p.y - 0.03), p.z + 0.04), (p.x, q * (p.y - 0.03), p.z + 0.1)], 0.01, 'galv', 8)
    for x0, x1, z, shut in ((0.05, 0.48, 0.36, True), (1.25, 1.52, 0.34, False), (2.3, 2.62, 0.4, True)):
        rows = [[(x, width(h, x, z, 0.03) * w, z) for w in np.linspace(-1, 1, 9)] for x in np.linspace(x0, x1, 6)]; m.sheet(rows, 'inside', 0.02, flip=False)
        for x in ((x0, x1) if not shut else (x1,) if x0 < 1 else (x0,)): b = width(h, x, z, 0.035); c = width(h, x, 0.1, 0.03); m.slab([(x, -b, z - 0.01), (x, b, z - 0.01), (x, c, 0.08), (x, -c, 0.08)], (0.014, 0, 0), 'inside', 0)
    m.at = Matrix(); jockey(m, h, K, 0.62, 3.2, r=0.19, track=0.82); e = h.at(0.96, 1); m.tube([(3.15, 0, e.z + K + 0.02), (3.24, 0.02, 0.9), (3.3, 0.03, 0.62), (3.28, -0.02, 0.4), (3.31, 0.0, 0.2)], 0.008, 'rope', 6)
    return m.done({'white': L.white, 'inside': L.inside((0.62, 0.62, 0.58), 0.35), 'navy': L.gloss((0.02, 0.03, 0.09), 0.2, 0.3, 0.2), 'fender': L.gloss((0.45, 0.46, 0.46), 0.3, 0.2, 0.1, rough=0.5), 'galv': L.galv, 'redhub': L.gloss((0.42, 0.012, 0.015), 0.2, 0.2, 0.2), 'rubber': L.rubber, 'grip': L.gloss((0.42, 0.012, 0.015), 0.2, 0.2, 0.2), 'rope': L.twine((0.05, 0.2, 0.22), (0.16, 0.42, 0.44))})

def lumber():  # a heap of what is kept in case it comes in useful: masts, planks, a broken pallet, a rudder, a scrap of green net
    m = Model('lumber'); r = random.Random(12)
    for k, (x, y) in enumerate(((0.0, 0.0), (0.5, 0.9), (1.2, 0.35))):  # the pallets under it
        t = r.uniform(-0.3, 0.3) + k * 0.5; u, v = V((math.cos(t), math.sin(t), 0)), V((-math.sin(t), math.cos(t), 0)); c = V((x, y, 0.02 + 0.13 * k))
        for a in (-0.5, 0, 0.5): m.beam(c + v * a - u * 0.6 + V((0, 0, 0.05)), c + v * a + u * 0.6 + V((0, 0, 0.05)), 0.09, 0.09, 'old')
        for a in np.linspace(-0.55, 0.55, 7): (m.beam(c + u * a - v * 0.55 + V((0, 0, 0.107)), c + u * a + v * 0.55 + V((0, 0, 0.107)), 0.09, 0.018, 'plank') if r.random() > 0.15 else None)
    for k in range(26):  # planks and battens thrown across
        t = r.gauss(0.15, 0.32); l = r.uniform(1.0, 2.6); x, y = r.uniform(-0.6, 1.4), r.uniform(-0.6, 1.3); z = 0.28 + 0.011 * k + r.uniform(0, 0.06); d = V((math.cos(t), math.sin(t), r.uniform(-0.1, 0.07))) * l / 2; a, b = V((x, y, z)) - d, V((x, y, z)) + d; a.z, b.z = max(0.05, a.z), max(0.05, b.z); m.beam(a, b, r.uniform(0.05, 0.17), r.uniform(0.02, 0.045), r.choice(('plank', 'old', 'red', 'plank')), (r.uniform(-0.2, 0.2), r.uniform(-0.2, 0.2), 1))
    for (a, b, w) in (((-1.6, 0.5, 0.42), (2.6, 1.15, 0.86), 0.035), ((-1.4, 0.75, 0.4), (2.5, 1.3, 0.8), 0.03), ((-1.2, -0.2, 0.36), (1.9, 0.1, 0.62), 0.028)): m.tube([a, b], w, 'spar', 12)
    m.slab([(-1.0, 1.15, 0.55), (-0.1, 1.35, 0.72), (-0.05, 1.1, 0.74), (-0.75, 0.85, 0.58)], (0, 0, 0.018), 'white', 0.005)
    q = [V((r.gauss(1.2, 0.35), r.gauss(-0.1, 0.25), 0)) for _ in range(16)]
    for k in range(16): p = q[k]; m.tube([p + V((0.32 * math.cos(a) * (0.7 + 0.3 * math.sin(a * 2.3 + k)), 0.24 * math.sin(a), 0.42 + 0.06 * math.sin(a * 1.7 + k) + 0.012 * k)) for a in np.linspace(0, 6.4 + k % 3, 30)], 0.012, 'net', 5)
    return m.done({'plank': L.silver(0.8), 'old': L.silver(0.5), 'red': L.timber, 'spar': L.gloss((0.2, 0.085, 0.04), 0.4, 0.3, 0.4), 'white': L.white, 'net': L.netting})

def groundsheet():  # a green sheet thrown down on the grass, lying in folds
    m = Model('groundsheet'); f = lambda x, y: 0.03 + 0.028 * math.sin(x * 7 + 2 * math.sin(y * 3)) + 0.02 * math.sin(y * 11 + x * 4) + 0.012 * math.sin(x * 23 + y * 9); edge = lambda a: 0.92 + 0.09 * math.sin(3 * a + 1) + 0.05 * math.sin(7 * a) + 0.03 * math.sin(13 * a + 2)
    m.sheet([[(1.05 * s * edge(a) * math.cos(a), 0.72 * s * edge(a) * math.sin(a), (f(s * math.cos(a), s * math.sin(a)) + 0.03) * (1 - s ** 6) + 0.004) for a in np.linspace(0, 2 * math.pi, 90)] for s in np.linspace(0.001, 1, 34)], 'sheet', 0.004, flip=False)
    return m.done({'sheet': L.cloth((0.006, 0.055, 0.03))})

ALL = {f.__name__: f for f in (cloaked, upturned, rowdinghy, lumber, groundsheet)}
if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = ALL[name]()
        if 'look' in sys.argv: picture(o, f'/tmp/s/{name}.png', (7.5, 5.5, 3.6), (1.6 if name != 'groundsheet' else 0, 0, 0.45), 55, 900, 600)
        else: bake(o, int(os.environ.get('SIZE', 2048)))
