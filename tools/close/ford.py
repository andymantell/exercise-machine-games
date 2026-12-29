# The campsite's Ford 1920 with its cab, and the galvanised mesh trailer it pulls the campers' bags with. Three photographs solved together with the makers' sizes
# (docs/tractors.md). x runs forward from the rear axle (the trailer: from its own), y to the left, the ground is 0. A bake: SCANS=folder python ford.py ford,bagtrailer
import json
from tractor import *
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union
FONT = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'; SERIF = '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'
GLASS = []  # panes to see through: four corners each. pack.mjs gives them a surface of their own

def letters(m, text, at, along, up, width, high, mat='letter', font=FONT, bold=0.012):  # a line of lettering `width` long from `at`, running `along`
    c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.font = bpy.data.fonts.load(font, check_existing=True); c.offset = bold; c.resolution_u = 4; lay(m, c, at, along, up, width, high, mat)
def lay(m, c, at, along, up, width, high, mat):  # a flat outline, cut out and stuck on
    c.extrude = 0.0006; o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); bm = bmesh.new(); bm.from_mesh(me); xs, ys = [[v.co[i] for v in bm.verts] for i in (0, 1)]
    x, y = V(along).normalized(), V(up).normalized(); n = x.cross(y); a = Matrix((x * width / (max(xs) - min(xs)), y * high / (max(ys) - min(ys)), n)).transposed().to_4x4(); a.translation = V(at) - (x * width / (max(xs) - min(xs))) * min(xs) - (y * high / (max(ys) - min(ys))) * min(ys); bm.transform(a); m.take(bm, mat)
# The maker's own letters on the bonnet, traced from the photograph of its left side: broad, with heavy uprights and thin bars. The height is 1; each is its outline and its holes.
def blob(x0, x1, y0, y1, r, corners=(1, 1, 1, 1)):  # a box with rounded corners: bottom left, bottom right, top right, top left
    p = []
    for k, (cx, cy) in enumerate(((x0, y0), (x1, y0), (x1, y1), (x0, y1))):
        q = r * corners[k]; ox, oy = cx + (q if k in (0, 3) else -q), cy + (q if k < 2 else -q); p += [(ox + q * math.cos(a), oy + q * math.sin(a)) for a in np.linspace(math.pi * (1 + k / 2), math.pi * (1.5 + k / 2), 9)] if q else [(cx, cy)]
    return Polygon(p)
bar = lambda x0, x1, y0, y1: blob(x0, x1, y0, y1, 0)
def GLYPHS():
    nine = blob(0, 1.32, 0, 1, 0.4) - blob(0.5, 0.8, 0.63, 0.82, 0.09) - bar(-0.1, 0.5, 0.22, 0.38) - blob(0.4, 0.8, 0.22, 0.38, 0.06, (0, 1, 1, 0))
    two = unary_union([bar(0, 1.3, 0, 0.23), blob(0, 1.3, 0.38, 1, 0.31, (0, 1, 1, 0.9)) - blob(0.5, 0.78, 0.68, 0.8, 0.055) - bar(-0.1, 0.5, 0.56, 0.68), blob(0, 0.62, 0, 0.56, 0.24, (0, 0, 0, 1))])
    return {'F': (1.55, unary_union([bar(0, 0.64, 0, 1), bar(0, 1.55, 0.73, 1), bar(0, 1.5, 0.31, 0.58)])), 'O': (1.79, blob(0, 1.79, 0, 1, 0.43) - blob(0.6, 1.19, 0.25, 0.75, 0.1)),
        'R': (1.75, unary_union([bar(0, 0.6, 0, 1), blob(0, 1.72, 0.32, 1, 0.3, (0, 0.75, 1, 0)), blob(1.13, 1.75, 0, 0.5, 0.2, (0, 0, 1, 0))]) - blob(0.6, 1.1, 0.59, 0.76, 0.07, (0, 1, 1, 0))), 'D': (1.7, blob(0, 1.7, 0, 1, 0.45, (0, 1, 1, 0)) - blob(0.6, 1.12, 0.25, 0.75, 0.12, (0, 1, 1, 0))),
        '1': (0.47, bar(0, 0.47, 0, 1)), '9': (1.32, nine), '2': (1.3, two), '0': (1.32, blob(0, 1.32, 0, 1, 0.42) - blob(0.5, 0.82, 0.21, 0.79, 0.16))}
def traced(shapes):  # shapes, each with how far along it stands, as one flat outline
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'
    for g, x in shapes:
        for q in getattr(g, 'geoms', [g]):
            for ring in (q.exterior, *q.interiors): p = list(ring.coords)[:-1]; s = c.splines.new('POLY'); s.points.add(len(p) - 1); s.use_cyclic_u = True; [setattr(v, 'co', (a + x, b, 0, 1)) for v, (a, b) in zip(s.points, p)]
    return c
def badge(m, text, at, along, width, high, gap):
    G = GLYPHS(); x, o = 0, []
    for ch in text: o.append((G[ch][1], x)); x += G[ch][0] + gap
    lay(m, traced(o), at, along, (0, 0, 1), width, high, 'letter')
def lizard():  # the small dark creature at each end of the trailer's name: only its size and a few legs can be made out, so its shape is judged
    line = lambda p, r: LineString([tuple(q) for q in curve(p, 5)]).buffer(r, 4)
    return unary_union([line([(0.2, 0.62, 0), (0.45, 0.5, 0), (0.75, 0.6, 0)], 0.1), Point(0.86, 0.66).buffer(0.11), line([(0.25, 0.6, 0), (0.05, 0.4, 0), (0.12, 0.15, 0), (0.35, 0.08, 0)], 0.04)] + [line(p, 0.035) for p in ([(0.3, 0.55, 0), (0.3, 0.8, 0), (0.18, 0.9, 0)], [(0.65, 0.55, 0), (0.62, 0.85, 0), (0.75, 0.95, 0)], [(0.35, 0.5, 0), (0.48, 0.28, 0), (0.42, 0.18, 0)], [(0.7, 0.55, 0), (0.85, 0.35, 0), (0.98, 0.33, 0)])]).simplify(0.01)
def both(f): [f(s) for s in (1, -1)]
def rope3(p, n=8): return curve(p, n)

# The bonnet: rings round it from the left at the back, about the nose, to the right; each is (height, front, half width).
BACK = 1.205
def outline(z, front, half, out=0.0, r=0.055, n=6):
    f, h = front + out, half + out; r = min(r, h * 0.8) + out; arc = [(f - r + r * math.cos(a), h - r + r * math.sin(a), z) for a in np.linspace(math.pi / 2, 0, n)]
    side = [(BACK + (f - r - BACK) * t, h, z) for t in np.linspace(0, 1, 9)[:-1]]; left = side + arc; return left + [(x, -y, q) for x, y, q in left[::-1]]
def nose(z): return 2.215 + (z - 0.69) * 0.235
def bonnet(m):
    low = [(0.69, 2.19, 0.215), (0.692, 2.21, 0.23)] + [(z, nose(z), 0.235) for z in (0.7, 0.775, 1.04, 1.09, 1.16)]; top = [(1.195, 2.32, 0.232), (1.222, 2.303, 0.216), (1.247, 2.268, 0.183), (1.27, 2.21, 0.135), (1.287, 2.13, 0.08), (1.296, 2.05, 0.03), (1.298, 2.0, 0.0005)]
    m.sheet([outline(*q) for q in low + top], 'bonnet', 0.004)
    m.box((BACK - 0.012, BACK + 0.004), (-0.24, 0.24), (0.69, 1.2), 'black', 0.004)
    def panel(z0, z1, cut, n=4):  # pressed slats, cream gone rusty, on a frame: cut picks the part of the outline
        step = (z1 - z0) / n; rows = []
        for k in range(n): a = z0 + step * k; rows += [(a + 0.0005, 0.0045), (a + 0.004, 0.0075), (a + step - 0.0045, 0.0085), (a + step - 0.0005, 0.0045)]
        m.sheet([cut(outline(z, nose(z), 0.235, o)) for z, o in rows], 'cream', 0.002)
    sides = lambda x0, x1, s: lambda ring: [(x, s * abs(ring[0][1]), ring[0][2]) for x in np.linspace(x0, x1, 6)][::s]
    both(lambda s: panel(0.783, 1.037, sides(1.215, 1.885, s))); panel(0.775, 1.029, lambda ring: [q for q in ring if q[0] > 2.165] if False else [(2.17, ring[0][1], ring[0][2])] + [q for q in ring if q[0] > 2.18] + [(2.17, -ring[0][1], ring[0][2])])
    both(lambda s: [m.box((1.893, 1.897), (s * 0.2345 - 0.002, s * 0.2345 + 0.002), (0.7, 1.06), 'black', 0)])  # the joint before the panel
    for y in (0.124, -0.124):  # square lamps let into the black band
        x = nose(1.125); m.box((x - 0.02, x + 0.012), (y - 0.069, y + 0.069), (1.08, 1.165), 'black', 0.008); m.box((x - 0.01, x + 0.016), (y - 0.06, y + 0.06), (1.089, 1.156), 'lamp', 0.012)
    m.turned([(0, 0.02), (0.006, 0.02), (0.008, 0.016)], (nose(1.125) + 0.001, 0, 1.125), (1, 0, 0), 'badge', 24, (1.0, 1.9)); letters(m, 'Ford', (nose(1.125) + 0.0088, -0.021, 1.118), (0, 1, 0), (0, 0, 1), 0.042, 0.014)
    y = 0.2362
    for q in (1, -1):  # 1920 to the front and FORD behind it on the left; the other way about on the right
        go = (-q, 0, 0); badge(m, '1920', (2.24 if q > 0 else 2.03, q * y, 1.109), go, 0.21, 0.0385, 0.35); badge(m, 'FORD', (1.92 if q > 0 else 1.55, q * y, 1.1065), go, 0.33, 0.0435, 0.28)

def wheel(m, at, s, R, w, tall, n, thick, rim, steer=0.0):  # a chevron tyre on a white rim
    m.at = place(at, steer); spun(m, carcass(R - tall, w, rim, 0.028 * w / 0.3), 'rubber', 72); lugs(m, R, w, 0.028 * w / 0.3, tall, n, 0.62 * w, thick, 1); h = w / 2 * 0.84; k = rim / 0.327
    spun(m, [(-h, rim + 0.018), (-h - 0.012, rim + 0.012), (-h - 0.004, rim - 0.006), (-h * 0.72, rim - 0.012), (-h * 0.3, rim - 0.042 * k), (h * 0.3, rim - 0.042 * k), (h * 0.72, rim - 0.012), (h + 0.004, rim - 0.006), (h + 0.012, rim + 0.012), (h, rim + 0.018), (h - 0.004, rim + 0.012), (h * 0.7, rim - 0.005), (h * 0.28, rim - 0.035 * k), (-h * 0.28, rim - 0.035 * k), (-h * 0.7, rim - 0.005), (-h + 0.004, rim + 0.012)], 'white', 72)
def rearwheel(m, s):
    wheel(m, (0, s * 0.67, 0.583), s, 0.607, 0.33, 0.036, 20, 0.05, 0.305); r = 0.262; n = 8
    star = [((r - 0.045 * max(0, math.cos(n / 2 * a)) ** 2), a) for a in np.linspace(0, 2 * math.pi, 97)]  # the centre: a dish with four broad scallops, clamped to lugs on the rim
    m.sheet([[(math.cos(a) * q, s * y, math.sin(a) * q) for q, a in ((min(rr, lim), a) for rr, a in star)] for lim, y in ((1, 0.0), (0.235, 0.0), (0.205, -0.035), (0.17, -0.062), (0.12, -0.066), (0.0, -0.066))], 'white', 0.01, flip=s > 0)
    for k in range(8):
        a = k * math.pi / 4 + math.pi / 8 + (0.12 if k % 2 else -0.12); at = lambda q, y: (math.cos(a) * q, s * y, math.sin(a) * q); m.beam(at(0.225, 0.014), at(0.268, 0.014), 0.045, 0.012, 'whiterust', (0, 1, 0)); bolt(m, at(0.24, 0.02), (0, s, 0), 0.013, 'rust', 0.016)
    m.turned([(-0.07, 0.062), (-0.02, 0.06), (-0.01, 0.05), (-0.008, 0.002)], (0, 0, 0), (0, s, 0), 'blue', 32)
    for k in range(8): a = k * math.pi / 4; bolt(m, (math.cos(a) * 0.092, s * -0.064, math.sin(a) * 0.092), (0, s, 0), 0.013, 'iron', 0.02)
    for k in range(8): a = k * math.pi / 4 + 0.35; m.turned([(0, 0.011), (0.002, 0.011)], (math.cos(a) * 0.15, s * -0.0625, math.sin(a) * 0.15), (0, s, 0), 'black', 10)
    m.at = Matrix()
def frontwheel(m, s, steer):
    wheel(m, (1.77, s * 0.585, 0.373), s, 0.388, 0.19, 0.024, 18, 0.032, 0.206, steer)
    m.sheet([[(math.cos(a) * q, s * y, math.sin(a) * q) for a in np.linspace(0, 2 * math.pi, 65)] for q, y in ((0.186, 0.03), (0.182, 0.046), (0.168, 0.05), (0.13, 0.03), (0.095, 0.022), (0.0, 0.022))], 'white', 0.008, flip=s > 0)
    m.turned([(0, 0.05), (0.035, 0.047), (0.045, 0.036), (0.046, 0.002)], (0, s * 0.024, 0), (0, s, 0), 'blue', 28)
    for k in range(5): a = k * 2 * math.pi / 5 + 0.4; bolt(m, (math.cos(a) * 0.074, s * 0.026, math.sin(a) * 0.074), (0, s, 0), 0.011, 'iron', 0.02)
    m.turned([(-0.16, 0.05), (-0.13, 0.085), (-0.05, 0.095), (0.0, 0.08)], (0, 0, 0), (0, s, 0), 'blue', 24); m.at = Matrix()

def chassis(m):
    shape = soft([(2.53, 0.775), (2.335, 0.768), (2.322, 0.7), (2.327, 0.428), (2.515, 0.43), (2.562, 0.5), (2.553, 0.7)], 0.025)
    for k in range(5): y = (k - 2) * 0.09; m.take(prism([(x, 0, z) for x, z in shape], (0, y - 0.0425, 0), (0, y + 0.0425, 0)), 'blue', round=0.006); m.box((2.42, 2.47), (y - 0.02, y + 0.02), (0.772, 0.782), 'blue', 0.006)
    both(lambda s: [m.box((2.36, 2.4), (s * 0.224, s * 0.23), (0.58, 0.63), 'black', 0.003)])
    both(lambda s: [m.box((1.3, 2.34), (s * 0.15 - 0.012, s * 0.15 + 0.012), (0.56, 0.68), 'blue', 0.004), [bolt(m, (x, s * 0.162, z), (0, s, 0), 0.012, 'iron') for x in (1.42, 1.52, 2.0, 2.2) for z in (0.59, 0.65)]]); m.box((2.28, 2.33), (-0.17, 0.17), (0.55, 0.69), 'blue')
    m.box((1.25, 2.1), (-0.13, 0.13), (0.55, 0.95), 'works', 0.03); m.box((0.1, 1.3), (-0.16, 0.16), (0.36, 0.72), 'works', 0.03); m.box((-0.24, 0.2), (-0.17, 0.17), (0.38, 0.84), 'works', 0.03)
    m.turned([(-0.49, 0.075), (-0.3, 0.085), (-0.2, 0.125), (0.2, 0.125), (0.3, 0.085), (0.49, 0.075)], (0, 0, 0.583), (0, 1, 0), 'works', 24)
    m.turned([(-0.46, 0.05), (-0.12, 0.055), (-0.08, 0.1), (0.08, 0.1), (0.12, 0.055), (0.46, 0.05)], (1.77, 0, 0.4), (0, 1, 0), 'works', 20); m.tube([(1.25, 0.06, 0.42), (1.7, 0.03, 0.4)], 0.022, 'works')  # driven front axle and its shaft
    both(lambda s: m.box((1.7, 1.84), (s * 0.44 - 0.04, s * 0.44 + 0.04), (0.33, 0.47), 'works', 0.02)); m.tube([(1.6, -0.44, 0.41), (1.6, 0.44, 0.41)], 0.013, 'iron'); m.tube([(1.3, 0.15, 0.6), (1.6, 0.42, 0.43)], 0.012, 'iron')
    m.tube(rope3([(1.473, 0.2, 0.69), (1.38, 0.25, 0.564), (1.25, 0.27, 0.49), (1.137, 0.25, 0.55), (1.12, 0.2, 0.62)]), 0.014, 'hose', 10)
    # three-point linkage with the blue hoop the trailer hangs from
    m.box((-0.3, -0.24), (-0.07, 0.07), (0.72, 0.86), 'blue', 0.01); m.turned([(0, 0.05), (0.16, 0.05), (0.18, 0.03)], (-0.24, 0, 0.52), (-1, 0, 0), 'dark', 20)
    both(lambda s: [m.beam((-0.12, s * 0.2, 0.4), (-0.7, s * 0.3, 0.4), 0.02, 0.055, 'blue'), m.beam((-0.15, s * 0.2, 0.8), (-0.42, s * 0.25, 0.78), 0.03, 0.055, 'blue'), m.tube([(-0.41, s * 0.25, 0.78), (-0.45, s * 0.265, 0.42)], 0.014, 'blue'), m.turned([(0, 0.022), (0.07, 0.02), (0.075, 0.01)], (-0.7, s * 0.33, 0.4), (0, s, 0), 'rust', 16)])
    hoop = [(-0.7, 0.3, 0.42)] + [(-0.7, 0.3 * math.copysign(abs(math.cos(a)) ** 0.55, math.cos(a)), 0.6 + 0.22 * math.sin(a) ** 0.6) for a in np.linspace(0, math.pi, 21)] + [(-0.7, -0.3, 0.42)]; m.tube(hoop, 0.034, 'blue', 14)
    m.box((-0.735, -0.665), (-0.34, 0.34), (0.35, 0.44), 'blue', 0.006); both(lambda s: m.box((-0.75, -0.655), (s * 0.33 - 0.012, s * 0.33 + 0.012), (0.34, 0.5), 'blue', 0.004)); both(lambda s: m.box((-0.73, -0.62), (s * 0.035 - 0.008, s * 0.035 + 0.008), (0.82, 0.93), 'blue', 0.004)); m.turned([(-0.07, 0.014), (0.07, 0.014)], (-0.69, 0, 0.89), (0, 1, 0), 'rust', 12)
    m.tube([(-0.27, 0, 0.82), (-0.42, 0, 0.85)], 0.016, 'blue'); m.tube([(-0.4, 0, 0.845), (-0.58, 0, 0.873)], 0.024, 'iron'); m.tube([(-0.56, 0, 0.87), (-0.69, 0, 0.89)], 0.015, 'rust')
    m.box((-0.98, -0.7), (-0.05, 0.05), (0.365, 0.385), 'rust', 0.004); m.turned([(0, 0.018), (0.05, 0.018), (0.062, 0.022), (0.085, 0.025), (0.105, 0.017), (0.11, 0.004)], (-0.95, 0, 0.385), (0, 0, 1), 'steel', 20)
    # exhaust, up the left of the bonnet
    e = (1.537, 0.31); m.turned([(1.1, 0.02), (1.105, 0.048), (1.115, 0.05), (1.63, 0.05), (1.643, 0.045), (1.648, 0.022)], (*e, 0), (0, 0, 1), 'exhaust', 28); m.tube([(*e, 1.64), (*e, 2.12)] + rope3([(*e, 2.13), (1.542, 0.31, 2.2), (1.555, 0.31, 2.26), (1.585, 0.31, 2.305)], 5), 0.023, 'exhaust', 16, False)
    m.tube([(*e, 1.12), (*e, 1.05)] + rope3([(*e, 1.04), (1.537, 0.3, 1.0), (1.537, 0.26, 0.985), (1.537, 0.21, 0.985)], 5), 0.026, 'exhaust', 16)

def lamp(m, at, x, lens='lamp', w=0.07, h=0.04):  # a square work lamp looking along x
    a, b, c = at; m.box((a - 0.03, a + 0.03), (b - w, b + w), (c - h, c + h), 'black', 0.012); m.box((a + x * 0.022, a + x * 0.034) if x > 0 else (a - 0.034, a - 0.022), (b - w + 0.008, b + w - 0.008), (c - h + 0.007, c + h - 0.007), lens, 0.004); m.box((a - 0.008, a + 0.008), (b - 0.012, b + 0.012), (c - h - 0.03, c - h + 0.01), 'black', 0.003)
def cabin(m):
    T = dict(r=(-0.09, 0.462, 2.1), b=(0.285, 0.472, 2.1), a=(1.03, 0.482, 2.1)); S = dict(r=(-0.165, 0.545, 1.345), b=(0.29, 0.55, 1.345), a=(1.13, 0.55, 1.355)); G = 0.006
    def side(p, s): return (p[0], p[1] * s, p[2])
    def bar(a, b, w, h, up=(0, 1, 0), mat='frame'): m.beam(a, b, w, h, mat, up, 0.006)
    def pane(*q): GLASS.append([tuple(map(float, p)) for p in q])
    for s in (1, -1):
        t, d = {k: side(v, s) for k, v in T.items()}, {k: side(v, s) for k, v in S.items()}; foot = (1.2, 0.55 * s, 0.66)
        bar(d['r'], t['r'], 0.06, 0.05); bar(d['b'], t['b'], 0.055, 0.035); bar(d['a'], t['a'], 0.055, 0.045); bar(foot, d['a'], 0.055, 0.045); bar(t['r'], t['a'], 0.05, 0.05); bar(d['r'], d['a'], 0.045, 0.04)
        hem = [(0.29, 0.553 * s, 1.33), (0.525, 0.553 * s, 1.074), (0.665, 0.553 * s, 0.82), (0.725, 0.553 * s, 0.675)]; [bar(p, q, 0.05, 0.035) for p, q in zip(hem, hem[1:])]; bar(hem[-1], foot, 0.05, 0.04)
        # the door's own frame, a finger inside the cab's, with its hinges on the middle post and a handle
        q = [V(t['b']).lerp(V(d['b']), 0.04) + V((0.045, 0.008 * s, 0)), V(t['a']).lerp(V(d['a']), 0.04) + V((-0.05, 0.008 * s, 0)), V(d['a']) + V((-0.055, 0.008 * s, 0.03)), V(d['b']) + V((0.05, 0.008 * s, 0.03))]; [bar(q[k], q[(k + 1) % 4], 0.032, 0.026) for k in range(4)]; pane(*q)
        low = [(0.4, 0.556 * s, 1.31), (1.09, 0.556 * s, 1.31), (1.14, 0.556 * s, 0.7), (0.745, 0.556 * s, 0.7), (0.7, 0.556 * s, 0.8), (0.55, 0.556 * s, 1.09)]; pane(low[0], low[1], low[2], low[5]); pane(low[5], low[2], low[3], low[4])
        pane(V(t['r']) + V((0.03, 0, -0.02)), V(t['b']) + V((-0.02, 0, -0.02)), V(d['b']) + V((-0.02, 0, 0.02)), V(d['r']) + V((0.03, 0, 0.02)))
        m.box((1.04, 1.075), (0.565 * s - 0.012, 0.565 * s + 0.012), (1.205, 1.31), 'black', 0.006); [m.box((0.295, 0.325), (0.5 * s + (k * 0.055 + 0.005) * s - 0.012, 0.5 * s + (k * 0.055 + 0.005) * s + 0.012), (z - 0.03, z + 0.03), 'black', 0.006) for k, z in ((0.0, 1.95), (0.85, 1.42))]
        for x in np.linspace(0.35, 1.05, 5): bolt(m, (x, 0.572 * s, 1.348), (0, s, 0), 0.007, 'steel', 0.004)
        # scuttle beside the bonnet: a dark pane in a frame
        m.pane([(1.205, 0.55 * s, 0.66), (1.205, 0.25 * s, 0.66), (1.205, 0.25 * s, 1.35), (1.145, 0.55 * s, 1.35)] if s < 0 else [(1.205, 0.25, 0.66), (1.205, 0.55, 0.66), (1.145, 0.55, 1.35), (1.205, 0.25, 1.35)], (0.12, 0.9, 0.06, 0.94), 0.02, 'frame', 0.003, 'pane')
        # flasher, orange over white, and its mark on the mudguard behind
        y = 0.585 * s; m.box((1.205, 1.232), (y - 0.034, y + 0.034), (1.23, 1.338), 'black', 0.006); m.box((1.23, 1.262), (y - 0.03, y + 0.03), (1.285, 1.334), 'orange', 0.01); m.box((1.23, 1.258), (y - 0.03, y + 0.03), (1.234, 1.283), 'clear', 0.01)
        # white mudguard: a broad lip over the tyre and a wall within
        path = soft([(0.705, 0.655), (0.685, 0.81), (0.57, 1.035), (0.313, 1.315), (-0.207, 1.333), (-0.32, 1.262)], 0.05, 5); path = path[2:-2]
        m.sheet([[(x, s * 0.36, z), (x, s * 0.55, z), (x, s * 0.572, z - 0.006), (x, s * 0.575, z - 0.045)] for x, z in path], 'guard', 0.004, flip=s < 0)
        m.sheet([[(x, s * (0.375 + 0.05 * t), z + (max(0.62, 0.62 if x > 0 else 0.95) - z) * t) for t in (0, 0.33, 0.66, 1)] for x, z in path], 'guard', 0.004, flip=s < 0)
        m.box((-0.345, -0.305), (s * 0.445 - 0.082, s * 0.445 + 0.082), (1.25, 1.313), 'black', 0.006); m.box((-0.36, -0.34), (s * 0.41 - 0.042, s * 0.41 + 0.042), (1.256, 1.307), 'red', 0.006); m.box((-0.36, -0.34), (s * 0.488 - 0.034, s * 0.488 + 0.034), (1.256, 1.307), 'orange', 0.006)
        lamp(m, (1.215, 0.35 * s, 2.12), 1); lamp(m, (-0.205, 0.33 * s, 2.18), -1)
    m.box((1.17, 1.19), (-0.42, 0.42), (2.02, 2.05), 'black', 0.005)
    # screens: front, with its wiper; the back one hangs open on its struts
    w = [(1.045, 0.45, 2.08), (1.045, -0.45, 2.08), (1.15, -0.52, 1.375), (1.15, 0.52, 1.375)]; pane(*w); bar((1.045, -0.48, 2.09), (1.045, 0.48, 2.09), 0.05, 0.045, (0, 0, 1)); bar((1.16, -0.55, 1.355), (1.16, 0.55, 1.355), 0.05, 0.045, (0, 0, 1))
    m.tube([(1.075, 0.12, 2.035), (1.105, 0.2, 1.85), (1.13, 0.31, 1.68)], 0.006, 'black', 6); m.beam((1.09, 0.12, 1.95), (1.135, 0.38, 1.6), 0.012, 0.02, 'black'); m.box((1.05, 1.09), (0.07, 0.17), (2.0, 2.06), 'black', 0.01)
    bar((-0.09, -0.46, 2.1), (-0.09, 0.46, 2.1), 0.05, 0.05, (0, 0, 1)); bar((-0.165, -0.545, 1.345), (-0.165, 0.545, 1.345), 0.045, 0.045, (0, 0, 1))
    b = [(-0.13, 0.41, 2.09), (-0.13, -0.41, 2.09), (-0.9, -0.44, 1.985), (-0.9, 0.44, 1.985)]; pane(*b); [bar(b[k], b[(k + 1) % 4], 0.026, 0.02, (0, 0, 1)) for k in range(4)]; both(lambda s: m.tube([(-0.13, s * 0.45, 1.78), (-0.5, s * 0.43, 2.03)], 0.007, 'steel', 8)); m.box((-0.87, -0.81), (-0.05, 0.05), (1.96, 1.99), 'black', 0.006)
    # roof: cream fibreglass, sloped all round, a hatch let into it
    lo = lambda q, z: [(q[0], -q[2], z), (q[1], -q[2], z), (q[1], q[2], z), (q[0], q[2], z), (q[0], -q[2], z)]
    def ring(x0, x1, y, z, r=0.05, n=5): p = soft([(x0, -y), (x1, -y), (x1, y), (x0, y)], r, n); return [(a, b, z) for a, b in p] + [(*p[0], z)]
    m.sheet([ring(-0.1, 1.15, 0.45, 2.1), ring(-0.135, 1.185, 0.492, 2.1), ring(-0.14, 1.19, 0.497, 2.108), ring(-0.138, 1.185, 0.495, 2.135), ring(-0.06, 1.03, 0.365, 2.232, 0.04), ring(-0.05, 1.015, 0.35, 2.238, 0.04), ring(0.5, 0.5, 0.0, 2.243, 0)], 'roof', flip=True)
    m.box((0.0, 0.64), (-0.3, 0.3), (2.236, 2.258), 'roof', 0.008); m.box((-0.004, 0.644), (-0.304, 0.304), (2.232, 2.243), 'black', 0.002); m.box((-0.1, 1.14), (-0.44, 0.44), (2.07, 2.1), 'lining', 0.01); m.box((-0.15, -0.115), (-0.25, 0.25), (2.13, 2.215), 'roof', 0.006)
    m.tube([(-0.12, 0.44, 2.15), (-0.2, 0.5, 2.24), (-0.34, 0.53, 2.62)], 0.004, 'black', 6)  # aerial
    m.tube([(1.16, -0.55, 1.34), (1.22, -0.59, 1.34), (1.235, -0.6, 1.3)], 0.008, 'black', 8); m.box((1.222, 1.242), (-0.665, -0.555), (1.18, 1.33), 'black', 0.012); m.box((1.216, 1.224), (-0.657, -0.563), (1.19, 1.32), 'steel', 0.004)
    # within: floor, tunnel, dash, wheel, seat and levers
    m.box((0.3, 1.2), (-0.53, 0.53), (0.62, 0.655), 'mat', 0.004); m.box((-0.1, 0.6), (-0.3, 0.3), (0.62, 0.92), 'mat', 0.05); m.box((-0.16, 0.0), (-0.42, 0.42), (0.85, 1.32), 'dark', 0.02); m.box((0.96, 1.2), (-0.19, 0.19), (0.65, 1.33), 'mat', 0.03); m.box((0.93, 0.985), (-0.17, 0.17), (1.16, 1.34), 'dark', 0.02)
    [m.turned([(0, r), (0.006, r), (0.008, r * 0.8)], (0.93, y, 1.27), (-1, 0, 0), 'dial', 20) for y, r in ((0, 0.045), (0.1, 0.028), (-0.1, 0.028))]
    c, ax = V((0.735, 0, 1.43)), V((-0.39, 0, 0.92)).normalized(); m.tube(ring_(c, ax, 0.18), 0.013, 'black', 10); m.tube([(0.96, 0, 1.2), tuple(c - ax * 0.03)], 0.02, 'black'); m.turned([(-0.03, 0.03), (0.0, 0.035), (0.012, 0.02)], c, ax, 'black', 16)
    for k in range(3): a = k * 2 * math.pi / 3 + 0.5; u = ax.orthogonal().normalized(); v = ax.cross(u); m.tube([c, c + (u * math.cos(a) + v * math.sin(a)) * 0.175], 0.008, 'black', 6)
    m.box((0.08, 0.5), (-0.225, 0.225), (0.97, 1.07), 'seat', 0.035, steps=4); m.box((-0.0, 0.09), (-0.215, 0.215), (1.05, 1.5), 'seat', 0.035, Matrix.Rotation(-0.16, 4, 'Y'), 4); m.box((0.12, 0.45), (-0.12, 0.12), (0.9, 0.98), 'iron', 0.01)
    for x, y, z, k in ((0.62, 0.2, 1.12, 'red'), (0.55, -0.26, 1.18, 'black'), (0.42, -0.3, 1.2, 'orange'), (0.5, 0.3, 1.1, 'black')): m.tube([(x + 0.05, y, 0.75), (x, y, z)], 0.007, 'iron', 8); m.turned([(-0.02, 0.012), (0.0, 0.02), (0.02, 0.019), (0.03, 0.008)], (x, y, z), (0, 0, 1), k, 12)
    both(lambda s: [m.box((0.8, 1.07), (s * 0.6 - 0.06, s * 0.6 + 0.06), (0.455, 0.475), 'dark', 0.004), m.box((1.045, 1.075), (s * 0.55 - 0.012, s * 0.55 + 0.012), (0.465, 0.65), 'dark', 0.004), m.box((0.8, 0.83), (s * 0.55 - 0.012, s * 0.55 + 0.012), (0.465, 0.53), 'dark', 0.004), [m.box((0.8, 1.07), (s * 0.6 + q - 0.003, s * 0.6 + q + 0.003), (0.474, 0.481), 'dark', 0) for q in (-0.05, -0.025, 0, 0.025, 0.05)]])
ring_ = ring

BLUE = (0.011, 0.105, 0.33)
def bonnetpaint(p):  # blue, a black band along it edged with a pale red line, faded on top
    z = p.sep[2]; c, r, mt, h = L.gloss(BLUE, 0.15, 0.25, 0.16, (0.12, 0.06, 0.035), 0.26)(p); band = p.m('MULTIPLY', p.m('GREATER_THAN', z, 1.096), p.m('LESS_THAN', z, 1.16)); edge = p.m('MULTIPLY', p.m('GREATER_THAN', z, 1.0905), p.m('LESS_THAN', z, 1.1655)); pale = p.m('MULTIPLY', p.m('GREATER_THAN', z, 1.0935), p.m('LESS_THAN', z, 1.1625))
    c = p.mix(edge, c, p.mix(p.noise(30, 4), (0.62, 0.45, 0.42), (0.5, 0.2, 0.18))); c = p.mix(pale, c, (0.45, 0.06, 0.05)); return p.mix(band, c, (0.012, 0.012, 0.014)), r, mt, h
def creamrust(p):  # cream slats, rust coming through in patches and runs
    c, r, mt, h = L.gloss((0.6, 0.57, 0.47), 0.4, 0.2, 0.3, (0.22, 0.1, 0.035), 0.35)(p); f = p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(7, 8, 0.75, (0.35, 1, 1)), p.m('MULTIPLY', p.nook(0.02), 0.05)), 0.5, 0.72), 0.85); return p.mix(f, c, p.mix(p.noise(30, 5), (0.33, 0.15, 0.04), (0.42, 0.27, 0.12))), p.lerp(f, r, 0.85), mt, h
def guard(p): c, r, mt, h = L.gloss((0.66, 0.655, 0.6), 0.45, 0.25, 0.3, (0.26, 0.12, 0.05), 0.35)(p); f = p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(9, 8, 0.7), p.m('MULTIPLY', p.ramp(p.sep[2], 1.15, 0.7), 0.25)), 0.5, 0.95), 0.6); return p.mix(f, c, (0.3, 0.26, 0.19)), p.lerp(f, r, 0.9), mt, h
def lampglass(p): return p.mix(p.ramp(p.m('PINGPONG', p.sep[1], 0.006), 0.001, 0.004), (0.42, 0.44, 0.45), (0.68, 0.69, 0.68)), 0.08, 0.0, p.m('MULTIPLY', p.m('PINGPONG', p.sep[1], 0.006), 0.15)
def works(p): q, o = L.gloss(BLUE, 0.3, 0.3, 0.35, (0.1, 0.055, 0.03), 0.4)(p), oily(p); f = p.ramp(p.m('ADD', p.noise(5, 8, 0.72), p.m('MULTIPLY', p.nook(0.1), 0.35)), 0.38, 0.62); return p.mix(f, q[0], p.tint(o[0], 0.8, 0.5)), p.lerp(f, q[1], 0.85), 0.0, q[3]  # blue under oil and field dirt
def shiny(col): return lambda p: (p.mix(L.grime(p, 0.3), col, tuple(v * 0.3 for v in col)), 0.12, 0.0, 0.0)
def soot(p): q = L.rust(p); f = p.ramp(p.noise(8, 8, 0.7), 0.45, 0.7); return p.mix(p.m('MULTIPLY', f, 0.5), (0.03, 0.028, 0.028), p.tint(q[0], 0.7, 0.4)), 0.8, 0.0, p.m('MULTIPLY', q[3], 0.3)
def frame(p): return p.worn(p.mix(L.grime(p, 0.35), (0.014, 0.016, 0.02), (0.06, 0.055, 0.045)), p.lerp(p.noise(6), 0.3, 0.5), 0.0, (0.1, 0.05, 0.03), much=0.2)

def ford():
    GLASS.clear(); m = Model('ford'); bonnet(m); both(lambda s: rearwheel(m, s)); both(lambda s: frontwheel(m, s, math.radians(3))); chassis(m); cabin(m)
    return m.done({'bonnet': bonnetpaint, 'cream': creamrust, 'black': L.black, 'lamp': lampglass, 'badge': shiny((0.01, 0.03, 0.2)), 'letter': shiny((0.75, 0.75, 0.72)), 'rubber': tyre, 'white': L.gloss((0.66, 0.66, 0.62), 0.3, 0.2, 0.3, (0.25, 0.11, 0.045), 0.35), 'whiterust': creamrust, 'blue': L.gloss(BLUE, 0.3, 0.3, 0.35, (0.1, 0.055, 0.03), 0.35),
        'works': works, 'rust': L.rust, 'iron': iron, 'dark': L.gloss((0.03, 0.035, 0.045), 0.3, 0.2, 0.3, (0.1, 0.05, 0.03), 0.5), 'steel': L.steel, 'hose': L.inside((0.42, 0.42, 0.4)), 'exhaust': soot, 'frame': frame, 'pane': lambda p: (p.mix(L.grime(p, 0.4), (0.01, 0.02, 0.017), (0.05, 0.05, 0.04)), 0.06, 0.0, 0.0), 'orange': shiny((0.8, 0.2, 0.01)), 'red': shiny((0.42, 0.012, 0.012)),
        'clear': shiny((0.6, 0.6, 0.58)), 'guard': guard, 'roof': L.gloss((0.7, 0.69, 0.63), 0.4, 0.3, 0.15, (0.35, 0.3, 0.2), 0.45), 'lining': L.inside((0.09, 0.09, 0.09)), 'mat': L.inside((0.05, 0.052, 0.055)), 'dial': L.pane, 'seat': seat})

# The trailer: 3.57 m of box on one axle, solid below and mesh above, open on top. The marks give it to about 3 cm.
X0, X1, HW, ZB, ZM, ZT = -1.72, 1.85, 0.64, 0.40, 1.42, 2.67
def grid(m, o, u, v, w, h, step=0.05, r=0.0021):  # welded mesh over a panel: from o, along u and v
    o, u, v = V(o), V(u).normalized(), V(v).normalized(); n = u.cross(v)
    for k in range(1, int(w / step) + 1): m.tube([o + u * k * step, o + u * k * step + v * h], r, 'wire', 4, False)
    for k in range(1, int(h / step) + 1): m.tube([o + v * k * step + n * r * 1.6, o + u * w + v * k * step + n * r * 1.6], r, 'wire', 4, False)
def bagtrailer():
    GLASS.clear(); m = Model('bagtrailer'); g = 'galv'; bar = lambda a, b, w=0.04, h=0.04, mat=g: m.beam(a, b, w, h, mat, (0, 0, 1) if abs(a[2] - b[2]) < 0.5 else (0, 1, 0), 0.003); D = 0.032
    ribs = [(D, ZM - 0.03), (D, 1.30), (0, 1.24), (0, 1.035), (D, 0.995), (D, 0.90), (0, 0.84), (0, 0.625), (D, 0.585), (D, 0.47), (0, 0.455), (0, ZB)]
    for s in (1, -1):
        y = HW * s; m.sheet([[(x, s * (HW - 0.004 - d), z) for x in np.linspace(X0 + 0.02, X1 - 0.02, 9)] for d, z in ribs], g, 0.002, smooth=False, flip=s > 0)
        for x in (X0 + 0.02, X1 - 0.02): bar((x, y - s * 0.02, ZB - 0.02 if x > 0 else 0.25), (x, y - s * 0.02, ZT), 0.045, 0.045)
        bar((0.055, y - s * 0.005, ZB), (0.055, y - s * 0.005, ZM), 0.04, 0.035); bar((X0, y - s * 0.02, ZT - 0.02), (X1, y - s * 0.02, ZT - 0.02)); bar((X0, y - s * 0.018, ZM - 0.018), (X1, y - s * 0.018, ZM - 0.018), 0.045, 0.04); bar((X0, y - s * 0.018, ZM + 0.025), (X1, y - s * 0.018, ZM + 0.025), 0.04, 0.04); bar((X0, y - s * 0.02, ZB - 0.01), (X1, y - s * 0.02, ZB - 0.01), 0.05, 0.05)
        for x in (-0.832, 0.05, 0.939): bar((x, y - s * 0.018, ZM), (x, y - s * 0.018, ZT - 0.03), 0.035, 0.035)
        grid(m, (X0 + 0.04, y - s * 0.038, ZM + 0.04), (1, 0, 0), (0, 0, 1), X1 - X0 - 0.08, ZT - ZM - 0.08)
        # wheel, guard, its bracket; the drop leg at the back; reflector; catches
        yw = s * 0.735; m.turned([(-0.06, 0.05), (0.02, 0.05), (0.045, 0.034), (0.07, 0.03), (0.072, 0.004)], (0, yw, 0.303), (0, s, 0), 'rust', 20)
        m.at = place((0, yw, 0.303)); R, w = 0.31, 0.175; spun(m, carcass(R - 0.006, w, 0.185, 0.008), 'rubber', 72)
        for yy, wd in ((-0.056, 0.032), (-0.02, 0.028), (0.02, 0.028), (0.056, 0.032)): spun(m, [(yy - wd / 2, R - 0.02), (yy - wd / 2, R - 0.002), (yy + wd / 2, R - 0.002), (yy + wd / 2, R - 0.02)], 'rubber', 72)
        h = w / 2 * 0.8; spun(m, [(-h, 0.192), (-h - 0.008, 0.196), (-h - 0.012, 0.19), (-h * 0.9, 0.178), (-h * 0.3, 0.16), (h * 0.3, 0.16), (h * 0.9, 0.178), (h + 0.012, 0.19), (h + 0.008, 0.196), (h, 0.192), (h * 0.85, 0.183), (h * 0.3, 0.166), (-h * 0.3, 0.166), (-h * 0.85, 0.183)], 'wheelpale', 64)
        m.sheet([[(math.cos(a) * q, s * v, math.sin(a) * q) for a in np.linspace(0, 2 * math.pi, 65)] for q, v in ((0.164, 0.02), (0.158, 0.034), (0.145, 0.036), (0.12, 0.022), (0.095, 0.02), (0.085, 0.036), (0.06, 0.036), (0.035, 0.03))], 'wheelpale', 0.004, flip=s > 0)
        for k in range(4): a = k * math.pi / 2 + 0.6; bolt(m, (math.cos(a) * 0.05, s * 0.036, math.sin(a) * 0.05), (0, s, 0), 0.01, 'rust', 0.014)
        for k in range(12): a = k * math.pi / 6; m.turned([(0, 0.011), (0.0015, 0.011)], (math.cos(a) * 0.128, s * 0.0275, math.sin(a) * 0.128), (0, s, 0), 'black', 10)
        m.at = Matrix(); arc = soft([(-0.47, 0.3), (-0.4, 0.52), (-0.2, 0.685), (0.12, 0.7), (0.3, 0.6), (0.43, 0.36)], 0.13, 7)
        m.sheet([[(x, s * (HW - 0.003), z), (x, s * 0.81, z), (x, s * 0.83, z - 0.008), (x, s * 0.835, z - 0.035)] for x, z in arc], 'zinc', 0.002, flip=s > 0); m.box((-0.52, -0.44), (min(s * 0.62, s * 0.7), max(s * 0.62, s * 0.7)), (0.36, 0.42), g, 0.004)
        yl = s * 0.685; m.tube([(-1.5, yl, 0.26), (-1.5, yl, 0.95)], 0.017, g, 14); m.turned([(0, 0.05), (0.008, 0.05), (0.01, 0.02)], (-1.5, yl, 0.25), (0, 0, 1), g, 20); m.box((-1.53, -1.47), (yl - 0.03, yl + 0.03), (0.3, 0.38), g, 0.006); m.box((-1.62, -1.5), (min(s * 0.63, yl), max(s * 0.63, yl)), (0.32, 0.36), g, 0.004)
        m.box((-1.36, -1.26), (min(s * 0.638, s * 0.655), max(s * 0.638, s * 0.655)), (0.475, 0.52), 'orange', 0.006); m.turned([(0, 0.022), (0.02, 0.02), (0.022, 0.012)], (X0 + 0.02, y, 1.2), (0, s, 0), 'rust', 14); m.turned([(0, 0.02), (0.018, 0.018)], (X1 - 0.02, y, 1.2), (0, s, 0), 'rust', 14)
        go, x0, f = (-s, 0, 0), -0.914 if s > 0 else -1.284, y + s * -0.0035  # where the photograph has it on the right side
        letters(m, 'LIZARD TRAILERS', (x0, f, 1.1205), go, (0, 0, 1), 0.37, 0.0205, 'decal', SERIF, 0.004)
        for end in (-0.054, 0.391): lay(m, traced([(lizard(), 0)]), (x0 - s * end, f, 1.114), go, (0, 0, 1), 0.033, 0.03, 'decal')
    # ends: the front solid below, two mesh doors behind, full height
    m.sheet([[(X1 - 0.004 - d, y, z) for y in np.linspace(-HW + 0.03, HW - 0.03, 3)] for d, z in ribs], g, 0.002, smooth=False)
    for x in (X0 + 0.02, X1 - 0.02): bar((x, -HW, ZT - 0.02), (x, HW, ZT - 0.02)); bar((x, -HW, ZB - 0.01), (x, HW, ZB - 0.01), 0.05, 0.05)
    bar((X1 - 0.02, -HW, ZM), (X1 - 0.02, HW, ZM), 0.045, 0.07); bar((X1 - 0.02, 0, ZM), (X1 - 0.02, 0, ZT - 0.03), 0.035, 0.035); grid(m, (X1 - 0.038, -HW + 0.045, ZM + 0.04), (0, 1, 0), (0, 0, 1), 2 * HW - 0.09, ZT - ZM - 0.08)
    m.box((X0, X0 + 0.02), (-HW + 0.02, HW - 0.02), (0.25, ZB), g, 0.003)  # the deep sill behind
    x = X0 - 0.012
    for s in (1, -1):
        a, b = s * 0.012, s * (HW - 0.05); z0, z1 = ZB + 0.03, ZT - 0.055
        for q in (a + s * 0.015, b): bar((x, q, z0), (x, q, z1), 0.03, 0.03)
        for z in (z0 + 0.015, 0.95, 1.5, 2.06, z1 - 0.015): bar((x, a, z), (x, b, z), 0.03, 0.03)
        grid(m, (x + 0.017, min(a, b), z0), (0, 1, 0), (0, 0, 1), abs(b - a), z1 - z0); [m.turned([(-0.035, 0.012), (0.035, 0.012)], (x - 0.005, s * (HW - 0.025), z), (0, 0, 1), g, 12) for z in (0.95, 2.06)]
    m.tube([(x - 0.025, 0.05, 1.42), (x - 0.03, 0.05, 1.5), (x - 0.03, -0.04, 1.52), (x - 0.025, -0.05, 1.44)], 0.008, 'rust', 8)
    m.box((X0 + 0.03, X1 - 0.03), (-HW + 0.03, HW - 0.03), (ZB + 0.0, ZB + 0.018), 'floor', 0.002); [m.box((q - 0.02, q + 0.02), (-HW + 0.03, HW - 0.03), (ZB - 0.045, ZB), g, 0.003) for q in np.linspace(X0 + 0.4, X1 - 0.4, 6)]
    m.box((-0.03, 0.03), (-0.66, 0.66), (0.275, 0.335), g, 0.006); both(lambda s: m.box((-0.09, 0.09), (s * 0.5 - 0.03, s * 0.5 + 0.03), (0.33, ZB - 0.02), g, 0.004))
    both(lambda s: bar((0.6, s * 0.52, 0.37), (2.2, s * 0.045, 0.43), 0.04, 0.07)); m.box((2.1, 2.3), (-0.035, 0.035), (0.42, 0.49), g, 0.006); m.box((2.26, 2.44), (-0.035, 0.035), (0.455, 0.52), 'rust', 0.012); m.turned([(-0.045, 0.034), (0.03, 0.036), (0.04, 0.02)], (2.43, 0, 0.48), (0, 0, 1), 'rust', 20); m.tube([(2.32, 0, 0.52), (2.28, 0, 0.56), (2.2, 0, 0.57)], 0.012, 'rust', 8)
    m.box((X1 + 0.01, X1 + 0.15), (-0.36, -0.16), (0.42, 0.74), 'plastic', 0.02, steps=3); m.box((X1, X1 + 0.16), (-0.37, -0.15), (0.72, 0.75), 'plastic', 0.008); m.tube(rope3([(X1, 0.1, 0.5), (X1 + 0.2, 0.08, 0.36), (2.3, 0.03, 0.42)]), 0.008, 'black', 8)
    def galv(p):  # spangled zinc, dulled, streaked and stained at the foot
        q = L.zinc(p); sp = p.n('ShaderNodeTexVoronoi', Vector=p.pos, Scale=45.0).outputs['Color']; sp = p.tint(sp, 0.0); c = p.mix(0.3, p.tint(q[0], 0.8, 0.66), sp, 'SOFT_LIGHT'); f = p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(5, 8, 0.7, (1, 1, 0.3)), p.m('MULTIPLY', p.ramp(p.sep[2], 0.9, 0.35), 0.2)), 0.55, 0.9), 0.4); return p.mix(f, c, (0.17, 0.15, 0.12)), p.lerp(f, 0.5, 0.85), 0.45, q[3]
    return m.done({'galv': galv, 'wire': lambda p: (p.mix(p.noise(12, 5), (0.13, 0.135, 0.14), (0.26, 0.265, 0.27)), 0.5, 0.4, 0.0), 'zinc': lambda p: (p.mix(L.grime(p, 0.4), (0.5, 0.52, 0.54), (0.16, 0.15, 0.13)), 0.35, 0.6, 0.0), 'rust': L.rust, 'rubber': tyre, 'wheelpale': L.gloss((0.5, 0.49, 0.44), 0.3, 0.2, 0.5, (0.2, 0.09, 0.04), 0.5), 'black': L.black, 'orange': shiny((0.8, 0.2, 0.01)),
        'decal': lambda p: (p.mix(p.ramp(p.noise(60, 5), 0.35, 0.6), (0.05, 0.12, 0.25), (0.2, 0.24, 0.29)), 0.6, 0.2, 0.0), 'floor': L.timber, 'plastic': L.inside((0.68, 0.68, 0.64))})

def panes(name):  # for pack.mjs, in the game's axes (y up, z to the right)
    os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in map(tuple, q)] for q in GLASS], open(f'/tmp/close/{name}_glass.json', 'w'))

if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = globals()[name](); panes(name); print(name, sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles')
        if 'look' in sys.argv:
            if GLASS:  # something to see the panes by
                me = bpy.data.meshes.new('glass'); me.from_pydata([p for q in GLASS for p in q], [], [list(range(k * 4, k * 4 + 4)) for k in range(len(GLASS))]); g = bpy.data.objects.new('glass', me); bpy.context.scene.collection.objects.link(g); k = bpy.data.materials.new('glass'); k.use_nodes = True; b = next(n for n in k.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = (0.1, 0.2, 0.16, 1); b.inputs['Alpha'].default_value = 0.35; b.inputs['Roughness'].default_value = 0.04; me.materials.append(k)
            os.makedirs('/tmp/s', exist_ok=True); D = np.load(os.environ['POSES'])
            for i in map(int, os.environ.get('ONLY', '0,1,2').split(',')): shot(o, f'/tmp/s/{name}p{i}.png', D['C'][i], D['size'][i], float(D['k'][i]))
        else: bake(o, int(os.environ.get('SIZE', 4096)))
