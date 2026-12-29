# The Old Stable by the lane near the campsite, St Martin's (oldstable): granite rubble with wide pale pointing under old pantiles. x runs east along the lane, y north, and the origin is the north-west
# corner, 8.0 m above the sea. The west gable and the lane side are measured off P730 (2017) and agree with P851 (2009), the map and the laser survey to about 10 cm.
# Judged: the south wall and the east gable, which no photograph shows, and the small lean-to on the south, of which only the outline and the height are known.
from building import *
import looks as L, json
CLEAR = []; LONG, DEEP, LOW = 12.9, 5.1, -1.0; HALF = DEEP / 2; EAVE, RIDGE = 2.98, 5.14; OUT = 0.24  # EAVE: the roof's underside over the walls

def oldstable():
    CLEAR.clear(); m = Model('oldstable'); r = random.Random(17); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); box = lambda w, a0, a1, z0, z1, b, f, mat, round=0.004: w.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], b, f, mat, round)
    GABLE = dict(size=(0.4, 0.25), gap=0.012, proud=(0.012, 0.034), flush=0.012, wild=(0.44, 0.22, 0.16), worn=0.22); LANE = dict(size=(0.46, 0.31), joint=0.034, proud=(0.008, 0.026), flush=0.012, small=0.45); up = lambda y: RIDGE - abs(y + HALF) * (RIDGE - EAVE) / HALF
    # ---- the lane side: s = -x. A tall white door near the middle, set back; a white board under the eaves
    D0, D1, SILL, HEAD = -7.12, -6.16, 1.15, 2.70; f = W(0, 0, (-1, 0, 0), (0, 1, 0), 3)
    f.blocks([(-LONG, LOW), (0, LOW), (0, HEAD + 0.02), (-LONG, HEAD + 0.02)], [(D0, D1, SILL, HEAD + 0.02)], ends=(-1, 1), **LANE); box(f, -LONG - 0.02, 0.02, HEAD, HEAD + 0.2, -0.25, 0.045, 'white', 0.006)
    for a, b in ((D0 - 0.02, D0 + 0.006), (D1 - 0.006, D1 + 0.02)): box(f, a, b, SILL, HEAD, -0.25, 0.012, 'pointing', 0)
    box(f, D0, D1, SILL - 0.06, SILL + 0.03, -0.2, 0.03, 'white', 0.006); box(f, D0, D1, SILL, HEAD, -0.2, -0.19, 'dark', 0)
    for a, b in ((D0, D0 + 0.07), (D1 - 0.07, D1)): box(f, a, b, SILL + 0.03, HEAD, -0.17, -0.09, 'white')
    f.boards(D0 + 0.075, D1 - 0.075, SILL + 0.04, HEAD, 'white', 0.155, off=-0.15); f.m.turned([(0, 0.026), (0.01, 0.026), (0.02, 0.01), (0.045, 0.01), (0.05, 0.024), (0.07, 0.022), (0.075, 0.0)], f.at(D1 - 0.17, 1.95, -0.125), f.n, 'dark', 16)
    # ---- the gables: loose stones in a sea of pointing, dark boards along the slopes with a diamond where they meet
    for x, out, seed in ((0, (-1, 0, 0), 5), (LONG, (1, 0, 0), 6)):
        q = out[0]; g = W(x, 0, (0, q, 0), out, seed); s = lambda y: y * q; pts = [(-DEEP, LOW), (0, LOW), (0, up(0) - 0.03), (-HALF, RIDGE - 0.03), (-DEEP, up(0) - 0.03)]; pts = [(s(y), z) for y, z in pts]; g.rubble(pts if q > 0 else pts[::-1], **GABLE)
        for e in (-1, 1):  # e: which slope
            y1 = -HALF + e * (HALF + OUT); n = 9; line = lambda t, d: (s(-HALF + (y1 + HALF) * t), up(-HALF + (y1 + HALF) * t) + d)
            for k in range(n): c = [line(k / n + 0.001, -0.02), line((k + 1) / n - 0.001, -0.02), line((k + 1) / n - 0.001, -0.25), line(k / n + 0.001, -0.25)]; g.plate(c if q * e < 0 else c[::-1], 0.03, 0.052 + 0.002 * (k % 2), 'slateboard', 0.002)
            c = [line(0, 0.10), line(1.0, 0.10), line(1.0, -0.045), line(0, -0.045)]; g.plate(c if q * e < 0 else c[::-1], -0.02, 0.115, 'vergetile', 0.012)
        z = RIDGE - 0.2; g.plate([(s(-HALF) - 0.24, z), (s(-HALF), z - 0.24), (s(-HALF) + 0.24, z), (s(-HALF), z + 0.2)], 0.03, 0.062, 'slateboard', 0.002)
    # ---- the south wall, tall where the ground falls away; two small windows and the lean-to are judged
    b = W(0, -DEEP, (1, 0, 0), (0, -1, 0), 7); wins = [(2.4, 3.3, 1.35, 2.3), (10.0, 10.9, 1.35, 2.3)]; top = EAVE - 0.02; b.blocks([(0, LOW), (LONG, LOW), (LONG, top), (0, top)], wins, ends=(-1, 1), **LANE)
    for a0, a1, z0, z1 in wins:
        box(b, a0, a1, z0, z1, -0.25, -0.24, 'dark', 0); box(b, a0 - 0.05, a1 + 0.05, z0 - 0.08, z0, -0.2, 0.05, 'granite', 0.012); am = (a0 + a1) / 2
        for p, q in ((a0, am), (am, a1)): b.light(p, q, z0, z1, 0.06, 'white', -0.09, 0.05, 'pane', bars=()); CLEAR.append([tuple(map(float, b.at(a, z, -0.105))) for a, z in ((p + 0.06, z0 + 0.07), (q - 0.06, z0 + 0.07), (q - 0.06, z1 - 0.06), (p + 0.06, z1 - 0.06))])
    x0, x1, y1 = 6.1, 8.6, -DEEP - 1.7; T, F = 2.72, 1.78; z = lambda y: T + (T - F) * (y + DEEP) / 1.7; e = W(0, y1, (1, 0, 0), (0, -1, 0), 8); e.blocks([(x0, LOW), (x0 + 0.75, LOW), (x0 + 0.75, F), (x0, F)], **LANE); e.blocks([(x1 - 0.75, LOW), (x1, LOW), (x1, F), (x1 - 0.75, F)], **LANE)
    e.boards(x0 + 0.8, x1 - 0.8, -0.38, F - 0.12, 'white', 0.15, off=-0.12); box(e, x0 + 0.75, x1 - 0.75, F - 0.12, F, -0.2, 0.0, 'white'); box(e, x0 + 0.75, x1 - 0.75, LOW, -0.38, -0.2, 0.0, 'pointing', 0)
    for x, q in ((x0, -1), (x1, 1)): g = W(x, 0, (0, q, 0), (q, 0, 0), 9 + q); p = [(y1, LOW), (-DEEP, LOW), (-DEEP, T), (y1, F)]; p = [(y * q, h) for y, h in p]; g.blocks(p if q > 0 else p[::-1], **LANE)
    # ---- old clay tiles, a cement-bedded ridge, the rooflight over the door, gutters, the stove's flue
    pitch = V((0, HALF + OUT, up(OUT) - RIDGE)); long = pitch.length
    for q in (-1, 1):
        d = V((0, q * pitch.y, pitch.z)).normalized(); nn = V((0, -q * d.z * 1.0 * 1, abs(d.y))).normalized(); nn = V((0, q * abs(d.z), abs(d.y))); ee = V((-q, 0, 0)); sag = lambda a, u: -0.03 * (1 - (a / (LONG / 2)) ** 2); at = lambda a, u: V((LONG / 2, -HALF, RIDGE + 0.02)) + ee * a + d * u + nn * sag(a, u); h = LONG / 2 + 0.09
        pantiles(m, at, nn, -h, h, long + 0.05, 30 + q, wide=0.36, gauge=0.3); m.slab([at(a, u) - nn * 0.075 for a, u in ((-h + 0.05, 0.02), (h - 0.05, 0.02), (h - 0.05, long - 0.03), (-h + 0.05, long - 0.03))], nn * 0.02, 'dark', 0)
        if q > 0:  # x runs with -a on this side
            c = LONG / 2 - 6.72; u0, u1 = long - 1.72, long - 0.52
            for a0, a1, v0, v1 in ((c - 0.36, c + 0.36, u0 - 0.06, u0), (c - 0.36, c + 0.36, u1, u1 + 0.1), (c - 0.36, c - 0.3, u0, u1), (c + 0.3, c + 0.36, u0, u1)): m.slab([at(a, u) + nn * 0.02 for a, u in ((a0, v0), (a0, v1), (a1, v1), (a1, v0))][::-1], nn * 0.07, 'flash', 0.004)
            m.slab([at(a, u) + nn * 0.06 for a, u in ((c - 0.3, u0), (c - 0.3, u1), (c + 0.3, u1), (c + 0.3, u0))][::-1], nn * 0.012, 'skylight', 0); m.slab([at(a, u) + nn * 0.045 for a, u in ((c - 0.4, u1 + 0.1), (c - 0.4, u1 + 0.32), (c + 0.4, u1 + 0.32), (c + 0.4, u1 + 0.1))][::-1], nn * 0.006, 'lead', 0)
    n = 29; k = (LONG + 0.18) / n
    for i in range(n):
        x = -0.09 + i * k; h = 0.004 * (i % 2) + r.uniform(-0.004, 0.004); z0 = RIDGE + 0.17 + h; m.sheet([[(xx, -HALF + yy, z0 + zz) for yy, zz in ((-0.2, -0.135), (-0.1, -0.06), (-0.025, -0.008), (0, 0.0), (0.025, -0.008), (0.1, -0.06), (0.2, -0.135))] for xx in (x, x + k + 0.012)], 'ridgetile', 0.016, smooth=True, flip=True)
    for q in (-1, 1): m.slab([(-0.07, -HALF + q * 0.17, RIDGE - 0.02), (LONG + 0.07, -HALF + q * 0.17, RIDGE - 0.02), (LONG + 0.07, -HALF + q * 0.17, RIDGE + 0.055), (-0.07, -HALF + q * 0.17, RIDGE + 0.055)], (0, q * 0.035, -0.02), 'pointing', 0.008)
    for x in (-0.085, LONG + 0.065): m.slab([(x, -HALF - 0.18, RIDGE + 0.02), (x, -HALF + 0.18, RIDGE + 0.02), (x, -HALF, RIDGE + 0.15)], (0.02, 0, 0), 'vergetile', 0.002)
    ge = up(OUT) - 0.01; gutter(m, (LONG + 0.12, OUT - 0.02, ge), (-0.12, OUT - 0.02, ge - 0.03), (0, 1, 0)); gutter(m, (-0.12, -DEEP - OUT + 0.02, ge), (LONG + 0.12, -DEEP - OUT + 0.02, ge - 0.03), (0, -1, 0))
    for i in range(28): x = 0.1 + i * 0.47; m.tube([(x, OUT - 0.02 + 0.055 + 0.066 * math.sin(t), ge - 0.02 - 0.062 * math.cos(t)) for t in np.linspace(-1.5, 1.5, 8)], 0.011, 'black', 6)
    pipe(m, [(LONG - 0.12, -DEEP - OUT - 0.04, ge - 0.06), (LONG - 0.12, -DEEP - OUT - 0.04, ge - 0.16), (LONG - 0.12, -DEEP - 0.06, ge - 0.36), (LONG - 0.12, -DEEP - 0.06, -0.6)], (1.9, 0.3))
    m.turned([(-0.25, 0.115), (0.12, 0.115), (0.13, 0.15), (0.18, 0.15), (0.2, 0.118), (0.56, 0.118), (0.57, 0.17), (0.6, 0.17), (0.62, 0.125), (0.73, 0.125), (0.74, 0.09), (0.7, 0.0)], (11.4, -HALF, RIDGE + 0.2), (0, 0, 1), 'black', 28)
    d = V((0, -1.7, F - T)); lx = V((1, 0, 0)); nn = V((0, F - T, 1.7)).normalized(); nn = nn if nn.z > 0 else -nn; dn = d.normalized(); at = lambda a, u: V((7.35, -DEEP + 0.01, T + 0.03)) + lx * a + dn * u; pantiles(m, at, nn, -1.33, 1.33, d.length + 0.14, 41, wide=0.36, gauge=0.3); m.slab([at(a, u) - nn * 0.035 for a, u in ((-1.28, 0.0), (1.28, 0.0), (1.28, d.length + 0.08), (-1.28, d.length + 0.08))], nn * 0.02, 'dark', 0)
    # ---- what they are made of
    def stone(p):  # brown granite, one in five of them stained red with iron
        g = L.granite(p); o = L.own(p); red = p.ramp(p.m('FRACT', p.m('MULTIPLY', o, 5.7)), 0.84, 0.88); n = p.noise(26, 7, 0.75); c = p.mix(0.55, g[0], p.mix(o, (0.17, 0.125, 0.08), (0.29, 0.235, 0.17))); c = p.mix(p.m('MULTIPLY', p.ramp(n, 0.52, 0.7), 0.6), c, (0.09, 0.068, 0.045)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(19, 8, 0.75, shift=3), 0.56, 0.68), 0.5), c, (0.4, 0.38, 0.3)); return p.mix(p.m('MULTIPLY', red, 0.6), c, (0.17, 0.08, 0.048)), *g[1:]
    def pointing(p): n = p.noise(5, 8, 0.7); return p.mix(L.grime(p, 0.35), p.mix(n, (0.23, 0.232, 0.225), (0.37, 0.368, 0.352)), (0.15, 0.14, 0.12)), 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', n, 0.006), p.m('MULTIPLY', p.noise(110, 4), 0.0025))
    def tile(p):  # orange clay gone brown, every tile its own shade, grey and green lichen on the rolls
        c = p.mix(L.own(p), (0.15, 0.055, 0.034), (0.31, 0.115, 0.06)); c = p.mix(p.ramp(p.noise(16, 6, 0.7), 0.5, 0.8), c, (0.14, 0.06, 0.04)); a = p.ramp(p.m('ADD', p.noise(13, 9, 0.78, (1, 0.45, 0.45)), p.m('MULTIPLY', p.noise(1.1, 3), 0.4)), 0.66, 0.78); b = p.ramp(p.noise(9, 9, 0.76, shift=5), 0.52, 0.64)
        c = p.mix(p.m('MULTIPLY', a, 0.85), c, p.mix(p.noise(30, 4), (0.36, 0.34, 0.27), (0.52, 0.5, 0.44))); c = p.mix(p.m('MULTIPLY', b, 0.5), c, (0.17, 0.17, 0.085)); return p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.06), 0.2, 0.6), 0.7), c, (0.035, 0.025, 0.018)), 0.93, 0.0, p.m('ADD', p.m('MULTIPLY', a, 0.0015), p.m('MULTIPLY', p.noise(120, 3), 0.001))
    def vergetile(p): n = p.noise(7, 8, 0.72); return p.mix(p.ramp(p.noise(12, 8, 0.75, shift=2), 0.6, 0.72), p.mix(n, (0.12, 0.055, 0.045), (0.22, 0.105, 0.08)), (0.3, 0.29, 0.23)), 0.92, 0.0, p.m('MULTIPLY', n, 0.003)
    def ridgetile(p): t = tile(p); k = p.ramp(p.noise(6, 9, 0.75, shift=8), 0.42, 0.6); return p.mix(p.m('MULTIPLY', k, 0.75), t[0], (0.4, 0.38, 0.32)), 0.94, 0.0, t[3]
    return m.done({'granite': stone, 'mortar': pointing, 'pointing': pointing, 'tile': tile, 'vergetile': vergetile, 'ridgetile': ridgetile, 'slateboard': lambda p: (p.mix(p.noise(5, 6), (0.035, 0.04, 0.048), (0.065, 0.072, 0.082)), 0.6, 0.0, 0.0), 'white': L.white, 'dark': L.black, 'black': L.dullblack, 'flash': L.dullblack, 'lead': L.zinc, 'pane': L.pane, 'skylight': lambda p: ((0.3, 0.36, 0.42), 0.08, 0.0, 0.0)})

if __name__ == '__main__':
    o = oldstable(); os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in q] for q in CLEAR], open('/tmp/close/oldstable_glass.json', 'w'))
    if 'look' in sys.argv:
        for i, a in enumerate((((-6, -1.5, 2.8), (0, -2.4, 3.4), 40), ((2, 6, 2.3), (6.5, 0, 1.9), 44), ((-5, -14, 4), (6, -4, 2.0), 36))): picture(o, f'/tmp/s/st{i}.png', *a, 1100, 700)
    else: bake(o, int(os.environ.get('SIZE', 4096))); flatten(o, oldstable)
