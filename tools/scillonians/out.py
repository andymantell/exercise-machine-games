"""Build a ship at both levels of detail, write public/models/scillonians/<id>.glb, and render checks on request.

    python3 scillonian_iii.py                       # writes the models
    python3 scillonian_iii.py --render DIR side bow # look at it first: side, bow, stern, top, port, quarter
"""
import math
import os
import shutil
import subprocess
import sys
import time
import bpy
from mathutils import Vector
from kit import export

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'models', 'scillonians')
VIEWS = {  # camera position, target, width of an orthographic view in metres or None for a lens, in game axes
    'side': ((-200, 5, 0), (0, 5, 0), 80), 'port': ((200, 5, 0), (0, 5, 0), 80),
    'top': ((0, 200, 0), (0, 0, 0), 80), 'front': ((0, 6, 200), (0, 6, 0), 32), 'back': ((0, 6, -200), (0, 6, 0), 32),
    'bow': ((-38, 10, 62), (0, 5, 4), None), 'stern': ((-42, 12, -58), (0, 5, -4), None), 'quarter': ((44, 22, -52), (0, 5, -3), None),
    'close': ((-26, 3, 20), (0, 6, 12), None), 'gig': ((30, 1.6, 40), (0, 6, 4), None),
}


def render(folder, names, name):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples, sc.cycles.use_denoising = 24, True
    sc.render.resolution_x, sc.render.resolution_y = 1500, 800
    sc.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('w')
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.42, 0.55, 0.75, 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = 0.8
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy, sun.data.angle = 2.6, 0.02
    sun.rotation_euler = (math.radians(48), 0, math.radians(-38))
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    sc.collection.objects.link(cam)
    sc.camera = cam
    b = lambda p: Vector((p[0], -p[2], p[1]))
    for n in names:
        at, to, ortho = VIEWS[n]
        cam.location = b(at)
        d = b(to) - b(at)
        cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        if n == 'top':
            cam.rotation_euler = (0, 0, math.radians(-90))
        cam.data.type = 'ORTHO' if ortho else 'PERSP'
        cam.data.clip_end = 1000
        if ortho:
            cam.data.ortho_scale = ortho
        else:
            cam.data.lens = 30
        sc.render.filepath = os.path.join(folder, f'{name}-{n}.png')
        bpy.ops.render.render(write_still=True)


def finish(build, name):
    t = time.time()
    args = sys.argv[1:]
    if '--render' in args:
        i = args.index('--render')
        s = build(0)
        print(name, s.tris(), 'triangles')
        s.meshes(ao=False)
        return render(args[i + 1], args[i + 2:] or ['side', 'bow', 'stern'], name)
    os.makedirs(ROOT, exist_ok=True)
    for detail, tail in ((0, ''), (1, '-far')):
        s = build(detail)
        objs = s.meshes(ao=True, samples=20 if detail else 32)
        path = os.path.join(ROOT, f'{name}{tail}.glb')
        export(path, objs)
        if shutil.which('gltfpack'):  # npm i -g gltfpack: a quarter of the size
            subprocess.run(['gltfpack', '-i', path, '-o', path, '-cc', '-km', '-vp', '14', *(['-kv', '-vtf'] if s.skins else [])], check=True)
        else:
            print('gltfpack not found: left uncompressed')
        print(f'{name}{tail}: {s.tris()} triangles, {os.path.getsize(path) // 1024} KB, {time.time() - t:.0f} s')
