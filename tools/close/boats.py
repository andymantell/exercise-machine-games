# The two boats drawn up at Par Beach on their trailers: the red workboat and the yellow clinker boat. x runs from the stern to the bow,
# y to port, the ground is 0. Lengths come from the photograph fitted to the laser survey; the sides the photograph does not show are judged.
from kit import *
import looks as L

class Hull:  # sheer: half breadth and height along the boat; the sections go from rounded aft to sharp at the bow
    def __init__(s, long, beam, stern, sheer, rise, rake, full=2.6, hard=0.62): s.L, s.B, s.stern, s.sheer, s.rise, s.rake, s.full, s.hard = long, beam / 2, stern, sheer, rise, rake, full, hard
    def top(s, t): a, m, b = s.sheer; return m + (a - m) * max(0, 1 - t / 0.45) ** 2 + (b - m) * max(0, (t - 0.3) / 0.7) ** 2.1
    def at(s, t, v, off=0.0):
        def p(t, v):
            low = 1 - v; b = s.B * (1 - (1 - s.stern) * max(0, 1 - t / 0.5) ** 2) * max(0, 1 - max(0, (t - 0.35) / 0.65) ** (s.full - 0.9 * low)) ** (0.72 + 0.35 * low); a = v * math.pi / 2; w = min(1, max(0, (t - 0.45) / 0.5)); w = w * w * (3 - 2 * w)
            y = (1 - w) * math.sin(a) ** s.hard + w * v ** 0.85; k = s.rise * max(0, (t - 0.72) / 0.28) ** 2.5; z = (1 - w) * (0.16 * math.sin(a) + 0.84 * (1 - math.cos(a)) ** 0.92) + w * v; H = s.top(t)
            return V((t * (s.L - s.rake * (1 - v) ** 1.4), b * y, k + (H - k) * z))
        q = p(t, v)
        if off:
            d = p(t, min(1, v + 0.01)) - p(t, max(0, v - 0.01)); n = V((0, d.z, -d.y)); q += n.normalized() * off if n.length > 1e-6 else V((0, off, 0))
        if t >= 0.999 or q.y < 0: q.y = max(0.012, q.y if t < 0.999 else 0.012)
        return q

def width(h, x, z, slack=0.045):  # half the room inside the hull at x, z
    best = 0
    for k in range(60):
        v = k / 59; t = min(0.98, (x + h.rake * (1 - v) ** 1.4 * (x / h.L)) / h.L); p = h.at(t, v)
        if p.z <= z: best = max(best, p.y)
    return max(0.01, best - slack)

def skin(m, h, outer, inner, thick, strakes=0, n=72, aft=0.0, fore=1.0, sole=None, step=0.011):
    ts = [1 - (1 - k / n) ** 1.25 for k in range(n + 1)]
    if strakes: vs = [q for k in range(strakes) for q in [((k + j / 4) / strakes, step * (1 - j / 4)) for j in range(5)]]
    else: vs = [(k / 36, 0) for k in range(37)]
    for q in (1, -1):
        f = lambda p: (p.x, p.y * q, p.z); m.sheet([[f(h.at(t, v, o)) for v, o in vs] for t in ts], outer, flip=q > 0)
        ti = [aft + (fore - aft) * k / n for k in range(n + 1)]; m.sheet([[f(h.at(min(t, 0.985), 0.03 + 0.97 * k / 24, -thick)) for k in range(25)] for t in ti], inner, flip=q < 0)

def rail(m, h, r, mat, q, a=0.0, b=0.995, dz=0.0, out=0.0, n=60, wide=1.6):  # a flattened band along the sheer
    rows = []
    for k in range(n + 1):
        t = a + (b - a) * k / n; p = h.at(t, 1.0); e = h.at(min(1, t + 0.01), 1) - h.at(max(0, t - 0.01), 1); s = V((e.y, -e.x, 0)).normalized() * -1; c = p + s * out + V((0, 0, dz)); rows.append([(lambda w: (w.x, w.y * q, w.z))(c + s * math.cos(g) * r * wide + V((0, 0, math.sin(g) * r))) for g in (j * 2 * math.pi / 12 for j in range(13))])
    m.sheet(rows, mat, flip=q < 0)
    for x in (rows[0], rows[-1]): m.slab(x[:-1], (0.002, 0, 0), mat, 0)

def transom(m, h, outer, inner, thick=0.035, dip=None, lap=0.0):
    side = [h.at(0, k / 24, lap) for k in range(25)]; top = h.top(0) + 0.05; pts = [(0, p.y - 0.004, p.z) for p in side] + ([(0, 0.24, top), (0, 0.2, top - dip)] if dip else [(0, 0.5, top)]); pts += [(x, -y, z) for x, y, z in pts[::-1]][:-1] if pts[0][1] == 0 else [(x, -y, z) for x, y, z in pts[::-1]]
    m.slab([(-0.004, y, z) for _, y, z in pts], (thick, 0, 0), outer, 0.004); m.slab([(thick, y * 0.985, z * 0.99 + 0.004) for _, y, z in pts], (0.012, 0, 0), inner, 0)

def twin(m, x, y, r, w, two=True):
    s = 1 if y > 0 else -1; m.tyre((x, y, r), r, w); 
    if two: m.tyre((x, y + s * (w + 0.05), r), r, w)

def workboat():
    m = Model('workboat'); K = 0.82; h = Hull(6.6, 2.35, 0.82, (1.34, 1.2, 1.9), 0.1, 0.34, 2.5, 0.56); m.at = Matrix.Translation((0, 0, K)); house = (3.55, 4.75)
    skin(m, h, 'hull', 'brown', 0.05, fore=0.8); transom(m, h, 'red', 'brown')
    edge = [(0.0, -0.17), (4.9, -0.17), (5.7, -0.1), (6.12, 0.08), (6.36, 0.42), (6.52, 1.05), (6.64, 1.98)]; back = [(6.54, 1.98), (6.4, 1.05), (6.2, 0.45), (5.9, 0.16), (5.4, 0.05), (4.0, 0.03), (0.0, 0.03)]
    m.slab([(x, -0.035, z) for x, z in edge + back], (0, 0.07, 0), 'hull', 0.012)
    for q in (1, -1):
        rail(m, h, 0.034, 'red', q, dz=0.01, out=0.012); rail(m, h, 0.022, 'red', q, a=0.0, b=0.99, dz=-0.17, out=0.018, wide=1.2)
        rows = [[(lambda p, w: (p.x, p.y * w * q, p.z + dz))(h.at(t, 1), w) for w, dz in ((1, 0.012), (1 - 0.11 / max(0.2, h.at(t, 1).y), 0.012))] for t in np.linspace(0, 0.745, 50)]; m.sheet(rows, 'red', 0.03, flip=q > 0)
        for t in np.linspace(0.04, 0.52, 9): m.tube([(lambda p: (p.x, p.y * q, p.z))(h.at(t, v, -0.065)) for v in np.linspace(0.12, 0.98, 14)], 0.022, 'brown', 6)
    # deck forward, with a camber, then the cockpit floor, the engine box and a locker right aft
    ts = np.linspace(0.715, 0.985, 30); m.sheet([[(lambda p: (p.x, p.y * w * 0.99, p.z + 0.02 + 0.05 * (1 - w * w)))(h.at(t, 1)) for w in np.linspace(-1, 1, 15)] for t in ts], 'deck', 0.03, flip=False)
    m.sheet([[(lambda p: (p, width(h, p, 0.42, 0.03) * w, 0.42))(t * 6.6) for w in np.linspace(-1, 1, 9)] for t in np.linspace(0.006, 0.76, 24)], 'sole', 0.03, flip=False)
    m.box((1.35, 2.35), (-0.42, 0.42), (0.42, 0.92), 'brown', 0.02); m.box((1.3, 2.4), (-0.46, 0.46), (0.92, 0.955), 'sole', 0.01)
    m.box((0.05, 0.5), (-0.86, 0.86), (0.42, 0.84), 'brown', 0.012); m.box((0.05, 0.54), (-0.9, 0.9), (0.84, 0.875), 'sole', 0.01)
    m.box((2.35, 2.75), (0.55, 0.92), (0.42, 0.75), 'crate', 0.02); m.tube([(2.9 + 0.17 * math.cos(a) * (1 + 0.06 * math.sin(3.7 * a)), -0.55 + 0.17 * math.sin(a), 0.46 + a * 0.004) for a in np.linspace(0, 26, 160)], 0.011, 'rope', 6)
    # the wheelhouse: leaning front and sides, a cambered roof, big windows; its sides sweep down to the gunwale behind
    x0, x1 = house; d = lambda x: h.top(x / 6.6) + 0.03; w0, w1 = 0.98, 0.84; ht = d(x1) + 0.98; f0, f1 = (x1 + 0.1, d(x1) + 0.0), (x1 - 0.08, ht)
    c = [(f0[0], -w0 + 0.05, f0[1]), (f0[0], w0 - 0.05, f0[1]), (f1[0], w1, f1[1]), (f1[0], -w1, f1[1])]; mid = lambda a, b: tuple((V(a) + V(b)) / 2)
    m.pane([c[0], mid(c[0], c[1]), mid(c[3], c[2]), c[3]], (0.08, 0.97, 0.22, 0.88), 0.04, 'white', 0.006, 'pane', 'black'); m.pane([mid(c[0], c[1]), c[1], c[2], mid(c[3], c[2])], (0.03, 0.92, 0.22, 0.88), 0.04, 'white', 0.006, 'pane', 'black')
    for q in (1, -1):
        s = [(x0, q * w0, d(x0) - 0.03), (f0[0], q * (w0 - 0.05), f0[1] - 0.02), (f1[0], q * w1, ht), (x0 + 0.02, q * w1, ht)]; s = s[::-1] if q > 0 else s
        m.pane(s if q < 0 else [s[2], s[3], s[0], s[1]], (0.14, 0.84, 0.24, 0.88), 0.04, 'white', 0.006, 'pane', 'black')
        m.slab([(x0 + 0.02, q * w0, d(x0) - 0.06), (x0 + 0.02, q * (w0 - 0.03), d(x0) + 0.62), (x0 - 0.06, q * (w0 - 0.03), d(x0) + 0.3), (x0 - 0.75, q * (w0 + 0.05), d(x0 - 0.75) - 0.02)], (0, -q * 0.03, 0), 'white', 0.006)
    m.sheet([[(x, y, ht - 0.005 + 0.06 * (1 - (y / 0.89) ** 2)) for y in np.linspace(-0.89, 0.89, 15)] for x in np.linspace(x0 - 0.06, x1 - 0.02, 8)], 'white', 0.05, flip=False)
    m.box((x0 + 0.5, x1 - 0.25), (-0.65, 0.65), (0.42, d(4.4) + 0.12), 'brown', 0.01); m.turned([(0, 0.19), (0.02, 0.2), (0.03, 0.17)], (x0 + 0.42, -0.35, d(4) + 0.3), (-1, 0, 0.3), 'black', 24)
    m.tube([(4.35, 0, ht), (4.35, 0, ht + 0.55), (4.36, 0, ht + 0.88), (4.42, 0, ht + 1.0), (4.52, 0, ht + 1.03)], 0.038, 'white'); m.tube([(4.35, 0, ht + 0.5), (4.35, 0.32, ht + 0.52)], 0.012, 'galv'); m.turned([(0, 0.05), (0.09, 0.05), (0.1, 0.03)], (4.35, 0, ht + 1.02), (0, 0, 1), 'white', 16)
    for q in (1, -1): m.tube([(4.35, 0, ht + 0.8), (3.5, q * 0.7, ht + 0.03)], 0.004, 'galv', 5)
    m.turned([(0, 0.05), (0.02, 0.05), (0.03, 0.03), (0.17, 0.03), (0.19, 0.045), (0.21, 0.04)], (5.75, 0, d(5.75) + 0.0), (0, 0, 1), 'galv', 16); m.tube([(5.75, -0.13, d(5.75) + 0.13), (5.75, 0.13, d(5.75) + 0.13)], 0.014, 'galv'); m.box((5.2, 5.6), (-0.2, 0.2), (d(5.4) + 0.04, d(5.4) + 0.075), 'white', 0.01)
    for t, q in ((0.03, 1), (0.03, -1), (0.4, 1), (0.4, -1)): p = h.at(t, 1); m.box((p.x, p.x + 0.05), sorted((q * (p.y - 0.1), q * (p.y - 0.05))), (p.z - 0.1, p.z + 0.16), 'red', 0.006)
    m.tube([(-0.02, 0, 1.3), (-0.02, 0, 1.58)], 0.02, 'galv'); m.slab([(-0.06, -0.02, 1.15), (-0.38, -0.02, 0.9), (-0.42, -0.02, -0.1), (-0.06, -0.02, -0.12)], (0, 0.04, 0), 'red', 0.008)
    # the trailer: two heavy rails drawn in to a towing eye, cross bars, timbers that chock the bilges, big old tyres
    m.at = Matrix(); z = 0.5; R = 'rust'
    for q in (1, -1):
        m.beam((-0.2, q * 0.72, z), (5.4, q * 0.55, z), 0.08, 0.15, R); m.beam((5.38, q * 0.55, z), (7.5, q * 0.05, z - 0.03), 0.08, 0.13, R)
        for x in (0.7, 2.5, 4.4): y = 0.95 if x < 4 else 0.8; m.beam((x, q * 0.62, z), (x + 0.1, q * y, h.at(x / 6.6, 0.55).z + K - 0.02), 0.09, 0.09, R); m.beam((x - 0.55, q * (y - 0.02), K + 0.32), (x + 0.75, q * (y - 0.06), K + 0.34), 0.07, 0.17, 'timber', (0, 0.6, 0.8))
        twin(m, 0.55, q * 0.98, 0.42, 0.21); twin(m, 1.5, q * 0.98, 0.42, 0.21, False); twin(m, 5.0, q * 0.86, 0.45, 0.24, q > 0)
        m.beam((5.5, q * 0.5, z + 0.05), (6.15, q * 0.3, K + 0.62), 0.08, 0.08, R)
    for x in (0.0, 0.55, 1.5, 3.0, 4.2, 5.0): m.beam((x, -0.95 if x in (0.55, 1.5, 5.0) else -0.7, z - 0.08), (x, 0.95 if x in (0.55, 1.5, 5.0) else 0.7, z - 0.08), 0.09, 0.09, R)
    for x in (0.3, 2.2, 4.2): m.beam((x, -0.6, z + 0.115), (x, 0.6, z + 0.115), 0.2, 0.09, 'timber')
    m.beam((6.9, 0, 0.0), (6.9, 0, 0.62), 0.07, 0.07, R); m.turned([(-0.03, 0.07), (0.03, 0.07)], (7.55, 0, z - 0.03), (0, 0, 1), R, 16); m.beam((-0.4, 0.5, z + 0.2), (0.9, 0.62, z + 0.34), 0.12, 0.12, 'timber')
    line = lambda p: p.m('SUBTRACT', p.m('SUBTRACT', p.sep[2], K + 0.4), p.m('MULTIPLY', p.m('POWER', p.m('MAXIMUM', p.m('SUBTRACT', p.sep[0], 2.0), 0.0), 2.0), 0.004)); red = (0.55, 0.012, 0.016)
    return m.done({'hull': L.hull(red, (0.7, 0.71, 0.69), (0.02, 0.1, 0.13), line), 'red': L.gloss(red, 0.3, 0.3, 0.45), 'brown': L.inside((0.16, 0.06, 0.032)), 'sole': L.inside((0.3, 0.29, 0.27)), 'deck': L.inside((0.68, 0.67, 0.62), 0.35), 'white': L.white, 'pane': L.pane, 'black': L.black, 'galv': L.galv, 'rust': L.rust, 'timber': L.timber, 'rubber': L.rubber, 'rope': L.rope, 'crate': L.inside((0.03, 0.12, 0.25), 0.3)})

def outboard(m):  # stands upright at the origin (the clamp), then is tipped up by the caller; aft is -x
    rows = []
    for z, sx, sy, o in ((0.0, 0.0, 0.0, 0), (0.0, 0.17, 0.115, 0), (0.03, 0.2, 0.135, 0), (0.16, 0.215, 0.145, 0), (0.3, 0.205, 0.14, 0.01), (0.37, 0.17, 0.115, 0.02), (0.4, 0.1, 0.07, 0.03), (0.405, 0.0, 0.0, 0.03)): rows.append([(-0.2 + o + sx * math.copysign(abs(math.cos(a)) ** 0.7, math.cos(a)), sy * math.copysign(abs(math.sin(a)) ** 0.7, math.sin(a)), 0.2 + z) for a in np.linspace(0, 2 * math.pi, 41)])
    m.sheet(rows, 'cowl', flip=True); m.box((-0.36, -0.05), (-0.105, 0.105), (0.1, 0.21), 'cowl', 0.02); leg = lambda z0, z1, a, b, w0, w1, mat='cowl': m.sheet([[(-0.21 + s * math.cos(q), w * math.sin(q), z) for q in np.linspace(0, 2 * math.pi, 25)] for z, s, w in ((z0, a, w0), (z1, b, w1))], mat, flip=False)
    leg(0.12, -0.45, 0.1, 0.085, 0.06, 0.035); leg(-0.45, -0.78, 0.085, 0.07, 0.032, 0.022); m.box((-0.42, -0.1), (-0.09, 0.09), (-0.46, -0.445), 'cowl', 0.004)
    m.turned([(-0.17, 0.02), (-0.15, 0.045), (0, 0.055), (0.1, 0.045), (0.17, 0.008)], (-0.23, 0, -0.66), (1, 0, 0), 'cowl', 20); m.slab([(-0.28, -0.008, -0.7), (-0.12, -0.008, -0.7), (-0.2, -0.008, -0.86), (-0.27, -0.008, -0.86)], (0, 0.016, 0), 'cowl', 0.003)
    for k in range(3): a = k * 2.094; r = lambda t, w, x: (x, w * math.cos(a) - t * math.sin(a), -0.66 + w * math.sin(a) + t * math.cos(a)); m.sheet([[r(t, -w, -0.43), r(t, 0, -0.4), r(t, w, -0.37)] for t, w in ((0.03, 0.025), (0.07, 0.055), (0.11, 0.055), (0.14, 0.02))], 'steel', 0.006)
    m.box((-0.06, 0.045), (-0.1, 0.1), (-0.16, 0.05), 'black', 0.012); m.tube([(-0.05, 0, 0.16), (0.2, 0.03, 0.2), (0.46, 0.05, 0.21)], [0.022, 0.018, 0.021], 'black')
    m.box((-0.34, -0.06), (-0.142, 0.142), (0.24, 0.275), 'black', 0.004)

def light_trailer(m, h=None, K=0.5):  # one axle, a pole up the middle, bearers, rollers, a post for the winch; h: the hull it carries, K its keel
    m.at = Matrix(); z = 0.36; reach = lambda: (h.at(0.27, 0.5).z + K - 0.03) if h else z + 0.2
    m.beam((0.4, 0, z), (5.9, 0, z), 0.07, 0.07, 'galv')
    for q in (1, -1): m.beam((0.9, q * 0.62, z), (3.4, q * 0.45, z), 0.05, 0.06, 'galv'); m.beam((3.4, q * 0.45, z), (4.6, q * 0.02, z), 0.05, 0.06, 'galv'); m.tyre((1.75, q * 0.93, 0.28), 0.28, 0.15, rim='galv'); m.beam((1.35, q * 0.5, z + 0.03), (1.35, q * 0.62, reach()), 0.04, 0.04, 'galv'); m.beam((1.0, q * 0.62, K + 0.13), (1.75, q * 0.62, K + 0.12), 0.08, 0.05, 'timber', (0, -q * 0.7, 0.7))
    for x in (0.95, 1.75, 3.3): m.beam((x, -0.9 if x == 1.75 else -0.6 if x < 1 else -0.46, z - 0.05), (x, 0.9 if x == 1.75 else 0.6 if x < 1 else 0.46, z - 0.05), 0.05, 0.05, 'galv')
    for x in (0.5, 2.3, 3.6): m.turned([(-0.1, 0.045), (-0.09, 0.05), (0, 0.03), (0.09, 0.05), (0.1, 0.045)], (x, 0, z + 0.08), (0, 1, 0), 'rubber', 16)
    m.beam((5.2, 0, z), (5.12, 0, 1.12), 0.06, 0.06, 'galv'); m.turned([(-0.09, 0.05), (0.09, 0.05)], (5.05, 0, 1.0), (0, 1, 0), 'rubber', 16); m.turned([(-0.05, 0.07), (0.05, 0.07)], (5.24, 0, 0.92), (0, 1, 0), 'galv', 16); m.tube([(5.24, 0.05, 0.92), (5.24, 0.12, 0.92), (5.35, 0.13, 1.05), (5.35, 0.2, 1.05)], 0.01, 'galv', 6)
    m.tube([(5.6, 0.07, 0.62), (5.6, 0.07, 0.12)], 0.022, 'galv'); m.tyre((5.6, 0.07, 0.1), 0.1, 0.05, rim='galv'); m.turned([(-0.05, 0.03), (0.12, 0.04), (0.16, 0.02)], (5.9, 0, z + 0.01), (1, 0, 0), 'galv', 14)

def clinker():
    m = Model('clinker'); K = 0.5; h = Hull(5.0, 1.8, 0.8, (0.62, 0.58, 0.98), 0.14, 0.55, 2.35, 0.66); m.at = Matrix.Translation((0, 0, K))
    skin(m, h, 'yellow', 'inside', 0.03, strakes=8, step=0.02); transom(m, h, 'yellow', 'inside', dip=0.1, lap=0.016)
    edge = [(0.0, -0.07), (3.6, -0.07), (4.2, 0.0), (4.55, 0.22), (4.8, 0.55), (5.03, 1.03)]; back = [(4.95, 1.03), (4.7, 0.55), (4.42, 0.24), (4.05, 0.08), (3.5, 0.02), (0.0, 0.02)]; m.slab([(x, -0.024, z) for x, z in edge + back], (0, 0.048, 0), 'yellow', 0.008)
    for q in (1, -1):
        rail(m, h, 0.017, 'rail', q, dz=0.006, out=0.014); rail(m, h, 0.016, 'rail', q, a=0.01, b=0.95, dz=-0.012, out=-0.04, wide=1.1)
        for t in np.linspace(0.05, 0.92, 22): m.tube([(lambda p: (p.x, p.y * q, p.z))(h.at(t, v, -0.034)) for v in np.linspace(0.06, 0.97, 14)], 0.011, 'inside', 5)
        m.tube([(lambda p: (p.x, p.y * q, p.z))(h.at(t, 0.72, -0.05)) for t in np.linspace(0.04, 0.88, 30)], 0.016, 'inside', 6)
        for t in (0.36, 0.62): p = h.at(t, 1); m.box((p.x - 0.09, p.x + 0.09), sorted((q * (p.y - 0.05), q * (p.y + 0.01))), (p.z + 0.018, p.z + 0.045), 'timber', 0.004); m.tube([(p.x, q * (p.y - 0.02), p.z + 0.03), (p.x, q * (p.y - 0.02), p.z + 0.09)], 0.009, 'galv', 8); m.tube([(p.x + 0.045 * math.sin(a), q * (p.y - 0.02), p.z + 0.135 - 0.045 * math.cos(a)) for a in np.linspace(-2.4, 2.4, 14)], 0.008, 'galv', 6)
    for x, w in ((1.55, 0.22), (2.75, 0.22), (3.75, 0.2)):
        y = width(h, x + w / 2, 0.38 + (0.08 if x > 3.5 else 0)); m.box((x - w / 2, x + w / 2), (-y, y), (0.4 + (0.08 if x > 3.5 else 0), 0.43 + (0.08 if x > 3.5 else 0)), 'inside', 0.006)
    y = width(h, 0.06, 0.37); m.box((0.05, 0.62), (-y, y), (0.39, 0.42), 'seat', 0.008); m.box((0.59, 0.61), (-y * 0.9, y * 0.9), (0.12, 0.39), 'seat', 0.004)
    for k in range(5): m.box((0.7, 3.0), (-0.3 + k * 0.125, -0.19 + k * 0.125), (0.13, 0.148), 'inside', 0.003)
    for k, (y, z) in enumerate(((0.2, 0.455), (0.38, 0.45), (0.3, 0.485))): m.beam((1.2 + k * 0.15, y, z), (3.95 - k * 0.2, y - 0.1, z + 0.05), 0.13, 0.022, 'pink', round=0.003)
    for y in (-0.35, -0.47): m.tube([(1.3, y, 0.46), (3.7, y + 0.12, 0.56)], 0.022, 'timber', 10); m.box((3.6, 4.15), (y + 0.06, y + 0.2), (0.56, 0.575), 'timber', 0.006, Matrix.Rotation(-0.04, 4, 'Y'))
    for y in (-0.17, 0.17): m.tube([(0.32, y, 0.4), (0.1, y, 1.42)], 0.02, 'steel', 14)
    for z, x in ((0.95, 0.202), (1.3, 0.126)): m.tube([(x, -0.17, z), (x, 0.17, z)], 0.014, 'steel', 10)
    m.box((1.0, 1.35), (0.05, 0.4), (0.12, 0.32), 'red', 0.03); m.tube([(4.3 + 0.12 * math.cos(a), 0.12 * math.sin(a), 0.42 + a * 0.004) for a in np.linspace(0, 25, 150)], 0.008, 'rope', 6)
    m.at = Matrix.Translation((-0.03, 0, K + 0.56)) @ Matrix.Rotation(math.radians(62), 4, 'Y') @ Matrix.Scale(0.88, 4); outboard(m)
    light_trailer(m, h, K)
    yellow = (0.78, 0.55, 0.004)
    return m.done({'yellow': L.gloss(yellow, 0.3, 0.12, 0.25), 'rail': L.gloss((0.6, 0.6, 0.57), 0.2, 0.2, 0.5), 'inside': L.inside((0.055, 0.06, 0.065), 0.5), 'seat': L.inside((0.36, 0.35, 0.33), 0.4), 'pink': L.inside((0.55, 0.2, 0.17), 0.35), 'red': L.gloss((0.5, 0.02, 0.015)), 'steel': L.steel, 'cowl': L.cowl, 'black': L.black, 'galv': L.galv, 'timber': L.timber, 'rubber': L.rubber, 'rope': L.rope})

if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = {'workboat': workboat, 'clinker': clinker}[name]()
        if 'look' in sys.argv:
            if name == 'workboat': picture(o, '/tmp/s/workboat.png', (13.5, 7, 6.5), (3.2, 0, 1.6), 55); picture(o, '/tmp/s/workboat2.png', (-4.5, 6, 4.5), (2.8, 0, 1.5), 40)
            else: picture(o, '/tmp/s/clinker.png', (3.5, 9, 4.5), (2.4, 0, 0.8), 55); picture(o, '/tmp/s/clinker2.png', (-2.5, 3, 2.6), (1.5, 0, 0.8), 40)
        else: bake(o, int(os.environ.get('SIZE', 4096)))
