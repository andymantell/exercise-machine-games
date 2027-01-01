"""A quick picture of a shape or a finished model: python look.py cow [cell]   -> /tmp/an/NAME-look.jpg"""
import sys, importlib, math, numpy as np, bpy, os
sys.path.insert(0, os.path.dirname(__file__)); from mathutils import Vector as V
OUT = os.environ.get('OUT', '/tmp/an'); os.makedirs(OUT, exist_ok=True)
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = int(os.environ.get('SAMPLES', 12)); s.cycles.use_denoising = False; s.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .65, .8, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = 3; l.angle = .05; o = bpy.data.objects.new('sun', l); o.rotation_euler = (math.radians(40), math.radians(18), math.radians(-25)); s.collection.objects.link(o)
def mesh(v, t, colour=(.35, .12, .06), name='m', smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata([(x, -z, y) for x, y, z in v], [], [tuple(int(i) for i in q) for q in t]); me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons)); m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*colour, 1); b.inputs['Roughness'].default_value = .6; me.materials.append(m)
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o, m
def shoot(name, eye, at, lens=60, w=900, h=640):
    s = bpy.context.scene; c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); s.collection.objects.link(o); e, a = V((eye[0], -eye[2], eye[1])), V((at[0], -at[2], at[1])); o.location = e; o.rotation_euler = (a - e).to_track_quat('-Z', 'Y').to_euler(); s.camera = o
    s.render.resolution_x, s.render.resolution_y = w, h; s.render.image_settings.file_format = 'JPEG'; s.render.filepath = f'{OUT}/{name}.jpg'; bpy.ops.render.render(write_still=True)
VIEWS = {'cow': [([.2, 1.0, 5.2], [.25, .75, 0], 60), ([3.6, 1.5, 3.2], [.25, .75, 0], 60), ([2.15, 1.25, 1.5], [1.3, 1.1, 0], 75), ([-3.6, 1.6, 2.6], [0, .75, 0], 60)],
         'horse': [([.2, 1.1, 6], [.2, .85, 0], 60), ([4.0, 1.6, 3.6], [.3, .9, 0], 60), ([2.3, 1.6, 1.7], [1.35, 1.45, 0], 75), ([-4, 1.7, 3], [0, .85, 0], 60)],
         'seal': [([0, .5, 4.2], [0, .2, 0], 60), ([3, .9, 2], [.1, .2, 0], 60), ([1.7, .5, .9], [.85, .25, 0], 75), ([-2.6, 1.2, 1.9], [-.2, .2, 0], 60)]}
def sheet(name, n):
    from PIL import Image
    a = [Image.open(f'{OUT}/v{i}.jpg') for i in range(n)]; w, h = a[0].size; s = Image.new('RGB', (w * 2, h * ((n + 1) // 2))); [s.paste(q, (i % 2 * w, i // 2 * h)) for i, q in enumerate(a)]; s.save(f'{OUT}/{name}.jpg', quality=88)
if __name__ == '__main__':
    name, cell = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else .01; A = importlib.import_module(name); v, t = A.make().half(*A.BOX, cell); print(len(v), 'points'); clear(); v = v * [1, 1, 1]; keep = (v[t][:, :, 2] > -cell * .2).all(1); t = t[keep]; mesh(v, t); mesh(v * [1, 1, -1], t[:, ::-1]); mesh([[-9, 0, -9], [-9, 0, 9], [9, 0, 9], [9, 0, -9]], [[0, 1, 2, 3]], (.25, .3, .15))
    for i, (e, a, l) in enumerate(VIEWS[name]): shoot(f'v{i}', e, a, l)
    sheet(f'{name}-look', 4)
