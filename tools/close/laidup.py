# More of what is laid up on the grass beside the toilet block at St Martin's campsite, from the photograph of about 2010 (P777): python laidup.py NAME [look]. Aft is x = 0, the
# bow is towards x, the ground 0. Covers are worked out as cloth: a sheet of threads that will not stretch is laid over the boat and left to fall (drape), so it sags, creases and hangs as it will.
# Paint in pure green takes the colour given where each is placed (close.js, `dye`). What lies under the covers, and every far side, is judged.
import random
from store import *

class Under:  # what a sheet falls on: a hull K off the ground, decked over, and lumps on her: (x from, x to, half width, height above the ground, how far its sides slope)
    def __init__(s, h, K, lumps=(), deck=0.03):
        s.xs, s.zs = np.linspace(-0.3, h.L + 0.3, 160), np.linspace(0, h.top(1) + K + 0.05, 70); side = [[h.at(t, v) for v in np.linspace(0, 1, 40)] for t in np.linspace(0, 0.998, 60)]; s.wide = np.zeros((160, 70)); s.rim, s.high = np.zeros(160), np.zeros(160)
        X = np.array([[p.x for p in q] for q in side]); Y = np.array([[p.y for p in q] for q in side]); Z = np.array([[p.z + K for p in q] for q in side])
        for a, x in enumerate(s.xs):
            if x < 0 or x > h.L: continue
            y, z = [np.array([np.interp(x, X[:, v], M[:, v], right=-1 if M is Y else M[-1, v]) for v in range(40)]) for M in (Y, Z)]; s.rim[a], s.high[a] = max(0, y[-1]), z[-1]; s.wide[a] = np.interp(s.zs, z, y.clip(0), left=0)
        s.L, s.lumps, s.deck = h.L, lumps, deck
    def top(s, x, y):
        w, t = np.interp(x, s.xs, s.rim), np.interp(x, s.xs, s.high); on = (abs(y) < w) & (x > 0); z = np.where(on, t + 0.018 + s.deck * (1 - (y / np.maximum(w, 1e-3)) ** 2), 0.012)
        for a, b, c, h, e in s.lumps: out = np.maximum(np.maximum(a - x, x - b), abs(y) - c).clip(0) / e; z = np.maximum(z, np.where(out < 1, h - (h - t + 0.05).clip(0) * out ** 2, 0))
        return z
    def push(s, p):  # corners that have gone in come out by the shorter way: up on to it, or sideways from under the gunwale. Returns which of them touch
        x, y, z = p.T; t = s.top(x, y); deep = t - z; up = (deep > 0) & (deep < 0.12); gun = np.interp(x, s.xs, s.high); under = (z < gun - 0.0) & (x > -0.012) & (x < s.L); a = ((x + 0.3) / (s.xs[1] - s.xs[0])).clip(0, 158.99); b = (z / (s.zs[1] - s.zs[0])).clip(0, 68.99); i, j = a.astype(int), b.astype(int); fa, fb = a - i, b - j
        w = (s.wide[i, j] * (1 - fa) + s.wide[i + 1, j] * fa) * (1 - fb) + (s.wide[i, j + 1] * (1 - fa) + s.wide[i + 1, j + 1] * fa) * fb + 0.028; w = np.where(w > 0.04, w, 0); side = under & (abs(y) < w) & ~(up & (z > gun - 0.02)); end = side & (x < 0.1) & (x + 0.012 < w - abs(y)); side &= ~end
        p[:, 1] = np.where(side, np.where(y < 0, -w, w), y); p[:, 0] = np.where(end, -0.013, x); lift = up & ~side & ~end; p[:, 2] = np.where(lift, t, np.maximum(z, 0.012)); high = (deep >= 0.12) & ~side & ~end; p[:, 2] = np.where(high, p[:, 2] + 0.05, p[:, 2]); return lift | side | end | high | (z < 0.012)
def drape(m, on, x, y, mat, cell=0.05, hem=0.0, turn=0.0, stiff=0.5, seed=1, thick=0.004, steps=300, slack=0.0, tug=()):  # a sheet over x and y laid on it from above and let hang. hem: how hard its edge is drawn in under her, as by a cord; slack: how much wider the cloth is than its place, so it creases; tug: (share along, side, how hard) where a cord pulls it down. Returns its corners by row
    if FLAT[0]: return []
    r = np.random.default_rng(seed); nx, ny = round((x[1] - x[0]) / cell), round((y[1] - y[0]) / cell); A, B = np.meshgrid(np.linspace(0, 1, nx + 1), np.linspace(0, 1, ny + 1), indexing='ij'); a, b = (A - 0.5) * (x[1] - x[0]), (B - 0.5) * (y[1] - y[0]); mx, my = sum(x) / 2, sum(y) / 2
    p = np.stack([mx + a * math.cos(turn) - b * math.sin(turn), my + a * math.sin(turn) + b * math.cos(turn), 0 * a], -1).reshape(-1, 3); p[:, 2] = max(q[3] for q in on.lumps) if on.lumps else on.high.max() + 0.05; p[:, 2] += 0.03 + r.uniform(0, 0.02, len(p)); at = np.arange(len(p)).reshape(nx + 1, ny + 1); g = 1 + slack
    pairs = []  # corners that hold to each other, sorted so that no corner comes twice in a lot
    for di, dj, k in ((1, 0, 1.0), (0, 1, 1.0), (1, 1, 0.35), (1, -1, 0.35), (2, 0, stiff * 0.3), (0, 2, stiff * 0.3)):
        P = at[:nx + 1 - di, (1 if dj < 0 else 0):(ny + 1 - dj if dj > 0 else ny + 1)]; Q = at[di:, :ny] if dj < 0 else at[di:, dj:]; Q = Q[:P.shape[0], :P.shape[1]]; I, J = np.indices(P.shape); lot = (I // di) % 2 if di else (J // dj) % 2
        for q in (0, 1): e = lot == q; u, v = P[e], Q[e]; pairs.append((u, v, np.full(len(u), cell * math.hypot(di, dj) * g), k, di + abs(dj) == 2 and 0 in (di, dj)))
    edge = np.zeros(at.shape, bool); edge[0] = edge[-1] = True; edge[:, 0] = edge[:, -1] = True; edge = edge.ravel(); old = p.copy(); wob = 1 + 0.5 * np.sin(p[:, 0] * 4.3 + seed) * np.sin(p[:, 1] * 3 + p[:, 0] * 1.7); dt = 1 / 60
    for n in range(steps):
        v = (p - old) * (0.985 if n < steps * 0.7 else 0.9); old = p.copy(); v[:, 2] -= 9.8 * dt * dt * 0.6; p = p + v.clip(-0.04, 0.04)
        if hem: p[edge, 1] -= np.sign(p[edge, 1]) * hem * 0.002 * wob[edge]; p[edge, 2] -= hem * 0.001
        for u, q, k in tug: i = at[round(u * nx), 0 if q < 0 else ny]; p[i] += np.array([0, -q * 0.004, -0.01]) * k
        for _ in range(8):
            for u, w, l, k, bend in pairs:
                d = p[w] - p[u]; s = np.sqrt((d * d).sum(1)) + 1e-9; f = (s - l) / s * 0.5 * k; f = np.where(f > 0, f if not bend else 0, f * (0.55 if not bend else 1.0)); p[u] += d * f[:, None]; p[w] -= d * f[:, None]
        hit = on.push(p); old[hit] += (p - old)[hit] * 0.7  # it drags on what it touches
    for _ in range(3):  # and the threads' own zigzag taken out
        q = p.reshape(nx + 1, ny + 1, 3); e = np.pad(q, ((1, 1), (1, 1), (0, 0)), 'reflect', reflect_type='odd'); q = q * 0.5 + (e[:-2, 1:-1] + e[2:, 1:-1] + e[1:-1, :-2] + e[1:-1, 2:]) * 0.125; p = q.reshape(-1, 3); on.push(p)
    rows = p.reshape(nx + 1, ny + 1, 3); n = np.cross(np.gradient(rows, axis=0), np.gradient(rows, axis=1)); n /= np.linalg.norm(n, axis=2, keepdims=True) + 1e-9
    for d in (0, thick): m.sheet([[tuple(map(float, w)) for w in l] for l in rows - n * d], mat, 0, flip=d > 0)
    return [[V(tuple(map(float, w))) for w in l] for l in rows]
def tied(m, rows, spots, to=0.05, mat='cord'):  # cords from the sheet's edge down and in under the boat
    if not rows: return
    for u in spots:
        for q in (0, -1): a = rows[round(u * (len(rows) - 1))][q]; b = V((a.x + 0.05, a.y * 0.45, to)); m.tube([a, a.lerp(b, 0.5) + V((0, 0, -0.04)), b], 0.006, mat, 5)

COVERS = {'cover': L.cloth(DYE), 'cord': L.black, 'white': L.white, 'galv': L.galv, 'rubber': L.rubber, 'grip': L.black, 'timber': L.timber}
def cover(name, ridge, hem, seed, drop=0.3, beam=1.55, long=4.3):  # a dinghy on its trolley under a cover drawn in with a cord, her boom under it as a ridge
    m = Model(name); K = 0.36; h = Hull(long, beam, 0.88, (0.46, 0.42, 0.58), 0.12, 0.3, 2.3, 0.55); m.at = Matrix.Translation((0, 0, K)); skin(m, h, 'white', 'white', 0.02, n=48); transom(m, h, 'white', 'white', 0.03); m.at = Matrix()
    top = h.top(0.3) + K; on = Under(h, K, [(0.12, long * 0.7, 0.03, top + ridge, 0.12), (long * 0.66, long * 0.7, 0.05, top + ridge + 0.04, 0.12)])
    rows = drape(m, on, (-0.26, long + 0.14), (-beam / 2 - drop, beam / 2 + drop), 'cover', hem=hem, seed=seed, slack=0.03, tug=[(u, q, 1) for u in (0.15, 0.4, 0.62, 0.85) for q in (-1, 1)]); tied(m, rows, (0.15, 0.4, 0.62, 0.85)); jockey(m, h, K, 1.7, long, 'galv'); return m.done(COVERS)
def cover1(): return cover('cover1', 0.16, 1.0, 3, 0.4)
def cover2(): return cover('cover2', 0.06, 1.3, 8, 0.3)
def cover3(): return cover('cover3', 0.26, 0.4, 15, 0.5)

def tarped():  # a cabin boat on a two-wheeled trailer, a big blue tarpaulin thrown over her and hanging in points (P777, the left end of the row)
    m = Model('tarped'); K = 0.5; h = Hull(4.7, 1.9, 0.9, (0.75, 0.72, 0.95), 0.15, 0.5, 2.3, 0.6); m.at = Matrix.Translation((0, 0, K)); skin(m, h, 'navy', 'white', 0.03, n=50); transom(m, h, 'navy', 'white', 0.04); m.at = Matrix(); top = h.top(0.4) + K
    on = Under(h, K, [(1.7, 3.3, 0.6, top + 0.42, 0.14), (0.1, 1.8, 0.04, top + 0.36, 0.14)])
    rows = drape(m, on, (-0.45, 4.8), (-1.75, 1.75), 'cover', 0.06, 0.1, 0.06, seed=4, slack=0.04, tug=[(0.3, 1, 3), (0.3, -1, 3), (0.75, 1, 3), (0.8, -1, 2)]); tied(m, rows, (0.1, 0.3, 0.55, 0.8)); light_trailer(m, h, K); return m.done({**COVERS, 'navy': L.gloss((0.02, 0.03, 0.12), 0.3, 0.3, 0.3), 'mud': L.rubber, 'roller': L.black, 'lamp': L.gloss((0.4, 0.02, 0.02), 0.1, 0.1, 0.1), 'blue': L.galv, 'rust': L.rust, 'strap': L.black, 'red': L.gloss((0.4, 0.02, 0.02), 0.1, 0.1, 0.1)})

def netted():  # the biggest, against the hedge: a grey-white hull with pale green netting over all that is in her
    m = Model('netted'); K = 0.62; h = Hull(5.6, 2.1, 0.88, (0.85, 0.82, 1.1), 0.2, 0.6, 2.3, 0.6); m.at = Matrix.Translation((0, 0, K)); skin(m, h, 'pale', 'white', 0.03, n=50); transom(m, h, 'pale', 'white', 0.04); m.at = Matrix(); top = h.top(0.4) + K
    on = Under(h, K, [(2.4, 3.3, 0.5, top + 0.55, 0.25), (0.7, 1.2, 0.35, top + 0.3, 0.25), (3.3, 4.9, 0.05, top + 0.25, 0.2)])
    rows = drape(m, on, (-0.3, 5.75), (-1.5, 1.5), 'net', 0.065, 0.8, 0.0, seed=6, slack=0.05, tug=[(u, q, 1) for u in (0.2, 0.5, 0.8) for q in (-1, 1)]); tied(m, rows, (0.2, 0.5, 0.8), 0.3)
    for x in (0.9, 3.4): m.beam((x, -0.75, 0.2), (x, 0.75, 0.2), 0.22, 0.4, 'timber'); m.beam((x, -0.6, 0.48), (x, 0.6, 0.48), 0.16, 0.14, 'timber')
    return m.done({**COVERS, 'pale': L.gloss((0.5, 0.52, 0.52), 0.5, 0.3, 0.3), 'net': L.cloth((0.16, 0.36, 0.27))})

class Chine:  # a flat-floored dinghy of plywood: half breadth and height of the gunwale, the chine and the keel along her
    def __init__(s, long, beam): s.L, s.B = long, beam / 2
    def lines(s, t):
        g = s.B * (1 - 0.2 * max(0, 1 - t / 0.5) ** 2) * max(0.0, 1 - max(0, (t - 0.42) / 0.58) ** 2.4); c = g * 0.8 * max(0, 1 - max(0, (t - 0.5) / 0.5) ** 2.2); H = 0.5 + 0.05 * (1 - t) ** 2 + 0.2 * max(0, (t - 0.35) / 0.65) ** 2; k = 0.03 * (1 - t) + 0.3 * max(0, (t - 0.55) / 0.45) ** 2.2; ck = k + 0.12 + 0.12 * max(0, (t - 0.5) / 0.5) ** 1.5; return (t * s.L, 0.008, k), (t * (s.L + 0.05), max(0.01, c), min(ck, H - 0.02)), (t * (s.L + 0.14), max(0.012, g), H)
def bluedinghy():  # light blue, white along the gunwale and inside, on her keel on the grass
    m = Model('bluedinghy'); h = Chine(4.0, 1.55); ts = np.linspace(0, 1, 46); dig = 0.06; m.at = Matrix.Translation((0, 0, -0.04)) @ Matrix.Rotation(0.13, 4, 'X')
    for q in (1, -1):
        for k in (0, 1): m.sheet([[(lambda a, b: (a[0] + (b[0] - a[0]) * u, q * (a[1] + (b[1] - a[1]) * u + 0.018 * math.sin(math.pi * u) * k), a[2] + (b[2] - a[2]) * u))(h.lines(t)[k], h.lines(t)[k + 1]) for u in np.linspace(0, 1, 6)] for t in ts], 'dye', 0.012, flip=q > 0); m.sheet([[(lambda a, b: (a[0] * 0.985 + 0.02, q * max(0, a[1] + (b[1] - a[1]) * u - 0.02), a[2] + (b[2] - a[2]) * u + (0.016 if k == 0 else 0)))(h.lines(t)[k], h.lines(t)[k + 1]) for u in np.linspace(0, 1, 6)] for t in ts], 'white', 0, flip=q < 0)
        g = [h.lines(t)[2] for t in ts]; m.sheet([[(p[0] - 0.01, q * (p[1] + a), p[2] + b) for a, b in ((-0.035, -0.012), (0.03, -0.012), (0.034, 0.004), (0.03, 0.018), (-0.035, 0.018), (-0.035, -0.012))] for p in g], 'white', 0.0, flip=q > 0)
    a, b, c = h.lines(0); m.slab([(0, -c[1], c[2]), (0, -b[1], b[2]), (0, 0, a[2]), (0, b[1], b[2]), (0, c[1], c[2])], (0.022, 0, 0), 'dye', 0.003)
    for t0, t1, z in ((0.03, 0.12, 0.36), (0.36, 0.44, 0.34), (0.62, 0.7, 0.38)): half = lambda t: h.lines(t)[2][1] * 0.9; m.slab([(t0 * 4, -half(t0), z), (t1 * 4.02, -half(t1), z), (t1 * 4.02, half(t1), z), (t0 * 4, half(t0), z)], (0, 0, 0.02), 'white', 0.004)
    m.beam((1.0, 0, 0.09), (1.9, 0, 0.09), 0.09, 0.2, 'white')
    return m.done({'dye': L.gloss(DYE, 0.3, 0.15, 0.2, (0.45, 0.45, 0.42), 0.3), 'white': L.white})

def keelup():  # a dinghy lying keel up: her sheer runs down to a pointed bow, she stands on that and her stern's corners, with a long keel and bilge strips
    m = Model('keelup'); h = Hull(3.9, 1.5, 0.84, (0.5, 0.42, 0.74), 0.17, 0.55, 2.0, 0.62); K = 0.8; m.at = Matrix.Translation((0, 0, K)) @ Matrix.Rotation(math.pi, 4, 'X') @ Matrix.Rotation(0.03, 4, 'Y')
    skin(m, h, 'paint', 'inside', 0.02, strakes=0, n=60); transom(m, h, 'paint', 'inside', 0.03)
    for q in (1, -1):
        rail(m, h, 0.02, 'rail', q, dz=-0.004, out=0.014)
        for v in (0.3, 0.5): m.tube([off(h.at(t, v, 0.01), q) for t in np.linspace(0.03, 0.66, 30)], 0.012, 'paint', 8)
    stem = [(h.at(1, v).x - 0.004, 0, h.at(1, v).z) for v in np.linspace(0, 1, 26)]; m.tube(stem, 0.022, 'paint', 10); low = [h.at(t, 0) for t in np.linspace(0, 0.99, 30)]
    m.slab([(p.x, -0.016, p.z - 0.045 * min(1, (1 - p.x / 3.9) * 5)) for p in low] + [(p.x, -0.016, p.z + 0.01) for p in low[::-1]], (0, 0.032, 0), 'paint', 0.005)
    m.at = Matrix(); m.beam((0.5, -0.9, 0.09), (0.45, 0.9, 0.1), 0.13, 0.17, 'timber'); m.beam((2.6, -0.8, 0.12), (2.7, 0.8, 0.11), 0.14, 0.22, 'timber')
    return m.done({'paint': L.gloss(DYE, 0.3, 0.12, 0.25, (0.5, 0.48, 0.42), 0.32), 'inside': L.inside((0.5, 0.5, 0.47)), 'rail': L.timber, 'timber': L.timber})

def openboat():  # white and open, one black outboard tipped up on her stern, on a light trailer against the hedge
    m = Model('openboat'); K = 0.5; h = Hull(4.3, 1.7, 0.88, (0.62, 0.58, 0.85), 0.14, 0.5, 2.3, 0.6); m.at = Matrix.Translation((0, 0, K)); skin(m, h, 'white', 'inside', 0.03, strakes=5, step=0.008, n=56); transom(m, h, 'white', 'inside', 0.045, dip=0.08)
    for q in (1, -1): rail(m, h, 0.02, 'grey', q, dz=0.004, out=0.014)
    for x0, x1, z in ((0.1, 0.5, 0.4), (1.7, 2.0, 0.4), (2.9, 3.3, 0.46)): m.sheet([[(x, width(h, x, z, 0.03) * w, z) for w in np.linspace(-1, 1, 9)] for x in np.linspace(x0, x1, 5)], 'inside', 0.02, flip=False)
    m.at = Matrix.Translation((-0.02, 0, K + h.top(0) - 0.05)) @ Matrix.Rotation(-0.9, 4, 'Y'); outboard(m); m.at = Matrix(); light_trailer(m, h, K)
    return m.done({'white': L.white, 'inside': L.inside((0.6, 0.6, 0.56)), 'grey': L.gloss((0.25, 0.26, 0.27), 0.3, 0.2, 0.2), 'black': L.dullblack, 'cowl': L.dullblack, 'galv': L.galv, 'rubber': L.rubber, 'timber': L.timber, 'steel': L.steel, 'rust': L.rust, 'decal': L.white, 'strap': L.black, 'lamp': L.gloss((0.4, 0.02, 0.02), 0.1, 0.1, 0.1), 'roller': L.black, 'red': L.gloss((0.4, 0.02, 0.02), 0.1, 0.1, 0.1), 'blue': L.galv, 'mud': L.rubber})

def airboat():  # a small white inflatable, half let down, its oars lying in it
    m = Model('airboat'); r = random.Random(3); ring = []; n = 72
    for k in range(n + 1):
        a = 2 * math.pi * k / n; c, s = math.cos(a), math.sin(a); x, y = 0.8 * math.copysign(abs(c) ** 0.7, c) + 0.12 * max(0, c) ** 4, 0.44 * math.copysign(abs(s) ** 0.75, s); f = 0.72 + 0.16 * math.sin(a * 3 + 1) + 0.08 * math.sin(a * 7); ring.append(((x, y, 0.13 * f + 0.02), 0.15 * f, V((c, s, 0)).normalized()))
    m.sheet([[tuple(V(p) + d * (math.cos(g) * q) + V((0, 0, math.sin(g) * q * 0.86 + 0.008 * math.sin(g * 5 + k * 0.9)))) for g in np.linspace(0, 2 * math.pi, 17)] for k, (p, q, d) in enumerate(ring)], 'pvc', flip=False)
    m.sheet([[(0.76 * u * (1.0), 0.42 * w, 0.05 + 0.012 * math.sin(u * 14) + 0.01 * math.sin(w * 9 + u * 5)) for w in np.linspace(-1, 1, 12)] for u in np.linspace(-1, 1, 26)], 'pvc', 0.004, flip=False)
    m.sheet([[tuple(V(p) + d * (q * math.cos(g)) * 1.02 + V((0, 0, q * 0.86 * math.sin(g) * 1.02))) for g in (-0.25, 0.0, 0.2)] for p, q, d in ring], 'navy', 0, flip=False)
    for (a, b) in (((-0.75, 0.3, 0.3), (0.85, -0.12, 0.27)), ((-0.6, -0.34, 0.3), (0.95, 0.1, 0.31))):
        a, b = V(a), V(b); d = (b - a).normalized(); m.tube([a, b], 0.017, 'oar', 10); s = d.cross(V((0, 0, 1))).normalized(); m.slab([a - s * 0.03, a - d * 0.1 - s * 0.075, a - d * 0.42 - s * 0.07, a - d * 0.42 + s * 0.07, a - d * 0.1 + s * 0.075, a + s * 0.03], (0, 0, 0.01), 'oar', 0.003)
    return m.done({'pvc': L.gloss((0.6, 0.61, 0.6), 0.25, 0.2, 0.05, rough=0.4), 'navy': L.gloss((0.03, 0.04, 0.12), 0.2, 0.2, 0.05), 'oar': L.white})

def sailboards():  # two windsurfing boards stood on end against the trailer: one blue and white, one white with purple
    m = Model('sailboards'); half = lambda t: 0.3 * (math.sin(math.pi * min(1, 0.09 + 0.82 * t)) ** 0.55)
    for (x, y, lean, tilt, a, b, l) in ((0.0, 0.0, 0.2, 0.16, 'blue', 'white', 2.45), (0.75, -0.12, 0.12, -0.05, 'white', 'purple', 2.3)):
        m.at = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(-tilt, 4, 'Y') @ Matrix.Rotation(-lean, 4, 'X')
        for d, look in ((-0.045, a), (0.045, b)):
            m.sheet([[(half(t) * u, d * (1 - abs(u) ** 5) * min(1, 6 * t + 0.25, 7 * (1 - t) + 0.25), t * l) for u in np.linspace(-1, 1, 15)] for t in np.linspace(0, 1, 40)], look, 0, flip=d < 0)
        m.sheet([[(half(t) * u * 0.62, -0.0475 * min(1, 6 * t + 0.25, 7 * (1 - t) + 0.25), t * l) for u in np.linspace(-1, 1, 9)] for t in np.linspace(0.3, 0.86, 20)], 'white' if a == 'blue' else 'purple', 0, flip=True)
        for t in (0.25, 0.4): m.tube([(-0.11, -0.05, t * l), (0, -0.12, t * l + 0.02), (0.11, -0.05, t * l)], 0.022, 'black', 8)
    m.at = Matrix(); return m.done({'blue': L.gloss((0.03, 0.07, 0.3), 0.2, 0.2, 0.15), 'white': L.white, 'purple': L.gloss((0.24, 0.16, 0.42), 0.3, 0.3, 0.1), 'black': L.black})

def bigheap():  # the heap at the right of the row: pallets, long timbers and spars one over another, some of them sound, most of them not
    m = Model('bigheap'); r = random.Random(21)
    for k in range(7):  # pallets lying about at all angles
        t = r.uniform(-0.6, 0.6); u, v = V((math.cos(t), math.sin(t), r.uniform(-0.12, 0.12))).normalized(), V((-math.sin(t), math.cos(t), r.uniform(-0.1, 0.1))).normalized(); c = V((r.uniform(-1.5, 1.6), r.uniform(-0.8, 0.8), 0.06 + 0.075 * k))
        for a in (-0.5, 0, 0.5): m.beam(c + v * a - u * 0.6, c + v * a + u * 0.6, 0.095, 0.09, 'old')
        for a in np.linspace(-0.55, 0.55, 7): (m.beam(c + u * a - v * 0.55 + V((0, 0, 0.055)), c + u * a + v * 0.55 + V((0, 0, 0.055)), 0.095, 0.018, r.choice(('plank', 'new', 'old'))) if r.random() > 0.2 else None)
    for k in range(46):
        t = r.gauss(0.1, 0.3) + (math.pi / 2 if r.random() < 0.15 else 0); l = r.uniform(1.2, 3.4); x, y = r.uniform(-1.7, 1.7), r.uniform(-1.0, 1.0); z = 0.2 + 0.009 * k + 0.12 * (1 - abs(y)) + r.uniform(0, 0.05); d = V((math.cos(t), math.sin(t), r.uniform(-0.09, 0.09))) * l / 2; a, b = V((x, y, z)) - d, V((x, y, z)) + d; a.z, b.z = max(0.04, a.z), max(0.04, b.z)
        m.beam(a, b, r.uniform(0.05, 0.2), r.uniform(0.02, 0.06), r.choice(('plank', 'old', 'red', 'plank', 'new')), (r.uniform(-0.3, 0.3), r.uniform(-0.3, 0.3), 1))
    for a, b, w, q in (((-2.6, -0.5, 0.35), (2.4, 0.5, 0.95), 0.04, 'spar'), ((-2.3, -0.2, 0.3), (2.7, 0.75, 0.85), 0.035, 'spar'), ((-2.0, 0.6, 0.5), (1.9, -0.3, 0.72), 0.03, 'galv')): m.tube([a, b], w, q, 12)
    m.slab([(-1.9, 0.5, 0.62), (-0.9, 0.85, 0.75), (-0.8, 0.55, 0.78), (-1.6, 0.2, 0.66)], (0, 0, 0.02), 'white', 0.006)
    return m.done({'plank': L.silver(1.5), 'old': L.silver(0.9), 'new': L.sawn if hasattr(L, 'sawn') else L.silver(2.0), 'red': L.timber, 'spar': L.gloss((0.2, 0.085, 0.04), 0.4, 0.3, 0.4), 'galv': L.galv, 'white': L.white})

ALL = {f.__name__: f for f in (cover1, cover2, cover3, tarped, netted, bluedinghy, keelup, openboat, airboat, sailboards, bigheap)}
if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = ALL[name]()
        if 'look' in sys.argv: picture(o, f'/tmp/s/{name}.png', (7.5, 5.5, 3.6) if name not in ('airboat', 'sailboards') else (2.6, -3.4, 2.0), (1.9 if name not in ('airboat', 'bigheap', 'sailboards') else 0, 0, 0.6), 50, 900, 600)
        else: bake(o, int(os.environ.get('SIZE', 2048)))
