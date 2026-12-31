"""The plain shape and its pictures (kit.py, flatten) for a building already baked, without baking it again: reflat.py MODULE FUNCTION NAME, then flat.mjs."""
import importlib
import sys

import bpy
import numpy as np

import kit

module, make, name = sys.argv[1:4]
make = getattr(importlib.import_module(module), make); AT = '/tmp/close'
bpy.ops.import_scene.gltf(filepath=f'{AT}/{name}.glb'); parts = [k for k in bpy.context.scene.objects if k.type == 'MESH']; bpy.ops.object.select_all(action='DESELECT'); [k.select_set(True) for k in parts]
bpy.context.view_layer.objects.active = parts[0]; (bpy.ops.object.join() if len(parts) > 1 else None); o = bpy.context.object; bpy.ops.object.transform_apply(); o.name = name
[bpy.data.images.remove(i) for i in list(bpy.data.images)]  # those the model brought, which have the same names
def spread(l): u = np.empty(len(o.data.loops) * 2); l.data.foreach_get('uv', u); return u.std()
best = max(o.data.uv_layers, key=spread).name; [o.data.uv_layers.remove(o.data.uv_layers[n]) for n in [l.name for l in o.data.uv_layers] if n != best]  # lettering brings a second, empty layout
w = bpy.data.materials.new('baked'); w.use_nodes = True; t = w.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); pic = {}
for k in ('colour', 'orm', 'normal'):
    x = pic[k] = t.nodes.new('ShaderNodeTexImage'); x.image = bpy.data.images.load(f'{AT}/{name}_{k}.png'); x.image.name = f'{name}_{k}'; x.image.colorspace_settings.name = 'sRGB' if k == 'colour' else 'Non-Color'
t.links.new(pic['colour'].outputs[0], b.inputs['Base Color']); n = t.nodes.new('ShaderNodeNormalMap'); t.links.new(pic['normal'].outputs[0], n.inputs['Color']); t.links.new(n.outputs[0], b.inputs['Normal'])
o.data.materials.clear(); o.data.materials.append(w); [setattr(f, 'material_index', 0) for f in o.data.polygons]
kit.flatten(o, make)
