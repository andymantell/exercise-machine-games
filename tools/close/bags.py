# The campers' bags in the Ford's trailer (ford.py), as it stood on the campsite loaded to over its rim: python bags.py [look]. Same origin as the trailer:
# x runs forward from its axle, y to the left. Those against the right side and the back doors are read off that photograph; what lies behind them and against
# the left side is judged, packed from the same kinds and colours.
import random
from kit import *
from mathutils import noise
import looks as L
import ford as T
R = random.Random(11); WALL = T.HW - 0.062; X0, X1 = T.X0 + 0.075, T.X1 - 0.075
def fabric(col, rough=0.7, lift=0.5, weave=0.0005):  # nylon, canvas or woven plastic: clean but creased and a little faded on top
    def f(p):
        c = p.mix(p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(5, 6, 0.65), p.m('MULTIPLY', p.up(), 0.25)), 0.45, 0.95), 0.28 * lift), col, (0.4, 0.4, 0.38)); fold = p.m('ADD', p.m('MULTIPLY', p.m('ABSOLUTE', p.m('SUBTRACT', p.noise(22, 3, 0.5, (0.45, 1, 1)), 0.5)), 0.016), p.m('MULTIPLY', p.m('ABSOLUTE', p.m('SUBTRACT', p.noise(13, 2, 0.5, (1, 1, 0.4), 4), 0.5)), 0.022))
        return p.mix(grime2(p), c, tuple(v * 0.35 for v in col)), rough, 0.0, p.m('ADD', fold, p.m('MULTIPLY', p.noise(300, 2), weave))
    return f
def grime2(p): return p.m('MULTIPLY', p.ramp(p.nook(0.1), 0.35, 0.95), 0.55)
def shop(p):  # a big woven shopping bag: blue print with white and yellow shapes, white above
    c = fabric((0.01, 0.13, 0.5), 0.4)(p); s = p.ramp(p.noise(9, 2, 0.4, (1, 1, 1.6), 7), 0.56, 0.58); y = p.ramp(p.noise(8, 2, 0.4, (1, 1, 1.4), 21), 0.63, 0.65)
    q = p.mix(y, p.mix(s, c[0], (0.1, 0.42, 0.72)), (0.68, 0.5, 0.05)); return p.mix(p.ramp(p.sep[2], 2.76, 2.785), q, (0.75, 0.76, 0.74)), c[1], c[2], c[3]
INK, NAVY, PLUM, GREY, BLUE, SKY = (0.011, 0.012, 0.015), (0.012, 0.02, 0.07), (0.035, 0.012, 0.055), (0.05, 0.053, 0.06), (0.012, 0.075, 0.42), (0.02, 0.2, 0.52)
LOOKS = {'shop': shop, 'cream': fabric((0.66, 0.62, 0.5), 0.55), 'ink': fabric(INK), 'navy': fabric(NAVY), 'plum': fabric(PLUM), 'grey': fabric(GREY), 'blue': fabric(BLUE, 0.6), 'sky': fabric(SKY, 0.55), 'white': fabric((0.68, 0.69, 0.68), 0.45), 'mint': fabric((0.42, 0.6, 0.4), 0.5),
    'yellow': fabric((0.68, 0.33, 0.012), 0.42), 'brown': fabric((0.085, 0.05, 0.032), 0.75), 'red': fabric((0.5, 0.016, 0.03), 0.6), 'lime': fabric((0.27, 0.36, 0.035), 0.65), 'orange': lambda p: (p.mix(grime2(p), (0.72, 0.15, 0.015), (0.25, 0.05, 0.01)), 0.42, 0.0, 0.0),
    'strap': L.webbing, 'piping': fabric((0.62, 0.12, 0.012), 0.5), 'buckle': L.dullblack}

press = lambda p: V((min(X1, max(X0, p.x)), min(WALL, max(-WALL, p.y)), p.z))  # squeezed flat on the mesh
def bag(m, at, half, mat, turn=(0, 0, 0), square=0.45, lump=0.1, straps=(), zipped=False, handle=False, strapmat='strap', n=(30, 38)):  # half: along, across, up
    a, b, c = half; at = V(at); rot = mathutils_rot(turn); s = R.uniform(0, 90); pw = lambda v, e: math.copysign(abs(v) ** e, v)
    def point(u, w, out=0.0):  # u along -1..1, w round it 0..1
        t = 2 * math.pi * w; e = (1 - abs(u) ** (2 / square)) ** (square / 2); d = V((a * u, b * e * pw(math.cos(t), square), c * e * pw(math.sin(t), square)))
        k = noise.noise(V((d.x * 4.5 + s, d.y * 5, d.z * 5))) * 0.8 + 0.35 * noise.noise(V((d.x * 13, d.y * 12 + s, d.z * 12)))
        warp = noise.noise(V((d.x * 5, d.y * 5 + s, d.z * 5))) * 0.8; fold = lambda x, y, z: (1 - min(1, abs(noise.noise(V((x + s + warp, y, z + warp)))) * 3.2)) ** 2  # sharp-crested folds, running two ways
        ridge = fold(d.x * 9 + d.z * 4, d.y * 3, d.z * 5) * 0.55 + fold(d.x * 3, d.y * 4, d.z * 13 - d.x * 5) * 0.5 - 0.35
        d *= 1 + lump * (k + ridge); d.z -= 0.12 * c * (1 - (u) ** 2) * (1 if d.z > 0 else 0) * lump * 5; q = d.normalized() * out; return press(at + rot @ (d + q))
    us = [math.sin(q) for q in np.linspace(-math.pi / 2, math.pi / 2, n[0])]
    m.sheet([[point(u, j / n[1]) for j in range(n[1] + 1)] for u in us], mat, flip=True)
    for u in straps: m.sheet([[point(u + d / a, j / 40, 0.006) for j in range(41)] for d in (-0.02, 0.02)], strapmat, 0.003, flip=True)
    if zipped: m.tube([point(u, 0.25, 0.003) for u in np.linspace(-0.9, 0.9, 24)], 0.006, 'strap', 6)
    if handle:
        p, q = point(-0.35, 0.25, 0.0), point(0.35, 0.25, 0.0); up = rot @ V((0, 0, 1)); m.tube([p, p + up * 0.05 + (q - p) * 0.12, p + up * 0.075 + (q - p) * 0.5, q + up * 0.05 - (q - p) * 0.12, q], 0.011, strapmat, 6)
def mathutils_rot(t): return (Matrix.Rotation(t[2], 3, 'Z') @ Matrix.Rotation(t[1], 3, 'Y') @ Matrix.Rotation(t[0], 3, 'X'))
def disc(m, at, r, thick, mat, axis):  # a pop-up tent folded in its round bag, with a seam about the edge
    x = V(axis).normalized(); y = x.orthogonal().normalized(); z = x.cross(y); at = V(at); full = lambda q: (1 - q ** 5) ** 0.5
    def point(q, a, side): p = y * math.cos(a) * r * q + z * math.sin(a) * r * q; k = (1 - min(1, abs(noise.noise(V((p.x * 3, p.z * 11 + p.x * 2, 3)))) * 3)) ** 2; return press(at + p + x * side * (thick * full(q) + 0.012 * k * q * (1 - q ** 8)))
    for side in (1, -1): m.sheet([[point(q, a, side) for a in np.linspace(0, 2 * math.pi, 65)] for q in (0.001, 0.12, 0.25, 0.38, 0.5, 0.6, 0.7, 0.78, 0.86, 0.92, 0.97, 1.0)], mat, flip=side < 0)
    m.tube([at + (y * math.cos(a) + z * math.sin(a)) * r for a in np.linspace(0, 2 * math.pi, 65)], 0.007, mat, 6)
def trug(m, at, turn):  # a soft plastic builder's tub with two handles
    rot = mathutils_rot(turn); at = V(at); ring = lambda r, z: [press(at + rot @ V((r * math.cos(a), r * 0.92 * math.sin(a), z))) for a in np.linspace(0, 2 * math.pi, 33)]
    m.sheet([ring(0.001, -0.17), ring(0.14, -0.17), ring(0.15, -0.16), ring(0.175, 0.0), ring(0.205, 0.17), ring(0.212, 0.172), ring(0.205, 0.163), ring(0.17, 0.0), ring(0.14, -0.15), ring(0.001, -0.15)], 'orange', flip=True)
    for s in (1, -1): m.tube([press(at + rot @ V(q)) for q in ((s * 0.2, -0.09, 0.165), (s * 0.22, -0.07, 0.235), (s * 0.225, 0.0, 0.255), (s * 0.22, 0.07, 0.235), (s * 0.2, 0.09, 0.165))], 0.012, 'orange', 8)

def bags():
    m = Model('bags'); f = -0.42  # f: how deep the ones by the right side lie
    # by the right side, from the back
    bag(m, (-1.36, -0.3, 2.72), (0.32, 0.27, 0.25), 'shop', (0, 0.04, 0.05), 0.5, 0.12, (-0.45, 0.4), handle=True, strapmat='white')
    bag(m, (-0.8, -0.3, 2.64), (0.31, 0.25, 0.13), 'cream', (0, 0.05, 0.1), 0.35, 0.05)
    bag(m, (-0.27, -0.28, 2.73), (0.34, 0.26, 0.2), 'ink', (0, 0.12, 0.05), 0.35, 0.05, (-0.5, 0.45), True, True)
    bag(m, (0.4, -0.3, 2.65), (0.28, 0.25, 0.14), 'white', (0.1, 0.18, 0), 0.5, 0.12, (0.2,), strapmat='plum')
    bag(m, (1.1, -0.32, 2.62), (0.34, 0.24, 0.17), 'white', (0, 0.1, -0.05), 0.35, 0.06, handle=True)
    bag(m, (-1.32, f, 2.25), (0.3, 0.17, 0.16), 'mint', (0, -0.1, 0.03), 0.35, 0.06)
    bag(m, (-0.56, f, 2.2), (0.38, 0.17, 0.18), 'yellow', (0, 0.08, 0), 0.6, 0.12, (-0.45, 0.05, 0.5))
    bag(m, (0.08, f, 2.35), (0.27, 0.17, 0.15), 'plum', (0, 0.2, 0), 0.5, 0.1, (0.0,)); bag(m, (0.66, f, 2.42), (0.31, 0.16, 0.12), 'blue', (0, -0.22, 0), 0.6, 0.16)
    bag(m, (-1.47, f - 0.02, 1.88), (0.18, 0.16, 0.24), 'brown', (0, 0, 0), 0.4, 0.16); bag(m, (-1.12, f - 0.04, 1.82), (0.4, 0.13, 0.17), 'navy', (0, 1.5, 0), 0.4, 0.06, (-0.5, 0.5))
    bag(m, (-0.77, f, 1.9), (0.21, 0.17, 0.2), 'sky', (0, 0.3, 0), 0.5, 0.14); bag(m, (-0.2, f - 0.02, 1.98), (0.27, 0.14, 0.17), 'blue', (0, 1.2, 0), 0.5, 0.07, (0.15,), strapmat='piping')
    disc(m, (-0.57, -0.5, 1.46), 0.43, 0.045, 'red', (0.02, 1, 0.06))
    trug(m, (0.38, f + 0.02, 1.86), (0.12, 0.1, 0.2)); bag(m, (0.4, f, 2.12), (0.36, 0.1, 0.09), 'grey', (0, -0.25, 0), 0.8, 0.06, (-0.6, 0.6))
    bag(m, (0.8, f, 1.95), (0.3, 0.17, 0.27), 'ink', (0, 0.1, 0), 0.4, 0.09, (-0.4, 0.4), True); bag(m, (1.45, f, 1.88), (0.33, 0.17, 0.22), 'ink', (0, 0, 0), 0.4, 0.08, (0.0,)); bag(m, (1.32, f, 2.26), (0.4, 0.15, 0.15), 'navy', (0, -0.38, 0), 0.7, 0.07, (-0.55, 0.55))
    bag(m, (1.36, f, 1.61), (0.32, 0.15, 0.09), 'lime', (0, -0.08, 0), 0.7, 0.1); bag(m, (1.43, f, 1.46), (0.35, 0.16, 0.09), 'plum', (0, 0, 0), 0.6, 0.07); bag(m, (0.36, f, 1.53), (0.24, 0.16, 0.13), 'ink', (0, 0, 0), 0.5, 0.1, (0.2,)); bag(m, (0.73, f, 1.5), (0.17, 0.15, 0.1), 'white', (0, 0.3, 0), 0.6, 0.2, (0.3, -0.3), strapmat='red')
    bag(m, (-1.48, f, 1.5), (0.17, 0.16, 0.19), 'white', (0, 0, 0), 0.6, 0.2)
    # at the back doors, down to the floor
    bx = X0 + 0.16
    for y, z, h, mat, t in ((0.4, 2.45, (0.17, 0.22, 0.2), 'blue', 0.1), (0.02, 2.32, (0.16, 0.2, 0.2), 'red', 0.2), (0.38, 2.02, (0.17, 0.23, 0.22), 'white', 0.1), (-0.02, 1.95, (0.17, 0.2, 0.2), 'ink', 0), (0.35, 1.62, (0.17, 0.24, 0.2), 'ink', 0.1), (-0.08, 1.58, (0.17, 0.2, 0.18), 'white', 0.3),
        (0.42, 1.25, (0.17, 0.18, 0.18), 'yellow', 0.2), (0.05, 1.18, (0.17, 0.22, 0.2), 'sky', 0.1), (-0.38, 1.15, (0.17, 0.22, 0.18), 'white', 0.1), (0.3, 0.8, (0.17, 0.28, 0.23), 'ink', 0), (-0.3, 0.78, (0.17, 0.28, 0.21), 'navy', 0), (0.0, 0.52, (0.17, 0.52, 0.1), 'grey', 0)): bag(m, (bx, y, z), h, mat, (t, 0, t * 0.5), 0.5, 0.12)
    # by the left side and along the middle: judged
    pal = ['ink', 'navy', 'grey', 'blue', 'ink', 'plum', 'brown', 'red', 'lime', 'cream', 'sky', 'ink', 'navy', 'yellow']; k = 0
    for z, h in ((1.45, 0.17), (1.8, 0.2), (2.18, 0.2), (2.52, 0.17)):
        x = X0 + 0.55 + R.uniform(-0.1, 0.1)
        while x < X1 - 0.15:
            a = R.uniform(0.24, 0.36); bag(m, (min(x, X1 - a * 0.9), 0.42, z + R.uniform(-0.04, 0.04)), (a, 0.18, h * R.uniform(1.0, 1.2)), pal[k % len(pal)], (0, R.uniform(-0.25, 0.25), 0), R.choice((0.4, 0.5, 0.7)), 0.09, R.choice(((), (-0.4, 0.4), (0.0,))), k % 3 == 0, n=(22, 26)); k += 1; x += a * 1.75
    for x, y, z, h, mat in ((-1.0, 0.32, 2.66, (0.33, 0.24, 0.17), 'navy'), (-0.35, 0.33, 2.72, (0.33, 0.24, 0.16), 'grey'), (0.35, 0.3, 2.66, (0.34, 0.25, 0.16), 'ink'), (1.05, 0.3, 2.62, (0.36, 0.25, 0.17), 'brown'), (1.6, 0.0, 2.45, (0.2, 0.5, 0.2), 'ink'), (1.62, 0.0, 2.05, (0.18, 0.5, 0.25), 'navy'), (1.62, 0.0, 1.65, (0.18, 0.5, 0.22), 'grey')):
        bag(m, (x, y, z), h, mat, (0, R.uniform(-0.12, 0.12), R.uniform(-0.1, 0.1)), 0.45, 0.08, (-0.45, 0.45), handle=z > 2.6)
    m.box((X0 + 0.3, X1 - 0.1), (-0.3, 0.3), (1.3, 2.5), 'ink', 0)  # the dark between them
    return m.done(LOOKS)

if __name__ == '__main__':
    o = bags(); print('bags', sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles')
    if 'look' in sys.argv: D = np.load(os.environ['POSES']); T.shot(o, '/tmp/s/bagsp0.png', D['C'][0], D['size'][0])
    else: bake(o, int(os.environ.get('SIZE', 4096)))
