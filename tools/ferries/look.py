"""Pictures of a built ferry, to hold against photographs: python tools/ferries/look.py DIR name [name ...]
[--views side,bow,quarter,above] [--size 960]. Blender's Cycles, on the processor."""
import json, os, struct, sys, math
import bpy
from mathutils import Vector
HERE = os.path.dirname(os.path.abspath(__file__))
a = sys.argv[1:]
opt = lambda k, d: a[a.index(k) + 1] if k in a else d
views = opt('--views', 'side,bow,quarter,above').split(',')
size = int(opt('--size', 960)); lens = float(opt('--lens', 60))
pos = [q for i, q in enumerate(a) if not q.startswith('--') and not (i and a[i - 1].startswith('--'))]
VIEWS = dict(side=(90, 4, 1.0), bow=(35, 9, 1.0), quarter=(148, 16, 1.0), above=(60, 38, 1.0), top=(140, 62, .6), stern=(180, 14, .8), starboard=(-90, 4, 1), ahead=(8, 10, .75), photo=(-33, 11, .8), abeam=(58, 9, .8), close=(50, 14, .5), inside=(160, 40, .7))
for name in pos[1:]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(HERE, 'out', name + '.glb'))
    sc = bpy.context.scene
    with open(os.path.join(HERE, 'out', name + '.glb'), 'rb') as f:
        f.seek(12); n = struct.unpack('<I', f.read(4))[0]; f.read(4); J = json.loads(f.read(n))
    paint = {m['name']: m.get('pbrMetallicRoughness', {}).get('baseColorFactor', [1, 1, 1, 1]) for m in J['materials']}
    lid = bpy.data.objects['watermask']; edge = [lid.matrix_world @ v.co for v in lid.data.vertices]
    bpy.data.objects.remove(lid)
    for m in bpy.data.materials:
        if m.name.startswith('ensign'): continue
        b = m.node_tree.nodes.get('Principled BSDF')
        c = m.node_tree.nodes.new('ShaderNodeVertexColor'); c.layer_name = 'Color'
        mix = m.node_tree.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs[0].default_value = 1
        col = paint.get(m.name.split('.')[0], [1, 1, 1, 1])
        for l in list(b.inputs['Base Color'].links): m.node_tree.links.remove(l)
        mix.inputs[6].default_value = (*(1, 1, 1), 1) if m.name.split('.')[0] in ('fittings', 'ensign') else col
        m.node_tree.links.new(c.outputs[0], mix.inputs[7]); m.node_tree.links.new(mix.outputs[2], b.inputs['Base Color'])
    pts = [o.matrix_world @ Vector(c) for o in bpy.data.objects if o.type == 'MESH' for c in o.bound_box]
    L = max(p.y for p in pts) - min(p.y for p in pts); H = max(p.z for p in pts)
    # the sea, with the boat's own shape cut out of it as the game's watermask does
    side = [Vector((p.x * .8, p.y * .985, 0)) for p in edge[::2]]
    k, ends = 600, [side[0].y, side[-1].y]
    v, f = [], []
    quad = lambda *q: (f.append(range(len(v), len(v) + 4)), v.extend(q))
    for y0, y1 in ((-k, min(ends)), (max(ends), k)): quad((-k, y0, 0), (k, y0, 0), (k, y1, 0), (-k, y1, 0))
    for a, c in zip(side, side[1:]):
        for m in (1, -1): quad((m * a.x, a.y, 0), (m * k, a.y, 0), (m * k, c.y, 0), (m * c.x, c.y, 0))
    me = bpy.data.meshes.new('sea'); me.from_pydata(v, [], [list(q) for q in f])
    w = bpy.data.objects.new('sea', me); sc.collection.objects.link(w)
    m = bpy.data.materials.new('water'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (.03, .12, .15, 1); b.inputs['Roughness'].default_value = .12
    n = m.node_tree.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 90; bp = m.node_tree.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .12
    m.node_tree.links.new(n.outputs[0], bp.inputs['Height']); m.node_tree.links.new(bp.outputs[0], b.inputs['Normal']); w.data.materials.append(m)
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3.6; sun.data.angle = .02; sun.rotation_euler = (math.radians(48), 0, math.radians(58)); sc.collection.objects.link(sun)
    sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.55, .7, .9, 1); sc.world.node_tree.nodes['Background'].inputs[1].default_value = .75
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = lens
    sc.render.engine = 'CYCLES'; sc.cycles.samples = int(opt('--samples', 24)); sc.cycles.use_denoising = False; sc.view_settings.view_transform = 'Standard'
    try: sc.cycles.use_denoising = True
    except Exception: pass
    sc.render.resolution_x, sc.render.resolution_y = size, int(size * .5)
    for v in views:
        az, el, k = VIEWS[v]
        d = L * k * lens / 30
        t = Vector((0, 0, H * .28)) if v not in ('close', 'ahead') else Vector((0, -L * .22, H * .35))
        # azimuth 0 looks from dead ahead (bow is -y here), 90 from port
        q = t + Vector((math.sin(math.radians(az)) * math.cos(math.radians(el)), -math.cos(math.radians(az)) * math.cos(math.radians(el)), math.sin(math.radians(el)))) * d
        cam.location = q; cam.rotation_euler = (t - q).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(pos[0], f'{name}-{v}.png'); sc.render.image_settings.file_format = 'PNG'
        bpy.ops.render.render(write_still=True)
