"""The rest of a kayaker, for people.py: neck, shoulders, arms and hands in one with the head, all MakeHuman's (docs/assets.md), hands closed round a paddle, and over them a shirt
and a buoyancy aid worked out from that body. Everything is in the head's own lengths and axes (heads.py); people.py sets it on its hips at the end.

The bones the game poses (src/scenery/paddler.js) are few: BONES. Each rests unturned at its joint."""
import json
from collections import Counter, defaultdict
import numpy as np

BONES = ['torso', 'neck', 'head'] + [f'{b}{s}' for s in 'LR' for b in ('sho', 'upper', 'arm', 'fore', 'turn', 'hand')] + [f'{b}{s}' for s in 'LR' for b in ('thigh', 'shin', 'foot')]
GOES = {'upperleg01': [('thigh', 1)], 'upperleg02': [('thigh', 1)], 'lowerleg01': [('shin', 1)], 'lowerleg02': [('shin', 1)], 'neck01': [('torso', 0.7), ('neck', 0.3)], 'neck02': [('neck', 1)], 'neck03': [('neck', 0.4), ('head', 0.6)], 'shoulder01': [('sho', 1)], 'upperarm01': [('upper', 1)], 'upperarm02': [('arm', 1)], 'lowerarm01': [('fore', 1)], 'lowerarm02': [('turn', 1)]}
TRUNK = ('spine', 'clavicle', 'breast', 'pelvis', 'root'); HANDS = ('wrist', 'metacarpal', 'finger')
unit = lambda v: np.asarray(v, float) / np.linalg.norm(v)
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))


def weights(rig, n):  # MakeHuman's own, gathered on to BONES; and the fingers' for closing the hand
    w, fingers = np.zeros((n, len(BONES))), defaultdict(lambda: np.zeros(n))
    for name, pairs in json.load(open(rig))['weights'].items():
        if not pairs: continue
        i = np.array([p[0] for p in pairs]); k = np.array([p[1] for p in pairs]); base, _, side = name.partition('.')
        if base.startswith(HANDS): to = [('hand', 1)]; fingers[name][i] = k
        elif base.startswith(('foot', 'toe')): to = [('foot', 1)]
        else: to = GOES.get(base, [('torso' if base.startswith(TRUNK) else 'head', 1)])
        for b, share in to: b = b if b in BONES else b + side; np.add.at(w[:, BONES.index(b)], i, k * share)
    s = w.sum(1); w[s == 0, 0] = 1; return w / w.sum(1, keepdims=True), fingers


def turning(a, b):  # the least turn from one direction to another
    a, b = unit(a), unit(b); v, c = np.cross(a, b), a @ b; x = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + x + x @ x / (1 + c)


def closed(v, joint, fingers, side):  # the hand shut round a shaft; also where the shaft's middle line passes, and its direction towards the little finger
    s = 'l' if side == 'L' else 'r'; J = lambda f, k: joint(f'joint-{s}-finger-{f}-{k}'); wrist = joint(f'joint-{s}-hand')
    x = J(5, 1) - J(2, 1); y = unit((J(3, 1) + J(4, 1)) / 2 - wrist); x = unit(x - y * (x @ y)); p = np.cross(x, y) * (1 if side == 'L' else -1)  # little finger, along the hand, out of the palm
    aim = lambda a, b, c: unit(a * x + b * y + c * p); out, total = np.zeros_like(v), np.zeros(len(v))
    bend = lambda *deg: [aim(0, np.cos(np.radians(d)), np.sin(np.radians(d))) for d in deg]
    ways = {f: bend(48, 138, 186) for f in (2, 3, 4, 5)}; ways[1] = [aim(-0.42, 0.52, 0.72), aim(0.12, 0.86, 0.5), aim(0.35, 0.93, -0.12)]
    for f, way in ways.items():
        at = J(f, 1)
        for k in (1, 2, 3):
            a, b = J(f, k), J(f, k + 1); r = turning(b - a, way[k - 1]); w = fingers[f'finger{f}-{k}.{side}']; out += w[:, None] * ((v - a) @ r.T + at); total += w; at = at + r @ (b - a)
    v = np.where(total[:, None] > 0, v * (1 - total[:, None]) + out, v); k3 = (J(3, 1) + J(4, 1)) / 2; return v, k3 + p * 0.026 - y * 0.006, x


def rim(faces, was):  # the loops of edges that a cut has left
    e = lambda fs: Counter(tuple(sorted((c[k][0], c[k - 1][0]))) for c in fs for k in range(len(c))); a, b = e(was), e(faces); by = defaultdict(list)
    for (i, j), n in b.items():
        if n == 1 and a[i, j] == 2: by[i].append(j); by[j].append(i)
    loops, left = [], set(by)
    while left:
        i = left.pop(); loop = [i]
        while True:
            n = next((j for j in by[loop[-1]] if j in left), None)
            if n is None: break
            left.discard(n); loop.append(n)
        if len(loop) > 6: loops.append(loop)
    return loops


def relax(v, faces, times, on=None, k=0.5):
    e = np.array(sorted({tuple(sorted((c[i][0], c[i - 1][0]))) for c in faces for i in range(len(c))})); v = v.copy(); n = np.zeros(len(v)); np.add.at(n, e[:, 0], 1); np.add.at(n, e[:, 1], 1); has = n > 0; k = np.full(len(v), k) if on is None else k * on
    for _ in range(times):
        s = np.zeros_like(v); np.add.at(s, e[:, 0], v[e[:, 1]]); np.add.at(s, e[:, 1], v[e[:, 0]]); v[has] += k[has, None] * (s[has] / n[has, None] - v[has])
    return v


def evened(v, loop):  # a cut's edge run smooth
    p = v[loop]
    for _ in range(30): p = 0.5 * p + 0.25 * (np.roll(p, 1, 0) + np.roll(p, -1, 0))
    c = p.mean(0); far = lambda x: np.linalg.norm(x - c, axis=1); short = np.maximum(0, far(v[loop]) + 0.002 - far(p))  # but not drawn in through the skin
    for _ in range(3): short = np.maximum(short, (np.roll(short, 1) + np.roll(short, -1)) / 2)
    return p + (p - c) / far(p)[:, None] * short[:, None]


def out(v, faces):
    n = np.zeros_like(v)
    for c in faces:
        q = [a for a, _ in c]; m = np.cross(v[q[1]] - v[q[0]], v[q[2]] - v[q[0]])
        if len(q) == 4: m = m + np.cross(v[q[2]] - v[q[0]], v[q[3]] - v[q[0]])
        n[q] += m
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


class Body:
    def __init__(self, v, faces, joint, rig, long):  # long: sleeves to the wrist; if not, half way to the elbow
        self.w, fingers = weights(rig, len(v)); self.joint = joint; self.faces = faces; self.raw = v; self.grip, self.little = {}, {}; self.v = v
        for s in 'LR': self.v, self.grip[s], self.little[s] = closed(self.v, joint, fingers, s)
        self.at = {'torso': (joint('joint-l-upper-leg') + joint('joint-r-upper-leg')) / 2, 'neck': joint('joint-neck'), 'head': joint('joint-head')}
        for s, l in (('L', 'l'), ('R', 'r')):
            a, b, c = joint(f'joint-{l}-shoulder'), joint(f'joint-{l}-elbow'), joint(f'joint-{l}-hand'); self.at.update({f'sho{s}': a, f'upper{s}': a, f'arm{s}': a, f'fore{s}': b, f'turn{s}': b, f'hand{s}': c})
        for s, l in (('L', 'l'), ('R', 'r')): self.at.update({f'thigh{s}': joint(f'joint-{l}-upper-leg'), f'shin{s}': joint(f'joint-{l}-knee'), f'foot{s}': joint(f'joint-{l}-ankle')})
        # How far each point is along an arm: 0 shoulder, 1 elbow, 2 wrist
        self.along = np.full(len(v), -1.0); armed = self.w[:, [BONES.index(b + s) for s in 'LR' for b in ('sho', 'upper', 'arm', 'fore', 'turn', 'hand')]].sum(1)
        for s, k in (('L', 1), ('R', -1)):
            a, b, c = (self.at[f'{n}{s}'] for n in ('upper', 'fore', 'hand')); on = (v[:, 0] * k > 0) & (armed > 0.3); u = ((v - a) @ (b - a)) / ((b - a) @ (b - a)); t = 1 + ((v - b) @ (c - b)) / ((c - b) @ (c - b)); self.along[on] = np.where(t > 1, t, np.minimum(u, 1))[on]
        # The neckline lies in a plane round the foot of the neck, lower in front
        n = self.at['neck']; self.up = unit([0, 1, 0.42]); self.collar = n + [0, 0.012, 0]; self.over = (v - self.collar) @ self.up; near = (np.hypot(v[:, 0], v[:, 2] - n[2]) < 0.15) | (v[:, 1] > n[1] + 0.02); self.end = 1.93 if long else 0.62
        self.low = self.at['torso'][1] - 0.06; bare = lambda c, slack: (np.mean([self.over[a] for a, _ in c]) > -slack and near[c[0][0]]) or np.mean([self.along[a] for a, _ in c]) > self.end - slack * 3
        cut = [c for c in faces if all(v[a][1] > self.low and (self.along[a] >= 0 or abs(v[a][0]) < 0.24) for a, _ in c)]
        self.skin = [c for c in cut if bare(c, 0.035)]; self.shirt_f = [c for c in cut if not bare(c, 0)]; self.cut = cut
    def legs(self):  # in thin trousers, and soft shoes; only seen in a boat that is open
        f = [c for c in self.faces if all(self.v[a][1] < self.low + 0.10 for a, _ in c) and max(self.along[a] for a, _ in c) < 0]; k = self.w[:, [BONES.index(f'foot{s}') for s in 'LR']].sum(1); s = relax(self.v, f, 6, 0.4 + 0.6 * k); s = relax(s, f, 14, smooth(0.6, 1, k)); return s + out(s, f) * (0.005 + 0.003 * k)[:, None], f, k
    def shirt(self, high=False):  # hangs a little off the body, its shapes softened; with a band at the neck and hems at the sleeves
        v, f = self.v, self.shirt_f; soft = 1 - smooth(0.0, 0.03, self.over); s = relax(v, self.cut, 14, soft); n = out(s, self.cut); s = s + n * (0.008 + 0.004 * smooth(0.1, 0.6, self.along))[:, None]
        s = relax(s, f, 3); back = np.einsum('ij,ij->i', s - v, out(v, self.cut)); s = s + out(v, self.cut) * np.maximum(0, 0.004 - back)[:, None]; bands = []
        for loop in rim(f, self.cut):
            p = evened(s, loop); c = p.mean(0); neck = np.linalg.norm(c - self.collar) < 0.09; low = c[1] < self.low + 0.05
            s[loop] = p
            if low: continue
            q = np.vstack([p, p[:1]]); i = loop + loop[:1]; ax = self.up if neck else unit(np.linalg.svd(p - c)[2][2]); ax = ax if neck or ax[1] < 0 else -ax; r = q - c; r = r - np.outer(r @ ax, ax); r /= np.linalg.norm(r, axis=1, keepdims=True)
            if neck and high:  # up the neck, close to it
                up = np.linspace(0, 1, 8); rows = [q + ax * -0.004 - r * 0.001] + [q + ax * (0.042 * u) + r * (0.0026 - 0.011 * u ** 0.8) for u in up] + [q + ax * 0.0425 - r * 0.011, q + ax * 0.03 - r * 0.011]; k = np.concatenate([[0], up, [1, 1]]) * 0.8; w = self.w[i]; nape = np.eye(len(BONES))[1]; bands.append((np.array(rows), np.array([w * (1 - x) + nape * x for x in k]))); continue
            rows = [q + ax * a + r * b for a, b in (((-0.004, -0.001), (-0.003, 0.0026), (0.006, 0.0018), (0.013, -0.0012), (0.0135, -0.0036), (0.006, -0.005), (-0.004, -0.006)) if neck else ((-0.014, 0.0005), (-0.013, 0.0022), (0.0, 0.0022), (0.001, -0.0025), (-0.012, -0.005)))]
            bands.append((np.array(rows), np.repeat(self.w[i][None], len(rows), 0)))
        self.s = s; return s, f, bands
    def drape(self, s, f, w, pose, foam, frames=45):
        """The shirt as cloth in Blender: hung on the posed body with room to spare, let fall and crease, and then taken back to the resting pose. What lies under the foam is held by it."""
        import bpy
        from pose import skinned
        scene = bpy.context.scene; scene.frame_start, scene.frame_end = 1, frames; scene.render.fps = 24
        def put(name, v, faces): m = bpy.data.meshes.new(name); m.from_pydata(v.tolist(), [], faces); o = bpy.data.objects.new(name, m); scene.collection.objects.link(o); return o
        up = lambda v: v[:, [0, 2, 1]] * [1, -1, 1]; back = lambda v: v[:, [0, 2, 1]] * [1, 1, -1]
        body = put('body', up(skinned(self.v, self.w, BONES, pose)), [[a for a, _ in c] for c in self.cut]); c = body.modifiers.new('c', 'COLLISION'); body.collision.thickness_outer = 0.003; body.collision.cloth_friction = 12; body.collision.use_culling = False
        size = 6.0; used = np.unique([a for c in f for a, _ in c]); to = np.full(len(s), -1); to[used] = np.arange(len(used)); start = skinned(s, w, BONES, pose); body.scale = (size,) * 3  # at several times life size, which the solver likes better
        o = put('shirt', up(start[used]) * size, [[int(to[a]) for a, _ in c] for c in f]); g = o.vertex_groups.new(name='held'); hold = foam(s)
        for a in used:
            if hold[a] > 0: g.add([int(to[a])], float(hold[a]), 'REPLACE')
        m = o.modifiers.new('cloth', 'CLOTH'); k = m.settings; k.quality = 12; k.mass = 0.25; k.tension_stiffness = k.compression_stiffness = 12; k.shear_stiffness = 4; k.bending_stiffness = 0.25; k.vertex_group_mass = 'held'; k.pin_stiffness = 1; k.shrink_min = -0.09; k.shrink_max = -0.09; k.air_damping = 2
        m.collision_settings.collision_quality = 4; m.collision_settings.distance_min = 0.006; m.collision_settings.use_self_collision = True; m.collision_settings.self_distance_min = 0.006; m.point_cache.frame_start, m.point_cache.frame_end = 1, frames
        for i in range(1, frames + 1): scene.frame_set(i)
        e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; v = np.empty(len(used) * 3); e.vertices.foreach_get('co', v); v = back(v.reshape(-1, 3)) / size; out_ = start.copy(); out_[used] = v; far = np.linalg.norm(out_ - start, axis=1); print('draped, moved', far[used].mean().round(4), far[used].max().round(4))
        for q in (o, body): bpy.data.objects.remove(q)
        return skinned(out_, w, BONES, pose, True)
    def vest(self):
        """Foam round the chest, higher in front and behind than under the arms, a belt, a zip, two flat pockets and a strap over each shoulder."""
        s = self.s; trunk = [a for c in self.shirt_f for a, _ in c]; trunk = np.unique(trunk); p = s[trunk]; p = p[self.w[trunk][:, 0] > 0.55]; hip, top = self.at['torso'][1], self.at['shoL'][1]; self.mid = z0 = (self.at['shoL'][2] + self.at['torso'][2]) / 2
        n = 72; a = np.arange(n + 1) / n * 2 * np.pi; levels = np.linspace(hip + 0.06, top + 0.05, 26); ang = np.arctan2(p[:, 0], p[:, 2] - z0); far = np.hypot(p[:, 0], p[:, 2] - z0); R = np.zeros((len(levels), n))
        for i, y in enumerate(levels):
            near = np.abs(p[:, 1] - y) < 0.022; hull = np.stack([p[near, 0], p[near, 2] - z0], 1)
            for j in range(n): d = np.array([np.sin(a[j]), np.cos(a[j])]); R[i, j] = (hull @ d).max()  # how far it reaches that way: foam bridges the hollows
        from scipy.ndimage import gaussian_filter as blur
        R = blur(R, (3.5, 2.5), mode=('nearest', 'wrap')); H = R
        # from how far it reaches each way to points on that rounded outline
        d = np.gradient(np.concatenate([H[:, -3:], H, H[:, :3]], 1), 2 * np.pi / n, axis=1)[:, 3:-3]; t = a[:-1]; X = H * np.sin(t) + d * np.cos(t); Z = H * np.cos(t) - d * np.sin(t)
        close = lambda m: np.concatenate([m, m[:, :1]], 1); X, Z = close(X), close(Z); size = np.hypot(X, Z); nx, nz = np.sin(a), np.cos(a)
        self.bottom = hip + 0.085; front = np.abs(np.cos(a)) ** 1.0; self.head = lambda c: top - 0.095 + 0.075 * smooth(0.25, 0.8, c); high = self.head(np.abs(np.cos(np.arctan2(X[14], Z[14]))))
        def at(y, off): i = np.clip((y - levels[0]) / (levels[1] - levels[0]), 0, len(levels) - 1.001); k = i.astype(int); g = i - k; j = np.arange(n + 1); q = lambda M: M[k, j] * (1 - g) + M[k + 1, j] * g; return np.stack([q(X) + nx * off, y, z0 + q(Z) + nz * off], 1)
        thick = 0.017 + 0.014 * smooth(0.35, 0.8, np.abs(np.cos(np.arctan2(X[10], Z[10])))); side = np.exp(-((np.abs(np.abs(np.arctan2(X[10], Z[10])) - 1.35)) / 0.07) ** 2)
        rows = [(0, 0.001), (0.0, 0.35), (0.012, 0.8), (0.035, 1.0), (0.1, 1), (0.2, 1), (0.3, 1), (0.4, 1), (0.5, 1), (0.6, 1), (0.7, 1), (0.8, 1), (0.88, 1), (0.95, 0.92), (0.985, 0.7), (1, 0.35), (1, 0.001)]
        foam = np.array([at(self.bottom + (high - self.bottom) * u, thick * k * (1 - 0.45 * side) + 0.0015) for u, k in rows]); self.w0 = np.eye(len(BONES))[0]
        parts = [('foam', foam)]; yb = np.full(n + 1, self.bottom + 0.075); belt = np.array([at(yb + dy, thick * (1 - 0.45 * side) + e) for dy, e in ((-0.0125, 0.0), (-0.0125, 0.0035), (0.0125, 0.0035), (0.0125, 0.0))]); parts.append(('web', belt))
        def face(x, y, off):  # a point on the foam's front, x across
            r = at(np.full(n + 1, y), thick * (1 - 0.45 * side)); f = r[r[:, 2] > z0]; o = np.argsort(f[:, 0]); return [x, y, np.interp(x, f[o, 0], f[o, 2]) + off]
        ys = np.linspace(self.bottom + 0.012, high[0] - 0.012, 14); parts.append(('web', np.array([[face(x, y, e) for y in ys] for x, e in ((-0.006, -0.001), (-0.005, 0.0028), (0.005, 0.0028), (0.006, -0.001))])))
        for k in (-1, 1):  # pockets
            cx, w, y0, y1 = k * 0.072, 0.05, self.bottom + 0.1, min(self.bottom + 0.205, high[0] - 0.03); g = np.linspace(-1, 1, 11); edge = lambda q: np.clip((1 - np.abs(q)) * 5, 0, 1) ** 0.5
            parts.append(('foam', np.array([[face(cx + w * u, (y0 + y1) / 2 + (y1 - y0) / 2 * v, -0.002 + 0.013 * edge(u) * edge(v)) for u in g] for v in g]))); parts.append(('web', np.array([[face(cx + w * 0.93 * u, y1 - 0.012 + dy, 0.012 * edge(u * 0.95) + e) for u in g] for dy, e in ((-0.004, 0), (-0.003, 0.002), (0.003, 0.002), (0.004, 0))])))
        # Over each shoulder: the outline of the shirt there, pulled tight
        from scipy.spatial import ConvexHull
        whole = s[np.unique([a for c in self.shirt_f for a, _ in c])]; ends = at(high, thick)
        for k in (-1, 1):
            x = k * min(0.082, abs(self.at['shoL'][0]) * 0.52); near = whole[np.abs(whole[:, 0] - x) < 0.016]; pts = [q for q in near[:, 1:] if q[0] > top - 0.09]
            f = ends[(ends[:, 2] > z0)]; b = ends[(ends[:, 2] < z0)]; fz = f[np.argmin(np.abs(f[:, 0] - x))]; bz = b[np.argmin(np.abs(b[:, 0] - x))]; pts = np.array(pts + [[fz[1] - 0.05, fz[2] - 0.012], [bz[1] - 0.05, bz[2] + 0.014], [fz[1] - 0.01, fz[2] - 0.010], [bz[1] - 0.01, bz[2] + 0.012]])
            h = pts[ConvexHull(pts).vertices]; o = np.arctan2(h[:, 0] - (top - 0.06), h[:, 1] - z0); h = h[np.argsort(o)]; h = h[(h[:, 0] > min(fz[1], bz[1]) - 0.055)]; d = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(h, axis=0).T))]); t = np.linspace(0, d[-1], 34); q = np.stack([np.interp(t, d, h[:, 0]), np.interp(t, d, h[:, 1])], 1)
            for _ in range(3): q[1:-1] = 0.5 * q[1:-1] + 0.25 * (q[:-2] + q[2:])
            tuck = lambda a, s: np.array([a + [-0.012 * i, -s * 0.007 * i] for i in (1, 2, 3)]); q = np.vstack([tuck(q[0], np.sign(q[0][1] - z0))[::-1], q, tuck(q[-1], np.sign(q[-1][1] - z0))])  # its ends go down behind the foam's edge
            g = np.gradient(q, axis=0); g /= np.linalg.norm(g, axis=1, keepdims=True); m = np.stack([g[:, 1], -g[:, 0]], 1); m = m if (m[17][0] > 0) else -m; rows = []
            for u, e in ((-1, 0.001), (-1, 0.009), (-0.85, 0.013), (0, 0.0145), (0.85, 0.013), (1, 0.009), (1, 0.001)): rows.append(np.stack([np.full(len(q), x + 0.029 * u * (k)), q[:, 0] + m[:, 0] * e - 0.10 * max(0, u) * 0.029 * 4 * smooth(top - 0.03, top + 0.03, q[:, 0]), q[:, 1] + m[:, 1] * e], 1))
            parts.append(('strap', np.array(rows)))
        return parts
