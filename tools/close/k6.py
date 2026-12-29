# The red telephone box, a K6 (k6): one model for every one on the islands. x points out of its door; the origin is the middle of its foot. Sizes from the Post Office's own
# description of 1936 (8 ft 4 in high, 3 ft 0 1/2 in square, eight rows of three panes, a plain back); its mouldings by eye. Faded and scuffed as the one at Middle Town, St Martin's,
# where the back takes the weather. The panes are see-through and go in k6_glass.json (pack.mjs). The telephone inside is judged.
from kit import *
import looks as L, json, random
from campsite import ink
HIGH, H = 2.54, 0.4635; SILL, HEAD = 0.36, 1.985; OPEN = 0.315; GLASS = []
ROWS = 8; FONT = os.environ.get('FONTS', '/tmp/fonts') + '/marcellus-latin-400-normal.ttf'

def crown(m, x, z, s, mat):  # the crown in the pediment, in low relief: band, two pairs of arches, pearls, orb and cross. s: its width
    at = lambda a, h: V((x, a * s, z + h * s)); m.tube([at(-0.36 + 0.09 * k, 0.05 - 0.05 * math.cos((k - 4) / 4 * 1.2) + 0.03) for k in range(9)], 0.055 * s, mat, 6); m.tube([at(-0.4 + 0.1 * k, 0.16 - 0.05 * math.cos((k - 4) / 4 * 1.2) + 0.03) for k in range(9)], 0.04 * s, mat, 6)
    for q in (-1, 1):
        m.tube([at(q * 0.4, 0.16), at(q * 0.49, 0.32), at(q * 0.46, 0.46), at(q * 0.3, 0.56), at(q * 0.12, 0.56), at(0, 0.5)], 0.04 * s, mat, 6); m.tube([at(q * 0.17, 0.15), at(q * 0.2, 0.32), at(q * 0.13, 0.46), at(0, 0.52)], 0.032 * s, mat, 6)
        for a, h in ((0.4, 0.24), (0.2, 0.24)): m.turned([(-0.05 * s, 0.02 * s), (0, 0.06 * s), (0.05 * s, 0.02 * s)], at(q * a, h), (1, 0, 0), mat, 8)
    m.turned([(-0.07 * s, 0.02 * s), (-0.03 * s, 0.07 * s), (0.03 * s, 0.07 * s), (0.07 * s, 0.02 * s)], at(0, 0.62), (1, 0, 0), mat, 10); m.tube([at(0, 0.66), at(0, 0.86)], 0.028 * s, mat, 5); m.tube([at(-0.08, 0.77), at(0.08, 0.77)], 0.028 * s, mat, 5); m.turned([(-0.05 * s, 0.03 * s), (0.05 * s, 0.03 * s)], at(0, 0.24), (1, 0, 0), mat, 8)

def frame(m, x0, x1, a, z0, z1, wide, mat, round=0.004):  # a picture frame standing in the face: its outer edges at -a, a, z0, z1
    for q in (-1, 1): m.box((x0, x1), tuple(sorted((q * a, q * (a - wide)))), (z0, z1), mat, round)
    for b, c in ((z0, z0 + wide), (z1 - wide, z1)): m.box((x0, x1), (-a + wide, a - wide), (b, c), mat, round)

def side(m, k):  # one of the four sides: 0 the door, 2 the back
    m.at = Matrix.Rotation(k * math.pi / 2, 4, 'Z'); red = 'red' if k != 2 else 'faded'; top = 2.06
    for w, x in ((0.0, 0.449), (0.018, 0.440), (0.034, 0.430)): frame(m, 0.36, x, 0.372 - w, 0.155 + w, top - w, 0.034, red, 0.005)  # the stepped moulding round the opening
    if k == 2:
        m.box((0.37, 0.412), (-OPEN - 0.02, OPEN + 0.02), (0.2, HEAD + 0.03), red, 0.002); frame(m, 0.4, 0.421, OPEN - 0.004, 0.225, HEAD - 0.002, 0.03, red, 0.006)
    else:
        f = 0.418 if k == 0 else 0.412  # the door or the fixed light: a frame, a plate at the foot, then the bars
        for q in (-1, 1): m.box((0.374, f), tuple(sorted((q * (OPEN + 0.012), q * (OPEN - 0.05)))), (0.2, HEAD + 0.02), red, 0.004)
        m.box((0.374, f), (-OPEN + 0.05, OPEN - 0.05), (0.2, SILL), red, 0.004); m.box((0.374, f), (-OPEN + 0.05, OPEN - 0.05), (HEAD - 0.045, HEAD + 0.02), red, 0.004); frame(m, f - 0.004, f + 0.006, OPEN - 0.055, 0.225, SILL - 0.02, 0.014, red, 0.003)
        a0, a1, b0, b1 = -OPEN + 0.05, OPEN - 0.05, SILL, HEAD - 0.045; cols = [a0, a0 + 0.088, a1 - 0.088, a1]; step = (b1 - b0) / ROWS
        for c in cols[1:3]: m.box((0.384, f - 0.004), (c - 0.0085, c + 0.0085), (b0, b1), red, 0.004)
        for i in range(1, ROWS): m.box((0.386, f - 0.006), (a0, a1), (b0 + step * i - 0.0085, b0 + step * i + 0.0085), red, 0.004)
        for i in range(ROWS): GLASS.append([tuple(m.at @ V((0.396, a, z))) for a, z in ((a0, b0 + step * i), (a1, b0 + step * i), (a1, b0 + step * (i + 1)), (a0, b0 + step * (i + 1)))])
        if k == 0:
            m.box((f, f + 0.012), (OPEN - 0.047, OPEN - 0.006), (1.02, 1.17), 'brass', 0.004); m.tube([(f + 0.01, OPEN - 0.027, 1.04), (f + 0.04, OPEN - 0.027, 1.06), (f + 0.042, OPEN - 0.027, 1.13), (f + 0.01, OPEN - 0.027, 1.15)], 0.007, 'brass', 8)
            for z in (0.45, 1.1, 1.75): m.tube([(f + 0.004, -OPEN + 0.0, z), (f + 0.004, -OPEN + 0.0, z + 0.09)], 0.009, red, 8)
    # ---- the sign, the cornice and the curved pediment over it
    m.box((0.40, 0.4465), (-0.40, 0.40), (top - 0.004, 2.245), red, 0.003); m.box((0.446, 0.449), (-0.318, 0.318), (2.092, 2.192), 'opal', 0); frame(m, 0.445, 0.456, 0.334, 2.077, 2.207, 0.017, red, 0.004)
    was = len(m.parts); old = m.at; m.at = old @ Matrix.Rotation(math.pi / 2, 4, 'Z'); ink(m, 'TELEPHONE', -0.262, 0.262, 2.119, 2.166, -0.4497, 'letters', FONT, fat=0.006, gap=1.12); m.at = old
    m.box((0.40, 0.4635), (-0.4635, 0.4635), (2.232, 2.252), red, 0.005); m.box((0.40, 0.456), (-0.456, 0.456), (2.252, 2.262), red, 0.003)
    arc = lambda a, h=0: 2.262 + h + 0.128 * (1 - (a / 0.4635) ** 2) + 0.012; n = 20; edge = [-0.4635 + 0.927 * i / n for i in range(n + 1)]
    m.slab([(0.395, a, 2.255) for a in (-0.45, 0.45)] + [(0.395, a, arc(a, -0.006)) for a in edge[::-1]], (0.048, 0, 0), red, 0)  # the face, then the moulding that bends over it
    m.sheet([[V((x, a, arc(a, z))) for a in edge] for x, z in ((0.39, -0.028), (0.4535, -0.028), (0.4535, -0.016), (0.4635, -0.010), (0.4635, 0.004), (0.455, 0.009), (0.36, 0.009))], red, 0, smooth=False)
    crown(m, 0.445, 2.282, 0.098, red); m.at = Matrix()

def k6():
    GLASS.clear(); m = Model('k6'); m.box((-0.52, 0.52), (-0.52, 0.52), (-0.3, 0.015), 'base', 0.01); m.box((-H, H), (-H, H), (-0.02, 0.1), 'red', 0.008); m.box((-0.45, 0.45), (-0.45, 0.45), (0.09, 0.165), 'red', 0.008)
    for a in (-1, 1):
        for b in (-1, 1): r = lambda q, u, v: tuple(sorted((q * u, q * v))); m.box(r(a, 0.36, 0.449), r(b, 0.36, 0.449), (0.15, 2.24), 'red', 0.006)
    for k in range(4): side(m, k)
    n = 18; w = 0.4; g = [-w + 2 * w * i / n for i in range(n + 1)]; dome = lambda x, y: 2.29 + 0.25 * (1 - (x * x + y * y) / (2 * w * w))  # the domed roof behind the pediments
    e = [0] + list(range(n + 1)) + [n]; low = lambda i: i in (0, n + 2); m.sheet([[V((g[e[i]], g[e[j]], 2.24 if low(i) or low(j) else dome(g[e[i]], g[e[j]]))) for j in range(n + 3)] for i in range(n + 3)], 'faded', 0); m.box((-0.42, 0.42), (-0.42, 0.42), (2.2, 2.245), 'inside', 0)
    # ---- inside: a floor, the back board, a shelf and the telephone
    m.box((-0.4, 0.4), (-0.4, 0.4), (0.1, 0.17), 'base', 0); m.box((-0.372, -0.355), (-0.3, 0.3), (0.62, 1.95), 'board', 0.003); m.box((-0.36, -0.12), (-0.3, 0.3), (0.86, 0.88), 'board', 0.004)
    m.box((-0.356, -0.22), (-0.13, 0.15), (1.0, 1.56), 'phone', 0.02); m.box((-0.222, -0.214), (-0.01, 0.12), (1.22, 1.38), 'keys', 0.003)
    for i in range(4):
        for j in range(3): m.box((-0.216, -0.209), (0.012 + j * 0.034, 0.036 + j * 0.034), (1.235 + i * 0.034, 1.258 + i * 0.034), 'keysteel', 0.003)
    m.tube([(-0.2, -0.085, 1.2), (-0.17, -0.085, 1.22), (-0.165, -0.085, 1.33), (-0.17, -0.085, 1.44), (-0.2, -0.085, 1.46)], [0.026, 0.024, 0.016, 0.024, 0.026], 'dark', 12); m.tube([(-0.2, -0.085, 1.2), (-0.17, -0.1, 1.05), (-0.18, -0.07, 0.93), (-0.2, 0.0, 0.92), (-0.21, 0.04, 1.02)], 0.006, 'keysteel', 8)
    m.box((-0.354, -0.35), (-0.27, 0.27), (1.62, 1.88), 'notice', 0)
    return m.done(LOOKS)

def red(chalk, much):  # signal red, chalked pink by salt and sun, with grime in the mouldings and rust at a few edges
    def f(p):
        base = L.gloss((0.50, 0.018, 0.016), 0.22, chalk, much, under=(0.16, 0.05, 0.03), rough=0.3)(p); patch = p.m('MULTIPLY', p.ramp(p.noise(3.2, 7, 0.68, shift=5), 0.48, 0.7), chalk); return (p.mix(patch, base[0], (0.62, 0.13, 0.12)),) + tuple(base[1:])
    return f

LOOKS = {'red': red(0.22, 0.2), 'faded': red(0.62, 0.4), 'opal': lambda p: (p.mix(L.grime(p, 0.6), (0.74, 0.71, 0.62), (0.2, 0.17, 0.1)), 0.25, 0.0, 0.0), 'letters': lambda p: ((0.012, 0.012, 0.013), 0.4, 0.0, 0.0), 'brass': lambda p: (p.mix(L.grime(p, 0.6), (0.5, 0.45, 0.35), (0.12, 0.09, 0.05)), 0.35, 0.8, 0.0),
    'base': L.concrete, 'inside': lambda p: ((0.5, 0.48, 0.42), 0.8, 0.0, 0.0), 'board': lambda p: ((0.05, 0.05, 0.052), 0.5, 0.0, 0.0), 'phone': lambda p: ((0.035, 0.036, 0.04), 0.35, 0.2, 0.0), 'keys': L.steel, 'keysteel': L.steel, 'dark': lambda p: ((0.012, 0.012, 0.012), 0.4, 0.0, 0.0), 'notice': lambda p: (p.mix(p.ramp(p.noise(26, 2, 0.5, (1, 0.3, 3)), 0.5, 0.56), (0.62, 0.62, 0.58), (0.25, 0.27, 0.3)), 0.6, 0.0, 0.0)}

if __name__ == '__main__':
    o = k6(); os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in q] for q in GLASS], open('/tmp/close/k6_glass.json', 'w'))
    if 'look' in sys.argv:
        me = bpy.data.meshes.new('glass'); me.from_pydata([p for q in GLASS for p in q], [], [list(range(k * 4, k * 4 + 4)) for k in range(len(GLASS))]); g = bpy.data.objects.new('glass', me); bpy.context.scene.collection.objects.link(g)
        t = bpy.data.materials.new('see'); t.use_nodes = True; b = t.node_tree.nodes['Principled BSDF']; b.inputs['Alpha'].default_value = 0.25; b.inputs['Roughness'].default_value = 0.04; b.inputs['Base Color'].default_value = (0.05, 0.11, 0.085, 1); me.materials.append(t)
        picture(o, '/tmp/s/k6a.png', (4.2, -2.6, 1.7), (0, 0, 1.27), 52, 700, 900); picture(o, '/tmp/s/k6b.png', (-4.2, 2.2, 1.7), (0, 0, 1.27), 52, 700, 900); picture(o, '/tmp/s/k6c.png', (1.7, -0.6, 2.3), (0.2, 0, 2.25), 45, 900, 600)
    else: bake(o, int(os.environ.get('SIZE', 2048)))
