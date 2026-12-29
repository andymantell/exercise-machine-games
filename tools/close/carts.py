# The two old trailers left with the grey tractor beside the path of St Martin's campsite: a tall boarded one, teal paint coming off in flakes, and a low red tipping one.
# Sizes solved from five photographs with the tractor's own size as the rule (docs/tractors.md). What they do not show, underneath and on the hedge side, is judged.
# x runs forward to the drawbar from the axle, y to the left, the ground is 0. A bake: SCANS=folder python carts.py tealcart,redcart
from tractor import *
import random

def bartyre(m, R, w, rim, ribs, n):  # an old front tyre: ribs round the middle, short notched blocks along each shoulder
    top = R - 0.011; crown = 0.012; p = carcass(top, w, rim, crown); half = w * 0.2; mid = []
    for k in range(ribs): a = -half + 2 * half * k / ribs; b = a + 2 * half / ribs; mid += [(a + 0.0035, top - 0.002), (a + 0.0045, R), (b - 0.0045, R), (b - 0.0035, top - 0.002)]
    spun(m, p[:7] + mid + p[8:], 'rubber', 80)
    for side in (1, -1):
        for k in range(n):
            a = (k + (0.5 if side < 0 else 0)) * 2 * math.pi / n; q = math.pi / n * 0.6; F, H = [], []; bm = bmesh.new()
            for s, r, d, z in ((0.46, R - 0.002, 0.018, 1), (0.8, R - 0.008, 0.02, 1), (0.93, R - 0.022, 0.024, 0.8), (1.0, R - 0.052, 0.012, 0.45)):
                y = side * s * w / 2 * (1.02 if s > 0.9 else 1); F.append([bm.verts.new(polar(a + e * q * z, r - d, y * 0.9)) for e in (-1.1, 1.1)]); H.append([bm.verts.new(polar(a + e * q * z, r, y)) for e in (-1, 1)])
            for i in range(3): bm.faces.new((H[i][0], H[i][1], H[i + 1][1], H[i + 1][0])); bm.faces.new((F[i][0], H[i][0], H[i + 1][0], F[i + 1][0])); bm.faces.new((F[i][1], H[i][1], H[i + 1][1], F[i + 1][1]))
            for i in (0, -1): bm.faces.new((F[i][0], F[i][1], H[i][1], H[i][0]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, 'rubber', smooth=False)
def wheel(m, at, o, R, w, rim, n, studs, bore, hub, look):  # a pressed steel wheel: rim, a dished centre with a hollow for the studs, a long hub with its cap
    m.at = place(at); bartyre(m, R, w, rim, 3, n); e = w * 0.4; f = rim + 0.014
    spun(m, [(-e - 0.004, f), (-e - 0.01, f - 0.006), (-e, rim - 0.006), (-e * 0.55, rim - 0.012), (-e * 0.3, rim - 0.04), (e * 0.3, rim - 0.04), (e * 0.55, rim - 0.012), (e, rim - 0.006), (e + 0.01, f - 0.006), (e + 0.004, f), (e, f - 0.004), (e * 0.62, rim - 0.004), (e * 0.36, rim - 0.034), (-e * 0.36, rim - 0.034), (-e * 0.62, rim - 0.004), (-e, f - 0.004)], look, 72)
    c = rim - 0.036; y0 = e * 0.12; m.turned([(y0 - 0.02, c), (y0, c * 0.98), (y0 + 0.012, c * 0.9), (y0 + 0.034, c * 0.8), (y0 + 0.042, c * 0.7), (y0 + 0.036, c * 0.61), (y0 + 0.006, c * 0.53), (y0 - 0.002, c * 0.5), (y0 - 0.002, 0.03)], (0, 0, 0), (0, o, 0), look, 64)
    for k in range(studs): a = k * 2 * math.pi / studs + 0.5; bolt(m, (math.cos(a) * bore, o * (y0 - 0.002), math.sin(a) * bore), (0, o, 0), 0.013, 'iron', 0.017)
    m.turned([(y0 - 0.004, 0.052), (y0 + 0.02, 0.05), (y0 + 0.03, 0.044), (y0 + hub * 0.62, 0.042), (y0 + hub * 0.64, 0.047), (y0 + hub * 0.72, 0.047), (y0 + hub * 0.76, 0.036), (y0 + hub * 0.95, 0.034), (y0 + hub, 0.026), (y0 + hub, 0.0)], (0, 0, 0), (0, o, 0), look, 32); m.turned([(-w * 0.75, 0.06), (-w * 0.1, 0.075), (0, 0.07)], (0, 0, 0), (0, o, 0), 'under', 28); m.at = Matrix()
def springs(m, y, x0, x1, z, sag, n=5):  # leaves, clamped to the axle in the middle
    for k in range(n): s = 1 - k * 0.17; m.sheet([[(x0 + (x1 - x0) * (0.5 + (t - 0.5) * s), y + q, z - sag * (1 - (2 * (t - 0.5) * s) ** 2) - k * 0.0075) for q in (-0.024, 0.024)] for t in np.linspace(0, 1, 13)], 'iron', 0.0068)
    c = (x0 + x1) / 2; m.box((c - 0.05, c + 0.05), (y - 0.034, y + 0.034), (z - sag - n * 0.0075 - 0.014, z - sag + 0.006), 'iron', 0.004); [m.tube([(c + a, y + b, z - sag - 0.07), (c + a, y + b, z - sag + 0.03)], 0.006, 'iron', 8) for a in (-0.036, 0.036) for b in (-0.03, 0.03)]
    for x in (x0, x1): m.box((x - 0.02, x + 0.02), (y - 0.03, y + 0.03), (z - 0.012, z + 0.06), 'iron', 0.004); m.tube([(x, y - 0.042, z), (x, y + 0.042, z)], 0.0095, 'iron', 10)

def tealcart():
    m = Model('tealcart'); X0, X1, W, TOP, LOW = -1.42, 1.51, 0.75, 1.48, 0.52; S0, PIT = 1.357, 0.132; T = 0.022; seams = [S0 - PIT * k for k in range(7)]; r = random.Random(4); posts = (-0.443, 0.533); g = 0.0022
    rows = [(TOP - 0.004, seams[0])] + list(zip(seams, seams[1:])) + [(seams[6], LOW + 0.034)]
    for q in (1, -1):
        for i, (a, b) in enumerate(rows):
            y = sorted((q * (W - 0.004), q * (W - 0.004 - T))); near = q < 0; j = lambda: r.uniform(-0.0015, 0.0015)
            if near and i == 4:  # the split board on the path side: its lower half is gone between two posts, a long splinter left
                m.box((X0 + 0.004, 0.0), y, (b + g, a - g), 'teal', 0.003); m.box((posts[1], X1 - 0.004), y, (b + g, a - g), 'teal', 0.003); d = (0, -T, 0); yy = -(W - 0.004 - T); m.slab([(-0.002, yy, a - g), (posts[1], yy, a - g), (posts[1], yy, b + 0.049), (0.4, yy, b + 0.052), (0.29, yy, b + 0.044), (0.17, yy, b + 0.05), (0.08, yy, b + 0.036), (0.04, yy, b + 0.012), (-0.002, yy, b + g)], d, 'teal', 0.001)
                m.slab([(0.04, yy + 0.012, b + 0.03), (0.24, yy + 0.012, b + 0.024), (posts[1], yy + 0.012, b + 0.006), (posts[1], yy + 0.012, b + 0.018), (0.22, yy + 0.012, b + 0.04), (0.07, yy + 0.012, b + 0.046)], (0, -0.008, 0), 'bare', 0.001)
            elif near and i == len(rows) - 1: yy = -(W - 0.004 - T); m.slab([(X0 + 0.17, yy, b), (X1 - 0.004, yy, b), (X1 - 0.004, yy, a - g), (X0 + 0.004, yy, a - g), (X0 + 0.004, yy, b + 0.056), (X0 + 0.05, yy, b + 0.05), (X0 + 0.09, yy, b + 0.026), (X0 + 0.13, yy, b + 0.02)], (0, -T, 0), 'teal', 0.002)
            else: k = j(); m.box((X0 + 0.004, X1 - 0.004), (y[0] + k, y[1] + k), (b + g, a - g), 'teal', 0.003)
        for x in (X0 + 0.02, posts[0], posts[1]): m.box((x - 0.02, x + 0.02), sorted((q * (W - 0.027), q * (W - 0.033))), (LOW + 0.04, TOP), 'inrust', 0.001)
        m.box((X0, X1), sorted((q * W, q * (W - 0.005))), (TOP - 0.037, TOP), 'tealsteel', 0.001); m.box((X0, X1), sorted((q * W, q * (W - 0.034))), (TOP - 0.001, TOP + 0.004), 'tealsteel', 0.001)
        m.box((X0, X1), sorted((q * (W + 0.002), q * (W - 0.004))), (LOW, LOW + 0.042), 'tealsteel', 0.001); m.box((X0, X1), sorted((q * W, q * (W - 0.05))), (LOW, LOW + 0.005), 'tealsteel', 0.001)
        for x in np.arange(X0 + 0.12, X1, 0.31): bolt(m, (x, q * W, TOP - 0.018), (0, q, 0), 0.0065, 'tealsteel', 0.004)
        for x in posts:  # upright steel channels, their heads cut on the slant
            for e in (-1, 1): m.slab([(x + e * 0.03, q * (W - 0.002), LOW - 0.012), (x + e * 0.03, q * (W + 0.05), LOW - 0.012), (x + e * 0.03, q * (W + 0.05), TOP - 0.095), (x + e * 0.03, q * (W - 0.002), TOP - 0.04)], (-e * 0.005, 0, 0), 'tealpost', 0.0008)
            m.slab([(x - 0.03, q * (W + 0.05), LOW - 0.012), (x + 0.03, q * (W + 0.05), LOW - 0.012), (x + 0.03, q * (W + 0.05), TOP - 0.095), (x - 0.03, q * (W + 0.05), TOP - 0.095)], (0, -q * 0.005, 0), 'tealpost', 0.0008); m.slab([(x - 0.03, q * (W + 0.05), TOP - 0.095), (x + 0.03, q * (W + 0.05), TOP - 0.095), (x + 0.03, q * W, TOP - 0.04), (x - 0.03, q * W, TOP - 0.04)], (0, 0, -0.005), 'tealpost', 0.0008)
        for x, e in ((X0 + 0.03, 1), (posts[0] + 0.075, 1), (posts[1] - 0.075, -1), (X1 - 0.03, -1)):  # rope hooks: an eye bolted on and a bent rod
            z = seams[3] + 0.09; y = q * W; m.slab([(x - 0.017, y, z - 0.03), (x + 0.017, y, z - 0.03), (x + 0.017, y, z + 0.03), (x - 0.017, y, z + 0.03)], (0, q * 0.005, 0), 'rusty', 0.001); bolt(m, (x, y + q * 0.005, z + 0.015), (0, q, 0), 0.01, 'rusty')
            m.tube(curve([(x, y + q * 0.01, z), (x - e * 0.004, y + q * 0.04, z - 0.002), (x - e * 0.012, y + q * 0.052, z - 0.03), (x - e * 0.012, y + q * 0.045, z - 0.085)], 6), 0.0065, 'hook', 10)
            if x == posts[1] - 0.075: m.tube(curve([(x, y + q * 0.01, z + 0.01), (x + e * 0.004, y + q * 0.04, z + 0.014), (x + e * 0.012, y + q * 0.052, z + 0.04), (x + e * 0.012, y + q * 0.045, z + 0.1)], 6), 0.0065, 'hook', 10)
            if x == posts[0] + 0.075: m.tube([(x + 0.004, y + q * 0.012, z - 0.03), (x + 0.004, y + q * 0.012, z - 0.215)], 0.006, 'hook', 10); m.box((x - 0.014, x + 0.018), sorted((y, y + q * 0.018)), (z - 0.222, z - 0.2), 'rusty', 0.002)
    for i, (a, b) in enumerate(rows[:6]):  # the front: a new bare board along its top, and nothing left below the sixth, where the floor shows through
        for y0, y1 in ((-W + 0.03, 0.0), (0.0, W - 0.03)):
            if i < 5: m.box((X1 - 0.004 - T, X1 - 0.004), (y0, y1), (b + g, a - g - (0.008 if i == 0 else 0)), 'bare' if i == 0 else 'teal', 0.003)
            else: n = 14; m.slab([(X1 - 0.004, y0, a - g), (X1 - 0.004, y1, a - g)] + [(X1 - 0.004, y1 + (y0 - y1) * k / n, b + 0.012 + r.uniform(0, 0.022) + (0.045 if y0 < 0 and k in (3, 4, 5) else 0)) for k in range(n + 1)], (-T, 0, 0), 'teal', 0.001)
    y = -0.02; m.slab([(X1, y - 0.022, LOW), (X1, y + 0.022, LOW), (X1, y + 0.022, TOP - 0.02), (X1, y + 0.014, TOP - 0.004), (X1, y - 0.022, TOP - 0.004)], (0.006, 0, 0), 'tealpost', 0.001); m.box((X1, X1 + 0.045), (y + 0.018, y + 0.024), (LOW, TOP - 0.06), 'tealpost', 0.001)
    for z in seams:  # the boards' tongues, dark in the joints
        for q in (1, -1): m.box((X0 + 0.006, X1 - 0.006), sorted((q * (W - 0.012), q * (W - 0.018))), (z - 0.006, z + 0.006), 'tealpost', 0)
        if z > S0 - PIT * 4.5: m.box((X1 - 0.018, X1 - 0.012), (-W + 0.03, W - 0.03), (z - 0.006, z + 0.006), 'tealpost', 0)
    for e, x in ((1, X1), (-1, X0)):  # the tail stands open: only its rusty sill is left
        m.box(sorted((x + e * 0.003, x - e * 0.004)), (-W, W), (LOW - 0.03, LOW + 0.042), 'tealsteel' if e > 0 else 'corner', 0.001); m.box(sorted((x, x - e * 0.05)), (-W, W), (LOW - 0.03, LOW - 0.025), 'under', 0.001)
        for q in (1, -1):  # corner angles with their rivets
            look = 'tealsteel' if e > 0 else 'corner'; m.box(sorted((x + e * 0.001, x - e * 0.004)), sorted((q * (W + 0.001), q * (W - 0.045))), (LOW, TOP), look, 0.001); m.box(sorted((x + e * 0.001, x - e * 0.045)), sorted((q * (W + 0.001), q * (W - 0.004))), (LOW, TOP), look, 0.001)
            for k in range(14): z = LOW + 0.05 + k * 0.068; m.turned([(0, 0.0075), (0.003, 0.0065), (0.0045, 0.003), (0.0048, 0.0)], (x + e * 0.001, q * (W - 0.022 + 0.008 * (-1) ** k), z), (e, 0, 0), look, 10); m.turned([(0, 0.0075), (0.003, 0.0065), (0.0045, 0.003), (0.0048, 0.0)], (x - e * (0.022 + 0.008 * (-1) ** k), q * (W + 0.001), z), (0, q, 0), look, 10)
    m.box((X1 - 0.03, X1 - 0.004), (-W + 0.02, W - 0.02), (TOP - 0.002, TOP + 0.002), 'bare', 0.001)
    for q in (1, -1): m.beam((X0 + 0.03, q * (W + 0.001), LOW + 0.28), (X0 + 0.24, q * (W + 0.001), LOW + 0.03), 0.006, 0.035, 'corner', up=(0, 0, 1)) if q > 0 else None
    ys = np.linspace(-W + 0.03, W - 0.03, 9); [m.box((X0 + 0.01, X1 - 0.01), (a + 0.002, b - 0.002), (LOW + 0.01, LOW + 0.034), 'floor', 0.003) for a, b in zip(ys, ys[1:])]
    [m.beam((x0, y0, LOW + 0.045 + k * 0.004), (x1, y1, LOW + 0.045 + k * 0.004), 0.12, 0.018, 'teal', round=0.002) for k, (x0, y0, x1, y1) in enumerate(((0.05, 0.42, 1.2, 0.3), (0.35, 0.1, 1.38, 0.18), (0.6, -0.2, 1.36, -0.05)))]  # loose old boards lying on the floor
    for q in (1, -1):
        m.box((X0 + 0.02, X1 - 0.02), sorted((q * 0.5, q * 0.55)), (LOW - 0.08, LOW + 0.008), 'under', 0.004); springs(m, q * 0.66, -0.4, 0.4, LOW - 0.05, 0.05); m.box((-0.42, 0.42), sorted((q * 0.63, q * 0.69)), (LOW - 0.02, LOW), 'under', 0.003); wheel(m, (0, q * 0.885, 0.385), q, 0.392, 0.178, 0.229, 30, 5, 0.07, 0.115, 'wheel')
        m.beam((0.03, q * 0.6, 0.39), (0.95, q * 0.5, LOW - 0.05), 0.045, 0.012, 'under'); m.beam((-0.02, q * 0.74, 0.39), (-0.02, q * 0.56, LOW - 0.03), 0.07, 0.01, 'under', up=(0, 1, 0))
    for x in (-1.2, -0.6, 0.6, 1.1, X1 - 0.03): m.box((x - 0.025, x + 0.025), (-W + 0.05, W - 0.05), (LOW - 0.06, LOW + 0.008), 'under', 0.003)
    m.beam((0, -0.8, 0.385), (0, 0.8, 0.385), 0.045, 0.045, 'under'); z = LOW - 0.075; E = X1 + 0.76
    m.box((0.6, X1 + 0.62), (-0.05, 0.05), (z - 0.04, z + 0.045), 'under', 0.004); m.box((X1 + 0.42, X1 + 0.68), (-0.062, 0.062), (z - 0.05, z + 0.058), 'under', 0.005); [m.beam((X1, q * 0.3, LOW - 0.02), (X1 + 0.45, q * 0.05, z), 0.04, 0.05, 'under') for q in (1, -1)]
    [m.beam((X1 + 0.004, y, LOW + 0.27), (X1 + 0.38, y * 0.4 - 0.01, z + 0.05), 0.008, 0.05, 'under', up=(0, 1, 0)) for y in (-0.055, 0.015)]
    m.tube([(E + 0.03 + 0.042 * math.cos(a), 0.042 * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 25)], 0.014, 'rusty', 12, ends=False); m.box((X1 + 0.66, E - 0.005), (-0.025, 0.025), (z - 0.014, z + 0.014), 'rusty', 0.004)
    J = V((X1 + 0.36, -0.105, 0)); m.tube([J + V((0, 0, 0.3)), J + V((0, 0, 0.88))], 0.024, 'rusty', 20); m.turned([(0.87, 0.029), (0.9, 0.029), (0.905, 0.02)], J, (0, 0, 1), 'hook', 20); m.tube([J + V((0, 0, 0.18)), J + V((0, 0, 0.32))], 0.018, 'rusty', 16); m.box((J.x - 0.07, J.x + 0.07), (J.y - 0.06, J.y + 0.06), (0.165, 0.18), 'rusty', 0.004)  # the jack that holds her nose up, its crank bent over at the top
    m.tube(curve([J + V((0, 0, 0.89)), J + V((0, 0, 1.0)), J + V((-0.012, 0, 1.045)), J + V((-0.07, -0.01, 1.075)), J + V((-0.17, -0.02, 1.1))], 6), 0.0095, 'jack', 12); m.box((J.x - 0.045, J.x + 0.045), (J.y - 0.04, -0.045), (z - 0.045, z + 0.05), 'rusty', 0.004); m.tube([J + V((0.02, 0, z)), J + V((0.09, -0.03, z - 0.02)), J + V((0.1, -0.03, z - 0.09))], 0.006, 'rusty', 8)
    return m.done(LOOKS, crisp=True)

def redcart():  # the low one, its tail to the road and its nose in the air. Frame of angle iron, boards let into it, wheels outside the body under round guards
    m = Model('redcart'); X0, X1, W, LOW, TOP = -1.02, 1.0, 0.67, 0.36, 0.77; r = random.Random(9); T = 0.02; R = 0.33
    for q in (1, -1):
        for k in range(3): a = LOW + 0.04 + k * 0.118; m.box((X0 + 0.01, X1 - 0.01), sorted((q * (W - 0.006), q * (W - 0.006 - T))), (a, a + 0.1155 + r.uniform(-0.001, 0.0)), 'plank', 0.003)
        for z0, z1 in ((LOW, LOW + 0.045), (TOP - 0.04, TOP)): m.box((X0, X1), sorted((q * W, q * (W - 0.006))), (z0, z1), 'red', 0.0015)
        m.box((X0, X1), sorted((q * W, q * (W - 0.04))), (TOP, TOP + 0.005), 'red', 0.0015); m.box((X0, X1), sorted((q * W, q * (W - 0.045))), (LOW - 0.005, LOW), 'red', 0.0015)
        for x in (X0 + 0.022, -0.35, 0.33, X1 - 0.022): m.box((x - 0.022, x + 0.022), sorted((q * (W + 0.002), q * (W - 0.006))), (LOW, TOP), 'red', 0.0015); [bolt(m, (x, q * (W + 0.002), z), (0, q, 0), 0.008, 'red') for z in (LOW + 0.1, TOP - 0.09)]
        m.box((X0 - 0.03, X0 + 0.09), sorted((q * (W + 0.004), q * (W + 0.07))), (LOW - 0.03, LOW + 0.05), 'red', 0.004)  # the tail's catches
        c = (0.05, q * (W + 0.18), R - 0.02); wheel(m, c, q, R, 0.155, 0.19, 26, 4, 0.055, 0.075, 'redwheel')
        an = np.linspace(math.radians(2), math.radians(196), 40); y0, y1 = c[1] - 0.1, c[1] + 0.1; m.sheet([[(c[0] - math.cos(a) * 0.375, y, c[2] + math.sin(a) * 0.375 - 0.012 * abs((y - c[1]) / 0.1) ** 4) for y in np.linspace(y0, y1, 9)] for a in an], 'guard', 0.0025, flip=False)
        for y in (y0, y1): m.tube([(c[0] - math.cos(a) * 0.375, y, c[2] + math.sin(a) * 0.375 - 0.012) for a in an], 0.0045, 'guard', 8)
        for a in (0.6, 2.4): m.beam((c[0] - math.cos(a) * 0.37, y0 if q > 0 else y1, c[2] + math.sin(a) * 0.37 - 0.01), (c[0] - math.cos(a) * 0.37, q * (W - 0.01), c[2] + math.sin(a) * 0.35), 0.03, 0.006, 'red')
    for x, e in ((X0, -1), (X1, 1)):
        for k in range(3): a = LOW + 0.04 + k * 0.118; m.box(sorted((x - e * 0.006, x - e * (0.006 + T))), (-W + 0.03, W - 0.03), (a, a + 0.115), 'plank' if e < 0 else 'inner', 0.003)
        for z0, z1 in ((LOW, LOW + 0.045), (TOP - 0.04, TOP)): m.box(sorted((x, x - e * 0.006)), (-W, W), (z0, z1), 'red', 0.0015)
        m.box(sorted((x, x - e * 0.035)), (-W, W), (TOP, TOP + 0.005), 'red' if e < 0 else 'inner', 0.0015); [m.box(sorted((x + e * 0.002, x - e * 0.006)), sorted((q * W, q * (W - 0.045))), (LOW, TOP), 'red', 0.0015) for q in (1, -1)]
    ys = np.linspace(-W + 0.03, W - 0.03, 8); [m.box((X0 + 0.03, X1 - 0.03), (a + 0.0015, b - 0.0015), (LOW + 0.008, LOW + 0.03), 'inner', 0.003) for a, b in zip(ys, ys[1:])]
    for q in (1, -1): m.box((X0 + 0.05, X1), sorted((q * 0.3, q * 0.34)), (LOW - 0.07, LOW), 'red', 0.003); m.beam((X1 - 0.3, q * 0.32, LOW - 0.04), (X1 + 0.75, q * 0.03, LOW - 0.06), 0.035, 0.06, 'red')
    m.beam((0.05, -0.78, R - 0.02), (0.05, 0.78, R - 0.02), 0.045, 0.045, 'under'); [m.box((0.0, 0.1), sorted((q * 0.29, q * 0.35)), (R, LOW - 0.02), 'under', 0.003) for q in (1, -1)]
    e = V((X1 + 0.84, 0, LOW - 0.06)); m.tube([e + V((0.04 * math.cos(a), 0.04 * math.sin(a), 0)) for a in np.linspace(0, 2 * math.pi, 25)], 0.012, 'under', 12, ends=False); m.box((X1 + 0.7, X1 + 0.81), (-0.045, 0.045), (LOW - 0.09, LOW - 0.03), 'red', 0.005)
    # the tipping catch's red head standing beyond the front board, and the bent rod on the path side
    m.box((X1 + 0.1, X1 + 0.16), (-0.03, 0.03), (LOW - 0.05, TOP + 0.13), 'red', 0.004); m.box((X1 + 0.05, X1 + 0.21), (-0.075, 0.075), (TOP + 0.11, TOP + 0.17), 'red', 0.012)
    m.tube(curve([(X1 - 0.12, W + 0.01, TOP - 0.05), (X1 - 0.1, W + 0.12, TOP - 0.04), (X1 - 0.12, W + 0.29, TOP - 0.14), (X1 - 0.15, W + 0.36, TOP - 0.34), (X1 - 0.16, W + 0.38, 0.28)], 8), 0.011, 'rusty', 12); m.box((X1 - 0.16, X1 - 0.08), (W, W + 0.07), (TOP - 0.075, TOP - 0.025), 'red', 0.004)
    return m.done(LOOKS, crisp=True)

def tussock():  # long grass such as grows up where nothing is mown: round the wheels of what has not moved for years
    m = Model('tussock'); r = random.Random(3)
    for k in range(240):
        a, q = r.uniform(0, 2 * math.pi), r.uniform(0, 1) ** 0.7 * 0.17; x, y = math.cos(a) * q, math.sin(a) * q; b = a + r.gauss(0, 0.7); L_, bend, w = r.uniform(0.16, 0.42) * (1 - q), r.uniform(0.05, 0.9) * (0.4 + 3 * q), r.uniform(0.0016, 0.003); side = V((-math.sin(b), math.cos(b), 0)); p, t, rows = V((x, y, -0.05)), 0.1 * r.random(), []
        for i in range(5): u = i / 4; rows.append([tuple(p - side * w * (1 - u ** 2 * 0.92)), tuple(p + side * w * (1 - u ** 2 * 0.92))]); t += bend * 0.42; p = p + V((math.cos(b) * math.sin(t), math.sin(b) * math.sin(t), math.cos(t))) * (L_ + 0.05) / 4
        m.sheet(rows, 'straw' if r.random() < 0.28 else 'blade')
    return m.done(LOOKS, crisp=True)

# ---- surfaces, linear, read off the photographs
def flaked(much, teal=(0.06, 0.155, 0.185)):  # teal over pinkish white primer over grey wood; it leaves in flakes, most along the joints, with a yellow-green stain
    def f(p):
        nn = p.n('ShaderNodeSeparateXYZ', Vector=p.n('ShaderNodeNewGeometry').outputs['Normal']).outputs; inw = p.m('ADD', p.ramp(p.m('MULTIPLY', nn[1], p.sep[1]), -0.35, -0.6), p.ramp(p.m('MULTIPLY', nn[0], p.sep[0]), -1.2, -1.4), clamp=True)
        own = p.n('ShaderNodeNewGeometry').outputs['Random Per Island']; side = p.m('ABSOLUTE', p.n('ShaderNodeSeparateXYZ', Vector=p.n('ShaderNodeNewGeometry').outputs['Normal']).outputs[0]); c = p.mix(p.ramp(p.noise(3, 6, 0.65), 0.3, 0.7), teal, tuple(v * 0.72 for v in teal)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(30, 5, 0.7, (0.05, 0.05, 1)), 0.4, 0.8), 0.25), c, tuple(v * 1.35 + 0.02 for v in teal))
        c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(7, 6, 0.7, shift=5), 0.55, 0.72), 0.5), c, (0.15, 0.15, 0.055)); e = p.m('MULTIPLY', p.edges(0.014), 0.12); n = p.m('ADD', p.m('ADD', p.m('MULTIPLY', p.noise(5, 9, 0.72, (0.8, 0.8, 1.15), 2), 0.7), p.m('MULTIPLY', p.noise(24, 8, 0.75, (0.7, 0.7, 1.2), 6), 0.3)), p.m('ADD', e, p.m('MULTIPLY', p.m('SUBTRACT', own, 0.5), 0.05))); lim = p.m('SUBTRACT', 0.68 - much * 0.2, p.m('MULTIPLY', p.ramp(p.sep[2], 1.05, 0.7), 0.035)); lim2 = p.m('ADD', lim, 0.012); chip = p.ramp(n, lim, lim2); deep = p.ramp(n, p.m('ADD', lim, 0.035), p.m('ADD', lim, 0.05))
        under = p.mix(deep, p.mix(p.noise(40, 5), (0.56, 0.49, 0.47), (0.4, 0.35, 0.33)), p.mix(p.noise(60, 5, 0.7, (0.05, 0.05, 1)), (0.24, 0.2, 0.17), (0.12, 0.095, 0.08))); c = p.mix(chip, c, under); c = p.mix(p.m('MULTIPLY', p.nook(0.02), 0.75), c, (0.012, 0.02, 0.02)); run = p.m('MULTIPLY', p.ramp(p.noise(18, 4, 0.6, (1, 1, 0.06)), 0.6, 0.8), 0.3); old = p.mix(p.ramp(p.noise(12, 9, 0.75, (0.5, 0.5, 1), 9), 0.47, 0.54), p.mix(p.noise(45, 6, 0.7, (0.05, 0.05, 1)), (0.24, 0.2, 0.18), (0.11, 0.088, 0.078)), (0.022, 0.026, 0.036)); return p.mix(inw, p.mix(run, c, (0.05, 0.075, 0.07)), p.mix(p.m('MULTIPLY', p.nook(0.02), 0.75), old, (0.012, 0.01, 0.01))), p.lerp(chip, 0.55, 0.85), 0.0, p.m('ADD', p.m('MULTIPLY', chip, -0.0006), p.m('MULTIPLY', p.noise(50, 5, 0.7, (0.05, 0.05, 1)), 0.0005))
    return f
def steelpaint(col, much, under=(0.17, 0.06, 0.035)):
    def f(p): q = L.rust(p); n = p.m('ADD', p.noise(13, 9, 0.74), p.m('MULTIPLY', p.edges(0.006), 0.05)); b = p.ramp(n, 0.68 - much * 0.25, 0.71 - much * 0.25); c = p.mix(p.noise(5, 6), col, tuple(v * 0.62 for v in col)); c = p.mix(b, c, p.mix(0.6, q[0], under)); return p.mix(L.grime(p, 0.4), c, (0.04, 0.03, 0.022)), p.lerp(b, 0.45, 0.88), 0.0, p.m('MULTIPLY', q[3], b)
    return f
def wood(a, b, axis=(0.04, 0.04, 1)):  # weathered board, dark along the grain
    def f(p): own = p.n('ShaderNodeNewGeometry').outputs['Random Per Island']; g = p.noise(55, 6, 0.72, axis); c = p.mix(p.ramp(g, 0.35, 0.7), a, b); c = p.mix(p.m('MULTIPLY', own, 0.35), c, b); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(6, 7, 0.7), 0.5, 0.75), 0.4), c, tuple(v * 0.5 for v in b)); return p.mix(p.m('MULTIPLY', p.nook(0.03), 0.6), c, (0.02, 0.015, 0.012)), 0.88, 0.0, p.m('MULTIPLY', g, 0.0012)
    return f
def newwood(p): g = p.noise(70, 6, 0.7, (1, 0.03, 1)); c = p.mix(p.ramp(g, 0.35, 0.7), (0.47, 0.32, 0.23), (0.33, 0.2, 0.13)); k = p.ramp(p.noise(16, 3, 0.5, shift=4), 0.7, 0.76); s = p.m('MULTIPLY', p.ramp(p.noise(7, 7, 0.72, shift=8), 0.52, 0.72), 0.55); return p.mix(k, p.mix(s, c, (0.16, 0.085, 0.045)), (0.12, 0.05, 0.022)), 0.82, 0.0, p.m('MULTIPLY', g, 0.0006)
def under(p): q = L.rust(p); return p.mix(p.ramp(p.noise(6, 8, 0.7), 0.4, 0.65), p.mix(0.7, q[0], (0.1, 0.045, 0.03)), (0.035, 0.022, 0.018)), 0.9, 0.0, q[3]
def tyre_(p): s = p.m('MULTIPLY', p.ramp(p.m('ADD', p.nook(0.02), p.m('MULTIPLY', p.noise(12, 7, 0.75), 0.8)), 0.6, 1.0), 0.5); return p.mix(s, (0.034, 0.032, 0.04), (0.14, 0.115, 0.09)), 0.82, 0.0, p.m('MULTIPLY', p.noise(90, 5, 0.7), 0.0004)
def blade(a, b): return lambda p: (p.mix(p.ramp(p.sep[2], 0.0, 0.3), p.mix(p.n('ShaderNodeNewGeometry').outputs['Random Per Island'], a, b), tuple(v * 1.35 for v in b)), p.lerp(p.noise(20), 0.6, 0.85), 0.0, p.m('MULTIPLY', p.noise(300, 3), 0.0003))
LOOKS = {'blade': blade((0.1, 0.16, 0.03), (0.18, 0.21, 0.055)), 'straw': blade((0.23, 0.17, 0.08), (0.3, 0.23, 0.12)), 'rubber': tyre_, 'teal': flaked(0.62), 'tealsteel': steelpaint((0.05, 0.13, 0.15), 0.42), 'tealpost': steelpaint((0.018, 0.075, 0.08), 0.22), 'corner': steelpaint((0.05, 0.1, 0.11), 0.95), 'bare': newwood, 'floor': wood((0.2, 0.17, 0.15), (0.09, 0.07, 0.06), (0.04, 1, 1)), 'under': under, 'inrust': steelpaint((0.03, 0.04, 0.05), 0.7), 'jack': steelpaint((0.45, 0.45, 0.43), 0.45), 'iron': iron, 'rusty': under, 'hook': steelpaint((0.04, 0.045, 0.05), 0.5), 'wheel': steelpaint((0.022, 0.026, 0.042), 0.3),
    'red': steelpaint((0.42, 0.02, 0.035), 0.25), 'guard': steelpaint((0.5, 0.035, 0.06), 0.2), 'redwheel': steelpaint((0.3, 0.02, 0.03), 0.4), 'plank': wood((0.27, 0.22, 0.21), (0.13, 0.1, 0.09), (0.04, 0.04, 1)), 'inner': wood((0.2, 0.13, 0.1), (0.1, 0.06, 0.045), (0.04, 0.04, 1))}

if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = globals()[name](); print(name, sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles')
        if 'look' in sys.argv:
            os.makedirs('/tmp/s', exist_ok=True); E = (((3.6, -3.4, 1.7), (0.2, 0, 0.7), 45), ((-3.9, -1.7, 1.6), (0, 0, 0.75), 45)) if name == 'tealcart' else (((-4.2, 1.7, 1.15), (0, 0.1, 0.45), 60), ((2.9, 2.2, 1.4), (0, 0, 0.45), 45))
            for i, (e, t, f) in enumerate(E): picture(o, f'/tmp/s/{name}{i}.png', e, t, f, 1000, 720, 12)
        else: bake(o, int(os.environ.get('SIZE', 4096)))
