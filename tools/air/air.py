# What the aircraft have in common: bodies lofted through measured sections, wings, wheels, and a skin painted from side-on pictures of the livery (livery.mjs).
# Metres. s runs aft from the nose, y to her left, z up from the ground; the kit's x is -s. docs/aircraft.md says where each size comes from.
import json, sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'close'))
from vessel import *
import looks as L
PAINT = os.environ.get('PAINT', '/tmp/air')

def smooth_table(xs, rows, at):  # a curve through the rows of a table that never overshoots (Fritsch and Carlson)
    xs, rows = np.array(xs, float), np.array(rows, float); h = np.diff(xs)[:, None]; d = np.diff(rows, axis=0) / h; m = np.zeros_like(rows); m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(xs) - 1):
        for k in range(rows.shape[1]):
            a, b = d[i - 1, k], d[i, k]
            if a * b > 0: w1, w2 = 2 * h[i, 0] + h[i - 1, 0], h[i, 0] + 2 * h[i - 1, 0]; m[i, k] = (w1 + w2) / (w1 / a + w2 / b)
    i = np.clip(np.searchsorted(xs, at) - 1, 0, len(xs) - 2); t = ((at - xs[i]) / h[i, 0])[:, None]; H = h[i]
    return (1 + 2 * t) * (1 - t) ** 2 * rows[i] + t * (1 - t) ** 2 * H * m[i] + t * t * (3 - 2 * t) * rows[i + 1] + t * t * (t - 1) * H * m[i + 1]

def ring(w, zt, zb, zw, nt, nb, n=56, y=0.0):  # a section: half width w at height zw, rounder or squarer above (nt) and below (nb): 2 is an ellipse
    out = []
    for k in range(n + 1):
        a = 2 * math.pi * k / n + math.pi / 2; c, s = math.cos(a), math.sin(a); e = nt if s >= 0 else nb; h = zt - zw if s >= 0 else zw - zb
        out.append((y + w * math.copysign(abs(c) ** (2 / e), c), zw + h * math.copysign(abs(s) ** (2 / e), s)))
    return out

class Craft(Vessel):
    def body(self, table, mat, step=0.06, n=56, y=0.0):  # table: [s, top, bottom, half width, height of the widest, nt, nb]; closed at both ends
        t = np.array(table, float); a, b = t[0, 0], t[-1, 0]; m = max(4, int((b - a) / step)); at = np.unique(np.concatenate((np.linspace(a, b, m), t[:, 0], a + (t[1, 0] - a) * np.linspace(0, 1, 9) ** 2)))
        v = smooth_table(t[:, 0], t[:, 1:], at); rows = [[(-s, p, q) for p, q in ring(r[2], r[0], r[1], r[3], r[4], r[5], n, y)] for s, r in zip(at, v)]; self.sheet([[(-a, y, v[0][3])] * (n + 1)] + rows + [[(-b, y, v[-1][3])] * (n + 1)], mat)
        return lambda s: smooth_table(t[:, 0], t[:, 1:], np.array([float(s)]))[0]
    def foil(self, rows, mat, tip=None, n=22, camber=0.0, close=True, face=None):  # rows: [leading edge, chord, which way its thickness goes, thickness as a share of the chord]; the last closes itself
        xs = (1 - np.cos(np.linspace(0, math.pi, n))) / 2; f = lambda x, t: 5 * t * (0.2969 * math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4); cam = lambda x: camber * (2 * 0.4 * x - x * x) / 0.16 if x < 0.4 else camber * (0.2 + 0.8 * x - x * x) / 0.36
        out = []
        for le, c, up, t in rows:
            le, c, up = V(le), V(c), V(up).normalized(); l = c.length; out.append([le + c * x + up * l * (cam(x) + f(x, t)) for x in xs[::-1]] + [le + c * x + up * l * (cam(x) - f(x, t)) for x in xs[1:]])
        self.sheet(out, mat, face=face and (lambda i, j: face(i, xs[max(0, n - 1 - j if j < n - 1 else j - n + 1)], j < n - 1)))
        if close: [self.slab([tuple(p) for p in q[:-1]], (out[1][0] - out[0][0]).normalized() * 0.002 * k, tip or mat, 0) for q, k in ((out[0], 1), (out[-1], -1))]
        return out
    def wheel(self, s, y, r, w, side=1, rim='rim'):  # a smooth aircraft tyre on a white rim
        h, q = w / 2, r * 0.52; prof = [(-h * 0.72, q), (-h * 0.9, q * 1.06), (-h, r * 0.78), (-h * 0.86, r * 0.92), (-h * 0.55, r * 0.985), (-h * 0.3, r), (0, r), (h * 0.3, r), (h * 0.55, r * 0.985), (h * 0.86, r * 0.92), (h, r * 0.78), (h * 0.9, q * 1.06), (h * 0.72, q)]
        at = (-s, y, r); self.turned(prof, at, (0, 1, 0), 'tyre', 48)
        for k in (1, -1): self.turned([(k * h * 0.74, q * 1.01), (k * h * 0.78, q * 0.97), (k * h * 0.55, q * 0.88), (k * h * 0.35, q * 0.6), (k * h * 0.5, q * 0.36), (k * h * 0.62, q * 0.3), (k * h * 0.64, 0.005)], at, (0, 1, 0), rim, 32)
        for k in range(8): a = k * math.pi / 4; self.turned([(0, 0.009), (0.012, 0.009), (0.014, 0.005)], (-s + math.cos(a) * q * 0.72, y + side * h * 0.42, r + math.sin(a) * q * 0.72), (0, side, 0), 'metal', 6)
    def leg(self, a, b, w0, w1, t, mat, n=14, up=(1, 0, 0)):  # a streamlined strut from a to b, its chord along s
        a, b = V(a), V(b); d = (b - a).normalized(); out = d.cross(V((1, 0, 0))).normalized(); self.foil([((a if k == 0 else b) + V((w / 2, 0, 0)), (-w, 0, 0), out, t) for k, w in ((0, w0), (1, w1))], mat, n=n)
    def line(self, pts, r, mat='dark', sides=6): self.tube([(-s, y, z) for s, y, z in pts], r, mat, sides)

def paint(col, rough=0.28, dirt=0.25, metal=0.0):  # two-pack paint, kept clean: a little grime where air and oil leave it
    def f(p):
        g = p.m('MULTIPLY', p.ramp(p.m('ADD', p.nook(0.1), p.m('MULTIPLY', p.noise(4, 8, 0.7, (0.25, 1, 1)), 0.5)), 0.4, 1.0), dirt); return p.mix(g, col, tuple(v * 0.35 + 0.02 for v in col)), p.lerp(p.noise(3, 5), rough, rough + 0.1), metal, 0.0
    f.open = 0.35; return f
def skin(name, long, high, top=0.0):  # her side painted from PAINT/name_left.png and name_right.png, long by high metres from the nose and the ground; name_*_mask.png: red glass, green seams, blue bare metal
    def f(p):
        u = p.m('DIVIDE', p.m('MULTIPLY', p.sep[0], -1.0), long); v = p.m('DIVIDE', p.sep[2], high); at = p.n('ShaderNodeCombineXYZ', X=u, Y=v, Z=0.0).outputs[0]; port = p.m('GREATER_THAN', p.sep[1], 0.0)
        def pic(end, data=False):
            out = []
            for side in ('right', 'left'):
                x = p.n('ShaderNodeTexImage', Vector=at); x.image = bpy.data.images.load(f'{PAINT}/{name}_{side}{end}.png', check_existing=True); x.extension = 'EXTEND'; x.interpolation = 'Cubic'
                if data: x.image.colorspace_settings.name = 'Non-Color'
                out.append(x.outputs[0])
            return p.mix(port, out[0], out[1])
        c, k = pic(''), p.n('ShaderNodeSeparateColor', Color=pic('_mask', True)).outputs; g = p.m('MULTIPLY', p.ramp(p.m('ADD', p.nook(0.12), p.m('MULTIPLY', p.noise(4, 8, 0.7, (0.2, 1, 1)), 0.5)), 0.45, 1.0), 0.22)
        c = p.mix(p.m('MULTIPLY', g, p.m('SUBTRACT', 1.0, k[0])), c, (0.16, 0.15, 0.13)); c = p.mix(p.m('MULTIPLY', k[1], 0.4), c, (0.12, 0.12, 0.13))
        return c, p.lerp(k[0], p.lerp(p.noise(3, 5), 0.24, 0.34), 0.06), k[2], p.m('ADD', p.m('MULTIPLY', k[1], -0.003), p.m('MULTIPLY', k[0], -0.004))
    f.open = 0.35; return f

LOOKS = dict(matt=paint((0.012, 0.012, 0.014), 0.85, 0.1), white=paint((0.8, 0.81, 0.81)), black=paint((0.012, 0.013, 0.015), 0.22, 0.15), boot=paint((0.014, 0.014, 0.016), 0.5, 0.1), grey=paint((0.3, 0.31, 0.32), 0.4), dark=paint((0.02, 0.02, 0.022), 0.5), tyre=lambda p: ((0.018, 0.018, 0.019), 0.8, 0.0, 0.0),
    rim=paint((0.66, 0.67, 0.68), 0.35, 0.6), metal=paint((0.55, 0.55, 0.54), 0.3, 0.3, 0.9), oleo=paint((0.75, 0.75, 0.75), 0.15, 0.1, 1.0), red=paint((0.6, 0.02, 0.015), 0.2, 0.1), green=paint((0.02, 0.35, 0.08), 0.2, 0.1), lens=paint((0.75, 0.78, 0.8), 0.06, 0.0), hole=lambda p: ((0.006, 0.006, 0.007), 0.9, 0.0, 0.0), exhaust=paint((0.2, 0.13, 0.08), 0.5, 0.5, 0.7))

def grid(hit, s0, s1, z0, z1, n=10, m=3, off=0.004):  # where a registration is laid on each side, for the game to letter: n by m points, along s as read
    out = {}
    for name, k in (('left', 1), ('right', -1)):
        rows = []
        for j in range(m + 1):
            for i in range(n + 1):
                s = s0 + (s1 - s0) * (i / n if k > 0 else 1 - i / n); z = z0 + (z1 - z0) * j / m; p, nor, *_ = hit.ray_cast(V((-s, k * 5, z)), V((0, -k, 0))); q = p + V((0, k, 0)) * off; rows.append((s, q.y, q.z))
        out[name] = rows
    return out

# Turned to the game's axes (nose to +z, left to +x, up y) about the point of the ground under the main wheels, and written where pack.mjs looks.
def finish(m, looks, mains, out, size=4096, view=None, regs=None, extra=None):
    o = m.done(looks); M = Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation(V((mains, 0, 0)))
    if view: [picture(o, f'{out}/{o.name}_{i}.png', *v) for i, v in enumerate(view) if os.environ.get('VIEW', 'all') in ('all', str(i))]
    if size and os.environ.get('BAKE'):
        bake(o, min(size, int(os.environ['BAKE'])), 6, out, aspect=False); o.data.transform(M); bpy.ops.export_scene.gltf(filepath=f'{out}/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='NONE', export_tangents=False)
        turn = lambda q: [round(q[1], 4), round(q[2], 4), round(mains - q[0], 4)]
        if regs: json.dump({k: [turn(q) for q in v] for k, v in regs.items()}, open(f'{out}/{o.name}_regs.json', 'w'))
