# The old Zetor of St Martin's, red once, with odd front tyres, lichen on her nose and a rope over the tank. From three photographs solved together
# (docs/tractors.md). x runs forward from the rear axle, y to her left, the ground is 0. A bake: SCANS=folder python tractor.py zetor
from kit import *
import looks as L

def cut(m, solid, holes, mat, round=0.0):  # takes shapes out of a solid, and hands what is left to the model
    def obj(bm, n): me = bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(n, me); bpy.context.scene.collection.objects.link(o); return o
    o = obj(solid, 'solid'); tools = [obj(h, 'hole') for h in holes]
    for h in tools: b = o.modifiers.new('cut', 'BOOLEAN'); b.operation, b.object, b.solver = 'DIFFERENCE', h, 'EXACT'
    bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bm = bmesh.new(); bm.from_mesh(me)
    for x in [o] + tools: bpy.data.objects.remove(x)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-4); m.take(bm, mat, smooth=True, round=round, steps=1)
def prism(outline, a, b):  # an outline in 3D pushed from a to b (vectors)
    bm = bmesh.new(); r0, r1 = [[bm.verts.new(V(p) + V(o)) for p in outline] for o in (a, b)]; n = len(outline)
    for k in range(n): bm.faces.new((r0[k], r0[(k + 1) % n], r1[(k + 1) % n], r1[k]))
    bm.faces.new(r0[::-1]); bm.faces.new(r1); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm
def soft(pts, r, n=5):  # a flat outline (u, v) with its corners rounded
    out = []
    for i, p in enumerate(pts):
        p, a, b = V((*p, 0)), V((*pts[i - 1], 0)), V((*pts[(i + 1) % len(pts)], 0)); q = min(r, (a - p).length * 0.49, (b - p).length * 0.49); a, b = p + (a - p).normalized() * q, p + (b - p).normalized() * q
        out += [tuple((a.lerp(p, t).lerp(p.lerp(b, t), t)).xy) for t in np.linspace(0, 1, n)]
    return out
def curve(path, n=8):
    path = [V(p) for p in path]; out = []
    for i in range(len(path) - 1):
        a, b, c, d = path[max(0, i - 1)], path[i], path[i + 1], path[min(len(path) - 1, i + 2)]
        for k in range(n): t = k / n; out.append(0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out + [path[-1]]
def laid(m, path, r, mat, step=0.011, sides=6):  # a rope of three strands
    p = curve(path, 24); s = [0.0]
    for a, b in zip(p, p[1:]): s.append(s[-1] + (b - a).length)
    k = max(4, int(s[-1] / step)); at = [V([float(np.interp(u, s, [q[i] for q in p])) for i in range(3)]) for u in np.linspace(0, s[-1], k)]
    n = None; frames = []
    for i, q in enumerate(at):
        t = (at[min(i + 1, k - 1)] - at[max(i - 1, 0)]).normalized(); n = (n - t * n.dot(t)) if n else t.orthogonal(); n.normalize(); frames.append((q, n.copy(), t.cross(n)))
    for j in range(3): m.tube([q + (a * math.cos(w) + b * math.sin(w)) * r * 0.52 for i, (q, a, b) in enumerate(frames) for w in [j * 2.0944 + i * step / (r * 7.5) * 2 * math.pi]], r * 0.56, mat, sides)
def bolt(m, at, axis, r=0.011, mat='iron', h=0.01): m.turned([(-0.004, r), (h, r), (h + 0.002, r * 0.8)], at, axis, mat, 6)
def ring(at, axis, r, n=48):
    x = V(axis).normalized(); y = x.orthogonal().normalized(); z = x.cross(y); return [V(at) + (y * math.cos(a) + z * math.sin(a)) * r for a in np.linspace(0, 2 * math.pi, n + 1)]

def spun(m, prof, mat, sides=64):  # a ring turned about y: profile (y, radius), closed
    bm = bmesh.new(); rows = [[bm.verts.new((math.cos(a) * r, y, math.sin(a) * r)) for y, r in prof] for a in (k * 2 * math.pi / sides for k in range(sides))]; n = len(prof)
    for i in range(sides):
        for j in range(n): bm.faces.new((rows[i][j], rows[i][(j + 1) % n], rows[(i + 1) % sides][(j + 1) % n], rows[(i + 1) % sides][j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, mat, smooth=True)
def block(m, pts, mat, round=0.003):  # a lump of tread: eight corners, foot then top
    bm = bmesh.new(); v = [bm.verts.new(p) for p in pts]; [bm.faces.new([v[i] for i in f]) for f in ((0, 1, 2, 3), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, mat, round=round, steps=1)
def carcass(R, w, rim, crown):  # the tyre's own section, from the bead round the outside and back inside
    h = w / 2; return [(-h * 0.66, rim), (-h * 0.86, rim + 0.012), (-h * 0.99, rim + (R - rim) * 0.38), (-h, rim + (R - rim) * 0.55), (-h * 0.95, rim + (R - rim) * 0.75), (-h * 0.86, R - crown * 1.5), (-h * 0.6, R - crown * 0.5), (0, R), (h * 0.6, R - crown * 0.5), (h * 0.86, R - crown * 1.5), (h * 0.95, rim + (R - rim) * 0.75), (h, rim + (R - rim) * 0.55), (h * 0.99, rim + (R - rim) * 0.38), (h * 0.86, rim + 0.012), (h * 0.66, rim), (h * 0.5, rim + 0.03), (0, rim + 0.05), (-h * 0.5, rim + 0.03)]
def on(R, w, crown, y, up):  # height of the tread over its section
    s = min(1, abs(y) / (w / 2)); return R - crown * (0.5 * (s / 0.6) ** 2 if s < 0.6 else 0.5 + (s - 0.6) / 0.26) + up
def polar(a, r, y): return (math.cos(a) * r, y, math.sin(a) * r)
def lugs(m, R, w, crown, tall, n, sweep, thick, way=1, mat='rubber'):  # farm tread: bars sweeping back from the middle, the two sides half a step apart
    top = R - tall
    for side in (1, -1):
        for k in range(n):
            a0 = (k + (0.5 if side < 0 else 0)) * 2 * math.pi / n; line = []
            for s in (-0.05, 0.12, 0.35, 0.6, 0.82, 0.97): y = side * s * w / 2; line.append((a0 - way * (sweep * (max(0, s) ** 0.9)) / R, y))
            foot, head = [], []
            for i, (a, y) in enumerate(line):
                t = thick * (1.0 + 0.25 * i / 5) / 2 / R; e = 1.0 if abs(y) < w * 0.45 else 0.25; r = on(top, w, crown, y, 0)
                foot.append(((a - t * 1.35, r - 0.012, y), (a + t * 1.35, r - 0.012, y))); head.append(((a - t, r + tall * e, y), (a + t, r + tall * e, y)))
            bm = bmesh.new(); F = [[bm.verts.new(polar(*(p[0], p[1], p[2]))) for p in q] for q in foot]; H = [[bm.verts.new(polar(p[0], p[1], p[2])) for p in q] for q in head]
            for i in range(5):
                bm.faces.new((H[i][0], H[i][1], H[i + 1][1], H[i + 1][0])); bm.faces.new((F[i][0], H[i][0], H[i + 1][0], F[i + 1][0])); bm.faces.new((F[i][1], H[i][1], H[i + 1][1], F[i + 1][1]))
            for i in (0, 5): bm.faces.new((F[i][0], F[i][1], H[i][1], H[i][0]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, mat, smooth=False)
def place(at, steer=0.0, camber=0.0): return Matrix.Translation(at) @ Matrix.Rotation(steer, 4, 'Z') @ Matrix.Rotation(camber, 4, 'X')

HUB, FHUB, BASE = 0.62, 0.35, 1.92
def rear(m, side):
    m.at = place((0, side * 0.62, HUB)); R, w, rim = 0.64, 0.315, 0.358; spun(m, carcass(R - 0.038, w, rim, 0.034), 'rubber', 72); lugs(m, R, w, 0.034, 0.038, 18, 0.2, 0.058)
    o = side; h = w / 2 * 0.86  # the rim: flanges, bead seats and a well, red on both faces
    spun(m, [(-h - 0.006, 0.382), (-h - 0.013, 0.376), (-h - 0.006, 0.356), (-h * 0.72, 0.35), (-h * 0.3, 0.318), (h * 0.3, 0.318), (h * 0.72, 0.35), (h + 0.006, 0.356), (h + 0.013, 0.376), (h + 0.006, 0.382), (h, 0.377), (h * 0.74, 0.356), (h * 0.3, 0.325), (-h * 0.3, 0.325), (-h * 0.74, 0.356), (-h, 0.377)], 'wheelred', 72)
    for k in range(6): a = k * math.pi / 3 + 0.3; m.box((math.cos(a) * 0.305 - 0.035, math.cos(a) * 0.305 + 0.035), (o * -0.1 - 0.03, o * -0.1 + 0.03), (math.sin(a) * 0.305 - 0.035, math.sin(a) * 0.305 + 0.035), 'wheelred', 0.008)  # the lugs the centre is bolted to
    star = [(0.302 + 0.02 * math.cos(6 * (a - 0.3)) - 0.055 * max(0, -math.cos(6 * (a - 0.3))) ** 0.7, a) for a in np.linspace(0, 2 * math.pi, 97)[:-1]]
    rows = [[(math.cos(a) * q * (r if q > 0.7 else 0.30), o * (dy - 0.075), math.sin(a) * q * (r if q > 0.7 else 0.30)) for r, a in star + star[:1]] for q, dy in ((1, 0), (0.86, 0.004), (0.66, 0.03), (0.56, 0.055), (0.5, 0.062), (0.0, 0.062))]
    m.sheet(rows, 'wheelred', 0.012, flip=o > 0)
    m.turned([(-0.03, 0.078), (-0.009, 0.078), (-0.005, 0.07)], (0, 0, 0), (0, o, 0), 'iron', 32); m.turned([(-0.005, 0.03), (0.002, 0.024)], (0, 0, 0), (0, o, 0), 'iron', 20)
    for k in range(8): a = k * math.pi / 4 + 0.2; bolt(m, (math.cos(a) * 0.112, o * -0.016, math.sin(a) * 0.112), (0, o, 0), 0.016, 'rust', 0.016)
    for k in range(6): a = k * math.pi / 3 + 0.3; bolt(m, (math.cos(a) * 0.29, o * -0.066, math.sin(a) * 0.29), (0, o, 0), 0.014, 'rust', 0.012)
    m.at = Matrix()

def front(m, side, steer):
    m.at = place((BASE, side * 0.665, FHUB), steer, -side * 0.035); R, w, rim = 0.362, 0.165, 0.208; o = side
    if side < 0:  # her right: a worn farm tyre with three ribs
        crown = 0.02; prof = carcass(R - 0.02, w, rim, crown); mid = [(-0.066, 0.316), (-0.062, 0.338), (-0.04, 0.35), (-0.036, 0.334), (-0.022, 0.336), (-0.018, 0.362), (0.018, 0.362), (0.022, 0.336), (0.036, 0.334), (0.04, 0.35), (0.062, 0.338), (0.066, 0.316)]; spun(m, prof[:5] + mid + prof[10:], 'rubber', 72)
    else:  # her left: a lorry sort of tread, blocks in four rows
        crown = 0.014; spun(m, carcass(R - 0.011, w, rim, crown), 'rubber', 72)
        for row, (y0, y1, n, z) in enumerate(((-0.078, -0.042, 40, 0.004), (-0.037, -0.003, 30, 0.009), (0.003, 0.037, 30, 0.009), (0.042, 0.078, 40, 0.004))):
            for k in range(n):
                a = (k + 0.5 * (row % 2)) * 2 * math.pi / n; t = math.pi / n * 0.86; sk = 0.25 * t * (1 if row in (0, 2) else -1); q = [(a - t - sk, y0), (a + t - sk, y0), (a + t + sk, y1), (a - t + sk, y1)]
                block(m, [polar(b, on(R - 0.011, w, crown, y, -0.008), y) for b, y in q] + [polar(b, on(R - 0.011, w, crown, y, 0.011), y) for b, y in q], 'rubber', 0)
    h = w / 2 * 0.8; pic = 'wheelwhite'
    spun(m, [(-h - 0.006, 0.226), (-h - 0.012, 0.221), (-h, 0.204), (-h * 0.4, 0.178), (h * 0.4, 0.178), (h, 0.204), (h + 0.012, 0.221), (h + 0.006, 0.226), (h, 0.222), (h * 0.8, 0.207), (h * 0.3, 0.184), (-h * 0.3, 0.184), (-h * 0.8, 0.207), (-h, 0.222)], pic, 64)
    m.turned([(0.004, 0.176), (0.012, 0.18), (0.022, 0.172), (0.026, 0.16), (0.022, 0.09), (0.03, 0.05), (0.03, 0.002)], (0, 0, 0), (0, o, 0), pic, 48); m.turned([(-0.03, 0.17), (-0.004, 0.176), (0.003, 0.176)], (0, 0, 0), (0, o, 0), 'rust', 48)
    m.turned([(0.02, 0.036), (0.05, 0.034), (0.064, 0.026), (0.066, 0.004)], (0, 0, 0), (0, o, 0), 'rust', 20); m.turned([(-0.12, 0.03), (-0.1, 0.055), (-0.03, 0.06), (0, 0.06)], (0, 0, 0), (0, o, 0), 'oily', 24)
    for k in range(4): a = k * math.pi / 2 + 0.4; bolt(m, (math.cos(a) * 0.05, o * 0.03, math.sin(a) * 0.05), (0, o, 0), 0.013, 'rust', 0.014)
    m.at = Matrix()

# The bonnet and grille are one pressing: rows go up from the chin and over the top, columns from her left flank round the nose to her right.
CR = 0.115; PITCH = 0.0737; TOPSLOT = 1.086
def crown(x): return 1.235 + 0.075 * min(1, max(0, (2.25 - x) / 1.2))  # it rises towards the tank
def half(z): return 0.236 + 0.022 * math.sin(max(0, min(1, (z - 0.6) / 0.5)) * math.pi / 2)
def nose(z): return 2.285 + 0.045 * math.sin(max(0, min(1, (z - 0.56) / 0.45)) * math.pi / 2)
def rib(z, wide=0.0075): return sum(math.exp(-((z - (TOPSLOT - PITCH * k + 0.0085)) / wide) ** 2) for k in range(1, 5))
def section(s, x, inset=0.0):  # s 0 at the lower edge to 1 on the middle line: half breadth and height of the bonnet at x
    top = crown(x); return top
def open_up(bm, holes):  # each hole: which two axes, its outline in them, and a test of which faces it may touch. The edge left behind is drawn on to the outline
    for (i, j), o, near in holes:
        o = [V((*p, 0)) for p in o]; n = len(o); gone = []
        for f in bm.faces:
            c = f.calc_center_median()
            if near(c) and sum((o[k].y > c[j]) != (o[k - 1].y > c[j]) and c[i] < (o[k - 1].x - o[k].x) * (c[j] - o[k].y) / (o[k - 1].y - o[k].y) + o[k].x for k in range(n)) % 2: gone.append(f)
        edge = {v for f in gone for v in f.verts if any(g not in gone for g in v.link_faces)} if len(gone) < 400 else (lambda g: {v for f in gone for v in f.verts if any(h not in g for h in v.link_faces)})(set(gone))
        for v in edge:
            p = V((v.co[i], v.co[j], 0)); best = None
            for k in range(n):
                a, d = o[k - 1], o[k] - o[k - 1]; q = a + d * (min(1, max(0, (p - a).dot(d) / d.length_squared)) if d.length_squared > 1e-12 else 0)
                if best is None or (q - p).length < (best - p).length: best = q
            v.co[i], v.co[j] = best.x, best.y
        bmesh.ops.delete(bm, geom=gone, context='FACES')

def hollow(bm, holes, thick):  # a skin given its thickness, by normals from before the holes were made
    inward = {v: v.normal.copy() for v in bm.verts}; open_up(bm, holes); faces = list(bm.faces); twin = {v: bm.verts.new(v.co - inward[v] * thick) for v in {v for f in faces for v in f.verts}}
    rim = [(e.verts[0], e.verts[1], e.link_faces[0]) for e in bm.edges if len(e.link_faces) == 1]
    for f in faces: bm.faces.new([twin[v] for v in reversed(f.verts)])
    for a, b, f in rim:
        vs = list(f.verts); a, b = (a, b) if vs[(vs.index(a) + 1) % len(vs)] is b else (b, a); bm.faces.new((b, a, twin[a], twin[b]))

def shell(holes, back=0.99):
    bm = bmesh.new(); xs = list(np.linspace(back, 2.18, 40)); rows = []; r = 0.085
    zs = list(np.linspace(0.592, 1.115, 122)); th = list(np.linspace(0.06, math.pi / 2, 14)); over = list(np.linspace(0.1, 1, 9))
    def row(z, inset, flat, z0):
        w, f = half(min(z0, 1.1)) - inset, nose(min(z0, 1.1)) - inset; line = []; q = min(r, w * 0.9)
        def lift(x): return (crown(x) - crown(2.2)) * min(1, max(0, (z - 1.0) / 0.2))
        def side(x, sg): bulge = 0.007 * rib(z0) * min(1, max(0, (x - 2.02) / 0.07)) + 0.006 * math.exp(-((z0 - 1.075) / 0.008) ** 2); return (x, sg * (w + (bulge if not inset else 0)), z + lift(x))
        line += [side(x, 1) for x in xs]
        for a in np.linspace(0, math.pi / 2, 14)[1:]:  # round the corner
            bulge = 0.008 * rib(z0) if not inset else 0; line.append((f - 0.022 - q + (q + bulge) * math.sin(a) + 0.0, w - q + (q + bulge) * math.cos(a), z + lift(2.2)))
        fr = lambda y: f - 0.022 * (abs(y) / max(1e-3, w - q)) ** 2 + (0.0 if inset else 0.007 * rib(z0) * min(1, max(0, (abs(y) - 0.045) / 0.015)) + 0.007 * (1 - min(1, max(0, (abs(y) - 0.02) / 0.022))))
        mid = [(fr(y), y, z) for y in np.linspace(w - q, -(w - q), 85)[1:-1]]; right = [(x, -y, h) for x, y, h in line[::-1]]; return line + mid + right
    for z in zs: low = min(1, max(0, (0.72 - z) / 0.133)); rows.append(row(z, 0.075 * (1 - math.sqrt(1 - low * low)), 0, z))
    for t in th[1:]: rows.append(row(1.115 + CR * math.sin(t) * 1.02, CR * 0.8 * (1 - math.cos(t)), 0, 1.115))
    last = rows[-1]; n = len(last)
    for u in over: rows.append([(x - (max(0, x - 2.02) * u * 0.9), y * (1 - u), z + 0.012 * (1 - (1 - u) ** 2)) for x, y, z in last])
    chin = rows[0]; pre = [[(x - (max(0, x - 2.05) * 0.28 * u * u), y * (1 - 0.1 * u), z - 0.018 * u - 0.034 * u * max(0, 1 - abs(y) / 0.15)) for x, y, z in chin] for u in (1.0, 0.75, 0.5, 0.25)]  # the lip turned under, dipping to a point in the middle
    rows = pre + rows; v = [[bm.verts.new(p) for p in q] for q in rows]
    for i in range(len(rows) - 1):
        for j in range(n - 1): bm.faces.new((v[i][j], v[i][j + 1], v[i + 1][j + 1], v[i + 1][j]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=3e-4); bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
    if sum(f.normal.x * f.calc_area() for f in bm.faces if f.calc_center_median().x > 2.28) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    hollow(bm, holes, 0.007); return bm

def grille(m):
    holes = []
    for sg in (1, -1):
        for k in range(5):
            t = TOPSLOT - PITCH * k; b = t - 0.057; wide = 0.226 - 0.011 * k / 4; inn = 0.053 - 0.006 * k / 4; o = [(sg * u, w) for u, w in soft([(inn, t), (wide, t), (wide, b), (inn, b)], 0.013)]; holes.append(((1, 2), o, lambda c: c.x > 2.2))
            bm = bmesh.new(); st = 0.0115; hh = 0.0062  # expanded metal: diamonds of flat strands
            for i in range(int(0.2 / st) + 2):
                for j in range(int(0.07 / hh) + 1):
                    y, z = 0.04 + i * st, b - 0.006 + j * hh
                    if (i + j) % 2 or y > wide + 0.012: continue
                    for dy, dz in ((st, hh), (st, -hh)):
                        x0, x1 = [2.302 - 0.05 * max(0, (q - 0.13) / 0.1) ** 2 for q in (y, y + dy)]; q = [(x0, sg * y, z - 0.0011), (x1, sg * (y + dy), z + dz - 0.0011), (x1 + 0.002, sg * (y + dy), z + dz + 0.0011), (x0 + 0.002, sg * y, z + 0.0011)]; bm.faces.new([bm.verts.new(p) for p in (q[::-1] if sg < 0 else q)])
            m.take(bm, 'mesh')
    o = soft([(1.50, 1.048), (1.93, 1.03), (1.955, 0.50), (0.9, 0.50), (0.9, 1.048)], 0.05); holes += [((0, 2), o, lambda c: c.y > 0.15), ((0, 2), o, lambda c: c.y < -0.15)]
    c = ring((2.2, 0, 0.665), (1, 0, 0), 0.0165, 20)[:-1]; holes.append(((1, 2), [(p.y, p.z) for p in c], lambda c: c.x > 2.2))
    m.take(shell(holes), 'red', smooth=True)
    m.box((2.12, 2.17), (-0.215, 0.215), (0.66, 1.13), 'fins', 0.004); m.box((2.105, 2.185), (-0.22, 0.22), (1.12, 1.17), 'oily', 0.012); m.box((2.105, 2.185), (-0.22, 0.22), (0.6, 0.665), 'oily', 0.012); [m.box((2.11, 2.18), sorted((q * 0.212, q * 0.228)), (0.64, 1.14), 'oily', 0.004) for q in (1, -1)]
    # the badge, and the raised strip along the top that has lifted at its hem
    x = nose(1.1) + 0.0; m.turned([(-0.03, 0.036), (0.004, 0.036), (0.009, 0.032), (0.007, 0.028)], (x - 0.002, 0, 1.167), V((1, 0, 0.28)), 'chrome', 32); m.turned([(0.0, 0.027), (0.006, 0.027), (0.0085, 0.0)], (x - 0.001, 0, 1.167), V((1, 0, 0.28)), 'black', 28)
    f = V((1, 0, 0.28)).normalized(); c = V((x - 0.001, 0, 1.167)) + f * 0.0085; y, u = V((0, -1, 0)), V((-0.27, 0, 0.96)); P = lambda a, b: c + y * a + u * b
    for a, b in (((-0.011, 0.012), (0.011, 0.012)), ((-0.011, 0.012), (0.011, -0.012)), ((-0.011, -0.012), (0.011, -0.012))): m.beam(P(*a), P(*b), 0.004, 0.003, 'chrome', up=f, round=0)
    top = lambda x: crown(x) + 0.013
    m.sheet([[(x, w * (0.07 + 0.02 * (2.2 - x)), top(x) + 0.014 + 0.007 * math.sin(x * 9) * (1 - abs(w)) + 0.016 * max(0, x - 2.0) / 0.2 - 0.016 * abs(w) ** 4) for w in np.linspace(-1, 1, 13)] for x in np.linspace(1.0, 2.19, 40)], 'strip', 0.003)

def tank(m):  # the fuel tank ends the bonnet, with the dash on its sloping back
    def sec(x):
        k = max(0, (0.72 - x) / 0.2); w = 0.262 * (1 - 0.32 * k ** 1.8); top = 1.352 - 0.055 * k ** 1.6; low = 0.99 + 0.07 * k ** 1.5; pts = soft([(w * 0.86, low), (w, low + 0.07), (w * 0.985, top - 0.12), (w * 0.8, top - 0.025), (0, top + 0.004), (-w * 0.8, top - 0.025), (-w * 0.985, top - 0.12), (-w, low + 0.07), (-w * 0.86, low), (0, low - 0.004)], 0.09, 7); return [(x, y, z) for y, z in pts] + [(x, *pts[0])]
    rows = [sec(x) for x in np.linspace(0.985, 0.52, 28)]; c = V((0.985, 0, 1.17)); e = rows[-1]; ce = V((0.49, 0, 1.18))
    m.sheet([[tuple(V(p).lerp(c, u)) for p in rows[0]] for u in (1, 0.5, 0)] + rows + [[tuple(V(p).lerp(ce, u) + V((-0.03 * math.sin(u * math.pi / 2), 0, 0))) for p in e] for u in (0.12, 0.3, 0.6, 1)], 'red', flip=False)
    m.box((0.988, 1.0), (-0.24, 0.24), (1.03, 1.325), 'black', 0.004); m.turned([(0, 0.042), (0.03, 0.042), (0.036, 0.034)], (0.72, -0.1, 1.345), (0, 0, 1), 'iron', 24)
    n = V((-1, 0, 0.42)).normalized(); up = V((0.387, 0, 0.922)); o = V((0.478, 0, 1.2)); y = V((0, -1, 0)); P = lambda a, b, d=0.0: tuple(o + y * a + up * b + n * d)
    shield = soft([(-0.135, 0.075), (0.135, 0.075), (0.115, 0.0), (0.03, -0.085), (-0.03, -0.085), (-0.115, 0.0)], 0.03); m.slab([P(a, b) for a, b in shield], n * 0.012, 'rust', 0.003)
    m.slab([P(a, b, 0.012) for a, b in soft([(-0.075, 0.0), (0.075, 0.0), (0.05, -0.052), (-0.05, -0.052)], 0.012)], n * 0.006, 'chrome', 0.002); m.slab([P(a, b, 0.018) for a, b in soft([(-0.068, -0.004), (0.068, -0.004), (0.045, -0.048), (-0.045, -0.048)], 0.01)], n * 0.0015, 'dial', 0)
    m.slab([P(a, b, 0.012) for a, b in ((-0.05, 0.05), (0.05, 0.05), (0.05, 0.018), (-0.05, 0.018))], n * 0.003, 'dial', 0); [m.slab([P(a - 0.004, 0.046, 0.0155), P(a + 0.004, 0.046, 0.0155), P(a + 0.004, 0.022, 0.0155), P(a - 0.004, 0.022, 0.0155)], n * 0.001, 'black', 0) for a in np.linspace(-0.04, 0.04, 6)]
    for a in (-0.095, 0.095): m.turned([(0, 0.016), (0.012, 0.015), (0.016, 0.01)], P(a, 0.04, 0.012), n, 'chrome', 16); m.turned([(0, 0.006), (0.03, 0.007), (0.034, 0.004)], P(a * 0.8, -0.015, 0.012), n, 'black', 10)

def works(m):  # the engine and gearbox are her backbone; the two flanks are as the photographs show them, the rest judged
    m.box((0.98, 1.78), (-0.15, 0.15), (0.5, 0.86), 'oily', 0.02); m.box((1.0, 1.76), (-0.17, 0.12), (0.86, 0.97), 'oily', 0.014); m.box((1.02, 1.74), (-0.09, 0.09), (0.97, 1.03), 'iron', 0.02); m.box((1.0, 1.74), (-0.125, 0.125), (0.4, 0.5), 'oily', 0.03)
    m.box((0.86, 0.99), (-0.2, 0.2), (0.4, 0.92), 'ochre', 0.03); m.box((0.3, 0.87), (-0.16, 0.16), (0.42, 0.82), 'ochre', 0.04); m.box((-0.2, 0.32), (-0.19, 0.19), (0.4, 0.86), 'oily', 0.05); m.box((-0.27, 0.12), (-0.165, 0.165), (0.86, 0.98), 'rust', 0.03); m.box((1.74, 1.79), (-0.17, 0.17), (0.46, 0.9), 'oily', 0.012)
    for x in np.linspace(1.06, 1.7, 6): bolt(m, (x, 0.12, 0.9), (0, 1, 0), 0.01, 'rust'); bolt(m, (x, -0.17, 0.9), (0, -1, 0), 0.01, 'rust'); bolt(m, (x, 0.15, 0.56), (0, 1, 0)); bolt(m, (x, -0.15, 0.56), (0, -1, 0))
    for y in (-0.19, 0.19):
        for z in (0.46, 0.6, 0.74, 0.88): bolt(m, (0.985, y * 0.95, z), (1, 0, 0), 0.011, 'rust')
    for x in (1.14, 1.38, 1.62): m.box((x - 0.035, x + 0.035), (0.1, 0.21), (0.89, 0.95), 'rust', 0.012); m.tube([(x, -0.03, 1.03), (x + 0.01, -0.05, 1.07), (x + 0.03, -0.12, 1.06), (x + 0.02, -0.2, 0.95), (1.35 + (x - 1.38) * 0.3, -0.24, 0.8)], 0.004, 'chrome', 6)
    m.tube([(1.12, 0.225, 0.92), (1.64, 0.225, 0.92)], 0.034, 'rust', 14); m.tube([(1.38, 0.235, 0.93), (1.38, 0.285, 0.95), (1.38, 0.305, 1.02), (1.378, 0.31, 1.15)], 0.031, 'pipe', 16)
    # the exhaust: a flattened silencer of two pressings welded edge to edge, leaning back and out, and a flap on top
    A, B = V((1.378, 0.31, 1.12)), V((1.304, 0.361, 2.21)); at = lambda z: A.lerp(B, (z - 1.12) / 1.09); ax = (B - A).normalized(); u = (V((1, 0.35, 0)) - ax * ax.dot(V((1, 0.35, 0)))).normalized(); w = ax.cross(u); rows = []
    for z, a, b in ((1.13, 0.034, 0.034), (1.2, 0.036, 0.036), (1.24, 0.044, 0.04), (1.32, 0.058, 0.05), (1.45, 0.068, 0.056), (1.62, 0.071, 0.057), (1.74, 0.064, 0.052), (1.85, 0.05, 0.044), (1.93, 0.04, 0.04), (1.945, 0.036, 0.036)):
        rows.append([tuple(at(z) + u * a * math.cos(t) + w * b * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 33)])
    m.sheet(rows, 'pipe', flip=False)
    for s in (1, -1): m.sheet([[tuple(at(z) + u * s * (a - 0.002)), tuple(at(z) + u * s * (a + 0.011))] for z, a in ((1.24, 0.044), (1.32, 0.058), (1.45, 0.068), (1.62, 0.071), (1.74, 0.064), (1.85, 0.05), (1.93, 0.04))], 'pipe', 0.003)
    m.tube([at(1.93), at(2.05), at(2.21)], 0.0305, 'pipe', 20); m.tube([at(2.19), at(2.215)], 0.034, 'pipe', 20); m.tube([at(1.16), at(1.185)], 0.043, 'iron', 20); h = at(2.215); m.tube([h - u * 0.03, h - u * 0.045 + ax * 0.03], 0.006, 'iron', 8); m.turned([(-0.003, 0.034), (0.003, 0.034), (0.006, 0.02)], h - u * 0.03 + ax * 0.052, (ax * 0.55 - u * 0.8), 'iron', 20); m.tube([h - u * 0.045 + ax * 0.03, h - u * 0.072 + ax * 0.012], 0.009, 'iron', 8)
    # her right side: dynamo, the tall grey filter, injection pump, levers and the pedal shaft
    m.turned([(-0.1, 0.03), (-0.095, 0.056), (0.09, 0.056), (0.098, 0.05), (0.1, 0.02)], (1.62, -0.235, 0.8), (1, 0, 0), 'alloy', 28); m.turned([(0.1, 0.055), (0.106, 0.058), (0.114, 0.045), (0.122, 0.058), (0.128, 0.055)], (1.62, -0.235, 0.8), (1, 0, 0), 'iron', 28); m.beam((1.6, -0.17, 0.72), (1.6, -0.235, 0.75), 0.05, 0.02, 'iron')
    m.turned([(0, 0.05), (0.01, 0.054), (0.19, 0.054), (0.196, 0.058)], (1.98, -0.235, 0.52), (0, 0, 1), 'alloy', 28); m.turned([(0, 0.06), (0.03, 0.06), (0.042, 0.045), (0.046, 0.016), (0.062, 0.016)], (1.98, -0.235, 0.715), (0, 0, 1), 'ochre', 28); m.beam((1.98, -0.17, 0.735), (1.98, -0.23, 0.735), 0.05, 0.03, 'ochre'); m.tube([(1.9, -0.25, 0.5), (1.9, -0.25, 0.74)], 0.012, 'ochre', 10)
    m.box((1.2, 1.5), (-0.27, -0.16), (0.66, 0.8), 'alloy', 0.012); [m.turned([(0, 0.014), (0.05, 0.012), (0.055, 0.008)], (x, -0.225, 0.8), (0, 0, 1), 'iron', 10) for x in (1.27, 1.35, 1.43)]; m.turned([(0, 0.045), (0.06, 0.045), (0.07, 0.03)], (1.5, -0.215, 0.73), (1, 0, 0), 'iron', 20)
    m.turned([(-0.05, 0.05), (0.09, 0.05), (0.1, 0.03)], (1.08, -0.225, 0.62), (1, 0, 0), 'iron', 24); m.turned([(0, 0.045), (0.12, 0.045), (0.13, 0.04), (0.133, 0.02)], (0.93, -0.27, 0.84), (0, 0, 1), 'black', 20); m.turned([(0, 0.02), (0.02, 0.02), (0.024, 0.015)], (0.93, -0.27, 0.97), (0, 0, 1), 'teal', 16)
    # fan, belt and hoses behind the radiator
    m.turned([(0, 0.05), (0.03, 0.05)], (1.83, 0, 0.88), (1, 0, 0), 'iron', 24); [m.slab([(1.875, *(lambda c, s: (c * r - s * q, 0.88 + s * r + c * q))(math.cos(a), math.sin(a))) for r, q in ((0.04, -0.018), (0.175, -0.04), (0.175, 0.04), (0.04, 0.018))], (0.004, 0, 0), 'iron', 0) for a in np.linspace(0, 2 * math.pi, 5)[:-1] + 0.4]; m.turned([(0, 0.075), (0.03, 0.075)], (1.83, 0, 0.56), (1, 0, 0), 'iron', 24)
    m.tube([(1.845, 0.052, 0.88), (1.845, 0.076, 0.56), (1.845, 0.0, 0.485), (1.845, -0.076, 0.56), (1.845, -0.29, 0.78), (1.845, -0.25, 0.85), (1.845, 0.0, 0.932), (1.845, 0.052, 0.88)], 0.007, 'black', 6); m.tube(curve([(1.74, 0.02, 0.98), (1.85, 0.02, 1.08), (2.02, 0.0, 1.12), (2.12, 0.0, 1.14)]), 0.024, 'black', 12); m.tube(curve([(1.74, 0.11, 0.6), (1.9, 0.14, 0.58), (2.12, 0.12, 0.62)]), 0.022, 'black', 12)
    for p in (((1.7, -0.25, 0.86), (1.66, -0.29, 0.95), (1.4, -0.26, 1.0), (1.05, -0.22, 1.02)), ((1.96, -0.23, 0.78), (1.85, -0.28, 0.9), (1.6, -0.27, 0.97), (1.44, -0.24, 0.86)), ((1.56, -0.29, 0.8), (1.5, -0.3, 0.6), (1.3, -0.24, 0.52), (1.1, -0.2, 0.6))): m.tube(curve(p), 0.006, 'black', 6)
    # the bolster, the front axle with its clamps, the pins and arms
    m.box((1.76, 2.16), (-0.11, 0.11), (0.52, 0.64), 'oily', 0.02); [m.beam((1.7, q * 0.16, 0.6), (2.16, q * 0.17, 0.62), 0.025, 0.08, 'oily') for q in (1, -1)]; m.box((1.83, 2.01), (-0.07, 0.07), (0.4, 0.52), 'oily', 0.02); z = 0.515
    m.tube([(BASE, -0.42, z), (BASE, 0.42, z)], 0.04, 'rustochre', 20); [m.tube([(BASE, q * 0.3, z), (BASE, q * 0.545, z - 0.01)], 0.032, 'rust', 18) for q in (1, -1)]
    for q in (1, -1):
        for y in (0.285, 0.405):
            m.box((BASE - 0.055, BASE + 0.055), sorted((q * (y - 0.012), q * (y + 0.012))), (z - 0.05, z + 0.05), 'rust', 0.008)
            for x in (-0.042, 0.042): m.tube([(BASE + x, q * y, z - 0.075), (BASE + x, q * y, z + 0.085)], 0.008, 'rust', 8); bolt(m, (BASE + x, q * y, z + 0.05), (0, 0, 1), 0.016, 'rust', 0.016); bolt(m, (BASE + x, q * y, z - 0.05), (0, 0, -1), 0.016, 'rust', 0.016)
        m.tube([(BASE, q * 0.545, 0.33), (BASE, q * 0.547, 0.67)], 0.03, 'rust', 18); m.tube([(BASE, q * 0.545, z - 0.075), (BASE, q * 0.546, z + 0.07)], 0.043, 'oily', 20); m.box((BASE - 0.045, BASE + 0.045), sorted((q * 0.5, q * 0.6)), (0.29, 0.41), 'oily', 0.02); m.tube([(BASE, q * 0.52, FHUB), (BASE, q * 0.62, FHUB)], 0.028, 'oily', 14)
        m.beam((BASE, q * 0.548, 0.69), (BASE - 0.15, q * 0.49, 0.7), 0.05, 0.022, 'rust'); m.turned([(-0.018, 0.034), (0.02, 0.034), (0.026, 0.024)], (BASE, q * 0.548, 0.69), (0, 0, 1), 'rust', 18); m.turned([(-0.03, 0.016), (0.03, 0.02), (0.036, 0.01)], (BASE - 0.15, q * 0.49, 0.7), (0, 0, 1), 'iron', 12)
        m.tube([(BASE - 0.15, q * 0.49, 0.665), (1.02, q * 0.27, 0.62)], 0.012, 'rust', 10); m.turned([(0, 0.05), (0.04, 0.045), (0.05, 0.02)], (1.0, q * 0.18, 0.62), (0, q, 0), 'iron', 20); m.beam((1.0, q * 0.235, 0.62), (1.02, q * 0.25, 0.5), 0.02, 0.04, 'rust')
        # lamps on their straps
        c = V((2.03, q * 0.39, 1.053)); m.turned([(-0.085, 0.012), (-0.08, 0.035), (-0.06, 0.058), (-0.03, 0.074), (0.0, 0.082), (0.012, 0.085), (0.016, 0.082), (0.014, 0.076)], c, (1, 0, 0), 'black', 36); m.turned([(0.011, 0.077), (0.018, 0.065), (0.023, 0.035), (0.024, 0.002)], c, (1, 0, 0), 'lens', 32); m.tube([c + V((-0.05, -q * 0.03, 0)), (1.99, q * 0.268, 1.052)], 0.011, 'rust', 10); bolt(m, (1.99, q * 0.262, 1.052), (0, q, 0), 0.016, 'rust', 0.02)
        m.beam((1.985, q * 0.278, 1.06), (2.07, q * 0.215, 0.62), 0.006, 0.03, 'rustochre', up=(1, 0, 0))
        # behind: trumpets, brake drums, foot boards, lift arms and links
        m.turned([(0.17, 0.15), (0.2, 0.15), (0.21, 0.11), (0.42, 0.085), (0.5, 0.09), (0.505, 0.12), (0.54, 0.12), (0.6, 0.07), (0.66, 0.07)], (0, 0, HUB), (0, q, 0), 'oily', 28); [bolt(m, (0.13 * math.cos(a), q * 0.2, HUB + 0.13 * math.sin(a)), (0, q, 0), 0.012, 'rust') for a in np.linspace(0, 6.28, 9)[:-1]]
        m.box((0.55, 0.95), sorted((q * 0.2, q * 0.42)), (0.44, 0.45), 'rust', 0.003); m.beam((0.75, q * 0.1, 0.43), (0.75, q * 0.4, 0.43), 0.04, 0.02, 'rust')
        m.beam((-0.1, q * 0.2, 0.93), (-0.36, q * 0.25, 0.86), 0.025, 0.06, 'rust'); m.tube([(-0.36, q * 0.26, 0.86), (-0.42, q * 0.3, 0.46)], 0.012, 'rust', 10); m.beam((-0.02, q * 0.23, 0.42), (-0.68, q * 0.33, 0.44), 0.018, 0.05, 'rust'); m.turned([(-0.02, 0.034), (0.02, 0.034)], (-0.7, q * 0.333, 0.44), (0, 1, 0), 'rust', 18)
    m.tube([(-0.1, -0.24, 0.93), (-0.1, 0.24, 0.93)], 0.03, 'rust', 16); m.box((-0.42, -0.18), (-0.05, 0.05), (0.33, 0.36), 'rust', 0.006); m.tube([(-0.38, 0, 0.3), (-0.38, 0, 0.42)], 0.013, 'rust', 10); m.turned([(0, 0.075), (0.02, 0.075), (0.03, 0.05), (0.1, 0.019), (0.12, 0.019)], (-0.2, 0, 0.6), (-1, 0, 0), 'oily', 24); m.box((-0.34, -0.26), (-0.05, 0.05), (0.87, 0.95), 'rust', 0.012); m.tube([(-0.32, 0, 0.92), (-0.5, 0, 0.88), (-0.62, 0.02, 0.8)], 0.018, 'rust', 12)
    # pedals, gear sticks, the lever quadrant on her right
    for y, x in ((-0.24, 0.92), (-0.33, 0.9), (0.27, 0.92)): m.tube(curve([(0.72, y * 0.8, 0.58), (0.84, y, 0.66), (x + 0.01, y, 0.8)]), 0.012, 'rust', 8); m.box((x - 0.015, x + 0.03), (y - 0.035, y + 0.035), (0.795, 0.81), 'iron', 0.004)
    for a, b, c in (((0.5, 0.02, 0.82), (0.45, 0.05, 1.0), (0.36, 0.09, 1.1)), ((0.42, -0.06, 0.82), (0.4, -0.1, 0.95), (0.33, -0.13, 1.02))): m.tube(curve([a, b, c]), 0.008, 'iron', 8); m.turned([(-0.012, 0.012), (0, 0.018), (0.016, 0.012)], c, V(c) - V(b), 'black', 12)
    m.box((0.12, 0.2), (-0.29, -0.27), (0.75, 1.04), 'rust', 0.004); m.tube([(0.16, -0.28, 0.98 + 0.0), (0.2, -0.29, 1.03)], 0.05, 'rust', 16); [m.tube(curve(p), 0.008, 'iron', 8) for p in (((0.18, -0.3, 1.0), (0.26, -0.31, 1.08), (0.3, -0.32, 1.12)), ((0.16, -0.3, 0.96), (0.28, -0.32, 0.94), (0.31, -0.33, 0.88)))]

def cab(m):  # the wheel, its lever, and the pan seat
    c, n = V((0.678, 0, 1.445)), V((-0.42, 0, 0.91)).normalized(); u = V((0, 1, 0)); w = n.cross(u); m.tube([c + (u * math.cos(a) + w * math.sin(a)) * 0.212 for a in np.linspace(0, 2 * math.pi, 73)], 0.0135, 'grey', 12, ends=False)
    hub = c - n * 0.055; m.turned([(-0.05, 0.026), (-0.02, 0.042), (0.012, 0.042), (0.024, 0.03), (0.028, 0.004)], hub, n, 'grey', 24)
    for k in range(3): a = math.pi / 2 + k * 2 * math.pi / 3 + math.pi; d = u * math.cos(a) + w * math.sin(a); m.sheet([[tuple(hub.lerp(c, t ** 1.6) + d * (0.03 + 0.178 * t) + d.cross(n) * (0.017 - 0.007 * t) * math.cos(q) + n * 0.008 * math.sin(q)) for q in np.linspace(0, 2 * math.pi, 13)] for t in np.linspace(0, 1, 9)], 'grey')
    m.tube([hub - n * 0.04, hub - n * 0.3], 0.024, 'iron', 16); m.tube(curve([hub - n * 0.075, hub - n * 0.07 + V((-0.03, -0.06, 0)), hub + V((-0.12, -0.22, -0.02))]), 0.0085, 'iron', 8); m.turned([(-0.02, 0.012), (-0.008, 0.02), (0.008, 0.02), (0.02, 0.012)], hub + V((-0.125, -0.228, -0.018)), (-0.4, -0.8, 0), 'black', 16)
    def pan(s, t):  # s across, t from the front lip (0) up the back (1)
        half = 0.232 * (1 - 0.35 * max(0, (t - 0.62) / 0.38) ** 2.2) * (0.86 + 0.14 * min(1, t / 0.2)); y = s * half; x = 0.36 - 0.5 * t - 0.03 * t * t + 0.075 * abs(s) ** 2.4 * t ** 1.5; z = 1.055 + 0.315 * max(0, (t - 0.36) / 0.64) ** 1.55 + 0.085 * abs(s) ** 2.3 * math.sin(min(1, t * 1.1) * math.pi) ** 0.7 + 0.018 * max(0, 0.16 - t) / 0.16 * -1; return (x, y, z)
    bm = bmesh.new(); S, T = np.linspace(-1, 1, 33), np.linspace(0, 1, 37); v = [[bm.verts.new(pan(s, t)) for s in S] for t in T]; [bm.faces.new((v[i][j], v[i][j + 1], v[i + 1][j + 1], v[i + 1][j])) for i in range(36) for j in range(32)]; bm.normal_update()
    if sum(f.normal.z for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.normal_update()
    bmesh.ops.solidify(bm, geom=list(bm.faces), thickness=0.004); holes = [prism([V((0, p.y, p.z)) for p in ring((0, y, z), (1, 0, 0), 0.009, 14)[:-1]], (-0.5, 0, 0), (0.2, 0, 0)) for y, z in ((-0.045, 1.285), (0.045, 1.285), (0.0, 1.315), (-0.045, 1.24))]; cut(m, bm, holes, 'seat')
    edge = [pan(s, 1) for s in S] + [pan(1, t) for t in T[::-1]] + [pan(s, 0) for s in S[::-1]] + [pan(-1, t) for t in T]; m.tube(edge, 0.005, 'seat', 8)
    m.beam((0.14, 0, 1.035), (-0.02, 0, 0.985), 0.06, 0.012, 'iron'); m.beam((0.12, 0, 1.04), (0.3, 0, 0.84), 0.06, 0.012, 'iron'); m.box((-0.1, -0.02), (-0.04, 0.04), (0.97, 1.0), 'iron', 0.006)

def ropes(m):
    rnd = np.random.RandomState(4); top = 1.352
    for k in range(6):  # turns of old white rope hung over the join of the bonnet and the tank
        x = 0.86 + k * 0.028 + rnd.uniform(-0.006, 0.006); t = 0.6 + k * 0.066; e = rnd.uniform(-0.03, 0.03, 4); lo = 0.93 - 0.02 * k + e[0]; hi = top + 0.026 + (0.03 if k in (1, 3, 4) else 0)
        laid(m, [(x + 0.05, 0.315, lo - 0.05), (x + 0.03 + e[1], 0.315, 1.06), ((x * 2 + t) / 3, 0.292, 1.23), ((x + t) / 2, 0.2, hi - 0.012), (t + e[2], 0.0, hi + 0.02), ((x + t) / 2, -0.2, hi - 0.008), ((x * 2 + t) / 3, -0.29, 1.24), (x + 0.03 + e[3], -0.315, 1.06), (x + 0.04, -0.31, lo)], 0.0155, 'rope')
    for q in (1, -1): laid(m, [(0.88, q * 0.32, 0.885), (0.92, q * 0.335, 0.86), (1.0, q * 0.33, 0.85), (1.08, q * 0.325, 0.88), (1.12, q * 0.31, 0.92)], 0.0155, 'rope'); laid(m, [(0.9, q * 0.345, 0.9), (0.97, q * 0.355, 0.875), (1.06, q * 0.345, 0.895)], 0.0155, 'rope')
    z = 1.0  # a hank of green on the lift housing
    for k in range(4): y = -0.12 + k * 0.03; laid(m, [(-0.02, y + 0.02, z + 0.02), (-0.1, y, z + 0.055 + 0.01 * (k % 2)), (-0.2, y + 0.03, z + 0.03), (-0.29, y + 0.05, z - 0.0), (-0.33, y + 0.07, z - 0.05)], 0.0115, 'green')
    laid(m, [(-0.08, 0.06, z + 0.02), (-0.1, 0.04, z + 0.085), (-0.12, -0.05, z + 0.1), (-0.13, -0.14, z + 0.06), (-0.12, -0.15, z), (-0.1, -0.08, z + 0.01), (-0.07, 0.02, z + 0.07), (-0.02, 0.12, z + 0.05), (0.02, 0.2, z - 0.03), (0.04, 0.22, z - 0.1)], 0.0115, 'green')

def paint(p):  # red gone to pink and brown: algae and grime on what faces the sky, lichen in gold on the nose
    up = p.up(); x, z = p.sep[0], p.sep[2]; base = p.mix(p.ramp(p.noise(3, 6, 0.65), 0.35, 0.7), (0.42, 0.012, 0.018), (0.3, 0.028, 0.025)); fresh = p.ramp(p.noise(7, 8, 0.72, shift=2), 0.5, 0.62); base = p.mix(p.m('MULTIPLY', fresh, 0.8), base, (0.56, 0.008, 0.018))
    dull = p.ramp(p.m('ADD', p.m('MULTIPLY', p.noise(4, 8, 0.7, shift=7), 0.9), p.m('MULTIPLY', p.ramp(up, 0.05, 0.85), 0.55)), 0.56, 0.95); c = p.mix(dull, base, p.mix(p.noise(9, 7, 0.7), (0.2, 0.12, 0.05), (0.27, 0.13, 0.085))); low = p.m('MULTIPLY', p.ramp(z, 0.76, 0.66), p.ramp(p.noise(10, 8, 0.75, shift=4), 0.52, 0.56)); c = p.mix(low, c, (0.17, 0.085, 0.045))
    run = p.m('MULTIPLY', p.ramp(p.noise(16, 5, 0.65, (1, 1, 0.08)), 0.55, 0.8), 0.45); c = p.mix(run, c, (0.13, 0.055, 0.03)); c = p.mix(p.m('MULTIPLY', p.nook(0.03), 0.7), c, (0.06, 0.025, 0.015))
    chalk = p.ramp(p.noise(70, 3, 0.7, shift=9), 0.72, 0.76); c = p.mix(p.m('MULTIPLY', chalk, 0.7), c, (0.5, 0.42, 0.36)); r = p.lerp(dull, 0.34, 0.78); c, r, mt, h = p.worn(c, r, p.m('MULTIPLY', dull, 0.0003), (0.13, 0.055, 0.028), 0.85, 0.1, 0.42)
    near = p.m('MULTIPLY', p.ramp(x, 2.0, 2.28), p.m('MULTIPLY', p.ramp(z, 1.09, 1.19), p.ramp(p.m('ADD', up, p.m('MULTIPLY', p.noise(6), 0.7)), 0.45, 0.95))); li = p.ramp(p.m('ADD', p.noise(26, 9, 0.75, shift=1), p.m('MULTIPLY', near, 0.25)), 0.73, 0.76); li = p.m('MULTIPLY', li, p.ramp(near, 0.05, 0.3)); g = p.noise(90, 5, 0.7)
    return p.mix(li, c, p.mix(g, (0.42, 0.23, 0.01), (0.62, 0.42, 0.04))), p.lerp(li, r, 0.95), p.m('MULTIPLY', mt, p.m('SUBTRACT', 1.0, li)), p.m('ADD', h, p.m('MULTIPLY', li, p.m('ADD', 0.0012, p.m('MULTIPLY', g, 0.0016))))
def oily(p):
    c, r = p.mix(p.ramp(p.noise(8, 8, 0.7), 0.4, 0.7), (0.035, 0.026, 0.018), (0.13, 0.075, 0.035)), p.lerp(p.noise(6, 6), 0.42, 0.85); return p.mix(p.m('MULTIPLY', p.ramp(p.up(), 0.5, 1.0), p.noise(5)), c, (0.2, 0.15, 0.09)), r, 0.0, p.m('MULTIPLY', p.noise(60, 5, 0.7), 0.0012)
def ochre(p): q = oily(p); f = p.ramp(p.noise(6, 8, 0.72, shift=3), 0.45, 0.6); return p.mix(f, (0.3, 0.2, 0.06), q[0]), p.lerp(f, 0.6, q[1]), 0.0, q[3]
def rustochre(p): q, o = L.rust(p), ochre(p); f = p.ramp(p.noise(5, 7, 0.7, shift=8), 0.42, 0.58); return p.mix(f, q[0], o[0]), 0.8, 0.05, q[3]
def wheelwhite(p):  # cream outside; the side towards the engine has gone to rust
    q, o = L.rust(p), L.gloss((0.5, 0.5, 0.46), 0.3, 0.1, 0.45, (0.2, 0.08, 0.03), 0.45)(p); f = p.m('MULTIPLY', p.ramp(p.m('ADD', p.m('ABSOLUTE', p.sep[1]), p.m('MULTIPLY', p.noise(20, 6, 0.7), 0.02)), 0.655, 0.65), 0.96); return p.mix(f, o[0], p.tint(q[0], 1.0, 1.25)), p.lerp(f, o[1], 0.85), 0.0, q[3]
def iron(p): q = L.rust(p); f = p.ramp(p.noise(12, 7, 0.7), 0.4, 0.62); return p.mix(f, (0.05, 0.045, 0.04), q[0]), p.lerp(f, 0.5, 0.85), 0.2, p.m('MULTIPLY', q[3], 0.4)
def pipe(p): q = L.rust(p); f = p.ramp(p.noise(6, 8, 0.7, (1, 1, 0.35)), 0.4, 0.66); return p.mix(f, (0.05, 0.022, 0.018), p.tint(q[0], 0.9, 0.62)), 0.72, 0.15, p.m('MULTIPLY', q[3], 0.35)
def alloy(p): return p.mix(L.grime(p, 0.8), p.mix(p.noise(9, 7), (0.3, 0.3, 0.27), (0.45, 0.45, 0.42)), (0.05, 0.04, 0.03)), 0.55, 0.5, p.m('MULTIPLY', p.noise(80, 4), 0.0004)
def expanded(p): q = L.rust(p); f = p.ramp(p.noise(14, 5, 0.7), 0.4, 0.6); return p.mix(f, p.tint(q[0], 1.0, 0.9), (0.22, 0.03, 0.02)), 0.8, 0.1, 0.0
def fins(p): return p.mix(p.ramp(p.m('PINGPONG', p.sep[2], 0.004), 0.0015, 0.0025), (0.006, 0.005, 0.005), (0.035, 0.025, 0.018)), 0.7, 0.2, p.m('MULTIPLY', p.ramp(p.m('PINGPONG', p.sep[2], 0.004), 0.0015, 0.0025), 0.001)
def lens(p): return p.mix(p.ramp(p.noise(9, 7, 0.7), 0.35, 0.75), (0.1, 0.105, 0.105), (0.36, 0.36, 0.33)), p.lerp(p.noise(7, 6), 0.05, 0.3), 0.0, p.m('MULTIPLY', p.m('PINGPONG', p.sep[1], 0.006), 0.1)
def manila(p): return p.mix(p.noise(30, 6, 0.7), (0.3, 0.2, 0.09), (0.62, 0.47, 0.27)), 0.95, 0.0, p.m('MULTIPLY', p.noise(420, 3), 0.0012)
def seat(p): return p.worn(p.mix(p.ramp(p.noise(4, 6), 0.4, 0.75), (0.012, 0.018, 0.03), (0.05, 0.055, 0.06)), p.lerp(p.noise(5), 0.25, 0.55), 0.0, (0.14, 0.06, 0.03), much=0.4)
def tyre(p):  # farm rubber: grey where the sun has had it, sand and salt in its corners
    q = L.rubber(p); s = p.m('MULTIPLY', p.ramp(p.m('ADD', p.nook(0.04), p.m('MULTIPLY', p.noise(18, 7, 0.75), 0.8)), 0.62, 1.0), 0.7); return p.mix(s, p.mix(0.35, q[0], (0.05, 0.052, 0.055)), (0.42, 0.37, 0.28)), p.lerp(s, 0.68, 0.95), 0.0, p.m('MULTIPLY', p.noise(90, 4), 0.0006)

def zetor():  # her front wheels are turned a little, as they stood in the dunes
    m = Model('zetor'); [rear(m, q) for q in (1, -1)]; front(m, 1, math.radians(-12)); front(m, -1, math.radians(-12)); grille(m); tank(m); works(m); cab(m); ropes(m)
    return m.done({'red': paint, 'strip': paint, 'rubber': tyre, 'wheelred': L.gloss((0.42, 0.014, 0.018), 0.3, 0.12, 0.35, (0.12, 0.05, 0.03), 0.35), 'wheelwhite': wheelwhite, 'rust': L.rust, 'rustochre': rustochre, 'iron': iron, 'oily': oily, 'ochre': ochre, 'pipe': pipe, 'alloy': alloy,
        'mesh': expanded, 'fins': fins, 'lens': lens, 'dial': L.pane, 'chrome': L.steel, 'black': L.black, 'grey': L.gloss((0.5, 0.51, 0.5), 0.2, 0.2, 0.2, (0.12, 0.1, 0.08), 0.4), 'seat': seat, 'teal': L.inside((0.05, 0.3, 0.3)), 'rope': manila, 'green': lambda p: (p.mix(p.noise(25, 5), (0.06, 0.24, 0.17), (0.2, 0.42, 0.33)), 0.9, 0.0, p.m('MULTIPLY', p.noise(420, 3), 0.001))})

def shot(o, path, c, size, k=0.5):  # a pose from solving the photographs: eye, to, log of the lens in pixels, middle of the picture, roll
    picture(o, path, tuple(c[:3]), tuple(c[3:6]), 50, 8, 8, 1); sc = bpy.context.scene; w, h = size; cam = sc.camera; cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36; cam.data.lens = math.exp(c[6]) / w * 36; cam.data.shift_x = -(c[7] - w / 2) / w; cam.data.shift_y = (c[8] - h / 2) / w
    cam.rotation_euler = ((V(c[3:6]) - V(c[:3])).to_track_quat('-Z', 'Y').to_matrix() @ Matrix.Rotation(c[9], 3, 'Z')).to_euler(); sc.render.resolution_x, sc.render.resolution_y = int(w * k), int(h * k); sc.cycles.samples = 16; bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = globals()[name](); print(name, sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles')
        if 'look' in sys.argv:
            os.makedirs('/tmp/s', exist_ok=True); W, H = 900, 640
            if os.environ.get('POSES'):  # from where the photographs were taken
                D = np.load(os.environ['POSES'])
                for i in map(int, os.environ.get('ONLY', '0,1,2').split(',')): shot(o, f'/tmp/s/{name}p{i}.png', D['C'][i], D['size'][i]); 
                continue
            for i, (e, t, f) in enumerate((((4.6, -1.4, 1.35), (1.1, 0, 0.8), 45), ((-3.42, 2.67, 1.7), (0.9, 0.3, 0.9), 45), ((1.0, 4.4, 1.3), (1.0, 0, 0.95), 45), ((1.0, -4.4, 1.3), (1.0, 0, 0.95), 45))): picture(o, f'/tmp/s/{name}{i}.png', e, t, f, W, H, 12)
        else: bake(o, int(os.environ.get('SIZE', 4096)))
