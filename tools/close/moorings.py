# The ordinary boats on the moorings in St Mary's harbour: python3 tools/close/moorings.py KIND. None is a portrait of one boat; each is a type that lies there again and again in the photographs: St Mary's harbour
# from the old lifeboat slip on 23 June 2017 (geograph 5438096) and from Town Beach in August 1993 (Flickr 39987162843). How many of each, how long, and where they lie was read off a photograph from the air of June 2011 (src/scenery/harbour.js).
# Sizes are those usual for the type, judged against people, outboards and known boats beside them. x runs from the stern to the bow, y to port, 0 is the water.
# Two surfaces are keys, not colours: 'hull' (pure green) and 'buoy' (pure magenta) are dyed in the game, each boat her own (src/scenery/harbour.js).
from vessel import *
from boats import Hull, skin, rail, transom, width
import looks as L
UNDERWAY = len(sys.argv) > 1 and sys.argv[1].startswith('way-')  # way-sloop, way-ketch: a yacht at sea, her mooring let go, her fenders in, and no boom, cover or sails
flip = lambda p, q: V((p[0], p[1] * q, p[2]))

class Boat(Vessel):
    def lines(s, long, beam, draught, sheer, stern=0.85, rake=0.5, rise=0.12, full=2.5, hard=0.6, **k):  # sheer: aft, middle and bow, over the water
        s.L, s.B, s.D = long, beam, draught; s.h = Hull(long, beam, stern, tuple(z + draught for z in sheer), rise, rake, full, hard); s.at = Matrix.Translation((0, 0, -draught)); return s
    def low(s): s.at = Matrix()  # from here on heights are over the water
    def top(s, x): return s.h.top(min(1, max(0, x / s.L))) - s.D
    def side(s, x): return s.h.at(min(0.995, max(0, x / s.L)), 1).y
    def shell(s, inner='deck', strakes=0, thick=0.04, rub='white', aft_in=0.0, fore=0.97, boot=0.05, under='boot', stripe=None, paint='hull'):
        n = len(s.parts); skin(s, s.h, paint, inner, thick, strakes, aft=aft_in, fore=fore); transom(s, s.h, paint, inner); own = s.parts[n:]
        for q in (1, -1): rail(s, s.h, 0.024, rub, q, dz=0.004, out=0.01)
        s.low(); s.cut(paint, lambda p: p.z - boot, only=own, into=under, where=lambda p: p.z < boot)
        if stripe: b, a, mat = stripe; up = lambda p, z: p.z - (s.top(p.x) - z); s.cut(paint, lambda p: up(p, a), lambda p: up(p, b), only=own, into=mat, where=lambda p: up(p, b) < 0 < up(p, a))
    def keel(s, x0, x1, deep, mat='boot', w=0.05):
        s.slab([(x0, -w / 2, -s.D + 0.25), (x1, -w / 2, -s.D + 0.25), (x1 - 0.12 * (x1 - x0), -w / 2, -s.D - deep), (x0, -w / 2, -s.D - deep)], (0, w, 0), mat, 0.01)
    def stem(s, mat='hull', w=0.05): a = [s.h.at(1, v) - V((0, 0, s.D)) for v in np.linspace(0, 1, 12)]; s.sheet([[(p.x + d, y, p.z + 0.012) for d, y in ((-0.05, w / 2 + 0.012), (0.018, w / 2), (0.024, 0), (0.018, -w / 2), (-0.05, -w / 2 - 0.012))] for p in a], mat, smooth=False, face=lambda i, j: 'boot' if a[i].z < 0 else mat)
    def deck(s, x0, x1, mat='deck', camber=0.05, dz=0.0, n=24): s.sheet([[(x, s.side(x) * w * 0.985, s.top(x) + dz + camber * (1 - w * w)) for w in np.linspace(-1, 1, 13)] for x in np.linspace(x0, x1, n)], mat, 0.02)
    def sole(s, x0, x1, z, mat='sole', n=20): s.sheet([[(x, width(s.h, x, z + s.D, 0.08) * w, z) for w in np.linspace(-1, 1, 7)] for x in np.linspace(x0, x1, n)], mat, 0.02)
    def edges(s, x0, x1, inn, mat='deck', dz=0.01, n=40):  # side decks: from the rail inboard
        for q in (1, -1): s.sheet([[(x, q * y, s.top(x) + dz + z) for y, z in ((s.side(x) * 0.99, 0), (max(0.02, s.side(x) - inn), 0.006), (max(0.015, s.side(x) - inn - 0.004), -0.07))] for x in np.linspace(x0, x1, n)], mat, smooth=False, flip=q > 0)
    def house(s, prof, y0, y1, mat='white', round=0.04, nose=None):  # a moulding: its outline from the side (x, z), half as wide as y0 at its foot and y1 at its top; nose(x): narrower forward
        zs = [z for _, z in prof]; lo, hi = min(zs), max(zs); y = s.wide = lambda x, z: (y0 + (y1 - y0) * (z - lo) / (hi - lo)) * (nose(x) if nose else 1)
        bm = bmesh.new(); a, b = [[bm.verts.new((x, q * y(x, z), z)) for x, z in prof] for q in (1, -1)]; bm.faces.new(a); bm.faces.new(b[::-1]); [bm.faces.new((a[i], b[i], b[(i + 1) % len(a)], a[(i + 1) % len(a)])) for i in range(len(a))]
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); s.take(bm, mat, round=round, steps=3)
    def pane2(s, corners, r=0.05, mat='seal', bar=None):  # the same window in either side of the last house: (x, z) aft low, fore low, fore high, aft high
        for q in (1, -1): c = [(x, q * (s.wide(x, z) + 0.002), z) for x, z in corners]; frame(s, [c[1], c[0], c[3], c[2]] if q > 0 else c, r, bar, mat)
    def screen(s, a, b, wins, r=0.05, mat='seal', out=0.003):  # windows in a front that runs from a to b, both (x, z): (left, right, low, high) as shares, port side positive
        n = V((a[1] - b[1], 0, b[0] - a[0])).normalized(); n = n if n.x > 0 else -n
        for y0, y1, u0, u1 in wins: P = lambda y, u: (lambda x, z: V((x, y * s.wide(x, z), z)) + n * out)(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); frame(s, [P(y0, u0), P(y1, u0), P(y1, u1), P(y0, u1)], r, None, mat)
    def outboard(s, x, z, y=0.0, tilt=0.0, k=1.0, cowl='cowl'):  # its clamp at the head of the stern; tilt: how far it is swung up, radians
        n = len(s.parts); prof = [(-0.42, 0.16), (-0.44, 0.34), (-0.36, 0.5), (-0.12, 0.56), (0.04, 0.5), (0.1, 0.34), (0.08, 0.14), (-0.05, 0.08), (-0.3, 0.08)]; w = s.wide if hasattr(s, 'wide') else None
        s.house(prof, 0.16, 0.13, cowl, 0.085); s.wide = w; s.box((-0.3, -0.12), (-0.07, 0.07), (-0.5, 0.1), 'cowl', 0.03); s.box((-0.34, -0.06), (-0.12, 0.12), (-0.35, -0.33), 'cowl', 0.004); s.slab([(-0.32, -0.02, -0.4), (-0.08, -0.02, -0.4), (-0.12, -0.02, -0.72), (-0.2, -0.02, -0.86), (-0.27, -0.02, -0.84)], (0, 0.04, 0), 'cowl', 0.01)
        s.turned([(-0.2, 0.0), (-0.18, 0.035), (0.0, 0.05), (0.12, 0.045), (0.2, 0.0)], (-0.2, 0, -0.62), (1, 0, 0), 'cowl', 14)
        for i in range(3): a = i * 2.094 + 0.3; e, f = V((0, math.cos(a), math.sin(a))), V((0.35, -math.sin(a), math.cos(a))); s.slab([V((-0.38, 0, -0.62)) + e * r + f * t for r, t in ((0.03, -0.02), (0.09, -0.06), (0.13, 0), (0.09, 0.055), (0.03, 0.02))], (0.006, 0, 0), 'steel', 0)
        s.box((-0.1, 0.06), (-0.13, 0.13), (-0.16, 0.1), 'cowl', 0.015); s.tube([(0.06, 0, 0.16), (0.3, 0, 0.2), (0.5, 0.02, 0.21)], 0.018, 'cowl', 8)
        R = Matrix.Translation((x, y, z)) @ Matrix.Rotation(tilt, 4, 'Y') @ Matrix.Scale(k, 4)
        for me in s.parts[n:]: me.transform(R)
    def cleat(s, x, y, z, turn=0.0): c, d = V((x, y, z)), V((math.cos(turn), math.sin(turn), 0)); s.tube([c - d * 0.03, c - d * 0.03 + V((0, 0, 0.04))], 0.01, 'steel', 6); s.tube([c + d * 0.03, c + d * 0.03 + V((0, 0, 0.04))], 0.01, 'steel', 6); s.tube([c - d * 0.1 + V((0, 0, 0.045)), c + d * 0.1 + V((0, 0, 0.045))], 0.011, 'steel', 8)
    def ball(s, c, r, mat, up=(0, 0, 1), flat=1.0):  # a float with its eye
        s.turned([(-r * flat * math.cos(a), max(0.001, r * math.sin(a))) for a in np.linspace(0, 2.75, 16)] + [(r * flat * 1.0, r * 0.2), (r * flat * 1.12, r * 0.14), (r * flat * 1.13, 0)], c, up, mat, 22)
    def fender(s, x, q, r=0.09, mat='fend', drop=0.12): y = s.side(x) + r + 0.03; z = s.top(x) - drop; s.turned([(0, 0.02), (0.05, r * 0.8), (0.1, r), (0.42, r), (0.47, r * 0.8), (0.53, 0.02)], (x, q * y, z - 0.52), (0, 0, 1), mat, 16); s.tube([(x, q * y, z), (x, q * (y - r), s.top(x) + 0.03), (x, q * (s.side(x) - 0.12), s.top(x) + 0.03)], 0.007, 'line', 5)
    def moored(s, kind='ball', reach=1.5):  # her strop, from the bow down to the mooring's float ahead of her
        x = s.L; z = s.top(x) + 0.05; a, b = V((x - 0.18, 0.05, z)), V((x + reach, 0.0, 0.12)); s.cleat(x - 0.35, 0.0, s.top(x - 0.35) + 0.06)
        for d in (0.05, -0.05): p = V((x - 0.35, 0, z + 0.03)); s.tube([p, V((x - 0.02, d, z + 0.02))] + [V((x, d, z)).lerp(b, t) - V((0, 0, 0.16 * math.sin(t * math.pi))) for t in np.linspace(0.04, 1, 12)], 0.013, 'rope', 6)
        c = b + V((0.2, 0, 0.02))
        if kind == 'ball': s.ball(c, 0.24, 'buoy', (-0.4, 0, 1))
        else: s.turned([(-0.2, 0.1), (-0.19, 0.26), (-0.16, 0.3), (0.13, 0.3), (0.16, 0.27), (0.17, 0.12), (0.12, 0.09), (0.12, 0)], c, (0.05, 0.03, 1), 'buoy', 24); s.tube([c + V((0, 0, 0.1)), c + V((0, 0, 0.24)), c + V((-0.08, 0, 0.26)), c + V((-0.1, 0, 0.1))], 0.012, 'steel', 6)
    def rails(s, xs, inn=0.06, high=0.6, wires=(0.5, 1.0), r=0.0125, close=None):  # stanchions and wires, both sides
        for q in (1, -1):
            P = [V((x, q * (s.side(x) - inn), s.top(x) + 0.02)) for x in xs]
            for p in P: s.tube([p, p + V((0, 0, high))], r, 'steel', 7)
            for w in wires: s.tube([p + V((0, 0, high * w - 0.01)) for p in P], 0.0045 if close is None else r, 'steel', 5)
    def pulpit(s, back, high=0.62, r=0.0135):
        x1 = s.L - 0.02; f = lambda x, q, h: V((x, q * max(0.05, s.side(x) - 0.05), s.top(x) + 0.02 + h))
        for h in (high, high * 0.5): s.rail([f(back, 1, h), f((back + x1) / 2, 1, h), f(x1, 1, h) + V((0.08, 0.05, 0)), f(x1, -1, h) + V((0.08, -0.05, 0)), f((back + x1) / 2, -1, h), f(back, -1, h)], r, 0.12, 'steel')
        for q in (1, -1): [s.tube([f(x, q, 0), f(x + d, q, high)], r, 'steel', 7) for x, d in ((back, 0), (x1 - 0.25, 0.12))]
    def pushpit(s, fore, high=0.62, r=0.0135):
        f = lambda x, q, h: V((x, q * (s.side(x) - 0.06), s.top(x) + 0.02 + h))
        for h in (high, high * 0.5): s.rail([f(fore, 1, h), f(0.06, 1, h), f(0.06, -1, h), f(fore, -1, h)], r, 0.12, 'steel')
        for q in (1, -1): [s.tube([f(x, q, 0), f(x, q, high)], r, 'steel', 7) for x in (fore, 0.08)]
        s.tube([f(0.06, 0.35, 0), f(0.06, 0.35, high)], r, 'steel', 7); s.tube([f(0.06, -0.35, 0), f(0.06, -0.35, high)], r, 'steel', 7)
    def whip(s, p, long=1.6, lean=(-0.12, 0, 1)): d = V(lean).normalized(); s.tube([V(p), V(p) + d * 0.12], 0.014, 'white', 8); s.tube([V(p) + d * 0.1, V(p) + d * long], [0.007, 0.004], 'white', 6)

# ---- the small ones with an outboard
def angler():  # a fishing dory with a tall white wheelhouse of three round-cornered windows: the nearest boat in the 2017 photograph
    m = Boat('moor-angler').lines(5.85, 2.2, 0.34, (0.66, 0.68, 1.2), 0.9, 0.5, 0.1, 2.7); m.shell('white', strakes=7, stripe=(0.0, 0.11, 'white')); m.stem('hull'); m.sole(0.45, 3.2, 0.1); m.edges(0.02, 3.4, 0.16, 'white'); m.deck(4.35, 5.8, 'white')
    m.edges(3.3, 4.6, 0.3, 'white')
    m.house([(2.62, 0.3), (2.78, 1.2), (2.9, 2.13), (3.4, 2.2), (3.95, 2.12), (4.35, 1.98), (4.85, 1.0), (4.92, m.top(4.92) - 0.02), (4.3, m.top(4.3) - 0.02), (3.5, m.top(3.5) - 0.02), (3.4, 0.3)], 0.88, 0.72, nose=lambda x: 1 - 0.12 * soft(x, 3.8, 4.9))
    m.pane2([(2.98, 1.52), (3.35, 1.52), (3.35, 1.98), (3.03, 1.98)], 0.09); m.pane2([(3.47, 1.5), (3.76, 1.5), (3.74, 1.9), (3.48, 1.92)], 0.08); m.pane2([(3.88, 1.45), (4.3, 1.42), (4.2, 1.88), (3.86, 1.9)], 0.09)
    m.screen((4.85, 1.0), (4.35, 1.98), ((-0.9, -0.06, 0.3, 0.9), (0.06, 0.9, 0.3, 0.9)), 0.08)
    m.slab([(2.66, -0.3, 0.25), (2.66, 0.3, 0.25), (2.88, 0.3, 1.95), (2.88, -0.3, 1.95)], (-0.012, 0, 0.002), 'grey', 0.004); [m.tube([(3.42 + d, q * (m.wide(3.42, 0.4) + 0.004), 0.75), (3.42 + d, q * (m.wide(3.42, 2) + 0.004), 2.1)], 0.004, 'grey', 5) for d in (0, 0.4) for q in (1, -1)]
    m.box((0.06, 0.5), (-0.62, 0.62), (0.1, 0.46), 'white', 0.03); m.box((0.7, 1.2), (0.45, 0.8), (0.1, 0.42), 'crate', 0.03); m.ball(V((2.45, 0.72, 0.62)), 0.13, 'red2')
    m.outboard(0.02, 0.6, 0.1, 0.95, 1.12); m.outboard(0.0, 0.56, 0.68, 1.1, 0.72); m.pulpit(4.75, 0.38); m.whip((3.6, 0.5, 2.18)); m.whip((3.6, -0.4, 2.18), 2.2, (0.9, 0, 0.25))
    for q in (1, -1): m.cleat(0.35, q * 0.95, m.top(0.35) + 0.02); m.fender(1.4, q)
    m.moored('drum'); return m
def pilothouse():  # a white production day boat, glass all round
    m = Boat('moor-pilothouse').lines(6.4, 2.5, 0.38, (0.78, 0.92, 1.28), 0.92, 0.75, 0.14, 2.3); m.shell('white', paint='white2', stripe=(0.2, 0.5, 'hull2'), rub='grey', under='boot'); m.stem('white2'); m.sole(0.5, 3.0, 0.16); m.edges(0.02, 6.2, 0.2, 'white')
    m.deck(4.5, 6.3, 'white'); m.house([(3.9, 0.9), (4.1, 1.42), (5.0, 1.42), (5.75, 1.18), (5.9, 1.1)], 0.85, 0.66, nose=lambda x: 1 - 0.5 * soft(x, 4.3, 6.0)); m.screen((5.0, 1.42), (5.75, 1.18), ((-0.35, 0.35, 0.25, 0.75),), 0.05)
    m.house([(2.35, 0.6), (2.4, 2.18), (2.9, 2.3), (4.0, 2.26), (4.3, 2.2), (4.75, 1.3), (4.8, 0.95)], 1.0, 0.86, nose=lambda x: 1 - 0.1 * soft(x, 3.6, 4.8)); m.pane2([(2.5, 1.3), (3.35, 1.3), (3.35, 2.1), (2.52, 2.08)], 0.06); m.pane2([(3.45, 1.3), (4.5, 1.34), (4.14, 2.1), (3.45, 2.1)], 0.06)
    m.screen((4.75, 1.3), (4.3, 2.2), ((-0.9, -0.04, 0.14, 0.9), (0.04, 0.9, 0.14, 0.9)), 0.06); m.slab([(2.36, -0.42, 0.55), (2.36, 0.42, 0.55), (2.39, 0.42, 2.08), (2.39, -0.42, 2.08)], (-0.01, 0, 0), 'glass', 0.003)
    m.house([(2.05, 2.2), (2.1, 2.3), (3.0, 2.38), (4.2, 2.3), (4.42, 2.2)], 0.94, 0.9, round=0.03); [m.rail([(2.4, q * 0.72, 2.32), (2.45, q * 0.72, 2.42), (3.9, q * 0.7, 2.42), (3.95, q * 0.7, 2.3)], 0.012, 0.05, 'steel') for q in (1, -1)]
    m.box((0.1, 0.65), (-0.95, 0.95), (0.16, 0.7), 'white', 0.05); m.box((0.12, 0.62), (-0.9, 0.9), (0.7, 0.76), 'grey', 0.025); m.box((-0.32, 0.02), (-0.98, -0.42), (0.18, 0.26), 'white', 0.03); m.box((-0.32, 0.02), (0.42, 0.98), (0.18, 0.26), 'white', 0.03)
    m.outboard(-0.02, 0.7, 0, 0.15, 1.35); m.pulpit(4.3, 0.42); m.whip((2.7, 0.6, 2.36), 1.8); [m.fender(x, q) for q in (1, -1) for x in (1.2, 3.2)]; [m.cleat(0.3, q * 1.05, m.top(0.3) + 0.02) for q in (1, -1)]; m.moored('drum'); return m
def cuddy():  # an open boat with a small shelter forward, a windscreen and an outboard tipped up
    m = Boat('moor-cuddy').lines(4.95, 1.95, 0.28, (0.52, 0.55, 0.95), 0.88, 0.45, 0.1, 2.6); m.shell('white', strakes=6, stripe=(0.0, 0.07, 'white')); m.stem('hull'); m.sole(0.1, 3.3, 0.08); m.edges(0.02, 4.8, 0.13, 'white'); m.deck(3.6, 4.9, 'white')
    m.house([(3.0, 0.42), (3.05, 1.0), (3.55, 1.05), (4.05, 0.98), (4.45, 0.78), (4.5, 0.7)], 0.72, 0.58, nose=lambda x: 1 - 0.42 * soft(x, 3.4, 4.5)); m.pane2([(3.35, 0.78), (3.85, 0.79), (3.78, 0.93), (3.38, 0.94)], 0.04)
    c = [(3.0, 0.62, 1.0), (3.45, 0.6, 1.02), (3.75, 0.0, 1.0)]; t = [(2.9, 0.56, 1.42), (3.2, 0.54, 1.44), (3.42, 0.0, 1.45)]
    for q in (1, -1):
        for a, b, d, e in ((c[0], c[1], t[1], t[0]), (c[1], c[2], t[2], t[1])): m.slab([flip(a, q), flip(b, q), flip(d, q), flip(e, q)], (0.004, 0, 0.004), 'glass', 0); [m.tube([flip(u, q), flip(v, q)], 0.012, 'steel', 7) for u, v in ((a, b), (b, d), (d, e), (e, a))]
    for x, w in ((0.55, 0.26), (1.75, 0.26)): m.box((x, x + w), (-m.side(x) + 0.07, m.side(x) - 0.07), (0.36, 0.4), 'white', 0.012); m.box((x + 0.03, x + w - 0.03), (-0.4, 0.4), (0.08, 0.36), 'white', 0.01)
    m.box((2.35, 2.65), (-0.6, -0.2), (0.08, 0.62), 'white', 0.03); m.turned([(0, 0.15), (0.02, 0.16), (0.03, 0.14)], (2.95, -0.4, 0.86), (-1, 0, 0.35), 'black', 20); m.tube([(1.2 + 0.16 * math.cos(a), 0.4 + 0.16 * math.sin(a), 0.1 + a * 0.004) for a in np.linspace(0, 24, 90)], 0.011, 'rope', 5); m.box((0.95, 1.4), (-0.55, -0.25), (0.08, 0.3), 'red2', 0.03)
    m.outboard(0.02, 0.48, 0, 1.0, 0.95); m.pulpit(3.9, 0.3); [m.fender(1.5, q) for q in (1, -1)]; [m.cleat(0.3, q * 0.82, m.top(0.3) + 0.02) for q in (1, -1)]; m.moored('drum'); return m
def punt(name='moor-punt', afloat=True):  # what Scilly calls a punt: an open clinker rowing boat, here with a small outboard
    m = Boat(name).lines(4.25, 1.62, 0.2, (0.46, 0.42, 0.74), 0.72, 0.3, 0.08, 2.7, 0.62); m.shell('inside', strakes=8, rub='varnish'); m.stem('hull'); m.sole(0.12, 2.9, -0.02, 'timber'); m.slab([(x, -0.02, z) for x, z in ((0.0, -0.2), (3.9, -0.2), (3.7, -0.26), (0.0, -0.3))], (0, 0.04, 0), 'boot', 0.006)
    for x in (0.75, 1.75, 2.75): w = min(width(m.h, x, 0.225 + m.D, 0.04), width(m.h, x + 0.22, 0.225 + m.D, 0.04)); m.box((x, x + 0.22), (-w, w), (0.225, 0.25), 'varnish', 0.006); m.box((x + 0.09, x + 0.13), (-0.02, 0.02), (-0.03, 0.23), 'varnish', 0.004)
    for q in (1, -1):
        rows = [[(x, q * (m.side(x) - d), m.top(x) + z) for d, z in ((0.0, 0.012), (0.075, 0.012), (0.075, -0.03))] for x in np.linspace(0.02, 4.1, 40)]; m.sheet(rows, 'varnish', smooth=False, flip=q > 0)
        for t in np.linspace(0.06, 0.8, 13): m.tube([(lambda p: (p.x, p.y * q, p.z - m.D))(m.h.at(t, v, -0.05)) for v in np.linspace(0.1, 0.97, 10)], 0.011, 'varnish', 5)
        m.box((1.5, 1.62), sorted((q * (m.side(1.55) - 0.09), q * (m.side(1.55) - 0.01))), (m.top(1.55), m.top(1.55) + 0.04), 'varnish', 0.005); m.beam((0.3, q * 0.28, 0.27), (2.6, q * 0.3, 0.28), 0.04, 0.035, 'timber'); m.box((2.55, 3.05), sorted((q * 0.24, q * 0.38)), (0.265, 0.28), 'timber', 0.003)
    m.ball(V((0.5, 0.25, 0.1)), 0.12, 'red2'); m.box((2.1, 2.45), (-0.4, 0.0), (-0.02, 0.2), 'crate', 0.02); m.tube([(3.35 + 0.14 * math.cos(a), 0.14 * math.sin(a), 0.0 + a * 0.004) for a in np.linspace(0, 20, 80)], 0.011, 'rope', 5)
    m.outboard(0.0, 0.42, 0, 1.0, 0.66)
    if afloat: m.moored('ball', 1.0)
    return m
def rib():  # a rigid inflatable: black tubes, a coloured hull and seats
    m = Boat('moor-rib'); m.L, m.B, m.D = 6.3, 2.4, 0.35; n = 40; T = np.linspace(0, 1, n)
    P = lambda t: V((0.05 + 5.95 * t, (0.93 * (1 - max(0, (t - 0.55) / 0.45) ** 2.4)), 0.52 + 0.42 * max(0, (t - 0.5) / 0.5) ** 2)); r = 0.245
    path = [P(t) for t in T]; ring = path + [flip(p, -1) for p in path[::-1][1:]]; ring = [V((-0.35, 0.93, 0.5))] + ring + [V((-0.35, -0.93, 0.5))]; m.tube(ring, [0.05, r] + [r] * (len(ring) - 4) + [r, 0.05], 'tube', 18)
    m.top, m.side = (lambda x: P(min(1, x / 6.0)).z + r), (lambda x: P(min(1, x / 6.0)).y + r)
    for q in (1, -1):
        m.sheet([[flip(p + V((0, a, b)), q) for a, b in ((r + 0.004, 0.03), (r + 0.03, 0.0), (r + 0.004, -0.03))] for p in path[:-1]], 'grey', smooth=False); m.sheet([[flip((0.02 + 5.75 * t, w * (0.8 * (1 - max(0, (t - 0.5) / 0.5) ** 2.2)), (-0.35 + 0.8 * max(0, (t - 0.45) / 0.55) ** 2) * (1 - w) + (0.32 + 0.4 * max(0, (t - 0.5) / 0.5) ** 2) * w), q) for w in np.linspace(0, 1, 9)] for t in np.linspace(0, 1, 34)], 'hull', flip=q > 0)
        for i in range(7): a = path[4 + i * 4]; b = path[7 + i * 4]; e = V((0, 0.12, r * 0.86)); m.tube([flip(a + e, q), flip(a.lerp(b, 0.5) + e + V((0, 0.07, 0.03)), q), flip(b + e, q)], 0.012, 'black', 6)
    m.sheet([[(0.02 + 5.4 * t, w * 0.78 * (1 - max(0, (t - 0.55) / 0.45) ** 2.2), 0.3 + 0.3 * max(0, (t - 0.6) / 0.4) ** 2) for w in np.linspace(-1, 1, 7)] for t in np.linspace(0, 1, 20)], 'grey'); m.box((0.0, 0.06), (-0.8, 0.8), (-0.3, 0.72), 'hull', 0.02)
    m.house([(2.6, 0.3), (2.66, 1.1), (2.86, 1.22), (3.1, 0.98), (3.35, 0.3)], 0.36, 0.3, 'hull', 0.03); m.sheet([[(2.95 + 0.0 * j, 0.32 * j, 1.1), (2.78, 0.3 * j, 1.5)] for j in np.linspace(-1, 1, 7)], 'glass', 0.005); m.turned([(0, 0.17), (0.02, 0.18), (0.03, 0.16)], (2.58, 0, 0.98), (-1, 0, 0.3), 'black', 20); m.rail([(2.8, 0.38, 0.32), (2.76, 0.38, 1.55), (2.76, -0.38, 1.55), (2.8, -0.38, 0.32)], 0.014, 0.1, 'steel')
    for x in (1.95, 1.2): m.house([(x - 0.28, 0.3), (x - 0.26, 0.82), (x - 0.34, 1.12), (x - 0.27, 1.13), (x - 0.18, 0.86), (x + 0.32, 0.84), (x + 0.34, 0.3)], 0.17, 0.15, 'black', 0.03)
    m.rail([(0.35, 0.72, 0.6), (0.2, 0.7, 1.75), (0.2, -0.7, 1.75), (0.35, -0.72, 0.6)], 0.022, 0.16, 'steel'); m.turned([(0, 0.05), (0.08, 0.05), (0.1, 0.02)], (0.2, 0, 1.78), (0, 0, 1), 'white', 14); m.whip((0.2, 0.4, 1.77), 1.4)
    m.outboard(0.0, 0.72, 0, 0.75, 1.25)
    for o in m.parts:  # down to where she floats: her tubes just clear of the water at the stern. Judged
        for v in o.vertices: v.co.z -= 0.2
        o.update()
    m.L = 6.12; up = m.top; m.top = lambda x: up(x) - 0.32; m.moored('ball', 1.7); m.L = 6.3; return m
def speedboat():  # a sports boat under a blue cover, its folded awning over it
    m = Boat('moor-speedboat').lines(6.7, 2.45, 0.4, (0.72, 0.86, 1.18), 0.94, 1.0, 0.16, 2.2); m.shell('white', paint='white2', stripe=(0.08, 0.36, 'hull2'), rub='steel2', under='boot'); m.stem('white2'); m.edges(0.02, 6.5, 0.2, 'white'); m.deck(3.6, 6.6, 'white', 0.16); m.deck(-0.0, 0.7, 'white', 0.02)
    m.box((-0.5, 0.05), (-1.05, 1.05), (0.2, 0.3), 'white', 0.04); m.outdrive = m.box((-0.42, -0.02), (-0.12, 0.12), (-0.35, 0.12), 'cowl', 0.04)
    H = Curve_((0.35, 0.9, 1.8, 2.7, 3.5, 4.1, 4.4), (0.8, 1.02, 1.3, 1.55, 1.6, 1.32, 1.12)); m.sheet([[(x, y * (m.side(x) - 0.12 - 0.1 * max(0, x - 3.4)), max(m.top(x) + 0.03, m.top(x) + 0.03 + (H(x) - m.top(x) - 0.03) * (1 - abs(y) ** 3.0) + 0.015 * math.sin(9 * y + 5 * x))) for y in np.linspace(-1, 1, 25)] for x in np.linspace(0.35, 4.35, 34)], 'canvas', 0.01)
    m.sheet([[(x + 0.12, y * 0.62, z) for x, z in ((4.3, 1.12), (3.95, 1.45))] for y in np.linspace(-1, 1, 9)], 'glass', 0.005); m.tube([(1.0, 1.1, 0.85), (1.6, 1.12, 1.95), (1.65, 0.9, 2.05), (1.65, -0.9, 2.05), (1.6, -1.12, 1.95), (1.0, -1.1, 0.85)], 0.016, 'steel', 8); m.tube([(1.6, 1.0, 2.02), (1.68, 0.5, 2.1), (1.7, 0, 2.12), (1.68, -0.5, 2.1), (1.6, -1.0, 2.02)], 0.085, 'canvas', 12)
    m.box((1.7, 3.05), (0.82, 0.98), (2.0, 2.07), 'canvas', 0.03); m.box((1.7, 3.05), (-0.98, -0.82), (2.0, 2.07), 'canvas', 0.03); m.sheet([[(x, y * 0.9, 2.06 + 0.06 * (1 - y * y)) for y in np.linspace(-1, 1, 9)] for x in np.linspace(1.62, 3.1, 8)], 'canvas', 0.02); [m.tube([(2.0, q * 1.1, 0.95), (3.02, q * 0.95, 2.02)], 0.012, 'steel', 7) for q in (1, -1)]
    m.pulpit(4.6, 0.35); [m.cleat(x, q * (m.side(x) - 0.1), m.top(x) + 0.02) for q in (1, -1) for x in (0.4, 4.4)]; m.moored('drum'); return m
Curve_ = lambda x, y: (lambda f: (lambda v: float(f(v))))(__import__('scipy.interpolate', fromlist=['x']).PchipInterpolator(x, y))

# ---- the bigger ones with an engine inside
def launch(): # a displacement cruiser of 27 ft: dark hull, white wheelhouse with long windows, varnished doors, a short mast
    m = Boat('moor-launch').lines(8.4, 2.95, 0.75, (0.82, 0.78, 1.42), 0.82, 0.75, 0.2, 2.6, 0.55); m.shell('white', boot=0.12, under='boot', rub='white', stripe=(0.0, 0.06, 'white')); m.stem('hull', 0.08); m.keel(0.5, 6.4, 0.18); m.sole(0.1, 3.2, 0.25); m.edges(0.02, 8.2, 0.34, 'white'); m.deck(6.6, 8.3, 'white')
    m.house([(5.2, 0.8), (5.25, 1.5), (6.6, 1.48), (7.15, 1.3), (7.2, 1.1)], 0.95, 0.8, nose=lambda x: 1 - 0.4 * soft(x, 5.6, 7.2)); m.pane2([(5.75, 1.15), (6.35, 1.18), (6.3, 1.36), (5.75, 1.36)], 0.05)
    m.house([(3.05, 0.5), (3.0, 1.3), (2.95, 2.18), (3.4, 2.27), (5.0, 2.24), (5.3, 2.16), (5.68, 1.42), (5.72, 0.9)], 1.05, 0.88, nose=lambda x: 1 - 0.1 * soft(x, 4.4, 5.7)); m.pane2([(3.75, 1.48), (5.42, 1.5), (5.16, 2.05), (3.75, 2.05)], 0.08, bar=0.45); m.screen((5.68, 1.42), (5.3, 2.16), ((-0.92, -0.36, 0.12, 0.88), (-0.3, 0.3, 0.12, 0.88), (0.36, 0.92, 0.12, 0.88)), 0.06)
    m.slab([(3.04, -0.45, 0.4), (3.04, 0.45, 0.4), (2.975, 0.45, 2.0), (2.975, -0.45, 2.0)], (-0.014, 0, 0), 'varnish', 0.004); [m.slab([(3.0, s * 0.08, 1.45), (3.0, s * 0.38, 1.45), (2.975, s * 0.38, 1.9), (2.975, s * 0.08, 1.9)], (-0.022, 0, 0), 'glass', 0) for s in (1, -1)]
    m.house([(2.7, 2.2), (2.75, 2.26), (3.4, 2.34), (5.1, 2.29), (5.42, 2.18)], 0.98, 0.94, round=0.025); m.tube([(3.7, 0, 2.3), (3.6, 0, 3.7)], [0.032, 0.022], 'white', 12); m.tube([(3.63, -0.35, 3.2), (3.63, 0.35, 3.2)], 0.012, 'white', 8); m.turned([(0, 0.2), (0.02, 0.24), (0.14, 0.24), (0.19, 0.18), (0.2, 0)], (4.45, 0, 2.32), (0, 0, 1), 'white', 28); m.whip((3.2, 0.7, 2.3), 2.0); [m.rail([(3.4, q * 0.72, 2.32), (3.45, q * 0.72, 2.42), (4.9, q * 0.7, 2.4), (4.95, q * 0.7, 2.28)], 0.012, 0.05, 'steel') for q in (1, -1)]
    m.box((0.05, 0.6), (-1.0, 1.0), (0.25, 0.68), 'white', 0.02); m.box((0.05, 0.64), (-1.04, 1.04), (0.68, 0.71), 'varnish', 0.008); m.box((1.3, 2.3), (-0.45, 0.45), (0.25, 0.62), 'white', 0.02); m.pulpit(6.2, 0.5); m.rails([3.4, 4.8, 6.2], 0.08, 0.5, (1.0,), close=1); [m.rail([(0.1, q * 1.12, m.top(0.1)), (0.1, q * 1.12, 1.25), (1.8, q * 1.3, 1.22), (1.8, q * 1.3, m.top(1.8))], 0.013, 0.1, 'steel') for q in (1, -1)]; ensign(m, V((0.1, 0.3, 0.85)))
    lifebuoy(m, (4.0, m.wide(4.0, 1.2) + 1.06, 1.2) if 0 else (2.2, 0.0, 0.7)); [m.fender(x, q, 0.1) for q in (1, -1) for x in (1.6, 4.4)]; m.box((6.7, 7.1), (-0.25, 0.25), (1.35, 1.5), 'canvas', 0.05); m.moored('ball', 1.9); return m
def cruiser():  # a motor yacht of 38 ft with a flying bridge: navy hull, white house, a dinghy up on her stern
    m = Boat('moor-cruiser').lines(11.6, 3.75, 0.95, (1.05, 1.08, 1.78), 0.86, 1.1, 0.25, 2.5, 0.52); m.shell('white', boot=0.12, rub='white', stripe=(0.0, 0.09, 'white')); m.stem('hull', 0.09); m.keel(0.6, 8.5, 0.2); m.sole(0.1, 3.0, 0.55); m.edges(0.02, 11.4, 0.42, 'white'); m.deck(9.3, 11.5, 'white')
    m.house([(6.6, 1.1), (6.7, 1.88), (8.7, 1.85), (9.7, 1.6), (9.8, 1.4)], 1.3, 1.1, nose=lambda x: 1 - 0.45 * soft(x, 7.0, 9.8)); [m.pane2([(x, 1.42), (x + 0.7, 1.44), (x + 0.68, 1.68), (x, 1.68)], 0.05) for x in (6.95, 7.85)]
    m.house([(2.75, 0.8), (2.7, 2.8), (3.2, 2.9), (6.3, 2.86), (6.7, 2.76), (7.35, 1.8), (7.4, 1.3)], 1.4, 1.18, nose=lambda x: 1 - 0.08 * soft(x, 5.8, 7.4)); m.pane2([(3.3, 1.85), (4.25, 1.85), (4.25, 2.6), (3.3, 2.6)], 0.06); m.pane2([(4.4, 1.85), (5.45, 1.85), (5.45, 2.6), (4.4, 2.6)], 0.06); m.pane2([(5.6, 1.85), (7.05, 1.88), (6.62, 2.6), (5.6, 2.6)], 0.06); m.screen((7.35, 1.8), (6.7, 2.76), ((-0.93, -0.36, 0.1, 0.84), (-0.3, 0.3, 0.1, 0.84), (0.36, 0.93, 0.1, 0.84)), 0.06)
    m.slab([(2.74, -0.5, 0.75), (2.74, 0.5, 0.75), (2.7, 0.5, 2.6), (2.7, -0.5, 2.6)], (-0.014, 0, 0), 'varnish', 0.004); [m.slab([(2.72, s * 0.08, 1.4), (2.72, s * 0.42, 1.4), (2.7, s * 0.42, 2.45), (2.7, s * 0.08, 2.45)], (-0.03, 0, 0), 'glass', 0) for s in (1, -1)]
    m.house([(1.6, 2.86), (1.62, 2.94), (6.4, 3.0), (6.75, 2.9), (6.7, 2.82)], 1.36, 1.3, round=0.025); [m.tube([(1.7, q * 1.2, m.top(1.7)), (1.7, q * 1.2, 2.88)], 0.028, 'steel', 10) for q in (1, -1)]
    m.house([(2.9, 2.96), (2.85, 3.4), (4.9, 3.5), (5.6, 3.62), (6.25, 3.0)], 1.12, 1.0, round=0.05); m.sheet([[(x, y * 0.98, 3.52 + 0.1 * (1 - y * y) - 0.03 * abs(x - 4)) for y in np.linspace(-1, 1, 11)] for x in np.linspace(2.9, 5.5, 14)], 'canvas', 0.015)
    m.rail([(2.6, 1.15, 2.95), (2.3, 1.1, 4.0), (2.3, -1.1, 4.0), (2.6, -1.15, 2.95)], 0.03, 0.18, 'white'); m.turned([(0, 0.24), (0.02, 0.3), (0.17, 0.3), (0.23, 0.22), (0.24, 0)], (2.3, 0, 4.03), (0, 0, 1), 'white', 28); m.whip((2.3, 0.9, 4.0), 2.4); m.whip((2.3, -0.9, 4.0), 1.8)
    m.pulpit(9.0, 0.62); m.rails([3.4, 5.2, 7.1, 9.0], 0.08, 0.62, (0.5, 1.0), close=1); m.tube([(-0.25, -0.95, 0.75), (-0.45, -0.9, 1.05), (-0.45, 0.9, 1.05), (-0.25, 0.95, 0.75)], 0.03, 'steel', 8)
    n = len(m.parts); m.tube([(-0.38, 1.0 * math.cos(a), 1.35 + 0.42 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 40)], 0.2, 'fendgrey', 14); m.sheet([[(-0.28 + 0.12 * (1 - w * w), y * 0.95 * math.sqrt(max(0, 1 - 0.4 * w * w)), 1.35 + 0.36 * w) for w in np.linspace(-1, 1, 7)] for y in np.linspace(-1, 1, 11)], 'fendgrey', 0.02)
    m.box((-0.65, 0.05), (-1.4, 1.4), (0.22, 0.3), 'varnish', 0.02); ensign(m, V((0.15, 0.9, 1.05)), size=(0.95, 0.48)); [m.fender(x, q, 0.12) for q in (1, -1) for x in (2.2, 5.0, 7.6)]; m.moored('ball', 2.2); return m
def fishing():  # an inshore fishing boat of 27 ft: her wheelhouse forward, pots and a hauler aft, a scrap of tan sail on the mizzen to keep her head to the wind
    m = Boat('moor-fishing').lines(8.3, 3.05, 0.85, (0.95, 0.88, 1.65), 0.8, 0.7, 0.2, 2.8, 0.5); m.shell('inside', boot=0.1, rub='rubber', stripe=(0.0, 0.07, 'white')); m.stem('hull', 0.09); m.keel(0.4, 6.6, 0.25); m.sole(0.1, 5.2, 0.3); m.edges(0.02, 6.2, 0.13, 'white'); m.deck(6.1, 8.2, 'grey')
    m.house([(4.75, 0.35), (4.75, 2.35), (5.2, 2.42), (6.1, 2.36), (6.32, 2.28), (6.5, 1.5), (6.6, 1.0)], 0.95, 0.85, nose=lambda x: 1 - 0.14 * soft(x, 5.4, 6.6)); m.pane2([(5.0, 1.62), (5.5, 1.62), (5.5, 2.14), (5.0, 2.14)], 0.06); m.pane2([(5.62, 1.62), (6.2, 1.62), (6.12, 2.14), (5.62, 2.14)], 0.06); m.screen((6.5, 1.5), (6.32, 2.28), ((-0.92, -0.36, 0.16, 0.86), (-0.3, 0.3, 0.16, 0.86), (0.36, 0.92, 0.16, 0.86)), 0.05)
    m.slab([(4.74, 0.1, 0.4), (4.74, 0.7, 0.4), (4.74, 0.7, 2.15), (4.74, 0.1, 2.15)], (-0.012, 0, 0), 'grey', 0.004); m.slab([(4.738, -0.65, 1.5), (4.738, -0.05, 1.5), (4.738, -0.05, 2.1), (4.738, -0.65, 2.1)], (-0.012, 0, 0), 'glass', 0.003)
    m.house([(4.5, 2.36), (4.52, 2.42), (5.3, 2.5), (6.3, 2.44), (6.5, 2.34)], 0.98, 0.94, 'red2', 0.02); m.tube([(5.0, 0, 2.45), (4.95, 0, 4.0)], [0.035, 0.025], 'white', 12); m.tube([(4.96, -0.4, 3.5), (4.96, 0.4, 3.5)], 0.014, 'white', 8); m.turned([(0, 0.2), (0.02, 0.25), (0.15, 0.25), (0.2, 0.18), (0.21, 0)], (5.7, 0, 2.48), (0, 0, 1), 'white', 26); m.whip((5.2, 0.7, 2.46), 2.4); m.box((5.2, 5.45), (-0.75, -0.55), (2.45, 2.65), 'orange', 0.03)
    a, b = V((0.45, 0, 0.3)), V((0.3, 0, 4.1)); m.tube([a, b], [0.045, 0.028], 'varnish', 12); c = lambda t: a.lerp(b, t); m.tube([c(0.36), V((-0.95, 0.12, 1.75))], 0.026, 'varnish', 10)
    lu, cl = (lambda t: c(0.38 + 0.56 * t)), V((-0.92, 0.12, 1.82)); m.sheet([[lu(t).lerp(cl.lerp(lu(1.0), t), w) + V((0, 0.16 * math.sin(w * math.pi) * (1 - t * 0.6), 0)) for w in np.linspace(0, 1, 13)] for t in np.linspace(0, 0.98, 18)], 'tan', 0.006)
    m.tube([(2.9, -1.22, 0.9), (2.9, -1.22, 1.8), (2.9, -1.5, 1.95)], 0.035, 'galv', 10); m.turned([(-0.06, 0.18), (-0.03, 0.1), (0.03, 0.1), (0.06, 0.18)], (2.9, -1.12, 1.45), (0, 1, 0), 'steel', 24)
    G = __import__('gear') if False else None
    for x, y, z in ((1.1, 0.75, 0.3), (1.1, 0.75, 0.7), (1.85, 0.8, 0.3), (1.15, -0.7, 0.3), (1.85, 0.8, 0.7)): pot(m, x, y, z)
    m.box((2.6, 3.15), (0.55, 1.0), (0.3, 0.62), 'crate', 0.03); m.box((3.3, 3.85), (0.55, 1.0), (0.3, 0.62), 'blue', 0.03); m.box((3.25, 4.3), (-0.4, 0.4), (0.3, 0.75), 'inside', 0.02); [m.ball(V((x, y, z)), r, k) for x, y, z, r, k in ((4.45, -0.85, 1.05, 0.2, 'coral'), (4.4, -0.62, 1.3, 0.18, 'coral'), (4.5, -0.9, 1.4, 0.16, 'orange'))]
    for q in (1, -1):
        for x in (1.0, 2.6, 4.2): n = len(m.parts); m.tyre((0, 0, 0), 0.27, 0.13, rim='black'); [me.transform(Matrix.Translation((x, q * (m.side(x) + 0.1), m.top(x) - 0.38))) for me in m.parts[n:]]; m.tube([(x, q * (m.side(x) + 0.08), m.top(x) - 0.13), (x, q * (m.side(x) - 0.05), m.top(x) + 0.03)], 0.01, 'rope', 5)
        m.rail([(6.6, q * 0.98, m.top(6.6)), (6.6, q * 0.98, m.top(6.6) + 0.45), (7.9, q * 0.35, m.top(7.9) + 0.42), (7.9, q * 0.35, m.top(7.9))], 0.017, 0.1, 'galv')
    m.moored('ball', 2.0); return m
def pot(m, x, y, z, a=0.62, w=0.44, h=0.38):  # a crab pot: netting over a frame of bent rod
    arch = lambda x0: [V((x0, y + s * w / 2, z + k)) for s, k in ((-1, 0.0), (-1, h * 0.5), (-0.75, h * 0.86), (-0.35, h), (0.35, h), (0.75, h * 0.86), (1, h * 0.5), (1, 0.0))]
    for x0 in (x - a / 2, x, x + a / 2): m.tube(arch(x0), 0.013, 'net', 6)
    m.sheet([arch(x - a / 2), arch(x), arch(x + a / 2)], 'net'); m.box((x - a / 2, x + a / 2), (y - w / 2, y + w / 2), (z, z + 0.03), 'net', 0.005); [m.slab(arch(x0), (0.004, 0, 0), 'net', 0) for x0 in (x - a / 2, x + a / 2)]

# ---- under sail
def yacht(name, long, beam, draught, sheer, mast, house, cockpit, keel, mizzen=None, hood=True, rails=True, tilt=None):
    m = Boat(name).lines(long, beam, draught, sheer, 0.62, long * 0.12, 0.45, 2.15, 0.62); K = long / 10; m.shell('deck', boot=0.09, rub='white', stripe=(0.1 * K, 0.17 * K, 'white')); m.stem('hull'); x0, x1 = cockpit; h0, h1 = house; D = draught
    m.slab([(keel[0], -0.09 * K, -D + 0.3), (keel[1], -0.09 * K, -D + 0.3), (keel[1] - 0.35, -0.09 * K, -keel[2]), (keel[0] + 0.1, -0.09 * K, -keel[2])], (0, 0.18 * K, 0), 'boot', 0.04); m.slab([(0.25, -0.03, 0.05), (0.75 * K, -0.03, -D + 0.25), (0.7 * K, -0.03, -keel[2] * 0.85), (0.3, -0.03, -keel[2] * 0.85)], (0, 0.06, 0), 'boot', 0.012)
    m.deck(h0 + 0.3 * (h1 - h0), long - 0.05, 'deck', 0.05); m.deck(0.01, x0, 'deck', 0.03); m.edges(x0 - 0.05, h1 + 0.1, 0.3 * K + 0.12, 'deck'); m.sole(x0 - 0.02, x1 + 0.1, max(0.05, m.top(x0) - 0.75 * K), 'sole')
    for q in (1, -1): m.sheet([[(x, q * y, z) for y, z in ((m.side(x) - 0.3 * K - 0.12, m.top(x) + 0.1), (m.side(x) - 0.34 * K - 0.13, m.top(x) + 0.1), (m.side(x) - 0.36 * K - 0.13, m.top(x) - 0.28), (0.24, m.top(x) - 0.3), (0.24, max(0.05, m.top(x0) - 0.75 * K)))] for x in np.linspace(x0, x1 + 0.05, 12)], 'deck', smooth=False)
    zt = m.top(h0) + 0.42 * K + 0.06; w = m.side((h0 + h1) / 2) - 0.32 * K - 0.1; m.house([(h0, m.top(h0) - 0.3), (h0 + 0.04, zt), (h0 + (h1 - h0) * 0.6, zt - 0.02), (h1 - 0.5 * K, zt - 0.12), (h1, m.top(h1) + 0.04), (h1, m.top(h1) - 0.05)], w, w * 0.86, nose=lambda x: 1 - 0.45 * soft(x, h0 + (h1 - h0) * 0.35, h1)); m.wide_ = m.wide
    n = 3 if long > 8 else 2; W = (h1 - h0) * 0.62 / n
    for i in range(n): a = h0 + 0.22 * K + i * W; m.pane2([(a, zt - 0.3 * K), (a + W * 0.78, zt - 0.3 * K), (a + W * 0.76, zt - 0.12 * K), (a + 0.02, zt - 0.12 * K)], 0.05 * K, 'steel2')
    m.slab([(h0 - 0.004, -0.27, m.top(h0) - 0.28), (h0 - 0.004, 0.27, m.top(h0) - 0.28), (h0 + 0.03, 0.27, zt - 0.05), (h0 + 0.03, -0.27, zt - 0.05)], (-0.012, 0, 0), 'varnish', 0.004); m.box((h0 + 0.05, h0 + 0.65 * K), (-0.3, 0.3), (zt - 0.01, zt + 0.035), 'white', 0.012); m.box((h1 - 1.25 * K, h1 - 0.75 * K), (-0.24, 0.24), (zt - 0.12, zt - 0.02), 'white', 0.02)
    for q in (1, -1): m.rail([(h0 + 0.3, q * w * 0.62, zt), (h0 + 0.32, q * w * 0.62, zt + 0.06), (h1 - 0.8 * K, q * w * 0.5, zt + 0.02), (h1 - 0.75 * K, q * w * 0.5, zt - 0.08)], 0.014, 0.04, 'varnish'); m.turned([(0, 0.07 * K), (0.05, 0.06 * K), (0.1, 0.055 * K), (0.13, 0.065 * K), (0.135, 0)], (x0 + (x1 - x0) * 0.45, q * (m.side(x0 + 1) - 0.22 * K - 0.12), m.top(x0 + 1) + 0.09), (0, 0, 1), 'steel', 18)
    def spar(xm, base, high, boom, k, fore, aft):  # a mast with its boom and rigging
        top = V((xm - 0.012 * high, 0, high)); foot = V((xm, 0, base)); g = lambda t: foot.lerp(top, t); m.tube([foot, g(0.6), top], [0.062 * k, 0.058 * k, 0.045 * k], 'alloy', 14); y = m.side(xm) - 0.1; dk = m.top(xm)
        for q in (1, -1):
            s = g(0.56) + V((-0.06, q * y * 0.72, 0.02)); m.tube([g(0.56), s], [0.02 * k, 0.014 * k], 'alloy', 8); m.tube([V((xm - 0.1, q * y, dk)), s, g(0.985)], 0.0045, 'steel', 5); m.tube([V((xm + 0.3 * k, q * y, dk)), g(0.55)], 0.004, 'steel', 5); m.tube([V((xm - 0.45 * k, q * y, dk)), g(0.55)], 0.004, 'steel', 5)
        if UNDERWAY:  # her boom and sails are made in the game, which moves them: these are where they go (src/boats/comings/rigs.gen.js)
            if fore: m.tube([V((fore, 0, m.top(fore) + 0.12)), g(0.97)], 0.005, 'steel', 5); m.turned([(0, 0.02), (0.01, 0.075), (0.02, 0.05), (0.09, 0.05), (0.1, 0.075), (0.11, 0.02)], V((fore, 0, m.top(fore) + 0.12)), g(0.97) - V((fore, 0, m.top(fore) + 0.12)), 'black', 18)
            if aft: [m.tube([g(1), V((0.05, q * 0.45 * m.side(0.1), m.top(0) + 0.05))], 0.0045, 'steel', 5) for q in (1, -1)]
            m.whip(top, 0.6 * k, (0.05, 0, 1)); m.tube([top + V((-0.25 * k, 0, 0.12)), top + V((0.12 * k, 0, 0.1))], 0.005, 'black', 5)
            e, f = foot + V((-0.06, 0, boom[1] - base)), V((xm - boom[0], 0.0, boom[1] - 0.02)); r3 = lambda p: [round(c, 3) for c in p]
            m.rig = getattr(m, 'rig', []) + [{'k': round(k, 3), 'foot': r3(foot), 'top': r3(top), 'boom': r3(e), 'end': r3(f), 'sheet': round(m.top(e.x + (f.x - e.x) * 0.82) + 0.12, 3), 'stay': [r3(V((fore, 0, m.top(fore) + 0.12))), r3(g(0.97))] if fore else None}]; return
        if fore: a = V((fore, 0, m.top(fore) + 0.12)); b = g(0.97); m.tube([a, a.lerp(b, 0.04), a.lerp(b, 0.1), a.lerp(b, 0.75), a.lerp(b, 0.96), b], [0.05, 0.03, 0.058 * k, 0.034 * k, 0.018, 0.006], 'sail', 10); m.turned([(0, 0.02), (0.01, 0.075), (0.02, 0.05), (0.09, 0.05), (0.1, 0.075), (0.11, 0.02)], a, b - a, 'black', 18); [m.tube([a.lerp(b, t) + V((math.cos(9 * t * 7), math.sin(9 * t * 7), 0)) * (0.062 * k) for t in np.linspace(0.1, 0.11, 3)], 0.004, 'canvas', 5)]
        if aft: [m.tube([g(1), V((0.05, q * 0.45 * m.side(0.1), m.top(0) + 0.05))], 0.0045, 'steel', 5) for q in (1, -1)]
        e, f = foot + V((-0.06, 0, boom[1] - base)), V((xm - boom[0], 0.0, boom[1] - 0.02)); m.tube([e, f], 0.05 * k, 'alloy', 12); u = (f - e)
        rows = [[e + u * t + V((0, (0.15 * k * (1 - 0.45 * t)) * math.cos(a), 0.06 * k + (0.2 * k * (1 - 0.5 * t) + 0.3 * k * max(0, 1 - t * 7) ** 2) * (0.62 + math.sin(a)) + 0.012 * math.sin(a * 5 + t * 31))) for a in np.linspace(0, 2 * math.pi, 19)] for t in np.linspace(0.0, 0.96, 34)]; m.sheet(rows, 'canvas'); [m.slab(r[:-1], (0.003, 0, 0), 'canvas', 0) for r in (rows[0], rows[-1])]
        m.tube([f, g(0.985)], 0.003, 'line', 4); m.tube([e + u * 0.82 - V((0, 0, 0.05)), V((e.x + u.x * 0.82, 0.12, m.top(e.x + u.x * 0.82) + 0.12))], 0.008, 'line', 5); m.tube([e + u * 0.82 - V((0, 0, 0.05)), V((e.x + u.x * 0.82, -0.12, m.top(e.x + u.x * 0.82) + 0.12))], 0.008, 'line', 5); m.tube([e + u * 0.3 - V((0, 0, 0.05)), foot + V((-0.06, 0, 0.05))], 0.02, 'alloy', 7)
        m.whip(top, 0.6 * k, (0.05, 0, 1)); m.tube([top + V((-0.25 * k, 0, 0.12)), top + V((0.12 * k, 0, 0.1))], 0.005, 'black', 5)
    spar(mast[0], zt - 0.06, mast[1], (mast[2], zt + (0.62 if long > 8 else 0.45) * K + 0.1), K, long - 0.12, True)
    if mizzen: spar(mizzen[0], m.top(mizzen[0]), mizzen[1], (mizzen[2], m.top(mizzen[0]) + 1.25), 0.72 * K, None, False)
    if hood: m.sheet([[(h0 + 0.75 * K - s * (1.0 * K), y * w * 0.88, zt + 0.02 + (0.55 * K * math.sin(min(1, s * 1.5) * math.pi / 2)) * (1 - abs(y) ** 4) - 0.12 * K * (abs(y) ** 6) * s) for y in np.linspace(-1, 1, 17)] for s in np.linspace(0, 1, 11)], 'canvas', 0.01); frame(m, [V((h0 + 0.62 * K, -0.35 * w, zt + 0.17 * K)), V((h0 + 0.62 * K, 0.35 * w, zt + 0.17 * K)), V((h0 + 0.42 * K, 0.35 * w, zt + 0.46 * K)), V((h0 + 0.42 * K, -0.35 * w, zt + 0.46 * K))], 0.05, None, 'canvas')
    if long > 8: c = V((x0 + 0.55 * K, 0, m.top(x0) + 0.38 * K)); m.tube([c + V((0, 0.42 * K * math.cos(a), 0.42 * K * math.sin(a))) for a in np.linspace(0, 2 * math.pi, 37)], 0.013, 'steel', 7); [m.tube([c, c + V((0, 0.42 * K * math.cos(a), 0.42 * K * math.sin(a)))], 0.006, 'steel', 5) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; m.box((c.x + 0.05, c.x + 0.25), (-0.09, 0.09), (0.3, c.z + 0.15), 'white', 0.02); lifebuoy(m, (0.0, 0.62 * m.side(0.1), m.top(0) + 0.42), 0.3, (-1, 0, 0), 0.24, 0.045)
    else: m.tube([(0.05, 0, m.top(0) + 0.05), (0.7, 0.02, m.top(0) + 0.22), (1.25, 0.03, m.top(0) + 0.24)], 0.018, 'varnish', 8)
    if rails: m.pulpit(long - 1.25 * K); m.pushpit(1.1 * K); m.rails([1.1 * K] + list(np.linspace(1.1 * K, long - 1.25 * K, 5))[1:-1] + [long - 1.25 * K])
    if tilt: m.outboard(-0.05, m.top(0) - 0.05, 0.45, tilt, 0.7)
    for q in (1, -1): [m.cleat(x, q * (m.side(x) - 0.1), m.top(x) + 0.02) for x in (0.3, long * 0.55)]
    [m.fender(x, q, 0.085 * K + 0.01) for q in (1, -1) for x in (long * 0.3, long * 0.5)]; ensign(m, V((0.1, -0.5 * m.side(0.1), m.top(0) + 0.1)), size=(0.75 * K, 0.38 * K)) if long > 8 else None
    m.moored('drum' if long < 8 else 'ball', 1.2 + 0.08 * long); return m
sloop = lambda: yacht('moor-sloop', 9.8, 3.25, 0.5, (0.95, 0.9, 1.3), (5.7, 13.2, 3.7), (3.1, 6.9), (0.9, 3.05), (4.0, 5.9, 1.65))
ketch = lambda: yacht('moor-ketch', 12.8, 3.9, 0.75, (1.2, 1.02, 1.75), (8.1, 15.0, 4.4), (4.3, 9.4), (2.0, 4.25), (3.2, 8.0, 1.75), mizzen=(1.7, 9.8, 2.6))
daysailer = lambda: yacht('moor-daysailer', 6.3, 2.25, 0.32, (0.68, 0.64, 0.95), (3.85, 8.2, 2.6), (2.35, 4.7), (0.55, 2.3), (2.5, 3.7, 1.05), hood=False, tilt=1.0)
def drawnpunt():  # the same boat drawn up on a beach: leaning on her keel and the turn of her bilge, 1 cm in the sand, her stern at 0
    m = punt('drawnpunt', False); P = np.array([v.co for me in m.parts for v in me.vertices]); P = P[(P[:, 0] > 0.1) & (P[:, 0] < 3.6)]; best = None
    for a in np.radians(np.arange(4, 30, 0.25)):
        y, z = P[:, 1] * math.cos(a) - P[:, 2] * math.sin(a), P[:, 1] * math.sin(a) + P[:, 2] * math.cos(a); keel, bilge = z[abs(P[:, 1]) < 0.03].min(), z[P[:, 1] < -0.2].min()
        if bilge <= keel: best = a, keel; break
    a, low = best; print('leans', round(math.degrees(a), 1)); R = Matrix.Translation((0, 0, -low - 0.01)) @ Matrix.Rotation(a, 4, 'X'); [me.transform(R) for me in m.parts]; return m
KINDS = {k: globals()[k] for k in 'angler pilothouse cuddy punt rib speedboat launch cruiser fishing sloop ketch daysailer drawnpunt'.split()}

def looks():
    flat = lambda c, r=0.4, k=0.0: (lambda p: (c, r, k, 0.0)); g = L.gloss; key = lambda c: (lambda p: g(c, 0.18, 0.12, 0.03, tuple(v * 0.6 + 0.02 for v in c), 0.24)(p))
    rope = lambda a, b: (lambda p: (p.mix(p.noise(30, 3), a, b), 0.85, 0.0, p.m('MULTIPLY', p.noise(160, 2), 0.003))); wood = lambda a, b, r=0.35: (lambda p: p.worn(p.mix(p.noise(7, 6, 0.65, (0.12, 1, 1)), a, b), r, p.m('MULTIPLY', p.noise(45, 4, 0.6, (0.1, 1, 1)), 0.0006), tuple(v * 0.35 for v in a), much=0.12))
    W = g((0.78, 0.79, 0.77), 0.28, 0.1, 0.03, (0.45, 0.42, 0.36), 0.28)
    return {'hull': key((0.0, 0.7, 0.0)), 'hull2': key((0.0, 0.7, 0.0)), 'buoy': g((0.7, 0.0, 0.7), 0.4, 0.2, 0.05, (0.3, 0.0, 0.3), 0.5), 'white': W, 'white2': W, 'deck': g((0.7, 0.69, 0.64), 0.35, 0.15, 0.04, (0.4, 0.37, 0.3), 0.5), 'inside': g((0.42, 0.5, 0.52), 0.35, 0.25, 0.1, (0.3, 0.26, 0.2), 0.55), 'sole': g((0.4, 0.4, 0.38), 0.5, 0.3, 0.08, (0.25, 0.22, 0.18), 0.75), 'boot': g((0.13, 0.03, 0.028), 0.4, 0.4, 0.1, (0.07, 0.05, 0.03), 0.65), 'grey': g((0.22, 0.23, 0.24), 0.3, 0.2, 0.05, (0.12, 0.12, 0.12), 0.5),
        'black': L.black, 'rubber': L.rubber, 'seal': flat((0.02, 0.021, 0.023), 0.5), 'glass': lambda p: (p.mix(p.noise(2, 4), (0.018, 0.026, 0.03), (0.05, 0.062, 0.066)), 0.05, 0.0, 0.0), 'steel': flat((0.6, 0.6, 0.6), 0.25, 1.0), 'steel2': flat((0.5, 0.5, 0.5), 0.35, 1.0), 'alloy': lambda p: (p.mix(p.noise(4, 5), (0.58, 0.59, 0.6), (0.7, 0.7, 0.7)), 0.4, 0.55, 0.0), 'galv': L.galv, 'cowl': g((0.025, 0.026, 0.03), 0.15, 0.15, 0.05, (0.2, 0.2, 0.2), 0.3), 'tube': lambda p: (p.mix(p.ramp(p.noise(5, 7, 0.7), 0.4, 0.8), (0.022, 0.023, 0.026), (0.07, 0.07, 0.072)), 0.6, 0.0, 0.0),
        'canvas': L.cloth((0.02, 0.09, 0.32)), 'tan': L.cloth((0.42, 0.075, 0.03)), 'sail': L.cloth((0.6, 0.62, 0.66)), 'varnish': wood((0.24, 0.09, 0.025), (0.42, 0.18, 0.05)), 'timber': L.timber, 'rope': rope((0.5, 0.46, 0.36), (0.3, 0.27, 0.2)), 'line': rope((0.03, 0.09, 0.3), (0.08, 0.16, 0.36)), 'net': L.netting, 'crate': g((0.6, 0.6, 0.55), 0.3, 0.2, 0.05, (0.3, 0.3, 0.3), 0.5), 'fend': g((0.74, 0.74, 0.72), 0.4, 0.2, 0.04, (0.4, 0.36, 0.3), 0.45), 'fendgrey': g((0.4, 0.41, 0.42), 0.3, 0.2, 0.04, (0.2, 0.2, 0.2), 0.55), 'blue': g((0.03, 0.16, 0.42), 0.3, 0.2, 0.05, (0.2, 0.2, 0.2), 0.45),
        'red': flat((0.55, 0.02, 0.025), 0.7), 'red2': g((0.5, 0.03, 0.025), 0.25, 0.2, 0.05, (0.3, 0.1, 0.08), 0.4), 'coral': g((0.72, 0.06, 0.06), 0.2, 0.12, 0.04, (0.5, 0.2, 0.18), 0.4), 'orange': g((0.75, 0.13, 0.015), 0.2, 0.1, 0.03, (0.5, 0.2, 0.1), 0.45), 'tape': flat((0.7, 0.7, 0.68), 0.5), 'navy': flat((0.015, 0.02, 0.12), 0.7), 'marks': flat((0.75, 0.75, 0.75), 0.6), 'frame': flat((0.5, 0.5, 0.5), 0.4)}

if __name__ == '__main__':
    kind = sys.argv[1].removeprefix('way-'); ashore = kind.startswith('laid')  # laidpilothouse, laidcuddy: the same boats without a buoy, laid up on land by src/scenery/close.js
    if ashore: Boat.moored = lambda *a, **k: None; kind = kind[4:]
    if UNDERWAY: Boat.moored = Boat.fender = lambda *a, **k: None
    m = KINDS[kind](); LONG = m.L; o = m.done(looks()); o.name = f'laid{kind}' if ashore else f'way-{kind}' if UNDERWAY else o.name;
    if UNDERWAY: print('rig', __import__('json').dumps({'long': LONG, 'masts': getattr(m, 'rig', [])})); print(kind, 'triangles', sum(len(p.vertices) - 2 for p in o.data.polygons))
    if 'look' in sys.argv:
        l = max(LONG, 6 if kind != 'sloop' else 9.8); bpy.ops.mesh.primitive_plane_add(size=0.01)
        for n, eye, to, lens in (('a', (l * 1.25, l * 0.95, l * 0.42), (LONG / 2 + 0.4, 0, 0.7), 38), ('b', (-l * 0.65, -l * 0.95, l * 0.5), (LONG / 2, 0, 0.6), 38)): picture(o, f'/tmp/s/{o.name}_{n}.png', eye, to, lens, 900, 560, 8)
    else:
        bake(o, int(os.environ.get('SIZE', 2048)))
        if ashore or kind == 'drawnpunt': sys.exit()  # it stands where src/scenery/close.js puts it, her stern at 0
        o.matrix_world = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation((-LONG / 2, 0, 0)); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
