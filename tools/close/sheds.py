# The three gig sheds at the head of Par Beach. x runs from the landward gable to the seaward one, -y is towards the track, the ground at the landward end is 0.
# Sizes from the laser survey. The rest from the photograph off Cruthers Hill and a photograph of the gig Dolphin coming out of the far one's landward end (another year: its doors and the round ridge are from that), and one from the beach; below the plants the seaward ends are judged.
from building import *
import looks as L

STONES = dict(size=(0.40, 0.29), cell=0.075, small=0.7, joint=0.015, flush=0.009, proud=(0.010, 0.030))  # small squarish granite in rough courses, its pointing nearly flush (the photograph of the gig Dolphin)
def pointing(p): n = p.noise(9, 8, 0.7); return p.mix(L.grime(p, 0.3), p.mix(n, (0.25, 0.225, 0.185), (0.42, 0.38, 0.31)), (0.09, 0.085, 0.06)), 0.97, 0.0, p.m('ADD', p.m('MULTIPLY', n, 0.012), p.m('MULTIPLY', p.noise(90, 4), 0.004))

def stoneshed():  # the one by the track: rubble with a band of concrete on top
    LONG, HALF, EAVE, RIDGE, LOW = 9.55, 2.2, 1.6, 2.9, -1.3; m = Model('stoneshed'); gable = lambda a: RIDGE - 0.05 - abs(a) * (RIDGE - EAVE) / HALF
    for q in (-1, 1):
        w = Wall(m, (0, q * HALF, 0), (-q, 0, 0), (0, q, 0), 5 + q); a, b = (0, LONG) if q < 0 else (-LONG, 0); w.blocks([(a, LOW), (b, LOW), (b, EAVE - 0.42), (a, EAVE - 0.42)], ends=(-1, 1), **STONES)
        n = 4
        for k in range(n): w.plate([(a + (b - a) * k / n + 0.002, EAVE - 0.43), (a + (b - a) * (k + 1) / n - 0.002, EAVE - 0.43), (a + (b - a) * (k + 1) / n - 0.002, EAVE + 0.02), (a + (b - a) * k / n + 0.002, EAVE + 0.02)], -0.25, 0.028 + 0.006 * (k % 2), 'band', 0.012)
    w = Wall(m, (0, 0, 0), (0, -1, 0), (-1, 0, 0), 11); d0, d1, top = -0.42, 0.42, 1.62  # s runs to the reader's right, towards the track
    w.blocks([(-HALF, LOW), (HALF, LOW), (HALF, EAVE - 0.05), (0, gable(0)), (-HALF, EAVE - 0.05)], [(d0 - 0.06, d1 + 0.06, LOW, 2.24)], ends=(-1, 1), **STONES)
    for a in (d0 - 0.06, d1): w.plate([(a, -0.3), (a + 0.06, -0.3), (a + 0.06, 2.24), (a, 2.24)], -0.2, 0.035, 'frame')
    w.plate([(d0 - 0.12, top + 0.01), (d1 + 0.12, top + 0.01), (d1 + 0.12, top + 0.16), (d0 - 0.12, top + 0.16)], -0.2, 0.05, 'frame'); w.plate([(d0, -0.3), (d1, -0.3), (d1, 0.02), (d0, 0.02)], -0.2, 0.0, 'band')
    w.plate([(d0, top + 0.16), (d1, top + 0.16), (d1, 2.24), (d0, 2.24)], -0.2, -0.12, 'dark', 0); w.door(d0 + 0.005, d1 - 0.005, 0.03, top, 'doorboards', 1, off=-0.05)
    for k in range(6): z = top + 0.2 + k * 0.075; m.slab([w.at(d0, z, -0.09), w.at(d1, z, -0.09), w.at(d1, z + 0.075, -0.02), w.at(d0, z + 0.075, -0.02)], (0.008, 0, 0.004), 'frame', 0.002)
    e = Wall(m, (LONG, 0, 0), (0, 1, 0), (1, 0, 0), 12); e.blocks([(-HALF, LOW), (HALF, LOW), (HALF, 0.1), (-HALF, 0.1)], ends=(-1, 1), **STONES); e.plate([(-HALF + 0.26, 0.0), (HALF - 0.26, 0.0), (HALF - 0.26, gable(HALF - 0.26)), (0, gable(0)), (0.26 - HALF, gable(HALF - 0.26))], -0.2, -0.03, 'dark', 0)
    e.boards(-HALF, -1.0, -0.35, gable, 'red'); e.boards(1.0, HALF, -0.35, gable, 'red'); e.boards(-1.0, 1.0, 1.5, gable, 'red')
    e.door(-0.99, -0.005, -0.4, 1.5, 'red', -1); e.door(0.005, 0.99, -0.4, 1.5, 'red', 1)
    corrugated(m, 0, LONG, HALF, EAVE, RIDGE); s = Wall(m, (0, -HALF, 0), (1, 0, 0), (0, -1, 0))
    s.plate([(0.42, 1.18), (1.5, 1.18), (1.5, 1.6), (0.42, 1.6)], 0.036, 0.05, 'board'); s.plate([(0.52, 1.43), (0.6, 1.36), (0.8, 1.34), (0.93, 1.36), (1.0, 1.44), (0.8, 1.405), (0.65, 1.405)], 0.05, 0.0515, 'ink', 0); [s.plate([(1.06, z), (b, z), (b, z + 0.022), (1.06, z + 0.022)], 0.05, 0.0515, 'faded', 0) for z, b in ((1.47, 1.42), (1.42, 1.38), (1.37, 1.4), (1.32, 1.3))]
    return m.done({'granite': L.granite, 'mortar': pointing, 'band': L.band, 'sheeting': L.sheeting((0.2, 0.17, 0.14), (0.36, 0.31, 0.26), -0.2), 'ridge': L.ridge(4.0), 'trim': L.ridge(0.0), 'bolt': L.rust, 'rafter': L.timber, 'frame': L.gloss((0.1, 0.14, 0.12), 0.4, 0.4, 0.6), 'dark': L.black, 'doorboards': L.silver(0.33), 'red': L.gloss((0.2, 0.032, 0.022), 0.4, 0.35, 0.45, rough=0.5), 'rust': L.rust, 'board': L.gloss((0.66, 0.67, 0.66), 0.4, 0.1, 0.2), 'ink': L.black, 'faded': L.gloss((0.24, 0.27, 0.32), 0.1, 0.3, 0.1)})

def backing(f, HALF, LOW, gable, hole):  # the dark behind a boarded gable, in one piece for the opening and others for the boards round it: from afar those take the boards' colour (BOARDS in pack.mjs), and the opening stays dark
    a0, a1, z0, z1 = hole; E = HALF - 0.26; a0, a1 = max(a0, -E), min(a1, E); tops = lambda a, b: [(b, gable(b))] + ([(0, gable(0))] if a < 0 < b else []) + [(a, gable(a))]
    for a, b in ((-E, a0), (a1, E)):
        if b - a > 0.01: f.plate([(a, LOW), (b, LOW)] + tops(a, b), -0.2, -0.004, 'dark', 0)
    f.plate([(a0, z1), (a1, z1)] + tops(a0, a1), -0.2, -0.004, 'dark', 0); f.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], -0.2, -0.004, 'dark', 0)
    if z0 > LOW: f.plate([(a0, LOW), (a1, LOW), (a1, z0), (a0, z0)], -0.2, -0.004, 'dark', 0)

def boardsheds():  # the pair beside it, of grey boards, with a valley between them
    HALF, EAVE, RIDGE, LOW = 2.1, 1.35, 2.5, -1.4; m = Model('boardsheds'); gable = lambda a: RIDGE - 0.05 - abs(a) * (RIDGE - EAVE) / HALF
    for j, (x0, LONG, y) in enumerate(((0.0, 10.4, 0.0), (0.58, 9.83, 4.3))):
        for q in (-1, 1): w = Wall(m, (x0, y + q * HALF, 0), (-q, 0, 0), (0, q, 0), 20 + 3 * j + q); a, b = (0, LONG) if q < 0 else (-LONG, 0); w.blocks([(a, LOW), (b, LOW), (b, EAVE - 0.18), (a, EAVE - 0.18)], ends=(-1, 1), **STONES); w.plate([(a, EAVE - 0.2), (b, EAVE - 0.2), (b, EAVE + 0.02), (a, EAVE + 0.02)], -0.12, 0.0, 'grey')
        w = Wall(m, (x0, y, 0), (0, -1, 0), (-1, 0, 0), 31 + j); e = Wall(m, (x0 + LONG, y, 0), (0, 1, 0), (1, 0, 0), 41 + j)
        A, T = (1.42, 1.4) if j else (0.96, 1.68)  # the far one opens nearly its whole width, for the gig: two sheets on hinges, as when Dolphin was brought out
        w.boards(-HALF, -A, -0.5, gable, 'grey', 0.17); w.boards(A, HALF, -0.5, gable, 'grey', 0.17); w.boards(-A, A, T + 0.04, gable, 'pale', 0.15); w.plate([(-A - 0.06, T), (A + 0.06, T), (A + 0.06, T + 0.1), (-A - 0.06, T + 0.1)], 0.02, 0.05, 'grey')
        if j:
            for q in (-1, 1): w.plate([(q * (A + 0.05) - 0.05, -0.5), (q * (A + 0.05) + 0.05, -0.5), (q * (A + 0.05) + 0.05, T), (q * (A + 0.05) - 0.05, T)], 0.02, 0.045, 'grey')
            w.door(0.01 - A, -0.004, -0.42, T, 'ply', -1, sheet=True); w.door(0.004, A - 0.01, -0.42, T, 'ply', 1, sheet=True)
        else: w.door(-0.95, -0.004, -0.42, T, 'grey', -1, w=0.16); w.door(0.004, 0.95, -0.42, T, 'ply', 1, sheet=True)
        # the seaward end, from the photograph off the sand: weathered boards with level battens over their joints. The near one has a narrow doorway left of the middle, standing open; the far one only a small hatch, its shutter laid back
        a0, a1, z0, z1 = (-0.56, -0.08, 1.14, 1.72) if j else (-1.18, -0.16, -0.95, 1.74);
        backing(w, HALF, LOW, gable, (-A, A, LOW, T)); backing(e, HALF, LOW, gable, (a0, a1, z0 if j else LOW, z1))
        e.boards(-HALF, a0, -1.1, gable, 'pale', 0.17); e.boards(a1, HALF, -1.1, gable, 'pale', 0.17); e.boards(a0, a1, z1, gable, 'pale', 0.17)
        if j: e.boards(a0, a1, -1.1, z0, 'pale', 0.17); e.door(-1.4, a0 - 0.05, z0 - 0.02, z1 + 0.02, 'shutter', 1, off=0.045)
        for z in (0.5, 1.12, z1 + 0.05):
            for b, c in ((-HALF + 0.02, a0 - 0.07), (a1 + 0.07, HALF - 0.02)) if z < z1 and not (j and z < z0 - 0.1) else ((-HALF + 0.02, HALF - 0.02),):
                k = HALF * (RIDGE - 0.12 - z) / (RIDGE - EAVE); b, c = max(b, -k), min(c, k); e.plate([(b, z - 0.035), (c, z - 0.035), (c, z + 0.035), (b, z + 0.035)], 0.02, 0.04, 'verge')
        for a in (a0 - 0.035, a1 + 0.035): e.plate([(a - 0.035, z0), (a + 0.035, z0), (a + 0.035, z1), (a - 0.035, z1)], 0.0, 0.045, 'grey')
        for f, off in ((w, 0.03), (e, 0.03)):  # broad boards up the edges of the gable, bolted on
            for q in (-1, 1):
                z = lambda a: RIDGE + 0.02 - a * (RIDGE - EAVE) / HALF; c = [(0.0, z(0) - 0.25), (HALF + 0.16, z(HALF + 0.16) - 0.25), (HALF + 0.16, z(HALF + 0.16)), (0.0, z(0))]; f.plate([(q * a, h) for a, h in c][::q], off, off + 0.03, 'verge')
                for t in (0.12, 0.55, 1.0, 1.5, 2.0): m.turned([(0, 0.017), (0.01, 0.014), (0.012, 0.002)], f.at(q * t, z(t) - 0.12, off + 0.03), f.n, 'rust', 8)
        corrugated(m, x0, x0 + LONG, HALF, EAVE, RIDGE, over=0.03, verge=0.09, seed=6 + j, y=y, cap='ridge' if j else 'trim')
    a, b, n = 0.58 - 0.12, 0.58 + 9.83 + 0.12, 9  # the far one's ridge: a round roll as thick as an arm is long, the whole length of the roof (Andy), in pieces butted together. Its end shows in the photograph of Dolphin coming out
    for k in range(n): t, l = 0.004 * (k % 2), (b - a) / n; m.turned([(0.004, 0.02), (0.004, 0.15 + t), (0.016, 0.165 + t), (l - 0.016, 0.165 + t), (l - 0.004, 0.15 + t), (l - 0.004, 0.02)], (a + k * l, 4.3, RIDGE + 0.17), (1, 0, 0), 'roll', 28)
    m.box((0.5, 9.9), (HALF - 0.02, HALF + 0.12), (EAVE - 0.08, EAVE - 0.05), 'galv', 0.004)
    return m.done({'granite': L.granite, 'mortar': pointing, 'band': L.band, 'sheeting': L.sheeting((0.27, 0.24, 0.2), (0.48, 0.42, 0.34), -0.09), 'ridge': L.ridge(9.0), 'roll': L.band, 'trim': L.ridge(0.0), 'bolt': L.rust, 'rafter': L.timber, 'dark': L.black, 'grey': L.silver(0.55), 'pale': L.silver(1.0), 'verge': L.silver(0.75), 'ply': L.ply, 'shutter': L.silver(1.35), 'rust': L.rust, 'galv': L.galv})

ALL = {'stoneshed': stoneshed, 'boardsheds': boardsheds}
if __name__ == '__main__':
    for name in [a for a in sys.argv[1:] if a in ALL] or ALL:
        o = ALL[name]()
        if 'look' in sys.argv:
            B = name == 'boardsheds'; picture(o, f'/tmp/s/{name}1.png', (-7, -7.5, 1.9), (2.6, 0.6 if B else -0.6, 1.0), 38); picture(o, f'/tmp/s/{name}2.png', (17, -4.5, 1.5) if B else (13, -7, 1.3), (8, 1.6 if B else -0.3, 1.0), 38)
        else: bake(o, int(os.environ.get('SIZE', 4096)))
