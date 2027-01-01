"""Shapes animals out of soft solids. An animal is a list of parts; each is a tube drawn along a line, whose width and depth change on the way, and they run into one another like clay.
What comes out is a distance (field), so the same shape gives the mesh, its finer bumps (the normal map is read straight off it) and which bone moves which skin.
+x is forward, +y up, z across; a part with mirror=True is made on both sides. Lengths in metres."""
import numpy as np
from scipy.interpolate import PchipInterpolator, CubicSpline
from scipy.spatial import cKDTree

FAR = 9.0

def smin(a, b, k):
    """The two run together over k metres."""
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * h * k / 6

class Tube:
    """line: points. rows: [how far along 0..1, half width, half depth on the near side of the line's own up, on the far side, how square (2 is round), taper]. Up of a tube that runs forward is +y; of one that runs down it is +x.
    bones: [(name, from where along 0..1)], each taking over from the last across `soft`. k: how softly it joins what is there already. cut: taken away in place of added. turn: turns it about its own line, radians. side: which way its width goes."""
    def __init__(self, name, line, rows, bones, k=0.04, mirror=False, cut=False, soft=0.08, turn=0.0, cap=1.0, mark=None, side=(0, 0, 1)):
        self.name, self.k, self.mirror, self.cut, self.soft, self.cap, self.mark = name, k, mirror, cut, soft, cap, mark or {}
        line = np.array(line, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))]; n = max(12, int(d[-1] / 0.008))
        t = np.linspace(0, d[-1], n); self.pts = np.stack([(CubicSpline if len(line) > 2 else np.interp)(d, line[:, i])(t) if len(line) > 2 else np.interp(t, d, line[:, i]) for i in range(3)], 1)
        seg = np.r_[0, np.cumsum(np.linalg.norm(np.diff(self.pts, axis=0), axis=1))]; self.long = seg[-1]; self.u = seg / seg[-1]
        T = np.gradient(self.pts, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; side = np.array(side, float); S = side - T * (T @ side)[:, None]; S /= np.linalg.norm(S, axis=1)[:, None]
        U = np.cross(S, T); c, s = np.cos(turn), np.sin(turn); self.T, self.S, self.U = T, S * c + U * s, U * c - S * s
        r = np.array([list(q) + [2, 0][len(q) - 4:] if len(q) < 6 else q for q in rows], float); self.rows = PchipInterpolator(r[:, 0], r[:, 1:], axis=0); self.most = r[:, 1:4].max() * 1.3
        self.bones = bones; self.tree = cKDTree(self.pts)
        self.lo = self.pts.min(0) - self.most; self.hi = self.pts.max(0) + self.most

    def own(self, p):
        """For points p: how far along, across, up, and past the end."""
        _, i = self.tree.query(p, workers=-1); q = p - self.pts[i]; a = np.einsum('ij,ij->i', q, self.T[i]); step = self.long / (len(self.pts) - 1)
        past = np.where(i == 0, np.minimum(a, 0), np.where(i == len(self.pts) - 1, np.maximum(a, 0), 0)); u = np.clip(self.u[i] + np.clip(a, -step, step) / self.long, 0, 1)
        return u, np.einsum('ij,ij->i', q, self.S[i]), np.einsum('ij,ij->i', q, self.U[i]), past

    def field(self, p):
        u, s, v, past = self.own(p); w, a, b, n, taper = self.rows(u).T; d = np.where(v > 0, a, b); w = w * np.clip(1 + taper * np.clip(v / d, -1, 1), 0.15, 3)
        c = np.minimum(w, d) * self.cap; q = ((np.abs(s) / w) ** n + (np.abs(v) / d) ** n + (np.abs(past) / c) ** n) ** (1 / n); r = np.sqrt(s * s + v * v + past * past)
        return np.where(q > 0.35, (q - 1) / np.maximum(q, 1e-6) * r, -np.minimum(w, d) * 0.65), u

    def hold(self, u):
        """Which bones have hold of a point u along: {bone: share}."""
        out = {}
        for i, (name, at) in enumerate(self.bones):
            on = 1.0 if i == 0 else np.clip((u - at) / self.soft + 0.5, 0, 1); on = on * on * (3 - 2 * on) if i else np.ones_like(u)
            off = 0.0
            if i + 1 < len(self.bones): off = np.clip((u - self.bones[i + 1][1]) / self.soft + 0.5, 0, 1); off = off * off * (3 - 2 * off)
            out[name] = out.get(name, 0) + on * (1 - off)
        return out

def ball(name, at, size, bone, k=0.04, **kw):
    """An egg: size is half its length along x, half its height, half its width."""
    x, y, z = at; a, h, w = size; n = 7; rows = []
    for t in np.linspace(0, 1, n): r = max(0.12, np.sqrt(max(0, 1 - (2 * t - 1) ** 2))); rows.append([t, w * r, h * r, h * r])
    return Tube(name, [[x - a * 0.97, y, z], [x + a * 0.97, y, z]], rows, [(bone, 0)], k, cap=0.25, **kw)

class Body:
    def __init__(self, parts, dents=None): self.parts, self.dents = parts, dents

    def sides(self, q, p):
        return [p, p * [1, 1, -1]] if q.mirror else [p]

    def field(self, p, fine=True):
        f = np.full(len(p), FAR)
        for q in self.parts:
            for o in self.sides(q, p):
                near = np.all((o > q.lo - 0.06) & (o < q.hi + 0.06), 1) & (f < FAR if q.cut else True)
                if not near.any(): continue
                g, _ = q.field(o[near]); was = f[near]
                f[near] = -smin(-was, g, q.k) if q.cut else smin(was, g, q.k)
        if fine and self.dents is not None:
            near = np.abs(f) < 0.05
            if near.any(): f[near] += self.dents(p[near])
        return f

    def normal(self, p, h=0.0015, fine=True):
        g = np.stack([self.field(p + np.eye(3)[i] * h, fine) - self.field(p - np.eye(3)[i] * h, fine) for i in range(3)], 1); return g / np.maximum(np.linalg.norm(g, axis=1), 1e-9)[:, None]

    def settle(self, p, n=3):
        for _ in range(n): p = p - self.normal(p) * np.clip(self.field(p), -0.01, 0.01)[:, None]
        return p

    def hold(self, p, bones, near=0.018):
        """Shares of every bone at points on the skin; the parts that come nearest the skin there have most say."""
        W = np.zeros((len(p), len(bones))); total = np.zeros(len(p)); marks = {}
        for q in self.parts:
            if q.cut or not q.bones: continue
            for side, o in zip('LR', self.sides(q, p)):
                i = np.where(np.all((o > q.lo - 0.05) & (o < q.hi + 0.05), 1))[0]
                if not len(i): continue
                g, u = q.field(o[i]); say = np.exp(-np.maximum(g, 0) / near * 2.2) * np.clip(1 - g / 0.07, 0, 1); total[i] += say
                for b, s in q.hold(u).items():
                    b = b.replace('*', side); W[i, bones.index(b)] += s * say
                for m, v in q.mark.items(): marks.setdefault(m, np.zeros(len(p)))[i] += (v(u) if callable(v) else v) * say
        bad = total < 1e-5
        if bad.any() and not bad.all(): j = cKDTree(p[~bad]).query(p[bad])[1]; W[bad] = W[~bad][j]; total[bad] = total[~bad][j]; marks = {m: (lambda v: (v.__setitem__(bad, v[~bad][j]), v)[1])(v) for m, v in marks.items()}
        return W / total[:, None], {m: v / total for m, v in marks.items()}

    def half(self, lo, hi, cell):
        """The skin on the side z >= 0, by marching cubes."""
        from skimage.measure import marching_cubes
        xs, ys, zs = [np.arange(a, b + cell, cell) for a, b in zip([lo[0], lo[1], -2 * cell], hi)]; f = np.empty((len(xs), len(ys), len(zs)), np.float32)
        Y, Z = np.meshgrid(ys, zs, indexing='ij'); rest = np.stack([Y.ravel(), Z.ravel()], 1)
        for i in range(0, len(xs), 12):
            X = xs[i:i + 12]; p = np.concatenate([np.c_[np.full(len(rest), x), rest] for x in X]); f[i:i + 12] = self.field(p).reshape(len(X), len(ys), len(zs))
        v, t, _, _ = marching_cubes(f, 0, spacing=(cell,) * 3); v += [xs[0], ys[0], zs[0]]; return v, t[:, ::-1]
