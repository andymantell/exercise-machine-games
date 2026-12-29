"""Skin, eyes and hair for people.py. The skin is painted here on MakeHuman's layout, from where each point of the picture lies on the head: its own CC0 skins are photographs with lashes,
light and shade in them, which read as a mask. Lengths in metres, in the head's axes (heads.py): +z ahead, +x its left, the eyes at EYE."""
import numpy as np
import bpy
from PIL import Image, ImageDraw
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from scipy.ndimage import distance_transform_edt, gaussian_filter as blur, map_coordinates

unit = lambda v: np.asarray(v, float) / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
srgb = lambda c: np.clip(c, 0, 1) ** (1 / 2.2)
lin = lambda h: np.array([(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)]) ** 2.2


def rounded(v, vt, faces, extra, levels=1):
    """Blender's subdivision surface, which these meshes are made for. extra: numbers a point (such as weights) carried through. Returns the same four."""
    used = sorted({a for c in faces for a, _ in c}); to = {a: i for i, a in enumerate(used)}; m = bpy.data.meshes.new('m'); m.from_pydata(v[used].tolist(), [], [[to[a] for a, _ in c] for c in faces]); uv = m.uv_layers.new(name='uv'); uv.data.foreach_set('uv', np.array([vt[t] for c in faces for _, t in c], float).ravel())
    o = bpy.data.objects.new('m', m); bpy.context.scene.collection.objects.link(o); q = np.asarray(extra)[used]; cols = [j for j in range(q.shape[1]) if np.abs(q[:, j]).max() > 0]; low = {}
    for j in cols:  # as vertex groups, which hold 0 to 1
        a, b = q[:, j].min(), q[:, j].max(); low[j] = (min(a, 0), max(b, 1e-9) - min(a, 0)); g = o.vertex_groups.new(name=str(j))
        for i, x in enumerate((q[:, j] - low[j][0]) / low[j][1]):
            if x > 0: g.add([i], float(x), 'REPLACE')
    s = o.modifiers.new('s', 'SUBSURF'); s.levels = levels; s.render_levels = levels; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); r = e.to_mesh(); n = len(r.vertices)
    V = np.empty(n * 3); r.vertices.foreach_get('co', V); L = np.empty(len(r.loops), int); r.loops.foreach_get('vertex_index', L); T = np.empty(len(r.loops) * 2); r.uv_layers[0].data.foreach_get('uv', T); start = np.empty(len(r.polygons), int); r.polygons.foreach_get('loop_start', start); tot = np.empty(len(r.polygons), int); r.polygons.foreach_get('loop_total', tot)
    E = np.zeros((n, q.shape[1])); names = {g.index: int(g.name) for g in o.vertex_groups}
    for i, p in enumerate(r.vertices):
        for g in p.groups: E[i, names[g.group]] = g.weight
    for j in cols: E[:, j] = E[:, j] * low[j][1] + low[j][0]
    T = T.reshape(-1, 2); vtn, inv = np.unique(np.round(T, 6), axis=0, return_inverse=True); inv = inv.ravel(); F = [[(int(L[k]), int(inv[k])) for k in range(a, a + c)] for a, c in zip(start, tot)]
    e.to_mesh_clear(); bpy.data.objects.remove(o); bpy.data.meshes.remove(m); return V.reshape(-1, 3), vtn, F, E


def spread(part, n, more):  # where on the head each point of a picture n = (tall, wide) lies, which way the surface faces there, and `more`, columns of numbers a point
    tall, wide = n; at = np.full((tall, wide, 6 + more.shape[1]), np.nan); uv = np.stack([part.uv[:, 0], 1 - part.uv[:, 1]], 1) * [wide, tall]; nor = part.normals()
    for t in part.i:
        a, b, c = uv[t]; x0, y0 = np.floor(uv[t].min(0) - 1).astype(int); x1, y1 = np.ceil(uv[t].max(0) + 1).astype(int) + 1; y, x = np.mgrid[max(y0, 0):min(y1, tall), max(x0, 0):min(x1, wide)]; d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(d) < 1e-9 or not x.size: continue
        px, py = x + 0.5 - a[0], y + 0.5 - a[1]; u = (px * (c[1] - a[1]) - (c[0] - a[0]) * py) / d; w = ((b[0] - a[0]) * py - px * (b[1] - a[1])) / d; s = 1.0 / max(np.sqrt(abs(d)), 1.5); on = (u > -s) & (w > -s) & (u + w < 1 + s); yy, xx = y[on], x[on]; inside = (u[on] >= 0) & (w[on] >= 0) & (u[on] + w[on] <= 1); new = inside | np.isnan(at[yy, xx, 0]); yy, xx = yy[new], xx[new]; uu, ww = u[on][new][:, None], w[on][new][:, None]
        q = np.concatenate([part.p[t], nor[t], more[t]], 1); at[yy, xx] = q[0] + uu * (q[1] - q[0]) + ww * (q[2] - q[0])
    near = distance_transform_edt(np.isnan(at[..., 0]), return_distances=False, return_indices=True); return at[near[0], near[1]]


def grain(p, size, seed):  # smooth noise in space, about -1 to 1, its lumps `size` across
    rng = np.random.default_rng(seed); g = blur(rng.standard_normal((48, 48, 48)), 0.7, mode='wrap'); g /= g.std() * 1.6; return map_coordinates(g, np.moveaxis(p / size, -1, 0) % 48, order=1, mode='grid-wrap')


def paint(at, spec, eyes, eye, mouth, lips, scalp, brow):
    """The skin's colour (linear) and a height map in metres for its fine relief. eyes: the two eyeballs' middles; mouth: its middle; lips, scalp: masks; brow: a mask as seen from in front"""
    P, X, Y, Z = at[..., :3], at[..., 0], at[..., 1] - eye[1], at[..., 2]; tone = lin(spec['tone']); A = np.abs(X); my, mz = mouth[1] - eye[1], mouth[2]; man = spec['sex'] == 'male'; old = spec['old']
    blob = lambda x, y, rx, ry, two=True: np.exp(-(((A if two else X) - x) / rx) ** 2 - ((Y - y) / ry) ** 2) * smooth(-0.01, 0.03, Z)
    c = np.ones(X.shape + (3,)) * tone; red = np.array([1.06, 0.80, 0.76]); pale = np.array([1.05, 1.08, 1.07])
    mix = lambda c, k, by: c * (1 + np.clip(k, 0, 1)[..., None] * (np.asarray(by) - 1))
    c = mix(c, 0.75 * blob(0.040, my * 0.62, 0.019, 0.016) + 0.75 * blob(0, my * 0.60, 0.012, 0.011, False) + 0.3 * blob(0, my - 0.032, 0.014, 0.01, False), red)  # cheeks, nose, chin
    c = mix(c, 0.45 * smooth(0.066, 0.074, A) * smooth(-0.05, -0.03, Y) * smooth(0.045, 0.03, Y), np.array([1.05, 0.78, 0.72]))  # ears
    c = mix(c, 0.35 * smooth(0.02, 0.05, Y) * smooth(0, 0.05, Z), pale); c = mix(c, smooth(-0.075, -0.12, Y) * 0.5, np.array([1.0, 0.93, 0.9]))  # forehead; neck
    for e in eyes:  # the sockets a little darker and warmer, more under the eye with age
        d = np.sqrt(((X - e[0]) / 0.019) ** 2 + ((Y - e[1] + eye[1] - 0.003) / 0.0115) ** 2); c = mix(c, smooth(1.35, 0.6, d) * (0.6 + 0.3 * old), np.array([0.92, 0.80, 0.78]))
        rimd = np.linalg.norm(P - e, axis=-1); c = mix(c, smooth(0.0142, 0.0128, rimd) * 0.7, np.array([0.80, 0.55, 0.52]))  # the lids' wet edges
        c = mix(c, smooth(0.0158, 0.0149, rimd) * smooth(0.001, 0.003, P[..., 1] - e[1]) * 0.75, np.array([0.30, 0.22, 0.20]))  # the lashes' roots
    c = c * (1 + 0.045 * grain(P, 0.012, 1) + 0.045 * grain(P, 0.004, 2) + 0.05 * grain(P, 0.0014, 3))[..., None]; c = mix(c, smooth(0.25, 1.3, grain(P, 0.02, 4)) * 0.22, red)
    spots = smooth(1.15, 1.7, grain(P, 0.0026, 5)) * smooth(-0.3, 0.8, grain(P, 0.03, 6)) * (0.35 + 0.35 * old); c = mix(c, spots * spec.get('freckles', 0.6), np.array([0.72, 0.58, 0.5]))
    if man: c = mix(c, smooth(-0.036, -0.055, Y) * smooth(-0.13, -0.10, Y) * smooth(-0.02, 0.012, Z) * smooth(0.0, 0.008, np.hypot(X / 0.9, (Y - my) * 1.6) - 0.012) * (0.55 + 0.45 * smooth(-0.6, 1.0, grain(P, 0.0007, 7))) * spec.get('beard', 0.6), np.array([0.70, 0.70, 0.74]))
    lip = tone * (np.array([0.84, 0.64, 0.63]) if man else np.array([0.86, 0.60, 0.60])); k = (lips * (1 - 0.15 * grain(P, 0.0015, 8)))[..., None]; c = c * (1 - k) + lip * k; seam = np.exp(-((Y - my) / 0.0011) ** 2) * smooth(0.026, 0.018, A) * smooth(mz - 0.02, mz - 0.008, Z); c = mix(c, seam * 0.55, np.array([0.55, 0.35, 0.33]))
    hair = lin(spec['tint']); k = (scalp * (0.8 + 0.25 * grain(P, 0.0009, 9)) * spec.get('roots', 1))[..., None].clip(0, 1); c = c * (1 - k) + hair * 0.9 * k
    k = brow[..., None] * 0.8; c = c * (1 - k) + lin(spec.get('brows', spec['tint'])) * 0.75 * k
    # Relief: pores, fine cross lines, creases by the eyes and on the forehead with age, the lips' lines
    pore = -smooth(0.55, 1.4, grain(P, 0.0011, 11)) * (0.4 + 0.9 * (blob(0, my * 0.6, 0.016, 0.02, False) + blob(0.03, my * 0.6, 0.02, 0.018))); h = 0.00008 * pore + 0.00003 * grain(P, 0.0009, 12) + 0.00003 * grain(P, 0.003, 13)
    line = lambda k: -np.abs(np.sin(k)) ** 0.5; h += lips * 0.00007 * np.sin(X / 0.00115 + 1.5 * grain(P, 0.006, 14)); h += old * 0.00028 * np.exp(-((np.sin((Y - 0.04 + 0.004 * np.cos(X / 0.02)) / 0.0105 * np.pi)) / 0.16) ** 2) * -smooth(0.026, 0.034, Y) * smooth(0.066, 0.058, Y) * smooth(0.045, 0.02, A)
    for e in eyes: a = np.arctan2(Y, (A - abs(e[0]) - 0.012)); r = np.hypot(Y, A - abs(e[0]) - 0.012); h += -old * 0.0003 * np.exp(-(np.sin(a * 7) / 0.25) ** 2) * smooth(0.004, 0.009, r) * smooth(0.024, 0.012, r) * (np.abs(a) < 0.75) * 0.5
    return c, h + brow * 0.00015


def hairline(p, eye, back=0.0, ear=0.0):  # how far inside the hair a point of the head is, about -1 to 1. back: how far it has gone back at the temples and over the brow; ear: 1 on an ear
    x, y, z = p[..., 0], p[..., 1] - eye[1], p[..., 2]; t = np.degrees(np.arctan2(np.abs(x), z + 0.015)); line = np.interp(t, [0, 20, 38, 52, 66, 78, 90, 104, 118, 150, 180], np.array([0.050, 0.049, 0.043, 0.028, 0.002, -0.022, -0.026, 0.008, -0.012, -0.052, -0.058]) + back * np.array([0.012, 0.016, 0.026, 0.02, 0.006, 0, 0, 0, 0, 0, 0]))
    return (y - line) / 0.008 - 12 * smooth(0.15, 0.5, ear)


def relief(h, at, n):  # a normal map in the picture's own axes from a height map
    m = np.linalg.norm(np.gradient(at[..., :3], axis=1), axis=-1), np.linalg.norm(np.gradient(at[..., :3], axis=0), axis=-1); size = [np.maximum(blur(np.minimum(k, 0.002), 3), 5e-5) for k in m]; gx, gy = np.gradient(h, axis=1) / size[0], np.gradient(h, axis=0) / size[1]
    v = unit(np.stack([-gx, gy, np.ones_like(h)], -1)); return Image.fromarray(((v * 0.5 + 0.5) * 255).round().astype('uint8'))


def front(v, faces, at, step=0.00006):  # a mesh of fine hairs as a mask seen from in front, read at the skin's points
    lo, hi = v[:, :2].min(0) - 0.002, v[:, :2].max(0) + 0.002; w, h = np.ceil((hi - lo) / step).astype(int); im = Image.new('L', (int(w), int(h))); d = ImageDraw.Draw(im)
    for c in faces: d.polygon([tuple((v[a][:2] - lo) / step) for a, _ in c], fill=255)
    m = blur(np.asarray(im).astype(float) / 255, 2.0); x, y = (at[..., 0] - lo[0]) / step, (at[..., 1] - lo[1]) / step; return map_coordinates(m, [y, x], order=1, cval=0) * (at[..., 2] > 0.03)


def iris(colour, n=512):  # an eye seen from in front, 26 mm across
    y, x = (np.mgrid[0:n, 0:n] + 0.5) / n * 26 - 13; r, a = np.hypot(x, y), np.arctan2(y, x); rng = np.random.default_rng(3); c = np.ones((n, n, 3)) * np.array([0.80, 0.755, 0.72])
    vein = blur(rng.standard_normal((n, n)), 2); c *= (1 - 0.35 * smooth(8.0, 12.5, r))[..., None] ** np.array([0.35, 1, 1.0]); c *= (1 + 0.02 * vein / vein.std())[..., None]
    f = rng.standard_normal(720); f = np.interp((a + np.pi) / (2 * np.pi) * 720, np.arange(721), np.append(f, f[0])); g = rng.standard_normal(180); g = np.interp((a + np.pi) / (2 * np.pi) * 180, np.arange(181), np.append(g, g[0])); base = lin(colour); i = base * (1 + 0.2 * f + 0.22 * g)[..., None] * (0.8 + 0.55 * np.exp(-((r - 3.0) / 1.0) ** 2))[..., None]
    i = i * (1 - 0.75 * smooth(4.5, 5.5, r))[..., None] ; k = smooth(5.65, 5.2, r)[..., None]; c = c * (1 - k) + np.clip(i, 0.004, 1) * k; k = smooth(1.95, 1.65, r)[..., None]; c = c * (1 - k) + 0.004 * k; return Image.fromarray((srgb(c) * 255).astype('uint8'))


def eyeball(e, r, Part, pic, look=(0, 0)):  # with the cornea standing out; look: how far it is turned, radians across and up
    rows, n = [], 32; bulge = lambda a: r * (1 + 0.055 * smooth(0.56, 0.18, a)); ring = [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.46, 0.52, 0.6, 0.75, 0.95, 1.2, 1.5]; p, uv = [], []; ca, sa, cb, sb = np.cos(look[0]), np.sin(look[0]), np.cos(look[1]), np.sin(look[1])
    for a in ring:
        for k in range(n + 1): t = 2 * np.pi * k / n; q = bulge(a) * np.array([np.sin(a) * np.cos(t), np.sin(a) * np.sin(t), np.cos(a)]); s = r * np.sin(min(a, 1.45)) / 0.026 * (0.01215 / r); uv.append([0.5 + s * np.cos(t), 0.5 + s * np.sin(t)]); q = np.array([q[0], q[1] * cb + q[2] * sb, q[2] * cb - q[1] * sb]); p.append(e + [q[0] * ca + q[2] * sa, q[1], q[2] * ca - q[0] * sa])
    f = [[(i * (n + 1) + j, i * (n + 1) + j), ((i + 1) * (n + 1) + j, (i + 1) * (n + 1) + j), ((i + 1) * (n + 1) + j + 1, (i + 1) * (n + 1) + j + 1), (i * (n + 1) + j + 1, i * (n + 1) + j + 1)] for i in range(len(ring) - 1) for j in range(n)]; return Part('eyes', np.array(p), np.array(uv), f, pic, rough=0.05, least=0.5)


def locks(n=1024, kinds=8):  # a picture of eight locks side by side, roots at the top: many fine hairs, thinning towards the tips. White, with the hairs' own light and dark
    rng = np.random.default_rng(11); s = 2; W = n * s; im = Image.new('L', (W, W)); tone = Image.new('L', (W, W), 150); d, g = ImageDraw.Draw(im), ImageDraw.Draw(tone); cell = W / kinds; y = np.linspace(0, 1, 40)
    for k in range(kinds):
        for _ in range(int([210, 180, 150, 120, 84, 52, 28, 12][k])):
            x = rng.uniform(0.1, 0.9); end = 1 - 0.55 * rng.random() ** 2.2; start = 0.22 * rng.random() ** 1.3; b = rng.normal(0, 0.09); c = rng.normal(0, 0.03); t = start + y * (end - start); q = (k + np.clip(0.5 + (x - 0.5) * (1 - 0.35 * t) + b * t * t + c * np.sin(t * 7 + x * 9), 0.03, 0.97)) * cell; pts = list(zip(q, t * W)); w = max(1, int(round(rng.uniform(1.0, 2.0) * s))); v = int(np.clip(rng.normal(150, 30), 75, 230)); d.line(pts, fill=255, width=w); g.line(pts, fill=v, width=w + 2)
    im, tone = im.resize((n, n), Image.LANCZOS), tone.resize((n, n), Image.LANCZOS); a = np.asarray(im).astype(float) / 255; k = np.asarray(tone).astype(float) / 150; return k, a


class Hair:
    """Locks grown from the scalp. Each is a ribbon a few millimetres wide with a picture of hairs on it, led over the head from its root."""
    def __init__(self, skin, scalp_at, spec):
        self.skin, self.spec, self.rng = skin, spec, np.random.default_rng(5); self.tree = BVHTree.FromPolygons(skin.p.tolist(), skin.i.tolist()); a, b, c = (skin.p[skin.i[:, k]] for k in range(3)); self.area = np.linalg.norm(np.cross(b - a, c - a), axis=1) / 2; self.on = scalp_at; self.ribbons = []
    def roots(self, n, thin=lambda p: 1.0):
        w = self.area * np.clip(self.on, 0, 1); t = self.rng.choice(len(w), n, p=w / w.sum()); u, v = self.rng.random((2, n)); f = u + v > 1; u[f], v[f] = 1 - u[f], 1 - v[f]; q = self.skin.p[self.skin.i[t]]; p = q[:, 0] + u[:, None] * (q[:, 1] - q[:, 0]) + v[:, None] * (q[:, 2] - q[:, 0]); keep = np.array([self.rng.random() < thin(x) for x in p]); return p[keep]
    def near(self, p): h = self.tree.find_nearest(Vector(p)); return np.array(h[0]), np.array(h[1])
    def lead(self, p, way, length, step, height, fall=0.0, still=None):
        """Points from a root on. way(p, n, s): where it wants to go there; it is kept `height` off the skin while it lies on the head, and pulled down by `fall` as it goes."""
        out, nor, s = [], [], 0.0; q, n = self.near(p); at = q + n * 0.0012; d = None
        while s <= length:
            q, n = self.near(at); gap = (at - q) @ n; out.append(at.copy()); nor.append(n if gap < 0.03 else unit(np.array([at[0], 0, at[2] + 0.01]))); w = way(at, n, s)
            if w is None: break
            d = unit(w) if d is None else unit(0.55 * d + 0.45 * unit(w)); d = unit(d + np.array([0, -fall * s, 0])); at = at + d * step; q, n = self.near(at); gap = (at - q) @ n; want = 0.0012 + (height - 0.0012) * smooth(0, 0.02, s)
            if gap < want: at = at + n * (want - gap)
            s += step
        return np.array(out), np.array(nor)
    def add(self, line, nor, wide, kind, shade=1.0, taper=0.6, up=None):
        if len(line) < 2: return
        t = unit(np.gradient(line, axis=0)); n = unit(nor + 1e-9); side = unit(np.cross(t, n)); u = np.linspace(0, 1, len(line)); w = wide * (1 - (1 - taper) * u ** 2) * (0.55 + 0.45 * smooth(0, 0.12, u)); self.ribbons.append((line, side * (w / 2)[:, None], n, u, kind, shade))
    def part(self, Part, tint, pic):
        p, uv, n, s, f = [], [], [], [], []
        for line, side, nor, u, kind, shade in self.ribbons:
            o = len(p); m = len(line); flip = self.rng.random() < 0.5
            for i in range(m):
                for k in (-1, 1): p.append(line[i] + side[i] * k); uv.append([(kind + 0.5 + 0.47 * k * (-1 if flip else 1)) / 8, 1 - (0.01 + 0.98 * u[i])]); n.append(unit(nor[i] + unit(side[i]) * k * 0.12)); s.append(shade)
            f += [[(o + 2 * i, o + 2 * i), (o + 2 * i + 1, o + 2 * i + 1), (o + 2 * i + 3, o + 2 * i + 3), (o + 2 * i + 2, o + 2 * i + 2)] for i in range(m - 1)]
        q = Part.__new__(Part); q.name, q.picture, q.look = 'hair', pic, dict(rough=0.6, least=0.5, soft=0.35); q.p, q.uv = np.array(p), np.array(uv); q.i = np.array([[a[k][0] for k in t] for a in f for t in ((0, 1, 2), (0, 2, 3))]); q.src = np.arange(len(p)); q.shade = np.ones(len(p)); q.tint = np.array(s); nn = np.array(n); q.normals = lambda: nn; return q


def coloured(tint, k, a, spread=1.0):  # the locks' picture in a hair colour
    c = lin(tint) * np.clip(k, 0.3, 1.8)[..., None] ** spread; return Image.fromarray(np.dstack([srgb(c) * 255, a * 255]).astype('uint8'))


def ponytail(h, eye, under=None):
    r = h.rng; tie = np.array([0, eye[1] + 0.035, h.skin.p[h.skin.p[:, 1] > eye[1]][:, 2].min() - 0.012])
    for layer, (n, up) in enumerate(((900, 0.0018), (900, 0.0034), (1300, 0.0046))):
        for p in h.roots(n):
            hi = up + r.uniform(0, 0.0014); pull = lambda a, m, s: None if np.linalg.norm(a - tie) < 0.014 else (lambda g: g - m * (g @ m) * 0.85)(unit(tie - a)); line, nor = h.lead(p, pull, 0.24, 0.009, hi * (1 + 0.6 * smooth(0.02, 0.09, p[1] - eye[1])))
            h.add(line, nor, r.uniform(0.006, 0.011) * (1 if layer < 2 else 0.6) * (0.45 + 0.55 * smooth(0.5, 3, hairline(p, eye))), int(r.choice([0, 1, 2, 3, 4])) if layer < 2 else int(r.choice([3, 4, 5, 6])), r.uniform(0.92, 1.08), 0.7)
    for p in h.roots(15000, lambda x: float(hairline(x, eye) < 3.5)):  # finer and closer along the front
        pull = lambda a, m, s: None if np.linalg.norm(a - tie) < 0.014 else (lambda g: g - m * (g @ m) * 0.85)(unit(tie - a)); line, nor = h.lead(p, pull, r.uniform(0.05, 0.11), 0.009, 0.0026 + r.uniform(0, 0.001)); h.add(line, nor, r.uniform(0.003, 0.005), int(r.choice([3, 4, 5, 6])) if hairline(p, eye) > 1 else int(r.choice([5, 6, 6, 7])), r.uniform(0.92, 1.08), 0.6)
    for p in h.roots(1500, lambda x: float(hairline(x, eye) < 1.6)):  # short ones that never reach
        way = lambda a, m, s: unit(tie - a) + m * 0.12 + r.normal(0, 0.1, 3); line, nor = h.lead(p, way, r.uniform(0.02, 0.05), 0.005, 0.0014); h.add(line, nor, 0.0035, int(r.choice([6, 7])), 1.0, 0.4)
    for p in h.roots(220):  # a few that have worked loose, lying nearly with the rest
        long = r.uniform(0.02, 0.05); stray = r.normal(0, 0.12, 3); way = lambda a, m, s: (lambda q: unit(q - m * (q @ m)))(tie - a) + m * 0.10 + stray; line, nor = h.lead(p, way, long, 0.006, 0.0055); h.add(line, nor, 0.003, 7, 1.0, 0.5)
    for i in range(330):  # the tail
        a, q = r.uniform(0, 2 * np.pi), np.sqrt(r.random()); c = np.array([np.cos(a) * q, np.sin(a) * q]); long = r.uniform(0.17, 0.25); u = np.linspace(0, 1, 16); s = u * long; fat = 0.005 + 0.009 * smooth(0, 0.35, u) - 0.009 * smooth(0.5, 1, u); back = 0.034 * (1 - np.exp(-s / 0.03)); down = 0.012 * np.sin(np.minimum(s / 0.03, 1) * np.pi / 2) - np.maximum(0, s - 0.012) * 0.97
        line = tie + np.stack([c[0] * fat * 1.15 + 0.004 * np.sin(u * 5 + i), down + c[1] * fat * 0.3 * (1 - u), -back + c[1] * fat], 1); nor = np.stack([np.full(16, c[0]), np.full(16, 0.1), np.full(16, c[1] - 0.15)], 1); h.add(line, nor, r.uniform(0.006, 0.011), int(r.choice([0, 1, 2, 3, 4])), r.uniform(0.9, 1.1) * (0.7 + 0.3 * q), 0.55)
    t = np.linspace(0, 2 * np.pi, 14); return tie + np.array([0, 0, -0.003]), t


def crop(h, eye, under=None):  # short hair: spec long, m; locks, how many; thin: how bare the crown is, 0 to 1. under: a hat's band, above which there is none
    r, s = h.rng, h.spec; long, thin = s.get('long', 0.03), s.get('thin', 0); crown = np.array([0.012, eye[1] + 0.085, -0.075])
    bald = lambda p: (1 - thin * smooth(0.075, 0.03, np.linalg.norm(p - crown))) * (1 - 0.55 * thin * smooth(0.055, 0.075, p[1] - eye[1]))
    for p in h.roots(s.get('locks', 9000), lambda p: bald(p) * (under is None or p[1] < under(p[2]) + 0.006)):
        side = smooth(0.055, 0.01, p[1] - eye[1]); l = long * r.uniform(0.7, 1.25) * (1 - 0.55 * side); away = p - crown; swirl = np.array([0.3, 0, 0]) * smooth(0.02, 0.08, p[2]); jit = r.normal(0, 0.16, 3); lift = 0.32 * (1 - 0.6 * side)
        way = lambda a, m, t: (lambda g: unit(g - m * (g @ m)) + m * lift * (1 - 0.6 * t / l) + jit)(unit(away) + swirl + np.array([0, -1.1 * side - 0.15, 0.1 - 0.5 * side])); line, nor = h.lead(p, way, l, l / 4.01, 0.0014)
        edge = smooth(0.0, 2.0, hairline(p, eye, s.get('back', 0))); h.add(line, nor, r.uniform(0.0024, 0.0045) * (0.7 + 0.3 * edge), int(r.choice([3, 4, 5, 6])) if edge > 0.6 else int(r.choice([5, 6, 7])), r.uniform(0.85, 1.12) * (1 + s.get('grey', 0) * r.choice([-0.5, -0.2, 0, 0.3])), 0.45)


def bob(h, eye, under=None):  # to the jaw, falling from a parting; pressed down by a hat afterwards
    r, s = h.rng, h.spec; end = eye[1] - s.get('long', 0.105); part = -0.012
    for layer, (n, up) in enumerate(((1500, 0.002), (1500, 0.0055), (1300, 0.009))):
        for p in h.roots(n):
            if under and p[2] > 0.028 and p[1] > under(p[2]) - 0.012: continue  # no fringe under a hat
            side = np.sign(p[0] - part * smooth(-0.02, 0.05, p[2])) or 1.0; stop = end + r.uniform(-0.010, 0.026) + 0.010 * layer; jit = r.normal(0, 0.05, 3); ahead = smooth(0.02, 0.06, p[2])
            def way(a, m, t):
                if a[1] < stop: return None
                g = np.array([side * (0.9 * smooth(0.02, 0.07, a[1] - eye[1]) - 0.42 * smooth(-0.01, -0.08, a[1] - eye[1])), -1.0, -0.9 * ahead * smooth(0.075, 0.03, abs(a[0])) - 0.12 * (a[2] < -0.02)]); return unit(g - m * min(0, g @ m)) + jit
            line, nor = h.lead(p, way, 0.34, 0.009, up); over = (line[:, 2] > 0.036) & (np.abs(line[:, 0]) < 0.074) & (line[:, 1] < eye[1] + 0.04)
            if over.any(): continue  # nor over the face
            h.add(line, nor, r.uniform(0.006, 0.011), int(r.choice([0, 1, 2, 3])) if layer < 2 else int(r.choice([3, 4, 5, 6])), r.uniform(0.88, 1.1) * (1 + s.get('grey', 0) * r.choice([-0.3, 0, 0.3])), 0.45)


def lashes(v, faces, eyes, Part, tint, r, full=1.0):  # along the edge of each upper lid, and shorter ones below: single hairs, each a thin curved sliver
    rng = np.random.default_rng(8); p, uv, f = [], [], []
    for e in eyes:
        d = np.linalg.norm(v - e, axis=1); s = np.sign(e[0]); near = v[(d < r * 1.035) & (v[:, 2] > e[2] + r * 0.45)]; a = np.arctan2(near[:, 1] - e[1], near[:, 0] - e[0])
        for up in (True, False):
            rim = {}
            for q in near:  # the opening's edge: the point nearest its middle in each narrow column
                k = int(round((q[0] - e[0]) / 0.0016)); y = q[1] - e[1] + 0.0006
                if (y > 0) == up and (k not in rim or abs(q[1] - e[1]) < abs(rim[k][1] - e[1])): rim[k] = q
            c = np.array([rim[k] for k in sorted(rim)])
            if len(c) < 5: continue
            c[1:-1] = c[1:-1] / 2 + (c[:-2] + c[2:]) / 4; x0, x1 = c[0][0], c[-1][0]
            for x in np.linspace(x0, x1, int((74 if up else 30) * full)):
                x += rng.normal(0, 0.0002); root = np.array([np.interp(x, c[:, 0], c[:, k]) for k in range(3)]); o = (x - e[0]) * s / 0.014; long = (0.0062 + 0.0024 * o if up else 0.0032) * rng.uniform(0.75, 1.1) * full; out = unit([(x - e[0]) * 0.9 + s * 0.002 * o + rng.normal(0, 0.0012), 0.0015 if up else -0.0045, 0.012]); side = unit(np.cross(out, [0, 1, 0])); b = len(p)
                for i, t in enumerate((0, 0.35, 0.7, 1.0)):
                    q = root + out * (0.0002 + long * t) + np.array([0, (0.55 if up else -0.3) * long * t * t, 0]); w = 0.00030 * (1 - 0.75 * t)
                    p += [q - side * w, q + side * w]; uv += [[0.5, 0.5]] * 2
                f += [[(b + 2 * i + k, b + 2 * i + k) for k in (0, 1, 3, 2)] for i in range(3)]
    q = Part.__new__(Part); q.name, q.picture, q.look = 'lashes', Image.new('RGB', (4, 4), tint), dict(rough=1.0, least=0.6); q.p, q.uv = np.array(p), np.array(uv); q.i = np.array([[c[k][0] for k in t] for c in f for t in ((0, 1, 2), (0, 2, 3))]); q.shade = np.ones(len(p)); q.src = np.arange(len(p)); n = np.array([unit(x - min(eyes, key=lambda e: np.linalg.norm(x - e))) for x in q.p]); q.normals = lambda: n; return q
