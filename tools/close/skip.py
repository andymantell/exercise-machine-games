# The yellow skip by the gate: six-sided plates either side, higher than the sloping ends between them, folded rims, a lug at each top corner to lift it by.
# Yellow paint outside, scraped to rust within. x along its length, the ground at 0. Size fitted to its ten corners in the photograph off Cruthers Hill, to a pixel; its lugs and runners judged.
from kit import *
from mathutils import noise as N
import looks as L
BASE, LIP, TOP = (0.56, 0.07), (1.21, 0.655), (0.63, 1.07)
wide = lambda z: 0.485 + 0.13 * z
def dent(p, much=0.03): return much * (N.noise(V(p) * 2.7) + 0.5 * N.noise(V(p) * 6.1 + V((9, 0, 0))))
def plate(m, c, n, nu, nv, edge):  # four corners, bent about by years of use: paint outside, rust inside. edge(u, v): 0 where it is held stiff
    c = [V(p) for p in c]; n = V(n).normalized(); at = lambda u, v, o: (lambda p: p + n * (o + dent(p) * edge(u, v)))(c[0].lerp(c[1], u).lerp(c[3].lerp(c[2], u), v)); face = (c[1] - c[0]).cross(c[3] - c[0]).dot(n) > 0
    for o, mat, f in ((0.0, 'yellow', face), (-0.006, 'within', not face)): m.sheet([[at(u, v, o) for u in np.linspace(0, 1, nu)] for v in np.linspace(0, 1, nv)], mat, flip=f)
def make():
    m = Model('skip'); held = lambda u, v: math.sin(math.pi * u) ** 0.5 * (math.sin(math.pi * v) ** 0.5 if 0 < v < 1 else 0)
    P = lambda x, q, z: V((x, q * wide(z), z)); (bx, bz), (lx, lz), (tx, tz) = BASE, LIP, TOP
    for q in (-1, 1):
        n = V((0, q, -0.15))
        plate(m, [P(-bx, q, bz), P(bx, q, bz), P(lx, q, lz), P(-lx, q, lz)], n, 26, 12, held); plate(m, [P(-lx, q, lz), P(lx, q, lz), P(tx, q, tz), P(-tx, q, tz)], n, 26, 9, held)
        out = n.normalized() * 0.012
        rim = [P(-lx, q, lz), P(-tx, q, tz), P(tx, q, tz), P(lx, q, lz)]  # angle iron folded over the edge
        for a, b in zip(rim, rim[1:]): m.beam(a + out, b + out, 0.045, 0.045, 'rim', up=(0, 1, 0), round=0.006)
        for s in (-1, 1):
            c = P(s * tx, q, tz) + out * 1.8; ring = [(-0.05, -0.07), (0.05, -0.07), (0.05, 0.05), (0.03, 0.09), (-0.03, 0.09), (-0.05, 0.05)]
            m.slab([c + V((a, 0, b)) for a, b in ring], (0, q * 0.018, 0), 'lug', 0.004); m.turned([(0, 0.05), (0.016, 0.05), (0.018, 0.026)], c + V((0, q * 0.018, 0.035)), (0, q, 0), 'lug', 20)
            m.beam(P(s * bx, q, bz), P(s * lx, q, lz), 0.03, 0.03, 'yellow', up=(0, 1, 0), round=0.008)
        m.beam((-bx - 0.04, q * 0.36, 0.035), (bx + 0.04, q * 0.36, 0.035), 0.08, 0.07, 'lug', round=0.01)
    for s in (-1, 1):
        plate(m, [P(s * bx, -1, bz), P(s * bx, 1, bz), P(s * lx, 1, lz), P(s * lx, -1, lz)], (s * (lz - bz), 0, -(lx - bx)), 20, 12, held)
        m.beam(P(s * (lx + 0.008), -1, lz), P(s * (lx + 0.008), 1, lz), 0.05, 0.05, 'rim', round=0.007)
    plate(m, [(-bx, -wide(bz), bz), (bx, -wide(bz), bz), (bx, wide(bz), bz), (-bx, wide(bz), bz)], (0, 0, -1), 16, 16, lambda u, v: 0.3)
    return m.done({'yellow': L.skippaint(0.62), 'rim': L.skippaint(0.8), 'within': L.scoured, 'lug': L.rust})
if __name__ == '__main__':
    o = make()
    if 'look' in sys.argv: picture(o, '/tmp/s/skip.png', (2.6, -3.0, 2.3), (0, 0, 0.45), 50)
    else: bake(o, int(os.environ.get('SIZE', 2048)))
