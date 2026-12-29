# Fishing gear as it lies about a yard or a quay, one thing to a model: python gear.py NAME (add `look` for a quick picture). The ground is at 0, x along
# each. Read off the photograph from Cruthers Hill, where they lie behind the boats at Par Beach; the back of each and what is inside it are judged.
import random
from kit import *
import looks as L
wave = lambda r, much: r.uniform(-much, much)
def pot():  # a creel: a slatted floor, five hoops, netting over them, a soft eye let into one side, and old tyre along its feet
    m, r = Model('pot'), random.Random(3); LONG, W, H = 0.72, 0.24, 0.42
    arch = lambda t: (-W * math.cos(math.pi * t) * (1 + 0.1 * math.sin(math.pi * t)), 0.05 + (H - 0.05) * math.sin(math.pi * t) ** 0.62)
    for y in (-0.19, -0.065, 0.065, 0.19): m.beam((0.0, y, 0.035), (LONG, y, 0.035), 0.05, 0.018, 'slat')
    for x in (0.03, LONG / 2, LONG - 0.03): m.beam((x, -W, 0.018), (x, W, 0.018), 0.045, 0.02, 'slat', up=(0, 0, 1))
    for i in range(5): x = 0.02 + i * (LONG - 0.04) / 4; m.tube([(x + wave(r, 0.004), *arch(t)) for t in np.linspace(0, 1, 15)], 0.011 if i in (0, 4) else 0.008, 'bind', 6)
    for t in (0.0, 0.5, 1.0): m.tube([(x, arch(t)[0], arch(t)[1] + 0.004) for x in np.linspace(0, LONG, 4)], 0.011, 'bind', 6)
    N, K = 13, 13; sag = lambda u, v: 0.02 * abs(math.sin(4 * math.pi * u)) * math.sin(math.pi * v)
    at = lambda u, v: (LONG * u, arch(v)[0] * (1 - sag(u, v) * 2), arch(v)[1] - sag(u, v))
    for s in (1, -1):  # the netting, knotted corner to corner
        for k in range(-K, N): p = [(k + s * j if s > 0 else k + K - j, j) for j in range(K + 1)]; p = [at(min(1, max(0, a / N)), b / K) for a, b in p if -0.5 < a < N + 0.5]; len(p) > 1 and m.tube(p, 0.0026, 'net', 4, False)
    for x in (0.02, LONG - 0.02):  # both ends
        for k in range(1, 8): t = k / 8; a, b = arch(t * 0.5 + 0.0), arch(1 - t * 0.5); m.tube([(x, a[0], a[1]), (x, b[0], b[1])], 0.0026, 'net', 4, False); y = -W + 2 * W * t; m.tube([(x, y, 0.04), (x, y, arch(math.acos(max(-1, min(1, -y / W / 1.05))) / math.pi)[1])], 0.0026, 'net', 4, False)
    ring = [(0.36 + 0.075 * math.cos(a), W * 0.35, 0.24 + 0.075 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 13)]; m.tube(ring, 0.007, 'bind', 6)
    for k in range(12): a = k * math.pi / 6; m.tube([(0.36 + 0.13 * math.cos(a), W * 0.93, 0.24 + 0.12 * math.sin(a)), ring[k]], 0.0026, 'net', 4, False)
    m.tube([(0.02, 0.0, H), (-0.06, 0.05, 0.3), (-0.09, 0.02, 0.1), (-0.05, -0.12, 0.015), (0.0, -0.3, 0.012), (0.2, -0.34, 0.012)], 0.006, 'rope', 6)
    return m.done({'slat': L.silver(0.4), 'bind': L.bindrope, 'net': L.netting, 'rope': L.oldrope})
def shell(m, rows, mat, thick): m.sheet(rows, mat, thick, smooth=True)
def rounded(a, b, r, n=6):  # a rectangle with round corners, seen from above
    p = []
    for k, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for i in range(n + 1): t = (k + i / n) * math.pi / 2; p.append((sx * (a - r) + r * math.cos(t), sy * (b - r) + r * math.sin(t)))
    return p + p[:1]
def vessel(name, a, b, r, h, foot, lip, looks, thick=0.012, n=6):  # an open tub: walls that lean in to the foot, a rolled lip, a floor
    m = Model(name); ring = lambda k, z, rr=1.0: [(x * k, y * k, z) for x, y in rounded(a, b, r, n)]; t = np.linspace(0, 1, 7)
    out = [ring(foot + (1 - foot) * q, 0.01 + (h - 0.01) * q) for q in t]; inn = [[(x * (1 - thick / a), y * (1 - thick / b), max(z, 0.03)) for x, y, z in row] for row in out]
    c = [(0, 0, 0.0)] * len(out[0]); m.sheet([c] + out, 'wall', flip=True); m.sheet([[(0, 0, 0.03)] * len(inn[0])] + inn, 'inside'); m.sheet([out[-1], inn[-1]], 'wall')
    m.tube([(x * 1.012, y * 1.012, h - 0.004) for x, y in rounded(a, b, r, n)], lip, 'wall', 8)
    return m, ring
def tub():  # a deep fish tub, ribbed, in plastic coloured where it is placed
    m, ring = vessel('tub', 0.6, 0.45, 0.13, 0.62, 0.84, 0.022, None)
    for q in (0.35, 0.72): z = 0.62 * q; k = 0.84 + 0.16 * q; m.tube([(x * k * 1.004, y * k * 1.004, z) for x, y in rounded(0.6, 0.45, 0.13)], 0.012, 'wall', 6)
    for s in (-1, 1): m.box((s * 0.58 - 0.03, s * 0.58 + 0.03), (-0.13, 0.13), (0.52, 0.6), 'wall', 0.012)
    m.box((-0.45, 0.45), (-0.33, 0.33), (0.028, 0.05), 'water', 0)
    return m.done({'wall': L.plastic, 'inside': L.plastic, 'water': L.pane})
def bucket():  # a round black tub with rope handles
    m, ring = vessel('bucket', 0.33, 0.33, 0.329, 0.42, 0.78, 0.016, None, n=9)
    for s in (-1, 1): m.tube([(s * 0.32, -0.09, 0.38), (s * 0.38, -0.05, 0.31), (s * 0.385, 0.05, 0.31), (s * 0.32, 0.09, 0.38)], 0.011, 'rope', 6)
    return m.done({'wall': L.dullblack, 'inside': L.dullblack, 'rope': L.oldrope})
def trough(): m, ring = vessel('trough', 0.62, 0.38, 0.09, 0.4, 0.86, 0.018, None); return m.done({'wall': L.dullblack, 'inside': L.dullblack})
def buoy(name='buoy', port=False):  # a blown-up float lying on its side, with the eye it is tied by
    m = Model(name); R = 0.2; d = V((1, 0, -0.12)).normalized(); p = [(0.012 + R * (1 - math.cos(a)) * 1.08, R * math.sin(a) * (1 - 0.1 * (a / math.pi) ** 3)) for a in np.linspace(0.06, math.pi * 0.93, 22)]; e = p[-1][0]; o = V((-0.21, 0, R + 0.02)); at = lambda u: o + d * u; cap = 'cap' if port else 'skin'
    if port:  # the end with the eye is moulded in dark blue; the port's letters are brushed on by hand, reading round it, on both sides
        k = next(i for i, q in enumerate(p) if q[0] > 0.33); m.sheet([[at(u) + V((0, math.cos(a), 0)) * r + d.cross(V((0, 1, 0))) * r * math.sin(a) for a in np.linspace(0, 2 * math.pi, 41)] for u, r in p[:k + 1]], 'skin', flip=True)
        m.sheet([[at(u) + V((0, math.cos(a), 0)) * r + d.cross(V((0, 1, 0))) * r * math.sin(a) for a in np.linspace(0, 2 * math.pi, 41)] for u, r in p[k:]], cap, flip=True); us, rs = [q[0] for q in p], [q[1] for q in p]
        S = [(0.33 * math.cos(a), 0.27 + 0.23 * math.sin(a)) for a in np.linspace(0.35, 1.5 * math.pi, 34)] + [(0.33 * math.cos(a), -0.23 + 0.27 * math.sin(a)) for a in np.linspace(0.5 * math.pi, -0.88 * math.pi, 40)[1:]]; C = [(0.34 * math.cos(a), 0.5 * math.sin(a)) for a in np.linspace(0.8, 2 * math.pi - 0.8, 60)]
        for side in (1, -1):
            for path, x0 in ((S, -0.45), (C, 0.4)):
                rows = []
                for i, (x, y) in enumerate(path):
                    q, w = path[min(i + 1, len(path) - 1)], path[max(i - 1, 0)]; t = V((q[0] - w[0], q[1] - w[1])).normalized(); h = 0.085 * (1 + 0.18 * math.sin(i * 0.23 + x0)) * (0.7 if i in (0, len(path) - 1) else 1); row = []
                    for z in (1, 0.33, -0.33, -1): X, Y = (x + x0 - t.y * h * z) * 0.13, (y + t.x * h * z) * 0.13; u = 0.17 - Y; g = side * math.pi / 2 - X / R; r = np.interp(u, us, rs) + 0.0012; row.append(at(u) + V((0, 0, 1)).cross(d).normalized() * r * math.sin(g) + d.cross(V((0, 1, 0))) * r * math.cos(g) * -1)
                    rows.append(row)
                c = sum((V(q) for q in rows[len(rows) // 2]), V()) / 4; n = (rows[1][0] - rows[0][0]).cross(rows[0][1] - rows[0][0]); m.sheet(rows, 'ink', flip=n.dot(rows[0][0] - at(0.2)) < 0)
    else: m.turned(p, o, d, 'skin', 28)
    m.turned([(e, p[-1][1]), (e + 0.02, 0.045), (e + 0.07, 0.04), (e + 0.075, 0.02)], o, d, cap, 28); c = at(e + 0.085); m.tube([c + d * 0.026 * math.sin(a) + V((0, 0.026 * math.cos(a), 0)) for a in np.linspace(0, 2 * math.pi, 13)], 0.012, cap, 8)
    m.tube([c + V((0.01, 0.02, 0)), c + V((0.05, 0.05, -0.08)), (c.x + 0.09, 0.1, 0.01), (c.x + 0.05, 0.22, 0.008), (c.x - 0.1, 0.3, 0.008), (c.x - 0.16, 0.42, 0.008)], 0.006, 'rope', 6)
    return m.done({'skin': L.plastic, 'cap': lambda p: (p.mix(p.noise(6, 5), (0.012, 0.018, 0.09), (0.03, 0.045, 0.16)), 0.5, 0.0, 0.0), 'ink': lambda p: (p.mix(p.ramp(p.noise(50, 4), 0.55, 0.7), (0.012, 0.012, 0.014), (0.2, 0.2, 0.2)), 0.6, 0.0, 0.0), 'rope': L.oldrope})
def portbuoy(): return buoy('portbuoy', True)  # one lettered SC, for Scilly, as registered boats' floats are
def hank():  # rope hung in long loops over the edge of a stack of pots: the edge is at 0.9, y points outward
    m, r = Model('hank'), random.Random(4); m.at = Matrix.Translation((0, 0, 0.9))
    for k in range(17):
        w, down, x0, out, tw, ph = r.uniform(0.1, 0.2), r.uniform(0.42, 0.74), r.uniform(-0.13, 0.13), r.uniform(0.02, 0.09), r.uniform(-0.05, 0.05), r.uniform(0, 6); n = 44; path = []
        for i in range(n + 1):
            a = 2 * math.pi * i / n; q = (1 - math.cos(a)) / 2; pinch = 0.45 + 0.75 * q; x = x0 * (0.5 + q) + w * math.sin(a) * pinch + tw * q + 0.01 * math.sin(a * 5 + ph); z = -down * q ** 0.8 + 0.028 + 0.035 * (k % 4) * (1 - q)
            path.append((x, -0.22 * (1 - q) ** 5 + out * min(1, q * 4) + 0.01 * math.sin(a * 3 + ph), z))
        m.tube(path, 0.0105, 'green' if k % 5 in (1, 3) else 'pale', 6, False)
    m.tube([(-0.12, -0.02, 0.09), (-0.06, 0.07, 0.03), (0.02, 0.1, -0.02), (0.1, 0.07, 0.03), (0.14, -0.02, 0.09)], 0.0105, 'pale', 6); m.tube([(0.03, 0.1, -0.02), (0.05, 0.12, -0.3), (0.0, 0.13, -0.62), (0.03, 0.12, -0.84)], 0.009, 'green', 6)
    return m.done({'green': L.netting, 'pale': L.oldrope})
def coil():  # old rope thrown down in a heap
    m, r = Model('coil'), random.Random(8)
    for k in range(13):
        a0, R, z, cx, cy, tip = r.uniform(0, 6.3), r.uniform(0.16, 0.36), 0.02 + 0.026 * k, wave(r, 0.09), wave(r, 0.09), r.uniform(0, 0.5) * 0.2; n = 46
        m.tube([(cx + R * math.cos(a0 + i * 0.21) * (1 + 0.1 * math.sin(i * 0.5 + k)), cy + R * math.sin(a0 + i * 0.21) * 0.9, max(0.012, z * (1.15 - R * 1.6) + 0.1 * tip + 0.03 * math.sin(i * 0.34 + k * 2))) for i in range(n)], 0.012, 'green' if k % 4 == 1 else 'pale', 6)
    return m.done({'green': L.netting, 'pale': L.oldrope})
def sacks():  # a pallet of filled plastic sacks, five courses, each lapped across the last
    m, r = Model('sacks'), random.Random(5)
    for y in (-0.36, 0.0, 0.36): m.box((-0.52, 0.52), (y - 0.045, y + 0.045), (0.0, 0.1), 'slat', 0.004)
    for k in range(6): x = -0.5 + k * 0.2; m.box((x - 0.05, x + 0.05), (-0.42, 0.42), (0.1, 0.12), 'slat', 0.004)
    for c in range(5):
        for i in range(2):
            for j in range(1 if c % 2 else 1):
                cx = (i - 0.5) * 0.52 + wave(r, 0.02); cy = wave(r, 0.02); a, b, h = 0.268, 0.41, 0.066; z = 0.18 + c * 0.108; s = r.uniform(0, 9); q = np.linspace(-1, 1, 15)
                puff = lambda u, v: (1 - abs(u) ** 5) ** 0.36 * (1 - abs(v) ** 7) ** 0.36
                for up in (1, -1): m.sheet([[(cx + a * u * (1 - 0.05 * abs(v) ** 3), cy + b * v * (1 - 0.05 * abs(u) ** 3), z + up * h * puff(u, v) * (1 + 0.1 * math.sin(u * 5 + s) * math.cos(v * 4 + s)) + 0.006 * math.sin(v * 21 + s) * abs(u) ** 2) for v in q] for u in q], 'sack', flip=up < 0)
    return m.done({'sack': L.sack, 'slat': L.silver(0.5)})
def block():  # a cast concrete block of the kind that weighs down moorings, with its lifting eye
    m = Model('block'); m.box((0, 1.0), (-0.32, 0.32), (-0.25, 0.6), 'cast', 0.022); m.tube([(0.44, 0, 0.59), (0.44, 0, 0.65), (0.47, 0, 0.68), (0.53, 0, 0.68), (0.56, 0, 0.65), (0.56, 0, 0.59)], 0.01, 'rust', 8)
    return m.done({'cast': L.band, 'rust': L.rust})
def baulk():  # a squared timber from the sea, split along its grain and worn at the ends
    m, r = Model('baulk'), random.Random(2); W, H, LONG = 0.11, 0.1, 3.3; prof = [(a, b) for a, b in rounded(W, H, 0.022, 3)][:-1]; rows = []
    for x in np.linspace(0, LONG, 60):
        e = min(x, LONG - x); k = 1 - 0.22 * math.exp(-e / 0.05); rows.append([(x, a * k + 0.012 * math.sin(x * 1.3) + 0.004 * math.sin(x * 11 + i), H + b * k + 0.006 * math.sin(x * 2.1 + 1) + 0.003 * math.sin(x * 17 + i * 2) - (0.02 if i == 5 and 0.4 < x < 2.6 else 0)) for i, (a, b) in enumerate(prof)])
    m.sheet([r_ + r_[:1] for r_ in rows], 'wood', flip=True)
    for row, f in ((rows[0], (-0.004, 0, 0)), (rows[-1], (0.004, 0, 0))): m.slab(row, f, 'wood', 0)
    for x in (0.35, 1.7, 2.9): m.turned([(0, 0.013), (0.012, 0.012), (0.014, 0.004)], (x, 0.02, 2 * H - 0.004), (0, 0, 1), 'rust', 10)
    return m.done({'wood': L.silver(0.75), 'rust': L.rust})
def canoe():  # an old glass-fibre sea kayak: a peaked deck, a round cockpit behind the middle with a black rim. White, coloured where it is placed
    m = Model('canoe'); LONG = 4.1; B = lambda x: 0.29 * max(0, 1 - abs(2 * x / LONG - 1) ** 2.1) ** 0.95 + 0.004; keel = lambda x: 0.2 * abs(2 * x / LONG - 1) ** 3.6; sheer = lambda x: 0.23 + 0.13 * abs(2 * x / LONG - 1) ** 2.4
    peak = lambda x: sheer(x) + 0.1 * (B(x) / 0.29) ** 0.8; CX, CA, CB = 1.85, 0.36, 0.2; rows = []; hole = lambda x, y: ((x - CX) / CA) ** 2 + (y / CB) ** 2
    xs = np.linspace(0, LONG, 120); n = 26
    for x in xs:
        b = B(x); ring = [(x, b * (2 * j / n - 1), peak(x) - (peak(x) - sheer(x)) * abs(2 * j / n - 1) ** 1.25 - (0.0 if hole(x, b * (2 * j / n - 1)) > 1 else 0.24)) for j in range(n + 1)]
        ring += [(x, b * math.cos(a), sheer(x) - (sheer(x) - keel(x)) * math.sin(a) ** 0.75) for a in np.linspace(0, math.pi, 18)[1:]]; rows.append(ring)
    cx = lambda i, j: 'dark' if j < n and hole((xs[i] + xs[min(i + 1, 119)]) / 2, B(xs[i]) * (2 * (j + 0.5) / n - 1)) < 1.17 else 'shell'
    m.sheet(rows, 'shell', face=cx); m.tube([(CX + CA * 1.04 * math.cos(a), CB * 1.06 * math.sin(a), peak(CX + CA * math.cos(a)) - (peak(CX) - sheer(CX)) * (abs(CB * math.sin(a)) / B(CX)) ** 1.25 + 0.016) for a in np.linspace(0, 2 * math.pi, 41)], 0.03, 'dark', 8)
    for q in (-1, 1): m.tube([(x, q * (B(x) + 0.002), sheer(x)) for x in xs[1:-1]], 0.007, 'dark', 6)
    for x, d in ((0.03, -1), (LONG - 0.03, 1)): m.tube([(x, 0, sheer(x)), (x + d * 0.06, 0, sheer(x) + 0.02), (x + d * 0.09, 0, sheer(x) - 0.03)], 0.007, 'dark', 6)
    return m.done({'shell': L.plastic, 'dark': L.black})
def punt():  # an old open boat, its bow standing up out of the grass and its stern sunk in the ground: fitted to the edges the photograph shows, within a pixel. The part that is buried is judged
    m = Model('punt'); LONG, B, RAKE, UP, HEEL, HIGH = 2.7, 0.56, 0.83, 0.516, -0.154, 0.93; f = lambda s: 1 - min(1, s / 1.5)
    b = lambda s: B * (1 - f(s) ** 2) ** 0.8 * (1 - 0.1 * max(0, s - 1.7) ** 2) + 0.006; top = lambda s: 0.55 + 0.14 * f(s) ** 2; keel = lambda s: 0.69 * (1 - (min(s, RAKE) / RAKE) ** (1 / 1.7))
    def at(s, y, z):  # from the boat to the ground it lies in: heeled, then tipped back about the head of the stem
        z -= 0.69; y, z = y * math.cos(HEEL) - z * math.sin(HEEL), y * math.sin(HEEL) + z * math.cos(HEEL); return (s * math.cos(UP) + z * math.sin(UP), y, HIGH + z * math.cos(UP) - s * math.sin(UP))
    def section(s, k):  # k: how far in from the outside
        w, t, lo = max(0.001, b(s) - k), top(s), min(top(s) - 0.004, keel(s) + k * 1.2); return [at(s, w * math.copysign(abs(math.sin(a)) ** 0.75, a), lo + (t - lo) * (1 - math.cos(a))) for a in np.linspace(-math.pi / 2, math.pi / 2, 25)]
    xs = [LONG * q ** 1.7 for q in np.linspace(0, 1, 44)]; out = [section(s, 0) for s in xs]; inn = [section(max(s, 0.03), 0.014) for s in xs]
    m.sheet(out, 'shell', flip=True, smooth=True); m.sheet(inn, 'inside', smooth=True)
    for j in (0, -1): m.tube([row[j] for row in out], 0.019, 'rail', 7); m.tube([row[j] for row in inn[4:]], 0.012, 'rail', 6)  # rubbing strake and inwale
    m.tube([at(RAKE * q ** 1.7 - 0.006, 0, 0.7 * (1 - q)) for q in np.linspace(0, 1, 14)] + [at(s, 0, -0.008) for s in (1.2, 1.8, LONG)], 0.016, 'shell', 7)  # stem band and keel
    n = np.linspace(0.02, 0.26, 7); m.sheet([[at(s, -b(s) * 0.94, top(s) - 0.012), at(s, b(s) * 0.94, top(s) - 0.012)] for s in n], 'rail', 0.022)  # the knee in the bow
    for s in (1.02, 1.95): w = b(s) - 0.02; m.sheet([[at(s + d, -w, top(s) - 0.17), at(s + d, w, top(s) - 0.17)] for d in (0, 0.2)], 'rail', 0.024)  # thwarts
    for s in (0.62, 0.9, 1.2, 1.5, 1.8): m.tube([V(p) for p in section(s, 0.02)[1:-1]], 0.011, 'inside', 5)  # ribs
    return m.done({'shell': L.gloss((0.2, 0.172, 0.172), 0.3, 0.6, 0.6, (0.3, 0.26, 0.23), 0.75), 'inside': L.inside((0.52, 0.45, 0.39), 0.5), 'rail': L.silver(0.35)})
def ivy():  # ivy and bramble up the foot of a wall: 1.8 m of it along x, the wall at y = 0, growing out towards -y and thinning to runners at the top. For any old wall; its shape is made up
    m, r = Model('ivy'), random.Random(12); LONG = 1.8
    high = lambda x: 0.5 + 0.62 * math.sin(math.pi * min(1, max(0, x / LONG))) ** 0.7 + 0.2 * math.sin(x * 5.1 + 1) + 0.1 * math.sin(x * 13); out = lambda x, z: (0.1 + 0.3 * max(0, 1 - z / high(x)) ** 0.8) * (0.75 + 0.2 * math.sin(x * 7 + z * 5) + 0.12 * math.sin(x * 17 - z * 11)) * min(1, 5 * x / LONG + 0.35, 5 * (1 - x / LONG) + 0.35)
    m.sheet([[(x, -0.62 * out(x, z * high(x) * 0.94), z * high(x) * 0.94 - 0.1) for z in np.linspace(0, 1, 9)] for x in np.linspace(0.05, LONG - 0.05, 19)], 'dark')
    for k in range(7):  # runners feeling their way up the stones
        x = r.uniform(0.2, LONG - 0.2); z = high(x) * 0.8; pts = [(x, -0.04, z)]
        for i in range(6): x += wave(r, 0.09); z += r.uniform(0.04, 0.13); pts.append((x, -0.025, z))
        m.tube(pts, 0.004, 'stem', 5)
        for q in pts[1:]: leaf(m, r, q[0] + wave(r, 0.04), q[1] - 0.02, q[2] + wave(r, 0.03), 0.05)
    n = 0
    while n < 1750:
        x, t = r.uniform(-0.04, LONG + 0.04), r.random() ** 0.85; z = t * high(x)
        leaf(m, r, x, -out(x, z) * r.uniform(0.72, 1.08) - 0.01, z + 0.02, r.uniform(0.045, 0.085)); n += 1
    return m.done({'dark': L.under, 'stem': L.timber, 'leaf': L.leaf})
def leaf(m, r, x, y, z, size):  # one leaf of five points, folded a little along its rib, hanging out and down
    f = V((wave(r, 0.7), -1, r.uniform(0.0, 0.95))).normalized(); d = V((wave(r, 0.8), 0, -1)); d = (d - f * d.dot(f)).normalized(); s = d.cross(f); o = V((x, y, z)); at = lambda a, b, c: o + s * a * size + d * b * size + f * c * size
    rib = [at(0, -0.45, 0), at(0, 0.1, -0.1), at(0, 0.62, 0.02)]
    for q in (-1, 1): edge = [at(q * 0.42, -0.5, 0.08), at(q * 0.52, 0.02, 0.12), at(q * 0.16, 0.3, 0.02)]; m.sheet([rib, edge], 'leaf', flip=q < 0, smooth=False)
def can():  # a plastic fuel can, faded red
    m = Model('can'); W, D, H = 0.17, 0.095, 0.33; prof = rounded(W, D, 0.03, 4); rows = [[(0, 0, 0)] * len(prof)]
    for z, k in ((0, 0.9), (0.012, 1), (0.1, 1), (0.108, 0.975), (0.122, 0.975), (0.13, 1), (0.22, 1), (0.228, 0.975), (0.242, 0.975), (0.25, 1), (0.29, 0.97), (0.315, 0.8), (H, 0.6)): rows.append([(x * k, y * k, z) for x, y in prof])
    m.sheet(rows + [[(0, 0, H)] * len(prof)], 'skin', flip=True); m.tube([(-0.09, 0, H - 0.02), (-0.075, 0, H + 0.045), (-0.02, 0, H + 0.055), (0.05, 0, H + 0.045), (0.065, 0, H - 0.01)], 0.014, 'skin', 8)
    m.turned([(-0.03, 0.032), (0.0, 0.032), (0.002, 0.026), (0.03, 0.026), (0.034, 0.022), (0.034, 0.0)], (0.12, 0, H - 0.02), V((0.45, 0, 1)).normalized(), 'cap', 16)
    return m.done({'skin': L.plastic, 'cap': L.dullblack})
def axle():  # a loose axle off some old trailer, two worn tyres still on it: a square bar with a stub and hub at each end, the plates its springs sat on, one tyre gone soft
    m = Model('axle'); R = 0.36; m.beam((0, -0.5, R), (0, 0.5, R + 0.004), 0.075, 0.075, 'rust', round=0.008)
    for s in (-1, 1):
        m.turned([(0, 0.045), (0.12, 0.04), (0.125, 0.075), (0.15, 0.08), (0.27, 0.07), (0.29, 0.045), (0.33, 0.04), (0.335, 0.0)], (0, s * 0.48, R), (0, s, 0), 'rust', 20); m.tyre((0, s * 0.68, R), R, 0.21, (0.02 * s, 1, 0.012 * s), mat='rubber' if s > 0 else 'worn')
        m.box((-0.07, 0.07), (s * 0.34 - 0.045, s * 0.34 + 0.045), (R + 0.037, R + 0.05), 'rust', 0.003)
        for x in (-0.055, 0.055):
            for y in (-0.03, 0.03): m.turned([(-0.11, 0.008), (0.03, 0.008), (0.031, 0.0)], (x, s * 0.34 + y, R + 0.05), (0, 0, 1), 'rust', 6)
        m.box((-0.07, 0.07), (s * 0.34 - 0.045, s * 0.34 + 0.045), (R - 0.052, R - 0.04), 'rust', 0.003)
    m.tube([(0.03, -0.42, R + 0.03), (0.09, -0.2, R - 0.09), (0.08, 0.1, R - 0.2), (0.12, 0.2, 0.02), (0.3, 0.32, 0.015)], 0.007, 'rubber', 6)
    return m.done({'rust': L.rust, 'rubber': L.rubber, 'worn': L.rubber})
ALL = {f.__name__: f for f in (pot, tub, bucket, trough, buoy, portbuoy, coil, hank, sacks, block, baulk, canoe, punt, ivy, can, axle)}
def inside_out(o):  # which of the faces first met from around it have their backs to the eye: they would bake dark
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); bad = n = 0; c = sum((V(p) for p in o.bound_box), V()) / 8; size = max(o.dimensions)
    for i in range(400):
        z = 1 - 2 * (i + 0.5) / 400; a = i * 2.39996; d = V((math.sqrt(1 - z * z) * math.cos(a), math.sqrt(1 - z * z) * math.sin(a), z)); r = random.Random(i); to = c + V([(r.random() - 0.5) * q * 0.8 for q in o.dimensions]); hit = o.ray_cast(to + d * size * 2, -d)
        if hit[0]: n += 1; bad += hit[2].dot(-d) > 0
    return bad / max(1, n)
if __name__ == '__main__':
    for name in [a for a in sys.argv[1:] if a in ALL] or ALL:
        o = ALL[name](); print(name, 'inside out:', round(inside_out(o), 3))
        if 'look' in sys.argv:
            big = name in ('baulk', 'canoe', 'punt'); picture(o, f'/tmp/s/g_{name}.png', (3.6, -2.6, 1.8) if big else (1.5, -1.5, 1.2), (1.9, 0, 0.1) if big else (0.2 if name in ('pot', 'block') else 0, 0, 0.2), 40 if big else 50, 600, 400, 6); bpy.data.objects.remove(o)
        else: bake(o, int(os.environ.get('SIZE', 1024))); bpy.data.objects.remove(o)
