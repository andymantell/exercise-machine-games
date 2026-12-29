# Sailing dinghies drawn up on the sand below St Martin's campsite, from two photographs of the beach: python dinghies.py NAME [look]. Aft is x = 0, the bow is towards x, and the
# keel's lowest point is at 0. The Laser's length, beam and 7.06 m2 sail and the small one's 3.4 by 1.2 m are the classes' own; the fittings are judged. Pure green takes the colour given in close.js.
import random
from kit import *
import looks as L
DYE = (0.0, 0.7, 0.0)
step = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (v - a) / (b - a))))

class Shell:  # a flat moulded hull: round below, a deck with a little crown and a well to sit over
    def __init__(s, long, beam, stern, side, well, blunt=2.5): s.L, s.B, s.stern, s.side, s.well, s.blunt = long, beam / 2, stern, side, well, blunt
    def half(s, x): t = x / s.L; return max(0.006, s.B * (1 - (1 - s.stern) * max(0, 1 - t / 0.45) ** 2) * max(0, 1 - max(0, (t - 0.38) / 0.62) ** s.blunt) ** 0.86)
    def rim(s, x): t = x / s.L; return s.side + 0.03 * (1 - t) ** 2 + 0.13 * t ** 3
    def keel(s, x): t = x / s.L; return 0.035 * max(0, 1 - t / 0.4) ** 2 + 0.3 * max(0, (t - 0.5) / 0.5) ** 2.6
    def pit(s, x, y): a, b, w, d = s.well; return d * step(x, a, a + 0.07) * step(-x, -b, -b + 0.12) * step(-abs(y), -w, -w + 0.06)
    def deck(s, x, y): b = s.half(x); return s.rim(x) + 0.05 * (1 - min(1, abs(y) / b) ** 2) * min(1, b / 0.3) - s.pit(x, y)
    def put(s, m):
        xs = sorted({*np.linspace(0, s.L, 90), s.well[0], s.well[0] + 0.03, s.well[0] + 0.07, s.well[1], s.well[1] - 0.05, s.well[1] - 0.12}); top, low = [], []
        ys = sorted({*np.linspace(-1, 1, 40)})
        for x in xs:
            b, r, k = s.half(x), s.rim(x), s.keel(x); top.append([(x, b * y, s.deck(x, b * y)) for y in ys])
            low.append([(x, b * math.cos(a) * (1 - 0.05 * math.sin(a) ** 4), r - (r - k) * math.sin(a) ** 0.62) for a in np.linspace(0, math.pi, 41)])
        m.sheet(top, 'deck', flip=False); m.sheet(low, 'hull', flip=False)
        m.slab([p for p in low[0]], (0.004, 0, 0), 'hull', 0)
        for q in (1, -1): m.tube([(x, q * (s.half(x) + 0.004), s.rim(x) - 0.006) for x in xs], 0.017, 'rail', 8)

def fittings(m, s, mast):  # a toe strap, the traveller, the slot for its board, a plug, rudder irons
    a, b, w, d = s.well
    m.sheet([[(x, y, s.deck(x, 0) + 0.05 + 0.03 * math.sin(math.pi * (x - a) / (b - a))) for y in (-0.03, 0, 0.03)] for x in np.linspace(a + 0.1, b - 0.15, 20)], 'strap', 0.004)
    m.tube([(0.12, -s.half(0.1) * 0.8, s.deck(0.12, 0.4) + 0.01), (0.2, 0, s.deck(0.2, 0) + 0.09), (0.12, s.half(0.1) * 0.8, s.deck(0.12, 0.4) + 0.01)], 0.005, 'cord', 6)
    x = (b + mast) / 2; m.box((x - 0.22, x + 0.22), (-0.013, 0.013), (s.deck(x, 0) - 0.02, s.deck(x, 0) + 0.006), 'cord', 0.002); m.turned([(0, 0.06), (0.012, 0.058), (0.02, 0.045)], (mast, 0, s.deck(mast, 0) - 0.004), (0, 0, 1), 'cord', 20)
    for z in (0.12, 0.24): m.box((-0.045, 0.0), (-0.012, 0.012), (z, z + 0.03), 'galv', 0.003)
    m.turned([(0, 0.02), (0.008, 0.02), (0.012, 0.012)], (0.0, 0.2, 0.09), (-1, 0, 0), 'cord', 14)

def spar(m, a, b, r0, r1, mat='galv'): a, b = V(a), V(b); m.tube([a.lerp(b, t) for t in np.linspace(0, 1, 12)], [r0 + (r1 - r0) * t for t in np.linspace(0, 1, 12)], mat, 14)

LOOKS = lambda hull, sail=None: {'deck': L.gloss((0.62, 0.6, 0.53), 0.2, 0.3, 0.15, rough=0.4), 'hull': hull, 'rail': L.gloss((0.5, 0.49, 0.45), 0.2, 0.3, 0.2, rough=0.5), 'strap': L.webbing, 'cord': L.black, 'galv': L.galv, 'sail': L.cloth((0.72, 0.72, 0.68)), 'dye': sail or L.cloth(DYE), 'line': L.twine((0.3, 0.29, 0.26), (0.5, 0.48, 0.42)), 'seam': L.cloth((0.5, 0.5, 0.48)), 'red': L.cloth((0.45, 0.02, 0.02))}

def laser(rig):
    s = Shell(4.23, 1.39, 0.76, 0.33, (0.95, 2.35, 0.2, 0.2)); m = Model('lasersail' if rig else 'laserlaid'); s.put(m); mast = 3.28; fittings(m, s, mast); z = s.deck(mast, 0)
    m.box((3.98, 4.06), (-0.02, 0.02), (s.deck(4.0, 0), s.deck(4.0, 0) + 0.03), 'cord', 0.005)
    if rig:  # her sail up and drawing gently to one side: three corners, a rounded leech, battens, a window
        foot, head = V((mast, 0, z)), V((mast - 0.42, 0, z + 5.55)); spar(m, foot, head, 0.032, 0.017); out = 0.38; luff = lambda v: foot.lerp(head, 0.125 + 0.865 * v)
        aft = V((-math.cos(out), math.sin(out), 0)); tack = foot.lerp(head, 0.12)
        def at(u, v, d=0.0):
            c = 2.72 * (1 - v) ** 0.93 + 0.1 * v + 0.16 * math.sin(math.pi * v) ** 0.8; a = out * (1 + 0.75 * v); f = V((-math.cos(a), math.sin(a), 0)); n = V((math.sin(a), math.cos(a), 0)); p = luff(v) + f * (c * u + 0.03)
            belly = 0.42 * c * u * (1 - u) ** 1.25 * (0.55 + 0.45 * math.sin(math.pi * min(1, v * 1.2 + 0.12))); wrinkle = 0.012 * math.sin(u * 26 + v * 9) * (1 - u) * (1 - v)
            return p + n * (belly + wrinkle + d) + V((0, 0, 0.13 * u * (1 - v) - 0.05 * math.sin(math.pi * u) * (1 - v) ** 6))
        m.sheet([[at(u, v) for u in np.linspace(0, 1, 34)] for v in np.linspace(0, 1, 70)], 'sail', 0.0016)
        m.tube([foot.lerp(head, t) for t in np.linspace(0.12, 0.99, 20)], [0.04 - 0.014 * t for t in np.linspace(0, 1, 20)], 'sail', 12)
        for v in (0.24, 0.46, 0.69): m.sheet([[at(u, v + w * 0.5 + (1 - u) * 0.035, 0.004 * q) for w in (-0.009, 0.009)] for u in np.linspace(0.62, 0.995, 10)], 'seam', 0.002) if (q := 1) else 0
        for v in (0.13, 0.27, 0.41, 0.55, 0.7, 0.85): m.sheet([[at(u, v + w * 0.004 + 0.02 * u, 0.0022) for w in (-0.5, 0.5)] for u in np.linspace(0.02, 0.99, 24)], 'seam', 0.0005)
        end = tack + aft * 2.76 + V((0, 0, 0.12)); spar(m, tack + aft * 0.04, end, 0.026, 0.026); a = tack + aft * 0.65 + V((0, 0, 0.02)); m.tube([foot + V((-0.04, 0, 0.14)), a], 0.006, 'line', 6)
        path = [end.lerp(tack, 0.12), V((0.2, 0.1, s.deck(0.2, 0) + 0.09))]; m.tube(path, 0.005, 'line', 6); m.tube([end.lerp(tack, 0.12), end.lerp(tack, 0.5) + V((0, 0, -0.04)), V((2.2, 0.0, s.deck(2.3, 0) + 0.05)), V((1.7, 0.1, s.deck(1.7, 0) + 0.02))], 0.005, 'line', 6)
        m.tube([(4.02, 0, s.deck(4.0, 0) + 0.02), (4.35, 0.1, 0.2), (4.8, 0.05, 0.02), (5.4, 0.35, 0.012), (6.1, 0.2, 0.012)], 0.007, 'line', 6)
    else:  # mast, boom and sail rolled up together and laid along her deck, the end over the bow
        a, b = V((-0.55, -0.12, 0.47)), V((4.75, 0.2, 0.72)); spar(m, a, b, 0.03, 0.03); r = random.Random(3); n = 46; ts = np.linspace(0.06, 0.94, n)
        rows = []
        for i, t in enumerate(ts):
            c = a.lerp(b, t) + V((0, 0, 0.02)); R = 0.062 + 0.028 * math.sin(math.pi * t) + 0.007 * math.sin(i * 1.7); R *= min(1, (i + 0.4) / 2, (n - i - 0.6) / 2); rows.append([c + V((0, math.cos(g) * R * (1 + 0.1 * math.sin(3 * g + i * 0.5)), math.sin(g) * R * (0.9 + 0.1 * math.sin(2 * g + i * 0.35)))) for g in np.linspace(0, 2 * math.pi, 23)])
        m.sheet(rows, 'sail', flip=True); spar(m, (0.35, 0.16, s.deck(0.4, 0.2) + 0.04), (3.05, 0.3, s.deck(3.0, 0.3) + 0.05), 0.026, 0.026)
        for t in (0.18, 0.4, 0.62, 0.83): c = a.lerp(b, t) + V((0, 0, 0.02)); m.tube([c + V((0.01 * k, math.cos(k) * 0.086, math.sin(k) * 0.08)) for k in np.linspace(0, 13, 40)], 0.004, 'line', 5)
        m.slab([(1.0, 0.28, s.deck(1, 0.28) + 0.03), (1.95, 0.42, s.deck(1.9, 0.42) + 0.03), (1.92, 0.62, s.deck(1.9, 0.6) + 0.03), (0.98, 0.5, s.deck(1, 0.5) + 0.03)], (0, 0, 0.02), 'deck', 0.005)
    return m.done(LOOKS(L.gloss((0.6, 0.59, 0.54), 0.3, 0.3, 0.2, rough=0.35) if rig else L.gloss((0.2, 0.018, 0.012), 0.35, 0.4, 0.3, rough=0.4)))
def lasersail(): return laser(True)
def laserlaid(): return laser(False)

def furled():  # a small dinghy with its mast stepped and its bright sail wound round it and lashed, the boom laid in the well
    s = Shell(3.4, 1.2, 0.8, 0.3, (0.7, 1.95, 0.24, 0.18), 2.1); m = Model('furled'); s.put(m); mast = 2.5; fittings(m, s, mast); z = s.deck(mast, 0); foot, head = V((mast, 0, z)), V((mast - 0.36, 0.05, z + 4.75)); spar(m, foot, head, 0.027, 0.02)
    ts = np.linspace(0.07, 0.985, 110); rows = []; r = random.Random(8)
    for i, t in enumerate(ts):
        c = foot.lerp(head, t); R = (0.105 - 0.062 * t ** 0.8) * min(1, (i + 0.5) / 4, (110 - i - 0.5) / 3) * (1 - 0.3 * max(0, math.cos(t * 2 * math.pi * 6)) ** 12); w = t * 9
        rows.append([c + V((math.cos(g) * R * (1 + 0.16 * math.cos(2 * (g - w)) + 0.05 * math.sin(5 * g + 7 * t)), math.sin(g) * R * (1 + 0.16 * math.cos(2 * (g - w)) + 0.05 * math.sin(5 * g + 7 * t)), 0.012 * math.sin(g * 2 + i))) for g in np.linspace(0, 2 * math.pi, 29)])
    m.sheet(rows, 'dye', flip=True, face=lambda i, j: 'sail' if 26 <= i < 44 or 70 <= i < 78 else 'dye')
    for k in range(1, 6): c = foot.lerp(head, k / 6); R = 0.112 - 0.066 * (k / 6) ** 0.8; m.tube([c + V((math.cos(a) * R * 0.86, math.sin(a) * R * 0.86, 0.004 * a)) for a in np.linspace(0, 12.6, 36)], 0.004, 'line', 5)
    spar(m, (0.15, -0.1, s.deck(0.3, 0) + 0.05), (2.35, -0.22, s.deck(2.3, 0.2) + 0.07), 0.022, 0.022); m.tube([foot + V((-0.03, 0.02, 0.35)), V((1.75, 0.12, s.deck(1.7, 0.1) + 0.1)), V((1.2, 0.02, s.deck(1.2, 0) + 0.02)), V((0.9, 0.13, s.deck(0.9, 0.1) + 0.02))], 0.006, 'line', 6)
    return m.done(LOOKS(L.gloss((0.62, 0.42, 0.03), 0.25, 0.3, 0.2, rough=0.4)))

def board():  # a windsurfing board, or one to paddle, lying fin up out of the sand
    m = Model('board'); long, B = 3.4, 0.33; half = lambda x: B * max(0.02, (1 - (1 - 0.55) * max(0, 1 - x / long / 0.35) ** 2) * max(0, 1 - max(0, (x / long - 0.45) / 0.55) ** 2.4) ** 0.7); rock = lambda x: 0.05 + 0.13 * max(0, (x / long - 0.6) / 0.4) ** 2
    rows = [[(x, half(x) * math.cos(g), rock(x) + 0.058 * math.copysign(abs(math.sin(g)) ** 0.7, math.sin(g)) * min(1, (long - x) / 0.25 + 0.15, x / 0.05 + 0.3)) for g in np.linspace(0, 2 * math.pi, 41)] for x in np.linspace(0, long, 60)]
    m.sheet(rows, 'deck', flip=True); m.slab([(0.0, y, z) for _, y, z in rows[0][:-1]], (0.002, 0, 0), 'deck', 0)
    m.sheet([[(x, y * half(x) * 0.7, rock(x) + 0.058 * (1 - (0.7 * abs(y)) ** 2) ** 0.35 + 0.002) for y in np.linspace(-1, 1, 9)] for x in np.linspace(0.5, 2.0, 20)], 'dye', 0.003); m.box((1.72, 2.1), (-0.012, 0.012), (0.09, 0.114), 'cord', 0.002)
    for x in (0.7, 1.2):
        for q in (1, -1): m.tube([(x, q * 0.05, 0.11), (x + 0.07, q * 0.11, 0.19), (x + 0.12, q * 0.2, 0.105)], 0.016, 'cord', 8)
    m.slab([(0.1, 0, -0.0), (0.33, 0, 0.0), (0.16, 0, -0.17), (0.08, 0, -0.18)], (0, 0.012, 0), 'red', 0.003)
    return m.done(LOOKS(L.white))

ALL = {f.__name__: f for f in (lasersail, laserlaid, furled, board)}
if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = ALL[name]()
        if 'look' in sys.argv: tall = name in ('lasersail', 'furled'); picture(o, f'/tmp/s/{name}.png', (9.5, 7.5, 3.4) if tall else (6.5, 4.5, 2.6), (1.7, 0, 2.4 if tall else 0.35), 34 if tall else 50, 700, 700 if tall else 460)
        else: bake(o, int(os.environ.get('SIZE', 2048)))
