# What the boats modelled in full have in common (spirit.py): framed windows, lettering, bent rails, lifebuoys, a flag
from kit import *
FONT = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'

def rounded(w, h, r, n=7):  # a rectangle with round corners about the origin
    return [(sx * (w / 2 - r) + r * math.cos(a), sy * (h / 2 - r) + r * math.sin(a)) for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for a in np.radians(np.linspace(a0, a0 + 90, n))]

class Vessel(Model):
    font = FONT
    def bend(self, first, where, skip=lambda me: False):  # moves every corner of the parts from number `first` on
        for me in self.parts[first:]:
            if skip(me): continue
            for v in me.vertices: v.co = where(v.co)
            me.update()
    def on(self, at, across, up):  # a frame on a wall: across it, up it, out of it
        a = V(across).normalized(); n = a.cross(V(up)).normalized(); u = n.cross(a); return lambda x, y, z=0.0: V(at) + a * x + u * y + n * z
    def window(self, at, across, up, w, h, r=0.09, bar=None):  # dark glass in a black seal and a grey metal frame, all standing a little proud of the wall
        f = self.on(at, across, up); ring = lambda g, z: [f(x, y, z) for x, y in rounded(w + 2 * g, h + 2 * g, r + g)]; close = lambda q: q + q[:1]
        self.slab(ring(0.004, 0.002), f(0, 0, 0.004) - f(0, 0), 'glass', 0)
        self.sheet([close(ring(g, z)) for g, z in ((-0.012, 0.004), (-0.012, 0.012), (-0.002, 0.016), (0.006, 0.014))], 'black')
        self.sheet([close(ring(g, z)) for g, z in ((0.004, 0.006), (0.006, 0.019), (0.012, 0.022), (0.03, 0.02), (0.035, 0.014), (0.036, -0.004))], 'frame')
        if bar is not None: self.beam(f(bar, -h / 2, 0.012), f(bar, h / 2, 0.012), 0.03, 0.022, 'frame', f(0, 0, 1) - f(0, 0))
    def words(self, text, at, across, up, high, mat='ink', font=FONT, wide=1.32):  # wide: the lettering is a bold extended face
        c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.font = bpy.data.fonts.load(font, check_existing=True); c.size = high / 0.72; c.align_x = 'CENTER'; c.extrude = 0.0012; c.resolution_u = 4
        o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); bm = bmesh.new(); bm.from_mesh(me)
        f = self.on(at, across, up); m = Matrix((f(1, 0) - f(0, 0), f(0, 1) - f(0, 0), f(0, 0, 1) - f(0, 0))).transposed().to_4x4(); m.translation = f(0, 0, 0.0018); bm.transform(m @ Matrix.Diagonal((wide if 'Sans' in font else 1.0, 1, 1, 1))); self.take(bm, mat); bpy.data.objects.remove(o)
    def rail(self, path, r=0.019, bend=0.09, mat='white'):  # tube with its corners bent round
        p = [V(q) for q in path]; out = [p[0]]
        for a, b, c in zip(p, p[1:], p[2:]):
            u, w = (a - b), (c - b); k = min(bend, u.length / 2.1, w.length / 2.1); s, e = b + u.normalized() * k, b + w.normalized() * k; out += [(s * (1 - t) ** 2 + b * 2 * t * (1 - t) + e * t * t) for t in np.linspace(0, 1, 6)]
        self.tube(out + [p[-1]], r, mat, 10)
    def title(self, parts, at, across, up, high, mat, font=None, wide=None, lay=None, on=None):  # parts: (text, height over the line, size), set one after another to `wide` metres in all. lay: a wall that is not flat, and the way it faces: every letter is pressed on to what is there
        f = self.on(at, across, up); a = V(across).normalized(); x, first, sets = 0.0, len(self.parts), []; wall = on or (self.wall() if lay else None)
        for t, z, k in parts:
            n = len(self.parts); self.words(t, f(0, z), across, up, high * k, mat, font or self.font); me = self.parts[n:]; u = [(v.co - f(0, 0)).dot(a) for o in me for v in o.vertices]; x += high * (0.1 if k < 1 else 0.42 if sets else 0); sets.append((me, x - min(u))); x += max(u) - min(u)
        out = f(0, 0, 1) - f(0, 0)
        for me, d in sets:
            for o in me:
                for v in o.vertices:
                    q = v.co - f(0, 0); e = q.dot(a); v.co = v.co + a * ((e + d - x / 2) * wide / x - e)
                    if lay: h = q.dot(out); d2 = V(lay).normalized(); hit = wall.ray_cast(v.co + d2 * 0.6, -d2)[0]; v.co = hit + d2 * (h + 0.002)
                o.update()
    def outward(self):  # turns every sheet to face the side the sky is on, or the side with more room: one that faces inward is baked as if it had no light on it, and draws dark
        tree = self.wall(); rng = np.random.default_rng(3); turned = 0; dirs = [V(d).normalized() for d in rng.normal(size=(24, 3))]
        for me in self.parts:
            seen = {}
            for p in me.polygons:
                for k in p.edge_keys: seen[k] = seen.get(k, 0) + 1
            if not len(me.polygons): continue
            if all(v > 1 for v in seen.values()): bm = bmesh.new(); bm.from_mesh(me); wrong = bm.calc_volume(signed=True) < 0; bm.free()
            else:
                sky = room = 0.0; pick = rng.choice(len(me.polygons), min(24, len(me.polygons)), replace=False)
                for i in pick:
                    p = me.polygons[i]; n, c = p.normal, p.center
                    for d in dirs:
                        d = d if d.dot(n) > 0 else -d; far = [tree.ray_cast(c + s * n * 0.002, s * d)[3] for s in (1, -1)]; sky += ((far[0] is None) - (far[1] is None)) * p.area; room += (min(4, far[0] or 4) - min(4, far[1] or 4)) * p.area
                all_ = sum(me.polygons[i].area for i in pick) * len(dirs); wrong = (sky if abs(sky) > 0.02 * all_ else room) < 0
            if wrong: me.flip_normals(); me.update(); turned += 1
        print('sheets turned', turned, 'of', len(self.parts))
    def cut(self, mat, *lines, only=None, into=None, where=None):  # cuts every face of a surface along lines of paint (each a function of a point, 0 on the line): the light model, which has its colours in its corners, then keeps them sharp. only: these parts; into, where: then paints the faces whose middle passes `where` with another surface
        k = self.mats[mat]
        for me in only or self.parts:
            if not any(p.material_index == k for p in me.polygons): continue
            bm = bmesh.new(); bm.from_mesh(me)
            for line in lines:
                d = lambda v: (lambda x: 0.0 if abs(x) < 1e-4 else x)(line(v.co)); es = {}
                for e in {e for f in bm.faces if f.material_index == k for e in f.edges}:
                    a, b = d(e.verts[0]), d(e.verts[1])
                    if a * b < 0: es[e] = a / (a - b)
                for e, t in es.items(): bmesh.utils.edge_split(e, e.verts[0], t)
                for f in [f for f in bm.faces if f.material_index == k and len(f.verts) > 3]:
                    on = [v for v in f.verts if d(v) == 0]
                    if len(on) == 2 and not any(set(e.verts) == set(on) for e in f.edges): bmesh.utils.face_split(f, on[0], on[1])
            if into:
                for f in bm.faces:
                    if f.material_index == k and where(f.calc_center_median()): f.material_index = self.mats.setdefault(into, len(self.mats))
            bm.to_mesh(me); bm.free()
    def done(self, looks, **k): self.outward(); return super().done(looks, **k)
    def wall(self, first=0):  # everything made so far, to throw rays at
        from mathutils.bvhtree import BVHTree
        vs, fs = [], []
        for o in self.parts[first:]: n = len(vs); vs += [v.co.copy() for v in o.vertices]; fs += [[n + i for i in p.vertices] for p in o.polygons]
        return BVHTree.FromPolygons(vs, fs)

def soft(x, a, b): t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)  # as kit's ramp

def frame(m, c, r, bar=None, mat='frame'):  # a window of any four corners, bottom left first as seen from outside: glass, seal, and a pale frame
    c = [V(p) for p in c]; n = (c[1] - c[0]).cross(c[3] - c[0]).normalized(); mid = sum(c, V((0, 0, 0))) / 4
    def ring(g, z):
        out = []
        for i in range(4):
            p, a, b = c[i], (c[i - 1] - c[i]).normalized(), (c[(i + 1) % 4] - c[i]).normalized(); k = p - (a + b) * g; rr = max(0.005, r + g); s, e = k + a * rr, k + b * rr; out += [s * (1 - t) ** 2 + k * 2 * t * (1 - t) + e * t * t + n * z for t in np.linspace(0, 1, 6)]
        return out
    close = lambda q: q + q[:1]; m.slab(ring(0.004, 0.003), n * 0.004, 'glass', 0); m.sheet([close(ring(g, z)) for g, z in ((-0.01, 0.006), (-0.01, 0.012), (0.004, 0.014))], 'black'); m.sheet([close(ring(g, z)) for g, z in ((0.0, 0.008), (0.002, 0.02), (0.012, 0.024), (0.03, 0.022), (0.036, 0.0))], mat)
    if bar: a, b = c[0].lerp(c[1], bar), c[3].lerp(c[2], bar); m.beam(a + n * 0.014, b + n * 0.014, 0.035, 0.02, mat, n)

def ringed(m, c, r, n, mat='frame'):  # a frame round an open window: she is glazed clear and you see through her
    def ring(g, z):
        out = []
        for i in range(4): p, a, b = c[i], (c[i - 1] - c[i]).normalized(), (c[(i + 1) % 4] - c[i]).normalized(); k = p - (a + b) * g; rr = max(0.005, r + g); s, e = k + a * rr, k + b * rr; out += [s * (1 - t) ** 2 + k * 2 * t * (1 - t) + e * t * t + n * z for t in np.linspace(0, 1, 7)]
        return out
    return ring
def wall(m, o, c, r=0.09, thick=0.035, mat='white', seal=1.0):  # a panel of four corners with a round-cornered hole of four corners in it, bottom left first as seen from outside. seal: how broad its black rubber is
    o, c = [V(p) for p in o], [V(p) for p in c]; n = (o[1] - o[0]).cross(o[3] - o[0]).normalized(); c = [p - n * (p - o[0]).dot(n) for p in c]; ring = ringed(m, c, r, n); w = ring(0.0, 0.0); outer = [p for p in o for _ in range(7)]; close = lambda q: q + q[:1]
    back = lambda q: [p - n * thick for p in q]; m.sheet([close(outer), close(w)], mat, smooth=False); m.sheet([close(back(outer)), close(back(w))], mat, smooth=False, flip=True); m.sheet([close(w), close(back(w))], mat)
    m.sheet([close(ring(g, z)) for g, z in ((-0.012, -0.02), (-0.012, 0.006), (0.0, 0.009))], 'black'); m.sheet([close(ring(g * seal, z)) for g, z in ((0.0, 0.004), (0.004, 0.012), (0.026, 0.012), (0.032, 0.0))], 'frame'); m.sheet([close(ring(g, -thick - z)) for g, z in ((0.036, 0.0), (0.03, 0.01), (-0.004, 0.01), (-0.006, -0.012))], 'frame')
    return n

def coil(m, c, r, n, axis, long=1.0, mat='rope'):  # a coil of rope lying or hanging
    q = V((0, 0, 1)).rotation_difference(V(axis)).to_matrix(); m.tube([c + q @ V((r * (1 + 0.06 * math.sin(i * 1.7)) * math.cos(a), long * r * (1 + 0.05 * math.sin(i * 2.3)) * math.sin(a), 0.018 * i + 0.01 * math.sin(3 * a + i))) for i in range(n) for a in np.linspace(0, 2 * math.pi, 22)[:-1]], 0.013, mat, 7)

def lifebuoy(m, at, turn=0.0, axis=(0, 0, 1), R=0.29, r=0.056):  # 30 inches across: orange, four white bands, a grab line. axis: the way it faces
    c = V(at); q = V((0, 0, 1)).rotation_difference(V(axis)).to_matrix() @ Matrix.Rotation(turn, 3, 'Z'); n = 48
    m.sheet([[c + q @ V((math.cos(a) * (R + r * 1.25 * math.cos(b)), math.sin(a) * (R + r * 1.25 * math.cos(b)), r * math.sin(b))) for b in np.linspace(0, 2 * math.pi, 15)] for a in np.linspace(0, 2 * math.pi, n + 1)], 'orange', face=lambda i, j: 'tape' if (i + 3) % 12 < 2 else 'orange', flip=True)
    m.tube([c + q @ V((math.cos(a) * (R + 0.085 + 0.02 * abs(math.sin(2 * a))), math.sin(a) * (R + 0.085 + 0.02 * abs(math.sin(2 * a))), 0.0)) for a in np.linspace(0, 2 * math.pi, 40)], 0.006, 'white', 6)

def ensign(m, foot, staff=(-0.36, 0, 1.12), size=(0.72, 0.36), blown=(-0.55, 0.05, -0.83)):  # the red ensign on its staff, over the stern: seen there in 2011 and 2019
    top = foot + V(staff); m.tube([foot, top], 0.013, 'timber', 10); m.turned([(0, 0.02), (0.02, 0.026), (0.04, 0.012)], top, (-0.3, 0, 1), 'white', 12)
    W, H = size; up = (top - foot).normalized(); out = V(blown).normalized()  # it hangs from the staff, half filled
    at = lambda u, v, k: top - up * (0.05 + H - v) + out * u + V((0, 1, 0)) * (0.05 * math.sin(u * 9 + v * 3) * min(1, u * 4) + k * 0.0016)
    for k in (1, -1):
        def strip(a, b, w0, w1, n, mat, h): m.sheet([[at(a[0] + (b[0] - a[0]) * t + dx, a[1] + (b[1] - a[1]) * t + dy, k * h) for dx, dy in (w0, w1)] for t in np.linspace(0, 1, n)], mat, flip=k > 0)
        m.sheet([[at(W * a, H * b, k) for b in np.linspace(0, 1, 7)] for a in np.linspace(0, 1, 25)], 'red', flip=k < 0)
        m.sheet([[at(W / 2 * a, H / 2 * (1 + b), 2 * k) for b in np.linspace(0, 1, 5)] for a in np.linspace(0, 1, 13)], 'navy', flip=k < 0)
        x, y, h, c = W / 2, H / 2, H / 2, H / 60  # the union in its corner: a cross is 5 parts of 30 high with 1.67 of white, and the saltire 3 with 1 and 0.5
        for lo, hi in ((h, 2 * h), (2 * h, h)):
            for mat, w, z in (('marks', 6 * c / 2, 3), ('red', 2 * c / 2, 4)): t = w * 1.118 * 2; strip((t / 2, lo), (x - t / 2, hi), (-t / 2, 0), (t / 2, 0), 14, mat, z)
        for mat, w, z in (('marks', 5 * c, 5), ('red', 3 * c, 6)): strip((0, h * 1.5), (x, h * 1.5), (0, -w), (0, w), 14, mat, z); strip((x / 2, h), (x / 2, 2 * h), (w, 0), (-w, 0), 6, mat, z)

def photos(o, shots, name):  # drawn from where each photograph was taken, to lay over it. After "photos" on the command line, which ones
    want = sys.argv[sys.argv.index('photos') + 1:]
    for shot, c, (x0, y0, x1, y1) in shots:
        if want and shot not in want: continue
        eye, to, f = V(c[:3]), V(c[3:6]), math.exp(c[6]); w, h = x1 - x0, y1 - y0; k = 1200 / w; picture(o, f'/tmp/s/{name}_{shot}.png', eye, to, 50, 64, 32, 1); s = bpy.context.scene; d = s.camera.data
        d.sensor_fit = 'HORIZONTAL'; d.sensor_width = 36; d.lens = f / w * 36; d.clip_end = 1000; d.shift_x, d.shift_y = ((x0 + x1) / 2 - c[7]) / w, (c[8] - (y0 + y1) / 2) / w; s.camera.matrix_world = Matrix.Translation(eye) @ ((to - eye).to_track_quat('-Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(-c[9], 4, 'Z'))
        s.render.resolution_x, s.render.resolution_y = (int(v * float(os.environ.get('PART', 1))) for v in (1200, h * k)); s.cycles.samples = 6; bpy.ops.render.render(write_still=True)
