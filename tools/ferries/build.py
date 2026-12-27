"""Builds the ferries: python tools/ferries/build.py [name ...]. Needs bpy from pip (made with 5.3.1).
Writes tools/ferries/out/<name>.glb and seats.json; tools/ferries/pack.mjs then packs them into public/models/ferries."""
import json, os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
import bpy
from yard import ensign_colour, srgb, Mesh
from boats import BUILDS, BASE

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out')
os.makedirs(OUT, exist_ok=True)
ROUGH = dict(glass=.06, hull=.32, topstrake=.32, boot=.4, cabin=.38, roof=.42, stem=.4, transom=.35, wood=.42, sole=.85, deck=.75, seat=.6, inside=.55, antifoul=.8, gap=1)

# What a livery can repaint. Everything else keeps its colour in the vertices and shares one material, for the phone's sake.
PAINT = ('hull', 'topstrake', 'boot', 'antifoul', 'strake', 'rail', 'cabin', 'roof')


def material(name, colour):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*srgb(colour), 1)
    b.inputs['Roughness'].default_value = ROUGH.get(name, .55)
    if name == 'glass':
        b.inputs['Alpha'].default_value = .55
        m.surface_render_method = 'BLENDED'
    m.use_backface_culling = name not in ('ensign',)
    return m


def flag(o, uv):
    """The red ensign as a small picture on the cloth, drawn here, four samples to a pixel each way."""
    W, H, N = 128, 64, 4
    im = bpy.data.images.new('ensign', W, H)
    px = []
    for y in range(H):
        for x in range(W):
            c = [0, 0, 0]
            for i in range(N * N):
                h = ensign_colour((x + (i % N + .5) / N) / W, (y + (i // N + .5) / N) / H)
                for k in range(3): c[k] += int(h[1 + 2 * k:3 + 2 * k], 16) / 255 / N / N
            px += [*c, 1]
    im.pixels = px; im.pack()
    layer = o.data.uv_layers.new(name='uv')
    for p, q in zip(o.data.polygons, uv):
        for li, c in zip(p.loop_indices, q): layer.data[li].uv = c
    m = o.data.materials[0]
    n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im
    m.node_tree.links.new(n.outputs['Color'], m.node_tree.nodes['Principled BSDF'].inputs['Base Color'])


def to_object(name, M, colours):
    me = bpy.data.meshes.new(name)
    me.from_pydata([(p.x, -p.z, p.y) for p in M.v], [], M.f)
    slot, tint = {}, []
    for k, mat in enumerate(M.m):
        key = 'ensign' if mat == 'cloth' else 'fittings' if mat.startswith('#') else mat
        if key == 'transom' and colours.get('transom') is None: key = 'hull'
        own = srgb(mat) if mat.startswith('#') else [1, 1, 1]
        if key not in PAINT and key not in ('fittings', 'ensign', 'glass'): key, own = 'fittings', srgb(colours[key])
        if key not in slot:
            slot[key] = len(slot)
            c = '#ffffff' if key in ('fittings', 'ensign') else colours[key]
            me.materials.append(material(key, c))
        me.polygons[k].material_index = slot[key]
        me.polygons[k].use_smooth = M.smooth[k]
        tint.append(own)
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    return o, tint


def clean(M):
    """Drop faces with no area, which the bevels and tapering stems leave behind."""
    keep = []
    for k, q in enumerate(M.f):
        p = [M.v[i] for i in q]
        a = sum(((p[i] - p[0]).cross(p[i + 1] - p[0]) for i in range(1, len(p) - 1)), p[0] * 0)
        if a.length > 1e-8: keep.append(k)
    M.f, M.m, M.smooth = [M.f[k] for k in keep], [M.m[k] for k in keep], [M.smooth[k] for k in keep]


def bake(o, tint, samples=48):
    """Shade each corner by how much sky it sees, then colour it with its fitting's paint."""
    me = o.data
    at = me.color_attributes.new('ao', 'BYTE_COLOR', 'CORNER')
    me.color_attributes.active_color = at
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = samples
    if sc.world is None: sc.world = bpy.data.worlds.new('w')
    sc.world.light_settings.distance = 2.2
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True); bpy.context.view_layer.objects.active = o
    sc.render.bake.target = 'VERTEX_COLORS'
    bpy.ops.object.bake(type='AO')
    # one value to a vertex within a smooth patch, or the noise shows as speckle
    acc = {}
    for p in me.polygons:
        for li in p.loop_indices:
            k = (me.loops[li].vertex_index, p.use_smooth or p.index)
            acc.setdefault(k, []).append(at.data[li].color[0])
    for p in me.polygons:
        for li in p.loop_indices:
            v = acc[(me.loops[li].vertex_index, p.use_smooth or p.index)]
            a = .28 + .72 * (sum(v) / len(v)) ** .9
            c = tint[p.index]
            at.data[li].color = (c[0] * a, c[1] * a, c[2] * a, 1)


def lid(H, parent, n=24):
    """The 'watermask' of docs/conventions.md: a lid at the gunwale that keeps the sea from being drawn inside her."""
    v, f = [], []
    for i in range(n + 1):
        s = .005 + .975 * i / n
        y = H.sheer(s) - .03
        v += [(k * max(H.x(s, y) - .03, .01), -H.z(s, y), y) for k in (1, -1)]
        if i: f.append((2 * i - 2, 2 * i, 2 * i + 1, 2 * i - 1))
    me = bpy.data.meshes.new('watermask'); me.from_pydata(v, [], f)
    me.materials.append(bpy.data.materials.new('watermask'))
    o = bpy.data.objects.new('watermask', me); bpy.context.scene.collection.objects.link(o); o.parent = parent
    return o


def build(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    fn, colours = BUILDS[name]
    b = fn()
    clean(b.M); clean(b.cloth)
    colours = {**BASE, **colours}
    o, tint = to_object(name, b.M, colours)
    bake(o, tint)
    objs = [o]
    if b.cloth.f:
        c, ct = to_object('ensign', b.cloth, colours)
        flag(c, b.cloth.uv)
        c.parent = o; objs.append(c)
    objs.append(lid(b.H, o))
    bpy.ops.object.select_all(action='DESELECT')
    for q in objs: q.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, name + '.glb'), use_selection=True, export_yup=True, export_vertex_color='ACTIVE',
                              export_all_vertex_colors=False, export_texcoords=True, export_animations=False, export_apply=True)
    tris = sum(len(q) - 2 for q in b.M.f + b.cloth.f)
    r = lambda s: [round(s[0], 2), round(s[1], 2), round(s[2], 2), round(s[3], 2), s[4]]
    print(f'{name}: {tris} triangles, {len(b.seats)} seats, {len(o.data.materials)} materials', flush=True)
    return dict(seats=[r(s) for s in b.seats], helm=r(b.helm) if b.helm else None)


if __name__ == '__main__':
    names = [a for a in sys.argv[1:] if not a.startswith('-')] or list(BUILDS)
    for n in names:
        with open(os.path.join(OUT, n + '.json'), 'w') as f: json.dump(build(n), f)
