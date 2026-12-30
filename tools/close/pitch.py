# The cricket field by Par Beach, St Martin's, as in P807 (2012): the white pavilion with its flat roof (pavilion), the green artificial wicket (wicket), a goal, the frame of the practice nets (nets),
# the green store on legs (scorebox) and a long low bench (plank). Sizes and places are from P807, P808 and P809, whose cameras were solved anew from the pavilion, the wicket, the hut and the hill's skyline,
# and agree with the aerial photograph P54 and the 1 m laser heights. x runs along each, y to its back; the front of the pavilion looks along -y.
# Judged: the pavilion's back and far end, its door's look, how the nets are joined and how deep they are, what the store is for.
from building import *
import looks as L, json
LONG, DEEP, HIGH = 6.4, 2.9, 1.98

def greywood(p): g = p.noise(6, 8, 0.7, (0.15, 1, 4)); return p.mix(g, (0.12, 0.115, 0.105), (0.34, 0.33, 0.31)), 0.88, 0.0, p.m('MULTIPLY', g, 0.002)  # bare boards gone grey

def pavilion():
    m = Model('pavilion'); r = random.Random(12); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); box = lambda w, a0, a1, z0, z1, b, f, mat, round=0.004: w.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], b, f, mat, round)
    top = lambda y: HIGH - 0.12 * y / DEEP
    def cladding(w, a0, a1, holes, high):  # smooth and painted white, in one flat face round its openings; high(a): the wall's top
        for a, b in cuts(a0, a1, [h[:2] for h in holes]): w.plate([(a, 0), (b, 0), (b, high(b)), (a, high(a))], -0.05, 0.008, 'white', 0)
        for a, b, z0, z1 in holes:
            if z0 > 0.02: w.plate([(a, 0), (b, 0), (b, z0), (a, z0)], -0.05, 0.008, 'white', 0)
            w.plate([(a, z1), (b, z1), (b, high(b)), (a, high(a))], -0.05, 0.008, 'white', 0)
    def cuts(a0, a1, hs):
        out, a = [], a0
        for p, q in sorted(hs):
            if p > a: out.append((a, p))
            a = max(a, q)
        return out + ([(a, a1)] if a < a1 else [])
    wins = [(1.3, 2.2, 0.98, 1.88), (4.3, 5.18, 0.98, 1.88)]  # close under the roof
    f = W(0, 0, (1, 0, 0), (0, -1, 0), 1); cladding(f, 0, LONG, wins, lambda a: HIGH)
    for a0, a1, z0, z1 in wins:
        box(f, a0 - 0.02, a1 + 0.02, z0, z1, -0.10, -0.085, 'dark', 0); f.light(a0, a1, z0, z1, 0.05, 'frame', -0.035, 0.05, 'pane', bars=()); am = (a0 + a1) / 2; box(f, am - 0.02, am + 0.02, z0 + 0.04, z1 - 0.04, -0.03, 0.008, 'frame')
        box(f, a0 - 0.03, a1 + 0.03, z0 - 0.03, z0, -0.02, 0.03, 'white')
    b = W(0, DEEP, (-1, 0, 0), (0, 1, 0), 2); cladding(b, -LONG, 0, [], lambda a: top(DEEP)); e = W(LONG, 0, (0, 1, 0), (1, 0, 0), 3); cladding(e, 0, DEEP, [], top)
    g = W(0, 0, (0, -1, 0), (-1, 0, 0), 4); D0, D1 = -1.2, -0.36; cladding(g, -DEEP, 0, [(D0, D1, 0, 1.82)], lambda a: top(-a)); box(g, D0, D1, 0, 1.84, -0.06, -0.05, 'dark', 0); g.boards(D0 + 0.03, D1 - 0.03, 0.02, 1.82, 'navy', 0.13, off=-0.03)
    for a in (D0, D1 - 0.03): box(g, a, a + 0.03, 0, 1.84, -0.05, 0.03, 'white')
    box(g, D0, D1, 1.82, 1.86, -0.05, 0.034, 'white'); m.turned([(0, 0.02), (0.03, 0.02), (0.035, 0.006), (0.05, 0.006), (0.055, 0.02), (0.09, 0.0)], g.at(D1 - 0.12, 0.98, -0.02), g.n, 'galv', 12); m.box((-0.9, -0.05), (0.3, 1.3), (-0.42, -0.12), 'concrete', 0.02)
    for x, y in ((0, 0), (LONG, 0), (0, DEEP), (LONG, DEEP)): m.box((x - 0.035, x + 0.035), (y - 0.035, y + 0.035), (0, top(y) - 0.005), 'white', 0.004)
    # a flat roof of grey felt in lapped lengths, its edges turned down over a pale grey board; the floor's bearers on blocks
    o = 0.12; up = lambda y: HIGH + 0.05 - 0.12 * y / DEEP; n = 7
    for i in range(n): x0, x1 = -o + (LONG + 2 * o) * i / n, -o + (LONG + 2 * o) * (i + 1) / n + 0.05; m.slab([(x0, -o, up(-o) + 0.004 * (i % 2)), (min(x1, LONG + o), -o, up(-o) + 0.004 * (i % 2)), (min(x1, LONG + o), DEEP + o, up(DEEP + o) + 0.004 * (i % 2)), (x0, DEEP + o, up(DEEP + o) + 0.004 * (i % 2))], (0, 0, 0.012), 'felt', 0.003)
    m.slab([(-o, -o, up(-o) - 0.07), (LONG + o, -o, up(-o) - 0.07), (LONG + o, DEEP + o, up(DEEP + o) - 0.07), (-o, DEEP + o, up(DEEP + o) - 0.07)], (0, 0, 0.069), 'edge', 0.003)
    for y in (0.08, DEEP / 2, DEEP - 0.08):
        m.beam((0.02, y, -0.05), (LONG - 0.02, y, -0.05), 0.075, 0.1, 'greywood')
        for x in np.linspace(0.3, LONG - 0.3, 5): m.box((x - 0.22, x + 0.22), (y - 0.11, y + 0.11), (-0.7, -0.1), 'concrete', 0.012)
    return m.done({'white': L.gloss((0.8, 0.8, 0.78), 0.12, 0.05, 0.1, rough=0.6), 'dark': L.black, 'frame': L.dullblack, 'pane': L.pane, 'navy': L.gloss((0.012, 0.022, 0.05), 0.3, 0.2, 0.3), 'galv': L.galv, 'concrete': L.concrete, 'edge': L.gloss((0.4, 0.4, 0.39), 0.4, 0.3, 0.4, rough=0.6), 'greywood': greywood, 'felt': lambda p: (p.mix(p.noise(3, 8, 0.7), (0.1, 0.105, 0.115), (0.2, 0.205, 0.215)), 0.95, 0.0, p.m('MULTIPLY', p.noise(90, 3), 0.0015))})

GROUND = json.load(open('/tmp/close/wicket_ground.json')) if os.path.exists('/tmp/close/wicket_ground.json') else [[0.0] * 60] * 3  # heights along its right edge, middle and left edge every half metre, from the 1 m survey (tools/close/pitch_ground.py)
def wicket():  # 28.5 m of green carpet, its edges frayed, two white lines across it near each end 1.22 m apart (the near ones measured in P807, the far ones a pitch of 20.12 m on), worn where the batsman stands
    m = Model('wicket'); r = random.Random(5); N, HALF, long = len(GROUND[0]) - 1, 1.37, 28.5; h = lambda x, y: float(np.interp(y, (-1.4, 0, 1.4), [np.interp(x / long * N, range(N + 1), g) for g in GROUND])); fray = {}
    def edge(side, x): a = x / 0.7; i = int(a); q = lambda k: fray.setdefault((side, k), r.uniform(-0.02, 0.02) - (0.07 * r.random() if r.random() < 0.15 else 0)); return HALF + q(i) + (q(i + 1) - q(i)) * (a - i) + r.uniform(-0.012, 0.012)
    rows = []
    for i in range(197):
        x = long * i / 196; dip = 0.075 if i in (0, 196) else 0; a, b = edge(-1, x), edge(1, x); rows.append([V((x + (r.uniform(-0.015, 0.015) if i in (0, 196) else 0), y, h(x, y) + 0.075 - dip + 0.006 * math.sin(x * 2.1 + y * 1.7) + 0.004 * math.sin(x * 5.3 - y))) for y in (-a, -a + 0.14, -0.9, -0.45, 0, 0.45, 0.9, b - 0.14, b)])
        for k in (0, -1): rows[-1][k] = rows[-1][k] - V((0, 0, 0.11))  # it lies 7 cm up with its edges let down: the game draws the ground up to 8 cm off the survey, and it came through
    m.sheet(rows, 'carpet', 0.05, smooth=True)
    for x in (5.5, 6.72, 24.4, 25.62): m.sheet([[V((x + dx, y, h(x, y) + 0.083 + 0.006 * math.sin(x * 2.1 + y * 1.7) + 0.004 * math.sin(x * 5.3 - y))) for y in np.linspace(-1.32, 1.32, 13)] for dx in (-0.028, 0.028)], 'line', 0.004, smooth=True)
    def carpet(p): n = p.noise(1.6, 8, 0.7, (0.5, 1, 1)); w = p.noise(70, 2, 0.5, (0.3, 1, 1)); c = p.mix(n, (0.014, 0.125, 0.034), (0.036, 0.225, 0.066)); return p.mix(p.m('MULTIPLY', p.ramp(p.noise(5, 9, 0.75, shift=4), 0.55, 0.8), 0.3), c, (0.16, 0.22, 0.1)), 0.95, 0.0, p.m('MULTIPLY', w, 0.003)
    def line(p): return p.mix(p.ramp(p.noise(6, 8, 0.75), 0.5, 0.75), (0.62, 0.66, 0.6), (0.12, 0.28, 0.14)), 0.9, 0.0, 0.0
    return m.done({'carpet': carpet, 'line': line})

def goal():  # twelve feet by six, as in P807: white tube, no net
    m = Model('goal'); w, t = 1.83, 1.83
    m.tube([(-w, 0, -0.05), (-w, 0, t)], 0.03, 'white', 14); m.tube([(w, 0, -0.05), (w, 0, t)], 0.03, 'white', 14); m.tube([(-w - 0.03, 0, t), (0, 0, t - 0.012), (w + 0.03, 0, t)], 0.03, 'white', 14)
    for s in (-1, 1): m.tube([(s * w, 0, t - 0.03), (s * w, 0.55, t - 0.04), (s * w, 1.3, 0.05)], 0.017, 'white', 10); m.tube([(s * w, 0, 0.04), (s * w, 1.3, 0.04)], 0.017, 'white', 10)
    m.tube([(-w, 1.3, 0.04), (w, 1.3, 0.04)], 0.017, 'white', 10)
    return m.done({'white': L.gloss((0.74, 0.75, 0.73), 0.5, 0.2, 0.4, rough=0.35)})

def nets():  # two rows of posts with a rail along the top of each, six bays, beginning beside the store; no netting on them in 2012
    m = Model('nets'); t, d, w = 2.0, 3.0, 14.4; xs = np.linspace(0, w, 7)
    for y in (0, d):
        for x in xs: m.tube([(x, y, -0.9), (x, y, t)], 0.03, 'steel', 10)
        m.tube([(-0.03, y, t), (w + 0.03, y, t)], 0.028, 'steel', 10)
    for x in xs: m.tube([(x, 0, t), (x, d, t)], 0.024, 'steel', 10)
    return m.done({'steel': L.gloss((0.1, 0.11, 0.115), 0.4, 0.3, 0.4, rough=0.6)})

def scorebox():  # P807 has it end to end: two dark legs, two pale patches on its top edge, four small pale fittings
    m = Model('scorebox'); w, h, d, z = 1.9, 1.2, 0.55, 0.42
    m.box((0, w), (0.02, d), (z, z + h), 'green', 0.004)
    for a, b in ((0.01, w / 2 - 0.006), (w / 2 + 0.006, w - 0.01)): m.box((a, b), (0, 0.022), (z + 0.02, z + h - 0.03), 'green', 0.003)
    for x in (0.4, 0.71): [m.box((x * w - 0.045, x * w + 0.045), (-0.01, 0.0), (q - 0.025, q + 0.025), 'pale', 0.003) for q in (z + h * 0.22, z + h * 0.73)]
    m.slab([(-0.03, -0.04, z + h + 0.02), (w + 0.03, -0.04, z + h + 0.02), (w + 0.03, d + 0.04, z + h - 0.02), (-0.03, d + 0.04, z + h - 0.02)], (0, 0, 0.022), 'green', 0.003)
    for x in (0.57, 0.87): m.box((x * w - 0.1, x * w + 0.1), (-0.045, -0.006), (z + h - 0.07, z + h + 0.045), 'pale', 0.004)
    for x in (0.28, 0.77):
        for y in (0.08, d - 0.08): m.box((x * w - 0.055, x * w + 0.055), (y - 0.05, y + 0.05), (-0.35, z), 'dark', 0.004)
    return m.done({'green': L.gloss((0.012, 0.2, 0.125), 0.25, 0.12, 0.2, rough=0.4), 'pale': L.gloss((0.7, 0.71, 0.68), 0.3, 0.2, 0.3), 'dark': L.dullblack})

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
