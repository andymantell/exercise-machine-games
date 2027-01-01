# What the detailed models share: shapes with real thickness and rounded edges, surfaces mixed from scans, and the baking of
# those into one set of pictures a model (colour; normal; occlusion, roughness and metal). Blender's Python, metres, z up, x forward.
import math, os, sys
import bpy, bmesh
import numpy as np
from mathutils import Matrix, Vector

SCANS = os.environ.get('SCANS', '/tmp/scans')
V = Vector
FLAT = [False]  # on while the plain shape for the light version is made (see flatten): no rounded edges, no separate stones or slates


class Model:
    def __init__(self, name):
        if not FLAT[0]: bpy.ops.wm.read_factory_settings(use_empty=True)
        self.name, self.mats, self.parts, self.at = name, {}, [], Matrix()

    def slot(self, mat):
        if mat not in self.mats: self.mats[mat] = len(self.mats)
        return self.mats[mat]

    def take(self, bm, mat, smooth=False, round=0, steps=2):
        if round and not FLAT[0]: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > 0.5], offset=round, segments=steps, profile=0.6, affect='EDGES', clamp_overlap=True)
        s = self.slot(mat)
        for f in bm.faces: f.material_index, f.smooth = s, bool(smooth or round)
        bm.transform(self.at); me = bpy.data.meshes.new('part'); bm.to_mesh(me); bm.free(); self.parts.append(me)

    def box(self, x, y, z, mat, round=0.006, turn=None, steps=2):  # x, y, z: (from, to)
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); d = V([b - a for a, b in (x, y, z)]); c = V([(a + b) / 2 for a, b in (x, y, z)])
        bm.transform(Matrix.Translation(c) @ (turn or Matrix()) @ Matrix.Diagonal((*d, 1))); self.take(bm, mat, round=min(round, min(abs(v) for v in d) * 0.3), steps=steps)

    def beam(self, a, b, w, h, mat, up=(0, 0, 1), round=0.004):  # a bar of wood or steel from a to b
        a, b = V(a), V(b); x = (b - a); l = x.length; x.normalize(); y = V(up).cross(x)
        if y.length < 1e-4: y = V((0, 1, 0)).cross(x)
        y.normalize(); z = x.cross(y); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        m = Matrix((x, y, z)).transposed().to_4x4(); m.translation = (a + b) / 2; bm.transform(m @ Matrix.Diagonal((l, w, h, 1))); self.take(bm, mat, round=min(round, w * 0.3, h * 0.3))

    def tube(self, path, r, mat, sides=12, ends=True):
        if FLAT[0]: sides = min(sides, 6)
        path = [V(p) for p in path]; bm = bmesh.new(); rings = []; n = None
        for i, p in enumerate(path):
            t = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
            n = (n - t * n.dot(t)) if n else t.orthogonal(); n.normalize(); s = t.cross(n); q = r[i] if isinstance(r, (list, tuple)) else r
            rings.append([bm.verts.new(p + (n * math.cos(a) + s * math.sin(a)) * q) for a in (k * 2 * math.pi / sides for k in range(sides))])
        for a, b in zip(rings, rings[1:]):
            for k in range(sides): bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
        if ends: bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); self.take(bm, mat, smooth=True)

    def turned(self, profile, at, axis, mat, sides=32, scale=(1, 1)):  # profile: [along the axis, radius]
        if FLAT[0]: sides = min(sides, 8)
        bm = bmesh.new(); x = V(axis).normalized(); y = x.orthogonal().normalized(); z = x.cross(y); rings = []
        for u, r in profile: rings.append([bm.verts.new(V(at) + x * u + (y * math.cos(a) * scale[0] + z * math.sin(a) * scale[1]) * max(r, 1e-4)) for a in (k * 2 * math.pi / sides for k in range(sides))])
        for a, b in zip(rings, rings[1:]):
            for k in range(sides): bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
        bm.faces.new(rings[0]); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); self.take(bm, mat, smooth=True)

    def sheet(self, rows, mat, thick=0, smooth=True, flip=False, face=None):  # rows of points; thick makes it solid, on the side away from its normal. face(i, j) names another surface, or None for a hole
        bm = bmesh.new(); v = [[bm.verts.new(p) for p in r] for r in rows]; names = []
        for i in range(len(rows) - 1):
            for j in range(len(rows[0]) - 1):
                q = [v[i][j], v[i + 1][j], v[i + 1][j + 1], v[i][j + 1]]
                if (q[0].co - q[1].co).length + (q[2].co - q[3].co).length < 1e-6 or (q[0].co - q[3].co).length + (q[1].co - q[2].co).length < 1e-6: continue
                m = mat if face is None else face(i, j)
                if m is None: continue
                f = bm.faces.new(q[::-1] if flip else q); f.smooth = smooth; names.append((f, m))
        for f, m in names: f.material_index = self.slot(m)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.normal_update()
        if thick: bmesh.ops.solidify(bm, geom=list(bm.faces), thickness=thick)
        bm.transform(self.at); me = bpy.data.meshes.new('part'); bm.to_mesh(me); bm.free(); self.parts.append(me)

    def slab(self, outline, depth, mat, round=0.005):  # a flat plate: outline of points in a plane, depth a vector through it
        bm = bmesh.new(); f = bm.faces.new([bm.verts.new(p) for p in outline]); r = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=V(depth), verts=[g for g in r['geom'] if isinstance(g, bmesh.types.BMVert)])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); self.take(bm, mat, round=round)

    def pane(self, c, hole, thick, mat, round=0.004, glass=None, seal=None):  # a flat panel (four corners) with a hole: (left, right, bottom, top), each as a share of the panel; glass and seal are surfaces
        c = [V(p) for p in c]; at = lambda u, v: c[0].lerp(c[1], u).lerp(c[3].lerp(c[2], u), v); n = (c[1] - c[0]).cross(c[3] - c[0]).normalized(); a, b, d, e = hole
        bm = bmesh.new(); o = [bm.verts.new(p) for p in c]; q = [at(a, d), at(b, d), at(b, e), at(a, e)]; i = [bm.verts.new(p) for p in q]; fs = [bm.faces.new((o[k], o[(k + 1) % 4], i[(k + 1) % 4], i[k])) for k in range(4)]
        r = bmesh.ops.extrude_face_region(bm, geom=fs); bmesh.ops.translate(bm, vec=-n * thick, verts=[g for g in r['geom'] if isinstance(g, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); self.take(bm, mat, round=round)
        if glass: self.slab([p - n * thick * 0.4 for p in q], -n * 0.006, glass, 0)
        if seal: m = sum(q, V((0, 0, 0))) / 4; w = [p + (m - p).normalized() * 0.006 - n * thick * 0.25 for p in q]; [self.tube([w[k], w[(k + 1) % 4]], 0.009, seal, 6) for k in range(4)]

    def tyre(self, at, r=0.36, w=0.2, axis=(0, 1, 0), rim='rust', mat='rubber', flat=0.0):
        h, q = w / 2, r * 0.62; prof = [(-h * 0.8, q), (-h * 0.98, q + 0.02), (-h, r * 0.8), (-h * 0.93, r * 0.93), (-h * 0.78, r * 0.985)]
        for k in range(5): c = (-0.6 + k * 0.3) * h; prof += [(c - 0.055 * h, r - 0.012), (c - 0.05 * h, r), (c + 0.05 * h * 3, r), (c + 0.16 * h, r - 0.012)]
        prof += [(h * 0.78, r * 0.985), (h * 0.93, r * 0.93), (h, r * 0.8), (h * 0.98, q + 0.02), (h * 0.8, q)]
        self.turned(prof, at, axis, mat, 48); self.turned([(-h * 0.82, q * 0.99), (-h * 0.86, q * 1.03), (-h * 0.7, q * 0.94), (-h * 0.2, q * 0.86), (-h * 0.25, q * 0.45), (-h * 0.5, q * 0.4), (-h * 0.55, 0.02)], at, axis, rim, 32)
        self.turned([(h * 0.82, q * 0.99), (h * 0.86, q * 1.03), (h * 0.7, q * 0.94), (h * 0.2, q * 0.86), (h * 0.25, q * 0.45), (h * 0.5, q * 0.4), (h * 0.55, 0.02)], at, axis, rim, 32)
        x = V(axis).normalized(); y = x.orthogonal().normalized(); z = x.cross(y)
        for s in (-1, 1):
            for k in range(5): a = k * 2 * math.pi / 5; self.turned([(0, 0.013), (0.014, 0.013), (0.016, 0.009)], V(at) + x * s * h * 0.45 + (y * math.cos(a) + z * math.sin(a)) * q * 0.28, x * s, rim, 6)

    def done(self, looks, crisp=False):  # crisp: a flat face stays flat up to its rounded edge (each corner looks the way its biggest face does)
        bm = bmesh.new()
        for me in self.parts: bm.from_mesh(me); bpy.data.meshes.remove(me)
        
        for e in bm.edges:
            if len(e.link_faces) == 2 and e.calc_face_angle(0) > 0.65: e.smooth = False
        me = bpy.data.meshes.new(self.name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(self.name, me); bpy.context.scene.collection.objects.link(o)
        for name in self.mats: me.materials.append(surface(name, looks[name]))
        bpy.context.view_layer.objects.active = o; o.select_set(True)
        if crisp: w = o.modifiers.new('crisp', 'WEIGHTED_NORMAL'); w.keep_sharp = True; w.weight = 100; bpy.ops.object.modifier_apply(modifier='crisp')
        return o


# ---- surfaces: each look is a function of a Paint, which returns colour, roughness, metal and height (m)
class Paint:
    def __init__(self, tree): self.t = tree; self.pos = self.n('ShaderNodeTexCoord').outputs['Object']; self.sep = self.n('ShaderNodeSeparateXYZ', Vector=self.pos).outputs
    def n(self, kind, **k):
        x = self.t.nodes.new(kind)
        for a, v in k.items(): self.put(x.inputs[a.replace('_', ' ')], v)
        return x
    def put(self, sock, v):
        if hasattr(v, 'links'): self.t.links.new(v, sock)
        elif isinstance(v, (tuple, list)) and sock.type == 'RGBA': sock.default_value = (*v, 1) if len(v) == 3 else v
        else: sock.default_value = v
    def m(self, op, a, b=0.0, c=None, clamp=False):
        x = self.t.nodes.new('ShaderNodeMath'); x.operation = op; x.use_clamp = clamp; self.put(x.inputs[0], a); self.put(x.inputs[1], b)
        if c is not None: self.put(x.inputs[2], c)
        return x.outputs[0]
    def ramp(self, v, a, b): x = self.t.nodes.new('ShaderNodeMapRange'); x.interpolation_type = 'SMOOTHSTEP'; [self.put(x.inputs[i], q) for i, q in enumerate((v, a, b, 0.0, 1.0))]; return x.outputs[0]
    def mix(self, f, a, b, how='MIX'):
        x = self.t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = how; self.put(x.inputs[0], f); self.put(x.inputs[6], a); self.put(x.inputs[7], b); return x.outputs[2]
    def lerp(self, f, a, b): return self.m('ADD', self.m('MULTIPLY', f, b), self.m('MULTIPLY', self.m('SUBTRACT', 1.0, f), a))
    def noise(self, scale, detail=6, rough=0.6, stretch=(1, 1, 1), shift=0.0):
        p = self.n('ShaderNodeMapping', Vector=self.pos); p.inputs['Scale'].default_value = stretch; p.inputs['Location'].default_value = (shift, shift * 1.7, shift * 0.6)
        x = self.n('ShaderNodeTexNoise', Vector=p.outputs[0], Scale=scale, Detail=detail, Roughness=rough); return x.outputs[0]
    def scan(self, name, size, what='color', turn=(0, 0, 0)):  # laid on from three sides, so it needs no unwrapping
        p = self.n('ShaderNodeMapping', Vector=self.pos); p.inputs['Scale'].default_value = (1 / size,) * 3; p.inputs['Rotation'].default_value = turn
        x = self.n('ShaderNodeTexImage', Vector=p.outputs[0]); x.image = bpy.data.images.load(f'{SCANS}/{name}_{what}.jpg', check_existing=True); x.projection = 'BOX'; x.projection_blend = 0.2
        if what != 'color': x.image.colorspace_settings.name = 'Non-Color'
        return x.outputs[0]
    def tint(self, c, sat=1.0, val=1.0, gam=1.0): x = self.n('ShaderNodeHueSaturation', Color=c, Saturation=sat, Value=val); return self.n('ShaderNodeGamma', Color=x.outputs[0], Gamma=gam).outputs[0]
    def edges(self, r=0.012):  # 1 along sharp edges, where paint goes first
        b = self.n('ShaderNodeBevel', Radius=r); b.samples = 8; g = self.n('ShaderNodeNewGeometry'); d = self.t.nodes.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; self.put(d.inputs[0], b.outputs[0]); self.put(d.inputs[1], g.outputs['Normal'])
        return self.ramp(d.outputs['Value'], 0.985, 0.86)
    def nook(self, dist=0.15): a = self.n('ShaderNodeAmbientOcclusion', Distance=dist); a.samples = 16; return self.m('SUBTRACT', 1.0, a.outputs['AO'])
    def up(self): return self.n('ShaderNodeSeparateXYZ', Vector=self.n('ShaderNodeNewGeometry').outputs['Normal']).outputs[2]
    def worn(self, base, rough, height, under, under_rough=0.8, under_metal=0.0, much=0.5, depth=0.0006, scale=18):  # paint gone at edges and in chips, showing what is under it
        f = self.m('ADD', self.m('MULTIPLY', self.edges(), 0.55), self.m('MULTIPLY', self.noise(scale, 8, 0.7), 0.75)); chip = self.ramp(f, 1.02 - much * 0.5, 1.06 - much * 0.5)
        return self.mix(chip, base, under), self.lerp(chip, rough, under_rough), self.m('MULTIPLY', chip, under_metal), self.m('SUBTRACT', height, self.m('MULTIPLY', chip, depth))


def surface(name, look):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); p = Paint(t); colour, rough, metal, height = look(p)
    out = t.nodes.new('ShaderNodeOutputMaterial'); out.name = 'out'; s = t.nodes.new('ShaderNodeBsdfPrincipled'); s.name = 'bsdf'
    bump = p.n('ShaderNodeBump', Height=height, Distance=1.0, Strength=1.0); p.put(s.inputs['Base Color'], colour); p.put(s.inputs['Roughness'], rough); p.put(s.inputs['Metallic'], metal); t.links.new(bump.outputs[0], s.inputs['Normal']); t.links.new(s.outputs[0], out.inputs[0])
    ao = p.n('ShaderNodeAmbientOcclusion', Distance=0.5); ao.samples = 16; c = p.n('ShaderNodeCombineColor'); [p.put(c.inputs[i], v) for i, v in enumerate((p.lerp(ao.outputs['AO'], getattr(look, 'open', 0.0), 1.0), rough, metal))]
    # a look may say how open to the sky it stays in its hollows (open, 0 to 1): pointing goes black where the dark under the stones' edges runs into it on small pictures
    for key, src in (('colour', colour), ('orm', c.outputs[0])): e = t.nodes.new('ShaderNodeEmission'); e.name = key; p.put(e.inputs[0], src)
    return m


# Whole walls on the pictures: the stones of a wall (chart: a number for each wall) lie there side by side as they do in it, not each on its own, which left most of the picture to the
# gaps between them. mark() tells which faces, and where on the wall; unwrap() puts the walls beside everything else, each as big as the room allows.
def mark(me, number, o, u, scale=1.0, facing=None):
    uv = me.uv_layers.new(name='plan'); at = me.attributes.new('chart', 'INT', 'FACE'); o = V(o)
    for f in me.polygons:
        if facing is not None and f.normal.dot(facing) < 0.5: continue
        at.data[f.index].value = number
        for l in f.loop_indices: p = me.vertices[me.loops[l].vertex_index].co - o; uv.data[l].uv = (p.dot(u) * scale, p.z * scale)
def unwrap(o, margin, aspect=True):  # aspect=False: for looks made of long pictures, whose shape Blender would otherwise press the whole layout to
    me = o.data; at = me.attributes.get('chart'); me.uv_layers.new(name='atlas'); me.uv_layers.active = me.uv_layers['atlas']; me.uv_layers['atlas'].active_render = True
    which = np.zeros(len(me.polygons), 'i4')
    if at: at.data.foreach_get('value', which)
    me.polygons.foreach_set('select', which == 0); bpy.context.tool_settings.mesh_select_mode = (False, False, True); bpy.ops.object.mode_set(mode='EDIT')
    if not which.any(): bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=margin, area_weight=0.0, correct_aspect=aspect, scale_to_bounds=False); aspect or bpy.ops.uv.pack_islands(rotate=True, margin=margin, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT')
    if not which.any(): return
    n = len(me.loops); plan, uv = np.zeros(n * 2, 'f4'), np.zeros(n * 2, 'f4'); me.uv_layers['plan'].data.foreach_get('uv', plan); me.uv_layers['atlas'].data.foreach_get('uv', uv); plan, uv = plan.reshape(-1, 2), uv.reshape(-1, 2)
    many = np.zeros(len(me.polygons), 'i4'); me.polygons.foreach_get('loop_total', many); on = np.repeat(which, many); area = np.zeros(len(me.polygons), 'f4'); me.polygons.foreach_get('area', area)
    rest = 0.6 / math.sqrt(area[which == 0].sum()); box = {k: (plan[on == k].min(0), plan[on == k].max(0)) for k in np.unique(which[which > 0])}; order = sorted(box, key=lambda k: -min(box[k][1] - box[k][0])); gap = 0.003
    def fit(f, d):  # shelves in the two strips beside a square of side f; d: picture widths a metre. Walls get up to three times what the rest does
        put = {}; strips = [[f, 0.0, 1.0, 1.0, 0.0, 0.0], [0.0, f, f, 1.0, 0.0, 0.0]]  # x0 y0 x1 y1, then how far along the shelf and how deep it is
        for k in order:
            w, h = (box[k][1] - box[k][0]) * d + gap; done = False
            for s in strips:
                for turn in (False, True):
                    a, b = (h, w) if turn else (w, h)
                    if s[0] + s[4] + a <= s[2] and s[1] + b <= s[3]: put[k] = (s[0] + s[4], s[1], turn); s[4] += a; s[5] = max(s[5], b); done = True; break
                    if s[0] + a <= s[2] and s[1] + s[5] + b <= s[3]: s[1] += s[5]; put[k] = (s[0], s[1], turn); s[4], s[5] = a, b; done = True; break
                if done: break
            if not done: return None
        return put
    best = (0,)
    for f in np.arange(0.3, 0.9, 0.02):
        lo, hi = 0.0, 0.5
        for _ in range(14): d = (lo + hi) / 2; lo, hi = (d, hi) if fit(f, d) else (lo, d)
        if min(lo, rest * f * 3) > best[0]: best = (min(lo, rest * f * 3), f, lo)
    _, f, d = best; uv *= f
    for k, (x, y, turn) in fit(f, d).items(): q = (plan[on == k] - box[k][0]) * d; uv[on == k] = (np.stack((box[k][1][1] * d - box[k][0][1] * d - q[:, 1], q[:, 0]), 1) if turn else q) + (x + gap / 2, y + gap / 2)
    me.uv_layers['atlas'].data.foreach_set('uv', uv.reshape(-1)); me.uv_layers.remove(me.uv_layers['plan']); print(o.name, 'walls', len(box), 'at', round(1 / d, 1), 'm a picture, the rest in', round(float(f), 2), 'of it')

def bake(o, size=2048, samples=4, out='/tmp/close', aspect=True):
    os.makedirs(out, exist_ok=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = False; sc.render.bake.margin = 8; sc.cycles.max_bounces = 0
    me = o.data; unwrap(o, 0.0015, aspect)
    pics = {}
    for key, kind in (('colour', 'EMIT'), ('orm', 'EMIT'), ('normal', 'NORMAL')):
        img = bpy.data.images.new(f'{o.name}_{key}', size, size, alpha=False, float_buffer=False); img.colorspace_settings.name = 'sRGB' if key == 'colour' else 'Non-Color'
        for m in me.materials:
            t = m.node_tree; t.links.new(t.nodes['bsdf' if key == 'normal' else key].outputs[0], t.nodes['out'].inputs[0]); x = t.nodes.new('ShaderNodeTexImage'); x.image = img; t.nodes.active = x
        sc.cycles.samples = 2 if key == 'normal' else samples
        bpy.ops.object.bake(type=kind); img.filepath_raw = f'{out}/{o.name}_{key}.png'; img.file_format = 'PNG'; img.save(); pics[key] = img
    # one plain material with the pictures, for the export
    m = bpy.data.materials.new(o.name + ' baked'); m.use_nodes = True; t = m.node_tree; s = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); tex = {}
    for k, img in pics.items(): x = t.nodes.new('ShaderNodeTexImage'); x.image = img; tex[k] = x
    sp = t.nodes.new('ShaderNodeSeparateColor'); t.links.new(tex['orm'].outputs[0], sp.inputs[0]); nm = t.nodes.new('ShaderNodeNormalMap'); t.links.new(tex['normal'].outputs[0], nm.inputs['Color'])
    t.links.new(tex['colour'].outputs[0], s.inputs['Base Color']); t.links.new(sp.outputs[1], s.inputs['Roughness']); t.links.new(sp.outputs[2], s.inputs['Metallic']); t.links.new(nm.outputs[0], s.inputs['Normal'])
    me.materials.clear(); me.materials.append(m); [setattr(f, 'material_index', 0) for f in me.polygons]
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f'{out}/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)
    print(o.name, 'baked;', sum(len(p.vertices) - 2 for p in me.polygons), 'triangles')


# The light and middle versions of a building of stones and slates: its plain shape, made again by the same function without them, wearing pictures of the baked model. Call it after
# bake(o). Writes NAME_flat.glb, its pictures as in bake (NAME_flat_colour.png and so on) and one of the colours darkened in the hollows (NAME_flat.png): flat.mjs turns them into the two.
def flatten(o, make, size=1024, out='/tmp/close', reach=0.05):
    name = o.name; o.name = name + ' full'; FLAT[0] = True; low = make(); FLAT[0] = False; sc = bpy.context.scene; bpy.ops.object.select_all(action='DESELECT'); low.select_set(True); bpy.context.view_layer.objects.active = low
    t = o.data.materials[0].node_tree; pic = {k: next(n for n in t.nodes if n.type == 'TEX_IMAGE' and n.image.name.endswith(k)) for k in ('colour', 'orm')}; e = t.nodes.new('ShaderNodeEmission'); m = t.nodes.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.blend_type = 'MULTIPLY'; m.inputs[0].default_value = 0.75
    sp = t.nodes.new('ShaderNodeSeparateColor'); t.links.new(pic['orm'].outputs[0], sp.inputs[0]); t.links.new(pic['colour'].outputs[0], m.inputs[6]); t.links.new(sp.outputs[0], m.inputs[7]); t.links.new(m.outputs[2], e.inputs[0]); t.links.new(e.outputs[0], next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL').inputs[0])
    me = low.data; me.materials.clear(); w = bpy.data.materials.new('flat'); w.use_nodes = True; me.materials.append(w); [setattr(f, 'material_index', 0) for f in me.polygons]; me.uv_layers.new(name='atlas'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.001, area_weight=0.0, correct_aspect=aspect, scale_to_bounds=False); aspect or bpy.ops.uv.pack_islands(rotate=True, margin=margin, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT')
    x = w.node_tree.nodes.new('ShaderNodeTexImage'); w.node_tree.nodes.active = x; o.select_set(True); bpy.context.view_layer.objects.active = low
    sc.render.engine = 'CYCLES'; sc.render.bake.margin = 6; end = next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL').inputs[0]; bsdf = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED')
    def shot(key, kind='EMIT', samples=4):
        img = bpy.data.images.new(f'{name}_flat{key}', size * 2, size * 2, alpha=False); img.colorspace_settings.name = 'Non-Color' if key in ('_orm', '_normal') else 'sRGB'; x.image = img; sc.cycles.samples = samples; bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=reach, max_ray_distance=reach + 0.09); img.filepath_raw = f'{out}/{name}_flat{key}.png'; img.file_format = 'PNG'; img.save()
    shot(''); t.links.new(pic['colour'].outputs[0], e.inputs[0]); shot('_colour'); t.links.new(pic['orm'].outputs[0], e.inputs[0]); shot('_orm'); t.links.new(bsdf.outputs[0], end); shot('_normal', 'NORMAL', 2)
    o.select_set(False); bpy.ops.export_scene.gltf(filepath=f'{out}/{name}_flat.glb', use_selection=True, export_yup=True, export_image_format='NONE', export_tangents=False); print(name, 'flat;', sum(len(p.vertices) - 2 for p in me.polygons), 'triangles')


def picture(o, path, eye, to, lens=50, w=1200, h=750, samples=int(os.environ.get("SAMPLES", 10)), sun=(-0.55, -0.35, 0.6)):  # a quick look, in daylight on sand
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; sc.render.resolution_x, sc.render.resolution_y = w, h; sc.view_settings.view_transform = 'AgX'
    if not sc.world:
        sc.world = bpy.data.worlds.new('sky'); sc.world.use_nodes = True; b = next(n for n in sc.world.node_tree.nodes if n.type == 'BACKGROUND'); g = sc.world.node_tree.nodes.new('ShaderNodeTexCoord'); r = sc.world.node_tree.nodes.new('ShaderNodeMix'); r.data_type = 'RGBA'; z = sc.world.node_tree.nodes.new('ShaderNodeSeparateXYZ')
        l = sc.world.node_tree.links; l.new(g.outputs['Generated'], z.inputs[0]); l.new(z.outputs[2], r.inputs[0]); r.inputs[6].default_value = (0.75, 0.83, 0.92, 1); r.inputs[7].default_value = (0.12, 0.28, 0.6, 1); l.new(r.outputs[2], b.inputs[0]); b.inputs[1].default_value = 0.9
        s = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); s.data.energy = 4; s.data.angle = 0.0093; s.data.color = (1, 0.93, 0.82); s.rotation_euler = V(sun).to_track_quat('Z', 'Y').to_euler(); sc.collection.objects.link(s)
        bpy.ops.mesh.primitive_plane_add(size=60); f = bpy.context.object; m = bpy.data.materials.new('sand'); m.use_nodes = True; next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'].default_value = (0.42, 0.36, 0.26, 1); f.data.materials.append(m)
        sc.camera = bpy.data.objects.new('eye', bpy.data.cameras.new('eye')); sc.collection.objects.link(sc.camera)
    c = sc.camera; c.data.lens = lens; c.location = eye; c.rotation_euler = (V(to) - V(eye)).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = path; bpy.ops.render.render(write_still=True)
