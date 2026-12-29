# The dead grey Ferguson beside the path of St Martin's campsite: a tractor of the TE20 family, more rust than paint, a coil of rope behind her seat.
# Solved from two photographs together, with the makers' sizes; what they do not show follows other tractors of the kind (docs/tractors.md).
# x runs forward from the rear axle, y to her left, the ground is 0. A bake: SCANS=folder python fergie.py fergie
from tractor import *
from ford import lay, traced
from shapely.geometry import LineString
from shapely.ops import unary_union

RAX, RY, FAX, FY = 0.63, 0.64, 1.778, 0.60
def inter(x, xs, ys): return float(np.interp(x, xs, ys))
def crease(x): return 1.099 - 0.0425 * (x - 0.926)  # the line along her bonnet where the lid shuts
def crown_(x): return inter(x, [0.9, 1.0, 1.23, 1.52, 1.8, 2.06], [1.272, 1.277, 1.283, 1.272, 1.25, 1.222])

def bars(m, R, w, rim, crown, tall, n=16):  # a farm tyre, the bars bent at the shoulder and run down the wall
    spun(m, carcass(R - tall, w, rim, crown), 'rubber', 80); top = R - tall; h2 = w / 2
    for side in (1, -1):
        for k in range(n):
            a0 = (k + (0.5 if side < 0 else 0)) * 2 * math.pi / n; line = []
            for q in (-0.03, 0.15, 0.35, 0.55, 0.75, 0.9, 1.0): line.append((a0 + 0.25 * max(0, q), (R - 0.016 * max(0, q) ** 2, side * q * (h2 + 0.002)), (top - 0.012 - 0.07 * max(0, q) ** 3, side * q * h2 * 0.86), 0.018 + 0.003 * max(0, q)))
            line += [(a0 + 0.285, (R - 0.048, side * (h2 + 0.012)), (R - 0.09, side * h2 * 0.9), 0.0185), (a0 + 0.335, (R - 0.1, side * (h2 + 0.012)), (R - 0.12, side * h2 * 0.9), 0.0145), (a0 + 0.37, (R - 0.148, side * (h2 + 0.006)), (R - 0.155, side * h2 * 0.92), 0.009)]; F, H = [], []; bm = bmesh.new()
            for a, (ru, yu), (rd, yd), q in line: F.append([bm.verts.new(polar(b, rd, yd)) for b in (a - q * 1.4 / R, a + q * 1.4 / R)]); H.append([bm.verts.new(polar(b, ru, yu)) for b in (a - q / R, a + q / R)])
            for i in range(len(line) - 1):
                bm.faces.new((H[i][0], H[i][1], H[i + 1][1], H[i + 1][0])); bm.faces.new((F[i][0], H[i][0], H[i + 1][0], F[i + 1][0])); bm.faces.new((F[i][1], H[i][1], H[i + 1][1], F[i + 1][1]))
            for i in (0, -1): bm.faces.new((F[i][0], F[i][1], H[i][1], H[i][0]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, 'rubber', smooth=False)
            a = a0 + 0.35 + math.pi / n; c = [V(polar(a + da, R - 0.118 + dr, side * h2 * 0.99)) for da, dr in ((-0.026, 0), (0, 0.02), (0.026, 0), (0, -0.02))]; tip = V(polar(a, R - 0.118, side * (h2 + 0.009))); bm = bmesh.new(); v = [bm.verts.new(p) for p in c]; t = bm.verts.new(tip); [bm.faces.new((v[i], v[(i + 1) % 4], t)) for i in range(4)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
            if sum(f.normal.y * side for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
            m.take(bm, 'rubber')
def back(m, o, at=(RY, RAX), R=0.63, w=0.275, bolts='rust', drum='dark'):  # a rear wheel on a 28 in rim: a dished centre held to the rim by six lugs
    m.at = place((0, o * at[0], at[1])); bars(m, R, w, 0.362, 0.03, 0.036)
    e = w / 2 * 0.84; spun(m, [(-e - 0.006, 0.386), (-e - 0.014, 0.379), (-e - 0.006, 0.358), (-e * 0.72, 0.35), (-e * 0.34, 0.33), (e * 0.34, 0.33), (e * 0.72, 0.35), (e + 0.006, 0.358), (e + 0.014, 0.379), (e + 0.006, 0.386), (e, 0.38), (e * 0.74, 0.357), (e * 0.34, 0.337), (-e * 0.34, 0.337), (-e * 0.74, 0.357), (-e, 0.38)], 'rim', 80)
    star = np.linspace(0, 2 * math.pi, 97); edge = lambda a: 0.274 + 0.03 * max(0, math.cos(3 * (a - 0.35)) ** 2 - 0.72) / 0.28
    dish = [(1.0, 0.0), (0.985, 0.022), (0.93, 0.06), (0.84, 0.092), (0.72, 0.116), (0.6, 0.126), (0.53, 0.126), (0.485, 0.122), (0.46, 0.112), (0.445, 0.1), (0.0, 0.1)]
    m.sheet([[(math.cos(a) * r, o * y, math.sin(a) * r) for a in star for r in [q * (0.274 + (edge(a) - 0.274) * max(0, (q - 0.9) / 0.1))]] for q, y in dish], 'dish', 0.008, flip=o > 0)
    for k in range(6):  # the lugs from rim to centre, each with its bolt
        a = 0.35 + k * math.pi / 3; d = V((math.cos(a), 0, math.sin(a))); m.beam(d * 0.27 + V((0, o * 0.012, 0)), d * 0.336 + V((0, o * 0.012, 0)), 0.06, 0.014, 'rim', up=(0, 1, 0)); bolt(m, d * 0.306 + V((0, o * 0.02, 0)), (0, o, 0), 0.015, bolts, 0.03); m.turned([(0.03, 0.009), (0.05, 0.009), (0.052, 0.006)], d * 0.306 + V((0, o * 0.02, 0)), (0, o, 0), bolts, 10)
    for k in range(8): a = k * math.pi / 4 + 0.2; bolt(m, (math.cos(a) * 0.1016, o * 0.1, math.sin(a) * 0.1016), (0, o, 0), 0.0155, bolts, 0.017); m.turned([(0.017, 0.008), (0.025, 0.008), (0.027, 0.005)], (math.cos(a) * 0.1016, o * 0.1, math.sin(a) * 0.1016), (0, o, 0), bolts, 10)
    m.turned([(0.0, 0.07), (0.006, 0.07), (0.009, 0.064), (0.004, 0.058), (0.004, 0.04), (0.012, 0.03), (0.014, 0.004)], (0, o * 0.1, 0), (0, o, 0), bolts, 32)
    m.turned([(-0.16, 0.08), (-0.155, 0.185), (-0.05, 0.19), (-0.04, 0.17), (0.0, 0.12)], (0, 0, 0), (0, o, 0), drum, 36); m.at = Matrix()

def fore(m, o, steer):  # a front wheel: a narrow 4.00-19 with three deep ribs, the middle one proud
    R, w = 0.345, 0.122; m.at = place((FAX, o * FY, 0.385), steer, -o * 0.03); rim = 0.252; p = carcass(R - 0.026, w, rim, 0.012); mid = [(-0.06, 0.312), (-0.056, 0.326), (-0.05, 0.331), (-0.033, 0.334), (-0.028, 0.329), (-0.022, 0.314), (-0.015, 0.315), (-0.011, 0.339), (-0.007, 0.345), (0.007, 0.345), (0.011, 0.339), (0.015, 0.315), (0.022, 0.314), (0.028, 0.329), (0.033, 0.334), (0.05, 0.331), (0.056, 0.326), (0.06, 0.312)]
    spun(m, p[:5] + mid + p[10:], 'rubber', 80); h = 0.044
    spun(m, [(-h - 0.006, 0.264), (-h - 0.012, 0.259), (-h, 0.243), (-h * 0.4, 0.222), (h * 0.4, 0.222), (h, 0.243), (h + 0.012, 0.259), (h + 0.006, 0.264), (h, 0.26), (h * 0.8, 0.246), (h * 0.3, 0.228), (-h * 0.3, 0.228), (-h * 0.8, 0.246), (-h, 0.26)], 'tanrim', 72)
    edge = lambda a: 0.224 - 0.034 * max(0, math.cos(4 * a)) ** 2; star = np.linspace(0, 2 * math.pi, 97)
    m.sheet([[(math.cos(a) * r, o * y, math.sin(a) * r) for a in star for r in [q * (0.224 + (edge(a) - 0.224) * max(0, (q - 0.86) / 0.14))]] for q, y in ((1, -0.004), (0.94, 0.006), (0.86, 0.018), (0.76, 0.03), (0.62, 0.04), (0.46, 0.042), (0.4, 0.034), (0.0, 0.034))], 'disc', 0.006, flip=o > 0)
    for k in range(6): a = k * math.pi / 3 + 0.3; bolt(m, (math.cos(a) * 0.07, o * 0.034, math.sin(a) * 0.07), (0, o, 0), 0.012, 'rust', 0.014)
    m.turned([(0.03, 0.045), (0.06, 0.043), (0.075, 0.034), (0.08, 0.026), (0.092, 0.024), (0.094, 0.004)], (0, 0, 0), (0, o, 0), 'rust', 24); m.turned([(-0.11, 0.03), (-0.1, 0.052), (-0.03, 0.06), (0.03, 0.06)], (0, 0, 0), (0, o, 0), 'oily', 24); m.at = Matrix()

def bonnet(m):
    HALF, N = 0.2555, 48; T = np.linspace(-math.pi / 2, math.pi / 2, N + 1); xs = [0.9, 0.904, 0.915] + list(np.linspace(0.94, 2.035, 40)); rows = []
    def sec(x, dx=0.0, drop=0.0, tuck=0.0):
        n = inter(x, [0.9, 1.3, 2.05], [2.05, 2.3, 3.3]); z0, H = crease(x), crown_(x) - crease(x) - drop; line = []
        for t in T:
            h = max(0.0, math.cos(t)) ** (2 / n); y = (HALF - tuck) * math.copysign(abs(math.sin(t)) ** (2 / n), math.sin(t)); lean = 0.1 * h ** 1.4 * max(0, 1 - (x - 0.9) / 0.4); line.append((x + lean + dx, -y, z0 + H * h + 0.0035 * max(0, 1 - abs(y) / 0.012)))
        return line
    for x in xs: rows.append(sec(x))
    for p in np.linspace(0.2, math.pi / 2, 7): rows.append(sec(2.035, 0.05 * math.sin(p), 0.045 * (1 - math.cos(p)), 0.03 * (1 - math.cos(p))))
    nose = lambda y: 0.026 * (1 - min(1, abs(y) / 0.225)); last = rows[-1]; z0 = crease(2.035) - 0.002
    for u in (0.12, 0.35, 0.65, 1.0): rows.append([(x + nose(y) * min(1, u * 2.5), y, z + (z0 - 0.03 - z) * u) for x, y, z in last])
    m.sheet(rows, 'paint', 0.003, flip=False)
    m.sheet([[(x + 0.012 * k, y * (1 - 0.02 * k), z - 0.004 * k) for x, y, z in rows[0]] for k in (0, 1)], 'paint', 0.004)  # the hem she closes on
    # the sides below the lid, arched over the front axle, and the front they turn into
    arch = [(0.892, 1.052), (1.05, 1.043), (1.2, 1.034), (1.35, 1.026), (1.5, 1.012), (1.6, 0.993), (1.68, 0.968), (1.745, 0.932), (1.81, 0.878), (1.862, 0.815), (1.9, 0.74), (1.922, 0.65), (1.93, 0.56), (1.936, 0.49), (1.95, 0.458), (1.98, 0.446), (2.036, 0.462)]
    for q in (1, -1):
        up = [(x, crease(x) - 0.004) for x in np.linspace(2.036, 0.925, 14)]; m.slab([(x, q * HALF, z) for x, z in arch + up], (0, -q * 0.003, 0), 'paint', 0.0008)
        m.tube([(x, q * (HALF - 0.004), z) for x, z in arch], 0.005, 'paint', 8); m.tube([(x, q * (HALF + 0.0005), crease(x) - 0.002) for x in np.linspace(0.925, 2.036, 30)], 0.0032, 'dark', 6)
        ang = np.linspace(0, math.pi / 2, 7); m.sheet([[(2.036 + 0.036 * math.sin(a), q * (HALF - 0.036 + 0.036 * math.cos(a)), z) for a in ang] for z in np.linspace(0.462, crease(2.036), 14)], 'paint', 0.003, flip=q > 0)
        fx = lambda y: 2.072 + nose(y); m.slab([(fx(0.218), q * 0.221, 0.462), (fx(0.19), q * 0.19, 0.458), (fx(0.19), q * 0.19, 1.03), (fx(0.218), q * 0.221, 1.03)], (-0.003, 0, 0), 'paint', 0.0008)
        m.slab([(fx(0.19), q * 0.19, 0.458), (fx(0.036), q * 0.036, 0.448), (fx(0.036), q * 0.036, 0.604), (fx(0.19), q * 0.19, 0.612)], (-0.003, 0, 0), 'paint', 0.0008)
        for k in range(25):  # the louvres, each sloped to shed rain
            z = 0.628 + k * 0.0158; a, b = 0.036, 0.19; bent = 0.004 * math.sin(k * 7.3) if k in (6, 7, 17) else 0; m.sheet([[(fx(y) - 0.004 - d, q * y, z + e + bent * math.sin((y - a) / (b - a) * math.pi)) for y in np.linspace(a, b, 5)] for d, e in ((0.012, 0.0085), (0.004, 0.003), (0.0, -0.001), (0.002, -0.004))], 'bars', 0.0012, flip=q < 0)
        for y in (0.19, 0.036): m.box(sorted((fx(y) - 0.02, fx(y))), sorted((q * (y - 0.002), q * (y + 0.002))), (0.6, 1.03), 'paint', 0.0008)
    mid = [(2.1, -0.036), (2.112, -0.014), (2.115, 0), (2.112, 0.014), (2.1, 0.036)]; hole = lambda z: max(0, 0.017 ** 2 - (z - 0.592) ** 2) ** 0.5
    m.sheet([[(x - 0.0, y, z) for x, y in mid] for z in np.linspace(0.445, 1.03, 24)], 'paint', 0.003); m.turned([(-0.03, 0.0165), (0.0015, 0.0165), (0.0015, 0.0)], (2.114, 0, 0.592), (1, 0, 0), 'dark', 20); m.turned([(-0.002, 0.021), (0.0035, 0.02), (0.0035, 0.0165)], (2.114, 0, 0.592), (1, 0, 0), 'paint', 20)
    m.box((1.945, 2.005), (-0.215, 0.215), (0.5, 1.07), 'fins', 0.006); m.box((1.93, 2.02), (-0.22, 0.22), (1.07, 1.13), 'dark', 0.02); m.box((1.93, 2.02), (-0.22, 0.22), (0.46, 0.5), 'dark', 0.01)
    # her name, on a plate folded about the middle line: script letters, traced by eye from another of the kind
    P = lambda *p: LineString([tuple(q)[:2] for q in curve([(a, b, 0) for a, b in p], 6)]).buffer(0.052, 4); word = []; put = lambda x, *s: word.append((unary_union(s), x))
    put(0, P((0.05, 0.95), (0.3, 1.02), (0.62, 0.93), (0.95, 1.05)), P((0.6, 0.93), (0.42, 0.5), (0.28, 0.02), (0.1, -0.12)), P((0.22, 0.5), (0.6, 0.55)))
    e = lambda: P((0.0, 0.1), (0.25, 0.3), (0.22, 0.46), (0.06, 0.36), (0.1, 0.06), (0.4, 0.12)); r = lambda: P((0.0, 0.1), (0.14, 0.46), (0.22, 0.4), (0.36, 0.42), (0.3, 0.06), (0.46, 0.12)); u = lambda: P((0.05, 0.42), (0.06, 0.08), (0.24, 0.06), (0.36, 0.42), (0.34, 0.06), (0.5, 0.12))
    put(0.75, e()); put(1.12, r()); put(1.58, P((0.3, 0.44), (0.05, 0.36), (0.06, 0.08), (0.3, 0.16), (0.34, 0.42), (0.26, -0.3), (0.02, -0.34), (0.1, -0.1), (0.5, 0.12))); put(2.06, u()); put(2.54, P((0.0, 0.1), (0.2, 0.5), (0.32, 0.12), (0.12, 0.03), (0.44, 0.12))); put(2.96, P((0.28, 0.42), (0.04, 0.3), (0.12, 0.04), (0.34, 0.16), (0.26, 0.42), (0.5, 0.38))); put(3.42, P((0.02, 0.42), (0.04, 0.04)), P((0.04, 0.1), (0.2, 0.44), (0.32, 0.36), (0.3, 0.05), (0.5, 0.12)))
    for q in (1, -1): m.slab([(2.111, 0, 1.075), (2.111, 0, 1.121), (2.1, q * 0.062, 1.121), (2.1, q * 0.062, 1.075)], (0.003, 0, 0), 'plate', 0.0008)
    lay(m, traced(word), (2.116, 0, 1.092), (0, 1, 0), (0, 0, 1), 0.106, 0.03, 'letter')

def hitch(m):  # the frame at her tail that the trailer hangs on: a clevis between the lower links, stayed up to the axle
    e = V((-0.93, 0, 0.44)); m.beam((-0.79, -0.36, 0.39), (-0.79, 0.36, 0.39), 0.045, 0.045, 'rust')
    for q in (1, -1): m.beam((-0.79, q * 0.3, 0.4), (-0.6, q * 0.06, 0.45), 0.012, 0.045, 'rust'); m.beam((-0.76, q * 0.1, 0.43), (-0.1, q * 0.2, 0.74), 0.012, 0.042, 'rust')
    m.box((-0.92, -0.62), (-0.035, 0.035), (0.415, 0.465), 'rust', 0.004); [m.box((-0.99, -0.88), (-0.035, 0.035), z, 'rust', 0.004) for z in ((0.385, 0.4), (0.48, 0.495))]; m.box((-0.9, -0.88), (-0.035, 0.035), (0.385, 0.495), 'rust', 0.003); m.tube([e + V((-0.02, 0, -0.09)), e + V((-0.02, 0, 0.09))], 0.0115, 'rust', 14); m.tube(curve([e + V((-0.02, 0, 0.085)), e + V((0.0, 0, 0.115)), e + V((0.05, 0, 0.11)), e + V((0.06, 0, 0.07))], 6), 0.006, 'rust', 8)

def guards(m):  # mudguards: a deep shell over the inner half of each rear tyre, its open side outwards. The left one has rusted through in two places
    A = [math.radians(a) for a in np.linspace(29.6, 169, 130)]; Q = list(np.linspace(0, math.pi / 2, 12)); D = list(np.linspace(0, 1, 16))[1:]
    def at(a, j, o):
        k = min(1, max(0, (math.degrees(a) - 29) / 38)) * min(1, max(0, (170 - math.degrees(a)) / 45)); lip = 0.425 + 0.1 * k ** 0.6; low = 0.11 + 0.52 * abs(math.cos(a)) ** 2.2; e = min((math.degrees(a) - 29.6) / 9, (169 - math.degrees(a)) / 17); R = 0.675 - (0.165 if a < 1.6 else 0.13) * (1 - math.sqrt(1 - (1 - min(1, max(0, e))) ** 2)); low = min(low, R - 0.02); s = min(0.125, (R - low) * 0.6); inn = 0.355
        if j < len(Q): r, y = R - s * (1 - math.cos(Q[j])), lip - (lip - inn) * math.sin(Q[j])
        else: r, y = (R - s) + (low - R + s) * D[j - len(Q)], inn
        return (math.cos(a) * r, o * y, RAX + math.sin(a) * r)
    J = len(Q) + len(D)
    def ragged(p, c, rx, rz): d = math.hypot((p[0] - c[0]) / rx, (p[2] - c[1]) / rz); return d < 1 + 0.3 * math.sin(p[0] * 83 + 1) * math.cos(p[2] * 97) + 0.15 * math.sin(p[0] * 190 + p[2] * 140)
    even, close = A, sorted(A + [math.radians(a) for a in np.linspace(85, 101, 48)] + [math.radians(a) for a in np.linspace(124, 135, 26)] + [math.radians(a) for a in np.linspace(145, 157, 26)]); arc, deep = Q, D
    for o in (1, -1):
        A, Q = (close, list(np.linspace(0, math.pi / 2, 26))) if o > 0 else (even, arc); D = list(np.linspace(0, 1, 26))[1:] if o > 0 else deep; J = len(Q) + len(D)
        def face(i, j, o=o):
            p = [(u + v) / 2 for u, v in zip(at(A[i], j, o), at(A[min(i + 1, len(A) - 1)], min(j + 1, J - 1), o))]
            return None if o > 0 and (ragged(p, (-0.07, 1.245), 0.05, 0.03) or ragged(p, (-0.11, 1.18), 0.026, 0.013) or ragged(p, (-0.365, 1.057), 0.022, 0.03) or ragged(p, (-0.38, 0.842), 0.036, 0.028)) else 'guard'
        m.sheet([[at(a, j, o) for j in range(J)] for a in A], 'guard', 0.0025, flip=o < 0, face=face); m.tube([V(at(a, 0, o)) for a in A], 0.0065, 'guard', 10)
        m.beam((0.05, o * 0.35, 0.72), (0.05, o * 0.35, 1.1), 0.07, 0.008, 'rust', up=(0, 1, 0)); m.box((-0.05, 0.12), sorted((o * 0.3, o * 0.36)), (0.7, 0.735), 'rust', 0.006); [bolt(m, (0.05, o * 0.348, z), (0, -o, 0), 0.011, 'rust', 0.012) for z in (0.82, 1.0)]

def casing(m, sump=0.31):  # gearbox, back axle and engine: the frame of her
    def loft(cs, mat):  # cs: (x, half width, low, high, corner)
        m.sheet([[(x, y, z) for y, z in soft([(-w, a), (w, a), (w, b), (-w, b)], r, 5) + [soft([(-w, a), (w, a), (w, b), (-w, b)], r, 5)[0]]] for x, w, a, b, r in cs], mat, flip=True)
        for x, w, a, b, r in (cs[0], cs[-1]): m.slab([(x, y, z) for y, z in soft([(-w, a), (w, a), (w, b), (-w, b)], r, 5)], (0.004 if x == cs[0][0] else -0.004, 0, 0), mat, 0)
    loft([(-0.19, 0.115, 0.42, 0.85, 0.09), (-0.16, 0.135, 0.39, 0.86, 0.08), (0.12, 0.135, 0.39, 0.86, 0.06), (0.2, 0.11, 0.4, 0.835, 0.05), (0.54, 0.107, 0.42, 0.83, 0.05), (0.575, 0.14, 0.4, 0.835, 0.06), (0.606, 0.146, 0.39, 0.84, 0.06)], 'ochre')
    loft([(0.608, 0.146, 0.39, 0.84, 0.06), (0.636, 0.146, 0.39, 0.84, 0.06), (0.642, 0.118, 0.42, 0.79, 0.04), (0.93, 0.112, 0.42, 0.785, 0.04), (1.02, 0.13, 0.41, 0.8, 0.06), (1.16, 0.185, 0.36, 0.86, 0.13), (1.22, 0.2, 0.35, 0.87, 0.15), (1.262, 0.2, 0.35, 0.87, 0.15)], 'alloy')
    loft([(1.264, 0.2, 0.35, 0.87, 0.15), (1.28, 0.2, 0.35, 0.87, 0.15), (1.284, 0.115, 0.4, 0.92, 0.03), (1.79, 0.115, 0.4, 0.92, 0.03)], 'engine'); m.box((1.3, 1.78), (-0.1, 0.1), (sump, 0.41), 'engine', min(0.03, (0.41 - sump) / 3)); m.box((1.29, 1.79), (-0.112, 0.112), (0.925, 1.0), 'engine', 0.008); m.box((1.33, 1.75), (-0.055, 0.085), (1.0, 1.06), 'dark', 0.02)
    for y in (-0.131, 0.131):
        for z in (0.45, 0.6, 0.73): q = 1 if y > 0 else -1; m.turned([(0, 0.019), (0.02, 0.018), (0.022, 0.012)], (0.608, y, z), (0, q, 0), 'alloy', 16); bolt(m, (0.622, y * 1.1, z), (0, q, 0), 0.0135, 'rust', 0.014)
    for q in (1, -1):  # the round covers in her flanks: her right one's paint has come off in a flap
        c = (0.348, q * 0.106, 0.6); m.turned([(0, 0.083), (0.008, 0.083), (0.0105, 0.078), (0.0105, 0.0)], c, (0, q, 0), 'cover', 40); [bolt(m, (0.348 + math.cos(a) * 0.068, q * 0.116, 0.6 + math.sin(a) * 0.068), (0, q, 0), 0.0095, 'rust', 0.008) for a in np.arange(6) * math.pi / 3 + 0.25]
        for a in np.linspace(-1.0, 2.6, 7): bolt(m, (1.268, q * 0.19 * math.cos(a), 0.61 + 0.23 * math.sin(a)), (-1, 0, 0), 0.011, 'rust', 0.014)
        # half shafts and their housings, brake back plates, lift arms, links
        m.turned([(0.13, 0.165), (0.16, 0.165), (0.165, 0.14), (0.2, 0.105), (0.32, 0.075), (0.44, 0.07), (0.47, 0.1), (0.49, 0.18), (0.505, 0.18)], (0, 0, RAX), (0, q, 0), 'oily', 36); [bolt(m, (0.15 * math.cos(a), q * 0.16, RAX + 0.15 * math.sin(a)), (0, q, 0), 0.011, 'rust') for a in np.linspace(0, 6.28, 11)[:-1]]
        m.beam((0.02, q * 0.2, 0.895), (-0.27, q * 0.235, 0.87), 0.028, 0.055, 'rust'); m.turned([(-0.03, 0.035), (0.03, 0.035)], (0.02, q * 0.2, 0.895), (0, 1, 0), 'rust', 20); m.tube([(-0.27, q * 0.24, 0.87), (-0.34, q * 0.29, 0.45)], 0.013, 'rust', 10); m.turned([(-0.022, 0.02), (0.022, 0.02)], (-0.27, q * 0.24, 0.87), (0, 1, 0), 'rust', 12)
        m.beam((0.0, q * 0.2, 0.42), (-0.78, q * 0.36, 0.39), 0.016, 0.055, 'rust'); m.turned([(-0.02, 0.034), (0.02, 0.034)], (-0.79, q * 0.362, 0.39), (0, 1, 0), 'rust', 18)
        for x, z, r in ((0.5, 0.43, 0.012), (0.3, 0.42, 0.012)): bolt(m, (x, q * 0.108, z), (0, q, 0), r, 'rust')
    m.tube([(0.02, -0.23, 0.895), (0.02, 0.23, 0.895)], 0.032, 'oily', 20); m.box((-0.16, 0.2), (-0.12, 0.12), (0.855, 0.945), 'oily', 0.03); m.box((-0.2, -0.13), (-0.05, 0.05), (0.8, 0.93), 'rust', 0.012); m.turned([(0, 0.07), (0.02, 0.07), (0.03, 0.045), (0.09, 0.018), (0.12, 0.018)], (-0.19, 0, 0.56), (-1, 0, 0), 'oily', 24)
    m.box((-0.42, 0.1), (-0.035, 0.035), (0.3, 0.325), 'rust', 0.004); [m.beam((-0.3, q * 0.03, 0.31), (-0.17, q * 0.12, 0.42), 0.03, 0.01, 'rust') for q in (1, -1)]
    # the gearbox lid, its bolts, the stick and the switch lever
    m.box((0.655, 0.925), (-0.1, 0.1), (0.785, 0.803), 'dark', 0.004); [bolt(m, (x, y, 0.803), (0, 0, 1), 0.0125, 'dark', 0.013) for x in (0.68, 0.79, 0.9) for y in (-0.083, 0.083)]; m.turned([(0, 0.05), (0.006, 0.05), (0.01, 0.036), (0.022, 0.032), (0.045, 0.027), (0.062, 0.015), (0.075, 0.009)], (0.772, 0, 0.8), (0, 0, 1), 'dark', 24)
    p = curve([(0.77, 0, 0.86), (0.752, 0.002, 0.915), (0.706, 0.002, 1.0), (0.636, 0, 1.12)], 6); m.tube(p, 0.0085, 'rust', 10); m.turned([(-0.017, 0.009), (-0.008, 0.0165), (0.004, 0.018), (0.014, 0.012), (0.018, 0.002)], p[-1], (-0.5, 0, 0.86), 'dark', 18)

def steering(m):
    c = V((0.8, 0, 1.277)); n = V((-0.337, 0, 0.9415)).normalized(); u = V((0, 1, 0)); w = n.cross(u); L_ = 0.2325; m.tube([c + (u * math.cos(a) + w * math.sin(a)) * (L_ - 0.011) for a in np.linspace(0, 2 * math.pi, 73)], 0.0115, 'wheel', 12, ends=False)
    m.turned([(-0.05, 0.022), (-0.032, 0.03), (-0.012, 0.03), (-0.006, 0.02), (0.006, 0.016), (0.014, 0.008), (0.016, 0.001)], c, n, 'rust', 24)
    for k in range(3): a = math.pi / 2 + k * 2 * math.pi / 3; d = u * math.cos(a) + w * math.sin(a); m.tube(curve([c - n * 0.026 + d * 0.022, c - n * 0.03 + d * 0.1, c - n * 0.018 + d * 0.17, c + d * 0.216], 5), 0.0085, 'wheel', 10)
    foot = V((0.985, 0, 0.8)); top = c - n * 0.05; m.turned([(0, 0.034), (0.05, 0.034), (0.07, 0.028), (0.11, 0.028)], top - (top - foot).normalized() * 0.115, (top - foot), 'greyrust', 24); m.tube([top - (top - foot).normalized() * 0.1, foot], 0.026, 'dark', 16)
    m.tube([c - n * 0.045, c - n * 0.04 + V((0.045, -0.09, -0.0)), (0.897, -0.186, 1.258)], 0.0045, 'chrome', 8); m.turned([(-0.008, 0.005), (0.004, 0.0075), (0.01, 0.003)], (0.897, -0.186, 1.258), (0.4, -0.9, 0), 'chrome', 12)
    m.sheet([[tuple(V((0.965, 0, 1.0)) + V((0.012 + 0.1 * math.cos(t) ** 1.2 * r, 0.24 * math.sin(t) * r, 0.262 * max(0, math.cos(t)) ** 0.9 * r))) for t in np.linspace(-math.pi / 2 + 1e-4, math.pi / 2 - 1e-4, 25)] for r in (1.0, 0.7, 0.4, 0.02)], 'dash', 0.004); m.box((0.96, 0.985), (-0.235, 0.235), (0.93, 1.02), 'dash', 0.008)  # the dash
    for y, z, r in ((0.15, 1.09, 0.03), (0.085, 1.09, 0.03), (-0.1, 1.09, 0.028)): x = 0.977 + 0.1 * (z - 1.0) / 0.262 - 0.004; m.turned([(0, r), (0.006, r), (0.009, r * 0.9), (0.005, r * 0.85), (0.005, 0.0)], (x, y, z), (-0.93, 0, 0.36), 'dial', 28)
    m.turned([(0, 0.038), (0.02, 0.036), (0.03, 0.026), (0.03, 0.0)], (1.0, -0.165, 1.1), (-0.93, 0, 0.36), 'rust', 24)
    m.sheet([[(x, 0.205 * s * (1 - 0.0 * x), 1.045 + 0.19 * max(0, 1 - s * s) ** 0.42) for s in np.linspace(-1, 1, 21)] for x in (1.24, 1.26, 1.86, 1.88)], 'greyrust', 0.003); m.box((1.24, 1.88), (-0.2, 0.2), (1.02, 1.05), 'greyrust', 0.01); m.box((1.02, 1.2), (-0.13, 0.13), (1.0, 1.2), 'dark', 0.008)  # the tank and the battery, shut under the bonnet
    m.turned([(0, 0.05), (0.03, 0.05), (0.04, 0.03)], (0.955, -0.08, 0.86), (0, -1, 0), 'greyrust', 24); m.turned([(-0.02, 0.09), (0.06, 0.088), (0.08, 0.07)], (0.955, 0, 0.88), (0, -1, 0), 'greyrust', 32); m.box((0.9, 1.0), (-0.1, 0.1), (0.79, 0.95), 'greyrust', 0.035)
    for q in (1, -1):  # drop arms, drag links, radius rods, the front axle and what hangs on it
        a, b = V((0.985, q * 0.185, 0.92)), V((0.895, q * 0.195, 0.69)); m.turned([(-0.02, 0.036), (0.012, 0.036), (0.02, 0.026)], a, (0, q, 0), 'dark', 20); m.tube([a, a.lerp(b, 0.5), b], 0.0165, 'greyrust', 14); m.turned([(-0.026, 0.028), (0.02, 0.029), (0.026, 0.02)], b + V((-0.004, 0, -0.008)), (0, q, 0), 'greyrust', 20)
        e = V((1.735, q * 0.305, 0.715)); s = V((0.905, q * 0.196, 0.682)); m.tube([s, e], 0.0135, 'rod', 14); [m.turned([(-0.011, 0.02), (0.011, 0.02)], s.lerp(e, t), e - s, 'rust', 16) for t in (0.075, 0.9)]; m.beam(s.lerp(e, 0.075), s.lerp(e, 0.075) + V((0, -q * 0.0, -0.034)), 0.02, 0.012, 'rust'); m.turned([(-0.03, 0.022), (0.02, 0.026), (0.03, 0.02), (0.036, 0.008), (0.048, 0.008)], e, (0, 0, 1), 'greyrust', 18); m.tube([e - V((0, 0, 0.02)), e - V((0, 0, 0.1))], 0.012, 'rust', 10)
        m.box((0.862, 0.9), sorted((q * 0.108, q * 0.2)), (0.56, 0.665), 'rust', 0.01); [bolt(m, (x, q * 0.198, z), (0, q, 0), 0.0125, 'rust', 0.014) for x, z in ((0.872, 0.64), (0.888, 0.645), (0.875, 0.585))]
        s, e = V((0.905, q * 0.19, 0.613)), V((1.74, q * 0.43, 0.6)); m.turned([(-0.01, 0.026), (0.02, 0.028), (0.03, 0.02)], s, e - s, 'redend', 18); mid = [s + (e - s) * t for t in np.linspace(0.02, 1, 9)]; m.tube(mid, 0.0245, 'rod', 18); m.box((1.72, 1.8), sorted((q * 0.41, q * 0.45)), (0.57, 0.63), 'rod', 0.012)
        z = 0.585; m.beam((FAX, q * 0.02, z), (FAX, q * 0.34, z), 0.016, 0.075, 'oily'); m.beam((FAX - 0.03, q * 0.2, z), (FAX - 0.03, q * 0.5, z), 0.03, 0.062, 'greyrust'); [bolt(m, (FAX + 0.008, q * y, z), (1, 0, 0), 0.014, 'rust', 0.014) for y in (0.1, 0.25, 0.32)]; [m.turned([(0, 0.009), (0.001, 0.0)], (FAX - 0.0145, q * y, z), (1, 0, 0), 'dark', 12) for y in (0.38, 0.44)]
        m.tube([(FAX - 0.02, q * 0.5, 0.36), (FAX - 0.02, q * 0.485, 0.64)], 0.024, 'greyrust', 18); m.turned([(-0.035, 0.034), (0.03, 0.036), (0.04, 0.028)], (FAX - 0.02, q * 0.5, 0.385), (0, 0, 1), 'dark', 18); m.tube([(FAX - 0.01, q * 0.49, 0.386), (FAX, q * 0.58, 0.388)], 0.024, 'dark', 14)
        m.beam((FAX - 0.02, q * 0.485, 0.655), (FAX - 0.14, q * 0.45, 0.66), 0.034, 0.018, 'greyrust'); m.tube([(FAX - 0.14, q * 0.45, 0.66), (1.735, q * 0.31, 0.63)], 0.011, 'rust', 10); m.turned([(-0.014, 0.03), (0.014, 0.03)], (FAX - 0.02, q * 0.485, 0.655), (0, 0, 1), 'greyrust', 18)
    m.box((1.72, 1.96), (-0.09, 0.09), (0.46, 0.56), 'oily', 0.02); m.turned([(-0.06, 0.03), (0.06, 0.03)], (FAX, 0, 0.585), (1, 0, 0), 'oily', 18); m.box((1.79, 1.96), (-0.2, 0.2), (0.44, 0.47), 'oily', 0.01)

def engine(m):  # her right side as photographed; the left as on others of the kind
    c = lambda *p: curve(p, 7)
    # oil bath air cleaner, hung from under the bonnet
    a = V((1.074, -0.206, 0)); m.turned([(0.785, 0.01), (0.786, 0.035), (0.793, 0.052), (0.806, 0.0615), (0.83, 0.0645), (0.908, 0.0645), (0.913, 0.068), (0.922, 0.068), (0.927, 0.0635), (0.944, 0.0635), (0.95, 0.055)], a, (0, 0, 1), 'canister', 40); m.turned([(0.94, 0.0555), (1.06, 0.0545)], a, (0, 0, 1), 'greyrust', 36)
    for z in (0.968, 0.995): m.turned([(z - 0.004, 0.0565), (z + 0.004, 0.0565)], a, (0, 0, 1), 'rust', 36); d = V((0.75, -0.66, 0)); m.box(sorted((a.x + 0.038, a.x + 0.066)), (a.y - 0.052, a.y - 0.034), (z - 0.009, z + 0.009), 'rust', 0.003); m.tube([a + V((0.05, -0.043, z)), a + V((0.088, -0.043, z))], 0.0035, 'rust', 6)
    # the pipe down from it to the round silencer on the carburettor
    P = c((1.193, -0.24, 1.05), (1.194, -0.245, 0.975), (1.214, -0.252, 0.922), (1.262, -0.262, 0.887), (1.315, -0.272, 0.878), (1.372, -0.281, 0.88)); m.tube(P, 0.0225, 'pipegrey', 20); [m.turned([(z, 0.0285), (z + 0.008, 0.0285)], (1.193, -0.24, 0), (0, 0, 1), 'greyrust', 24) for z in (1.0, 1.013, 1.026)]
    m.turned([(-0.002, 0.026), (0.012, 0.026)], (1.345, -0.2765, 0.879), (1, -0.1, 0), 'rust', 24); m.box((1.348, 1.358), (-0.283, -0.273), (0.9, 0.918), 'rust', 0.002)
    m.turned([(0.0, 0.026), (0.012, 0.034), (0.026, 0.05), (0.04, 0.0535), (0.066, 0.0535), (0.09, 0.046), (0.108, 0.034), (0.114, 0.026), (0.114, 0.0)], (1.368, -0.281, 0.882), (1, -0.06, 0), 'bulb', 40); m.tube([(1.48, -0.287, 0.878), (1.52, -0.26, 0.87), (1.55, -0.2, 0.86), (1.55, -0.16, 0.86)], 0.02, 'oily', 14); m.box((1.52, 1.585), (-0.22, -0.13), (0.8, 0.9), 'oily', 0.014)
    # manifold: a long rough casting; the elbow, cracked round its flange, and the upright silencer
    m.tube(c((1.31, -0.13, 0.975), (1.335, -0.17, 0.965), (1.45, -0.185, 0.96), (1.6, -0.185, 0.962), (1.7, -0.175, 0.965), (1.73, -0.13, 0.97)), 0.034, 'cast', 18); [m.box((x - 0.03, x + 0.03), (-0.17, -0.11), (0.935, 0.995), 'cast', 0.012) for x in (1.33, 1.45, 1.6, 1.72)]
    m.tube(c((1.575, -0.18, 0.95), (1.575, -0.24, 0.9), (1.555, -0.31, 0.868), (1.528, -0.345, 0.895), (1.524, -0.35, 0.93)), 0.032, 'cast', 18); m.turned([(-0.012, 0.044), (0.006, 0.047), (0.012, 0.043)], (1.524, -0.35, 0.922), (0, 0, 1), 'cast', 20); m.tube([(1.478, -0.352, 0.938), (1.57, -0.372, 0.932)], 0.0075, 'rust', 8); bolt(m, (1.478, -0.352, 0.938), (-1, 0.2, 0), 0.012, 'rust', 0.014); bolt(m, (1.57, -0.372, 0.932), (1, -0.2, 0), 0.012, 'rust', 0.014)
    A, B = V((1.524, -0.35, 0.93)), V((1.587, -0.35, 1.735)); x = (B - A).normalized(); H = (B - A).length; s = H / 0.805
    m.turned([(0, 0.03), (0.045 * s, 0.03), (0.05 * s, 0.032), (0.072 * s, 0.0385), (0.075 * s, 0.041), (0.08 * s, 0.0385), (0.5 * s, 0.0385), (0.503 * s, 0.04), (0.507 * s, 0.038), (0.54 * s, 0.031), (0.555 * s, 0.0245), (0.565 * s, 0.0225), (H - 0.002, 0.0215), (H, 0.0205), (H - 0.002, 0.0185), (H - 0.12, 0.0185), (H - 0.12, 0.0)], A, x, 'pipe', 36); m.turned([(0.566 * s, 0.026), (0.578 * s, 0.026)], A, x, 'rust', 28); bolt(m, A + x * 0.572 * s + V((-0.014, -0.022, 0)), (-0.4, -0.9, 0), 0.008, 'rust', 0.012)
    # starter, dynamo, belt and fan, wires
    m.turned([(-0.0, 0.03), (0.002, 0.056), (0.19, 0.056), (0.196, 0.052), (0.235, 0.052), (0.24, 0.044), (0.242, 0.0)], (1.284, -0.2, 0.755), (1, 0, 0), 'starter', 32); m.box((1.18, 1.262), (-0.255, -0.14), (0.68, 0.83), 'alloy', 0.035); m.box((1.256, 1.282), (-0.262, -0.13), (0.68, 0.83), 'alloy', 0.014); [bolt(m, (1.27, y, z), (1, 0, 0), 0.011, 'rust', 0.024) for y, z in ((-0.25, 0.81), (-0.25, 0.7))]
    m.tube(c((1.292, -0.262, 0.822), (1.31, -0.27, 0.79), (1.36, -0.27, 0.74), (1.42, -0.265, 0.71), (1.5, -0.25, 0.7)), 0.0022, 'wire', 6); m.tube(c((1.31, -0.18, 0.99), (1.297, -0.2, 0.95), (1.305, -0.21, 0.9), (1.35, -0.2, 0.89), (1.37, -0.16, 0.9)), 0.004, 'rubber', 6)
    m.turned([(-0.1, 0.02), (-0.098, 0.056), (0.09, 0.056), (0.096, 0.05), (0.098, 0.03)], (1.71, -0.265, 0.865), (1, 0, 0), 'starter', 32); m.turned([(0.1, 0.045), (0.106, 0.048), (0.113, 0.036), (0.12, 0.048), (0.126, 0.045), (0.126, 0.0)], (1.71, -0.265, 0.865), (1, 0, 0), 'dark', 28); m.beam((1.7, -0.12, 0.78), (1.7, -0.26, 0.81), 0.06, 0.016, 'rust'); m.turned([(0, 0.013), (0.002, 0.0)], (1.7, -0.3215, 0.87), (0, -1, 0), 'dark', 14)
    belt = [(1.823, 0.06, 0.9), (1.823, 0.08, 0.55), (1.823, 0.0, 0.47), (1.823, -0.08, 0.53), (1.823, -0.305, 0.835), (1.823, -0.29, 0.9), (1.823, 0.0, 0.965), (1.823, 0.06, 0.9)]; m.tube(belt, 0.0065, 'rubber', 6); m.turned([(0, 0.075), (0.03, 0.075)], (1.81, 0, 0.545), (1, 0, 0), 'dark', 24); m.turned([(0, 0.05), (0.05, 0.05)], (1.81, 0, 0.9), (1, 0, 0), 'dark', 24)
    for t in np.linspace(0, 2 * math.pi, 5)[:-1] + 0.4: m.slab([(1.87, *(lambda k, j: (k * r - j * q, 0.9 + j * r + k * q))(math.cos(t), math.sin(t))) for r, q in ((0.04, -0.018), (0.165, -0.04), (0.165, 0.04), (0.04, 0.018))], (0.003, 0, 0), 'rust', 0)
    m.tube(c((1.76, 0.02, 1.0), (1.84, 0.03, 1.07), (1.95, 0.03, 1.1)), 0.022, 'rubber', 12); m.tube(c((1.76, 0.12, 0.58), (1.84, 0.17, 0.52), (1.96, 0.15, 0.53)), 0.022, 'rubber', 12)
    # left: distributor and leads, oil filter, filler, fuel bowl, toolbox
    m.turned([(0, 0.028), (0.06, 0.028), (0.065, 0.04), (0.1, 0.04), (0.112, 0.024), (0.13, 0.012)], (1.62, 0.16, 0.8), (0, 0.15, 1), 'dark', 24); m.turned([(0, 0.035), (0.1, 0.035), (0.105, 0.025), (0.125, 0.01)], (1.54, 0.155, 0.8), (0, 0.1, 1), 'greyrust', 20); m.turned([(0, 0.038), (0.012, 0.042), (0.13, 0.042), (0.14, 0.03)], (1.42, 0.17, 0.62), (0, 0, 1), 'greyrust', 24); m.box((1.38, 1.46), (0.1, 0.17), (0.74, 0.79), 'oily', 0.012); m.turned([(0, 0.03), (0.06, 0.03), (0.07, 0.018)], (1.42, 0.15, 0.92), (0, 0.3, 1), 'greyrust', 20)
    for i, x in enumerate((1.35, 1.46, 1.6, 1.71)): m.turned([(0, 0.011), (0.03, 0.008), (0.05, 0.006)], (x, 0.112, 0.965), (0, 1, 0.3), 'cover', 10); m.tube(c((x, 0.155, 0.98), (x * 0.6 + 0.65, 0.2, 1.0), (1.62, 0.185, 0.94)), 0.0035, 'rubber', 6)
    m.box((0.98, 1.18), (0.12, 0.235), (0.87, 0.97), 'rust', 0.006); m.box((0.975, 1.185), (0.118, 0.24), (0.968, 0.98), 'rust', 0.003); m.box((1.07, 1.09), (0.235, 0.242), (0.945, 0.972), 'rust', 0.002)

def rear_works(m):  # quadrant, pedals, seat, rope
    c = lambda *p: curve(p, 7); O = V((0.42, -0.24, 0.875))
    for r, y, a0, a1, wide in ((0.138, -0.232, 5, 172, 0.022), (0.116, -0.252, 0, 165, 0.012)): m.sheet([[tuple(O + V((math.cos(a) * q, y + 0.24, math.sin(a) * q))) for a in np.linspace(math.radians(a0), math.radians(a1), 25)] for q in (r - wide / 2, r + wide / 2)], 'rust', 0.004)
    m.turned([(-0.05, 0.03), (0.0, 0.034), (0.012, 0.03), (0.02, 0.012)], (0.43, -0.23, 0.86), (0, -1, 0), 'cover', 24); m.turned([(-0.13, 0.05), (-0.03, 0.05)], (0.43, -0.23, 0.86), (0, -1, 0), 'dark', 28); m.tube(c((0.43, -0.27, 0.86), (0.437, -0.275, 0.92), (0.452, -0.285, 1.0), (0.462, -0.302, 1.05)), 0.0075, 'dark', 10); m.turned([(-0.014, 0.008), (-0.006, 0.0145), (0.006, 0.0155), (0.014, 0.008), (0.016, 0.001)], (0.462, -0.302, 1.064), (0.05, -0.2, 1), 'chrome', 20)
    [m.beam(a, b, 0.02, 0.009, 'rust', up=(0, 1, 0)) for a, b in (((0.33, -0.19, 0.85), (0.328, -0.19, 0.748)), ((0.322, -0.19, 0.75), (0.436, -0.19, 0.762)), ((0.432, -0.19, 0.76), (0.42, -0.2, 0.86)))]
    m.tube(c((0.25, -0.19, 0.6), (0.38, -0.27, 0.615), (0.52, -0.325, 0.565), (0.565, -0.333, 0.572)), 0.0105, 'rust', 10); m.turned([(-0.006, 0.031), (0.004, 0.032), (0.007, 0.028), (0.007, 0.0)], (0.572, -0.333, 0.584), (0.0, -0.1, 1), 'rust', 28); m.turned([(-0.05, 0.03), (0.05, 0.03)], (0.24, -0.17, 0.6), (0, 1, 0), 'rust', 18)
    m.tube([(0.3, -0.195, 0.575), (1.11, -0.215, 0.487)], 0.0065, 'rust', 10); m.beam((1.11, -0.2, 0.52), (1.115, -0.2, 0.45), 0.022, 0.012, 'rust'); m.tube(c((0.9, -0.21, 0.575), (0.8, -0.235, 0.545), (0.68, -0.25, 0.53), (0.61, -0.26, 0.525)), 0.0085, 'dark', 10); m.turned([(-0.01, 0.009), (0.004, 0.0125), (0.012, 0.004)], (0.608, -0.26, 0.525), (-1, -0.1, 0), 'chrome', 14)
    m.tube(c((0.9, 0.2, 0.575), (0.8, 0.26, 0.6), (0.72, 0.3, 0.66)), 0.0105, 'rust', 10); m.box((0.69, 0.75), (0.265, 0.335), (0.662, 0.674), 'rust', 0.003)
    # the pan: a deep horseshoe on a sprung bar, two hollows for the thighs and a hump between them
    def rim(t):  # plan and height of her edge, right round from the front middle
        c, q = math.cos(t), math.sin(t); x = 0.31 + 0.265 * math.copysign(abs(c) ** 0.75, c); y = 0.232 * math.copysign(abs(q) ** (0.62 if c > 0 else 0.85), q); return x, y, inter(x, [0.04, 0.1, 0.21, 0.346, 0.508, 0.575], [1.15, 1.143, 1.116, 1.067, 1.019, 1.004]) - 0.012 * max(0, c) ** 3 * (1 - min(1, abs(y) / 0.2))
    def pan(r, t): x, y, z = rim(t); x0 = 0.33; low = 0.963 + 0.012 * r; return (x0 + (x - x0) * r, y * r, low + (z - low) * r ** 3.6 + 0.028 * math.exp(-(y * r / 0.045) ** 2) * max(0, math.cos(t)) ** 2 * r ** 2 * (1 - r ** 6))
    T = np.linspace(0, 2 * math.pi, 65)[:-1]; Q = np.linspace(0, 1, 20)[1:]; bm = bmesh.new(); v = [[bm.verts.new(pan(r, t)) for t in T] for r in Q]; mid = bm.verts.new((0.33, 0, 0.963)); [bm.faces.new((v[i][j], v[i][(j + 1) % 64], v[i + 1][(j + 1) % 64], v[i + 1][j])) for i in range(18) for j in range(64)]; [bm.faces.new((mid, v[0][(j + 1) % 64], v[0][j])) for j in range(64)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
    if sum(f.normal.z for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.normal_update()
    bmesh.ops.solidify(bm, geom=list(bm.faces), thickness=0.0035); hole = lambda x, y: prism([V((p.x, p.y, 0)) for p in ring((x, y, 0), (0, 0, 1), 0.0085, 12)[:-1]], (0, 0, 0.8), (0, 0, 1.3)); cut(m, bm, [hole(x, y) for x, y in ((0.2, -0.1), (0.2, 0.1), (0.3, -0.14), (0.3, 0.14))], 'seat')
    m.tube([rim(t) for t in np.linspace(0, 2 * math.pi, 65)], 0.0075, 'seat', 10, ends=False); m.turned([(0, 0.05), (0.004, 0.05), (0.006, 0.0)], (0.33, 0, 0.966), (0, 0, 1), 'rust', 24)
    m.sheet([[(x, y, z) for y in (-0.035, 0.035)] for x, z in ((0.36, 0.962), (0.2, 0.955), (0.06, 0.945), (-0.02, 0.955), (-0.03, 0.948), (0.05, 0.93))], 'rust', 0.008)
    # the coil: old rope thrown down over the lift, a loop hung through the quadrant and the tail over the near arm
    r = np.random.RandomState(7)
    for k in range(9):
        a, b, z, x0, y0 = 0.19 + r.uniform(-0.03, 0.03), 0.25 + r.uniform(-0.035, 0.035), 0.965 + 0.0095 * k, -0.08 + r.uniform(-0.02, 0.02), r.uniform(-0.02, 0.02); f = r.uniform(0, 6.28)
        laid(m, [(x0 + a * math.cos(t + f), y0 + b * math.sin(t + f), z + 0.012 * math.sin(2 * t + f) - 0.1 * max(0, abs(b * math.sin(t + f)) - 0.19) - 0.09 * max(0, -a * math.cos(t + f) - 0.13)) for t in np.linspace(0, 2 * math.pi, 13)], 0.0085, 'rope', 0.009)
    laid(m, [(0.12, -0.2, 1.03), (0.24, -0.24, 1.075), (0.3, -0.26, 1.06), (0.26, -0.27, 1.01), (0.19, -0.27, 0.95), (0.12, -0.3, 0.88), (0.1, -0.32, 0.8)], 0.0085, 'rope', 0.009); laid(m, [(0.3, -0.19, 0.93), (0.24, -0.24, 0.84), (0.27, -0.25, 0.79), (0.33, -0.24, 0.79), (0.38, -0.21, 0.85), (0.36, -0.18, 0.93)], 0.0085, 'rope', 0.009); laid(m, [(0.1, -0.2, 1.0), (0.2, -0.29, 0.97), (0.26, -0.33, 0.93), (0.22, -0.36, 0.86), (0.2, -0.37, 0.78)], 0.0085, 'rope', 0.009)

# ---- her surfaces: linear colours read off the photographs
CREAM, HALO, MAUVE, BROWN = (0.47, 0.45, 0.39), (0.5, 0.33, 0.16), (0.19, 0.088, 0.078), (0.085, 0.036, 0.028)
def rusty(p, a=MAUVE, b=BROWN): q = L.rust(p); c = p.mix(p.ramp(p.noise(7, 9, 0.74), 0.4, 0.6), b, a); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(34, 8, 0.75, shift=3), 0.54, 0.66), 0.55), c, tuple(v * 0.35 for v in b)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(16, 8, 0.75, shift=7), 0.56, 0.68), 0.5), c, tuple(min(1, v * 1.7 + 0.03) for v in a)); return p.mix(0.85, q[0], c), 0.88, 0.0, p.m('ADD', p.m('MULTIPLY', q[3], 0.35), p.m('MULTIPLY', p.noise(140, 5, 0.75), 0.0004))
def paint(p):  # grey gone cream on her flanks, rust brown on all that faces the sky and along the crease, a halo of orange between them, green below
    x, y, z = p.sep[0], p.sep[1], p.sep[2]; up = p.up(); line = p.m('SUBTRACT', z, p.m('SUBTRACT', 1.1383, p.m('MULTIPLY', x, 0.0425)))
    sky = p.m('MULTIPLY', p.ramp(up, 0.62, 0.97), 0.195); low = p.m('MULTIPLY', p.ramp(line, 0.05, 0.015), 0.2); back_ = p.m('MULTIPLY', p.ramp(x, 1.05, 0.9), 0.14); fore_ = p.m('MULTIPLY', p.ramp(x, 1.45, 1.85), -0.035)
    n = p.m('ADD', p.m('MULTIPLY', p.noise(6.5, 10, 0.72, (0.8, 1, 1), 1.7), 0.95), p.m('MULTIPLY', p.m('SUBTRACT', p.noise(26, 8, 0.75, (0.7, 1, 1), 3), 0.5), 0.55)); f = p.m('ADD', p.m('ADD', p.m('ADD', n, sky), p.m('ADD', low, back_)), fore_)
    c = p.mix(p.noise(3, 5), CREAM, (0.42, 0.425, 0.41)); c = p.mix(p.ramp(f, 0.475, 0.58), c, HALO); q = rusty(p); c = p.mix(p.ramp(f, 0.585, 0.635), c, q[0]); bare = p.ramp(f, 0.585, 0.635)
    under = p.ramp(line, 0.002, -0.006); u = p.ramp(p.m('ADD', p.noise(6, 8, 0.7, shift=5), p.m('MULTIPLY', p.ramp(x, 1.5, 1.8), -0.22)), 0.33, 0.42); green = p.m('MULTIPLY', p.ramp(p.noise(9, 8, 0.74, shift=8), 0.48, 0.62), 0.7); d = p.mix(u, c, p.mix(green, p.mix(0.75, p.mix(p.ramp(p.noise(9, 8, 0.74, shift=4), 0.4, 0.62), (0.1, 0.05, 0.042), (0.27, 0.15, 0.135)), q[0]), (0.11, 0.1, 0.03))); c = p.mix(under, c, d)
    holes = p.m('MULTIPLY', p.ramp(p.noise(48, 5, 0.6, shift=2), 0.6, 0.63), p.m('MULTIPLY', p.ramp(p.m('ABSOLUTE', p.m('SUBTRACT', line, 0.012)), 0.013, 0.006), p.m('MULTIPLY', p.ramp(x, 1.36, 1.4), p.ramp(x, 1.56, 1.5)))); c = p.mix(holes, c, (0.004, 0.003, 0.003)); drop = p.m('MULTIPLY', p.ramp(p.noise(26, 4, 0.6, (1, 1, 0.22), 11), 0.72, 0.745), 0.85); c = p.mix(drop, c, (0.72, 0.71, 0.68)); c = p.mix(p.m('MULTIPLY', p.nook(0.02), 0.6), c, (0.05, 0.03, 0.022))
    return c, p.lerp(bare, 0.5, 0.9), 0.0, p.m('SUBTRACT', p.m('MULTIPLY', q[3], bare), p.m('MULTIPLY', p.m('ADD', bare, holes), 0.0006))
def guard(p):  # all rust, bleached in specks where the sun falls, dark within
    q = rusty(p, (0.235, 0.12, 0.105), (0.1, 0.045, 0.034)); s = p.m('MULTIPLY', p.ramp(p.noise(75, 6, 0.75), 0.56, 0.68), p.ramp(p.noise(4, 5, 0.6, shift=4), 0.42, 0.68)); c = p.mix(p.m('MULTIPLY', s, 0.55), q[0], (0.46, 0.33, 0.27)); inn = p.m('MULTIPLY', p.ramp(p.nook(0.3), 0.3, 0.75), 0.75); c = p.mix(inn, c, (0.04, 0.018, 0.014)); return c, 0.9, 0.0, q[3]
def dish(p):  # pinkish rust with scraps of an old red under it and bloom on the shoulder
    q = rusty(p, (0.27, 0.115, 0.1), (0.13, 0.055, 0.045)); red = p.ramp(p.noise(9, 8, 0.7, shift=6), 0.6, 0.66); c = p.mix(p.m('MULTIPLY', red, 0.75), q[0], (0.42, 0.1, 0.095)); b = p.m('MULTIPLY', p.ramp(p.noise(60, 7, 0.75), 0.47, 0.6), p.m('MULTIPLY', p.ramp(p.up(), 0.0, 0.7), p.ramp(p.noise(6, 5, shift=9), 0.4, 0.62))); c = p.mix(p.m('MULTIPLY', b, 0.75), c, (0.52, 0.42, 0.33)); return p.mix(p.m('MULTIPLY', p.nook(0.05), 0.5), c, (0.06, 0.025, 0.02)), 0.8, 0.0, q[3]
def rim(p): q = rusty(p, (0.2, 0.09, 0.075), (0.09, 0.035, 0.026)); return p.mix(p.m('MULTIPLY', p.nook(0.1), 0.7), q[0], (0.03, 0.013, 0.01)), 0.88, 0.0, q[3]
def some(much, grey=(0.25, 0.25, 0.235)):  # grey paint over castings, rusted through by so much
    def f(p): q = rusty(p); g = p.ramp(p.noise(8, 9, 0.72), 0.62 - much * 0.4, 0.68 - much * 0.4); c = p.mix(p.noise(4, 6), grey, tuple(v * 0.6 for v in grey)); c = p.mix(p.ramp(p.noise(8, 9, 0.72), 0.52 - much * 0.4, 0.68 - much * 0.4), c, (0.3, 0.17, 0.085)); return p.mix(L.grime(p, 0.55), p.mix(g, c, q[0]), (0.045, 0.034, 0.024)), p.lerp(g, 0.6, 0.9), 0.05, p.m('MULTIPLY', q[3], g)
    return f
def alloy_(p):  # the gearbox: bare grey, streaked by oil and rain
    run = p.ramp(p.noise(24, 5, 0.65, (1, 1, 0.06)), 0.42, 0.7); c = p.mix(run, (0.13, 0.12, 0.115), (0.036, 0.03, 0.028)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(5, 7, 0.7, shift=2), 0.55, 0.75), 0.6), c, (0.12, 0.09, 0.055)); return p.mix(L.grime(p, 0.7), c, (0.03, 0.026, 0.02)), 0.66, 0.15, p.m('MULTIPLY', p.noise(70, 5, 0.7), 0.0005)
def ochre_(p): c = p.mix(p.ramp(p.noise(5, 8, 0.7), 0.35, 0.7), (0.075, 0.05, 0.018), (0.17, 0.115, 0.04)); return p.mix(L.grime(p, 0.7), c, (0.03, 0.02, 0.011)), 0.8, 0.0, p.m('MULTIPLY', p.noise(60, 5, 0.7), 0.001)
def cover(p): f = p.ramp(p.noise(14, 7, 0.7, shift=3), 0.5, 0.52); return p.mix(f, p.mix(p.noise(12, 6), (0.36, 0.32, 0.29), (0.2, 0.16, 0.13)), (0.03, 0.022, 0.012)), 0.75, 0.0, p.m('MULTIPLY', f, -0.0008)
def cast(p): q = rusty(p, (0.085, 0.038, 0.045), (0.03, 0.013, 0.015)); return q[0], 0.95, 0.0, p.m('MULTIPLY', p.noise(110, 5, 0.75), 0.0022)
def silencer(p):  # purple-brown scale, with a run of white down it
    q = rusty(p, (0.1, 0.066, 0.07), (0.05, 0.028, 0.03)); run = p.m('MULTIPLY', p.ramp(p.m('ABSOLUTE', p.m('ADD', p.m('SUBTRACT', p.sep[0], p.m('MULTIPLY', p.sep[2], 0.055)), p.m('ADD', -1.488, p.m('MULTIPLY', p.noise(3, 4), 0.012)))), 0.0045, 0.002), p.m('MULTIPLY', p.ramp(p.sep[1], -0.352, -0.36), p.m('MULTIPLY', p.ramp(p.sep[2], 1.19, 1.22), p.ramp(p.sep[2], 1.48, 1.46)))); return p.mix(p.m('MULTIPLY', run, 0.8), q[0], (0.72, 0.7, 0.68)), 0.8, 0.05, p.m('MULTIPLY', q[3], 0.6)
def canister(p): f = p.m('MULTIPLY', p.ramp(p.noise(11, 8, 0.68, shift=1), 0.55, 0.57), p.ramp(p.sep[2], 0.905, 0.89)); q = p.mix(p.noise(24, 6), (0.27, 0.06, 0.015), (0.09, 0.022, 0.012)); return p.mix(L.grime(p, 0.5), p.mix(f, p.mix(p.noise(5, 6), (0.2, 0.185, 0.175), (0.1, 0.085, 0.08)), q), (0.06, 0.05, 0.04)), 0.6, 0.0, p.m('MULTIPLY', f, 0.0005)
def rod(p): q = rusty(p, (0.24, 0.095, 0.06), (0.12, 0.045, 0.028)); f = p.ramp(p.noise(9, 8, 0.74, (0.5, 1, 1), 5), 0.6, 0.63); return p.mix(f, q[0], (0.48, 0.4, 0.31)), 0.85, 0.0, q[3]
def dark(p): return p.mix(p.ramp(p.noise(9, 7, 0.7), 0.4, 0.75), (0.022, 0.019, 0.018), (0.075, 0.05, 0.038)), p.lerp(p.noise(6), 0.4, 0.8), 0.1, p.m('MULTIPLY', p.noise(80, 4), 0.0005)
def pan_(p): q = rusty(p); f = p.ramp(p.m('ADD', p.noise(8, 8, 0.72), p.m('MULTIPLY', p.edges(0.01), 0.25)), 0.52, 0.64); return p.mix(f, p.mix(p.noise(6, 6), (0.32, 0.29, 0.26), (0.17, 0.14, 0.125)), p.mix(0.4, q[0], (0.34, 0.17, 0.09))), 0.75, 0.0, p.m('MULTIPLY', q[3], f)
def tyre_(p): s = p.m('MULTIPLY', p.ramp(p.m('ADD', p.nook(0.03), p.m('MULTIPLY', p.noise(14, 7, 0.75), 0.8)), 0.66, 1.0), 0.45); return p.mix(s, p.mix(p.ramp(p.noise(5, 7, 0.7), 0.3, 0.7), (0.022, 0.022, 0.026), (0.052, 0.051, 0.057)), (0.15, 0.12, 0.09)), 0.82, 0.0, p.m('MULTIPLY', p.noise(90, 5, 0.7), 0.0005)
def cord(p): return p.mix(p.noise(30, 6, 0.7), (0.26, 0.17, 0.15), (0.5, 0.38, 0.34)), 0.95, 0.0, p.m('MULTIPLY', p.noise(420, 3), 0.001)

LOOKS = {'rubber': tyre_, 'rim': rim, 'dish': dish, 'disc': some(0.34, (0.27, 0.25, 0.22)), 'tanrim': some(0.42, (0.4, 0.33, 0.25)), 'rust': rusty, 'dark': dark, 'oily': oily, 'paint': paint, 'bars': some(0.55), 'fins': fins, 'plate': some(0.3, (0.05, 0.1, 0.16)), 'letter': some(0.3, (0.5, 0.5, 0.48)), 'guard': guard, 'ochre': ochre_, 'alloy': alloy_, 'engine': some(0.34, (0.06, 0.056, 0.052)), 'cover': cover,
    'greyrust': some(0.5), 'dash': some(0.3, (0.3, 0.29, 0.26)), 'wheel': lambda p: (p.mix(p.noise(8, 6), (0.03, 0.026, 0.025), (0.09, 0.07, 0.062)), 0.6, 0.0, 0.0), 'chrome': L.steel, 'dial': L.pane, 'rod': rod, 'redend': lambda p: (p.mix(p.noise(9, 7), (0.33, 0.05, 0.03), (0.16, 0.05, 0.035)), 0.75, 0.0, 0.0), 'canister': canister, 'pipegrey': some(0.42, (0.36, 0.33, 0.3)), 'bulb': some(0.4, (0.22, 0.19, 0.175)), 'cast': cast, 'pipe': silencer, 'starter': some(0.4, (0.075, 0.065, 0.062)), 'wire': lambda p: ((0.42, 0.36, 0.55), 0.5, 0.0, 0.0), 'seat': pan_, 'rope': cord}
def fergie():
    m = Model('fergie'); [back(m, o) for o in (1, -1)]; [fore(m, o, math.radians(-7)) for o in (1, -1)]; bonnet(m); guards(m); hitch(m); casing(m); steering(m); engine(m); rear_works(m); return m.done(LOOKS, crisp=True)

if __name__ == '__main__':
    for name in sys.argv[1].split(','):
        o = globals()[name](); print(name, sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles')
        if 'look' in sys.argv:
            os.makedirs('/tmp/s', exist_ok=True)
            if os.environ.get('POSES'):
                D = np.load(os.environ['POSES'])
                for i in map(int, os.environ.get('ONLY', '0,1').split(',')): shot(o, f'/tmp/s/{name}p{i}.png', D['C'][i], D['size'][i])
                continue
            for i, (e, t, f) in enumerate((((4.4, -1.6, 1.35), (1.0, 0, 0.75), 45), ((-3.1, 2.5, 1.7), (0.8, 0.2, 0.8), 45), ((0.8, 4.2, 1.2), (0.8, 0, 0.8), 45), ((0.8, -4.2, 1.2), (0.8, 0, 0.8), 45))): picture(o, f'/tmp/s/{name}{i}.png', e, t, f, 900, 640, 12)
        else: bake(o, int(os.environ.get('SIZE', 4096)))
