# A low cliff of orange earth with turf hanging over its edge, as the sea cuts them all round Scilly, in lengths of 10 m to be set end to end along the edge the laser survey shows: python earthcliff.py
# NAME [look]. From a photograph of the east end of the beach below St Martin's campsite. x runs along it, y towards the sea, 0 is the foot of the face. Its ends turn back into the land, so that lengths lap.
import random
from kit import *
from mathutils import noise as N
import looks as L
LONG, HIGH = 10.0, 3.9

def dirt(p):  # the head: orange earth and grit washed down in the ice age, darker and grey where roots reach, in faint beds, run down by rain, stones in it
    z = p.m('ADD', p.sep[2], p.m('MULTIPLY', p.noise(1.1, 4), 0.7)); bed = p.noise(2.2, 8, 0.75, (0.7, 0.7, 1.5)); run = p.noise(6, 6, 0.7, (1, 1, 0.16)); fine = p.noise(38, 6, 0.75)
    c = p.mix(p.ramp(bed, 0.3, 0.7), (0.4, 0.18, 0.066), (0.58, 0.33, 0.155)); c = p.mix(p.m('MULTIPLY', p.ramp(run, 0.45, 0.75), 0.5), c, (0.3, 0.13, 0.05)); c = p.mix(p.m('MULTIPLY', p.ramp(fine, 0.5, 0.72), 0.45), c, (0.5, 0.36, 0.22))
    c = p.mix(p.ramp(z, 3.35, 3.75), c, p.mix(fine, (0.1, 0.066, 0.042), (0.24, 0.17, 0.115))); c = p.mix(p.m('MULTIPLY', p.ramp(z, 1.35, 0.5), 0.55), c, (0.22, 0.14, 0.075)); c = p.mix(p.m('MULTIPLY', p.nook(0.3), 0.7), c, (0.09, 0.045, 0.02))
    v = p.n('ShaderNodeTexVoronoi', Vector=p.pos, Scale=9.0).outputs[0]; stone = p.ramp(v, 0.22, 0.12); c = p.mix(p.m('MULTIPLY', stone, 0.6), c, (0.33, 0.28, 0.22))
    return c, 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', p.scan('lichen_rock', 1.4, 'height'), 0.03), p.m('ADD', p.m('MULTIPLY', fine, 0.012), p.m('MULTIPLY', stone, 0.012)))
def turf(p): c = p.noise(14, 7, 0.75); return p.mix(p.ramp(c, 0.35, 0.65), (0.05, 0.058, 0.02), (0.17, 0.15, 0.065)), 0.95, 0.0, p.m('MULTIPLY', p.noise(45, 4, 0.8), 0.02)
def straw(p): return p.mix(p.ramp(p.noise(5, 5, 0.7), 0.35, 0.65), p.mix(L.own(p), (0.085, 0.105, 0.03), (0.15, 0.155, 0.05)), p.mix(L.own(p), (0.2, 0.165, 0.075), (0.32, 0.27, 0.14))), 0.8, 0.0, 0.0
def rock(p): c = p.noise(30, 5, 0.8); return p.mix(p.ramp(c, 0.3, 0.7), p.mix(L.own(p), (0.2, 0.17, 0.13), (0.3, 0.28, 0.24)), p.mix(L.own(p), (0.42, 0.36, 0.28), (0.5, 0.48, 0.43))), 0.9, 0.0, p.m('MULTIPLY', p.scan('lichen_rock', 0.8, 'height'), 0.01)
def green(p): return p.mix(L.own(p), (0.04, 0.085, 0.016), (0.1, 0.16, 0.035)), 0.75, 0.0, 0.0

def cliff(name, seed):
    m = Model(name); r = random.Random(seed); s0 = seed * 17.3; n = lambda *a: N.noise(V((a[0] + s0, a[1], a[2] if len(a) > 2 else 0.5))); smooth = lambda v: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, v)))
    ends = lambda x: smooth((LONG / 2 - abs(x)) / 1.1)
    top = lambda x: HIGH + 0.22 * n(x * 0.35, 1.0) + 0.05 * n(x * 1.7, 4.0)
    def face(x, z):
        t = z / HIGH; y = 0.2 - 0.75 * t + 0.35 * (1 - ends(x)) * -6.0 + 0.34 * n(x * 0.4, z * 0.12, 0) + 0.2 * n(x * 1.35, z * 0.3, 3) * (0.4 + t) + 0.19 * n(x * 2.6, z * 1.3, 7) + 0.1 * n(x * 6, z * 4, 11) + 0.05 * n(x * 13, z * 9, 15) - 0.1 * max(0, 1 - abs(n(x * 1.9, z * 0.25, 60)) / 0.05) - 0.16 * math.exp(-((t - 0.93) / 0.07) ** 2) + 0.06 * math.sin(z * 5 + 2 * n(x * 0.6, 2)) * n(x * 0.8, z, 9)
        return y + 1.25 * max(0, 1 - z / (1.0 + 0.7 * n(x * 0.5, 20.0))) ** 1.6 * ends(x)
    xs = np.linspace(-LONG / 2, LONG / 2, 210); zs = np.concatenate([np.linspace(-1.2, 0, 8)[:-1], np.linspace(0, 1, 90)])
    m.sheet([[(x, face(x, max(0, z) * HIGH) if z >= 0 else face(x, 0) - z * 0.5, (z if z < 0 else z * (top(x) + 0.02))) for z in zs] for x in xs], 'dirt', flip=True)
    lip = lambda x: sum(face(x + d, HIGH) for d in np.linspace(-0.6, 0.6, 9)) / 9 + 0.22 + 0.14 * n(x * 0.9, 30.0) + 0.06 * n(x * 4, 31.0); drop = lambda x: 0.2 + 0.18 * abs(n(x * 0.8, 40.0)) + 0.1 * abs(n(x * 3.1, 41.0))
    rows = []
    for x in xs:
        l, h, d = lip(x), top(x), drop(x); row = [(x, l - 0.13, h - d), (x, l - 0.03, h - d - 0.02), (x, l + 0.02, h - d * 0.6), (x, l, h - 0.03), (x, l - 0.08, h + 0.05), (x, l - 0.25, h + 0.1)]
        for k in range(1, 15): q = k / 14; row.append((x, l - 0.25 - 4.4 * q, h + 0.1 + 0.08 * n(x * 1.4, q * 6, 50) - 0.75 * q ** 2.2))
        rows.append(row)
    m.sheet(rows, 'turf', flip=True)
    def blades(count, place, mat, long, lean):
        bm = bmesh.new()
        for _ in range(count):
            p, out = place(); a = r.uniform(0, 6.28); g = long * r.uniform(0.55, 1.2); w = 0.011 * r.uniform(0.7, 1.4); side = V((math.cos(a), math.sin(a), 0)); d = V((r.gauss(0, 0.35), r.gauss(0, 0.35) + out, 0)) * lean; prev = None
            for k in range(4):
                t = k / 3; c = p + V((0, 0, g * (t - 0.55 * out * t * t))) + d * g * t * t; q = [bm.verts.new(c - side * w * (1 - t * 0.9)), bm.verts.new(c + side * w * (1 - t * 0.9))]
                if prev: bm.faces.new((prev[0], prev[1], q[1], q[0]))
                prev = q
        m.take(bm, mat, smooth=True)
    def edge(): x = r.uniform(-LONG / 2 + 0.3, LONG / 2 - 0.3); u = r.random() ** 2.2; return V((x, lip(x) - 0.02 - 1.5 * u, top(x) + 0.02 - 0.03 * u)), max(0, 1 - u * 4)
    tufts = [(r.uniform(-4.7, 4.7), r.random() ** 1.7) for _ in range(150)]
    def tussock(): x, u = r.choice(tufts); x += r.gauss(0, 0.05); return V((x, lip(x) - 0.04 - 2.4 * u + r.gauss(0, 0.05), top(x) + 0.04 - 0.1 * u)), max(0, 1 - u * 5)
    blades(1500, edge, 'straw', 0.34, 0.7); blades(3200, tussock, 'straw', 0.5, 0.6)
    def foot(): x = r.uniform(-4.3, 4.3); z = 0.75 * r.random(); return V((x + 0.2 * n(x, 60), face(x, z) + 0.02, z)), 0.4
    blades(1100, foot, 'green', 0.24, 0.8)
    for _ in range(90):  # stones sticking out of it, and fallen to its foot
        x = r.uniform(-4.4, 4.4); z = r.choice((r.uniform(0.2, 0.7), r.uniform(1.0, 3.5))); R = r.uniform(0.03, 0.12) * (1.5 if z < 0.7 else 1); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1); k = r.random() * 50
        for v in bm.verts: v.co *= 1 + 0.45 * N.noise(v.co * 1.3 + V((k, 0, 0)))
        bm.transform(Matrix.Translation((x, face(x, z) - R * 0.2, z)) @ Matrix.Rotation(r.uniform(0, 6), 4, 'Z') @ Matrix.Rotation(r.uniform(-0.5, 0.5), 4, 'X') @ Matrix.Diagonal((R * 1.4, R, R * 0.8, 1))); m.take(bm, 'rock', smooth=True)
    return m.done({'dirt': dirt, 'turf': turf, 'straw': straw, 'rock': rock, 'green': green})

ALL = {'earthcliff': 1, 'earthcliff2': 2}
if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = cliff(name, ALL[name])
        if 'look' in sys.argv: picture(o, f'/tmp/s/{name}.png', (5.5, 11, 2.2), (0, 0, 2.0), 40, 900, 500, 6, (-0.5, 0.7, 0.6))
        else: bake(o, int(os.environ.get('SIZE', 2048)))
