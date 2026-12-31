# The campsite's Fordson Super Dexta on Higher Town Quay, St Martin's, and the bag trailer behind her, as they were in 2011. One photograph, solved with the tyre
# makers' sizes and the sea's horizon (docs/tractors.md); it shows her front and left side, so her right side and back follow others of the kind.
# x runs forward from the rear axle, y to her left, the ground is 0. A bake: SCANS=folder python dexta.py dexta (or dextacart, dextabags)
from vessel import *
from tractor import bolt, carcass, curve, hollow, place, polar, prism, ring, soft, spun
from fergie import back, casing, inter
import looks as L
P = math.pi; FAX, FY, FR = 1.865, 0.74, 0.371; HALF, F, SPLIT, TAIL = 0.258, 2.136, 1.655, 0.872; EDGE = 1.112
def crown(x): return inter(x, [0.87, 1.0, 1.4, 2.0, 2.2], [1.238, 1.25, 1.257, 1.264, 1.264])
def both(f): [f(s) for s in (1, -1)]
def across(y, h, n): return max(0.0, 1 - min(1, abs(y / h)) ** n) ** (1 / n)

def fore(m, o, steer):  # 6.00-16, its tread worn to a smooth bow with only the notches of the shoulders left, on a red disc wheel
    R, w = FR, 0.162; m.at = place((FAX, o * FY, R), steer, -o * 0.03); rim = 0.216; p = carcass(R, w, rim, 0.012); h = w / 2
    mid = [(-h * 0.84, R - 0.03), (-h * 0.74, R - 0.018)] + [(y, R - 0.0125 * (y / (h * 0.7)) ** 2 - (0.0022 if i in (4, 10) else 0)) for i, y in enumerate(np.linspace(-h * 0.7, h * 0.7, 15))] + [(h * 0.74, R - 0.018), (h * 0.84, R - 0.03)]
    spun(m, p[:4] + [(-h * 0.97, R - 0.052)] + mid + [(h * 0.97, R - 0.052)] + p[11:], 'rubber', 96); n = 44
    for k in range(n):
        for q in (1, -1):
            a = (k + (0.5 if q < 0 else 0)) * 2 * P / n; t = 0.0155 / R; F_, H = [], []
            for y, r, u in ((0.6, R - 0.0105, 0.75), (0.8, R - 0.0135, 1.0), (0.93, R - 0.03, 1.0), (1.0, R - 0.052, 0.85)): H.append([V(polar(a + d * t * u, r, q * y * h)) for d in (-1, 1)]); F_.append([V(polar(a + d * t * u * 1.15, r - 0.02, q * y * h * 0.93)) for d in (-1, 1)])
            bm = bmesh.new(); A, B = [[[bm.verts.new(p) for p in r] for r in z] for z in (H, F_)]
            for i in range(3): bm.faces.new((A[i][0], A[i][1], A[i + 1][1], A[i + 1][0])); [bm.faces.new((B[i][d], A[i][d], A[i + 1][d], B[i + 1][d])) for d in (0, 1)]
            for i in (0, 3): bm.faces.new((B[i][0], B[i][1], A[i][1], A[i][0]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.take(bm, 'rubber', smooth=False)
    e = 0.06; spun(m, [(-e - 0.007, 0.233), (-e - 0.013, 0.228), (-e - 0.004, 0.212), (-e * 0.7, 0.205), (-e * 0.35, 0.182), (e * 0.35, 0.182), (e * 0.7, 0.205), (e + 0.004, 0.212), (e + 0.013, 0.228), (e + 0.007, 0.233), (e, 0.226), (e * 0.75, 0.211), (e * 0.35, 0.189), (-e * 0.35, 0.189), (-e * 0.75, 0.211), (-e, 0.226)], 'red', 72); star = np.linspace(0, 2 * P, 73)
    m.sheet([[(math.cos(a) * r, o * y, math.sin(a) * r) for a in star] for r, y in ((0.184, 0.0), (0.176, 0.006), (0.165, 0.01), (0.152, 0.008), (0.135, 0.0), (0.12, 0.002), (0.105, 0.014), (0.092, 0.018), (0.0, 0.018))], 'red', 0.006, flip=o > 0)
    for k in range(6): a = k * P / 3 + 0.3; bolt(m, (math.cos(a) * 0.076, o * 0.018, math.sin(a) * 0.076), (0, o, 0), 0.0125, 'blue', 0.013); m.turned([(0, 0.006), (0.021, 0.006)], (math.cos(a) * 0.076, o * 0.018, math.sin(a) * 0.076), (0, o, 0), 'iron', 10)
    m.turned([(0.0, 0.05), (0.012, 0.047), (0.03, 0.036), (0.052, 0.033), (0.058, 0.028), (0.06, 0.001)], (0, o * 0.016, 0), (0, o, 0), 'blue', 28); m.turned([(-0.115, 0.03), (-0.1, 0.05), (-0.03, 0.058), (0.016, 0.058)], (0, 0, 0), (0, o, 0), 'blue', 28); m.at = Matrix()

def rows(x, zs, out=0.0):  # a slice across the bonnet: up one side, over, and down the other
    t = np.linspace(0, P / 2, 15)[1:]; cr = crown(x) + out; w = HALF + out; one = [(w, z) for z in zs] + [(w * math.cos(a) ** (2 / 2.6), EDGE + (cr - EDGE) * math.sin(a) ** (2 / 2.6)) for a in t]
    return [(x, y, z) for y, z in one] + [(x, -y, z) for y, z in one[-2::-1]]
def bonnet(m):
    # the lid, then the cover over the tank behind it: two pieces, the seam between them open by a hair
    side = [0.957, 0.962, 1.0, 1.05, 1.1]
    for a, b in ((1.085, SPLIT - 0.004), (TAIL + 0.03, 1.081)):
        xs = [a, a + 0.004] + list(np.linspace(a, b, 14))[1:-1] + [b - 0.004, b]; m.sheet([rows(x, side, -0.003 if x in (a, b) else 0) for x in xs], 'blue', 0.003)
        for q in (1, -1): m.tube([(x, q * (HALF - 0.004), 0.957) for x in np.linspace(a, b, 6)], 0.005, 'blue', 8)
    m.sheet([rows(x, side, -0.006) for x in (1.06, 1.11)] , 'dark', 0.002); m.sheet([rows(x, side, -0.006) for x in (SPLIT - 0.03, SPLIT + 0.03)], 'dark', 0.002)
    # her tail end, rounded down to the dash
    R_ = 0.03; ends = [[(TAIL + R_ - R_ * math.sin(a), y * (1 - R_ * (1 - math.cos(a)) / HALF), z - (R_ * (1 - math.cos(a)) if z > EDGE else 0)) for _, y, z in rows(TAIL + R_, side)] for a in np.linspace(0, P / 2, 7)]
    shut = [[(TAIL, y * k, 1.08 + (z - 1.08) * k) for _, y, z in ends[-1]] for k in (0.8, 0.4, 0.02)]; m.sheet(ends + shut, 'blue', 0.003, flip=True)
    both(lambda q: m.beam((TAIL + 0.05, q * (HALF + 0.001), 1.1), (SPLIT - 0.01, q * (HALF + 0.001), 1.1), 0.006, 0.003, 'blue', round=0.001))  # the crease where the lid's top is folded down
    def catch(q):  # two sprung catches a side, a bright bar standing off the panel
        for x in (1.49, 1.1): m.turned([(0, 0.013), (0.004, 0.013), (0.008, 0.008), (0.018, 0.0075), (0.02, 0.0)], (x, q * HALF, 1.042), (0, q, 0), 'chrome', 20); m.rail([(x + 0.02, q * (HALF + 0.018), 1.042), (x - 0.012, q * (HALF + 0.022), 1.043), (x - 0.062, q * (HALF + 0.015), 1.046)], 0.0062, 0.02, 'chrome')
        y, z = 0.2385, 1.187; n = V((0, q * 0.86, 0.51)).normalized(); u = V((0, -q * 0.51, 0.86)).normalized(); c = V((1.44, q * y, z)) + n * 0.001; m.slab([tuple(c + V((0.036 * math.cos(a), 0, 0)) + u * 0.0115 * math.sin(a)) for a in np.linspace(0, 2 * P, 29)[:-1]], tuple(n * 0.005), 'orange', 0.002)
        m.slab([tuple(c + V((0.04 * math.cos(a), 0, 0)) + u * 0.0145 * math.sin(a)) for a in np.linspace(0, 2 * P, 29)[:-1]], tuple(n * 0.0032), 'chrome', 0.001)
    both(catch); cowl(m)

def cowl(m):  # the nose: one deep pressing, square-shouldered above, drawn in to a chin, cut away behind for the engine
    zs = list(np.linspace(0.47, 0.6, 14)) + list(np.linspace(0.606, 1.07, 84)) + [1.085, 1.1, 1.1118, 1.1122]; r = 0.052
    def low(z): return min(1, max(0, (0.612 - z) / 0.142))
    def half(z): u = low(z); return HALF - 0.004 * (1.1 - z) / 0.5 - 0.135 * (1 - (1 - u ** 1.9) ** 0.62) + (0.0035 if z > 1.112 else 0)
    def face(z): return F - 0.075 * low(z) ** 2.2 + (0.0035 if z > 1.112 else 0)
    def cut(z): t = min(1, max(0, (0.86 - z) / 0.32)); return SPLIT + 0.27 * t ** 1.7
    def line(z):
        w, f, b = half(z), face(z), cut(z); q = min(r, w * 0.8); xs = np.linspace(b, f - 0.006 - q, 12); bow = lambda y: f - 0.006 * (abs(y) / (w - q)) ** 2
        left = [(x, w, 0) for x in xs] + [(f - 0.006 - q + q * math.sin(a), w - q + q * math.cos(a), math.sin(a)) for a in np.linspace(0, P / 2, 11)[1:]]
        return left + [(bow(y), y, 1) for y in np.linspace(w - q, q - w, 75)[1:-1]] + [(x, -y, k) for x, y, k in left[::-1]]
    skin = []; B = line(1.1122)
    lip = line(0.47)
    for u in (1.0, 0.6, 0.25): skin.append([(x - 0.03 * u * k, y * (1 - 0.12 * u), 0.47 - 0.012 * math.sin(u * P / 2)) for x, y, k in lip])
    skin += [[(x, y, z) for x, y, _ in line(z)] for z in zs]
    for a in np.linspace(0, P / 2, 17)[1:]:
        q_ = []
        for x, y, k in B: n = 2.6 + 5.4 * k ** 3; cx = min(x, F - 0.25); g, h = max(0.0, math.cos(a)) ** (2 / n), math.sin(a) ** (2 / n); X = cx + (x - cx) * g; q_.append((X, y * g, EDGE + (crown(X) - EDGE) * h))
        skin.append(q_)
    bm = bmesh.new(); v = [[bm.verts.new(p) for p in s] for s in skin]; [bm.faces.new((v[i][j], v[i][j + 1], v[i + 1][j + 1], v[i + 1][j])) for i in range(len(v) - 1) for j in range(len(B) - 1)]
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=3e-4); bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
    if sum(f.normal.x * f.calc_area() for f in bm.faces if f.calc_center_median().x > F - 0.02) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    holes = []
    for s in (1, -1): o = soft([(0.018, 1.043), (0.214, 1.03), (0.21, 0.634), (0.018, 0.626)], 0.032, 7); holes.append(((1, 2), [(s * u, w) for u, w in (o if s > 0 else o[::-1])], lambda c: c.x > F - 0.05))
    hollow(bm, holes, 0.004); m.take(bm, 'blue', smooth=True)
    both(lambda q: m.tube([(cut(z), q * (half(z) - 0.002), z) for z in np.linspace(1.1, 0.48, 30)], 0.0045, 'blue', 8))
    for s in (1, -1):  # the red mesh behind each opening, its fixing knob, and a lamp standing in it
        o = soft([(0.014, 1.046), (0.2165, 1.033), (0.2125, 0.631), (0.014, 0.622)], 0.032); m.slab([(F - 0.016, s * u, w) for u, w in o], (-0.002, 0, 0), 'mesh', 0); m.tube([(F - 0.0135, s * u, w) for u, w in o + o[:1]], 0.0035, 'meshrim', 8)
        m.turned([(0, 0.012), (0.004, 0.0125), (0.008, 0.01), (0.0095, 0.0)], (F - 0.012, s * 0.107, 1.03), (1, 0, 0), 'white', 20)
        c = (F - 0.002, s * 0.129, 0.762); m.turned([(-0.075, 0.02), (-0.07, 0.04), (-0.05, 0.06), (-0.02, 0.072), (0.012, 0.0765), (0.024, 0.0775), (0.03, 0.0765), (0.034, 0.0715), (0.0335, 0.067), (0.026, 0.0655)], c, (1, 0, 0), 'blue', 56); m.turned([(0.024, 0.069), (0.0335, 0.0685), (0.035, 0.0665), (0.0335, 0.0645)], c, (1, 0, 0), 'chrome', 56)
        m.turned([(0.026, 0.0655), (0.031, 0.06), (0.037, 0.045), (0.041, 0.025), (0.0425, 0.0)], c, (1, 0, 0), 'lens', 48); m.box((F + 0.004, F + 0.026), (s * 0.129 - 0.008, s * 0.129 + 0.008), (0.673, 0.688), 'iron', 0.003); m.turned([(-0.012, 0.004), (0.012, 0.004)], (F + 0.02, s * 0.129, 0.68), (1, 0, 0), 'iron', 10)
    m.turned([(-0.004, 0.02), (0.003, 0.02), (0.0045, 0.017), (0.002, 0.015), (0.002, 0.0)], (face(0.555) + 0.001, 0, 0.555), (1, 0, -0.25), 'blue', 28)  # the plug over the starting handle's hole
    # the badge: a bright surround with a flat foot and an arched top, red within, bright letters and a wheatsheaf standing up from it
    def shape(k):  # drawn in by k
        foot = [(-0.196, 1.1435 + k), (0.196, 1.1435 + k)]; arch = [(0.214 - k * 1.2, 1.152 + k * 0.6), (0.2205 - k, 1.166)] + [(y, 1.2385 - k - 0.032 * (abs(y) / 0.2) ** 2.6 - 0.02 * max(0, (abs(y) - 0.18) / 0.03) ** 2) for y in np.linspace(0.21 - k * 0.7, -0.21 + k * 0.7, 41)] + [(-0.2205 + k, 1.166), (-0.214 + k * 1.2, 1.152 + k * 0.6)]; return foot + arch
    lean = lambda z, d: F + 0.004 - 0.02 * max(0, z - 1.15) + d
    m.slab([(lean(z, -0.012), y, z) for y, z in shape(0)], (0.0177, 0, 0), 'badge', 0); m.tube([(lean(z, 0.0045), y, z) for y, z in shape(0.004) + shape(0.004)[:1]], 0.0062, 'chrome', 10)
    up = (-0.02, 0, 1); [m.title([(t, 0, 1)], V((lean(1.172, 0.0062), y, 1.1615)), (0, 1, 0), up, 0.037, 'letter', None, w) for t, y, w in (('SUPER', -0.108, 0.152), ('DEXTA', 0.108, 0.152))]
    e = lambda y, z, d=0.0065: (lean(z, d), y, z); m.tube([e(0.0165 * math.cos(a), 1.186 + 0.031 * math.sin(a)) for a in np.linspace(0, 2 * P, 41)], 0.0017, 'letter', 6); m.tube([e(0, 1.158), e(0, 1.212)], 0.0024, 'letter', 6)
    for k in range(4): [m.tube([e(0, 1.17 + k * 0.009), e(s * 0.006, 1.176 + k * 0.009), e(s * 0.0095, 1.186 + k * 0.008)], 0.0019, 'letter', 6) for s in (1, -1)]
    [m.tube([e(0, 1.166), e(s * 0.006, 1.162), e(s * 0.009, 1.168)], 0.0017, 'letter', 6) for s in (1, -1)]
    m.box((1.97, 2.06), (-0.2, 0.2), (0.6, 1.06), 'fins', 0.004); m.box((1.96, 2.07), (-0.205, 0.205), (1.05, 1.11), 'dark', 0.012); m.box((1.96, 2.07), (-0.205, 0.205), (0.55, 0.61), 'dark', 0.012)  # the radiator behind it all

def pipes(m):
    A, B = V((1.306, 0.13, 1.23)), V((1.258, 0.13, 2.035)); d = (B - A).normalized(); m.turned([(-0.2, 0.021), (0.085, 0.021), (0.088, 0.05), (0.094, 0.0535), (0.12, 0.054), (0.55, 0.054), (0.566, 0.052), (0.585, 0.032), (0.592, 0.0245), (0.6, 0.0215), (0.795, 0.0205), (0.797, 0.018), (0.72, 0.0175), (0.72, 0.0)], A, d, 'pipe', 40)
    m.turned([(-0.004, 0.036), (0.006, 0.036), (0.008, 0.03)], A + V((0, 0, 0.018)), d, 'pipe', 28)  # and its rain flap, blown half open
    h = B + d * -0.02 + V((-0.024, 0, 0.012)); m.turned([(-0.014, 0.0065), (0.014, 0.0065)], h, (0, 1, 0), 'pipe', 12); n = V((0.42, 0, 0.9)); m.turned([(0, 0.0245), (0.003, 0.0245), (0.004, 0.02)], h + V((0.024, 0, 0.004)), V((-0.36, 0, 0.93)), 'pipe', 28); m.box((h.x - 0.05, h.x), (0.124, 0.136), (h.z - 0.004, h.z + 0.002), 'pipe', 0.001)
    c = (1.165, -0.175, 0); m.turned([(1.1, 0.0265), (1.375, 0.0265), (1.376, 0.05), (1.372, 0.058), (1.382, 0.061), (1.398, 0.0605), (1.418, 0.052), (1.436, 0.034), (1.444, 0.014), (1.446, 0.0)], c, (0, 0, 1), 'blue', 40); m.turned([(1.228, 0.034), (1.236, 0.034), (1.238, 0.028)], c, (0, 0, 1), 'blue', 28)

def axle(m):  # a pressed beam in three pieces, bolted at whichever hole suits the row, a knuckle and its kingpin at each end
    m.box((1.8, 1.94), (-0.085, 0.085), (0.5, 0.63), 'blue', 0.02); m.turned([(-0.09, 0.032), (0.09, 0.032), (0.1, 0.024)], (FAX, 0, 0.6), (1, 0, 0), 'blue', 24); m.box((1.72, 2.02), (-0.13, 0.13), (0.44, 0.52), 'dark', 0.025); both(lambda q: m.beam((1.62, q * 0.11, 0.42), (1.98, q * 0.11, 0.55), 0.03, 0.09, 'blue'))
    def one(q):
        z0, z1 = 0.562, 0.64; y0, y1 = 0.0, 0.565; web = FAX + 0.012
        def pressed(x, a, b, z0, z1): f = [(-0.026, z0 + 0.002), (-0.004, z0), (0.012, z0 + 0.003), (0.015, z0 + 0.009), (0.009, z0 + 0.016), (0.002, z0 + 0.02), (0.002, (z0 + z1) / 2 - 0.013), (0.006, (z0 + z1) / 2 - 0.01), (0.006, (z0 + z1) / 2 + 0.01), (0.002, (z0 + z1) / 2 + 0.013), (0.002, z1 - 0.02), (0.009, z1 - 0.016), (0.015, z1 - 0.009), (0.012, z1 - 0.003), (-0.004, z1), (-0.026, z1 - 0.002)]; m.sheet([[(x + d, q * y, z) for d, z in f] for y in (a, a + 0.004, (a + b) / 2, b - 0.004, b)], 'blue', 0.006, flip=q > 0)
        pressed(web - 0.014, 0.02, 0.4, z0 - 0.004, z1 + 0.004); pressed(web, 0.275, y1, z0, z1)
        for y in (0.293, 0.38, 0.435, 0.485): m.turned([(0, 0.0105), (0.0012, 0.0102), (0.0012, 0.0)], (web + 0.0128, q * y, 0.601), (1, 0, 0), 'gap', 18)
        for y, k in ((0.337, 0.0), (0.24, -0.014), (0.532, 0.0)): m.turned([(0, 0.019), (0.003, 0.018)], (web + 0.006 + k, q * y, 0.601), (1, 0, 0), 'blue', 20); bolt(m, (web + 0.009 + k, q * y, 0.601), (1, 0, 0), 0.0145, 'blue', 0.012); m.turned([(-0.012, 0.012), (0.0, 0.012)], (web - 0.03, q * y, 0.601), (1, 0, 0), 'iron', 12)
        # the knuckle: a forging that is deep where it meets the beam and thin at its foot
        prof = [(0.545, 0.648), (0.6, 0.655), (0.643, 0.652), (0.647, 0.6), (0.646, 0.5), (0.65, 0.4), (0.648, 0.372), (0.618, 0.37), (0.612, 0.4), (0.604, 0.48), (0.588, 0.535), (0.56, 0.556), (0.545, 0.558)]; m.slab([(FAX - 0.022, q * y, z) for y, z in prof], (0.04, 0, 0), 'blue', 0.008)
        k = (FAX - 0.002, q * 0.63, 0); m.turned([(0.36, 0.02), (0.366, 0.028), (0.43, 0.029), (0.5, 0.025), (0.64, 0.026), (0.662, 0.031), (0.672, 0.031)], k, (0, 0, 1), 'blue', 24); m.turned([(0.675, 0.034), (0.7, 0.034), (0.704, 0.026), (0.712, 0.014), (0.718, 0.012)], k, (0, 0, 1), 'blue', 24); m.box((FAX - 0.03, FAX + 0.026), sorted((q * 0.6, q * 0.665)), (0.352, 0.39), 'blue', 0.012); m.tube([(FAX, q * 0.63, FR), (FAX, q * 0.7, FR)], 0.026, 'iron', 16)
        # the steering arm back to its ball, the rod from there to the drop arm, and the stay from the axle to the bell housing
        b = V((1.695, q * 0.43, 0.688)); m.beam((FAX - 0.0, q * 0.625, 0.688), b, 0.036, 0.017, 'blue', round=0.006); m.turned([(-0.013, 0.022), (0.013, 0.022)], b, (0, 0, 1), 'blue', 20); b2 = b + V((0, 0, 0.04)); m.turned([(-0.02, 0.012), (-0.015, 0.024), (0.0, 0.027), (0.015, 0.022), (0.021, 0.008), (0.03, 0.007)], b2, (0, 0, 1), 'blue', 22); m.tube([b, b2], 0.01, 'iron', 10)
        d = V((0.99, q * 0.262, 0.735)); m.tube([b2, b2.lerp(d, 0.12)], 0.0175, 'iron', 14); m.tube([b2.lerp(d, 0.11), b2.lerp(d, 0.93)], 0.0155, 'rod', 14); m.tube([b2.lerp(d, 0.92), d], 0.0175, 'iron', 14); m.turned([(-0.022, 0.022), (0, 0.026), (0.022, 0.02)], d, (0, q, 0), 'blue', 20); [m.turned([(-0.012, 0.022), (0.012, 0.022)], b2.lerp(d, t), d - b2, 'blue', 12) for t in (0.13, 0.91)]
        top = V((1.02, q * 0.225, 0.925)); m.beam(top, d, 0.04, 0.02, 'blue', up=(0, 1, 0), round=0.007); m.turned([(-0.05, 0.034), (0.012, 0.034), (0.018, 0.026), (0.03, 0.018)], top, (0, q, 0), 'blue', 24); s = V((1.835, q * 0.45, 0.574)); e = V((1.1, q * 0.2, 0.52)); m.tube([s, e], 0.021, 'blue', 18); m.turned([(-0.03, 0.03), (0.02, 0.03)], e, (0, q, 0), 'blue', 20); m.box((1.815, 1.855), sorted((q * 0.42, q * 0.48)), (0.535, 0.6), 'blue', 0.01)
    both(one)

def works(m):  # over the shared casting (fergie.py) her own three-cylinder diesel, steering box and tins; her left side is the photographed one
    c = lambda *p: curve(p, 7); casing(m, 0.4); m.box((1.27, 1.86), (-0.125, 0.125), (0.42, 0.93), 'engine', 0.02); m.box((1.3, 1.83), (-0.13, 0.13), (0.385, 0.43), 'blue', 0.02); m.box((1.28, 1.84), (-0.115, 0.115), (0.925, 1.02), 'engine', 0.012); m.box((1.32, 1.8), (-0.08, 0.08), (1.015, 1.085), 'blue', 0.02)
    [bolt(m, (x, y, 1.02), (0, 0, 1), 0.01, 'iron', 0.012) for x in np.linspace(1.3, 1.82, 7) for y in (-0.098, 0.098)]; [bolt(m, (x, q * 0.13, 0.42), (0, q, 0), 0.008, 'iron') for x in np.linspace(1.33, 1.8, 8) for q in (1, -1)]
    # left: the exhaust manifold, its bend up into the silencer, a filter, the breather and the tin box under the bonnet's edge
    m.tube(c((1.36, 0.13, 0.965), (1.4, 0.18, 0.96), (1.55, 0.19, 0.955), (1.72, 0.18, 0.96), (1.77, 0.13, 0.965)), 0.031, 'cast', 18); [m.box((x - 0.032, x + 0.032), (0.11, 0.165), (0.93, 0.995), 'cast', 0.01) for x in (1.38, 1.56, 1.74)]; m.tube(c((1.42, 0.19, 0.965), (1.36, 0.19, 1.0), (1.315, 0.155, 1.06), (1.31, 0.13, 1.15)), 0.027, 'cast', 18)
    m.turned([(0.6, 0.02), (0.605, 0.045), (0.62, 0.05), (0.76, 0.05), (0.765, 0.054), (0.79, 0.054), (0.8, 0.03)], (1.42, 0.185, 0), (0, 0, 1), 'blue', 32); m.box((1.37, 1.47), (0.1, 0.2), (0.795, 0.835), 'blue', 0.012); m.tube(c((1.62, 0.15, 0.9), (1.64, 0.2, 0.84), (1.64, 0.2, 0.62), (1.6, 0.18, 0.5)), 0.013, 'blue', 12); m.turned([(-0.02, 0.022), (0.012, 0.022)], (1.72, 0.14, 0.66), (0, 1, 0), 'blue', 20)
    m.box((1.03, 1.23), (0.128, 0.246), (0.84, 0.965), 'tin', 0.008); m.box((1.028, 1.232), (0.126, 0.249), (0.93, 0.945), 'tin', 0.003); m.tube(c((1.05, 0.235, 0.85), (1.02, 0.25, 0.79), (1.0, 0.22, 0.74), (0.95, 0.16, 0.72)), 0.005, 'cable', 8)
    # right: pump, dynamo, starter and the two fuel filters, as others of the kind have them
    m.box((1.5, 1.68), (-0.2, -0.12), (0.66, 0.79), 'blue', 0.015); [m.turned([(0, 0.013), (0.03, 0.013), (0.034, 0.009), (0.05, 0.007)], (x, -0.17, 0.79), (0, 0, 1), 'iron', 12) for x in (1.53, 1.59, 1.65)]; [m.tube(c((x, -0.17, 0.835), (x + 0.02, -0.19, 0.93), (x + 0.03, -0.17, 1.01), (x + 0.02, -0.1, 1.05)), 0.0035, 'iron', 6) for x in (1.53, 1.59, 1.65)]; m.turned([(0, 0.048), (0.05, 0.05), (0.06, 0.036)], (1.68, -0.16, 0.725), (1, 0, 0), 'blue', 28)
    m.turned([(-0.12, 0.02), (-0.118, 0.054), (0.1, 0.054), (0.106, 0.046)], (1.73, -0.215, 0.895), (1, 0, 0), 'blue', 32); m.turned([(0.11, 0.04), (0.116, 0.047), (0.123, 0.036), (0.13, 0.047), (0.136, 0.044), (0.136, 0)], (1.73, -0.215, 0.895), (1, 0, 0), 'iron', 28); m.turned([(0, 0.05), (0.002, 0.06), (0.21, 0.06), (0.22, 0.045), (0.25, 0.04), (0.252, 0)], (1.275, -0.2, 0.62), (1, 0, 0), 'blue', 32)
    for x in (1.3, 1.41): m.turned([(0.8, 0.012), (0.805, 0.04), (0.89, 0.042), (0.895, 0.046), (0.925, 0.046), (0.935, 0.02)], (x, -0.19, 0), (0, 0, 1), 'blue', 28)
    m.turned([(0.83, 0.02), (0.835, 0.06), (0.95, 0.062), (0.955, 0.066), (0.97, 0.066), (1.0, 0.05), (1.14, 0.045)], (1.165, -0.178, 0), (0, 0, 1), 'blue', 32); m.tube(c((1.2, -0.15, 1.06), (1.3, -0.16, 1.07), (1.42, -0.15, 1.04), (1.48, -0.11, 1.0)), 0.024, 'dark', 14)
    belt = [(1.88, 0.05, 0.92), (1.88, 0.075, 0.56), (1.88, 0.0, 0.49), (1.88, -0.07, 0.55), (1.88, -0.25, 0.87), (1.88, -0.235, 0.935), (1.88, 0.0, 0.975), (1.88, 0.05, 0.92)]; m.tube(belt, 0.0065, 'dark', 6); m.turned([(0, 0.08), (0.03, 0.08)], (1.866, 0, 0.565), (1, 0, 0), 'blue', 28); m.turned([(0, 0.055), (0.05, 0.05)], (1.866, 0, 0.92), (1, 0, 0), 'blue', 24)
    for t in np.linspace(0, 2 * P, 5)[:-1] + 0.4: m.slab([(1.93, *(lambda k, j: (k * r - j * q, 0.87 + j * r + k * q))(math.cos(t), math.sin(t))) for r, q in ((0.04, -0.018), (0.17, -0.045), (0.17, 0.045), (0.04, 0.018))], (0.003, 0, 0), 'blue', 0)
    m.tube(c((1.8, 0.02, 1.05), (1.88, 0.03, 1.09), (1.98, 0.03, 1.08)), 0.022, 'dark', 12); m.tube(c((1.8, 0.12, 0.62), (1.88, 0.16, 0.57), (1.98, 0.14, 0.58)), 0.022, 'dark', 12)
    # the steering box on the bell housing, up under the tank; the dash; the wheel
    m.box((0.92, 1.1), (-0.165, 0.165), (0.8, 0.98), 'blue', 0.03); m.box((0.96, 1.05), (-0.21, 0.21), (0.87, 0.975), 'blue', 0.025); m.tube([(0.985, 0, 0.95), (0.77, 0, 1.24)], 0.03, 'blue', 20)
    both(lambda q: (m.box((0.955, 1.07), sorted((q * 0.13, q * 0.205)), (0.56, 0.93), 'blue', 0.018), [bolt(m, (1.012, q * 0.205, z), (0, q, 0), 0.0125, 'blue', 0.01) for z in (0.6, 0.72, 0.84)]))
    k = V((0.69, 0, 1.345)); n = V((-0.454, 0, 0.891)).normalized(); u = V((0, 1, 0)); w = n.cross(u); R_ = 0.208; m.tube([k + (u * math.cos(a) + w * math.sin(a)) * R_ for a in np.linspace(0, 2 * P, 81)], 0.0125, 'wheel', 14, ends=False); m.turned([(-0.06, 0.022), (-0.04, 0.034), (-0.012, 0.034), (-0.004, 0.026), (0.004, 0.02), (0.008, 0.001)], k - n * 0.012, n, 'wheel', 28)
    for a in (0.35, 0.35 + 2 * P / 3, 0.35 + 4 * P / 3): d = u * math.cos(a) + w * math.sin(a); m.tube(curve([k - n * 0.03 + d * 0.025, k - n * 0.032 + d * 0.1, k - n * 0.014 + d * 0.17, k + d * 0.206], 5), 0.0085, 'wheel', 10)
    foot = V((0.86, 0, 1.13)); t = k - n * 0.06; m.tube([t, foot], 0.021, 'blue', 20); m.turned([(-0.03, 0.075), (0.0, 0.07), (0.018, 0.045), (0.05, 0.03)], (0.862, 0, 1.17), t - foot, 'blue', 32); m.tube([k - n * 0.055, k + V((0.05, -0.1, -0.0)), (0.9, -0.2, 1.325)], 0.0055, 'blue', 10); m.turned([(-0.012, 0.007), (0.012, 0.008), (0.016, 0.002)], (0.9, -0.2, 1.325), (0.5, -0.5, 0), 'wheel', 12)
    for y, z, r in ((0.0, 1.04, 0.043), (0.11, 1.05, 0.028), (-0.11, 1.05, 0.028), (0.165, 1.0, 0.017)): m.turned([(0, r), (0.007, r), (0.01, r * 0.92), (0.006, r * 0.87)], (TAIL - 0.001, y, z), (-1, 0, 0), 'chrome', 32); m.turned([(0.0055, r * 0.88), (0.006, 0)], (TAIL - 0.001, y, z), (-1, 0, 0), 'dial', 28)

def cab(m):  # what is round the seat
    m.turned([(-0.22, 0.075), (-0.2, 0.095), (0.0, 0.1), (0.18, 0.1), (0.2, 0.08)], (0.0, 0.0, 0.87), (0, 1, 0), 'blue', 28); both(lambda q: m.turned([(0.2, 0.1), (0.24, 0.125), (0.34, 0.15), (0.385, 0.16), (0.395, 0.15), (0.4, 0.05)], (0, 0, 0.634), (0, q, 0), 'blue', 40))
    T = np.linspace(0, 2 * P, 65)[:-1]; Q = np.linspace(0, 1, 18)[1:]
    def pan(r, t):  # a dished steel pan, high behind and cut away for the legs
        c, s = math.cos(t), math.sin(t); x = 0.215 * math.copysign(abs(c) ** 0.8, c); y = 0.228 * math.copysign(abs(s) ** 0.8, s); hi = 0.05 + 0.13 * max(0, -c) ** 1.5 + 0.02 * abs(s); return (0.2 + x * r, y * r, 0.98 + hi * r ** 3 - 0.014 * math.exp(-(y * r / 0.05) ** 2) * (1 - r) + 0.018 * max(0, c) * r * math.exp(-(y / 0.06) ** 2))
    bm = bmesh.new(); v = [[bm.verts.new(pan(r, t)) for t in T] for r in Q]; o = bm.verts.new(pan(0.0, 0)); k = len(T); [bm.faces.new((o, v[0][j], v[0][(j + 1) % k])) for j in range(k)]; [bm.faces.new((v[i][j], v[i + 1][j], v[i + 1][(j + 1) % k], v[i][(j + 1) % k])) for i in range(len(Q) - 1) for j in range(k)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
    if o.normal.z < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.normal_update(); hollow(bm, [], 0.004); m.take(bm, 'blue', smooth=True); m.tube([pan(1, t) for t in list(T) + [T[0]]], 0.0065, 'blue', 8); m.beam((0.24, 0, 0.965), (0.0, 0, 0.88), 0.06, 0.012, 'blue'); [m.tube([(0.1, q * 0.08, 0.97), (0.1, q * 0.08, 0.93), (0.1, q * 0.08, 0.89)], 0.018, 'iron', 12) for q in (1, -1)]
    m.tube(curve([(0.42, 0.14, 0.84), (0.44, 0.17, 0.95), (0.36, 0.22, 1.08)], 6), 0.009, 'blue', 10); m.turned([(-0.018, 0.01), (0, 0.019), (0.018, 0.008)], (0.355, 0.223, 1.09), (-0.4, 0.2, 0.9), 'white', 16); m.tube([(0.2, -0.14, 0.86), (0.24, -0.2, 1.0), (0.2, -0.22, 1.09)], 0.008, 'blue', 10); m.turned([(-0.016, 0.01), (0, 0.017), (0.016, 0.008)], (0.2, -0.22, 1.1), (0, 0, 1), 'wheel', 16)
    def side(q):
        # the footboard: a sheet of ply on her left, bare to the weather, on two steel bearers; the pedals above it
        for x in (0.52, 0.86): m.beam((x, q * 0.12, 0.528), (x, q * 0.47, 0.528), 0.04, 0.012, 'blue')
        m.box((0.43, 0.94), sorted((q * 0.2, q * 0.49)), (0.536, 0.55), 'ply', 0.002); m.beam((0.43, q * 0.485, 0.528), (0.94, q * 0.485, 0.528), 0.02, 0.014, 'blue')
        m.turned([(0.1, 0.02), (0.46, 0.02)], (0.5, 0, 0.64), (0, q, 0), 'blue', 16); a = V((0.55, q * 0.2, 0.65)); b = V((0.86, q * 0.3, 0.695)); m.tube(curve([a, (0.7, q * 0.22, 0.66), b], 6), 0.014, 'blue', 12); m.box((b.x - 0.035, b.x + 0.035), sorted((b.y - 0.05, b.y + 0.05)), (b.z, b.z + 0.012), 'blue', 0.004)
        # the mudguard: a shell over the tyre whose lip narrows to nothing as it comes down in front, a flat stay up its inner side
        A = np.radians(np.linspace(-9, 166, 100)); J = np.linspace(0, 1, 22)
        def at(a, j):
            d = math.degrees(a); lip = inter(d, [-9, 12, 24, 34, 43, 52, 64, 90, 145, 166], [0.445, 0.487, 0.53, 0.61, 0.7, 0.745, 0.76, 0.755, 0.745, 0.62]) - (0.03 if q < 0 else 0); end = min(1, (d + 9) / 10, (166 - d) / 22); R = 0.672 - 0.1 * (1 - math.sqrt(max(0, 1 - (1 - max(0, end)) ** 2))); inn = 0.41 + max(-0.02, 0.16 * (0.634 + R * math.sin(a) - 0.55)); inn = min(inn, 0.53); c = max(0.03, min(0.1, (lip - inn) * 0.9)); low = max(0.14, 0.5 * abs(math.cos(a)) ** 1.6)
            if j < 0.62:  # over the top, falling a little to the lip, and round the inner corner
                u = j / 0.62; ys = lip + (inn + 0 - lip) * math.sin(u * P / 2) ** 1.0; r = R + 0.004 - 0.012 * (1 - u) ** 2 - c * max(0, (u - 0.45) / 0.55) ** 2.6
            else: u = (j - 0.62) / 0.38; ys = inn - 0.006 * math.sin(u * P); r = (R + 0.004 - c) * (1 - u) + low * u
            return (math.cos(a) * r, q * ys, 0.634 + math.sin(a) * r)
        m.sheet([[at(a, j) for j in J] for a in A], 'blue', 0.0035, flip=q < 0); m.tube([V(at(a, 0)) for a in A], 0.0055, 'blue', 8)
        a, b = V((0.56, q * 0.392, 0.54)), V((0.25, q * 0.51, 1.355)); m.slab([tuple(a), tuple(b), tuple(b + V((0, q * 0.034, 0))), tuple(a + V((0, q * 0.034, 0)))], (-0.006, 0, 0), 'bluelit', 0.002); [bolt(m, a.lerp(b, t) + V((0.001, q * 0.017, 0)), (1, 0, 0.3), 0.009, 'blue', 0.007) for t in (0.12, 0.45, 0.8)]
        m.beam((0.05, q * 0.4, 0.68), (0.05, q * 0.47, 1.0), 0.05, 0.008, 'blue', up=(0, 1, 0)); m.box((0.0, 0.1), sorted((q * 0.3, q * 0.42)), (0.66, 0.685), 'blue', 0.006)
        m.turned([(-0.02, 0.012), (0, 0.012)], (-0.01, q * 0.715, 1.315), (0, 0, 1), 'iron', 12)
        if q > 0: m.turned([(-0.024, 0.02), (-0.02, 0.029), (0.0, 0.031), (0.004, 0.027)], (-0.01, 0.722, 1.342), (1, 0, 0), 'iron', 28); m.turned([(0.002, 0.027), (0.008, 0.022), (0.011, 0.0)], (-0.01, 0.722, 1.342), (1, 0, 0), 'tail', 28); m.turned([(0.024, 0.027), (0.034, 0.02), (0.037, 0)], (-0.01, 0.722, 1.342), (-1, 0, 0), 'tail', 28)
        else: m.box((-0.3, -0.27), (-0.86, -0.74), (1.1, 1.2), 'rustplate', 0.006); m.box((-0.3, -0.24), (-0.78, -0.72), (1.13, 1.17), 'iron', 0.004)
    both(side); e = V((-0.86, 0, 0.44)); m.beam((-0.79, -0.36, 0.39), (-0.79, 0.36, 0.39), 0.05, 0.03, 'blue'); m.box((-0.9, -0.76), (-0.04, 0.04), (0.405, 0.425), 'iron', 0.006); m.turned([(-0.06, 0.012), (0.075, 0.012), (0.08, 0.02), (0.09, 0.02)], (-0.86, 0, 0.415), (0, 0, 1), 'iron', 14); m.tube([(0.02, 0, 0.95), (-0.3, 0, 0.72), (-0.72, 0, 0.5)], 0.014, 'iron', 12)

# ---- the trailer: a box of blue steel angle and white ply on one axle, galvanised rails, a tall frame at the back with a farm hurdle lashed into it
CX, CW, CL = 1.816, 0.6075, 2.5022; FRONT, BACK = CX, CX - CL
def cartwheel(m, o):
    R, w = 0.342, 0.183; m.at = place((0, o * 0.75, R)); h = w / 2; p = carcass(R - 0.008, w, 0.205, 0.012); spun(m, p, 'rubber', 88); n = 52
    for k in range(n):
        for i, (y0, y1) in enumerate(((-0.8, -0.44), (-0.36, -0.04), (0.04, 0.36), (0.44, 0.8))):
            a = (k + 0.5 * (i % 2)) * 2 * P / n; t = P / n * 0.8; s = 0.3 * t * (1 if i in (0, 2) else -1); top = lambda y: R - 0.012 * (abs(y) / 0.8) ** 2; q = [(a - t - s, y0), (a + t - s, y0), (a + t + s, y1), (a - t + s, y1)]; m.take((lambda bm: ([bm.faces.new([v[i] for i in f]) for v in [[bm.verts.new(polar(b, top(y) - d, y * h)) for d in (0.014, 0.0) for b, y in q]] for f in ((4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))], bmesh.ops.recalc_face_normals(bm, faces=bm.faces), bm)[-1])(bmesh.new()), 'rubber', smooth=False)
    e = 0.066; spun(m, [(-e - 0.007, 0.222), (-e - 0.012, 0.217), (-e, 0.2), (-e * 0.4, 0.176), (e * 0.4, 0.176), (e, 0.2), (e + 0.012, 0.217), (e + 0.007, 0.222), (e, 0.214), (e * 0.8, 0.202), (e * 0.4, 0.183), (-e * 0.4, 0.183), (-e * 0.8, 0.202), (-e, 0.214)], 'blue', 64)
    m.sheet([[(math.cos(a) * r, o * y, math.sin(a) * r) for a in np.linspace(0, 2 * P, 65)] for r, y in ((0.178, 0.004), (0.165, 0.016), (0.14, 0.022), (0.115, 0.012), (0.1, 0.016), (0.0, 0.016))], 'blue', 0.005, flip=o > 0); [m.turned([(0.0, 0.016), (0.0015, 0.0)], (math.cos(a) * 0.152, o * 0.0185, math.sin(a) * 0.152), (0, o, 0), 'gap', 14) for a in np.linspace(0, 2 * P, 9)[:-1]]
    for a in np.linspace(0, 2 * P, 5)[:-1] + 0.5: m.turned([(0, 0.012), (0.018, 0.0115), (0.022, 0.006)], (math.cos(a) * 0.052, o * 0.016, math.sin(a) * 0.052), (0, o, 0), 'silver', 6)
    m.turned([(0, 0.04), (0.03, 0.038), (0.042, 0.03), (0.046, 0.001)], (0, o * 0.016, 0), (0, o, 0), 'silver', 28); m.turned([(-0.1, 0.03), (-0.09, 0.055), (0.0, 0.06)], (0, 0, 0), (0, o, 0), 'iron', 24); m.at = Matrix()
def dextacart():
    m = Vessel('dextacart'); both(lambda q: cartwheel(m, q)); W, z0, zm, zt, zh = CW, 0.377, 1.282, 2.061, 2.41; t = 0.05
    def post(x, q, a, b, mat='blue'):  # angle iron, its corner outwards
        s = 1 if x > 0 else -1; m.box(sorted((x, x - s * t)), sorted((q * W, q * (W - 0.006))), (a, b), mat, 0.0015); m.box(sorted((x, x - s * 0.006)), sorted((q * W, q * (W - t))), (a, b), mat, 0.0015)
    for q in (1, -1):
        post(FRONT, q, z0, zt); m.box((BACK, BACK + 0.045), sorted((q * W, q * (W - 0.045))), (z0, zh), 'blue', 0.004); m.box((BACK + 0.052, BACK + 0.094), sorted((q * (W + 0.002), q * (W - 0.02))), (z0, zh - 0.06), 'blue', 0.004)
        for z, h in ((z0, 0.045), (zm - 0.052, 0.052)): m.box((BACK, FRONT), sorted((q * W, q * (W - 0.006))), (z, z + h), 'blue', 0.0015); m.box((BACK, FRONT), sorted((q * W, q * (W - 0.05))), (z if z < 1 else z + h - 0.006, (z if z < 1 else z + h - 0.006) + 0.006), 'blue', 0.0015)
        for a, b in ((BACK + 0.09, CX - 1.75), (CX - 1.75, CX - 0.93), (CX - 0.93, FRONT - 0.006)): [m.box((a, b), sorted((q * (W - 0.007), q * (W - 0.019))), z, 'ply2', 0.001) for z in ((z0 + 0.01, 0.9595), (0.9615, zm - 0.01))]
        for x in (CX - 0.93, CX - 1.75): m.box((x - 0.022, x + 0.022), sorted((q * (W + 0.004), q * (W - 0.006))), (z0, zm), 'blue', 0.0015)
        for z in (1.49, 1.68, 1.87, zt - 0.014): m.tube([(FRONT - 0.02, q * (W - 0.026), z), (BACK + 0.02, q * (W - 0.026), z)], 0.0135, 'galv', 12)
        for x, z in ((CX - 0.24, 1.115), (CX - 1.41, 1.165)): m.box((x - 0.018, x + 0.018), sorted((q * (W + 0.001), q * (W + 0.006))), (z, 1.36), 'blue', 0.0015); m.tube([(x, q * (W - 0.012), 1.25), (x, q * (W - 0.012), zt - 0.004)], 0.0135, 'galv', 12); [m.turned([(0, 0.009), (0.005, 0.008)], (x, q * (W + 0.006), k), (0, q, 0), 'iron', 10) for k in (z + 0.03, 1.3)]
        for z in (1.49, 1.68, 1.87): bolt(m, (FRONT - 0.026, q * W, z), (0, q, 0), 0.01, 'iron', 0.008); bolt(m, (FRONT, q * (W - 0.028), z), (1, 0, 0), 0.01, 'iron', 0.008)
        m.beam((0.35, q * 0.44, 0.35), (-0.4, q * 0.44, 0.35), 0.05, 0.045, 'blue'); m.box((-0.07, 0.07), sorted((q * 0.4, q * 0.48)), (0.32, 0.36), 'iron', 0.006); m.beam((FRONT + 0.0, q * 0.42, 0.4), (2.62, q * 0.03, 0.425), 0.045, 0.06, 'blue')
    for z, h in ((z0, 0.045), (zm - 0.052, 0.052)): m.box((FRONT - 0.006, FRONT), (-W, W), (z, z + h), 'blue', 0.0015); m.box((BACK, BACK + 0.006), (-W, W), (z, z + h), 'blue', 0.0015) if z < 1 else None
    for z in (0.86, 1.05, 1.49, 1.68, 1.87, zt - 0.014): m.tube([(FRONT - 0.028, -W + 0.01, z), (FRONT - 0.028, W - 0.01, z)], 0.0135, 'galv', 12)
    m.box((FRONT - 0.018, FRONT - 0.007), (-W + 0.01, W - 0.01), (0.42, 0.68), 'ply2', 0.001); m.box((BACK, BACK + 0.05), (-W, W), (zh - 0.05, zh), 'blue', 0.003)
    m.box((BACK + 0.01, FRONT - 0.01), (-W + 0.02, W - 0.02), (z0 + 0.012, z0 + 0.03), 'floor', 0.001); [m.box((x - 0.025, x + 0.025), (-W + 0.01, W - 0.01), (z0 - 0.045, z0 + 0.01), 'blue', 0.003) for x in (FRONT - 0.03, 0.9, 0.35, -0.4, BACK + 0.03)]; m.tube([(0, -0.66, 0.342), (0, 0.66, 0.342)], 0.024, 'iron', 16)
    m.beam((FRONT - 0.03, 0, 0.36), (2.68, 0, 0.425), 0.06, 0.06, 'blue'); m.turned([(-0.013, 0.03), (-0.013, 0.05), (0.013, 0.05), (0.013, 0.03), (-0.013, 0.03)], (2.722, 0, 0.445), (0, 0, 1), 'iron', 28); m.box((2.64, 2.69), (-0.025, 0.025), (0.42, 0.465), 'iron', 0.006); m.tube([(2.42, 0.09, 0.3), (2.42, 0.09, 0.62)], 0.022, 'iron', 14); m.box((2.39, 2.45), (0.04, 0.12), (0.39, 0.45), 'iron', 0.006)
    # the hurdle that shuts the back: posts and rails gone grey, with sheep mesh stapled to them
    x = BACK + 0.12; [m.box((x - 0.02, x + 0.02), (y - 0.04, y + 0.04), (z0 + 0.04, 2.32), 'post', 0.004) for y in (-0.52, 0.52)]; m.box((x - 0.018, x + 0.018), (-0.12, -0.05), (z0 + 0.08, 2.3), 'post', 0.004); [m.box((x + 0.02, x + 0.05), (-0.55, 0.55), (z - 0.045, z + 0.045), 'post', 0.004) for z in (2.27, 1.32, 0.52)]
    for y in np.arange(-0.5, 0.51, 0.1): m.tube([(x + 0.053, y, 0.5), (x + 0.053, y, 2.3)], 0.0016, 'galv', 5)
    for z in np.arange(0.55, 2.3, 0.1): m.tube([(x + 0.055, -0.55, z), (x + 0.055, 0.55, z)], 0.0016, 'galv', 5)
    return m.done(LOOKS, crisp=True)

# ---- the load, as the photograph has it from the front and the left; what is behind is judged
def dextabags():
    import bags as B
    B.WALL, B.X0, B.X1 = CW - 0.045, BACK + 0.19, FRONT - 0.05; m = Model('dextabags'); b = lambda *a, **k: B.bag(m, *a, **k); f = FRONT - 0.2; up = P / 2
    # seen through the front rails: black rucksacks stood at her right, a purple holdall and a flowered one across the middle, shopping at her left
    b((f - 0.05, -0.38, 1.72), (0.33, 0.17, 0.16), 'ink', (0, up, 0), 0.5, 0.09, (-0.35, 0.3)); b((f, -0.36, 1.36), (0.24, 0.17, 0.15), 'navy', (0, 0.2, up), 0.5, 0.08, (0.2,)); b((f, -0.2, 1.57), (0.17, 0.15, 0.17), 'purple', (0, 0, up), 0.45, 0.06, (-0.5, 0.5), True, True, 'purple')
    b((f + 0.01, 0.13, 1.6), (0.23, 0.14, 0.15), 'flower', (0, 0.06, up), 0.45, 0.06, (0.0,), True, True, 'pinkstrap'); b((f - 0.02, 0.05, 1.33), (0.33, 0.17, 0.13), 'ink', (0, 0, up), 0.5, 0.08, (-0.2, 0.4), True); b((f + 0.06, 0.1, 1.83), (0.15, 0.065, 0.055), 'sky', (0, up - 0.25, 0.2), 0.55, 0.08, (-0.4, 0.0, 0.4))
    b((f - 0.02, 0.43, 1.6), (0.15, 0.13, 0.12), 'carrier', (0, 0, up), 0.7, 0.2); b((f, 0.42, 1.42), (0.16, 0.14, 0.11), 'carrier', (0, 0.1, up), 0.7, 0.2); b((f - 0.02, 0.36, 1.2), (0.21, 0.17, 0.17), 'shopblue', (0, 0, up), 0.6, 0.16, (-0.3, 0.3), handle=True, strapmat='white'); b((f - 0.04, 0.38, 1.9), (0.18, 0.15, 0.13), 'ink', (0, 0.1, up), 0.55, 0.1, (0.1,)); b((f - 0.1, -0.02, 1.87), (0.24, 0.17, 0.12), 'charcoal', (0, 0, up), 0.6, 0.12, (0.3,)); b((f - 0.12, 0.17, 1.76), (0.2, 0.16, 0.12), 'lime', (0, 0, up), 0.5, 0.1)
    b((f - 0.03, -0.3, 1.08), (0.24, 0.17, 0.16), 'white', (0, 0, up), 0.6, 0.14); b((f - 0.03, 0.05, 1.02), (0.22, 0.17, 0.2), 'ink', (0, 0, up), 0.5, 0.1); b((f - 0.03, -0.25, 0.72), (0.3, 0.17, 0.2), 'navy', (0, 0, up), 0.45, 0.07, (0.2,)); b((f - 0.03, 0.3, 0.75), (0.28, 0.17, 0.22), 'charcoal', (0, 0, up), 0.45, 0.07, (-0.2,))
    # along her left side towards the back: the green crate on top, carriers, black sacks, a red tub
    x = f - 0.4; bx = lambda c, h, mat, a: m.box((c[0] - h[0], c[0] + h[0]), (c[1] - h[1], c[1] + h[1]), (c[2] - h[2], c[2] + h[2]), mat, 0.012, a)
    c = V((x + 0.2, 0.37, 1.93)); o = [(0.27, 0.17, 0.15), (0.24, 0.15, -0.13)]; ring_ = lambda a, b, z: [tuple(c + V(p)) for p in ((a, b, z), (-a, b, z), (-a, -b, z), (a, -b, z), (a, b, z))]; m.sheet([ring_(0.001, 0.001, -0.13), ring_(0.24, 0.15, -0.13), ring_(0.27, 0.17, 0.12), ring_(0.29, 0.19, 0.122), ring_(0.29, 0.19, 0.15), ring_(0.266, 0.166, 0.15), ring_(0.236, 0.146, -0.12), ring_(0.001, 0.001, -0.12)], 'crate', smooth=False)
    b((x + 0.2, 0.36, 2.04), (0.22, 0.15, 0.07), 'white', (0, 0, 0), 0.7, 0.2); b((x + 0.08, 0.42, 1.6), (0.17, 0.13, 0.13), 'carrier', (0, 0, 0.1), 0.7, 0.2); b((x + 0.05, 0.42, 1.4), (0.2, 0.13, 0.12), 'skycarrier', (0, 0.1, 0), 0.7, 0.2); b((x - 0.27, 0.42, 1.72), (0.2, 0.13, 0.16), 'sack', (0, 0, 0), 0.7, 0.2); b((x - 0.3, 0.42, 1.44), (0.2, 0.13, 0.15), 'sack', (0, 0, 0), 0.7, 0.2); b((x - 0.62, 0.41, 1.62), (0.18, 0.13, 0.14), 'flower', (0, 0, 0), 0.6, 0.1, (0.1,)); b((x - 0.6, 0.38, 1.9), (0.2, 0.15, 0.12), 'carrier', (0, 0, 0), 0.7, 0.2); b((x - 0.98, 0.4, 1.5), (0.2, 0.14, 0.26), 'brown', (0, 0, 0), 0.45, 0.06)
    m.turned([(1.28, 0.0), (1.28, 0.115), (1.3, 0.12), (1.52, 0.14), (1.545, 0.147), (1.545, 0.138), (1.32, 0.112), (1.31, 0.0)], (x - 0.62, 0.41, 0), (0, 0, 1), 'tub', 40)
    # the rest of the heap, under and behind
    for i, (c, h, k) in enumerate((((x - 0.05, -0.3, 1.75), (0.32, 0.24, 0.22), 'ink'), ((x - 0.6, -0.3, 1.7), (0.3, 0.24, 0.24), 'navy'), ((x - 1.05, -0.28, 1.6), (0.24, 0.25, 0.26), 'plum'), ((x, -0.28, 1.35), (0.34, 0.26, 0.2), 'grey'), ((x - 0.6, -0.28, 1.3), (0.32, 0.26, 0.2), 'red'), ((x - 1.1, 0.0, 1.25), (0.24, 0.4, 0.2), 'ink'), ((x - 0.3, 0.02, 1.62), (0.4, 0.2, 0.22), 'charcoal'), ((x - 0.9, 0.05, 1.78), (0.3, 0.22, 0.18), 'blue'), ((x - 0.3, 0.2, 1.18), (0.42, 0.34, 0.18), 'navy'), ((x - 0.05, -0.1, 0.85), (0.42, 0.44, 0.26), 'grey'), ((x - 0.85, -0.05, 0.85), (0.46, 0.45, 0.26), 'ink'))): b(c, h, k, (0, 0, 0.05 * (i % 3)), 0.5, 0.09, (-0.3, 0.3) if i % 2 else ())
    bike(m); return m.done({**B.LOOKS, 'purple': B.fabric((0.36, 0.05, 0.25), 0.6), 'pinkstrap': B.fabric((0.55, 0.05, 0.16), 0.6), 'charcoal': B.fabric((0.028, 0.03, 0.034)), 'sack': lambda p: (B.fabric((0.012, 0.012, 0.013), 0.22)(p)), 'shopblue': B.fabric((0.008, 0.06, 0.55), 0.35), 'skycarrier': B.fabric((0.4, 0.56, 0.62), 0.35), 'flower': flower, 'carrier': carrier, 'crate': gone((0.01, 0.36, 0.2), 0.4), 'tub': gone((0.45, 0.035, 0.015), 0.45), 'frame': gone((0.012, 0.012, 0.013), 0.3), 'tyre': gone((0.02, 0.02, 0.02), 0.8), 'alloy': gone((0.45, 0.46, 0.47), 0.35, 0.8), 'amber': gone((0.6, 0.16, 0.01), 0.2)})
def bike(m):  # a mountain bike laid flat on top of it all
    z = 2.12; c = V((FRONT - 0.62, 0.0, z)); d = V((0.25, 0.97, 0.03)).normalized(); s = V((0.97, -0.25, 0.05)).normalized(); n = d.cross(s).normalized(); at = lambda a, b, h=0.0: c + d * a + s * b + n * h  # along her, up her, and off the heap
    for a in (-0.36, 0.36): h = at(a * 1.0, -0.05); m.tube([h + (d * math.cos(t) + s * math.sin(t)) * 0.315 for t in np.linspace(0, 2 * P, 57)], 0.026, 'tyre', 10, ends=False); m.tube([h + (d * math.cos(t) + s * math.sin(t)) * 0.285 for t in np.linspace(0, 2 * P, 57)], 0.01, 'alloy', 8, ends=False); m.turned([(-0.05, 0.016), (0.05, 0.016)], h, n, 'alloy', 14); [m.tube([h + n * (0.03 if i % 2 else -0.03), h + (d * math.cos(t) + s * math.sin(t)) * 0.283], 0.0014, 'alloy', 4) for i, t in enumerate(np.linspace(0, 2 * P, 25)[:-1])]
    B, S, H, H2, r = at(-0.02, -0.08), at(-0.12, 0.33), at(0.24, 0.36), at(0.265, 0.27), at(-0.36, -0.05); [m.tube([a, b], q, 'frame', 12) for a, b, q in ((B, S, 0.017), (S, H, 0.018), (B, H2, 0.021), (H, H2, 0.022), (at(0.255, 0.29), at(0.36, -0.05, 0.05), 0.014), (at(0.255, 0.29), at(0.36, -0.05, -0.05), 0.014))]; [m.tube([a + n * k, r + n * k * 1.6], 0.009, 'frame', 8) for a in (B, S) for k in (0.03, -0.03)]
    m.tube([S, at(-0.15, 0.46)], 0.0135, 'alloy', 12); q = at(-0.15, 0.47); m.sheet([[tuple(q + d * (0.13 - 0.27 * t) + n * w * (0.02 + 0.06 * t ** 2) + s * (0.012 * (1 - w * w))) for w in np.linspace(-1, 1, 9)] for t in np.linspace(0, 1, 12)], 'frame', 0.025); m.tube([at(0.235, 0.4), at(0.3, 0.43)], 0.015, 'frame', 12); m.tube([at(0.29, 0.44, -0.2), at(0.3, 0.43), at(0.29, 0.44, 0.31)], 0.0125, 'frame', 12); [m.tube([at(0.29, 0.44, a), at(0.29, 0.44, b)], 0.017, 'tyre', 12) for a, b in ((0.2, 0.32), (-0.2, -0.1))]
    m.turned([(-0.004, 0.09), (0.004, 0.09)], B + n * 0.05, n, 'alloy', 32); m.tube([B + n * 0.06, at(0.1, -0.2, 0.06)], 0.01, 'alloy', 8); m.turned([(0, 0.04), (0.012, 0.04), (0.016, 0.03), (0.017, 0)], at(-0.19, 0.4, 0.03), n, 'amber', 24)

# ---- surfaces: a brush-painted blue, bright from the sun and the salt, chipped at the edges; red wheels; tin and rust
BLUE = (0.03, 0.16, 0.37)
def enamel(col, rough=0.3, chip=0.3, dust=0.35):
    def f(p):
        fade = p.m('MULTIPLY', p.ramp(p.m('ADD', p.noise(3.5, 7, 0.68), p.m('MULTIPLY', p.up(), 0.18)), 0.4, 0.8), 0.5); c = p.mix(fade, col, tuple(v * 0.8 + 0.055 for v in col)); c = p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.035), 0.35, 0.85), 0.75), c, tuple(v * 0.22 + 0.004 for v in col))
        d = p.m('MULTIPLY', p.m('MULTIPLY', p.ramp(p.noise(7, 8, 0.72, shift=5), 0.42, 0.75), p.ramp(p.sep[2], 0.85, 0.25)), dust); c = p.mix(d, c, (0.17, 0.14, 0.1)); k = p.m('MULTIPLY', p.ramp(p.m('ADD', p.m('MULTIPLY', p.noise(46, 8, 0.72, shift=2), 0.8), p.m('MULTIPLY', p.edges(0.006), 0.42)), 0.71, 0.75), chip); q = L.rust(p)
        return p.mix(k, c, q[0]), p.lerp(k, p.lerp(d, p.lerp(p.noise(9), rough * 0.75, rough * 1.35), 0.8), 0.85), 0.0, p.m('SUBTRACT', p.m('MULTIPLY', p.noise(120, 3, 0.6, (1, 1, 0.25)), 0.00018), p.m('MULTIPLY', k, 0.0003))
    return f
def flat(c, r=0.4, k=0.0): return lambda p: (c, r, k, 0.0)
def gone(col, rough=0.4, metal=0.0): return lambda p: (p.mix(p.m('MULTIPLY', p.ramp(p.noise(8, 7, 0.7), 0.35, 0.8), 0.3), p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.04), 0.3, 0.8), 0.6), col, tuple(v * 0.3 for v in col)), (0.3, 0.28, 0.25)), p.lerp(p.noise(8), rough, min(1, rough + 0.25)), metal, 0.0)
def mesh(p):  # expanded metal painted red: upright lozenges, darker through them
    y, z = p.sep[1], p.sep[2]; a, b = p.m('DIVIDE', y, 0.011), p.m('DIVIDE', z, 0.022); w = p.m('MINIMUM', p.m('PINGPONG', p.m('ADD', a, b), 0.5), p.m('PINGPONG', p.m('SUBTRACT', a, b), 0.5)); s = p.ramp(w, 0.3, 0.12); return p.mix(s, (0.27, 0.007, 0.008), p.mix(p.ramp(p.noise(9, 6, 0.7), 0.35, 0.8), (0.66, 0.014, 0.014), (0.5, 0.022, 0.018))), p.lerp(s, 0.8, 0.5), 0.0, p.m('MULTIPLY', s, 0.0004)
def pipe(p): q = L.rust(p); f = p.ramp(p.noise(7, 8, 0.72, (1, 1, 0.4)), 0.35, 0.7); return p.mix(f, p.tint(q[0], 0.95, 1.25), (0.2, 0.075, 0.045)), 0.85, 0.0, p.m('MULTIPLY', p.noise(130, 5, 0.75), 0.0008)
def lens(p): r = p.m('PINGPONG', p.sep[1], 0.0065); return p.mix(p.m('ADD', p.m('MULTIPLY', p.ramp(r, 0.0, 0.005), 0.4), 0.3), p.mix(p.ramp(p.noise(26, 3), 0.35, 0.65), (0.42, 0.4, 0.34), (0.78, 0.77, 0.72)), (0.72, 0.72, 0.69)), 0.09, 0.15, p.m('MULTIPLY', r, 0.05)
def ply(p): g = p.noise(6, 8, 0.7, (0.35, 5, 5)); c = p.mix(p.ramp(g, 0.35, 0.68), (0.24, 0.135, 0.065), (0.42, 0.27, 0.15)); return p.mix(p.m('MULTIPLY', p.ramp(p.noise(7, 7, 0.7, shift=4), 0.55, 0.8), 0.5), c, (0.12, 0.08, 0.05)), 0.85, 0.0, p.m('MULTIPLY', g, 0.0012)
def ply2(p): d = p.m('MULTIPLY', p.ramp(p.noise(5, 8, 0.7, (1, 1, 0.3)), 0.45, 0.85), p.ramp(p.sep[2], 1.2, 0.35)); c = p.mix(p.m('MULTIPLY', d, 0.45), (0.7, 0.69, 0.66), (0.42, 0.36, 0.28)); return p.mix(p.m('MULTIPLY', p.ramp(p.nook(0.03), 0.3, 0.8), 0.45), c, (0.3, 0.26, 0.2)), 0.5, 0.0, p.m('MULTIPLY', p.noise(40, 4, 0.6, (0.2, 1, 1)), 0.0005)
def wood(p): g = p.noise(9, 8, 0.72, (4, 4, 0.22)); return p.mix(p.m('MULTIPLY', p.nook(0.04), 0.5), p.mix(p.ramp(g, 0.32, 0.7), (0.15, 0.11, 0.065), (0.38, 0.3, 0.19)), (0.05, 0.04, 0.025)), 0.9, 0.0, p.m('MULTIPLY', g, 0.0022)
def galv(p): return p.mix(p.ramp(p.noise(14, 7, 0.7), 0.35, 0.72), (0.4, 0.4, 0.38), (0.24, 0.235, 0.22)), 0.5, 0.45, p.m('MULTIPLY', p.noise(60, 4), 0.0003)
def tyre(p): q = p.m('MULTIPLY', p.ramp(p.m('ADD', p.nook(0.03), p.m('MULTIPLY', p.noise(12, 7, 0.75), 0.85)), 0.6, 1.05), 0.55); return p.mix(q, p.mix(p.ramp(p.noise(4, 7, 0.7), 0.35, 0.75), (0.045, 0.039, 0.033), (0.115, 0.098, 0.078)), (0.24, 0.195, 0.14)), 0.88, 0.0, p.m('MULTIPLY', p.noise(150, 4), 0.0005)
def flower(p): import bags as B; c = B.fabric((0.75, 0.022, 0.12), 0.6)(p); f = p.ramp(p.noise(22, 3, 0.55, (1, 1, 1), 9), 0.58, 0.61); return p.mix(f, c[0], p.mix(p.noise(30, 2), (0.8, 0.45, 0.2), (0.75, 0.3, 0.35))), c[1], c[2], c[3]
def carrier(p): import bags as B; c = B.fabric((0.62, 0.63, 0.62), 0.35)(p); f = p.m('MULTIPLY', p.ramp(p.noise(10, 3, 0.5, (1, 1, 1), 3), 0.56, 0.6), 0.7); return p.mix(f, c[0], p.mix(p.ramp(p.noise(5, 2, 0.5, (1, 1, 1), 8), 0.45, 0.55), (0.12, 0.22, 0.42), (0.6, 0.35, 0.12))), c[1], c[2], c[3]
def grubby(p): c = enamel(BLUE, 0.4, 0.4, 0.5)(p); o = p.ramp(p.m('ADD', p.noise(5, 8, 0.7, shift=8), p.m('MULTIPLY', p.nook(0.08), 0.35)), 0.5, 0.78); return p.mix(p.m('MULTIPLY', o, 0.85), c[0], (0.03, 0.024, 0.02)), p.lerp(o, c[1], 0.6), 0.0, c[3]
blue, iron = enamel(BLUE), gone((0.06, 0.052, 0.045), 0.6, 0.3); RED = enamel((0.55, 0.012, 0.012), 0.3, 0.12, 0.25)
LOOKS = {'blue': blue, 'bluelit': enamel((0.045, 0.2, 0.42), 0.35), 'red': RED, 'rim': RED, 'dish': RED, 'rubber': tyre, 'iron': iron, 'dark': gone((0.016, 0.017, 0.019), 0.6), 'gap': flat((0.006, 0.007, 0.009), 0.8), 'chrome': lambda p: (p.mix(p.m('MULTIPLY', p.ramp(p.noise(38, 6, 0.7), 0.55, 0.75), 0.5), (0.66, 0.67, 0.68), (0.25, 0.17, 0.11)), p.lerp(p.noise(12), 0.12, 0.35), 0.85, 0.0), 'silver': gone((0.6, 0.61, 0.62), 0.4, 0.4), 'white': flat((0.72, 0.71, 0.67), 0.4),
    'mesh': mesh, 'meshrim': RED, 'badge': gone((0.5, 0.01, 0.014), 0.3), 'letter': flat((0.62, 0.55, 0.42), 0.3, 0.5), 'orange': gone((0.6, 0.12, 0.02), 0.35), 'lens': lens, 'tail': gone((0.35, 0.03, 0.02), 0.2), 'fins': gone((0.02, 0.02, 0.02), 0.7), 'pipe': pipe, 'cast': pipe, 'rod': gone((0.13, 0.11, 0.11), 0.6), 'tin': gone((0.3, 0.32, 0.34), 0.5, 0.3), 'cable': gone((0.1, 0.1, 0.1), 0.5), 'wheel': gone((0.012, 0.012, 0.013), 0.3), 'dial': gone((0.03, 0.03, 0.03), 0.2), 'rustplate': pipe, 'ply': ply,
    'ochre': grubby, 'alloy': grubby, 'engine': grubby, 'oily': grubby, 'cover': blue, 'rust': blue, 'ply2': ply2, 'floor': wood, 'post': wood, 'galv': galv}

def dexta():
    m = Vessel('dexta'); both(lambda q: back(m, q, (0.692, 0.634), 0.634, 0.287, 'iron', 'blue')); both(lambda q: fore(m, q, 0.065)); bonnet(m); pipes(m); axle(m); works(m); cab(m); return m.done(LOOKS, crisp=True)

if __name__ == '__main__':
    from mule import shot
    names = [a for a in sys.argv[1:] if a in ('dexta', 'dextacart', 'dextabags')] or ['dexta', 'dextacart', 'dextabags']; os.makedirs('/tmp/s', exist_ok=True)
    def build(n):
        o = globals()[n](); print(n, sum(len(p.vertices) - 2 for p in o.data.polygons), 'triangles')
        if not {'look', 'round'} & set(sys.argv): bake(o, int(os.environ.get('SIZE', 4096)))
        elif n != names[-1]: bpy.data.libraries.write(f'/tmp/s/{n}.blend', {o})  # each new model clears the scene, so the ones before it wait in files
        return o
    made = [build(n) for n in names]
    if len(made) > 1 and {'look', 'round'} & set(sys.argv):
        last = made[-1]; made = []
        for n in names[:-1]:
            with bpy.data.libraries.load(f'/tmp/s/{n}.blend') as (a, b): b.objects = [n]
            made.append(b.objects[0]); bpy.context.scene.collection.objects.link(made[-1])
        made.append(last)
    if 'look' in sys.argv or 'round' in sys.argv:
        for o in made:  # the trailer stands behind her as it did in the photograph
            if o.name != 'dexta' and len(made) > 1 and 'apart' not in sys.argv: D = np.load(os.environ['POSES']); x, y, yaw, pit, rol = D['trail'][:5]; r = Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(-pit, 4, 'Y') @ Matrix.Rotation(rol, 4, 'X'); o.matrix_world = Matrix.Translation((x, y, 0)) @ r @ Matrix.Translation((-CX, 0, 0))
        if 'look' in sys.argv: D = np.load(os.environ['POSES']); shot(made[0], '/tmp/s/dexta_a.png', D['a'], float(D['f']), float(os.environ.get('K', 0.6)), 2494, 1510, float(D['cy']))
        if 'round' in sys.argv: [picture(made[0], f'/tmp/s/{names[0]}_{n}.png', e, t, 45, 1100, 700, 12) for n, e, t in (('left', (0.9, 5.0, 1.5), (0.8, 0, 0.85)), ('right', (1.8, -4.6, 1.7), (0.8, 0, 0.85)), ('back', (-3.8, -2.2, 2.2), (0.3, 0, 0.8)))]
