# The stone barn and the boarded shed at its end, by the road above St Martin's campsite. x points out over the yard they face, y runs along the barn's front from its
# near corner towards the shed, the yard at that corner is 0. The faces on the yard were solved from one photograph and the laser survey together, good to about 10 cm;
# the backs and the shed's far end have not been seen, and are left plain.
from building import *
import looks as L
DEEP, LONG, EAVE, RIDGE, LOW = 4.5, 6.9, 3.25, 5.0, -0.5  # the barn
X0, X1, MID, Y1, SE, SR = -3.85, 4.0, 0.08, 13.65, 3.72, 5.4  # the shed: its sides, ridge, far end, eaves and ridge

def barn():
    m = Model('barn'); r = random.Random(4); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed)
    # ---- the front: s runs from the near corner to the shed
    f = W(0, 0, (0, 1, 0), (1, 0, 0), 5); D0, D1, BEAM = 3.72, 6.16, 1.68
    f.blocks(size=(0.68, 0.34), cell=0.055, small=1.15, joint=0.02, flush=0.016, proud=(0.013, 0.028), outline=[(0, LOW), (LONG, LOW), (LONG, EAVE), (0, EAVE)], holes=[(1.68, 2.27, 0.9, 1.6), (D0, D1, LOW, BEAM), (3.82, 5.94, BEAM, EAVE), (2.27, LONG, BEAM, BEAM + 0.1)], ends=(-1,))
    f.plate([(1.68, 0.86), (2.27, 0.86), (2.27, 0.91), (1.68, 0.91)], -0.2, 0.012, 'cement', 0.006); f.plate([(1.68, 0.9), (2.27, 0.9), (2.27, 1.6), (1.68, 1.6)], -0.25, -0.2, 'dark', 0)
    f.light(1.70, 2.25, 0.915, 1.59, 0.055, 'black', -0.03, 0.06, None); f.light(1.76, 2.19, 0.975, 1.53, 0.035, 'oldwhite', -0.045, 0.035, 'blind')
    # the beam over the doors, a weathered plank along the wall and on to the shed
    f.plate([(2.26, BEAM), (LONG + 0.02, BEAM), (LONG + 0.02, BEAM + 0.17), (2.26, BEAM + 0.17)], -0.1, 0.13, 'plank', 0.008); f.plate([(2.26, BEAM + 0.165), (LONG, BEAM + 0.165), (LONG, BEAM + 0.185), (2.26, BEAM + 0.185)], -0.05, 0.15, 'plank', 0.004)
    # the doors: one broad leaf with a window in it, one narrow, of slanting boards
    f.plate([(D0, LOW), (D1, LOW), (D1, BEAM), (D0, BEAM)], -0.25, -0.2, 'dark', 0); f.plate([(D0, -0.25), (D0 + 0.1, -0.25), (D0 + 0.1, BEAM), (D0, BEAM)], -0.12, 0.03, 'grey', 0.005); f.plate([(D1 - 0.05, -0.2), (D1, -0.2), (D1, BEAM), (D1 - 0.05, BEAM)], -0.12, 0.01, 'grey', 0.005)
    a, b, c, z0, z1 = D0 + 0.105, 5.36, D1 - 0.055, -0.13, BEAM - 0.03; w0, w1, y0, y1 = 4.28, 4.96, 0.8, 1.53
    for p in ((a, b, z0, y0), (a, w0, y0, y1), (w1, b, y0, y1), (a, b, y1, z1)): f.slanted(*p, 1.0, 'pale', 0.115, 0.02, -0.01)
    f.slanted(b + 0.012, c, z0, z1, -0.36, 'grey', 0.115, 0.02, -0.01)
    for e in (b - 0.075, b + 0.012): f.plate([(e, z0), (e + 0.07, z0), (e + 0.07, z1), (e, z1)], 0.012, 0.034, 'grey', 0.004)
    f.light(w0, w1, y0, y1, 0.04, 'oldwhite', 0.018, 0.05); f.plate([((w0 + w1) / 2 - 0.025, y0 + 0.02), ((w0 + w1) / 2 + 0.025, y0 + 0.02), ((w0 + w1) / 2 + 0.025, y1 - 0.02), ((w0 + w1) / 2 - 0.025, y1 - 0.02)], -0.03, 0.02, 'oldwhite', 0.003)
    f.plate([(b - 0.13, 0.72), (b + 0.13, 0.72), (b + 0.13, 0.755), (b - 0.13, 0.755)], 0.036, 0.046, 'rust', 0.002); m.tube([f.at(b + 0.05, 0.72, 0.05), f.at(b + 0.05, 0.6, 0.065), f.at(b + 0.05, 0.47, 0.05)], 0.011, 'rust', 8); f.plate([(b + 0.02, 0.42), (b + 0.08, 0.42), (b + 0.08, 0.5), (b + 0.02, 0.5)], 0.036, 0.05, 'rust', 0.003)
    for z in (0.1, 1.42):
        f.plate([(c - 0.05, z), (c - 0.0, z), (c - 0.0, z + 0.13), (c - 0.05, z + 0.13)], 0.012, 0.018, 'rust', 0.002)
    # the row of windows over them, between boards
    f.plate([(3.82, BEAM + 0.1), (5.94, BEAM + 0.1), (5.94, EAVE), (3.82, EAVE)], -0.25, -0.2, 'dark', 0); f.boards(3.83, 5.93, BEAM + 0.18, 2.27, 'plank', 0.15, 0.02, -0.02); f.boards(3.83, 5.93, 2.93, EAVE - 0.05, 'plank', 0.15, 0.02, 0.0); f.plate([(3.83, 2.24), (5.93, 2.24), (5.93, 2.285), (3.83, 2.285)], -0.06, 0.05, 'plank', 0.004)
    f.light(3.84, 5.92, 2.285, 2.94, 0.035, 'black', 0.0, 0.07, None); x = [3.875, 4.39, 4.88, 5.40, 5.885]
    for k in range(3): f.plate([(x[k + 1] - 0.022, 2.32), (x[k + 1] + 0.022, 2.32), (x[k + 1] + 0.022, 2.905), (x[k + 1] - 0.022, 2.905)], -0.07, 0.0, 'black' if k != 1 else 'oldwhite', 0.003)
    f.light(x[0] - 0.015, x[1] + 0.02, 2.3, 2.92, 0.036, 'oldwhite', 0.012, 0.035, 'glass', open=0.13); f.light(x[3] - 0.01, x[4] + 0.015, 2.3, 2.92, 0.036, 'oldwhite', 0.012, 0.035, 'glass', open=0.02); f.light(x[1] + 0.022, x[2] - 0.022, 2.32, 2.905, 0.012, 'black', -0.03, 0.02, 'glass'); f.light(x[2] + 0.022, x[3] - 0.022, 2.32, 2.905, 0.012, 'black', -0.03, 0.02, 'glass')
    # ---- the near gable, with a tall opening boarded up; the back; the far gable, which the shed hides but for its top
    S = (RIDGE - EAVE) / (DEEP / 2); top = lambda s: RIDGE - 0.02 - S * abs(s); O0, O1 = -1.4, -0.72
    for wall, holes in ((W(-DEEP / 2, 0, (1, 0, 0), (0, -1, 0), 8), True), (W(-DEEP / 2, LONG, (-1, 0, 0), (0, 1, 0), 9), False)):
        H = DEEP / 2
        if holes: wall.blocks(size=(0.6, 0.32), cell=0.06, small=1.1, joint=0.02, flush=0.016, proud=(0.013, 0.028), outline=[(-H, LOW), (H, LOW), (H, EAVE - 0.02), (0, top(0)), (-H, EAVE - 0.02)], holes=[(O0, O1, 2.31, 3.92)], ends=(-1, 1)); wall.plate([(O0, 2.31), (O1, 2.31), (O1, 3.92), (O0, 3.92)], -0.2, -0.13, 'ply', 0); wall.plate([(O0 - 0.03, 2.25), (O1 + 0.03, 2.25), (O1 + 0.03, 2.31), (O0 - 0.03, 2.31)], -0.2, 0.05, 'slate', 0.006)
        else: wall.blocks(size=(0.6, 0.32), cell=0.06, small=1.1, joint=0.02, flush=0.016, proud=(0.013, 0.028), outline=[(-H, 2.6), (H, 2.6), (H, EAVE - 0.02), (0, top(0)), (-H, EAVE - 0.02)])
    b = W(-DEEP, 0, (0, -1, 0), (-1, 0, 0), 10); b.blocks(size=(0.6, 0.32), cell=0.06, small=1.1, joint=0.02, flush=0.016, proud=(0.013, 0.028), outline=[(-LONG, LOW), (0, LOW), (0, EAVE), (-LONG, EAVE)], ends=(-1, 1))
    # ---- the roof: brown tiles between two cement copings
    for q in (1, -1):
        d = V((q * DEEP / 2, 0, EAVE - RIDGE)).normalized(); n = V((-q * d.z, 0, abs(d.x))).normalized(); o = V((-DEEP / 2, 0, RIDGE)); long = math.hypot(DEEP / 2, RIDGE - EAVE); C0, C1 = 0.36, LONG - 0.24
        at = (lambda a, u: o + V((0, a, 0)) + d * u) if q > 0 else (lambda a, u: o + V((0, C0 + C1 - a, 0)) + d * u)
        pantiles(m, at, n, C0, C1, long + 0.12, 3 + q); m.slab([at(C0, 0.02) - n * 0.03, at(C1, 0.02) - n * 0.03, at(C1, long) - n * 0.03, at(C0, long) - n * 0.03], n * 0.02, 'dark', 0)
        for y0, y1, look, h in ((-0.05, C0 + 0.03, 'coping', 0.13), (C1 - 0.03, LONG + 0.0, 'pebbly', 0.11)):  # floated on by hand: wavy at its edges and on top
            rows, N = [], 26
            for k in range(N + 1):
                u = (long + 0.03) * k / N; e0, e1, t = y0 + 0.012 * math.sin(k * 0.9 + y0), y1 + 0.02 * math.sin(k * 1.3) + r.uniform(-0.008, 0.008), h + r.uniform(-0.009, 0.009)
                rows.append([o + V((0, y, 0)) + d * u + n * z for y, z in ((e0, -0.12), (e0, t * 0.55), (e0 + 0.03, t * 0.9), (e0 + 0.1, t), ((e0 + e1) / 2, t + 0.012), (e1 - 0.06, t * 0.85), (e1 - 0.01, t * 0.45), (e1, 0.0))])
            m.sheet(rows, look, 0.02, smooth=True, flip=q < 0); m.slab(rows[-1], d * 0.015, look, 0)
    hiptiles(m, (-DEEP / 2, 0.3, RIDGE + 0.03), (-DEEP / 2, LONG - 0.15, RIDGE + 0.03), r, 'ridge', 0.45, 0.12)
    m.box((-DEEP / 2 - 0.2, -DEEP / 2 + 0.2), (-0.06, 0.3), (RIDGE - 0.12, RIDGE + 0.11), 'coping', 0.06)
    f.plate([(0.3, EAVE - 0.17), (LONG, EAVE - 0.17), (LONG, EAVE - 0.02), (0.3, EAVE - 0.02)], 0.0, 0.03, 'grey', 0.004); gutter(m, (0.05, 0.05, EAVE - 0.03), (0.05, LONG - 0.02, EAVE - 0.05), (1, 0, 0)); pipe(m, [(0.105, 0.14, EAVE - 0.08), (0.1, 0.14, EAVE - 0.2), (0.075, 0.13, 2.7), (0.075, 0.05, 0.12), (0.12, 0.03, -0.02)], (2.5, 1.2)); gutter(m, (-DEEP - 0.05, LONG, EAVE - 0.05), (-DEEP - 0.05, 0.05, EAVE - 0.05), (-1, 0, 0))
    m.box((-DEEP + 0.25, -0.26), (0.25, LONG - 0.25), (EAVE - 0.3, EAVE - 0.26), 'dark', 0)

    # ---- the shed: boards on boards, every other one standing out, over a black plinth
    s = Wall(m, (0, LONG, 0), (1, 0, 0), (0, -1, 0), 21); slope = (SR - SE) / (X1 - MID); gab = lambda a: SR - 0.08 - slope * abs(a - MID); K = dict(step=0.016, w=0.145); A0, A1, B0, TOP = 0.66, 3.2, 0.17, 3.06
    s.plate([(X0 + 0.05, LOW), (X1 - 0.05, LOW), (X1 - 0.05, 0.3), (X0 + 0.05, 0.3)], -0.2, -0.04, 'tar', 0); s.plate([(X0 + 0.05, 0.3), (X1 - 0.05, 0.3), (X1 - 0.05, gab(X1 - 0.05)), (MID, gab(MID)), (X0 + 0.05, gab(X0 + 0.05))], -0.1, -0.03, 'dark', 0)
    s.boards(X0, 0.02, 2.7, gab, 'pale', **K); s.boards(0.02, A0 - 0.09, 0.3, gab, 'pale', **K); s.boards(A0 - 0.09, A1 + 0.09, TOP + 0.03, gab, 'pale', **K); s.boards(A1 + 0.09, X1, 0.26, gab, 'pale', **K)
    for e in (A0 - 0.09, A1): s.plate([(e, B0 - 0.05), (e + 0.09, B0 - 0.05), (e + 0.09, TOP + 0.03), (e, TOP + 0.03)], -0.03, 0.035, 'pale', 0.005)
    mid = 1.95
    for a, b, lean, look in ((A0 + 0.01, mid - 0.075, -0.3, 'pale'), (mid + 0.075, A1 - 0.01, 0.42, 'grey')):
        s.slanted(a + 0.0, b, B0 + 0.12, TOP - 0.13, lean, look, 0.12, 0.02, 0.0); s.plate([(a, B0), (b, B0), (b, B0 + 0.12), (a, B0 + 0.12)], 0.0, 0.03, 'grey', 0.004); s.plate([(a, TOP - 0.13), (b, TOP - 0.13), (b, TOP), (a, TOP)], 0.0, 0.03, 'grey', 0.004)
    s.plate([(mid - 0.07, B0), (mid + 0.07, B0), (mid + 0.07, TOP), (mid - 0.07, TOP)], 0.0, 0.034, 'pale', 0.005)
    for z in (TOP - 0.07, 1.42, B0 + 0.05): s.strap(A0 - 0.0, z, 1, 0.36 if z != 1.42 else 0.42, off=0.035); s.strap(A1, z, -1, 0.42 if z != 1.42 else 0.5, off=0.035)
    s.plate([(mid - 0.1, 1.4), (mid + 0.1, 1.4), (mid + 0.1, 1.45), (mid - 0.1, 1.45)], 0.036, 0.044, 'galv', 0.002); m.tube([s.at(mid - 0.02, 1.36, 0.05), s.at(mid - 0.02, 1.47, 0.05)], 0.02, 'galv', 10)
    for a, b, z, h, k in ((1.62, 1.8, 3.52, 0.2, 0.03), (1.74, 2.0, 3.24, 0.26, -0.02), (2.3, 2.38, 4.05, 0.08, 0.1)): s.plate([(a, z), (b, z + k), (b - 0.01, z + h + k), (a + 0.03, z + h)], 0.043, 0.046, 'paper' if h > 0.1 else 'plank', 0)
    s.plate([(1.66, 3.62), (1.75, 3.625), (1.75, 3.66), (1.66, 3.655)], 0.046, 0.0468, 'ink', 0); s.plate([(1.78, 3.4), (1.83, 3.4), (1.83, 3.45), (1.78, 3.45)], 0.046, 0.0468, 'ink', 0)
    for q, X in ((1, X1), (-1, X0)):  # the boards up the edges of the gables, of black metal over timber, with a flashing on top; joined part way
        for y, o in ((LONG, -1), (Y1, 1)):
            z = lambda a: SR + 0.1 - slope * abs(a - MID); w = Wall(m, (0, y, 0), (-o, 0, 0), (0, o, 0), 22); ends = (MID, (MID + X) / 2 - 0.15 * q, X + 0.14 * q)
            for a, b in zip(ends, ends[1:]):
                c = [(-o * a, z(a) - 0.25), (-o * b, z(b) - 0.25), (-o * b, z(b)), (-o * a, z(a))]; c = c if (b - a) * -o > 0 else c[::-1]; w.plate(c, 0.045, 0.085, 'grey', 0.005); w.plate([(a, h + (0.12 if h < z(-o * a) - 0.1 else 0.0)) for a, h in c], 0.085, 0.094, 'zinc', 0.003); w.plate([(a, h + (0.24 if h < z(-o * a) - 0.1 else 0.02)) for a, h in c], -0.12, 0.115, 'zinc', 0.004)
                for t in (0.1, 0.5, 0.9): p = a + (b - a) * t; m.turned([(0, 0.013), (0.006, 0.011), (0.009, 0.0)], w.at(-o * p, z(p) - 0.07, 0.094), w.n, 'galv', 8)
    corrugated(m, 0, Y1 - LONG, X1 - MID, SE, SR, over=0.16, verge=0.02, sides=(-1, 1)) if False else None
    first = len(m.parts); corrugated(m, 0, Y1 - LONG, X1 - MID, SE + 0.03, SR + 0.0, over=0.16, verge=0.0, seed=6, cap='trim')
    turn = Matrix.Translation((MID, LONG, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z')
    for me in m.parts[first:]: me.transform(turn); me.update()
    for X, q in ((X1, 1), (X0, -1)):  # the sides: a plate along the top, gutter, boards; on the yard's side a door and a pipe
        w = Wall(m, (X, 0, 0), (0, q, 0), (q, 0, 0), 24 + q); a, b = sorted((q * LONG, q * Y1)); w.plate([(a, LOW), (b, LOW), (b, 0.3), (a, 0.3)], -0.2, -0.04, 'tar', 0); w.plate([(a, 0.3), (b, 0.3), (b, SE - 0.05), (a, SE - 0.05)], -0.1, -0.03, 'dark', 0)
        if q > 0: w.boards(a, 7.02, 0.26, SE - 0.2, 'pale', **K); w.boards(7.02, 8.08, 2.16, SE - 0.2, 'pale', **K); w.boards(8.08, b, 0.26, SE - 0.2, 'pale', **K); w.boards(7.04, 8.06, 0.2, 2.13, 'grey', 0.14, 0.02, 0.0); [w.strap(8.06, z, -1, 0.42, off=0.026) for z in (0.45, 1.98)]; pipe(m, [w.at(8.5, SE - 0.12, 0.17), w.at(8.5, SE - 0.24, 0.17), w.at(8.5, SE - 0.4, 0.09), w.at(8.5, 0.22, 0.09), w.at(8.5, 0.14, 0.15)], (2.6, 1.4))
        else: w.boards(a, b, 0.26, SE - 0.2, 'pale', **K)
        w.plate([(a - (0.1 if q > 0 else 0), SE - 0.24), (b, SE - 0.24), (b, SE - 0.04), (a - (0.1 if q > 0 else 0), SE - 0.04)], 0.045, 0.09, 'pale', 0.004); gutter(m, w.at(a, SE - 0.0, 0.11), w.at(b, SE - 0.02, 0.11), w.n)
    e = Wall(m, (0, Y1, 0), (-1, 0, 0), (0, 1, 0), 28); e.plate([(-X1 + 0.05, LOW), (-X0 - 0.05, LOW), (-X0 - 0.05, 0.3), (-X1 + 0.05, 0.3)], -0.2, -0.04, 'tar', 0); e.boards(-X1, -X0, 0.26, lambda a: gab(-a), 'pale', **K); e.plate([(0.05 - X1, 0.3), (-X0 - 0.05, 0.3), (-X0 - 0.05, gab(X0 + 0.05)), (-MID, gab(MID)), (0.05 - X1, gab(X1 - 0.05))], -0.1, -0.03, 'dark', 0)

    # ---- a pallet leaning by the pipe, a rusty sack truck by the doors
    P = lambda a, u, o=0.0: V((0.27 - u * 0.17 + o * 0.98, 0.28 + a + u * 0.03, -0.02 + u * 0.985 + a * 0.05)); bar = lambda p, q, w, t, look: m.beam(p, q, w, t, look, up=(1, 0, 0.17))
    for k in range(9): a = 0.1 + k * 0.128; bar(P(a, 0.03), P(a, 0.97), 0.085, 0.018, 'new' if k % 4 != 2 else 'timber')
    for u in (0.05, 0.5, 0.95): bar(P(0, u, 0.06), P(1.22, u, 0.06), 0.095, 0.085, 'plank')
    for a in (0.045, 1.175): bar(P(a, 0.0, 0.11), P(a, 1.0, 0.11), 0.095, 0.02, 'plank')
    T = lambda a, u, o=0.0: V((0.36 - u * 0.24 + o, 6.36 + a - u * 0.1, -0.05 + u))
    for a in (0.0, 0.3): m.tube([T(a, 0.03), T(a, 0.55), T(a + (0.03 if a else -0.03), 0.95), T(a + (0.0 if a else 0.0), 1.06, 0.05), T(a, 1.1, 0.13)], 0.014, 'rust', 10)
    for u in (0.12, 0.4, 0.68, 0.92): m.beam(T(0, u), T(0.3, u), 0.035, 0.008, 'rust')
    m.box((0.34, 0.56), (6.34, 6.7), (-0.045, -0.035), 'rust', 0.002)
    for a in (-0.06, 0.36): m.turned([(-0.02, 0.05), (-0.025, 0.1), (0.0, 0.115), (0.025, 0.1), (0.02, 0.05)], T(a, 0.07, -0.05), (0, 1, 0), 'rubber', 20)
    m.tube([T(-0.08, 0.07, -0.05), T(0.38, 0.07, -0.05)], 0.01, 'rust', 8)

    def stone(p):  # big rough stones, golden brown to grey, paler where lichen has them
        g = L.granite(p); o = L.own(p); bed = pointing(p); coarse = p.noise(34, 7, 0.8); c = p.mix(0.45, g[0], (0.43, 0.395, 0.33))
        c = p.mix(p.ramp(p.m('FRACT', p.m('MULTIPLY', o, 5.1)), 0.35, 0.95), p.mix(1.0, c, (1.0, 1.0, 0.99), 'MULTIPLY'), p.mix(1.0, c, (1.06, 0.98, 0.86), 'MULTIPLY')); c = p.mix(p.ramp(p.m('FRACT', p.m('MULTIPLY', o, 11.7)), 0.72, 0.9), c, p.mix(1.0, c, (0.74, 0.73, 0.72), 'MULTIPLY'))
        c = p.mix(p.m('MULTIPLY', p.ramp(coarse, 0.3, 0.62), 0.45), p.mix(1.0, c, (0.62, 0.59, 0.55), 'MULTIPLY'), c); smear = p.ramp(p.m('ADD', p.nook(0.05), p.m('MULTIPLY', p.noise(11, 7, 0.75, shift=3), 0.5)), 0.42, 0.62)  # the pointing smeared over the stones' edges
        return p.mix(p.m('MULTIPLY', smear, 0.85), c, bed[0]), 0.95, 0.0, p.m('ADD', g[3], p.m('MULTIPLY', coarse, 0.02))
    def tile(p):  # concrete tiles, dark red-brown gone browner in the weather, grit and white specks on them
        o = L.own(p); run = p.noise(3, 7, 0.7, (1, 1, 0.5)); c = p.mix(p.ramp(o, 0.1, 0.9), (0.075, 0.036, 0.031), (0.1, 0.048, 0.039)); c = p.mix(p.m('MULTIPLY', p.ramp(run, 0.4, 0.75), 0.55), c, (0.06, 0.042, 0.036)); s = p.ramp(p.m('ADD', p.noise(38, 6, 0.75), p.m('MULTIPLY', p.noise(1.4, 3), 0.4)), 0.88, 0.93); c = p.mix(p.m('MULTIPLY', s, 0.7), c, (0.4, 0.4, 0.36)); return p.mix(L.grime(p, 0.6), c, (0.02, 0.018, 0.014)), p.lerp(run, 0.62, 0.85), 0.0, p.m('MULTIPLY', p.noise(160, 3), 0.0012)
    def ridge(p): c = tile(p); g = p.ramp(p.noise(14, 9, 0.75), 0.4, 0.56); return p.mix(g, c[0], (0.17, 0.15, 0.125)), 0.92, 0.0, p.m('ADD', c[3], p.m('MULTIPLY', g, 0.004))
    def coping(p):  # grey cement floated on by hand, rough and stained, lichen in rounds, orange lichen and moss towards the ridge
        n = p.noise(3, 8, 0.7); far = p.ramp(p.m('ADD', p.noise(5, 9, 0.75), p.m('MULTIPLY', p.m('SUBTRACT', p.sep[2], 4.6), 0.3)), 0.5, 0.66); l = L.lichen(p); c = p.mix(n, (0.19, 0.185, 0.165), (0.32, 0.31, 0.28)); s = p.ramp(p.noise(28, 8, 0.78), 0.55, 0.64); c = p.mix(p.m('MULTIPLY', s, 0.7), c, (0.11, 0.105, 0.085)); r_ = p.ramp(p.noise(13, 9, 0.8, shift=12), 0.56, 0.62); c = p.mix(p.m('MULTIPLY', r_, 0.7), c, (0.40, 0.40, 0.35)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(6, 9, 0.78, shift=5), 0.45, 0.7), 0.55), c, (0.12, 0.115, 0.09)); return p.mix(p.m('MULTIPLY', far, 0.75), c, l[0]), 0.94, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(45, 5), 0.012), p.m('MULTIPLY', far, 0.006))
    def pebbly(p): c = coping(p); g = p.noise(55, 4, 0.7); return p.mix(p.ramp(g, 0.38, 0.6), (0.13, 0.12, 0.1), c[0]), 0.96, 0.0, p.m('MULTIPLY', g, 0.02)
    def pointing(p): g = L.mortar(p); return p.mix(0.72, g[0], (0.33, 0.315, 0.28)), *g[1:]
    def new(p): g = p.noise(30, 5, 0.7, (1, 1, 0.05)); return p.mix(L.grime(p, 0.4), p.mix(g, (0.42, 0.25, 0.12), (0.58, 0.4, 0.22)), (0.1, 0.07, 0.045)), 0.8, 0.0, p.m('MULTIPLY', g, 0.0012)
    clear = lambda a, b: lambda p: (p.mix(p.ramp(p.noise(2.2, 5, 0.6), 0.35, 0.7), a, b), p.lerp(p.noise(6, 6), 0.04, 0.16), 0.0, 0.0)
    return m.done({'granite': stone, 'mortar': pointing, 'tile': tile, 'ridge': ridge, 'coping': coping, 'pebbly': pebbly, 'cement': L.band, 'slate': L.dullblack, 'ply': new, 'new': new, 'grey': L.silver(0.92), 'pale': L.silver(1.25), 'plank': L.silver(0.72), 'timber': L.timber, 'black': L.dullblack, 'tar': L.black, 'dark': L.black, 'oldwhite': L.gloss((0.34, 0.34, 0.31), 0.6, 0.2, 0.8, (0.16, 0.13, 0.1), 0.5), 'glass': clear((0.02, 0.025, 0.028), (0.06, 0.07, 0.075)), 'pane': clear((0.012, 0.012, 0.012), (0.035, 0.03, 0.026)), 'blind': clear((0.12, 0.14, 0.15), (0.2, 0.22, 0.23)),
                   'rust': L.rust, 'galv': L.galv, 'zinc': lambda p: (lambda g: (p.mix(0.55, g[0], (0.07, 0.078, 0.08)), 0.6, 0.35, g[3]))(L.zinc(p)), 'sheeting': L.sheeting((0.12, 0.115, 0.105), (0.24, 0.23, 0.21), 0.0), 'trim': L.sheeting((0.12, 0.115, 0.105), (0.24, 0.23, 0.21), 0.0), 'bolt': L.galv, 'rafter': L.timber, 'paper': L.gloss((0.62, 0.61, 0.52), 0.5, 0.2, 0.3), 'ink': L.black, 'rubber': L.rubber})

if __name__ == '__main__':
    o = barn()
    if 'look' in sys.argv:
        picture(o, '/tmp/s/bn1.png', (9.25, -2.29, 1.62), (1.58, 4.11, 1.996), 26.4, 1400, 1050, sun=(0.75, -0.35, 0.65))
        if 'all' in sys.argv: picture(o, '/tmp/s/bn2.png', (-8, -7, 5), (-1, 5, 2.4), 32, 1000, 750); picture(o, '/tmp/s/bn3.png', (12, 16, 5), (0, 7, 2), 32, 1000, 750)
    else: bake(o, int(os.environ.get('SIZE', 4096)))
