# The Old Stable by the lane near the campsite, St Martin's (oldstable): granite rubble with wide pale pointing under old pantiles. x runs east along the lane, y north, and the origin is the north-west
# corner, 8.0 m above the sea. The west gable and the lane side are measured off P730 (2017) and agree with P851 (2009), the map and the laser survey to about 10 cm.
# The garden side and the east gable are read off P951 from Cruthers Hill and P985 from the camping field, both from far away: the openings are good to about 20 cm. The glazed porch stands where the map and the laser survey have it; P951 alone would put it half a metre to a metre further west.
# Judged: how the porch is divided, and what is behind the narrow openings.
from building import *
import looks as L, json
CLEAR = []; LONG, DEEP, LOW = 12.9, 5.1, -1.0; HALF = DEEP / 2; EAVE, RIDGE = 2.98, 5.14; OUT = 0.24  # EAVE: the roof's underside over the walls

def oldstable():
    CLEAR.clear(); m = Model('oldstable'); r = random.Random(17); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); box = lambda w, a0, a1, z0, z1, b, f, mat, round=0.004: w.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], b, f, mat, round)
    GABLE = dict(size=(0.34, 0.2), cell=0.06, joint=0.045, small=0.8, proud=(0.006, 0.02), flush=0.012, rag=0.8, mat='tawny'); LANE = dict(size=(0.46, 0.31), joint=0.02, proud=(0.004, 0.015), flush=0.012, small=0.6, rag=0.5); up = lambda y: RIDGE - abs(y + HALF) * (RIDGE - EAVE) / HALF
    # ---- the lane side: s = -x. A tall white door near the middle, set back; a white board under the eaves
    D0, D1, SILL, HEAD = -7.12, -6.16, 1.15, 2.70; f = W(0, 0, (-1, 0, 0), (0, 1, 0), 3)
    f.blocks([(-LONG, LOW), (0, LOW), (0, HEAD + 0.02), (-LONG, HEAD + 0.02)], [(D0, D1, SILL, HEAD + 0.02)], ends=(-1, 1), **LANE); box(f, -LONG - 0.02, 0.02, HEAD, HEAD + 0.2, -0.25, 0.045, 'white', 0.006)
    for a, b in ((D0 - 0.02, D0 + 0.006), (D1 - 0.006, D1 + 0.02)): box(f, a, b, SILL, HEAD, -0.25, 0.012, 'pointing', 0)
    box(f, D0, D1, SILL - 0.06, SILL + 0.03, -0.2, 0.03, 'white', 0.006); box(f, D0, D1, SILL, HEAD, -0.2, -0.19, 'dark', 0)
    for a, b in ((D0, D0 + 0.07), (D1 - 0.07, D1)): box(f, a, b, SILL + 0.03, HEAD, -0.17, -0.09, 'white')
    f.boards(D0 + 0.075, D1 - 0.075, SILL + 0.04, HEAD, 'white', 0.155, off=-0.15); f.m.turned([(0, 0.026), (0.01, 0.026), (0.02, 0.01), (0.045, 0.01), (0.05, 0.024), (0.07, 0.022), (0.075, 0.0)], f.at(D1 - 0.17, 1.95, -0.125), f.n, 'dark', 16)
    # ---- the gables: loose stones in a sea of pointing, dark boards along the slopes with a diamond where they meet
    for x, out, seed in ((0, (-1, 0, 0), 5), (LONG, (1, 0, 0), 6)):
        q = out[0]; g = W(x, 0, (0, q, 0), out, seed); s = lambda y: y * q; pts = [(-DEEP, LOW), (0, LOW), (0, up(0) - 0.03), (-HALF, RIDGE - 0.03), (-DEEP, up(0) - 0.03)]; pts = [(s(y), z) for y, z in pts]; lights = [(-3.0, -2.25, 2.70, 3.84), (-4.45, -3.5, -0.35, 0.75)] if q > 0 else []; g.blocks(pts if q > 0 else pts[::-1], lights, **GABLE)
        for k, (a0, a1, z0, z1) in enumerate(lights):  # the east gable's two windows (P985): white casements between dressed stones, slate over and under the upper one
            box(g, a0, a1, z0, z1, -0.25, -0.24, 'dark', 0); am = (a0 + a1) / 2; box(g, a0 - 0.08, a1 + 0.08, z0 - 0.05, z0 + 0.005, -0.2, 0.06, 'slateboard' if not k else 'granite', 0.004)
            for p, t in ((a0 + 0.02, am), (am, a1 - 0.02)): g.light(p, t, z0 + 0.01, z1, 0.065, 'white', -0.07, 0.05, 'pane', bars=()); box(g, p + 0.05, t - 0.05, (z0 + z1) / 2 - 0.02, (z0 + z1) / 2 + 0.02, -0.075, -0.035, 'white', 0.003); CLEAR.append([tuple(map(float, g.at(a, z, -0.085))) for a, z in ((p + 0.065, z0 + 0.075), (t - 0.065, z0 + 0.075), (t - 0.065, z1 - 0.065), (p + 0.065, z1 - 0.065))])
            box(g, a0 - 0.2, a1 + 0.2, z1 + (0.03 if not k else 0), z1 + 0.24, -0.1, 0.022, 'dressed', 0.012)
            if not k:
                box(g, a0 - 0.1, a1 + 0.1, z1, z1 + 0.03, -0.1, 0.05, 'slateboard', 0.003)
                for e, hs in ((-1, (0.0, 0.34, 0.62, 1.14)), (1, (0.0, 0.52, 0.8, 1.14))):
                    for n, (h0, h1) in enumerate(zip(hs, hs[1:])): w = 0.24 + 0.14 * ((n + (e > 0)) % 2); b0, b1 = (a0 - w, a0) if e < 0 else (a1, a1 + w); box(g, b0, b1 , z0 + h0 + 0.012, z0 + h1 - 0.012, -0.1, 0.02, 'dressed', 0.012)
        for e in (-1, 1):  # e: which slope
            y1 = -HALF + e * (HALF + OUT); n = 9; line = lambda t, d: (s(-HALF + (y1 + HALF) * t), up(-HALF + (y1 + HALF) * t) + d)
            for k in range(n): c = [line(k / n + 0.001, -0.02), line((k + 1) / n - 0.001, -0.02), line((k + 1) / n - 0.001, -0.25), line(k / n + 0.001, -0.25)]; g.plate(c if q * e < 0 else c[::-1], 0.03, 0.052 + 0.002 * (k % 2), 'slateboard', 0.002)
            c = [line(0, 0.10), line(1.0, 0.10), line(1.0, -0.045), line(0, -0.045)]; g.plate(c if q * e < 0 else c[::-1], -0.02, 0.115, 'vergetile', 0.012)
        z = RIDGE - 0.2; g.plate([(s(-HALF) - 0.24, z), (s(-HALF), z - 0.24), (s(-HALF) + 0.24, z), (s(-HALF), z + 0.2)], 0.03, 0.062, 'slateboard', 0.002)
    # ---- the garden side, tall where the ground falls away: a window over a white panel, three narrow openings, and a porch all glass over a low wall
    b = W(0, -DEEP, (1, 0, 0), (0, -1, 0), 7); W0, W1, W2, W3 = 0.95, 2.1, 1.02, 2.82; slits = [(4.46, 4.74, 2.08, 2.84), (7.06, 7.34, 2.1, 2.84), (10.5, 10.82, -0.55, 0.78)]; top = EAVE - 0.02; b.blocks([(0, LOW), (LONG, LOW), (LONG, top), (0, top)], [(W0, W1, W2, W3), *slits], ends=(-1, 1), **LANE)
    def lit(w, p, q, z0, z1, d=-0.09, fr=0.06): w.light(p, q, z0, z1, fr, 'white', d, 0.05, 'pane', bars=()); CLEAR.append([tuple(map(float, w.at(a, z, d - 0.015))) for a, z in ((p + fr, z0 + fr + 0.01), (q - fr, z0 + fr + 0.01), (q - fr, z1 - fr), (p + fr, z1 - fr))])
    box(b, W0, W1, W2, W3, -0.25, -0.24, 'dark', 0); box(b, W0, W1, W2, 2.06, -0.2, 0.0, 'white', 0.006); box(b, W0 - 0.03, W1 + 0.03, 2.06, 2.12, -0.2, 0.05, 'white', 0.006); wm = (W0 + W1) / 2
    for p, q in ((W0, wm), (wm, W1)): lit(b, p, q, 2.12, W3)
    for a0, a1, z0, z1 in slits: box(b, a0, a1, z0, z1, -0.22, -0.21, 'dark', 0); lit(b, a0, a1, z0, z1, -0.14, 0.035); box(b, a0 - 0.04, a1 + 0.04, z0 - 0.06, z0, -0.2, 0.03, 'granite', 0.01)
    x0, x1, y1 = 6.1, 8.6, -DEEP - 1.7; T, F, BASE = 2.02, 1.32, -0.12; z = lambda y: T + (T - F) * (y + DEEP) / 1.7; e = W(0, y1, (1, 0, 0), (0, -1, 0), 8); e.blocks([(x0, LOW), (x1, LOW), (x1, BASE), (x0, BASE)], **LANE); box(e, x0 - 0.03, x1 + 0.03, BASE, BASE + 0.05, -0.16, 0.05, 'white', 0.006)
    box(e, x0 + 0.02, x1 - 0.02, F - 0.1, F, -0.12, 0.02, 'white', 0.006); n = 4; k = (x1 - x0 - 0.24) / n
    for i in range(n): lit(e, x0 + 0.12 + i * k, x0 + 0.12 + (i + 1) * k, BASE + 0.05, F - 0.1, -0.05, 0.055)
    for a in (x0 + 0.01, x1 - 0.1): box(e, a, a + 0.09, BASE + 0.05, F, -0.12, 0.012, 'post', 0.006)
    for x, q in ((x0, -1), (x1, 1)):
        g = W(x, 0, (0, q, 0), (q, 0, 0), 9 + q); flip = lambda p: [(y * q, h) for y, h in p][::q]; g.blocks(flip([(y1, LOW), (-DEEP, LOW), (-DEEP, BASE), (y1, BASE)]), **LANE); R = F - 0.1; c0, c1 = sorted(((y1 + 0.12) * q, -DEEP * q)); box(g, c0, c1, BASE, BASE + 0.05, -0.16, 0.05, 'white', 0.006)
        g.plate(flip([(y1 + 0.02, R), (-DEEP, R), (-DEEP, T - 0.02), (y1 + 0.02, F - 0.02)]), -0.1, 0.012, 'greyboard', 0.004); w = (c1 - c0) / 3
        for i in range(3): lit(g, c0 + i * w, c0 + (i + 1) * w, BASE + 0.05, R, -0.05, 0.05)
    m.slab([(x0 + 0.1, y1 + 0.1, -0.35), (x1 - 0.1, y1 + 0.1, -0.35), (x1 - 0.1, -DEEP, -0.35), (x0 + 0.1, -DEEP, -0.35)], (0, 0, 0.03), 'dark', 0)
    # ---- old clay tiles, a cement-bedded ridge, the rooflight over the door, gutters, the stove's flue
    pitch = V((0, HALF + OUT, up(OUT) - RIDGE)); long = pitch.length
    for q in (-1, 1):
        d = V((0, q * pitch.y, pitch.z)).normalized(); nn = V((0, -q * d.z * 1.0 * 1, abs(d.y))).normalized(); nn = V((0, q * abs(d.z), abs(d.y))); ee = V((-q, 0, 0)); sag = lambda a, u: -0.03 * (1 - (a / (LONG / 2)) ** 2); at = lambda a, u: V((LONG / 2, -HALF, RIDGE + 0.02)) + ee * a + d * u + nn * sag(a, u); h = LONG / 2 + 0.09
        pantiles(m, at, nn, -h, h, long + 0.05, 30 + q, wide=0.36, gauge=0.3); m.slab([at(a, u) - nn * 0.075 for a, u in ((-h + 0.05, 0.02), (h - 0.05, 0.02), (h - 0.05, long - 0.03), (-h + 0.05, long - 0.03))], nn * 0.02, 'dark', 0)
        if q < 0:  # the garden slope: a small pale cowl high up it, and the cement round the flue (P951, P985)
            c = 4.8 - LONG / 2; m.slab([at(a, u) + nn * 0.03 for a, u in ((c - 0.16, 0.42), (c + 0.16, 0.42), (c + 0.16, 0.78), (c - 0.16, 0.78))], nn * 0.05, 'lead', 0.006); m.slab([at(a, u) + nn * 0.08 for a, u in ((c - 0.1, 0.48), (c + 0.1, 0.48), (c + 0.1, 0.7), (c - 0.1, 0.7))], nn * 0.16, 'white', 0.012)
            c = 11.35 - LONG / 2; m.slab([at(a, u) + nn * 0.035 for a, u in ((c - 0.42, 0.12), (c + 0.3, 0.12), (c + 0.34, 0.36), (c - 0.5, 0.44))], nn * 0.03, 'pointing', 0.012)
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
    d = V((0, -1.7, F - T)); lx = V((1, 0, 0)); nn = V((0, F - T, 1.7)).normalized(); nn = nn if nn.z > 0 else -nn; dn = d.normalized(); at = lambda a, u: V((7.35, -DEEP + 0.01, T + 0.03)) + lx * a + dn * u; pantiles(m, at, nn, -1.36, 1.36, d.length + 0.16, 41, wide=0.36, gauge=0.3); m.slab([at(a, u) - nn * 0.035 for a, u in ((-1.28, 0.0), (1.28, 0.0), (1.28, d.length + 0.08), (-1.28, d.length + 0.08))], nn * 0.02, 'dark', 0)
    # ---- what they are made of
    def pointing(p): n = p.noise(5, 8, 0.7); return p.mix(L.grime(p, 0.35), p.mix(n, (0.23, 0.232, 0.225), (0.37, 0.368, 0.352)), (0.15, 0.14, 0.12)), 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', n, 0.006), p.m('MULTIPLY', p.noise(110, 4), 0.0025))
    pointing.open = 0.75; stone, tawny = L.pointed(L.warm((0.25, 0.215, 0.17), (0.32, 0.25, 0.17), 0.3), pointing, 0.3), L.pointed(L.warm((0.33, 0.26, 0.17), (0.38, 0.27, 0.14), 0.35), pointing, 0.42)  # brown granite, tawnier and smaller in the gable (P730)
    def tile(p):  # orange clay gone brown, every tile its own shade, grey and green lichen on the rolls
        c = p.mix(L.own(p), (0.15, 0.055, 0.034), (0.31, 0.115, 0.06)); c = p.mix(p.ramp(p.noise(16, 6, 0.7), 0.5, 0.8), c, (0.14, 0.06, 0.04)); a = p.ramp(p.m('ADD', p.noise(13, 9, 0.78, (1, 0.45, 0.45)), p.m('MULTIPLY', p.noise(1.1, 3), 0.4)), 0.66, 0.78); b = p.ramp(p.noise(9, 9, 0.76, shift=5), 0.52, 0.64)
        c = p.mix(p.m('MULTIPLY', a, 0.85), c, p.mix(p.noise(30, 4), (0.36, 0.34, 0.27), (0.52, 0.5, 0.44))); c = p.mix(p.m('MULTIPLY', b, 0.5), c, (0.17, 0.17, 0.085)); return p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.06), 0.2, 0.6), 0.7), c, (0.035, 0.025, 0.018)), 0.93, 0.0, p.m('ADD', p.m('MULTIPLY', a, 0.0015), p.m('MULTIPLY', p.noise(120, 3), 0.001))
    def vergetile(p): n = p.noise(7, 8, 0.72); return p.mix(p.ramp(p.noise(12, 8, 0.75, shift=2), 0.6, 0.72), p.mix(n, (0.12, 0.055, 0.045), (0.22, 0.105, 0.08)), (0.3, 0.29, 0.23)), 0.92, 0.0, p.m('MULTIPLY', n, 0.003)
    def ridgetile(p): t = tile(p); k = p.ramp(p.noise(6, 9, 0.75, shift=8), 0.42, 0.6); return p.mix(p.m('MULTIPLY', k, 0.75), t[0], (0.4, 0.38, 0.32)), 0.94, 0.0, t[3]
    return m.done({'granite': stone, 'tawny': tawny, 'mortar': pointing, 'pointing': pointing, 'tile': tile, 'vergetile': vergetile, 'ridgetile': ridgetile, 'slateboard': lambda p: (p.mix(p.noise(5, 6), (0.035, 0.04, 0.048), (0.065, 0.072, 0.082)), 0.6, 0.0, 0.0), 'white': L.white, 'dark': L.black, 'post': lambda p: (p.mix(p.noise(9, 5), (0.11, 0.085, 0.07), (0.17, 0.135, 0.11)), 0.85, 0.0, 0.0), 'greyboard': lambda p: (p.mix(p.noise(7, 5), (0.36, 0.37, 0.38), (0.46, 0.47, 0.48)), 0.8, 0.0, 0.0), 'dressed': L.warm((0.36, 0.27, 0.19), (0.46, 0.34, 0.24), 0.3), 'black': L.dullblack, 'flash': L.dullblack, 'lead': L.zinc, 'pane': L.pane, 'skylight': lambda p: ((0.3, 0.36, 0.42), 0.08, 0.0, 0.0)})

if __name__ == '__main__':
    o = oldstable(); os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in q] for q in CLEAR], open('/tmp/close/oldstable_glass.json', 'w'))
    if 'look' in sys.argv:
        for i, a in enumerate((((-6, -1.5, 2.8), (0, -2.4, 3.4), 40), ((2, 6, 2.3), (6.5, 0, 1.9), 44), ((-5, -14, 4), (6, -4, 2.0), 36))): picture(o, f'/tmp/s/st{i}.png', *a, 1100, 700)
    else: bake(o, int(os.environ.get('SIZE', 4096))); flatten(o, oldstable)
