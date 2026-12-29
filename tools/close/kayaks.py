# Four plastic kayaks of about 2000, as paddled off the campsite beach: a Riot Tekno (orange, 2.06 m), a Dagger Charleston 15 (yellow, 4.55 m), a Perception
# Freedom (white, 4.00 m, one sits on top of it) and a Perception Dancer (blue, 3.53 m). Lengths, beams and outlines are the makers' and are measured off their catalogue
# pictures; the shape between those lines is judged. x from the stern to the bow, y to port, the keel at 0. Sources and what is judged: docs/kayakers.md.
#   python tools/close/kayaks.py tekno look | python tools/close/kayaks.py tekno | python tools/close/kayaks.py fit   (needs /tmp/fonts/damion.ttf, see the docs)
import json
from vessel import *
from scipy.interpolate import PchipInterpolator
BRUSH, SERIF = os.environ.get('BRUSH', '/tmp/fonts/damion.ttf'), '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
line = lambda *p: PchipInterpolator(*zip(*p))
bell = lambda v, at, wide: math.exp(-((v - at) / wide) ** 2)
def pit(x, y, x0, x1, half, deep, s=0.06, t=0.035): return deep * soft(x, x0, x0 + s) * soft(-x, -x1, -x1 + s) * soft(-abs(y), -half, -half + t)

class Kayak(Vessel):
    def __init__(self, name, long, half, keel, seam, deck, low=2.4, high=2.0, add=None, notch=None, stations=110, across=15):
        super().__init__(name); self.long = long; self.half, self.keel, self.seam, self.crown = (line(*q) for q in (half, keel, seam, deck)); f = lambda v: v if callable(v) else lambda x: v
        self.low, self.high, self.add, self.notch, self.stations, self.across = f(low), f(high), add or (lambda x, y: 0.0), notch or (lambda x, y: 0.0), stations, across
    def top(self, x, y):  # the deck's height
        b = max(float(self.half(x)), 1e-3); s, c = float(self.seam(x)), float(self.crown(x)); return s + (c - s) * max(0.0, 1 - min(1, abs(y) / b) ** self.high(x)) ** (1 / self.high(x)) + self.add(x, y)
    def skin(self, mat='shell', round=0.02):
        n, xs = self.across, [self.long * (0.65 * t + 0.35 * (0.5 - 0.5 * math.cos(math.pi * t))) for t in np.linspace(0, 1, self.stations)]; rows, decks = [], []
        for i, x in enumerate(xs):
            b, k, s = (float(q(x)) for q in (self.half, self.keel, self.seam)); e, h = self.low(x), []
            for a in np.linspace(0, math.pi / 2, n): y, z = b * math.sin(a) ** (2 / e), s - (s - k) * math.cos(a) ** (2 / e); h.append((x, y, z))
            d = [(x, b * math.cos(a) ** (2 / max(2, self.high(x))), 0) for a in np.linspace(0, math.pi / 2, self.over)]; d = [(x, y, self.top(x, y) if j else s) for j, (_, y, _z) in enumerate(d)]
            f = lambda q: (q[0] + self.notch(q[0], abs(q[1])), q[1], q[2]); g = lambda q: f((q[0], -q[1], q[2]))
            rows.append([g(q) for q in h[::-1]] + [f(q) for q in h[1:]]); decks.append([f(q) for q in d] + [g(q) for q in d[-2::-1]])
        for rs, last in ((rows, 0), (rows, -1), (decks, 0), (decks, -1)):  # each end closed by a rounded nose
            r = rs[last]; o = -1 if last == 0 else 1; m = lambda q: (float(self.seam(xs[last])) if q[2] is None else q[2]); mid = float(self.seam(xs[last])); cap = [[(q[0] + o * round * w, q[1] * (1 - 0.25 * w * w), mid + (q[2] - mid) * u) for q in r] for u, w in ((0.92, 0.45), (0.7, 0.8), (0.35, 0.97), (0.0, 1.0))]
            rs[:] = cap[::-1] + rs if last == 0 else rs + cap
        self.sheet(rows, mat); self.sheet(decks, mat); self.deck_ = self.parts[-1]
    def sits(self, kilos):  # how deep she floats with that aboard, m above the keel
        from scipy.optimize import brentq
        def litres(t):
            v = 0
            for x in np.linspace(0, self.long, 60):
                k, s_, b, e = float(self.keel(x)), float(self.seam(x)), float(self.half(x)), self.low(x); z = np.linspace(k, max(k, min(t, s_)), 20); v += 2 * np.trapezoid(b * (1 - np.clip((s_ - z) / max(s_ - k, 1e-3), 0, 1) ** e) ** (1 / e), z) + (2 * b * (t - s_) if t > s_ else 0)
            return v * self.long / 60 * 1000
        return brentq(lambda t: litres(t) * 1.025 - kilos, 0.01, 0.35)
    over = 15
    def seat_(self, x0, x1, half, rise=0.03, lip=0.022, point=0.0, back=1.9, front=2.0, inside='inside', rim='shell', floor=0.05, tilt=0.0):  # the cockpit: cuts its hole, raises the coaming, sinks the tub. point: how far it narrows forward
        cx, a = (x0 + x1) / 2, (x1 - x0) / 2
        def wide(x): u = (x - cx) / a; e = back if u < 0 else front; return half * max(0, 1 - abs(u) ** e) ** (1 / e) * (1 - point * max(0, u + 0.35))
        us = [math.cos(t) for t in np.linspace(math.pi, 0, 26)]; ring = [(cx + a * u, wide(cx + a * u)) for u in us]; ring = ring + [(x, -y) for x, y in ring[-2:0:-1]]
        inside_ = lambda v: abs(v[1]) - wide(v[0]) if abs(v[0] - cx) < a else abs(v[0] - cx) - a + abs(v[1])
        self.cut('shell', inside_, only=[self.deck_], into='gone', where=lambda c: inside_(c) < 0); me = self.deck_; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index == self.mats['gone']], context='FACES'); bm.to_mesh(me); bm.free()
        z = [self.top(x, y) for x, y in ring]; N = len(ring); z = [0.25 * z[i - 1] + 0.5 * z[i] + 0.25 * z[(i + 1) % N] for i in range(N)]; self.ring = [(x, y, h + rise + tilt * (x - cx)) for (x, y), h in zip(ring, z)]
        nrm = []
        for i in range(N): d = V((ring[(i + 1) % N][0] - ring[i - 1][0], ring[(i + 1) % N][1] - ring[i - 1][1], 0)).normalized(); nrm.append(V((-d.y, d.x, 0)))
        if nrm[N // 4].y < 0: nrm = [-n for n in nrm]
        loop = lambda q: q + q[:1]; at = lambda out, up: loop([V((x, y, h + rise * 0 + up)) + n * out for (x, y, h), n in zip(self.ring, nrm)])
        base = loop([V((x, y, 0)) + n * 0.012 + V((0, 0, self.top(*(V((x, y, 0)) + n * 0.012).xy) - 0.004)) for (x, y, h), n in zip(self.ring, nrm)])
        self.sheet([base, at(0.004, -0.008), at(lip, -0.007), at(lip + 0.004, 0.0), at(lip, 0.006), at(0.0, 0.006), at(-0.004, 0.0), at(-0.004, -rise - 0.02)], rim)
        def tub(grow, down): return loop([V((cx + (x - cx) * grow, max(-1, min(1, y * grow / (0.9 * float(self.half(x))))) * 0.9 * float(self.half(x)), max(h - down, float(self.keel(x)) + floor * (0.6 + 0.4)))) for x, y, h in self.ring])
        self.sheet([at(-0.004, -rise - 0.02), tub(1.03, rise + 0.05), tub(1.1, 0.13), tub(1.04, 0.2), tub(0.86, 0.28), tub(0.4, 0.4), tub(0.001, 0.4)], inside); self.cx = cx
    def seatpad(self, x, w, z, back=0.2, lean=0.12, long=0.34, mat='web'):  # what is seen of the seat: a pan and a back band
        self.sheet([[(x + long * v, w * u, z + 0.05 * u ** 4 + 0.03 * v * v) for u in np.linspace(-1, 1, 11)] for v in np.linspace(0, 1, 7)], mat, 0.02)
        self.sheet([[(x - 0.02 - lean * v + 0.09 * u * u, w * u, z + 0.05 + back * v) for u in np.linspace(-1, 1, 13)] for v in np.linspace(0, 1, 6)], mat, 0.03)
    def lie(self, pts, up=0.004): return [(x, y, self.top(x, y) + up) for x, y in pts]  # points on the deck
    def cord(self, *pts, r=0.0035, mat='black', up=0.006):
        for a, b in zip(pts, pts[1:]):
            n = max(2, int(math.dist(a, b) / 0.03)); q = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for t in np.linspace(0, 1, n + 1)]; h = [self.top(*p) + up for p in q]
            for _ in range(20): h = [h[0]] + [max(self.top(*q[i]) + up, (h[i - 1] + h[i + 1]) / 2) for i in range(1, n)] + [h[-1]]  # pulled tight over the crown
            self.tube([(*p, z) for p, z in zip(q, h)], r, mat, 6)
    def normal(self, x, y, d=0.02): return V((self.top(x - d, y) - self.top(x + d, y), self.top(x, y - d) - self.top(x, y + d), 2 * d)).normalized()
    def knob(self, x, y, r=0.012, mat='black'): self.turned([(0, r * 1.2), (0.004, r * 1.2), (0.007, r * 0.8), (0.014, r * 0.7), (0.016, 0.001)], (x, y, self.top(x, y)), self.normal(x, y), mat, 10)
    def hatch(self, x, rx, ry, lid='lid', high=0.026):
        z = max(self.top(x + a * rx, b * ry) for a in (-1, 0, 1) for b in (-0.5, 0, 0.5)); tilt = (self.top(x + rx, 0) - self.top(x - rx, 0)) / (2 * rx); n = V((-tilt, 0, 1)).normalized(); c = V((x, 0, (self.top(x + rx, 0) + self.top(x - rx, 0)) / 2 - 0.012)); f = V((1, 0, tilt)).normalized(); s = V((0, 1, 0)); N = 40
        ring = lambda k, h: [c + f * math.cos(a) * rx * k + s * math.sin(a) * ry * k + n * h for a in np.linspace(0, 2 * math.pi, N + 1)]
        self.sheet([ring(0.98, -0.045), ring(1.0, 0.0), ring(1.02, high * 0.7), ring(0.99, high), ring(0.86, high * 1.1), ring(0.82, high * 0.8)], 'black'); self.sheet([ring(0.83, high * 0.75), ring(0.8, high * 1.02), ring(0.55, high * 1.16), ring(0.25, high * 1.22), ring(0.001, high * 1.24)], lid)
    def grip(self, x, half, out=0.03, rise=0.028, mat='black'):  # a rubber carrying handle across the deck, bolted at both ends
        z = lambda y: self.top(x, y); n = 13; p = [(x, half * u, max(z(half * u), z(0) - 0.002) + rise * (1 - u ** 6) + 0.004) for u in np.linspace(-1, 1, n)]
        for q in np.linspace(-0.012, 0.012, 3): self.tube([(a + q, b, c) for a, b, c in p], 0.0085, mat, 8)
        for u in np.linspace(-0.75, 0.75, 9): i = half * u; h = max(z(i), z(0) - 0.002) + rise * (1 - u ** 6) + 0.004; self.box((x - 0.022, x + 0.022), (i - 0.004, i + 0.004), (h - 0.01, h + 0.011), mat, 0.003)
        for s in (-1, 1): self.box((x - 0.024, x + 0.024), (s * half - 0.014, s * half + 0.014), (z(half) - 0.006, z(half) + 0.018), mat, 0.006)
    def oval(self, x, y, rx, ry, mat, up=0.0025, turn=0.0, k=1.0):  # a sticker on the deck
        c, s = math.cos(turn), math.sin(turn); p = lambda a, r: (x + (math.cos(a) * rx * c - math.sin(a) * ry * s) * r * k, y + (math.cos(a) * rx * s + math.sin(a) * ry * c) * r * k)
        self.sheet([[(*p(a, r), self.top(*p(a, r)) + up) for a in np.linspace(0, 2 * math.pi, 33)] for r in (0.001, 0.35, 0.7, 1.0)], mat)
    def press(self, first, tree, out, up=0.002):  # sets flat parts, drawn off the side at y = +-1 and facing out, on to the hull
        out = V(out)
        for me in self.parts[first:]:
            for v in me.vertices:
                flat = V((v.co.x, 0, v.co.z)); hit = tree.ray_cast(flat + out * 1.5, -out)[0]
                if hit: v.co = hit + out * ((abs(v.co.y) - 1) * 0.35 + up)
            me.update()
    def toggle(self, x, way, z):  # a carrying toggle: cord through the end and a bar
        self.tube([(x, 0, z), (x + way * 0.035, 0.004, z + 0.028), (x + way * 0.07, 0, z + 0.006)], 0.0045, 'black', 6); self.tube([(x + way * 0.072, -0.05, z), (x + way * 0.075, 0, z + 0.006), (x + way * 0.072, 0.05, z)], 0.0115, 'black', 8)

def poly(col, chalk=0.18, scuff=0.35, pale=(0.62, 0.61, 0.58)):  # moulded polythene: faded a little, scuffed white along the bottom, fine scratches lengthwise
    def f(p):
        d = p.ramp(p.noise(2.2, 6, 0.65), 0.4, 0.78); c = p.mix(p.m('MULTIPLY', d, chalk), col, tuple(min(1, v * 0.8 + 0.12) for v in col)); low = p.ramp(p.sep[2], 0.17, 0.03)
        s = p.m('MULTIPLY', p.ramp(p.noise(34, 6, 0.75, (0.1, 1, 1)), 0.56, 0.72), p.lerp(low, 0.07, scuff)); c = p.mix(s, c, tuple(0.5 * (a + b) for a, b in zip(col, pale))); g = p.m('MULTIPLY', p.ramp(p.nook(0.04), 0.3, 0.7), 0.45); c = p.mix(g, c, tuple(v * 0.35 for v in col))
        return c, p.m('ADD', p.lerp(d, 0.26, 0.4), p.m('MULTIPLY', s, 0.25)), 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(7, 3), 0.0012), p.m('MULTIPLY', s, -0.0003))
    return f
flat = lambda col, r=0.4: lambda p: (col, r, 0.0, 0.0)
dark = lambda col: lambda p: (tuple(v * 0.45 for v in col), 0.6, 0.0, 0.0)
import looks as L
def dress(m, col, **more): return m.done({k: v for k, v in {'shell': poly(col), 'inside': dark(col), 'black': L.dullblack, 'web': L.webbing, 'lid': poly((0.27, 0.29, 0.31), 0.3, 0.1), 'white': flat((0.8, 0.8, 0.78)), 'ink': flat((0.02, 0.02, 0.022)), 'gone': flat((1, 0, 1)), 'rope': L.twine((0.4, 0.38, 0.3), (0.62, 0.6, 0.52)), 'steel': L.steel, **more}.items() if k in m.mats})

def tekno():
    H = [(0, .12), (.069, .142), (.137, .167), (.206, .187), (.275, .204), (.412, .232), (.549, .255), (.687, .28), (.824, .297), (1.0, .306), (1.1, .306), (1.236, .30), (1.373, .286), (1.51, .263), (1.58, .2545), (1.648, .2415), (1.717, .225), (1.785, .204), (1.85, .1785), (1.92, .152), (1.99, .1225), (2.06, .0925)]
    keel = [(0, .128), (.137, .075), (.275, .042), (.412, .022), (.549, .013), (.687, .005), (.824, 0), (1.0, 0), (1.1, .003), (1.236, .012), (1.373, .022), (1.511, .034), (1.648, .05), (1.785, .077), (1.923, .121), (1.99, .161), (2.06, .205)]
    seam = [(0, .136), (.3, .11), (.55, .13), (.9, .16), (1.2, .17), (1.45, .15), (1.65, .14), (1.8, .155), (1.95, .195), (2.06, .222)]
    deck = [(0, .147), (.137, .152), (.275, .165), (.40, .19), (.5, .225), (.6, .245), (.8, .262), (1.0, .285), (1.2, .312), (1.36, .322), (1.47, .30), (1.6, .238), (1.717, .208), (1.785, .208), (1.923, .228), (2.06, .238)]
    def add(x, y): a = abs(y); return 0.035 * bell(x, 1.36, .2) * bell(a, .19, .06) + 0.02 * bell(x, .62, .16) * bell(a, .18, .05) - 0.022 * bell(x, 1.72, .14) * bell(a, 0.0, .07) - 0.012 * bell(x, 1.75, .16) * bell(a, .15, .035) - 0.012 * bell(x, .3, .2) * bell(a, .13, .03)  # the knee bulges, and the hollows by them
    def notch(x, a): return -soft(x, 1.72, 2.06) * 0.075 * max(0, 1 - a / .06) + soft(-x, -.3, 0) * 0.05 * max(0, 1 - a / .085) - soft(x, 1.85, 2.06) * 0.25 * max(0, a - .06) + soft(-x, -.2, 0) * .18 * max(0, a - .085)
    m = Kayak('kayak-tekno', 2.06, H, keel, seam, deck, low=lambda x: 3.4, high=lambda x: 2.6, add=add, notch=notch, stations=120, across=16); m.over = 20; m.skin(round=0.012)
    m.seat_(.675, 1.415, .222, rise=.03, point=.32, back=2.4, front=1.7); m.seatpad(.86, .17, .07, .17, .1)
    m.grip(.47, .055); m.grip(1.63, .055)
    m.oval(.34, 0, .055, .062, 'white'); m.oval(.34, 0, .049, .056, 'print', .0035); tree = m.wall()
    m.oval(1.535, 0, .036, .105, 'print'); m.oval(1.535, 0, .032, .1, 'white', .0035); n = len(m.parts); m.words('RIOT', (1.548, 0, 1), (0, 1, 0), (-1, 0, 0), .034, 'sage', SERIF, 1.0)
    for me in m.parts[n:]:
        for v in me.vertices: v.co = (v.co.x, v.co.y, m.top(v.co.x, v.co.y) + .0025 + (v.co.z - 1) * 0.35)
        me.update()
    for s in (-1, 1):  # the maker's R with a flourish under it, dark in a pale outline
        def badge(mat, fat, up):
            n = len(m.parts); c = 1.315; X = (-s, 0, 0); m.words('R', (c, s, .185), X, (0, 0, 1), .078, mat, SERIF, 1.0); cu = m.parts[n:]
            if fat:
                for me in cu:
                    bm = bmesh.new(); bm.from_mesh(me); q = [v.co.copy() for v in bm.verts]; bm.free(); mid = V((c, 0, .224))
                    for v in me.vertices: d = V((v.co.x - mid.x, 0, v.co.z - mid.z)); v.co += V((d.x * fat * 14, 0, d.z * fat * 7))
            for path, w in (([(-.045, -.016), (-.03, -.002), (0, .004), (.025, .002), (.05, .004)], (.002, .008, .006, .004, .001)), ([(-.045, -.016), (-.042, -.028), (-.025, -.033)], (.006, .006, .002)), ([(.012, -.008), (.05, -.006), (.082, .006), (.09, .02), (.075, .03), (.055, .033)], (.001, .003, .005, .006, .004, .001))):
                t = np.linspace(0, 1, len(path)); u = np.linspace(0, 1, 16); px, pz = (PchipInterpolator(t, [p[k] for p in path])(u) for k in (0, 1)); ww = np.interp(u, t, w) + fat; tx, tz = np.gradient(px), np.gradient(pz); l = np.hypot(tx, tz)
                m.sheet([[(c - s * (px[i] - tz[i] / l[i] * ww[i] * g), s * 1.001, .178 + pz[i] + tx[i] / l[i] * ww[i] * g) for g in (-1, 1)] for i in range(16)], mat)
            m.press(n, tree, (0, s, 0), up)
        badge('white', .0035, .0015); badge('badge', 0.0, .0032)
        for x in (.755, 1.145): hit = tree.ray_cast(V((x, s, .075)), V((0, -s, 0))); m.turned([(0, .008), (.004, .0075), (.005, .003)], hit[0], hit[1] if hit[1].y * s > 0 else -hit[1], 'steel', 10)
    m.tube([(1.955, -.02, m.top(1.93, .02) + .002), (1.965, 0, m.top(1.93, 0) + .014), (1.955, .02, m.top(1.93, .02) + .002)], .005, 'black', 6); m.tube([(.09, -.03, m.top(.09, .03)), (.085, 0, m.top(.09, 0) + .02), (.09, .03, m.top(.09, .03))], .005, 'black', 6)
    return m, (0.85, 0.2, 0.045), dict(print=flat((.05, .055, .07)), sage=flat((.12, .2, .15)), badge=flat((.045, .03, .025)))

def charleston():
    k = 0.315 / 0.293; H = [(x, b / 2 * k) for x, b in ((0, .05), (.15, .123), (.30, .177), (.455, .239), (.607, .293), (.758, .347), (.91, .409), (1.06, .463), (1.21, .501), (1.365, .54), (1.52, .563), (1.67, .578), (1.82, .586), (2.05, .586), (2.275, .578), (2.43, .563), (2.58, .545), (2.73, .517), (2.88, .49), (3.03, .463), (3.185, .432), (3.34, .386), (3.49, .347), (3.64, .308), (3.79, .262), (3.94, .216), (4.095, .17), (4.25, .131), (4.40, .093), (4.55, .045))]
    keel = [(0, .06), (.4, .045), (1.0, .02), (1.9, 0), (2.4, 0), (3.2, .02), (3.6, .034), (3.94, .055), (4.1, .08), (4.25, .13), (4.4, .195), (4.55, .275)]
    seam = [(0, .2), (.8, .185), (1.8, .18), (2.4, .195), (3.2, .21), (3.8, .235), (4.2, .265), (4.55, .305)]; deck = [(0, .245), (.5, .25), (1.1, .245), (1.6, .255), (1.85, .27), (2.3, .325), (2.62, .36), (2.85, .355), (3.2, .335), (3.5, .30), (3.8, .305), (4.2, .32), (4.55, .335)]
    m = Kayak('kayak-charleston', 4.55, H, keel, seam, deck, low=lambda x: 2.7 - .8 * soft(abs(x - 2.2), 1.2, 2.3), high=lambda x: 1.35 + .5 * soft(-x, -2.6, -1.7), add=lambda x, y: -.012 * bell(x, 1.16, .33) * bell(y, 0, .2) - .012 * bell(x, 3.56, .22) * bell(y, 0, .15), stations=120); m.skin(round=0.018)
    m.seat_(1.76, 2.72, .222, rise=.03, point=.22, back=2.6, front=1.8, tilt=-.02); m.seatpad(1.93, .185, .06, .28, .06)
    m.hatch(1.16, .235, .165); m.hatch(3.56, .145, .145)
    e = lambda x, f=.8: float(m.half(x)) * f
    a, b, c, d = 2.80, 3.0, 3.16, 3.32; g = [(a, e(a)), (a + .12, 0), (b, e(b)), (c, 0), (d, e(d))]
    for s in (-1, 1): m.cord(*[(x, s * y) for x, y in ((a, e(a)), (c, -e(c) * .82), (d, e(d)))]); [m.knob(x, s * y) for x, y in ((a, e(a)), (c, e(c) * .82), (d, e(d)))]
    m.cord((a, e(a)), (a + .05, 0), (a, -e(a))); m.cord((d, e(d)), (d, -e(d)))
    r, q = 1.44, 1.70; m.cord((r, e(r)), (q, -e(q))); m.cord((r, -e(r)), (q, e(q)))
    for s in (-1, 1): m.knob(r, s * e(r)); m.knob(q, s * e(q))
    m.cord((2.2, -e(2.2, .9)), (1.9, -e(1.9, .9)), (1.6, -e(1.6, .85)), (1.2, -e(1.2, .85)), (.75, -.09), (.62, -.02), r=.003)  # the skeg's cord, by the right hand
    for x, f in ((1.9, .9), (1.6, .85), (1.2, .85)): m.knob(x, -e(x, f), .014)
    y = -e(2.2, .9); z = m.top(2.2, y); m.box((2.17, 2.23), (y - .012, y + .012), (z - .004, z + .02), 'black', .004)
    m.box((.42, .74), (-.004, .004), (-.035, .06), 'black', .003)  # the skeg, a hand's breadth down
    for s in (-1, 1): tree = m.wall(); n = len(m.parts); m.title([('Dagger', 0, 1)], (2.6, s, .215), (-s, 0, 0), (0, 0, 1), .046, 'white', SERIF, .24); m.press(n, tree, (0, s, 0)); m.oval(2.93, s * e(2.93, .9), .026, .016, 'white')
    for h, w, t, mat, up in ((.17, .05, 0, 'ink', .002), (.155, .042, 0, 'white', .003), (.1, .02, 0, 'shell', .004)): n = 18; m.sheet([[(3.98 + h * u, w * g * (1 - abs(u) ** 1.6), m.top(3.98 + h * u, w * g * (1 - abs(u) ** 1.6)) + up) for g in (-1, 0, 1)] for u in np.linspace(-.99, .99, n)], mat)
    m.toggle(4.51, 1, m.top(4.5, 0)); m.toggle(.03, -1, m.top(.05, 0)); return m, (0.93, 0.36, 0.012), {}

def freedom():
    k = 0.39 / 0.3795; H = [(x, b / 2 * k) for x, b in ((0, .03), (.13, .146), (.27, .234), (.4, .321), (.53, .409), (.67, .496), (.8, .555), (.93, .609), (1.07, .657), (1.2, .69), (1.33, .72), (1.47, .745), (1.6, .757), (1.73, .759), (2.0, .748), (2.27, .73), (2.4, .701), (2.53, .672), (2.67, .642), (2.8, .599), (2.93, .565), (3.07, .526), (3.2, .467), (3.33, .409), (3.47, .35), (3.6, .277), (3.73, .204), (3.87, .117), (4.0, .035))]
    keel = [(0, .1), (.15, .057), (.6, .035), (1.2, .012), (1.7, 0), (2.5, 0), (3.2, .03), (3.47, .057), (3.6, .086), (3.73, .135), (3.87, .205), (4.0, .30)]; seam = [(0, .305), (.6, .285), (1.6, .27), (2.4, .28), (3.2, .315), (3.7, .345), (4.0, .365)]; deck = [(0, .33), (.6, .315), (1.6, .295), (2.4, .305), (3.2, .345), (3.7, .372), (4.0, .385)]
    def add(x, y):
        z = -pit(x, y, 1.36, 1.86, .235, .15, .1, .05) - pit(x, y, 1.78, 2.86, .25, .125, .12, .05) * (1 - .8 * soft(-abs(y), -.075, -.045) * soft(-x, -2.75, -2.5) * soft(x, 1.86, 1.98)) - pit(x, y, .62, 1.26, .2 * min(1, float(H_(x)) / .3), .085, .1, .045)
        z += .02 * sum(soft(-abs(x - 2.28 - .13 * i), -.03, -.012) for i in range(5)) * soft(abs(y), .1, .13) * soft(-abs(y), -.21, -.18)
        return z - .01 * soft(-abs(math.hypot((x - 3.08) / 1.35, y) - .1), -.018, -.005) + .007 * soft(-abs(abs(y) - float(H_(x)) * .9), -.022, -.008) * soft(float(H_(x)), .1, .2)  # an oval pressed in the foredeck; a raised line round the edge
    H_ = line(*H); m = Kayak('kayak-freedom', 4.0, H, keel, seam, deck, low=lambda x: 2.5 - .6 * soft(abs(x - 1.9), 1.0, 2.0), high=2.6, add=add, stations=170); m.over = 34; m.skin(round=0.016)
    m.tube([(x, y * s, float(m.seam(x)) + .001) for s, xs in ((1, np.linspace(.02, 3.98, 80)), (-1, np.linspace(3.98, .02, 80))) for x, y in ((x, float(H_(x)) + .004) for x in xs)], .011, 'shell', 8)
    m.turned([(-.01, .068), (.012, .068), (.016, .062), (.016, .05), (.01, .046), (.012, .001)], (1.95, 0, m.top(1.95, 0) + .004), (0, 0, 1), 'black', 28)
    for s in (-1, 1):
        m.beam((2.2, s * .232, m.top(2.4, s * .30) - .045), (2.72, s * .222, m.top(2.4, s * .30) - .04), .016, .02, 'black'); x = 2.5; m.box((x - .012, x + .012), (s * .17 - .05, s * .17 + .05), (m.top(x, s * .17) + .02, m.top(x, s * .17) + .15), 'black', .008)
        m.tube([(1.72, s * .33, m.top(1.72, .33) + .012), (1.8, s * .3, m.top(1.8, .33) + .06), (1.98, s * .26, m.top(1.98, .33) + .075), (2.16, s * .27, m.top(2.1, .33) + .05), (2.24, s * .315, m.top(2.24, .32) + .01)], .012, 'web', 8); [m.knob(x, s * .325, .012) for x in (1.72, 2.24)]
        m.cord((1.42, s * .27), (1.2, s * .31), r=.006, mat='web', up=.02); m.knob(1.2, s * .31)
    m.seatpad(1.5, .2, m.top(1.62, 0) + .012, .24, .1, .3)
    y = .15; m.cord((.68, y * .8), (1.2, -.27)); m.cord((.68, -y * .8), (1.2, .27)); [m.knob(x, s * v) for x, v in ((.68, y * .8), (1.2, .27)) for s in (-1, 1)]
    for s in (-1, 1): tree = m.wall(); m.title([('Freedom', 0, 1)], (3.52, s, .26), (-s, 0, 0), (0, 0, 1), .056, 'ink', BRUSH, .24, (0, s, 0), tree)
    m.toggle(3.95, 1, m.top(3.94, 0)); m.toggle(.05, -1, m.top(.06, 0)); return m, (0.78, 0.79, 0.80), dict(inside=flat((.4, .4, .4)))

def dancer():
    k = 0.305 / 0.2795; H = [(x, b / 2 * k) for x, b in ((0, .035), (.12, .099), (.235, .156), (.35, .205), (.47, .248), (.59, .297), (.71, .347), (.82, .389), (.94, .424), (1.06, .467), (1.18, .495), (1.29, .523), (1.41, .543), (1.53, .557), (1.7, .559), (1.88, .555), (2.0, .545), (2.24, .509), (2.35, .481), (2.47, .446), (2.59, .403), (2.71, .354), (2.82, .311), (2.94, .269), (3.06, .219), (3.18, .177), (3.3, .14), (3.41, .09), (3.53, .035))]
    keel = [(0, .215), (.12, .18), (.235, .15), (.47, .105), (.71, .067), (.94, .04), (1.18, .02), (1.41, .006), (1.65, 0), (2.0, 0), (2.24, .006), (2.47, .02), (2.71, .047), (2.94, .08), (3.06, .1), (3.18, .121), (3.3, .15), (3.41, .18), (3.53, .225)]
    seam = [(0, .243), (.5, .205), (1.2, .19), (1.8, .19), (2.4, .195), (3.0, .215), (3.53, .25)]; deck = [(0, .268), (.235, .262), (.6, .272), (.94, .282), (1.3, .29), (1.7, .298), (2.1, .325), (2.35, .33), (2.6, .312), (2.94, .285), (3.2, .272), (3.53, .27)]
    m = Kayak('kayak-dancer', 3.53, H, keel, seam, deck, low=2.1, high=lambda x: 1.7, add=lambda x, y: -.006 * bell(abs(y), float(H_(x)) * (.42 if x > 1.8 else .5), .012) * soft(float(H_(x)), .06, .12), stations=120, across=16); H_ = line(*H); m.over = 26; m.skin(round=0.016)
    m.seat_(1.37, 2.17, .2, rise=.03, point=.12, back=2.2, front=1.9); m.seatpad(1.53, .17, .05, .16, .07)
    for s in (-1, 1):
        for a, b, f in ((2.3, 3.36, .43), (.2, 1.24, .51)): m.sheet([[(x, s * y, m.top(x, y) + .002) for y in (float(H_(x)) * f - .0045, float(H_(x)) * f + .0045)] for x in np.linspace(a, b, 40)], 'cream')
    n = len(m.parts); m.words('Dancer', (2.36, -.215, 1), (1, .11, 0), (-.11, 1, 0), .058, 'white', BRUSH, 1.0); m.words('Dancer', (2.36, .165, 1), (-1, .11, 0), (-.11, -1, 0), .058, 'white', BRUSH, 1.0)
    for me in m.parts[n:]:
        for v in me.vertices: v.co = (v.co.x, v.co.y, m.top(v.co.x, v.co.y) + .002 + (v.co.z - 1) * 0.35)
        me.update()
    for x, w in ((3.40, 1), (.12, -1)):  # rope loops through the ends
        z = m.top(x, 0); m.tube([(x + .0 * w, -.045 * .7, z - .02), (x + .01 * w, -.034, z + .012), (x + .05 * w, -.02, z + .03), (x + .075 * w, 0, z + .026), (x + .05 * w, .02, z + .03), (x + .01 * w, .034, z + .012), (x, .045 * .7, z - .02)], .0055, 'rope', 8); m.tube([(x + .012 * w, .04 * math.cos(a), z + .012 + .008 * math.sin(a * 3)) for a in np.linspace(0, math.pi, 9)], .007, 'rope', 8)
    return m, (0.02, 0.17, 0.5), dict(cream=flat((.62, .56, .22)))

KILOS = dict(tekno=16, charleston=26, freedom=22, dancer=16)  # the makers' weights
MAKE = {f.__name__: f for f in (tekno, charleston, freedom, dancer)}
if __name__ == '__main__':
    if 'fit' in sys.argv:  # the rim each spraydeck snaps on to, and what floats, for the game
        out = {}
        for n, f in MAKE.items():
            m = f()[0]; r = getattr(m, 'ring', None); out[n] = dict(long=m.long, sits=round(m.sits(KILOS[n] + 78), 3), half=[round(float(m.half(m.long * i / 20)), 3) for i in range(21)], keel=[round(float(m.keel(m.long * i / 20)), 3) for i in range(21)], rim=[[round(v, 3) for v in p] for p in r[::2]] if r else None)
        open(os.path.join(os.path.dirname(__file__), '../../src/scenery/kayaks-fit.js'), 'w').write('// Written by tools/close/kayaks.py fit: metres; half beams and keel at twenty steps from the stern, how deep she sits with her paddler, and the cockpit rim (x, y to port, up).\nexport default ' + json.dumps(out).replace('}, ', '},\n') + ';\n'); sys.exit()
    n = sys.argv[1]; m, col, more = MAKE[n](); L_ = m.long; o = dress(m, col, **more)
    if 'look' in sys.argv:
        want = sys.argv[3:] or ['a', 'b', 'top', 'side']; k = L_ / 2.06
        for v, eye, to, lens in (('a', (L_ + .6 * k, 1.5 * k, 1.0 * k), (L_ * .5, 0, .12), 50), ('b', (-.4 * k, -1.7 * k, 1.1 * k), (L_ * .48, 0, .12), 50), ('top', (L_ / 2, .001, 3.4 * k), (L_ / 2, 0, 0), 52), ('side', (L_ / 2, 3.6 * k, .25), (L_ / 2, 0, .16), 55), ('near', (L_ * .72, 1.0, .62), (L_ * .62, .1, .2), 50)):
            if v in want: picture(o, f'/tmp/s/{n}_{v}.png', eye, to, lens, 950, 600, 12)
    else: bake(o, int(os.environ.get('SIZE', 2048)))
