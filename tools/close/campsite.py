# At the entrance to St Martin's campsite: the board that stood there until 2014, and the boulders along the drive below it. Both were solved from two photographs
# taken a few steps apart (2011 and 2013), good to a few centimetres; the stones' far sides are judged. The board faces -y, x runs to its right as you read it, the
# origin is on the ground between its posts. Its faces of type are the nearest open ones: python campsite.py needs FONTS, a folder with caudex-latin-700-normal.ttf,
# buenard-latin-700-normal.ttf (from the npm packages @fontsource/caudex and @fontsource/buenard) in it.
from vessel import *
import looks as L, random
FONTS = os.environ.get('FONTS', '/tmp/fonts'); CAUDEX, BUENARD, SANS, BOLD = f'{FONTS}/caudex-latin-700-normal.ttf', f'{FONTS}/buenard-latin-700-normal.ttf', '/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf', '/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf'
WIDE, HIGH, CLEAR = 1.262, 0.675, 1.026  # the board, and its height off the ground

def ink(m, text, x0, x1, z0, z1, y, mat, font, warp=None, fat=0.0, gap=1.0):  # flat type set between x0 and x1, from its line at z0 to the top of its capitals at z1. warp(x, share of the height) bends it
    c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.font = bpy.data.fonts.load(font, check_existing=True); c.size = 1; c.space_character = gap; c.resolution_u = 5; dg = bpy.context.evaluated_depsgraph_get
    o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); size = lambda: [(min(v.co[i] for v in o.evaluated_get(dg()).to_mesh().vertices), max(v.co[i] for v in o.evaluated_get(dg()).to_mesh().vertices)) for i in (0, 1)]
    (a, b), _ = size(); c.body = 'H'; dg().update(); _, (lo, hi) = size(); c.body = text; c.offset = fat; dg().update(); bm = bmesh.new(); bm.from_mesh(o.evaluated_get(dg()).to_mesh()); warp = warp or (lambda x, t: z0 + (z1 - z0) * t)
    for v in bm.verts: x = x0 + (v.co.x - a) / (b - a) * (x1 - x0); v.co = V((x, y, warp(x, (v.co.y - lo) / (hi - lo))))
    left, k = set(bm.verts), 0
    while left:  # letters that overlap must not lie in one plane
        todo = [left.pop()]
        while todo:
            v = todo.pop(); v.co.y -= 0.00008 * (k % 5)
            for e in v.link_edges:
                w = e.other_vert(v)
                if w in left: left.remove(w); todo.append(w)
        k += 1
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.reverse_faces(bm, faces=[f for f in bm.faces if f.normal.y > 0]); m.take(bm, mat); bpy.data.objects.remove(o)

def flat(m, pts, y, mat):  # a flat shape on the board: (x, z)
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((p[0], y, p[1])) for p in pts]); f.normal_update(); bmesh.ops.reverse_faces(bm, faces=[f]) if f.normal.y > 0 else None; bmesh.ops.triangulate(bm, faces=bm.faces); m.take(bm, mat)

FLAT = ('line', 'white', 'navy', 'teal', 'plate', 'pale', 'blue', 'rose', 'heart')  # the surfaces type and plate are printed in
def swatches(o, mats):  # Thin strokes have thin places in the baked pictures, and from a few steps off their neighbours' colours run into them. So once baked, every stroke takes its colour from a broad square of the same paint.
    me = o.data; uv = me.uv_layers['atlas'].data; hid = {}
    for f in me.polygons:
        if mats[f.index] in FLAT and abs(f.center.y - 0.004) < 1e-4: hid.setdefault(mats[f.index], []).extend(uv[i].uv.copy() for i in f.loop_indices)
    for f in me.polygons:
        if mats[f.index] in hid and abs(f.center.y - 0.004) > 1e-4:
            q = hid[mats[f.index]]; c = sum(q[1:], q[0]) / len(q)
            for i in f.loop_indices: uv[i].uv = c
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.export_scene.gltf(filepath=f'/tmp/close/{o.name}.glb', use_selection=True, export_yup=True, export_image_format='AUTO', export_tangents=False)

def sign():
    m = Vessel('campsign'); TOP = CLEAR + HIGH; X, Z = lambda px: (px - 566) * WIDE / 1132, lambda px: TOP - px * HIGH / 606  # the photograph squared up: pixels to metres
    for x in (-0.517, 0.473): m.box((x - 0.035, x + 0.035), (0.012, 0.082), (-0.4, TOP + 0.012), 'post', 0.004)
    m.box((-WIDE / 2 + 0.012, WIDE / 2 - 0.012), (-0.004, 0.012), (CLEAR + 0.012, TOP - 0.012), 'board', 0)
    prof = [(0.0, 0.012), (0.0, -0.034), (0.004, -0.042), (0.012, -0.045), (0.02, -0.042), (0.026, -0.034), (0.032, -0.026), (0.033, -0.004)]  # the moulding: how far in from the edge, and out
    corner = lambda i, d: [(-WIDE / 2 + d, CLEAR + d), (WIDE / 2 - d, CLEAR + d), (WIDE / 2 - d, TOP - d), (-WIDE / 2 + d, TOP - d)][i]
    for i in range(4): m.sheet([[V((corner(j, d)[0], y, corner(j, d)[1])) for d, y in prof] for j in (i, (i + 1) % 4)], 'frame', 0, smooth=True)
    for k in range(4):  # a fine red line round the edge
        a, b = [(X(45), Z(562)), (X(1087), Z(562)), (X(1087), Z(44)), (X(45), Z(44))][k], [(X(1087), Z(562)), (X(1087), Z(44)), (X(45), Z(44)), (X(45), Z(562))][k]; e = 0.0009; flat(m, [(min(a[0], b[0]) - e, min(a[1], b[1]) - e), (max(a[0], b[0]) + e, min(a[1], b[1]) - e), (max(a[0], b[0]) + e, max(a[1], b[1]) + e), (min(a[0], b[0]) - e, max(a[1], b[1]) + e)], -0.0055, 'line')
    arch = lambda x, t: (lambda u: (lambda foot, head: foot + (head - foot) * t)(Z(207 - 44 * (1 - u * u)), Z(66 + 3 * (1 - abs(u)))))((x - X(564)) / (X(1050) - X(564)))  # flat along its top, arched along its foot
    parts = (('S', 80, 131, 1.0), ('T', 128, 168, 0.72), ('.', 168, 186, 1.0), ("MARTIN'S", 200, 600, 1.0), ('CAMPSITE', 630, 1046, 1.0))
    for mat, fat, y in (('white', 0.042, -0.0060), ('navy', 0.012, -0.0078)):
        for t, a, b, k in parts: ink(m, t, X(a), X(b), 0, 0, y, mat, BUENARD, lambda x, q, k=k: arch(x, q * k), fat, 1.0)
    for t, a, b, foot in (('Tel:/Fax', 228, 433, 342), ('{01720}', 486, 704, 342), ('422888', 735, 938, 342), ('Camping & Caravan Club Listed Site', 62, 1070, 409), ('English Tourist Board Inspected', 133, 1027, 476), ('No Through Path, CAMPERS', 80, 876, 543), ('ONLY', 903, 1043, 543)): ink(m, t, X(a), X(b), Z(foot), Z(foot - 36), -0.0060, 'teal', CAUDEX, None, -0.004, 1.12)
    flat(m, [(X(886), Z(530)), (X(895), Z(530)), (X(895), Z(526)), (X(886), Z(526))], -0.006, 'teal')
    # the tourist board's plate under it
    cx, w, z0, z1 = -0.033, 0.30, CLEAR - 0.405, CLEAR - 0.006; m.slab([(cx + a, 0.0, (z0 + z1) / 2 + b) for a, b in rounded(w, z1 - z0, 0.012)], (0, 0.004, 0), 'plate', 0); flat(m, [(cx + a, (z0 + z1) / 2 + 0.002 + b) for a, b in rounded(w - 0.032, z1 - z0 - 0.034, 0.012)], -0.002, 'blue'); m.box((cx - 0.02, cx + 0.02), (0.004, 0.012), (z1 - 0.04, z1 + 0.06), 'post', 0)
    ink(m, 'enjoy', cx - 0.112, cx - 0.063, CLEAR - 0.052, CLEAR - 0.036, -0.0034, 'pale', SANS); ink(m, 'England', cx - 0.061, cx + 0.052, CLEAR - 0.052, CLEAR - 0.034, -0.0034, 'plate', BOLD, None, 0.012); ink(m, '.com', cx + 0.054, cx + 0.112, CLEAR - 0.052, CLEAR - 0.036, -0.0034, 'pale', SANS); ink(m, 'CAMPING PARK', cx - 0.112, cx + 0.112, CLEAR - 0.361, CLEAR - 0.341, -0.0034, 'plate', BOLD, None, 0.012)
    for k in range(4): s = cx + (k - 1.5) * 0.034; flat(m, [(s + (0.0125 if j % 2 == 0 else 0.0052) * math.sin(j * math.pi / 5), CLEAR - 0.303 + (0.0125 if j % 2 == 0 else 0.0052) * math.cos(j * math.pi / 5)) for j in range(10)], -0.0034, 'plate')
    for sx in (-1, 1):
        for z in (z0 + 0.013, z1 - 0.013): m.turned([(0, 0.005), (0.002, 0.004), (0.003, 0)], (cx + sx * (w / 2 - 0.013), 0, z), (0, -1, 0), 'steel', 10)
    # its rose: five petals, their pale turned edges, five more within, and the heart
    rc = (cx, CLEAR - 0.172); polar = lambda r, a: (rc[0] + r * math.sin(a), rc[1] + r * math.cos(a)); sector = 2 * math.pi / 5
    lobes = lambda R, dip, turn=0.0, n=20: [polar(R * (1 - dip * abs((k / n) % 1 * 2 - 1) ** 5), (k / n - 0.5) * sector + turn) for k in range(5 * n)]
    flat(m, lobes(0.108, 0.13), -0.0030, 'plate'); flat(m, lobes(0.102, 0.15), -0.0040, 'rose')
    for k in range(5):
        c = k * sector; bar = lambda r, h, n=12: [polar(r - 0.004 * math.sin(q * math.pi / n * 4) * 0.5, c - h + 2 * h * q / n) for q in range(n + 1)]
        flat(m, bar(0.0885, 0.40) + [polar(0.079, c + 0.50), polar(0.0705, c + 0.46)] + bar(0.069, 0.30)[::-1] + [polar(0.0705, c - 0.46), polar(0.079, c - 0.50)], -0.0050, 'plate')  # the turned edge of a petal
        s = c + sector / 2; flat(m, [polar(0.058, s - 0.055), polar(0.108, s), polar(0.058, s + 0.055)], -0.0050, 'plate')  # the leaf between two
        inner = [polar(0.024, c - 0.42), polar(0.040, c - 0.50), polar(0.049, c - 0.40), polar(0.052, c - 0.18), polar(0.050, c), polar(0.052, c + 0.18), polar(0.049, c + 0.40), polar(0.040, c + 0.50), polar(0.024, c + 0.42)]; flat(m, inner, -0.0050, 'plate')
    flat(m, [polar(0.0225, a) for a in np.linspace(0, 2 * math.pi, 25)[:-1]], -0.0060, 'plate'); flat(m, [polar(0.0195, a) for a in np.linspace(0, 2 * math.pi, 25)[:-1]], -0.0070, 'heart')
    for k, mat in enumerate(FLAT): x = (k - 4) * 0.12; flat(m, [(x - 0.055, 1.3), (x + 0.055, 1.3), (x + 0.055, 1.41), (x - 0.055, 1.41)], 0.004, mat)  # hidden in the board: see swatches()
    ground = lambda c, d=0.35: lambda p: (p.mix(p.m('MULTIPLY', p.ramp(p.noise(2.2, 6, 0.7, (1, 1, 0.5)), 0.4, 0.8), d), p.mix(L.grime(p, 0.15), c, (0.12, 0.16, 0.14)), tuple(v * 0.8 + 0.05 for v in c)), 0.42, 0.0, 0.0); type_ = lambda c, r=0.45: lambda p: (p.mix(p.m('MULTIPLY', p.noise(7, 5), 0.2), c, tuple(v * 0.7 + 0.08 for v in c)), r, 0.0, 0.0)
    return m.done({'post': lambda p: (p.mix(p.noise(8, 6, 0.7, (1, 1, 0.1)), (0.012, 0.011, 0.011), (0.045, 0.038, 0.034)), 0.7, 0.0, p.m('MULTIPLY', p.noise(50, 5, 0.7, (1, 1, 0.05)), 0.001)), 'board': ground((0.20, 0.42, 0.74)), 'frame': L.gloss((0.010, 0.046, 0.185), 0.15, 0.25, 0.3, (0.6, 0.62, 0.62), 0.3), 'line': type_((0.12, 0.06, 0.2)), 'white': type_((0.78, 0.8, 0.82)), 'navy': type_((0.008, 0.032, 0.16)), 'teal': type_((0.006, 0.062, 0.115)), 'plate': type_((0.82, 0.82, 0.8), 0.3), 'pale': type_((0.42, 0.44, 0.56), 0.3), 'blue': type_((0.010, 0.012, 0.115), 0.25), 'rose': type_((0.62, 0.05, 0.07), 0.3), 'heart': type_((0.66, 0.02, 0.03), 0.3), 'steel': L.steel})

def smallsign():  # across the drive, on one iron post: bright blue with white letters in a pale blue frame, from Andy's photograph of it and P780
    m = Vessel('smallsign'); W, T, B = 0.40, 0.835, 0.405; m.box((-0.37, 0.37), (0.0, 0.012), (B + 0.03, T - 0.03), 'board', 0)
    m.tube([(0, 0.04, -0.35), (0.004, 0.036, T + 0.03)], 0.021, 'post', 14)
    for a, b in (((-W, W), (T - 0.032, T)), ((-W, W), (B, B + 0.032)), ((-W, -W + 0.032), (B + 0.032, T - 0.032)), ((W - 0.032, W), (B + 0.032, T - 0.032))): m.box(a, (-0.014, 0.014), b, 'frame', 0.004)
    y = -0.0015; rule = T - 0.147
    for t, x0, x1, z0, z1 in (("ST. MARTIN'S CAMPSITE", -0.352, 0.352, rule + 0.012, rule + 0.079), ('PRIVATE PATH', -0.215, 0.225, rule - 0.099, rule - 0.029), ('CAMPERS ONLY', -0.235, 0.25, rule - 0.205, rule - 0.135)): ink(m, t, x0, x1, z0, z1, y, 'white', SANS, None, 0.008)
    flat(m, [(-0.36, rule - 0.002), (0.36, rule - 0.002), (0.36, rule + 0.002), (-0.36, rule + 0.002)], y, 'white')
    for x in (-0.35, 0.0, 0.35):
        for z in (B + 0.045, T - 0.045): m.turned([(0, 0.005), (0.002, 0.004), (0.003, 0)], (x, 0, z), (0, -1, 0), 'steel', 8)
    flat(m, [(-0.055, 0.5), (0.055, 0.5), (0.055, 0.61), (-0.055, 0.61)], 0.004, 'white')  # hidden in the board: see swatches()
    return m.done({'board': L.gloss((0.018, 0.13, 0.62), 0.15, 0.25, 0.15, rough=0.4), 'frame': L.gloss((0.16, 0.56, 0.78), 0.25, 0.25, 0.25, rough=0.4), 'post': L.galv, 'steel': L.galv, 'white': lambda p: (p.mix(p.m('MULTIPLY', p.noise(9, 6, 0.7), 0.35), (0.80, 0.83, 0.86), (0.42, 0.5, 0.62)), 0.55, 0.0, 0.0)})

# name, x, how high its middle stands over the origin, z in the game; how wide and how high it looks; square: how blocky; tilt. The origin is the ground at (1919.8, 8.5, -6175.0)
STONES = [('A', 1919.55, 9.72, -6178.29, 0.34, 0.33, 0.2, 0), ('B', 1919.56, 9.81, -6178.08, 0.29, 0.21, 0.3, 0.1), ('C', 1919.58, 9.52, -6178.02, 0.31, 0.36, 0.4, 0.1), ('D', 1919.61, 9.50, -6177.59, 0.58, 0.60, 0.35, -0.15), ('E', 1919.64, 9.16, -6177.22, 0.25, 0.27, 0.2, 0.3), ('F', 1919.74, 9.0, -6176.24, 1.46, 0.42, 0.75, 0.1), ('f', 1919.75, 8.70, -6176.13, 0.28, 0.13, 0.4, 0),
    ('G', 1919.85, 8.82, -6175.03, 0.27, 0.54, 0.4, 0.3), ('H', 1919.89, 8.62, -6174.6, 0.42, 0.52, 0.45, 0.45), ('I', 1919.93, 8.46, -6174.05, 0.29, 0.3, 0.4, 0.2), ('J', 1919.89, 8.81, -6174.43, 0.37, 0.25, 0.45, 0.15), ('K', 1919.97, 8.7, -6173.58, 0.39, 0.3, 0.35, 0.35), ('L', 1920.0, 8.60, -6173.17, 0.36, 0.26, 0.4, 0.2), ('M', 1920.05, 8.46, -6172.56, 0.37, 0.31, 0.4, -0.1), ('N', 1920.04, 8.22, -6172.66, 0.31, 0.28, 0.4, 0),
    ('O', 1920.1, 8.40, -6171.91, 0.37, 0.33, 0.4, -0.2), ('P', 1919.96, 8.43, -6173.6, 0.27, 0.26, 0.3, 0.2), ('Q', 1920.17, 8.13, -6171.02, 0.38, 0.32, 0.25, 0.1), ('R', 1919.94, 8.74, -6173.94, 0.26, 0.2, 0.3, 0.2), ('T', 1920.08, 8.18, -6172.15, 0.28, 0.24, 0.3, 0), ('U', 1920.0, 8.30, -6173.18, 0.3, 0.27, 0.3, 0), ('v', 1920.12, 8.12, -6171.5, 0.3, 0.26, 0.4, 0)]

def edging():
    from mathutils import noise
    m = Model('edging')
    ground = lambda z, x=1919.6: float(np.interp(z, (-6180, -6178, -6176, -6174.5, -6172, -6170), (9.63, 9.29, 8.79, 8.5, 8.2, 7.98))) - (x - 1919.5) * float(np.interp(z, (-6178, -6176), (0.08, 0.2)))  # the laser survey's; it falls away from the drive
    q = random.Random(11); more = []; line = lambda z: 1919.72 + (z + 6178.4) * 0.085
    def add(z, out, w, h, sunk, sq=None): x = line(z) + out; stone = ('', x, ground(z, x) + h * (0.5 - sunk), z, w, h, sq or q.uniform(0.15, 0.4), q.uniform(-0.3, 0.3)); more.extend([stone] * (z > -6178.45))  # none nearer the lane: P722 shows its concrete there
    for z, out, w, h, sunk in ((-6178.75, -0.10, 0.62, 0.42, 0.35), (-6178.3, 0.14, 0.66, 0.5, 0.3), (-6178.12, -0.16, 0.5, 0.44, 0.3), (-6177.55, 0.16, 0.7, 0.55, 0.3), (-6177.3, -0.14, 0.5, 0.36, 0.3), (-6176.85, 0.12, 0.6, 0.5, 0.3), (-6179.1, 0.12, 0.36, 0.24, 0.4), (-6179.35, -0.05, 0.24, 0.16, 0.4)): add(z, out, w, h, sunk)  # what the end by the lane stands on, sunk in the turf
    z = -6176.5
    while z < -6170.6: w = q.uniform(0.3, 0.62); add(z, q.uniform(0.08, 0.3), w, w * q.uniform(0.6, 0.85), q.uniform(0.2, 0.45)); z += w * 0.62  # behind the front ones on the grass, leaning into them, a third sunk: by eye
    for k in range(30): z = -6178.5 + k * 0.265 + q.uniform(-0.1, 0.1); w = q.uniform(0.14, 0.3); add(z, q.uniform(0.02, 0.16), w, w * q.uniform(0.6, 0.85), q.uniform(-0.75, 0.1))  # wedged into the gap between the two
    for k in range(20): z = -6178.6 + k * 0.4 + q.uniform(-0.15, 0.15); w = q.uniform(0.08, 0.17); add(z, q.choice((-0.24, -0.2, 0.36, 0.44)), w, w * q.uniform(0.55, 0.85), q.uniform(0.25, 0.5))  # small ones fallen out
    for i, (_, gx, gy, gz, w, h, sq, tilt) in enumerate(STONES + more):
        r = random.Random(i + 5); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=5 if w > 0.5 else 4 if w > 0.2 else 3, radius=1); deep = min(0.42, max(0.2, 0.72 * min(w, h * 1.2) + 0.08)); at = V((gx - 1919.8, -(gz + 6175.0), gy - 8.5)); off = V((i * 7.3, i * 3.1, 5)); q = 2.3 + 6 * sq; qd = q / (q - 1); w, h = w * 1.08, h * 1.08
        flats = [(V((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized(), r.uniform(0.74, 0.96)) for _ in range(9)]  # worn joints: broad faces the rock split along
        for v in bm.verts:
            d = v.co.normalized(); p = d / (abs(d.x) ** q + abs(d.y) ** q + abs(d.z) ** q) ** (1 / q)
            for n, e in flats: k = p.dot(n) - e * (abs(n.x) ** qd + abs(n.y) ** qd + abs(n.z) ** qd) ** (1 / qd); p = p - n * (k * 0.8) if k > 0 else p
            p *= 1 + 0.10 * noise.noise(d * 1.3 + off) + 0.05 * noise.noise(d * 3.1 + off) + 0.022 * noise.noise(d * 8 + off) + 0.012 * noise.noise(d * 19 + off); v.co = p
        lo, hi = [[f(v.co[k] for v in bm.verts) for k in range(3)] for f in (min, max)]; c, s = math.cos(tilt), math.sin(tilt)
        for v in bm.verts: b = [(v.co[k] - (lo[k] + hi[k]) / 2) / (hi[k] - lo[k]) for k in range(3)]; a, z = b[1] * w, b[2] * h; v.co = at + V((b[0] * deep, a * c - z * s, a * s + z * c))
        m.take(bm, 'stone', smooth=True)
    def stone(p):  # weathered granite: coarse crystals, grey lichen in rounds, a little yellow, dark towards the earth
        o = L.own(p); f, g = p.noise(210, 3, 0.8), p.noise(75, 4, 0.8, shift=3); c = p.mix(o, (0.27, 0.235, 0.195), (0.40, 0.335, 0.27)); c = p.mix(p.ramp(f, 0.4, 0.62), p.mix(1.0, c, (0.45, 0.44, 0.44), 'MULTIPLY'), p.mix(1.0, c, (1.25, 1.23, 1.2), 'MULTIPLY')); c = p.mix(p.m('MULTIPLY', p.ramp(g, 0.58, 0.7), 0.5), c, (0.5, 0.455, 0.40))
        c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(4.5, 8, 0.72), 0.45, 0.7), 0.55), c, p.tint(p.scan('lichen_rock', 0.9), 0.6, 0.75)); a = p.ramp(p.m('ADD', p.noise(15, 8, 0.75, shift=8), p.m('MULTIPLY', p.up(), 0.08)), 0.6, 0.66); c = p.mix(p.m('MULTIPLY', a, 0.6), c, (0.44, 0.45, 0.4)); y = p.ramp(p.noise(9, 9, 0.75, shift=21), 0.64, 0.7); c = p.mix(p.m('MULTIPLY', y, 0.55), c, (0.34, 0.27, 0.1))
        return p.mix(L.grime(p, 0.7), c, (0.05, 0.046, 0.03)), 0.93, 0.0, p.m('ADD', p.m('ADD', p.m('MULTIPLY', f, 0.0022), p.m('MULTIPLY', g, 0.003)), p.m('ADD', p.m('MULTIPLY', p.scan('lichen_rock', 0.7, 'height'), 0.012), p.m('MULTIPLY', p.noise(24, 7, 0.75), 0.012)))
    return m.done({'stone': stone})

if __name__ == '__main__':
    look = 'look' in sys.argv
    for name in [a for a in sys.argv[1:] if a in ('sign', 'smallsign', 'edging')] or ('sign', 'smallsign', 'edging'):
        bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); o = globals()[name]()
        if not look:
            mats = [o.data.materials[f.material_index].name.split('.')[0] for f in o.data.polygons]; bake(o, int(os.environ.get('SIZE', 2048)))
            if name != 'edging':  # letters a millimetre apart would shade one another
                from PIL import Image
                swatches(o, mats); f = f'/tmp/close/{o.name}_orm.png'; a = np.array(Image.open(f).convert('RGB')); a[..., 0] = np.maximum(a[..., 0], 215); Image.fromarray(a).save(f)
        elif name != 'edging': picture(o, '/tmp/s/sign1.png', (0, -3.2, 1.3), (0, 0, 1.18 if name == 'sign' else 0.6), 70, 1200, 1000); picture(o, '/tmp/s/sign2.png', (-1.6, -2.6, 1.9), (0, 0, 1.2), 60, 900, 750)
        else: picture(o, '/tmp/s/edging.png', (-3.6, 4.2, 2.6), (0, -0.4, 0.1), 32, 1400, 800)
