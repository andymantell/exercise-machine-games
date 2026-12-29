# The boarded barn between St Martin's campsite and Middle Town that the old Zetor stands in front of (packshed), and what is kept along its wall (clutter).
# x runs east and y north; the origin is its north-west corner, and the ground there is 0. Its size and roof are from the laser survey, its north side from one photograph
# (2017) whose camera was solved from the barns themselves, good to 20 cm. The gables and the south side, with what is left of a lean-to at each end, are judged.
# What lies along the wall is judged too: nothing shows it, only that the farm kept things there.
from building import *
import looks as L
LONG, DEEP, EAVE, RIDGE, LOW = 14.2, 7.3, 3.75, 4.93, -0.45; MID = -DEEP / 2

def packshed():
    m = Model('packshed'); r = random.Random(17); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed)
    # ---- the north side: s = -x, from the east end at the left to the west end at the right
    f = W(0, 0, (-1, 0, 0), (0, 1, 0), 3); D0, D1, HEAD, TOP = -7.42, -5.07, 3.02, 3.55; back = lambda w, a, b, z0, z1: w.plate([(a, z0), (b, z0), (b, z1), (a, z1)], -0.06, -0.012, 'dark', 0)
    back(f, -LONG, D0, LOW, TOP); back(f, D1, 0, LOW, TOP); back(f, D0, D1, HEAD, TOP)
    P0, P1, SILL, LINTEL = -13.42, -12.52, 0.2, 2.16  # the small door for people, at the left end (Andy's word for it; no photograph yet, so its look is judged)
    f.boards(-LONG, P0 - 0.07, 0.12, 3.27, 'warm', 0.11, 0.022, 0.0, gap=0.035); f.boards(P1 + 0.07, -11.2, 0.06, 3.27, 'pale', 0.15); f.boards(P0 - 0.07, P1 + 0.07, LINTEL + 0.06, 3.27, 'pale', 0.15)
    for a, b, z0, z1 in ((P0 - 0.08, P0 - 0.005, 0.08, LINTEL + 0.005), (P1 + 0.005, P1 + 0.08, 0.08, LINTEL + 0.005), (P0 - 0.1, P1 + 0.1, LINTEL + 0.005, LINTEL + 0.1)): f.plate([(a, z0), (b, z0), (b, z1), (a, z1)], -0.02, 0.05, 'bright', 0.004)
    f.boards(P0, P1, SILL + 0.02, LINTEL - 0.005, 'grey', 0.128, 0.022, 0.0, gap=0.005)
    for z in (0.52, 1.78): f.strap(P0, z, 1, 0.62, 'rust', off=0.029, high=0.05)
    f.plate([(P1 - 0.2, 1.1), (P1 - 0.13, 1.1), (P1 - 0.13, 1.32), (P1 - 0.2, 1.32)], 0.026, 0.032, 'rust', 0.002); m.tube([f.at(P1 - 0.165, 1.13, 0.03), f.at(P1 - 0.165, 1.14, 0.065), f.at(P1 - 0.165, 1.27, 0.065), f.at(P1 - 0.165, 1.28, 0.03)], 0.008, 'rust', 8)  # a pull
    f.plate([(P1 - 0.2, 1.42), (P1 + 0.05, 1.42), (P1 + 0.05, 1.455), (P1 - 0.2, 1.455)], 0.051, 0.057, 'rust', 0.002); m.tube([f.at(P1 + 0.03, 1.45, 0.06), f.at(P1 + 0.03, 1.45, 0.085), f.at(P1 + 0.03, 1.39, 0.085), f.at(P1 + 0.03, 1.39, 0.06)], 0.005, 'galv', 8); f.plate([(P1 + 0.005, 1.33), (P1 + 0.055, 1.33), (P1 + 0.055, 1.385), (P1 + 0.005, 1.385)], 0.062, 0.088, 'galv', 0.004)  # a hasp and its padlock
    m.box((-P1 - 0.1, -P0 + 0.1), (-0.05, 0.34), (-0.2, SILL), 'step', 0.012)
    f.boards(-11.17, -9.62, 0.06, 3.27, 'grey', 0.15); f.boards(-2.95, 0.0, 0.05, 3.27, 'warm', 0.17)
    f.plate([(-9.62, 0.08), (-9.53, 0.08), (-9.53, 3.27), (-9.62, 3.27)], -0.01, 0.045, 'grey', 0.005)
    # two sliding doors on one rail: the left one shut, its boards aslant, the right one pushed back over the wall
    for a, b, lean, look, off in ((-9.50, D0 + 0.03, -0.32, 'pale', 0.035), (D1 - 0.02, -2.97, 0.0, 'bright', 0.035)):
        if lean: f.slanted(a, b, 0.1, HEAD + 0.02, lean, look, 0.13, 0.02, off)
        else: f.boards(a, b, 0.1, HEAD + 0.02, look, 0.19, 0.02, off)
        for c, d, z0, z1 in ((a, b, 0.08, 0.22), (a, b, HEAD - 0.12, HEAD + 0.02), (a, a + 0.1, 0.22, HEAD - 0.12), (b - 0.1, b, 0.22, HEAD - 0.12)): f.plate([(c, z0), (d, z0), (d, z1), (c, z1)], off + 0.02, off + 0.042, look, 0.004)
        for q in (a + 0.35, b - 0.35): f.plate([(q - 0.03, HEAD - 0.1), (q + 0.03, HEAD - 0.1), (q + 0.03, HEAD + 0.2), (q - 0.03, HEAD + 0.2)], off + 0.043, off + 0.051, 'rust', 0.002); m.turned([(0, 0.05), (0.03, 0.05)], f.at(q, HEAD + 0.17, off + 0.015), (0, 1, 0), 'rust', 16)
    m.beam(f.at(-9.7, HEAD + 0.12, 0.05), f.at(-2.75, HEAD + 0.12, 0.05), 0.012, 0.05, 'rust', up=(0, 1, 0))
    f.plate([(b := D1 - 0.16, 1.2), (b + 0.03, 1.2), (b + 0.03, 1.42), (b, 1.42)], 0.09, 0.12, 'rust', 0.004)
    x = -LONG - 0.02  # the long board under the eaves, in lengths, and the black gutter
    for n in (4.7, 4.75, 4.8): f.plate([(x, 3.27 + r.uniform(-0.008, 0.008)), (min(0.02, x + n), 3.27 + r.uniform(-0.008, 0.008)), (min(0.02, x + n), TOP), (x, TOP)], 0.0, 0.03, 'bright', 0.004); x += n + 0.006
    gutter(m, (LONG + 0.1, 0.05, EAVE - 0.08), (-0.1, 0.05, EAVE - 0.14), (0, 1, 0)); pipe(m, [(0.02, 0.12, EAVE - 0.17), (0.02, 0.1, EAVE - 0.3), (0.05, 0.075, 3.1), (0.05, 0.075, 0.15), (0.05, 0.15, 0.05)], (2.6, 1.2))
    # an orange float hung on a nail, and a loop of line
    m.turned([(-0.17, 0.0), (-0.15, 0.07), (-0.08, 0.13), (0.0, 0.15), (0.08, 0.13), (0.14, 0.08), (0.18, 0.04), (0.23, 0.035), (0.24, 0.0)], f.at(-11.75, 1.95, 0.17), (0, 0, 1), 'orange', 24); m.tube([f.at(-11.75, 2.17, 0.17), f.at(-11.76, 2.32, 0.06), f.at(-11.76, 2.33, 0.0)], 0.007, 'cord', 6)
    # ---- the gables and the south side
    S = (RIDGE - EAVE) / (DEEP / 2); top = lambda a: RIDGE - 0.05 - S * abs(a); H = DEEP / 2
    for x, along, out, seed in ((LONG, (0, 1, 0), (1, 0, 0), 5), (0, (0, -1, 0), (-1, 0, 0), 6)):
        w = W(x, MID, along, out, seed); w.plate([(-H, LOW), (H, LOW), (H, top(H)), (0, top(0)), (-H, top(H))], -0.06, -0.012, 'dark', 0); w.boards(-H, H, lambda a: -0.1, top, 'grey' if x else 'warm', 0.16)
        for a, b in ((-H - 0.02, 0), (0, H + 0.02)): w.plate([(a, top(a) - 0.16), (b, top(b) - 0.16), (b, top(b) + 0.03), (a, top(a) + 0.03)], 0.026, 0.05, 'bright', 0.004)
        for e in (-H, H - 0.09): w.plate([(e, -0.1), (e + 0.09, -0.1), (e + 0.09, top(H) - 0.1), (e, top(H) - 0.1)], 0.024, 0.045, 'pale', 0.004)
    s = W(0, -DEEP, (1, 0, 0), (0, -1, 0), 9); back(s, 0, LONG, LOW, TOP); s.boards(0, LONG, -0.38, TOP + 0.02, 'grey', 0.17)
    corrugated(m, 0, LONG, DEEP / 2, EAVE, RIDGE, over=0.1, verge=0.12, y=MID)
    for x0, x1, reach, z0, z1 in ((10.9, LONG, 3.1, 3.42, 2.5), (0.7, 3.9, 2.4, 3.3, 2.3)):  # the ends of the old lean-to
        corrugated(m, x0, x1, reach, z1, z0, over=0.12, verge=0.05, y=-DEEP - 0.03, sides=(-1,), seed=int(x0) + 4)
        for x in (x0 + 0.1, (x0 + x1) / 2, x1 - 0.1): m.beam((x, -DEEP - reach + 0.1, LOW), (x, -DEEP - reach + 0.1, z1 - 0.09), 0.1, 0.1, 'grey')
        m.beam((x0, -DEEP - reach + 0.1, z1 - 0.13), (x1, -DEEP - reach + 0.1, z1 - 0.13), 0.07, 0.14, 'grey')
        w = W(x1 if x1 == LONG else x0, -DEEP, (0, 1, 0) if x1 == LONG else (0, -1, 0), (1, 0, 0) if x1 == LONG else (-1, 0, 0), 12); q = -1 if x1 == LONG else 1; a, b = sorted((0.0, q * reach)); w.boards(a, b, -0.4, lambda a: z0 - 0.08 - (z0 - z1) * abs(a) / reach, 'warm', 0.17)
    # ---- inside, as far as the open door shows: an earth floor, posts, trays for flowers in stacks, planks against the back
    m.box((0.1, LONG - 0.1), (-DEEP + 0.1, -0.06), (-0.3, 0.02), 'earth', 0); m.box((0.1, LONG - 0.1), (-DEEP + 0.03, -DEEP + 0.07), (0, EAVE), 'old', 0); m.box((1.9, 1.96), (-DEEP + 0.1, -0.1), (0, 3.6), 'old', 0); m.box((11.0, 11.06), (-DEEP + 0.1, -0.1), (0, 3.6), 'old', 0)
    for x in (4.2, 8.4): m.box((x - 0.08, x + 0.08), (MID - 0.08, MID + 0.08), (0, RIDGE - 0.2), 'old', 0.01)
    for x, y, n in ((4.6, -2.4, 9), (5.35, -2.55, 7), (7.9, -2.0, 11), (7.9, -2.55, 8), (8.6, -2.2, 6), (6.4, -5.6, 12), (7.1, -5.7, 10), (5.6, -5.8, 11)):
        for k in range(n):
            c = V((x + r.uniform(-0.02, 0.02), y + r.uniform(-0.02, 0.02), 0.03 + k * 0.155)); a, b = 0.31, 0.21
            for q in (-1, 1): m.box((c.x - a, c.x + a), sorted((c.y + q * b, c.y + q * (b - 0.012))), (c.z, c.z + 0.12), 'tray', 0.002, steps=1); m.box(sorted((c.x + q * a, c.x + q * (a - 0.016))), (c.y - b, c.y + b), (c.z, c.z + 0.145), 'tray', 0.002, steps=1)
            m.box((c.x - a, c.x + a), (c.y - b, c.y + b), (c.z, c.z + 0.01), 'tray', 0, steps=1)
    def sheeting(p):  # pale cement sheets, with clear ones gone green among them half way down the slopes
        g = L.sheeting((0.4, 0.4, 0.38), (0.66, 0.665, 0.65), -0.15)(p); d = p.m('ABSOLUTE', p.m('SUBTRACT', p.sep[1], MID)); band = p.m('MULTIPLY', p.m('GREATER_THAN', d, 1.05), p.m('LESS_THAN', d, 2.45)); every = p.m('LESS_THAN', p.m('MODULO', p.m('ADD', p.sep[0], 0.6), 4.09), 1.9); return p.mix(p.m('MULTIPLY', p.m('MULTIPLY', band, every), 0.55), p.mix(0.62, g[0], (0.66, 0.665, 0.66)), (0.55, 0.62, 0.44)), *g[1:]
    pale = lambda k, c=(1.45, 1.42, 1.38): lambda p: (lambda g: (p.mix(1.0, g[0], c, 'MULTIPLY'), *g[1:]))(L.silver(k)(p))
    return m.done({'pale': pale(0.75), 'grey': pale(0.6), 'warm': lambda p: (lambda g: (p.mix(1.0, g[0], (1.6, 1.42, 1.25), 'MULTIPLY'), *g[1:]))(L.silver(0.7)(p)), 'bright': pale(0.95), 'old': L.silver(0.25), 'dark': L.black, 'rust': L.rust, 'black': L.dullblack, 'galv': L.galv, 'orange': L.gloss((0.6, 0.11, 0.02), 0.2, 0.3, 0.2), 'cord': L.twine((0.1, 0.25, 0.3), (0.2, 0.35, 0.4)),
                   'sheeting': sheeting, 'ridge': L.sheeting((0.4, 0.4, 0.38), (0.6, 0.6, 0.58)), 'trim': L.silver(0.8), 'bolt': L.rust, 'rafter': L.timber, 'earth': lambda p: (p.mix(p.noise(4, 8), (0.05, 0.04, 0.028), (0.13, 0.105, 0.075)), 0.97, 0.0, p.m('MULTIPLY', p.noise(12, 7), 0.01)), 'tray': L.timber, 'step': lambda p: (p.mix(p.noise(5, 8), (0.2, 0.185, 0.16), (0.34, 0.32, 0.28)), 0.93, 0.0, p.m('MULTIPLY', p.noise(60, 6), 0.004))})

def drum(m, r, x, y, look, tip=False):  # a plastic barrel with two hoops moulded in it
    p = [(0.0, 0.0), (0.0, 0.255), (0.03, 0.275), (0.28, 0.285), (0.3, 0.297), (0.33, 0.297), (0.35, 0.287), (0.56, 0.287), (0.58, 0.299), (0.61, 0.299), (0.63, 0.285), (0.85, 0.272), (0.88, 0.25), (0.885, 0.235), (0.865, 0.225), (0.865, 0.0)]
    m.turned(p, (x, y, 0.28) if tip else (x, y, 0.0), (math.cos(tip), math.sin(tip), 0) if tip else (0, 0, 1), look, 36)

def clutter():  # x along the wall, the wall at y = 0, everything stands out towards +y
    m = Model('clutter'); r = random.Random(23)
    for k in range(6):  # a stack of pallets, each a little askew
        t = r.uniform(-0.05, 0.05); u, v = V((math.cos(t), math.sin(t), 0)), V((-math.sin(t), math.cos(t), 0)); c = V((0.85 + r.uniform(-0.04, 0.04), 0.75 + r.uniform(-0.04, 0.04), k * 0.145)); look = 'grey' if k % 3 else 'warm'
        for a in (-0.45, 0, 0.45):
            m.beam(c + v * a - u * 0.6 + V((0, 0, 0.01)), c + v * a + u * 0.6 + V((0, 0, 0.01)), 0.1, 0.018, look)
            for b in (-0.53, 0, 0.53): m.box(*[(q - h, q + h) for q, h in zip(c + v * a + u * b + V((0, 0, 0.06)), (0.06, 0.05, 0.04))], look, 0.004)
        for a in np.linspace(-0.55, 0.55, 7): m.beam(c + u * a - v * 0.5 + V((0, 0, 0.113)), c + u * a + v * 0.5 + V((0, 0, 0.113)), 0.095, 0.02, look)
    drum(m, r, 1.95, 0.42, 'blue'); drum(m, r, 2.58, 0.46, 'blue'); drum(m, r, 2.35, 1.05, 'black', 0.35)
    for k in range(5): x = 3.15 + k * 0.17 + r.uniform(-0.03, 0.03); h = r.uniform(1.9, 2.7); m.beam((x, 0.62 + r.uniform(-0.06, 0.06), 0.0), (x + r.uniform(-0.12, 0.12), 0.07, h), 0.14, 0.03, 'grey' if k % 2 else 'pale', up=(0, 1, 0))
    rows = [[(3.35 + 0.8 * i / 48, 0.8 - 0.62 * j / 8 + 0.016 * math.cos(i / 48 * 0.8 / 0.076 * 6.283), 0.02 + 1.75 * j / 8) for i in range(49)] for j in range(9)]; m.sheet(rows, 'tin', 0.003, smooth=True, flip=True)  # a rusty sheet in front of the planks
    for z, x, y, a in ((0.1, 0.4, 1.75, 0), (0.3, 0.44, 1.71, 0), (0.5, 0.36, 1.77, 0)): m.tyre((x, y, z), 0.31, 0.19, (0.02, 0.03, 1), 'rust')
    y = 1.55  # a roll of dark windbreak net with its end come loose, and a bundle of stakes
    rows = [[(1.35 + 1.75 * i / 14, y + (0.1 + 0.022 * a) * math.cos(a) + 0.01 * math.sin(i * 1.3 + a), 0.2 + (0.1 + 0.022 * a) * math.sin(a) * 0.85) for i in range(15)] for a in np.linspace(0, 4.4, 60)]; m.sheet(rows, 'net', 0.006, smooth=True)
    for k in range(14): a = r.uniform(0, 6.28); q = 0.13 * math.sqrt(r.random()); z = 0.14 + q * math.sin(a) * 0.8; y0 = 0.3 + q * math.cos(a); x = 4.35 + r.uniform(-0.1, 0.1); m.tube([(x, y0, z), (x + 1.7, y0 + r.uniform(-0.03, 0.03), z + r.uniform(-0.01, 0.01))], r.uniform(0.022, 0.034), 'pale' if k % 3 else 'warm', 8)
    for x in (4.8, 5.6): m.tube([(x, 0.3 + 0.18 * math.cos(a), 0.14 + 0.15 * math.sin(a)) for a in np.linspace(0, 6.4, 20)], 0.006, 'cord', 5)
    return m.done({'grey': L.silver(0.5), 'pale': L.silver(0.8), 'warm': L.timber, 'rust': L.rust, 'rubber': L.rubber, 'tin': L.rust, 'blue': L.gloss((0.015, 0.07, 0.28), 0.25, 0.35, 0.35, rough=0.4), 'black': L.dullblack, 'net': lambda p: (p.mix(p.noise(6, 6), (0.01, 0.022, 0.014), (0.03, 0.055, 0.035)), 0.9, 0.0, p.m('MULTIPLY', p.noise(150, 2), 0.003)), 'cord': L.twine((0.5, 0.25, 0.04), (0.6, 0.32, 0.08))})

if __name__ == '__main__':
    n = next(a for a in sys.argv if a in ('packshed', 'clutter')); o = globals()[n]()
    if 'look' in sys.argv:
        if n == 'packshed': picture(o, '/tmp/s/packshed.png', (19, 14, 6.5), (7.5, -2, 1.6), 40, 1100, 690); picture(o, '/tmp/s/packshed2.png', (24, -17, 6), (7, -5, 1.5), 40, 900, 560)
        else: picture(o, '/tmp/s/clutter.png', (0.4, 6.5, 2.2), (2.7, 0.6, 0.6), 38, 1000, 625)
    else: bake(o, int(os.environ.get('SIZE', 4096 if n == 'packshed' else 2048)))
