"""The kayakers' heads: python heads.py MAKEHUMAN SYSTEM OUT [NAME ...]. Writes OUT/head-NAME.gltf and its pictures for heads.mjs to pack.

The faces are MakeHuman's: its base mesh, its shapes for age, sex and features, its skins, eyes, brows, lashes and hair, all released as CC0 (docs/assets.md).
MAKEHUMAN is the `data` folder of its Blender add-on MPFB, SYSTEM the unpacked "MakeHuman system assets". Only its data is read. The hats and the sunglasses are ours,
worked out from each head, so that a hat's band goes round the forehead above the brows whatever the head is like.
Nobody in particular: the features are picked to be ordinary and unlike each other, not from anyone's photograph.

Lengths in metres. A head faces +z with its left at +x; its origin is the top of the spine as race/figure.js has it, the eyes at EYE.
"""
import gzip, json, os, sys
import numpy as np
from PIL import Image
import bpy  # brings mathutils
from mathutils import Vector
from mathutils.bvhtree import BVHTree

MH, SYS, OUT = sys.argv[1:4]
EYE = np.array([0, 0.132, 0.074])  # between the eyes
SEAT = [0.058, 0.05, -0.034, -0.012]  # what the neck keeps within where it goes down the collar: half width, half depth, height, z

# old: 0 is 25 years, 1 is 90. shape: targets and how much of each (l- and r- both, where a name begins with *).
PEOPLE = {
    'cap': dict(sex='male', old=0.2, skin='young_caucasian_male2', hair='short02', tint='#33231a', eyes='brown', brow='eyebrow009', hat='cap', cloth='#1d2840',
                shape={'head/head-oval': 0.4, 'chin/chin-width-incr': 0.2, 'nose/nose-scale-vert-incr': 0.15, 'nose/nose-hump-incr': 0.15}),
    'shades': dict(sex='male', old=0.5, skin='middleage_caucasian_male', hair='short02', tint='#8b8983', eyes='grey', brow='eyebrow009', shades=True,
                   shape={'head/head-square': 0.35, 'head/head-fat-incr': 0.25, 'nose/nose-width1-incr': 0.3, 'nose/nose-scale-horiz-incr': 0.2, 'chin/chin-height-incr': 0.15}),
    'wetsuit': dict(sex='female', old=0.1, skin='young_caucasian_female2', hair='ponytail01', tint='#3a271c', eyes='brownlight', brow='eyebrow001',
                    shape={'head/head-oval': 0.5, 'nose/nose-point-up': 0.2, '*cheek/cheek-bones-incr': 0.2}),
    'whitehat': dict(sex='female', old=0.12, skin='young_caucasian_female', hair='bob01', tint='#3d2a1f', eyes='brown', brow='eyebrow011', hat='brim', cloth='#e6e3da',
                     shape={'head/head-round': 0.45, 'mouth/mouth-scale-horiz-incr': 0.2, 'nose/nose-scale-vert-decr': 0.2}),
    'greenhat': dict(sex='female', old=0.48, skin='middleage_caucasian_female', hair='bob02', tint='#8b7b69', eyes='grey', brow='eyebrow004', hat='floppy', cloth='#7d8b78',
                     shape={'head/head-round': 0.25, 'nose/nose-curve-convex': 0.2, 'chin/chin-prominent-incr': 0.15}),
}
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


def coloured(path, tint, size, deep=1.0):  # hair of another colour: its own light and dark over the tint
    im = Image.open(path).convert('RGBA').resize((size, size), Image.LANCZOS); a = np.asarray(im).astype(float) / 255; l = (a[..., :3] ** 2.2) @ [0.3, 0.6, 0.1]; m = np.average(l, weights=a[..., 3] + 1e-6); k = np.clip(0.35 + 0.65 * l / m, 0.2, 2.2) ** deep
    a[..., :3] = np.clip(lin(tint) * k[..., None], 0, 1) ** (1 / 2.2); return Image.fromarray((a * 255).astype('uint8'))


def occlude(parts):  # the light each point gets from around it, from 0 to 1, by rays
    solid = [q for q in parts if q.name != 'lashes']; v = np.vstack([q.p for q in solid]); off = np.cumsum([0] + [len(q.p) for q in solid]); tree = BVHTree.FromPolygons(v.tolist(), np.vstack([q.i + o for q, o in zip(solid, off)]).tolist())
    k = np.arange(48) + 0.5; z = np.sqrt(1 - k / 48); r = np.sqrt(k / 48); t = np.pi * (1 + 5 ** 0.5) * k; rays = np.stack([r * np.cos(t), r * np.sin(t), z], 1)
    for q in parts:
        few = rays[1::4] if q.name == 'hair' else rays
        for i, (p, n) in enumerate(zip(q.p, q.normals())):
            s = np.cross(n, [0.3, 0.9, 0.31]); s /= np.linalg.norm(s) + 1e-9; m = np.stack([s, np.cross(n, s), n]); o = Vector(p + n * 0.0012); got = 0
            for d in few @ m: h = tree.ray_cast(o, Vector(d), 0.13); got += 1 if h[3] is None else (h[3] / 0.13) ** 1.0 * 0.6
            q.shade[i] = q.look.get('least', 0.12) + (1 - q.look.get('least', 0.12)) * got / len(few)


def trim(faces, v, off):  # leave these faces out, and run the cut they leave smooth
    from collections import Counter, defaultdict
    edges = lambda fs: Counter(tuple(sorted((c[k][0], c[k - 1][0]))) for c in fs for k in range(len(c))); left = [c for c in faces if not off(np.mean([v[a] for a, _ in c], 0))]; was, now, by, v = edges(faces), edges(left), defaultdict(set), v.copy()
    for (a, b), n in now.items():
        if n == 1 and was[a, b] == 2: by[a].add(b); by[b].add(a)
    for _ in range(25): v[list(by)] = [v[a] * 0.4 + 0.6 * np.mean([v[b] for b in n], 0) if len(n) > 1 else v[a] for a, n in by.items()]
    return left, v


def paint(skin, tone, tint, brow):  # on the skin's picture: the eyebrows, and the scalp's dark roots turned to the hair's own colour
    n = skin.picture.size[0]; at = np.full((n, n, 3), np.nan); uv = np.stack([skin.uv[:, 0], 1 - skin.uv[:, 1]], 1) * n
    for t in skin.i:  # where on the head each point of the picture is
        a, b, c = uv[t]; x0, y0 = np.floor(uv[t].min(0)).astype(int); x1, y1 = np.ceil(uv[t].max(0)).astype(int) + 1; y, x = np.mgrid[max(y0, 0):min(y1, n), max(x0, 0):min(x1, n)]; d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(d) < 1e-9 or not x.size: continue
        px, py = x + 0.5 - a[0], y + 0.5 - a[1]; u = (px * (c[1] - a[1]) - (c[0] - a[0]) * py) / d; w = ((b[0] - a[0]) * py - px * (b[1] - a[1])) / d; on = (u > -0.02) & (w > -0.02) & (u + w < 1.02); p = skin.p[t]
        at[y[on], x[on]] = p[0] + u[on][:, None] * (p[1] - p[0]) + w[on][:, None] * (p[2] - p[0])
    pic = np.asarray(skin.picture).astype(float) / 255; pic = pic ** 2.2; X, Y, Z = at[..., 0], at[..., 1], at[..., 2]; light = np.clip(pic.mean(-1) / tone.mean(), 0.05, 1)
    with np.errstate(invalid='ignore'):
        scalp = np.nan_to_num(np.maximum(smooth(0.05, 0.02, Z) * smooth(-0.05, -0.02, Y - EYE[1]), smooth(0.042, 0.052, Y - EYE[1])) * (1 - smooth(-0.03, 0.0, Z) * smooth(0.074, 0.08, np.abs(X)))); near = np.abs(Y - EYE[1] - 0.02) < 0.03; near &= Z > 0.03
    k = (scalp * smooth(0.95, 0.6, light))[..., None]; pic = pic * (1 - k) + tint * 0.8 * k
    tree = BVHTree.FromPolygons(brow.p.tolist(), brow.i.tolist()); hair = np.asarray(brow.picture).astype(float) / 255; m = hair.shape[0]
    for y, x in zip(*np.nonzero(near)):
        h = tree.ray_cast(Vector(at[y, x] + [0, 0, 0.03]), Vector((0, 0, -1)), 0.06)
        if h[2] is None: continue
        t = brow.i[h[2]]; p = brow.p[t]; q = np.linalg.lstsq(np.stack([p[1] - p[0], p[2] - p[0]], 1), np.array(h[0]) - p[0], rcond=None)[0]; g = brow.uv[t[0]] + q[0] * (brow.uv[t[1]] - brow.uv[t[0]]) + q[1] * (brow.uv[t[2]] - brow.uv[t[0]])
        i, j = int((1 - g[1]) * m), int(g[0] * m); c = hair[max(i - 2, 0):i + 3, max(j - 2, 0):j + 3].reshape(-1, 4)
        if len(c): o = c[:, 3].mean() * 0.85; pic[y, x] = pic[y, x] * (1 - o) + lin_of(c) * o
    skin.picture = Image.fromarray((np.clip(pic, 0, 1) ** (1 / 2.2) * 255).astype('uint8'))
lin_of = lambda c: (c[:, :3] ** 2.2 * c[:, 3:]).sum(0) / (c[:, 3].sum() + 1e-6)


SPOTS = dict(skin=(0, 0, 1024, 1024), hair=(1024, 0, 1024, 1024), hat=(0, 1024, 512, 512), hat2=(512, 1024, 512, 512), lashes=(1024, 1024, 256, 256), eyes=(1280, 1024, 256, 256), shades=(1536, 1024, 64, 64), shades2=(1600, 1024, 64, 64), hat3=(1664, 1024, 64, 64))
def gather(parts):  # one surface with one picture, so that a head is one draw; the roughness has a small one of its own
    W, H = 2048, 1536; colour, rough, got, p, uv, idx, shade, nor, o = Image.new('RGBA', (W, H), (120, 100, 85, 255)), Image.new('RGB', (W // 8, H // 8)), {}, [], [], [], [], [], 0; colour.paste((0, 0, 0, 0), (1024, 0, 2048, 1024)); colour.paste((0, 0, 0, 0), (1024, 1024, 1280, 1280))
    for q in parts:
        key = next(k for k in SPOTS if k.rstrip('23') == q.name and got.get(k, id(q.picture)) == id(q.picture) and (q.name != 'shades' or (k == 'shades2') == (q.look['rough'] < 0.2))); got[key] = id(q.picture); x, y, w, h = SPOTS[key]
        im = q.picture.convert('RGBA').resize((w, h), Image.LANCZOS)
        if q.name in ('hair', 'lashes'):  # the colour carried out past the edges of the locks, so that no other colour shows there from afar
            a = np.asarray(im).astype(float); from scipy.ndimage import distance_transform_edt as edt; near = edt(a[..., 3] < 60, return_distances=False, return_indices=True); b = a[near[0], near[1]]; b[..., 3] = a[..., 3]; im = Image.fromarray(b.astype('uint8'))
        colour.paste(im, (x, y)); rough.paste((255, int(q.look['rough'] * 255), 0), (x // 8, y // 8, (x + w) // 8, (y + h) // 8)); u = np.clip(q.uv, 3 / w, 1 - 3 / w)
        p.append(q.p); nor.append(q.normals()); shade.append(q.shade); idx.append(q.i + o); o += len(q.p); uv.append(np.stack([(x + u[:, 0] * w) / W, 1 - (y + (1 - u[:, 1]) * h) / H], 1))
    one = Part.__new__(Part); one.name, one.look, one.picture, one.rough = 'head', {}, colour, rough; one.p, one.uv, one.i, one.shade = np.vstack(p), np.vstack(uv), np.vstack(idx), np.concatenate(shade); n = np.vstack(nor); one.normals = lambda: n; return one


def write(name, parts, out):
    blob, views, acc, prims, mats, tex, images = b'', [], [], [], [], [], []
    def put(a, kind, ct, target):
        nonlocal blob; a = np.ascontiguousarray(a); views.append(dict(buffer=0, byteOffset=len(blob), byteLength=a.nbytes, target=target)); d = dict(bufferView=len(views) - 1, componentType=ct, count=len(a) if kind != 'SCALAR' else a.size, type=kind)
        if kind == 'VEC3' and target == 34962: d.update(min=a.min(0).tolist(), max=a.max(0).tolist())
        acc.append(d); blob += a.tobytes() + b'\0' * (-a.nbytes % 4); return len(acc) - 1
    for k, q in enumerate(parts):
        for im, kind in ((q.picture, 'colour'), (q.rough, 'rough')): f = f'{out}/head-{name}-{kind}.png'; im.save(f); im.save(f[:-3] + 'webp', quality=88, exact=True); im.resize((im.size[0] // 4, im.size[1] // 4), Image.LANCZOS).save(f[:-4] + '-lite.webp', quality=88, exact=True); images.append(dict(uri=os.path.basename(f), name=kind)); tex.append(dict(source=len(images) - 1))
        mats.append(dict(name=q.name, pbrMetallicRoughness=dict(baseColorTexture=dict(index=0), metallicRoughnessTexture=dict(index=1), metallicFactor=0, roughnessFactor=1), alphaMode='MASK', alphaCutoff=0.4, doubleSided=True)); uv = np.stack([q.uv[:, 0], 1 - q.uv[:, 1]], 1); f4 = lambda a: np.asarray(a, dtype='<f4')
        prims.append(dict(material=k, indices=put(q.i.astype('<u4').ravel(), 'SCALAR', 5125, 34963), attributes=dict(POSITION=put(f4(q.p), 'VEC3', 5126, 34962), NORMAL=put(f4(q.normals()), 'VEC3', 5126, 34962), TEXCOORD_0=put(f4(uv), 'VEC2', 5126, 34962), COLOR_0=put(f4(np.repeat(q.shade[:, None], 3, 1)), 'VEC3', 5126, 34962))))
    open(f'{out}/head-{name}.bin', 'wb').write(blob)
    json.dump(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=[0])], nodes=[dict(mesh=0, name=name)], meshes=[dict(name=name, primitives=prims)], materials=mats, textures=tex, images=images, accessors=acc, bufferViews=views, buffers=[dict(uri=f'head-{name}.bin', byteLength=len(blob))]), open(f'{out}/head-{name}.gltf', 'w'))


def make(name):
    s = PEOPLE[name]; body = person(s); eyes = worn('eyes/low-poly', body)[0]; mid = [eyes[eyes[:, 0] * k > 0].mean(0) for k in (-1, 1)]; at = (mid[0] + mid[1]) / 2; place = lambda v: (v - at) * 0.1 + EYE; q = place(body)
    F = [f for f in BASE_F if all(q[a][1] > -0.055 for a, _ in f) and all(abs(q[a][0]) < 0.12 for a, _ in f)]
    w, d, low, zc = SEAT; k = np.minimum(1, 1 / np.maximum(np.sqrt((q[:, 0] / w) ** 2 + ((q[:, 2] - zc) / d) ** 2), 1e-6)); t = smooth(low + 0.055, low + 0.015, q[:, 1]); f = 1 + (k - 1) * t; q[:, 0] *= f; q[:, 2] = zc + (q[:, 2] - zc) * f
    skin = Part('skin', q, BASE_UV, F, None, rough=0.55); d = f"{SYS}/skins/{s['skin']}"; im = Image.open(f"{d}/{next(x for x in os.listdir(d) if x.endswith('.png'))}").convert('RGB')
    lo, hi = skin.uv.min(0) - 0.002, skin.uv.max(0) + 0.002; lo, hi = np.maximum(lo, 0), np.minimum(hi, 1); W, H = im.size; skin.picture = im.crop((int(lo[0] * W), int((1 - hi[1]) * H), int(hi[0] * W), int((1 - lo[1]) * H))).resize((1024, 1024), Image.LANCZOS); skin.uv = (skin.uv - lo) / (hi - lo)
    a = np.asarray(skin.picture).astype(float) / 255; cheek = (np.abs(np.abs(skin.p[:, 0]) - 0.045) < 0.012) & (np.abs(skin.p[:, 1] - EYE[1] + 0.045) < 0.012) & (skin.p[:, 2] > 0.02); tone = np.mean([a[int((1 - v) * 1023), int(u * 1023)] ** 2.2 for u, v in skin.uv[cheek]], 0)
    parts = [skin]; v, vt, f, _ = worn('eyes/low-poly', body); pic = Image.open(f"{SYS}/eyes/materials/{s['eyes']}_eye.png").convert('RGB').resize((256, 256), Image.LANCZOS); parts.append(Part('eyes', place(v), vt, f, pic, rough=0.12))
    v, vt, f, p = worn(f"eyebrows/{s['brow']}", body); paint(skin, tone, lin(s['tint']), Part('brows', place(v), vt, f, coloured(p, s.get('brows', s['tint']), 1024, 0.5)))
    v, vt, f, p = worn('eyelashes/eyelashes01', body); parts.append(Part('lashes', place(v), vt, f, coloured(p, '#1c1410', 256, 0.3), rough=0.8))
    hat = Hat(s['hat'], skin) if s.get('hat') else None; v, vt, f, p = worn(f"hair/{s['hair']}", body); v = place(v)
    if hat: v = hat.within(v); bare = lambda p: abs(p[0]) < 0.054 and p[2] > 0.03 and p[1] < hat.band(p[2]) + 0.004; f, v = trim(f, v, bare)  # no fringe under a hat
    parts.append(Part('hair', v, vt, f, coloured(p, s['tint'], 1024), rough=0.6, least=0.45))
    if hat: parts += hat.parts(s['cloth'])
    if s.get('shades'): parts += shades([place(mid[0]), place(mid[1])], skin)
    occlude(parts); write(name, [gather(parts)], OUT); print(name, [(x.name, len(x.i)) for x in parts], flush=True); return '#' + ''.join(f'{int(round(c ** (1 / 2.2) * 255)):02x}' for c in tone)


if __name__ == '__main__': names = sys.argv[4:] or list(PEOPLE); tones = {n: make(n) for n in names}; print(tones)
