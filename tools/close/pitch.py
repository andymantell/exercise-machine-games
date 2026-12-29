# The cricket field by Par Beach, St Martin's, as in P807 (2012): the white pavilion with its flat roof (pavilion), the green artificial wicket (wicket), a goal, the frame of the practice nets (nets),
# the green store on legs (scorebox) and a long low bench (plank). The pavilion's size is from P807, its place from there and the aerial photograph P54; the wicket's place and length from P54. x runs along each,
# y to its back; the front of the pavilion looks along -y. Judged: the pavilion's back, far end and door, how the nets are joined, what the store is for.
from building import *
import looks as L, json
LONG, DEEP, HIGH = 6.9, 2.9, 2.22

def pavilion():
    m = Model('pavilion'); r = random.Random(12); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); box = lambda w, a0, a1, z0, z1, b, f, mat, round=0.004: w.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], b, f, mat, round)
    top = lambda y: HIGH - 0.12 * y / DEEP
    def cladding(w, a0, a1, holes, high):  # painted boards laid level, each lapped over the one below; high(a): the wall's top
        z, step = 0.0, 0.15
        while z < HIGH:
            for a, b in cuts(a0, a1, [h[:2] for h in holes if h[2] < z + 0.08 < h[3]]):
                h0, h1 = min(z + step + 0.012, high(a)), min(z + step + 0.012, high(b))
                if min(h0, h1) > z + 0.01: d = r.uniform(-0.0015, 0.0015); m.sheet([[w.at(a, z, 0.022 + d), w.at(b, z, 0.022 + d)], [w.at(a, h0, 0.008), w.at(b, h1, 0.008)]], 'white', 0.012, smooth=False)
            z += step
        w.plate([(a0, 0), (a1, 0), (a1, high(a1)), (a0, high(a0))] if not holes else [(a0, 0), (a1, 0), (a1, 0.05), (a0, 0.05)], -0.05, 0.004, 'white', 0)
    def cuts(a0, a1, hs):
        out, a = [], a0
        for p, q in sorted(hs):
            if p > a: out.append((a, p))
            a = max(a, q)
        return out + ([(a, a1)] if a < a1 else [])
    wins = [(1.12, 2.08, 1.05, 1.95), (4.38, 5.3, 1.05, 1.95)]
    f = W(0, 0, (1, 0, 0), (0, -1, 0), 1); cladding(f, 0, LONG, wins, lambda a: HIGH)
    for a0, a1, z0, z1 in wins:
        box(f, a0 - 0.02, a1 + 0.02, z0, z1, -0.10, -0.085, 'dark', 0); f.light(a0, a1, z0, z1, 0.05, 'frame', -0.035, 0.05, 'pane', bars=()); am = (a0 + a1) / 2; box(f, am - 0.02, am + 0.02, z0 + 0.04, z1 - 0.04, -0.03, 0.008, 'frame')
        box(f, a0 - 0.06, a1 + 0.06, z0 - 0.05, z0, -0.02, 0.05, 'white'); box(f, a0 - 0.05, a0, z0, z1, 0.0, 0.032, 'white'); box(f, a1, a1 + 0.05, z0, z1, 0.0, 0.032, 'white'); box(f, a0 - 0.05, a1 + 0.05, z1, z1 + 0.05, 0.0, 0.034, 'white')
    b = W(0, DEEP, (-1, 0, 0), (0, 1, 0), 2); cladding(b, -LONG, 0, [], lambda a: top(DEEP)); e = W(LONG, 0, (0, 1, 0), (1, 0, 0), 3); cladding(e, 0, DEEP, [], top)
    g = W(0, 0, (0, -1, 0), (-1, 0, 0), 4); D0, D1 = -1.75, -0.92; cladding(g, -DEEP, 0, [(D0, D1, 0, 1.95)], lambda a: top(-a)); box(g, D0, D1, 0, 1.98, -0.06, -0.05, 'dark', 0); g.boards(D0 + 0.03, D1 - 0.03, 0.02, 1.95, 'navy', 0.13, off=-0.03)
    for a in (D0, D1 - 0.03): box(g, a, a + 0.03, 0, 1.98, -0.05, 0.03, 'white')
    box(g, D0, D1, 1.95, 2.0, -0.05, 0.034, 'white'); m.turned([(0, 0.02), (0.03, 0.02), (0.035, 0.006), (0.05, 0.006), (0.055, 0.02), (0.09, 0.0)], g.at(D1 - 0.12, 0.98, -0.02), g.n, 'galv', 12); m.box((-0.9, -0.05), (0.85, 1.85), (-0.42, -0.12), 'concrete', 0.02)
    for x, y in ((0, 0), (LONG, 0), (0, DEEP), (LONG, DEEP)): m.box((x - 0.035, x + 0.035), (y - 0.035, y + 0.035), (0, top(y) - 0.005), 'white', 0.004)
    # a flat roof of grey felt in lapped lengths, its edges turned down over a white board; the floor's bearers on blocks
    o = 0.12; up = lambda y: HIGH + 0.05 - 0.12 * y / DEEP; n = 7
    for i in range(n): x0, x1 = -o + (LONG + 2 * o) * i / n, -o + (LONG + 2 * o) * (i + 1) / n + 0.05; m.slab([(x0, -o, up(-o) + 0.004 * (i % 2)), (min(x1, LONG + o), -o, up(-o) + 0.004 * (i % 2)), (min(x1, LONG + o), DEEP + o, up(DEEP + o) + 0.004 * (i % 2)), (x0, DEEP + o, up(DEEP + o) + 0.004 * (i % 2))], (0, 0, 0.012), 'felt', 0.003)
    m.slab([(-o, -o, up(-o) - 0.07), (LONG + o, -o, up(-o) - 0.07), (LONG + o, DEEP + o, up(DEEP + o) - 0.07), (-o, DEEP + o, up(DEEP + o) - 0.07)], (0, 0, 0.069), 'greywood', 0.003)
    for y in (0.08, DEEP / 2, DEEP - 0.08):
        m.beam((0.02, y, -0.05), (LONG - 0.02, y, -0.05), 0.075, 0.1, 'greywood')
        for x in np.linspace(0.3, LONG - 0.3, 5): m.box((x - 0.22, x + 0.22), (y - 0.11, y + 0.11), (-0.7, -0.1), 'concrete', 0.012)
    return m.done({'white': L.gloss((0.74, 0.75, 0.73), 0.3, 0.12, 0.25), 'dark': L.black, 'frame': L.dullblack, 'pane': L.pane, 'navy': L.gloss((0.012, 0.022, 0.05), 0.3, 0.2, 0.3), 'galv': L.galv, 'concrete': L.concrete, 'greywood': L.silver(0.4), 'felt': lambda p: (p.mix(p.noise(3, 8, 0.7), (0.1, 0.105, 0.115), (0.2, 0.205, 0.215)), 0.95, 0.0, p.m('MULTIPLY', p.noise(90, 3), 0.0015))})

GROUND = json.load(open('/tmp/close/wicket_ground.json')) if os.path.exists('/tmp/close/wicket_ground.json') else [[0.0] * 60] * 3  # heights along its right edge, middle and left edge every half metre, from the 1 m survey (tools/close/pitch_ground.py)
def wicket():  # 29.4 m of green carpet, its edges frayed, two white lines across it near each end 1.22 m apart, worn where the batsman stands
    m = Model('wicket'); r = random.Random(5); N, HALF, long = len(GROUND[0]) - 1, 1.37, 29.4; h = lambda x, y: float(np.interp(y, (-1.4, 0, 1.4), [np.interp(x / long * N, range(N + 1), g) for g in GROUND])); fray = {}
    def edge(side, x): a = x / 0.7; i = int(a); q = lambda k: fray.setdefault((side, k), r.uniform(-0.02, 0.02) - (0.07 * r.random() if r.random() < 0.15 else 0)); return HALF + q(i) + (q(i + 1) - q(i)) * (a - i) + r.uniform(-0.012, 0.012)
    rows = []
    for i in range(197):
        x = long * i / 196; dip = 0.03 if i in (0, 196) else 0; a, b = edge(-1, x), edge(1, x); rows.append([V((x + (r.uniform(-0.015, 0.015) if i in (0, 196) else 0), y, h(x, y) + 0.03 - dip + 0.006 * math.sin(x * 2.1 + y * 1.7) + 0.004 * math.sin(x * 5.3 - y))) for y in (-a, -a + 0.03, -0.9, -0.45, 0, 0.45, 0.9, b - 0.03, b)])
        for k in (0, -1): rows[-1][k] = rows[-1][k] - V((0, 0, 0.025))
    m.sheet(rows, 'carpet', 0.05, smooth=True)
    for x in (4.64, 5.86, long - 4.64, long - 5.86): m.sheet([[V((x + dx, y, h(x, y) + 0.0355 + 0.006 * math.sin(x * 2.1 + y * 1.7) + 0.004 * math.sin(x * 5.3 - y))) for y in np.linspace(-1.32, 1.32, 13)] for dx in (-0.028, 0.028)], 'line', 0.004, smooth=True)
    def carpet(p): n = p.noise(1.6, 8, 0.7, (0.5, 1, 1)); w = p.noise(70, 2, 0.5, (0.3, 1, 1)); c = p.mix(n, (0.012, 0.115, 0.042), (0.032, 0.205, 0.08)); return p.mix(p.m('MULTIPLY', p.ramp(p.noise(5, 9, 0.75, shift=4), 0.55, 0.8), 0.3), c, (0.16, 0.22, 0.1)), 0.95, 0.0, p.m('MULTIPLY', w, 0.003)
    def line(p): return p.mix(p.ramp(p.noise(6, 8, 0.75), 0.5, 0.75), (0.62, 0.66, 0.6), (0.12, 0.28, 0.14)), 0.9, 0.0, 0.0
    return m.done({'carpet': carpet, 'line': line})

def goal():  # sixteen feet by seven, white tube, no net
    m = Model('goal'); w, t = 2.44, 2.03
    m.tube([(-w, 0, -0.05), (-w, 0, t)], 0.03, 'white', 14); m.tube([(w, 0, -0.05), (w, 0, t)], 0.03, 'white', 14); m.tube([(-w - 0.03, 0, t), (0, 0, t - 0.012), (w + 0.03, 0, t)], 0.03, 'white', 14)
    for s in (-1, 1): m.tube([(s * w, 0, t - 0.03), (s * w, 0.55, t - 0.04), (s * w, 1.3, 0.05)], 0.017, 'white', 10); m.tube([(s * w, 0, 0.04), (s * w, 1.3, 0.04)], 0.017, 'white', 10)
    m.tube([(-w, 1.3, 0.04), (w, 1.3, 0.04)], 0.017, 'white', 10)
    return m.done({'white': L.gloss((0.74, 0.75, 0.73), 0.5, 0.2, 0.4, rough=0.35)})

def nets():  # two rows of posts with rails along and over them
    m = Model('nets'); t, d, w = 2.7, 3.5, 14.4; xs = np.linspace(0, w, 7)
    for y in (0, d):
        for x in xs: m.tube([(x, y, -0.4), (x, y, t)], 0.024, 'galv', 10)
        m.tube([(-0.03, y, t), (w + 0.03, y, t)], 0.021, 'galv', 10)
    for x in xs[::2]: m.tube([(x, 0, t), (x, d, t)], 0.021, 'galv', 10)
    for x, q in ((0, 1), (w, -1)):
        for y in (0, d): m.tube([(x, y, t - 0.1), (x + q * 1.5, y, 0.0)], 0.016, 'galv', 8)
    return m.done({'galv': L.galv})

def scorebox():
    m = Model('scorebox'); w, h, d, z = 2.0, 1.02, 0.55, 0.32
    m.box((0, w), (0.02, d), (z, z + h), 'green', 0.004)
    for a, b in ((0.01, w / 2 - 0.006), (w / 2 + 0.006, w - 0.01)): m.box((a, b), (0, 0.022), (z + 0.02, z + h - 0.03), 'green', 0.003)
    for x in (0.1, w / 2 - 0.13, w / 2 + 0.13, w - 0.1): [m.box((x - 0.05, x + 0.05), (-0.008, 0.0), (q - 0.018, q + 0.018), 'galv', 0.002) for q in (z + 0.18, z + h - 0.2)]
    m.slab([(-0.05, -0.06, z + h + 0.03), (w + 0.05, -0.06, z + h + 0.03), (w + 0.05, d + 0.05, z + h - 0.02), (-0.05, d + 0.05, z + h - 0.02)], (0, 0, 0.022), 'green', 0.003)
    for x in (0.35, w - 0.35):
        for y in (0.08, d - 0.08): m.box((x - 0.04, x + 0.04), (y - 0.04, y + 0.04), (-0.3, z), 'wood', 0.004)
    return m.done({'green': L.gloss((0.012, 0.2, 0.125), 0.35, 0.2, 0.25, rough=0.4), 'galv': L.galv, 'wood': L.silver(0.3)})

def plank():
    m = Model('plank'); m.box((0, 3.4), (0, 0.24), (0.3, 0.345), 'white', 0.006)
    for x in (0.25, 1.7, 3.15): m.box((x - 0.035, x + 0.035), (0.03, 0.21), (-0.15, 0.3), 'white', 0.005)
    m.box((0.2, 3.2), (0.1, 0.135), (0.2, 0.3), 'white', 0.004)
    return m.done({'white': L.gloss((0.66, 0.67, 0.62), 0.5, 0.35, 0.5, rough=0.45)})

if __name__ == '__main__':
    n = next(a for a in sys.argv if a in ('pavilion', 'wicket', 'goal', 'nets', 'scorebox', 'plank')); o = globals()[n](); os.makedirs('/tmp/close', exist_ok=True)
    if 'look' in sys.argv:
        eye, to, lens = {'pavilion': ((-4.5, -9, 1.7), (2.8, 0, 1.0), 38), 'wicket': ((-6.5, 0.3, 5.4), (6, -0.2, 3.6), 32), 'goal': ((-2, -7, 1.7), (0, 0, 1), 40), 'nets': ((-5, -12, 2), (6, 1, 1.3), 32), 'scorebox': ((-1.5, -4, 1.4), (1, 0, 0.7), 45), 'plank': ((-1, -4, 1.4), (1.7, 0, 0.2), 45)}[n]
        picture(o, f'/tmp/s/{n}.png', eye, to, lens, 900, 560)
    else:
        bake(o, int(os.environ.get('SIZE', 2048 if n in ('pavilion', 'wicket') else 1024)))
        if n == 'pavilion': flatten(o, pavilion)  # then tools/close/flat.mjs, or its boards turn grey from afar
