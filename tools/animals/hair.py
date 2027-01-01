"""The long hair: a cow's tail switch and poll, a horse's mane, forelock and tail, a seal's whiskers. Each lock is a ribbon that narrows to its end.
python hair.py horse   -> OUT/horse-hair.npz; two sets, the second of fewer and broader locks for farther off."""
import sys, os, importlib, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); OUT = os.environ.get('OUT', '/tmp/an'); name = sys.argv[1]; A = importlib.import_module(name); B = A.make(); bones = list(A.JOINTS); R = np.random.default_rng(7)

class Near:
    """The same shape from a grid of its distances, a centimetre apart: quick to ask one point at a time."""
    def __init__(self, lo, hi, d=.01):
        from scipy.interpolate import RegularGridInterpolator; ax = [np.arange(a, b + d, d) for a, b in zip(lo, hi)]; G = np.stack(np.meshgrid(*ax, indexing='ij'), -1); self.f = RegularGridInterpolator(ax, B.field(G.reshape(-1, 3)).reshape(G.shape[:3]), bounds_error=False, fill_value=1)
    def field(self, p): return np.minimum(self.f(p), .3)
    def normal(self, p): g = np.stack([self.f(p + np.eye(3)[i] * .006) - self.f(p - np.eye(3)[i] * .006) for i in range(3)], 1); return g / (np.linalg.norm(g, axis=1)[:, None] + 1e-9)
    def settle(self, p, n):
        for _ in range(n): p = p - self.normal(p) * np.clip(self.field(p), -.01, .01)[:, None]
        return p
NEAR = {'cow': ([1.05, 1.0, -.2], [1.4, 1.5, .2]), 'horse': ([.3, 1.05, -.25], [1.6, 1.8, .25]), 'seal': ([.85, .1, -.15], [1.1, .4, .15])}[name]

class Locks:
    def __init__(self): self.P, self.N, self.U, self.J, self.W, self.S, self.T = [], [], [], [], [], [], []
    def add(self, pts, wide, out, hold, shade=1.0):
        """pts: root to tip. wide: m at its broadest. out: which way the lock faces. hold(i, p): {bone: share}."""
        pts = np.array(pts, float); n = len(pts); T = np.gradient(pts, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9; out = np.array(out, float); side = np.cross(T, out); side /= np.linalg.norm(side, axis=1)[:, None] + 1e-9; o = len(self.P); seed = R.random()
        for i, p in enumerate(pts):
            u = i / (n - 1); w = wide * .5 * (.55 + .45 * min(1, u * 4)) * (1 - u ** 2.2 * .93); h = hold(u, p); h = sorted(h.items(), key=lambda q: -q[1])[:4]; s = sum(q[1] for q in h)
            for e in (-1, 1):
                self.P.append(p + side[i] * w * e); m = out + side[i] * e * .55; self.N.append(m / np.linalg.norm(m)); self.U.append([(e + 1) / 2 + np.floor(seed * 7), u]); self.J.append(([bones.index(b) for b, _ in h] + [0] * 4)[:4]); self.W.append(([q / s for _, q in h] + [0] * 4)[:4]); self.S.append(shade * (.62 + .38 * min(1, u * 2.5 + .2)))
            if i: a = o + i * 2; self.T += [[a - 2, a - 1, a + 1], [a - 2, a + 1, a]]

def chain(names, tops):
    """Shares down a tail: names of its bones and the heights where each takes over."""
    def hold(u, p):
        y = p[1]; out = {}
        for i, b in enumerate(names):
            on = np.clip((tops[i] - y) / .10 + .5, 0, 1) if i else 1; off = np.clip((tops[i + 1] - y) / .10 + .5, 0, 1) if i + 1 < len(names) else 0; v = on * (1 - off)
            if v > .01: out[b] = v
        return out or {names[-1]: 1}
    return hold

def cow(L, k):
    n = 90 // k
    for i in range(n):
        y = R.uniform(.57, .80); a = R.uniform(0, 2 * np.pi); d = np.array([np.cos(a), 0, np.sin(a)]); long = R.uniform(.20, .34); o = np.array([-.934, y, 0]) + d * .012; q = R.uniform(.012, .038)
        L.add([o, o + d * q * .6 + [0, -.06, 0], o + d * q + [0, -long * .55, 0], o + d * q * .55 + [0, -long, 0]], .020 * k ** .6, d + [0, .1, 0], chain(['tail1', 'tail2', 'tail3', 'tail4'], [9, 1.1, .93, .75]), .9)
    for i in range(70 // k): # a curly poll
        q = B.settle(np.array([[R.uniform(1.13, 1.24), 1.30, R.uniform(-.075, .075)]]), 30)[0]; m = B.normal(q[None])[0]; f = np.array([.75, -.65, R.uniform(-.5, .5)]); f -= m * (f @ m); f /= np.linalg.norm(f); l = R.uniform(.03, .055); L.add([q - m * .004, q + f * l * .5 + m * .012, q + f * l + m * .002], .016 * k ** .5, m, lambda u, p: {'head': 1}, .95)

def horse(L, k):
    from scipy.interpolate import PchipInterpolator as I
    nb = lambda u, p: (lambda x: {b: v for b, v in {'body': np.clip((.62 - x) / .2 + .5, 0, 1), 'neck1': np.clip((x - .62) / .2 + .5, 0, 1) * np.clip((.90 - x) / .2 + .5, 0, 1), 'neck2': np.clip((x - .90) / .2 + .5, 0, 1) * np.clip((1.16 - x) / .08 + .5, 0, 1), 'head': np.clip((x - 1.16) / .08 + .5, 0, 1)}.items() if v > .01})(root)
    n = 230 // k
    for i in range(n): # the mane, over to the off side
        root = .42 + .705 * (i + R.random()) / n; s = -1; q = B.settle(np.array([[root, 1.7, 0]]) * [1, 1, 1] - [[0, .05, 0]], 60)[0]; q[2] = s * R.uniform(-.004, .018); long = R.uniform(.22, .34) * (1 - .45 * abs((root - .85) / .5) ** 2); pts = [q - [0, .01, 0]]; p = q + [R.normal() * .01, .012, s * .018]; slant = R.normal(-.10, .12)
        for j in range(5):
            pts.append(p.copy()); p = p + np.array([slant * long / 5, -long / 5, s * .012]); g = B.field(p[None])[0]; clear = .010 + .010 * R.random()
            if g < clear: p = p + B.normal(p[None])[0] * (clear - g)
        L.add(pts, .030 * k ** .6, [0, .35, s], nb)
    root = 1.3
    for i in range(36 // k): # the forelock
        z = R.uniform(-.035, .035); q = B.settle(np.array([[1.20, 1.545, z]]), 30)[0]; pts = [q]; p = q + [.01, .018, 0]; long = R.uniform(.16, .27); d = np.array([.60, -.80, z * 2.5])
        for j in range(4):
            pts.append(p.copy()); p = p + d * long / 4; g = B.field(p[None])[0]
            if g < .010: p = p + B.normal(p[None])[0] * (.012 - g)
        L.add(pts, .022 * k ** .6, [.7, .6, z * 4], nb)
    for i in range(210 // k): # the tail
        t = R.random() ** 1.3; a = R.uniform(0, 2 * np.pi); d = np.array([np.cos(a) * .9, 0, np.sin(a)]); o = np.array([I([0, .35, .7, 1], [-.81, -.868, -.905, -.905])(t), I([0, .35, .7, 1], [1.355, 1.30, 1.15, 1.0])(t), 0]) + d * .018; end = R.uniform(.42, .70); q = R.uniform(.02, .065); x = -.905 + d[0] * q - .02; y = lambda f: o[1] + (end - o[1]) * f
        L.add([o, [min(o[0] - .03, x + .03), y(.14), d[2] * q * .7], [x - .005, y(.38), d[2] * q * 1.1], [x, y(.7), d[2] * q], [x + .012, y(1), d[2] * q * .6]], .034 * k ** .6, d + [-.2, .15, 0], chain(['tail1', 'tail2', 'tail3', 'tail4'], [9, 1.20, .95, .70]))

def seal(L, k):
    if k > 1: return
    for s in (-1, 1):
        for i in range(20):
            x, y = R.uniform(.985, 1.045), R.uniform(.178, .218); q = B.settle(np.array([[x, y, s * .06]]), 30)[0]; m = B.normal(q[None])[0]; l = R.uniform(.05, .105); d = m + [-.55, -.25, 0]; d /= np.linalg.norm(d); L.add([q, q + d * l * .5 + [0, .002, 0], q + d * l + [-.01, -.012, 0]], .0016, [.1, 1, 0], lambda u, p: {'head': 1}, 1)
        for i in range(4): q = B.settle(np.array([[.895 + i * .006, .318, s * .05]]), 30)[0]; L.add([q, q + [-.008, .022, s * .012], q + [-.022, .036, s * .022]], .0013, [1, .3, 0], lambda u, p: {'head': 1}, 1)

whole, B = B, Near(*NEAR, .01 if name != 'seal' else .004)
out = {}
for i, k in enumerate((1, 3)):
    L = Locks(); globals()[name](L, k); print(name, 'set', i, len(L.T), 'triangles')
    for a in 'PNUJWST': out[f'{a}{i}'] = np.array(getattr(L, a))
np.savez(f'{OUT}/{name}-hair.npz', **out)
