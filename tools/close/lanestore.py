# The old granite store beside the lane at Middle Town, St Martin's (lanestore), as it stood in 1993 (P288), before it was made into rooms: a loft over a workshop, its openings boarded, patched and broken,
# with a lean-to at the south end under the same front wall. x runs along the lane wall from its south corner, y into the building, and 0 is 9.9 m above the sea.
# The front is measured off P288 and agrees with the map's outline and the laser survey's ridge to about 10 cm; the north gable is from P751 (its stone, no openings). The back, the chimney's height and what is indoors are judged.
from building import *
import looks as L, json
from toilets import slate, render
from shelter import lump
from slatehouse import stack
CLEAR = []; LONG, DEEP, STEP, EAVE, RIDGE, LOW = 9.48, 4.74, 3.65, 4.05, 5.82, -1.0; HALF = DEEP / 2; FOOT = 2.83  # STEP: where the lean-to ends and the tall part begins

def lanestore():
    CLEAR.clear(); m = Model('lanestore'); r = random.Random(93); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); K = dict(size=(0.55, 0.3), joint=0.006, flush=0.013, small=0.6, proud=(0.002, 0.01), rag=0.3)
    rise = (EAVE - FOOT) / STEP; lean = lambda x: FOOT + rise * x; box = lambda w, a0, a1, z0, z1, b, f, mat, round=0.004: w.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], b, f, mat, round)
    # ---- the front, along the lane
    D1, P1, LW, SW, B2, D2 = (2.40, 3.43, LOW, 2.0), (2.47, 3.61, 2.2, 4.3), (5.32, 6.52, 2.85, 3.92), (4.93, 6.70, 1.31, 2.32), (8.38, 9.30, 2.63, 3.93), (8.13, 9.22, LOW, 2.40)
    f = W(0, 0, (1, 0, 0), (0, -1, 0), 3); f.blocks([(0, LOW), (LONG, LOW), (LONG, EAVE - 0.03), (STEP, EAVE - 0.03), (0, FOOT - 0.03)], [D1, P1, LW, SW, B2, D2], ends=(-1, 1), **K)
    for a0, a1, z0, z1 in (D1, LW, SW, D2): box(f, a0 - 0.05, a1 + 0.05, z0, z1 + 0.05, -0.62, -0.6, 'room', 0); [box(f, a, b, z0, z1, -0.6, -0.24, 'inner', 0) for a, b in ((a0 - 0.05, a0 - 0.02), (a1 + 0.02, a1 + 0.05))]
    # the south door: grey boards on a rotten frame, standing ajar under a split lintel
    f.boards(D1[0] + 0.05, D1[0] + 0.62, 0.42, 1.98, 'silver', 0.19, off=-0.1); box(f, D1[0], D1[0] + 0.05, 0.3, 2.0, -0.2, -0.03, 'oldwood'); box(f, D1[1] - 0.16, D1[1], 0.3, 2.0, -0.22, 0.0, 'oldwood', 0.02)
    for a0, a1, z0, z1, out in ((2.18, 3.68, 2.03, 2.13, 0.05), (2.24, 3.2, 2.13, 2.2, 0.075), (3.02, 3.72, 1.92, 2.05, 0.035), (3.05, 3.66, 2.13, 2.21, 0.045)): m.slab([f.at(a0, z0 + 0.01, -0.2), f.at(a1, z0 - 0.015, -0.2), f.at(a1 - 0.03, z1 - 0.02, -0.2), f.at(a0 + 0.04, z1, -0.2)], f.n * (0.2 + out), 'oldwood', 0.015)
    # the loft door over it: wide boards below, a rusted iron sheet nailed across the top
    top = lambda a: lean(a) - 0.05; box(f, P1[0], P1[1], P1[2], 3.45, -0.2, -0.06, 'dark', 0); f.boards(P1[0] + 0.03, P1[1] - 0.03, 2.22, lambda a: top(a) - 0.2, 'stained', 0.27, off=-0.03)
    n = 28; m.sheet([[f.at(P1[0] + 0.02 + (P1[1] - P1[0] - 0.04) * i / n, (3.2 - 0.05 * i / n) * (1 - t) + (top(P1[0] + (P1[1] - P1[0]) * i / n)) * t, 0.012 + 0.008 * math.sin(i * 1.4) + 0.012 * math.sin(i * 0.35 + 3 * t)) for i in range(n + 1)] for t in np.linspace(0, 1, 7)], 'rust', 0.004, smooth=True)
    for a in (P1[0], P1[1] - 0.035): f.plate([(a, 2.2), (a + 0.035, 2.2), (a + 0.035, top(a)), (a, top(a))], -0.12, 0.012, 'oldwood')
    # the loft window: a third of it open and dark, the glass left in the rest
    def frame(q, posts, mat='greyblue'):
        a0, a1, z0, z1 = q
        for a in (a0 + 0.035, *posts, a1 - 0.035): box(f, a - 0.035, a + 0.035, z0, z1, -0.17, -0.07, mat)
        for z in (z0 + 0.035, z1 - 0.035): box(f, a0, a1, z - 0.035, z + 0.035, -0.165, -0.075, mat)
    def glaze(a0, a1, z0, z1, off=-0.12): m.slab([f.at(a, z, off) for a, z in ((a0, z0), (a1, z0), (a1, z1), (a0, z1))], f.n * 0.005, 'pane', 0); CLEAR.append([tuple(map(float, f.at(a, z, off + 0.007))) for a, z in ((a0, z0), (a1, z0), (a1, z1), (a0, z1))])
    frame(LW, (5.72, 6.12)); glaze(5.755, 6.085, 2.92, 3.85); glaze(6.155, 6.45, 2.92, 3.85); box(f, 5.755, 6.085, 3.36, 3.39, -0.15, -0.09, 'greyblue'); box(f, 5.80, 6.0, 2.93, 3.3, -0.3, -0.28, 'silver')
    # the board across the front below it, with its paler battens
    box(f, 4.72, 7.23, 2.36, 2.57, 0.03, 0.055, 'silver'); box(f, 4.75, 7.21, 2.575, 2.77, 0.03, 0.052, 'silver'); [box(f, a, a + 0.13, 2.33, 2.76, 0.056, 0.076, 'newwood') for a in (5.28, 5.92, 6.5)]; box(f, 4.78, 7.15, 2.33, 2.75, 0.0, 0.03, 'dark', 0)
    # the workshop window: four lights, one empty, one with a white card behind it, one blocked with a rusty sheet
    frame(SW, (5.36, 5.81, 6.24)); box(f, 5.0, 5.325, 1.83, 1.86, -0.15, -0.09, 'greyblue'); glaze(5.0, 5.325, 1.38, 1.83); glaze(5.0, 5.325, 1.86, 2.25); glaze(5.845, 6.205, 1.38, 2.25); box(f, 5.86, 6.08, 1.4, 2.02, -0.3, -0.29, 'card'); box(f, 6.27, 6.64, 1.36, 1.98, -0.1, -0.085, 'rust', 0.002); glaze(6.275, 6.63, 1.99, 2.25)
    for a0, a1, z in ((SW[0], SW[1], SW[2]), (LW[0], LW[1], LW[2])): box(f, a0 - 0.07, a1 + 0.07, z - 0.09, z, -0.2, 0.035, 'granite', 0.015)
    # the north loft opening: tarred boards nailed level, gaps between; its door below hangs half open
    box(f, B2[0], B2[1], B2[2], B2[3], -0.2, -0.06, 'dark', 0); z = B2[2] + 0.02
    while z < B2[3] - 0.03: h = r.uniform(0.12, 0.16); t = r.uniform(-0.008, 0.008); m.slab([f.at(B2[0] + 0.02, z + t, -0.03), f.at(B2[1] - 0.02, z - t, -0.03), f.at(B2[1] - 0.02, min(z + h - t, B2[3]), -0.045), f.at(B2[0] + 0.02, min(z + h + t, B2[3]), -0.045)], f.n * 0.022, 'tarred', 0.003); z += h + 0.018
    box(f, 8.02, 9.3, 2.41, 2.62, -0.2, 0.05, 'greenold', 0.01); [box(f, a, a + 0.08, 0.35, 2.4, -0.2, -0.02, 'greenold') for a in (D2[0], D2[1] - 0.08)]
    leaf = W(D2[1] - 0.1, 0.14, (-math.cos(0.6), math.sin(0.6), 0), (-math.sin(0.6), -math.cos(0.6), 0), 8); leaf.boards(0, 0.9, 0.5, 2.36, 'greenold', 0.15); box(leaf, 0.02, 0.88, 0.8, 0.92, -0.03, 0.0, 'greenold'); box(leaf, 0.02, 0.88, 1.9, 2.02, -0.03, 0.0, 'greenold')
    # ---- the ends and the back
    g = W(0, 0, (0, -1, 0), (-1, 0, 0), 11); g.blocks([(-DEEP, LOW), (0, LOW), (0, FOOT - 0.03), (-DEEP, FOOT - 0.03)], ends=(-1, 1), **{**K, 'size': (0.6, 0.3)})
    up = lambda y: EAVE + (RIDGE - EAVE) * (1 - abs(y - HALF) / HALF) - 0.04; g = W(STEP, 0, (0, -1, 0), (-1, 0, 0), 12); g.blocks([(-DEEP, EAVE - 0.35), (0, EAVE - 0.35), (0, up(0)), (-HALF, up(HALF)), (-DEEP, up(0))], ends=(-1, 1), **K)
    g = W(LONG, 0, (0, 1, 0), (1, 0, 0), 13); g.blocks([(0, LOW), (DEEP, LOW), (DEEP, up(0)), (HALF, up(HALF)), (0, up(0))], ends=(-1, 1), **K)
    b = W(LONG, DEEP, (-1, 0, 0), (0, 1, 0), 14); b.blocks([(0, LOW), (LONG, LOW), (LONG, FOOT - 0.03), (LONG - STEP, EAVE - 0.03), (0, EAVE - 0.03)], ends=(-1, 1), **K)
    # ---- old slates bedded in mortar, a fillet of it along the verges, a cement ridge
    pitch = math.hypot(HALF, RIDGE - EAVE); long = pitch + 0.14
    for q in (-1, 1):
        d = V((0, q * HALF, EAVE - RIDGE)).normalized(); nn = V((0, q * (RIDGE - EAVE), HALF)).normalized(); e = V((-q, 0, 0)); mid = (STEP + LONG) / 2; w = (LONG - STEP) / 2 + 0.06; sag = lambda a, u: -0.035 * (1 - (a / w) ** 2) * (0.4 + 0.6 * u / long)
        at = lambda a, u: V((mid, HALF, RIDGE + 0.02)) + e * a + d * u + nn * sag(a, u); slates(m, at, nn, [[(-w, 0.0), (w, 0.0), (w, long), (-w, long)]], 40 + q, long); m.slab([at(a, u) - nn * 0.05 for a, u in ((-w + 0.03, 0.03), (w - 0.03, 0.03), (w - 0.03, long - 0.04), (-w + 0.03, long - 0.04))], nn * 0.02, 'dark', 0)
        for s in (-1, 1): m.slab([at(s * (w - 0.005), u0) + nn * z for u0, z in ((0.0, -0.075), (long - 0.02, -0.075), (long - 0.02, 0.012), (0.0, 0.012))], e * (s * 0.02), 'fillet', 0.006); m.slab([at(s * w, 0.02) + nn * 0.012, at(s * w, long - 0.03) + nn * 0.012, at(s * (w - 0.13), long - 0.03) + nn * 0.012, at(s * (w - 0.13), 0.02) + nn * 0.012][::(1 if s > 0 else -1)], nn * 0.012, 'fillet', 0.006)
    hiptiles(m, (STEP - 0.06, HALF, RIDGE + 0.045), (LONG + 0.06, HALF, RIDGE + 0.045), r, mat='capping', half=0.13)
    d = V((-STEP, 0, FOOT - EAVE)).normalized(); nn = V((-(EAVE - FOOT), 0, STEP)).normalized(); e = V((0, -1, 0)); w = HALF + 0.05; ll = math.hypot(STEP, EAVE - FOOT) + 0.1; at = lambda a, u: V((STEP, HALF, EAVE + 0.02)) + e * a + d * u - nn * 0.03 * (1 - (a / w) ** 2)
    slates(m, at, nn, [[(-w, 0.0), (w, 0.0), (w, ll), (-w, ll)]], 51, ll); m.slab([at(a, u) - nn * 0.05 for a, u in ((-w + 0.03, 0.0), (w - 0.03, 0.0), (w - 0.03, ll - 0.04), (-w + 0.03, ll - 0.04))], nn * 0.02, 'dark', 0); m.box((STEP - 0.09, STEP + 0.01), (0.0, DEEP), (EAVE - 0.02, EAVE + 0.09), 'fillet', 0.03)
    for s in (-1, 1): m.slab([at(s * (w - 0.005), u0) + nn * z for u0, z in ((0.0, -0.09), (ll - 0.02, -0.09), (ll - 0.02, 0.012), (0.0, 0.012))], e * (s * 0.02), 'fillet', 0.006); m.slab([at(s * w, 0.02) + nn * 0.012, at(s * w, ll - 0.03) + nn * 0.012, at(s * (w - 0.12), ll - 0.03) + nn * 0.012, at(s * (w - 0.12), 0.02) + nn * 0.012][::(1 if s > 0 else -1)], nn * 0.012, 'fillet', 0.006)
    m.beam((STEP, -0.03, EAVE - 0.06), (LONG, -0.03, EAVE - 0.06), 0.03, 0.07, 'dark'); stack(m, r, STEP + 0.36, HALF, 0.6, 0.62, RIDGE - 0.35, RIDGE + 0.62, 'fillet', [(0, 0)], cap=0.04, pot=(0.12, 0.42))
    # ---- boulders thrown up against the south end, and a red crate left by the north door
    for x, y, z, s in [(-0.42, 0.2 + 0.62 * k, 0.55, 0.8) for k in range(7)] + [(-0.36, 0.42 + 0.6 * k, 0.93, 0.62) for k in range(6)] + [(-0.32, 0.72 + 0.6 * k, 1.27, 0.52) for k in range(5)] + [(-0.95, 0.35 + 0.72 * k, 0.45, 0.62) for k in range(6)]:
        k = s * r.uniform(0.85, 1.12); lump(m, r, (x + r.uniform(-0.05, 0.05), y + r.uniform(-0.08, 0.08), z + r.uniform(-0.04, 0.04)), (k * 0.44, k * 0.56, k * 0.4), 'boulder')
    cx, cy, cz = 8.35, -0.42, 0.56
    for a, b, c in (((cx - 0.24, cx + 0.24), (cy - 0.15, cy - 0.135), (cz, cz + 0.25)), ((cx - 0.24, cx + 0.24), (cy + 0.135, cy + 0.15), (cz, cz + 0.25)), ((cx - 0.24, cx - 0.225), (cy - 0.135, cy + 0.135), (cz, cz + 0.25)), ((cx + 0.225, cx + 0.24), (cy - 0.135, cy + 0.135), (cz, cz + 0.25)), ((cx - 0.225, cx + 0.225), (cy - 0.135, cy + 0.135), (cz, cz + 0.015))): m.box(a, b, c, 'crate', 0.003)
    for z in (0.0, 0.225): m.box((cx - 0.255, cx + 0.255), (cy - 0.165, cy - 0.15), (cz + z, cz + z + 0.03), 'crate', 0.003)
    # ---- what they are made of
    paint = lambda c, worn=0.5, under=(0.2, 0.19, 0.17): L.gloss(c, 0.4, 0.4, worn, under=under, rough=0.55)
    bed = L.lime((0.36, 0.345, 0.305)); stone = L.pointed(L.warm((0.34, 0.335, 0.31), (0.39, 0.365, 0.31), 0.1), bed, 0.36)  # greyer than the house opposite, one tight pale face (P288)
    def roof(p): g = slate(p); k = p.ramp(p.noise(6, 8, 0.75), 0.42, 0.7); return p.mix(p.m('MULTIPLY', k, 0.5), p.tint(g[0], 0.8, 0.72), (0.15, 0.155, 0.135)), 0.85, 0.0, p.m('ADD', g[3], p.m('MULTIPLY', p.noise(30, 6, 0.7), 0.003))
    def stained(p):  # pale boards with rust run down them from the sheet
        s = L.silver(0.75)(p); k = p.m('MULTIPLY', p.ramp(p.noise(5, 6, 0.6, (1, 1, 0.08), 2), 0.44, 0.66), p.ramp(p.sep[2], 2.45, 3.25)); return p.mix(k, s[0], (0.38, 0.13, 0.025)), s[1], 0.0, s[3]
    def fillet(p): g = render(p); return p.mix(p.ramp(p.noise(9, 8, 0.75), 0.4, 0.75), p.tint(g[0], 0.9, 1.25), (0.2, 0.2, 0.17)), 0.95, 0.0, g[3]
    def oldwood(p): c = L.timber(p); return p.mix(0.45, c[0], (0.045, 0.034, 0.026)), 0.9, 0.0, c[3]
    return m.done({'granite': stone, 'boulder': L.granite, 'mortar': bed, 'slate': roof, 'fillet': fillet, 'capping': fillet, 'clay': lambda p: (p.mix(p.noise(8, 7), (0.32, 0.12, 0.06), (0.46, 0.2, 0.11)), 0.9, 0.0, 0.0), 'dark': L.black, 'room': lambda p: ((0.018, 0.017, 0.016), 0.95, 0.0, 0.0), 'inner': lambda p: ((0.06, 0.055, 0.05), 0.95, 0.0, 0.0),
                   'silver': L.silver(0.5), 'stained': stained, 'oldwood': oldwood, 'newwood': L.silver(0.95), 'rust': L.rust, 'tarred': L.silver(0.22), 'greyblue': paint((0.22, 0.27, 0.28)), 'greenold': paint((0.022, 0.07, 0.05), 0.4), 'card': lambda p: ((0.6, 0.62, 0.62), 0.8, 0.0, 0.0), 'pane': L.pane, 'crate': lambda p: ((0.62, 0.025, 0.012), 0.45, 0.0, 0.0)})

if __name__ == '__main__':
    o = lanestore(); os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in q] for q in CLEAR], open('/tmp/close/lanestore_glass.json', 'w'))
    if 'look' in sys.argv:
        for i, a in enumerate((((-6.0, -11.0, 1.3), (3.6, 1.0, 2.9), 44), ((15, -9, 3.5), (6, 1, 2.6), 40), ((-6, 13, 6), (4, 2, 2.6), 38))): picture(o, f'/tmp/s/ls{i}.png', *a, 1100, 700)
    else: bake(o, int(os.environ.get('SIZE', 4096))); flatten(o, lanestore)
