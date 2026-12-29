"""What people.py starts from: MakeHuman's CC0 base mesh with its shapes for age, sex and features, things fitted to it, and the hats and sunglasses, which are ours and worked out from
each head, so that a hat's band goes round the forehead above the brows whatever the head is like. Imported with the same arguments as people.py. MAKEHUMAN is the `data` folder of its
Blender add-on MPFB, SYSTEM the unpacked "MakeHuman system assets"; only their data is read.

Lengths in metres. A head faces +z with its left at +x, its eyes at EYE."""
import gzip, json, os, sys
import numpy as np
from PIL import Image
import bpy  # brings mathutils
from mathutils import Vector
from mathutils.bvhtree import BVHTree

MH, SYS, OUT = sys.argv[1:4]
EYE = np.array([0, 0.132, 0.074])  # between the eyes
lin = lambda h: np.array([(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)]) ** 2.2
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))


def obj(path, group=None):
    v, vt, faces, on = [], [], [], group is None
    for l in open(path, encoding='utf-8', errors='replace'):
        p = l.split()
        if not p: continue
        if p[0] == 'v': v.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': vt.append([float(x) for x in p[1:3]])
        elif p[0] == 'g' and group: on = p[1] == group
        elif p[0] == 'f' and on: faces.append([tuple(int(x) - 1 for x in c.split('/')[:2]) for c in p[1:]])
    return np.array(v), np.array(vt), faces


BASE, BASE_UV, BASE_F = obj(f'{MH}/3dobjs/base.obj', 'body')


def person(spec):
    v = BASE.copy()
    def add(name, k):
        for l in gzip.open(f'{MH}/targets/{name}.target.gz', 'rt'):
            p = l.split()
            if len(p) == 4 and p[0] != '#': v[int(p[0])] += k * np.array([float(x) for x in p[1:]])
    for age, k in (('young', 1 - spec['old']), ('old', spec['old'])):
        add(f"macrodetails/caucasian-{spec['sex']}-{age}", k); add(f"macrodetails/universal-{spec['sex']}-{age}-averagemuscle-averageweight", k)
    smile = spec.get('face') or {'mouth-corner-puller': 0.75, 'mouth-elevation': 0.1, 'eye-left-slit': 0.3, 'eye-right-slit': 0.3, 'eyebrows-left-inner-up': 0.22, 'eyebrows-right-inner-up': 0.22}  # at ease, in the sun
    for name, k in smile.items(): add(f'expression/units/caucasian/{name}', k * spec.get('smile', 1))
    for name, k in spec['shape'].items():
        if name[0] == '*': d, n = name[1:].split('/'); [add(f'{d}/{s}-{n}', k) for s in 'lr']
        else: add(name, k)
    return v


def worn(folder, body):  # something fitted to the body: each of its points hangs from three of the body's
    d = os.path.join(SYS, folder); clo = next(f for f in os.listdir(d) if f.endswith('.mhclo')); scale, points, on = {}, [], False; mesh = None
    for l in open(f'{d}/{clo}', encoding='utf-8', errors='replace'):
        p = l.split()
        if not p or p[0] == '#': continue
        if p[0] == 'obj_file': mesh = p[1]
        elif p[0].endswith('_scale'): scale['xyz'.index(p[0][0])] = (int(p[1]), int(p[2]), float(p[3]))
        elif p[0] == 'verts': on = True
        elif on and p[0].lstrip('-').isdigit(): points.append(p)
        elif on and p[0] not in ('material', 'vertexboneweights_file'): on = False
    k = np.array([abs(body[scale[i][0]][i] - body[scale[i][1]][i]) / scale[i][2] if i in scale else 1 for i in range(3)])
    v = np.array([body[int(p[0])] if len(p) < 9 else sum(body[int(p[i])] * float(p[3 + i]) for i in range(3)) + np.array([float(x) for x in p[6:9]]) * k for p in points])
    _, vt, f = obj(f'{d}/{mesh}'); pic = next((f'{d}/{x}' for x in sorted(os.listdir(d)) if x.endswith('.png') and 'normal' not in x), None)
    return v, vt, f, pic


class Part:  # one surface: corners made one where place and picture agree
    def __init__(self, name, v, vt, faces, picture, **look):
        key, self.p, self.uv, self.i, self.src = {}, [], [], [], []; self.name, self.picture, self.look = name, picture, look
        for f in faces:
            c = []
            for a, t in f:
                if (a, t) not in key: key[a, t] = len(self.p); self.p.append(v[a]); self.uv.append(vt[t]); self.src.append(a)
                c.append(key[a, t])
            for k in range(1, len(c) - 1): self.i += [c[0], c[k], c[k + 1]]
        self.p = np.array(self.p); self.uv = np.array(self.uv); self.i = np.array(self.i).reshape(-1, 3); self.src = np.array(self.src); self.shade = np.ones(len(self.p))
    def normals(self):
        a, b, c = (self.p[self.i[:, k]] for k in range(3)); n = np.cross(b - a, c - a); whole = np.zeros((self.src.max() + 1, 3))
        for k in range(3): np.add.at(whole, self.src[self.i[:, k]], n)
        w = whole[self.src]; return w / np.maximum(np.linalg.norm(w, axis=1, keepdims=True), 1e-12)


def grid(rows, name, picture, close=True, **look):  # rows of points, as a surface; both u and v from 0 to 1. close: the last column lies on the first
    r = np.array(rows); a, b = r.shape[:2]; vt = np.array([[j / (b - 1), i / (a - 1)] for i in range(a) for j in range(b)]); w = lambda i, j: (i * b + (j % (b - 1) if close else j), i * b + j)
    return Part(name, r.reshape(-1, 3), vt, [[w(i, j), w(i, j + 1), w(i + 1, j + 1), w(i + 1, j)] for i in range(a - 1) for j in range(b - 1)], picture, **look)


def cloth(colour, seams, rows):  # a hat's picture: a weave, its panels' seams with a stitch either side, and rows of stitching (heights 0 to 1)
    n = 512; y, x = np.mgrid[0:n, 0:n] / n; rng = np.random.default_rng(4)
    from scipy.ndimage import gaussian_filter as blur
    k = 1 + 0.05 * np.sin(x * n * np.pi / 2) * np.sin(y * n * np.pi / 2) + 1.2 * blur(rng.standard_normal((n, n)), 9, mode='wrap') + 2.5 * blur(rng.standard_normal((n, n)), 30, mode='wrap')
    line = lambda d, w: np.exp(-(d / w) ** 2)
    if seams:
        d = (np.abs(((x * seams) % 1) - 0.5) - 0.5) / seams; k -= 0.35 * line(d, 0.0022)
        for s in (-1, 1): k += 0.12 * line(d + s * 0.008, 0.0016) * (np.sin(y * 260) > -0.3)
    for at in rows: k -= 0.14 * line(y - at, 0.003) * (np.sin(x * 700) > -0.5)
    return Image.fromarray((np.clip(lin(colour) * k[..., None], 0, 1) ** (1 / 2.2) * 255).astype('uint8'))


class Hat:
    def __init__(self, kind, skin):
        self.kind = kind; p = skin.p; self.n = 72; self.a = np.arange(self.n + 1) / self.n * 2 * np.pi
        front = EYE[1] + (0.047 if kind == 'cap' else 0.05); back = EYE[1] + (0.008 if kind == 'cap' else 0.016)  # the band: over the brows, and low behind
        zf, zb = p[p[:, 1] > EYE[1] + 0.03][:, 2].max(), p[p[:, 1] > EYE[1]][:, 2].min(); self.c = (zf + zb) / 2 - 0.002
        self.band = lambda z: front + (back - front) * np.clip((zf - z) / (zf - zb), -0.6, 1.2)
        over = p[p[:, 1] > self.band(p[:, 2]) - 0.004]; self.top = over[:, 1].max() + (0.013 if kind == 'cap' else 0.02)
        ang = np.arctan2(over[:, 0], over[:, 2] - self.c); far = np.hypot(over[:, 0], over[:, 2] - self.c)
        near = np.array([far[np.abs(np.angle(np.exp(1j * (ang - t)))) < 0.14].max() for t in self.a[:-1]]); w = np.exp(-(np.minimum(np.arange(self.n), self.n - np.arange(self.n)) / 3.0) ** 2); w /= w.sum()
        self.r = np.real(np.fft.ifft(np.fft.fft(near) * np.fft.fft(w))) + (0.007 if kind == 'cap' else 0.009); self.r = np.append(self.r, self.r[0])
    def reach(self, x, z): return np.interp(np.arctan2(x, z - self.c) % (2 * np.pi), self.a, self.r)
    def dome(self, u):  # u from 0 at the band to 1 on top: how far out of the band's reach, and how high of the way up
        q = u * np.pi / 2; return (np.cos(q) ** 0.62, np.sin(q) ** 1.05) if self.kind == 'cap' else (np.cos(q) ** 0.42 * (1 - 0.1 * np.sin(q)), np.sin(q) ** 1.25)
    def within(self, p, gap=0.9):  # hair pressed down under it, and drawn in just below it
        p = p.copy(); out = np.hypot(p[:, 0], p[:, 2] - self.c); b = self.band(p[:, 2]); reach = self.reach(p[:, 0], p[:, 2]); h = np.clip((p[:, 1] - b) / (self.top - b), 0, None)
        level = np.minimum(h, 0.93); lim = reach * (1 - level ** 2.6) ** (0.5 if self.kind == 'cap' else 0.36) * gap; p[:, 1] = np.where(p[:, 1] > b, b + level * (self.top - b) * 0.94, p[:, 1])
        k = np.where(p[:, 1] > b - 0.002, np.minimum(1, lim / np.maximum(out, 1e-6)), 1); under = smooth(-0.045, 0, p[:, 1] - b); most = reach * (0.94 + 0.3 * (1 - under)); k = np.where(p[:, 1] <= b - 0.002, np.minimum(1, most / np.maximum(out, 1e-6)), k)
        p[:, 0] *= k; p[:, 2] = self.c + (p[:, 2] - self.c) * k; return p
    def parts(self, colour):
        a = self.a; x0, z0 = np.sin(a) * self.r, self.c + np.cos(a) * self.r; yb = self.band(z0); six = 0.0012 * np.exp(-((np.abs(((a / (2 * np.pi) * 6) % 1) - 0.5) - 0.5) / 0.05) ** 2)
        def crown(inset, rows=20):
            out = [];
            for u in np.linspace(0, 1, rows):
                k, h = self.dome(min(u, 0.9999)); rad = (self.r - inset - six * k) * k + 0.0008 * np.sin(3 * a + 7 * u) * k * (self.kind != 'cap') * 2; y = yb + (self.top - inset - yb) * h; out.append(np.stack([np.sin(a) * rad, y, self.c + np.cos(a) * rad], 1))
            return out
        pic = cloth(colour, 6, [0.035, 0.07]); dress = dict(rough=0.95)
        # The crown, and its lining
        bits = [grid(crown(0), 'hat', pic, **dress), grid(crown(0.0045, 12)[::-1], 'hat', pic, **dress)]
        if self.kind == 'cap':
            t = np.linspace(-1.02, 1.02, 33); long = 0.068; rows = []
            for lift in (0, 1):
                face = []
                for k in np.linspace(0, 1, 12):
                    r = np.interp(t % (2 * np.pi), a, self.r) - 0.002; x, z = np.sin(t) * r, self.c + np.cos(t) * r; go = long * np.cos(t / 1.02 * np.pi / 2) ** 0.55 * k
                    y = self.band(z) + 0.003 + lift * 0.0028 - 0.017 * k * np.cos(t / 1.02 * np.pi / 2) ** 0.6 + 0.0 * t - 0.012 * (np.sin(t) / np.sin(1.02)) ** 2 * k
                    face.append(np.stack([x * (1 - 0.06 * k), y, z + go], 1))
                rows.append(face)
            whole = rows[0] + rows[1][::-1]; bits.append(grid(whole, 'hat', cloth(colour, 0, [0.08, 0.16, 0.24, 0.32, 0.4, 0.46]), close=False, **dress))
            c = [[np.sin(q) * 0.007 * k, self.top - 0.0005 + 0.004 * np.sqrt(max(0, 1 - k * k)), self.c + np.cos(q) * 0.007 * k] for k in (1, 0.9, 0.6, 0.001) for q in np.linspace(0, 2 * np.pi, 13)]; bits.append(grid(np.array(c).reshape(4, 13, 3), 'hat', pic, **dress))
        else:
            wide, droop, wave = (0.062, 0.020, 0.0035) if self.kind == 'brim' else (0.086, 0.034, 0.008); ahead = np.clip(np.cos(a), 0, 1) ** 1.5  # over the face the brim stands out clear of the eyes
            def brim(under):
                out = []
                for k in np.linspace(0, 1, 13):
                    fall = droop * (1 - 0.72 * ahead) * k ** 1.7; wv = k ** 1.6 * wave * (np.sin(3 * a + 0.9) + 0.6 * np.sin(5 * a + 2.1) + 0.35 * np.sin(8 * a)) * (1 - 0.65 * ahead); rad = self.r + wide * k * (1 + 0.03 * np.sin(2 * a + 1)) - (0.001 if under else 0)
                    out.append(np.stack([np.sin(a) * rad, yb - fall + wv - (0.0022 if under else 0) + 0.0005, self.c + np.cos(a) * rad], 1))
                return out
            bits.append(grid(brim(True) + brim(False)[::-1], 'hat', cloth(colour, 0, [0.03, 0.1, 0.17, 0.24, 0.31, 0.38, 0.62, 0.69, 0.76, 0.83, 0.9, 0.97]), **dress))
        return bits


def shades(eyes, skin):  # wrapped a little round the face, on the nose, with arms to the ears
    bits, black = [], Image.new('RGB', (8, 8), '#101113'); p = skin.p; ear = [p[(np.sign(p[:, 0]) == s) & (np.abs(p[:, 0]) > 0.066) & (np.abs(p[:, 1] - EYE[1]) < 0.02)] for s in (-1, 1)]
    curve = lambda x: -9.0 * x * x  # how the front falls back to the sides
    def tube(points, r, sides=8):
        q = np.array(points); t = np.gradient(q, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); s = np.cross(t, [0.13, 0.98, 0.1]); s /= np.linalg.norm(s, axis=1, keepdims=True); u = np.cross(s, t); w = np.linspace(0, 2 * np.pi, sides + 1); r = np.broadcast_to(r, (len(q), 2))
        return grid([[q[i] + s[i] * np.cos(k) * r[i][0] + u[i] * np.sin(k) * r[i][1] for k in w] for i in range(len(q))], 'shades', black, rough=0.35)
    for s, e, g in zip((-1, 1), eyes, ear):
        near = p[(np.abs(p[:, 0] - e[0]) < 0.026) & (np.abs(p[:, 1] - e[1]) < 0.022)]; z = max((near[:, 2] - curve(near[:, 0])).max(), 0) + 0.002; c = np.array([e[0] * 1.02, e[1] - 0.003]); w = np.linspace(0, 2 * np.pi, 41)
        edge = lambda k: np.stack([c[0] + k * 0.026 * np.sign(np.cos(w)) * np.abs(np.cos(w)) ** 0.75, c[1] + k * 0.0175 * np.sign(np.sin(w)) * np.abs(np.sin(w)) ** 0.8 * (1 + 0.1 * np.cos(w) * s)], 1)
        lens = [[[x, y, z + curve(x) + 0.0015 * (1 - k * k)] for x, y in edge(k)] for k in (0.001, 0.35, 0.7, 1.0)]; bits.append(grid(lens if s > 0 else lens, 'shades', black, rough=0.08))
        ring = np.array([[x, y, z + curve(x)] for x, y in edge(1.0)]); bits.append(tube(ring, (0.0016, 0.002)))
        hinge = np.array([c[0] + s * 0.027, c[1] + 0.008, z + curve(c[0] + s * 0.027) - 0.001]); far = np.array([g[np.argmax(np.abs(g[:, 0]))][0] * 0.93, EYE[1] + 0.012, g[:, 2].mean() - 0.004]); q = np.linspace(0, 1, 9)[:, None]
        bow = hinge * (1 - q) + far * q; bow[:, 0] += s * 0.006 * np.sin(q[:, 0] * np.pi); bits.append(tube(np.vstack([bow, far + [0, -0.012, -0.012]]), (0.0014, 0.003)))
    zz = z; bits.append(tube([[x, EYE[1] + 0.002 + 0.004 * (1 - (x / 0.009) ** 2), zz + curve(x) + 0.0005] for x in np.linspace(-0.009, 0.009, 7)], (0.0016, 0.0022))); return bits


def occlude(parts):  # the light each point gets from around it, from 0 to 1, by rays
    solid = [q for q in parts if q.name != 'lashes']; v = np.vstack([q.p for q in solid]); off = np.cumsum([0] + [len(q.p) for q in solid]); tree = BVHTree.FromPolygons(v.tolist(), np.vstack([q.i + o for q, o in zip(solid, off)]).tolist())
    k = np.arange(48) + 0.5; z = np.sqrt(1 - k / 48); r = np.sqrt(k / 48); t = np.pi * (1 + 5 ** 0.5) * k; rays = np.stack([r * np.cos(t), r * np.sin(t), z], 1)
    for q in parts:
        few = rays[1::4] if q.name == 'hair' else rays
        for i, (p, n) in enumerate(zip(q.p, q.normals())):
            s = np.cross(n, [0.3, 0.9, 0.31]); s /= np.linalg.norm(s) + 1e-9; m = np.stack([s, np.cross(n, s), n]); o = Vector(p + n * 0.0012); got = 0
            for d in few @ m: h = tree.ray_cast(o, Vector(d), 0.13); got += 1 if h[3] is None else (h[3] / 0.13) ** 1.0 * 0.6
            q.shade[i] = q.look.get('least', 0.12) + (1 - q.look.get('least', 0.12)) * got / len(few)
