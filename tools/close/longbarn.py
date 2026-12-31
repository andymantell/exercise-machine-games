# The long slate barn beside the lane at Middle Town, St Martin's (longbarn), as in 1993: the barn along the lane, hipped at its south end, and the whitewashed wing that runs west from it in two heights,
# with a lean-to down its south side, a slate porch on its north and a small store past its end. x runs south along the lane, y towards the lane (east), the origin is the barn's north end and 0 is 10.0 m
# above the sea. The wing is built in its own frame, x west along it, y south. Plan and roofs are from the laser survey, good to 10 or 20 cm; the lane side is as P832, P753, P714 and P849 show it, the
# wing's east gable as P370 does. Judged: the barn's garden wall and south end, the wing's south and west walls and the store, all kept plain, with no doors or windows made up for them.
from building import *
import looks as L, json
from mathutils import noise
tilt = lambda a: -0.22 + 0.021 * (a - 1)  # the barn's whole roof climbs a little to the south
top = lambda a, y: 5.85 + tilt(a) - 0.86 * abs(y + 2.95)
WING = Matrix(((-0.1809, 0.9835, 0, -3.12), (-0.9835, -0.1809, 0, -4.78), (0, 0, 1, 0), (0, 0, 0, 1)))

if not os.path.exists(f'{SCANS}/lichen_rock_height.jpg'):  # without the scans: rock made of noise, close to what they give on stones this small
    def scan(p, name, size, what='color', turn=(0, 0, 0)): n = p.noise(9 / size, 10, 0.72, shift=2.3); return n if what != 'color' else p.mix(n, (0.13, 0.125, 0.11), (0.42, 0.4, 0.35))
    Paint.scan = scan

def roof(m, pts, along, seed, gauge=0.285, wide=0.34, thick=0.011, under='dark'):  # one flat roof of slates: its corners, the way its courses run. Thick slates with ragged feet, each lifted on the one below
    pts = [V(p) for p in pts]; e = V(along).normalized(); n = (pts[1] - pts[0]).cross(pts[2] - pts[0]).normalized(); n = n if n.z > 0 else -n; e = (e - n * e.dot(n)).normalized(); d = e.cross(n); d, e = (d, e) if d.z < 0 else (-d, -e)
    o = max(pts, key=lambda p: p.z); at = lambda a, u: o + e * a + d * u; s = [((p - o).dot(e), (p - o).dot(d)) for p in pts]; s = s if sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(s, s[1:] + s[:1])) > 0 else s[::-1]; r = random.Random(seed)
    lo, hi, u0, long = min(p[0] for p in s), max(p[0] for p in s), min(p[1] for p in s), max(p[1] for p in s); c = [sum(p[k] for p in s) / len(s) for k in (0, 1)]; w = lambda p, k: tuple(p[i] + max(-k, min(k, (c[i] - p[i]) * 0.2)) for i in (0, 1))
    m.slab([at(*w(p, 0.035)) - n * 0.034 for p in s], n * 0.028, under, 0)
    if FLAT[0]: m.slab([at(*p) + n * 0.014 for p in s], n * 0.004, 'slate', 0); return
    k = 0
    while long - k * gauge > u0:
        u1 = long - k * gauge + 0.01; v0 = u1 - gauge - 0.075; a = lo - (0.5 if k % 2 else 1.0) * wide * r.uniform(0.94, 1.0); k += 1
        while a < hi:
            b = a + wide * r.uniform(0.95, 1.05); g, slip, lean = r.uniform(0.001, 0.004), r.uniform(-0.009, 0.009), r.uniform(-0.003, 0.003); nib = [r.uniform(-0.005, 0.005) for _ in range(3)]
            p = [(a + g, v0), (b - g, v0), (b - g, u1 + slip + lean), *[(b - g + (a - b + 2 * g) * t, u1 + slip + lean * (1 - 2 * t) + q) for t, q in zip((0.27, 0.52, 0.76), nib)], (a + g, u1 + slip - lean)]
            for q, z in zip(s, s[1:] + s[:1]): p = clip(p, q, z) if len(p) > 2 else p
            p = [q for i, q in enumerate(p) if math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > 0.004]; h = r.uniform(0, 0.003); a = b
            if len(p) < 3 or max(q[0] for q in p) - min(q[0] for q in p) < 0.02 or max(q[1] for q in p) - min(q[1] for q in p) < 0.02: continue
            m.slab([at(*q) + n * (0.004 + h + 0.021 * (q[1] - v0) / (gauge + 0.075)) for q in p], n * thick, 'slate', 0)

def caps(m, a, b, mat='ridge', half=0.18, rise=0.86, each=0.45, seed=1):  # angled ridge tiles, each lapped a little over the last
    a, b = V(a), V(b); long = (b - a).length; n = max(1, round(long / each)); d = (b - a) / long; side = d.cross(V((0, 0, 1))).normalized(); r = random.Random(seed); k = 1 / math.hypot(1, rise)
    if FLAT[0]: n = max(1, round(long / 5))
    for i in range(n):
        h = r.uniform(0.0, 0.006); row = lambda t, up: [a + d * (long * (i + t) / n) + side * (x * k) + V((0, 0, up + h - rise * abs(x) * k + (0.018 if x == 0 else 0))) for x in (-half, -0.03, 0, 0.03, half)]
        m.sheet([row(0.0, 0.05), row(1.02, 0.064)], mat, 0.022, smooth=False)

def lumpy(w, s0, s1, foot, head, cell, seed, mat='white'):  # rough stone under many coats of whitewash: soft lumps, no joints. foot and head: heights along s
    n = max(1, round((s1 - s0) / 0.5)) if FLAT[0] else round((s1 - s0) / cell); xs = [s0 + (s1 - s0) * i / n for i in range(n + 1)]
    if FLAT[0]: [w.plate([(a, foot(a)), (b, foot(b)), (b, head(b)), (a, head(a))], 0.0, 0.012, mat, 0) for a, b in zip(xs, xs[1:])]; return
    rows = round(max(head(x) - foot(x) for x in xs) / cell); far = lambda x: min(1.0, (x - s0) / 0.1, (s1 - x) / 0.1)
    def near(x, z): q = V((x / 0.46 + seed, z / 0.29, seed * 3.1)); return q, noise.voronoi(q + noise.noise_vector(q * 0.7) * 0.35)[0]
    def h(x, z):
        q, d = near(x, z); k = min(1.0, max(0.0, (d[1] - d[0]) / 0.5)); return 0.002 + max(0.0, far(x)) * (0.032 * k * k * (3 - 2 * k) + 0.011 * (1 + noise.noise(q * 2.7)) + 0.004 * noise.noise(q * 9))
    w.m.sheet([[w.at(x, z, h(x, z)) for z in (foot(x) + (head(x) - foot(x)) * j / rows for j in range(rows + 1))] for x in xs], mat, 0, smooth=True); w.m.sheets = getattr(w.m, 'sheets', -1) + 2; mark(w.m.parts[-1], w.m.sheets, w.o, w.u)  # a wall of its own on the pictures
    me = w.m.parts[-1]; seam = me.attributes.new('edge', 'FLOAT', 'POINT')  # 1 in the hollows between the stones, for the dirt in them: in shade the lumps alone hardly show
    for i, v in enumerate(me.vertices): p = v.co - w.o; d = near(p.dot(w.u), p.z)[1]; seam.data[i].value = max(0.0, 1 - (d[1] - d[0]) / 0.17)

def rooflight(m, a0, w0=-0.07, w1=0.84, wide=0.8):  # an opening light in its raised metal frame, a dark box across its head, lead below: a0 its north side; w0, w1 its foot and head, back from the lane
    up = V((0, -1, 0.86)).normalized(); e = V((1, 0, 0.021)).normalized(); n = e.cross(up).normalized(); n = n if n.z > 0 else -n; long = (w1 - w0) * math.hypot(1, 0.86); o = V((a0, -w0, top(a0, -w0)))
    P = lambda a, u, h=0.0: o + e * a + up * u + n * h; bar = lambda a, b, u, v, h0, h1, mat, round=0.004: m.slab([P(a, u, h0), P(b, u, h0), P(b, v, h0), P(a, v, h0)], n * (h1 - h0), mat, round); t = 0.075
    bar(0, wide, 0, long, 0.0, 0.05, 'dark', 0)
    for a, b in ((0, t), (wide - t, wide)): bar(a, b, 0.05, long - 0.1, 0.02, 0.12, 'clad'); bar(a + 0.012, b - 0.012, 0.03, long - 0.1, 0.12, 0.128, 'clad', 0.002)
    bar(0, wide, 0, 0.06, 0.02, 0.105, 'dark'); bar(t - 0.01, wide - t + 0.01, 0.055, 0.115, 0.05, 0.118, 'clad'); bar(-0.015, wide + 0.015, long - 0.17, long + 0.02, 0.02, 0.15, 'dark', 0.012); bar(t, wide - t, long - 0.2, long - 0.165, 0.05, 0.12, 'clad')
    bar(t - 0.005, wide - t + 0.005, 0.1, long - 0.18, 0.085, 0.097, 'pane', 0)
    for a, b in ((-0.06, 0.0), (wide, wide + 0.06)): bar(a, b, -0.02, long + 0.04, 0.026, 0.031, 'leadold', 0)
    bar(-0.06, wide + 0.06, long + 0.0, long + 0.1, 0.028, 0.034, 'leadold', 0.001); bar(-0.15, 0.02, long + 0.02, long + 0.12, 0.035, 0.043, 'lead', 0.002)
    r = random.Random(int(a0 * 10)); foot = [-0.17 + r.uniform(-0.008, 0.008) for _ in range(15)]; row = lambda u, h: [P(-0.07 + (wide + 0.14) * i / 14, u if u is not None else foot[i], h + 0.003 * math.sin(i * 1.9)) for i in range(15)]; m.sheet([row(0.03, 0.04), row(-0.08, 0.042), row(None, 0.04)], 'leadold', 0.004)

def longbarn():
    m = Model('longbarn'); W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); K = dict(size=(0.46, 0.26), joint=0.012, flush=0.004, proud=(0.003, 0.018), rag=0.35, small=0.7); north, south, east, west = ((1, 0, 0), (0, -1, 0)), ((-1, 0, 0), (0, 1, 0)), ((0, -1, 0), (-1, 0, 0)), ((0, 1, 0), (1, 0, 0))  # in the wing's frame, x west and y south; the same four serve the barn
    # ---- the barn's walls: brown rubble. Lane side, north gable, garden side with its step, south end
    u = 0.05; W(0, 0.75, *south, 1).blocks([(-20.5, 0.7), (-0.55, 0.7), (-0.55, top(0.55, 0.75) - u), (-20.5, top(20.5, 0.75) - u)], ends=(-1, 1), **K)
    W(0.55, 0, *east, 2).blocks([(-0.75, -0.6), (4.1, -0.6), (4.1, top(0.55, -4.1) - u), (2.95, top(0.55, -2.95) - u), (-0.75, top(0.55, 0.75) - u)], ends=(-1, 1), **K)
    W(0, -4.1, *north, 3).blocks([(0.55, -0.8), (7.8, -0.8), (7.8, top(7.8, -4.1) - u), (0.55, top(0.55, -4.1) - u)], ends=(-1,), **K)
    W(7.8, 0, *east, 4).blocks([(4.1, -0.8), (5.6, -0.8), (5.6, top(7.8, -5.6) - u), (4.1, top(7.8, -4.1) - u)], ends=(1,), **K)
    W(0, -5.6, *north, 5).blocks([(7.8, -0.8), (20.5, -0.8), (20.5, 2.86), (20.05, top(20.05, -5.6) - u), (7.8, top(7.8, -5.6) - u)], ends=(-1, 1), **K)
    W(20.5, 0, *west, 6).blocks([(-5.6, -0.8), (0.75, -0.8), (0.75, 2.8), (-5.6, 2.8)], ends=(-1, 1), **K)
    # ---- its roof
    hip = lambda a: top(17.5, -2.95) - 1.03 * (a - 17.5); on = lambda y: next(a for a in np.linspace(17.5, 22, 4501) if hip(a) <= top(a, y)); P = lambda a, y, z=None: (float(a), y, float(top(a, y) if z is None else z)); aw, ae, A0 = on(-5.9), on(0.95), 0.43; end = max(ae, 20.7)
    roof(m, [P(A0, -2.95), P(17.5, -2.95), P(ae, 0.95), P(A0, 0.95)], (1, 0, 0.021), 11)
    roof(m, [P(A0, -2.95), P(7.8, -2.95), P(7.8, -4.25), P(A0, -4.25)], (1, 0, 0.021), 12); roof(m, [P(7.68, -2.95), P(17.5, -2.95), P(aw, -5.9), P(7.68, -5.9)], (1, 0, 0.021), 13)
    roof(m, [P(17.5, -2.95), P(ae, 0.95), P(end, 0.95, hip(end)), P(end, -5.9, hip(end)), P(aw, -5.9)], (0, 1, 0), 14)
    caps(m, P(A0 - 0.01, -2.95), P(17.55, -2.95), seed=3); m.tube([P(2.6, -2.95, 5.75), P(2.6, -2.95, 6.02)], 0.022, 'galv', 10); m.tube([P(2.6, -2.95, 5.85), P(2.6, -2.95, 5.9)], 0.036, 'galv', 10)
    for a, b, y, q in ((A0 + 0.04, ae - 0.02, 0.95, 1), ): gutter(m, P(a, y - 0.005, top(a, y) - 0.02), P(b, y - 0.005, top(b, y) - 0.02), (0, q, 0))
    m.beam(P(A0 + 0.1, 0.9, top(A0, 0.9) - 0.09), P(ae - 0.05, 0.9, top(ae, 0.9) - 0.09), 0.02, 0.1, 'dark'); [rooflight(m, a) for a in (4.0, 8.4)]
    # ---- the wing, in its own frame
    begun = len(m.parts); hi = lambda v: 4.5 - 0.572 * (3 - v) if v < 3 else 4.5 - 0.6 * (v - 3); lo = lambda v: 3.35 - 0.555 * (3 - v) if v < 3 else 3.35 - 0.568 * (v - 3); lean = lambda v: 1.92 - 0.272 * (v - 5.5); link = lambda v: 1.85 - 0.6 * (v - 5.5)
    gable = W(0, 0, *east, 21); gable.plate([(-5.5, -0.7), (0, -0.7), (0, hi(0) - u), (-3, hi(3) - u), (-5.5, hi(5.5) - u)], -0.25, 0.0, 'limed', 0); lumpy(gable, -5.5, 0.0, lambda s: -0.6, lambda s: hi(-s) - u, 0.045, 4)
    g = W(0, 0, *north, 22); g.plate([(0, -0.7), (5, -1.4), (5, hi(0) - u), (0, hi(0) - u)], -0.25, 0.0, 'limed', 0); lumpy(g, 0.0, 5.0, lambda s: -0.5 - 0.15 * s, lambda s: hi(0) - u, 0.09, 7); g.plate([(5, -1.4), (12.4, -2.4), (12.4, lo(0) - u), (5, lo(0) - u)], -0.25, 0.0, 'limed', 0); lumpy(g, 5.0, 12.4, lambda s: -0.5 - 0.15 * s, lambda s: lo(0) - u, 0.09, 9)
    W(5, 0, *west, 24).blocks([(0.02, lo(0) - 0.3), (5.5, lo(5.5) - 0.3), (5.5, hi(5.5) - u), (3, hi(3) - u), (0.02, hi(0) - u)], ends=(), **K)
    W(0, 5.5, *south, 25).blocks([(-5, 1.6), (0, 1.6), (0, hi(5.5) - u), (-5, hi(5.5) - u)], ends=(-1, 1), **K); W(12.4, 0, *west, 26).blocks([(0, -2.4), (5.5, -2.4), (5.5, lo(5.5) - u), (3, lo(3) - u), (0, lo(0) - u)], ends=(-1, 1), **K)
    W(0, 5.5, *south, 27).blocks([(-12.4, -2.4), (-11.2, -2.4), (-11.2, 1.87), (-12.4, 1.87)], ends=(-1,), **K); W(11.2, 0, *west, 28).blocks([(5.5, -2.4), (8.5, -2.4), (8.5, lean(8.5) - u), (5.5, lean(5.5) - u)], ends=(1,), **K)
    W(0, 8.5, *south, 29).blocks([(-11.2, -2.4), (0, -0.8), (0, lean(8.5) - u), (-11.2, lean(8.5) - u)], ends=(-1, 1), **K); W(0, 0, *east, 30).blocks([(-8.5, -0.7), (-5.5, -0.7), (-5.5, lean(5.5) - u), (-8.5, lean(8.5) - u)], ends=(-1,), **K)
    W(0, 5.5, *north, 31).blocks([(-1.75, -0.6), (0, -0.6), (0, link(5.5) - u), (-1.75, link(5.5) - u)], **K); W(0, 7.65, *south, 32).blocks([(0, -0.7), (2.1, -0.7), (2.1, link(7.65) - u), (0, link(7.65) - u)], **K)
    g = dict(gauge=0.24, wide=0.31, thick=0.007); Q = lambda x, v, f: (x, v, f(v))
    roof(m, [Q(-0.06, -0.15, hi), Q(5.08, -0.15, hi), Q(5.08, 3, hi), Q(-0.06, 3, hi)], (1, 0, 0), 41, **g); roof(m, [Q(-0.06, 3, hi), Q(5.08, 3, hi), Q(5.08, 5.65, hi), Q(-0.06, 5.65, hi)], (1, 0, 0), 42, **g)
    roof(m, [Q(5.0, -0.15, lo), Q(12.5, -0.15, lo), Q(12.5, 3, lo), Q(5.0, 3, lo)], (1, 0, 0), 43, **g); roof(m, [Q(5.0, 3, lo), Q(12.5, 3, lo), Q(12.5, 5.6, lo), Q(5.0, 5.6, lo)], (1, 0, 0), 44, **g)
    roof(m, [Q(-0.05, 5.5, lean), Q(11.4, 5.5, lean), Q(11.4, 8.7, lean), Q(-0.05, 8.7, lean)], (1, 0, 0), 45, **g); roof(m, [Q(0.0, 5.42, link), Q(-1.69, 5.42, link), Q(-2.13, 7.8, link), Q(0.0, 7.8, link)], (1, 0, 0), 46, **g)
    caps(m, (-0.07, 3, hi(3)), (5.09, 3, hi(3)), rise=0.6, seed=4); caps(m, (5.0, 3, lo(3)), (12.52, 3, lo(3)), rise=0.6, seed=5)
    m.slab([(x, 5.5 + v, lean(5.5) + z) for x, v, z in ((0, 0.0, 0.1), (0, 0.16, 0.02), (4.99, 0.16, 0.02), (4.99, 0.0, 0.1))], (0, 0.004, 0.006), 'lead', 0); m.slab([(5.01, 0.0, lo(0) + 0.03), (5.13, 0.0, lo(0) + 0.03), (5.13, 3, lo(3) + 0.03), (5.01, 3, lo(3) + 0.03)], (0, 0, 0.006), 'lead', 0)
    # ---- the gable P370 looks at: a tarred board down each slope, gutter, white pipe, the box and cable by the corner, a ledge of old mortar
    f = W(0, 0, *east, 33); [f.plate([(-v0, hi(v0) - 0.26), (-v1, hi(v1) - 0.23), (-v1, hi(v1) + 0.012), (-v0, hi(v0) + 0.012)][::(1 if v0 > v1 else -1)], 0.0, 0.1, 'tar', 0.006) for v0, v1 in ((3.0, -0.07), (3.0, 5.6))]
    f2 = W(5, 0, *west, 34); [f2.plate([(v0, hi(v0) - 0.2), (v1, hi(v1) - 0.18), (v1, hi(v1) + 0.0), (v0, hi(v0) + 0.0)][::(1 if v0 < v1 else -1)], 0.0, 0.06, 'tar', 0.006) for v0, v1 in ((3.0, -0.07), (3.0, 5.6))]
    half = lambda a, b, y, z, q: (m.sheet([[(x, y + q * (0.055 + 0.055 * math.sin(t)), z - 0.052 * math.cos(t)) for t in np.linspace(-1.55, 1.55, 10)] for x in (a, b)], 'grey', 0.004), [m.slab([(x, y + q * (0.055 + 0.055 * math.sin(t)), z - 0.052 * math.cos(t)) for t in np.linspace(-1.55, 1.55, 10)], (0.005, 0, 0), 'grey', 0) for x in (a, b)], [m.tube([(x, y + q * (0.055 + 0.061 * math.sin(t)), z - 0.058 * math.cos(t)) for t in np.linspace(-1.55, 1.55, 8)], 0.005, 'grey', 6) for x in np.arange(a + 0.2, b, 0.9)])
    half(-0.1, 4.98, -0.09, 2.73, -1); half(5.05, 12.5, -0.09, lo(-0.15) + 0.02, -1); half(0.0, 11.4, 8.64, lean(8.7) + 0.0, 1)
    m.tube([(0.45, -0.145, 2.7), (0.45, -0.14, 2.62), (0.09, -0.045, 2.47), (0.02, -0.03, 2.4), (0.015, -0.03, 2.3), (0.015, -0.03, -0.35)], 0.032, 'pipe', 14); [m.tube([(0.015, -0.03, z - 0.02), (0.015, -0.03, z + 0.02)], 0.038, 'pipe', 14) for z in (0.55, 2.2)]
    box = lambda v0, v1, z0, z1, d, mat, rr=0.006: f.plate([(-v1, z0), (-v0, z0), (-v0, z1), (-v1, z1)], 0.0, d, mat, rr); box(-0.01, 0.11, 2.44, 2.57, 0.055, 'grey', 0.01); r = random.Random(5)
    m.tube([(-0.02, 0.33, 2.62), (-0.09, 0.33, 2.625), (-0.1, 0.33, 2.6), (-0.1, 0.33, 2.53), (-0.075, 0.33, 2.515)], 0.007, 'iron', 8); m.tube([(-0.06, 0.02, 2.43), (-0.07, 0.1, 2.44), (-0.07, 0.16, 2.47), (-0.07, 0.24, 2.55), (-0.075, 0.33, 2.62), (-0.07, 0.42, 2.665), (-0.075, 0.8, 2.86), (-0.075, 1.4, 3.18), (-0.075, 2.2, 3.63), (-0.075, 2.9, 4.03)], 0.004, 'cable', 6)
    v = 0.41
    while v < 5.3: w = r.uniform(0.18, 0.5); z = 2.57 + r.uniform(-0.008, 0.008); f.plate([(-min(v + w, 5.4), z - 0.013), (-v, z - 0.013), (-v, z + 0.009), (-min(v + w, 5.4), z + 0.01)], 0.0, 0.05 + r.uniform(0, 0.012), 'ledge', 0.006); v += w + r.choice((0.0, 0.0, 0.03, 0.12))
    # ---- the porch: pale upright boards under slates, a thin red ridge
    x0, x1, xm, y0, E, R = 8.0, 9.7, 8.85, -0.8, 0.42, 0.93; k = (R - E) / 0.85; F = -1.75
    a = W(x0 + 0.06, 0, *east, 51); a.boards(0.0, 0.8, F, E - 0.03, 'boards', 0.13); a = W(x1 - 0.06, 0, *west, 52); a.boards(y0, 0.0, F, E - 0.03, 'boards', 0.13); a = W(0, y0, *north, 53); a.boards(x0 + 0.06, x1 - 0.06, F, lambda q: R - 0.04 - k * abs(q - xm), 'boards', 0.13)
    for q in (-1, 1): roof(m, [(xm, 0.0, R), (xm, y0 - 0.1, R), (xm + q * 0.97, y0 - 0.1, R - 0.97 * k), (xm + q * 0.97, 0.0, R - 0.97 * k)], (0, 1, 0), 60 + q, 0.2, 0.28, 0.007); a.plate([(xm, R - 0.13), (xm + q * 0.97, R - 0.97 * k - 0.13), (xm + q * 0.97, R - 0.97 * k + 0.0), (xm, R + 0.0)][::q], 0.06, 0.08, 'boards', 0.003)
    hiptiles(m, (xm, y0 - 0.12, R + 0.0), (xm, 0.0, R + 0.0), random.Random(4), half=0.09); m.box((x0 + 0.02, x1 - 0.02), (y0 + 0.02, 0.0), (F - 0.6, F + 0.12), 'concrete', 0.02)
    # ---- the store past the west end
    st = lambda v: 0.05 - 0.53 * abs(v - 0.5); O = -2.6; W(13.2, 0, *east, 61).blocks([(-2.3, O), (1.3, O), (1.3, st(-1.3) - u), (-0.5, st(0.5) - u), (-2.3, st(2.3) - u)], ends=(-1, 1), **K); W(16.3, 0, *west, 62).blocks([(-1.3, O), (2.3, O), (2.3, st(2.3) - u), (0.5, st(0.5) - u), (-1.3, st(-1.3) - u)], ends=(-1, 1), **K)
    W(0, -1.3, *north, 63).blocks([(13.2, O), (16.3, O), (16.3, st(-1.3) - u), (13.2, st(-1.3) - u)], ends=(-1, 1), **K); W(0, 2.3, *south, 64).blocks([(-16.3, O), (-13.2, O), (-13.2, st(2.3) - u), (-16.3, st(2.3) - u)], ends=(-1, 1), **K)
    for v in (-1.45, 2.45): roof(m, [(13.1, 0.5, st(0.5)), (16.4, 0.5, st(0.5)), (16.4, v, st(v)), (13.1, v, st(v))], (1, 0, 0), int(70 + v), **g)
    caps(m, (13.09, 0.5, st(0.5)), (16.41, 0.5, st(0.5)), rise=0.53, half=0.12, seed=6); [me.transform(WING) for me in m.parts[begun:]]  # turned only now: mark() reads each wall's own directions, and turned with m.at the pictures of these walls came out a fifth as wide
    # ---- what they are made of
    stone = L.pointed(L.warm((0.15, 0.115, 0.085), (0.25, 0.19, 0.13), 0.35), L.lime((0.2, 0.165, 0.12)), 0.3)  # brown, low in contrast: the lane wall lies in shade in most photos
    def plain(p):  # brown-grey slates, little between one and the next, worn pale in runs
        o = L.own(p); n = p.noise(6, 8, 0.72); c = p.mix(o, (0.125, 0.121, 0.11), (0.175, 0.168, 0.15)); c = p.mix(p.m('MULTIPLY', p.ramp(n, 0.4, 0.75), 0.5), c, (0.225, 0.215, 0.19)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(13, 8, 0.75, shift=7), 0.52, 0.68), 0.55), c, (0.07, 0.07, 0.063)); s = p.ramp(p.m('ADD', p.noise(24, 8, 0.76), p.m('MULTIPLY', p.noise(1.1, 3), 0.45)), 0.84, 0.92)
        c = p.mix(p.m('MULTIPLY', s, 0.6), c, (0.36, 0.35, 0.29)); return p.mix(L.grime(p, 0.55), c, (0.026, 0.026, 0.024)), p.lerp(n, 0.55, 0.82), 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(35, 6, 0.7, (1, 0.3, 1)), 0.0022), p.m('MULTIPLY', s, 0.001))
    def slates_(p):  # grey, with orange lichen in patches, most of it high up on the roof and in the wash below the roof windows
        g = plain(p); hy = p.ramp(p.m('ADD', p.sep[2], p.m('MULTIPLY', p.noise(0.9, 3, shift=5), 1.4)), 3.6, 6.4); k = p.ramp(p.m('ADD', p.m('ADD', p.noise(4.5, 8, 0.72), p.m('MULTIPLY', p.noise(0.8, 3), 0.35)), p.m('MULTIPLY', hy, 0.075)), 0.8, 0.84)
        return p.mix(p.m('MULTIPLY', k, 0.88), g[0], (0.47, 0.215, 0.03)), g[1], 0.0, p.m('ADD', g[3], p.m('MULTIPLY', k, 0.001))
    def ridge(p): n = p.noise(8, 8, 0.74); k = p.ramp(p.noise(11, 8, 0.75, shift=4), 0.6, 0.7); return p.mix(p.m('MULTIPLY', k, 0.6), p.mix(n, (0.05, 0.048, 0.045), (0.16, 0.15, 0.135)), (0.36, 0.28, 0.15)), 0.9, 0.0, p.m('MULTIPLY', n, 0.004)
    def limewash(p):  # many coats of whitewash over rough stone: chalky, grey-green where it stays damp, dust and rust in the hollows
        n = p.noise(3, 8, 0.7); run = p.ramp(p.noise(6, 7, 0.7, (1, 1, 0.18), shift=2), 0.5, 0.8); foot = p.m('MULTIPLY', p.ramp(p.sep[2], 1.0, -0.6), p.ramp(p.noise(4, 7, 0.7), 0.35, 0.65)); c = p.mix(n, (0.47, 0.465, 0.44), (0.66, 0.655, 0.63)); c = p.mix(p.m('MULTIPLY', run, 0.3), c, (0.27, 0.28, 0.255)); c = p.mix(p.m('MULTIPLY', p.ramp(p.noise(17, 7, 0.75, shift=8), 0.62, 0.74), 0.4), c, (0.3, 0.26, 0.19))
        c = p.mix(p.m('MULTIPLY', foot, 0.5), c, (0.17, 0.19, 0.12)); e = p.n('ShaderNodeAttribute'); e.attribute_name = 'edge'; c = p.mix(p.m('MULTIPLY', p.m('MULTIPLY', e.outputs['Fac'], p.ramp(p.noise(5, 7, 0.75, shift=9), 0.35, 0.7)), 0.5), c, (0.24, 0.24, 0.2)); return p.mix(L.grime(p, 0.4), c, (0.2, 0.19, 0.16)), 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(7, 5, 0.55, shift=1), 0.014), p.m('MULTIPLY', p.noise(45, 5), 0.0018))
    paint = lambda c, worn=0.35, rough=0.4: lambda p: (lambda g: (g[0], g[1], 0.0, g[3]))(L.gloss(c, 0.3, 0.2, worn, under=(0.3, 0.27, 0.21), rough=rough)(p)); tile = lambda p: (p.mix(p.m('MULTIPLY', p.ramp(p.noise(9, 8, 0.74), 0.55, 0.75), 0.6), p.mix(L.own(p), (0.3, 0.12, 0.06), (0.43, 0.2, 0.1)), (0.2, 0.17, 0.12)), 0.9, 0.0, p.m('MULTIPLY', p.noise(60, 5), 0.0015))
    leadsheet = lambda p: (p.mix(p.ramp(p.noise(6, 8, 0.72), 0.35, 0.7), (0.27, 0.31, 0.35), (0.42, 0.45, 0.47)), 0.7, 0.0, p.m('MULTIPLY', p.noise(12, 5), 0.002))
    return m.done({'granite': stone, 'mortar': L.lime((0.2, 0.165, 0.12)), 'white': limewash, 'limed': limewash, 'slate': slates_, 'ridge': ridge, 'hip': tile, 'dark': L.black, 'tar': L.dullblack, 'black': L.dullblack, 'clad': lambda p: (p.mix(p.noise(8, 6), (0.4, 0.38, 0.34), (0.56, 0.54, 0.49)), 0.5, 0.0, 0.0),
                   'pane': L.pane, 'lead': leadsheet, 'leadold': lambda p: (p.mix(p.ramp(p.noise(6, 8, 0.72), 0.35, 0.7), (0.09, 0.1, 0.11), (0.2, 0.215, 0.225)), 0.75, 0.0, p.m('MULTIPLY', p.noise(12, 5), 0.002)), 'galv': L.galv, 'grey': paint((0.36, 0.37, 0.36)), 'pipe': paint((0.68, 0.69, 0.68)), 'iron': L.rust if os.path.exists(f'{SCANS}/rust_coarse_01_color.jpg') else paint((0.09, 0.05, 0.03), 0.6, 0.8), 'cable': L.dullblack, 'ledge': L.lime((0.4, 0.33, 0.24)), 'boards': paint((0.52, 0.52, 0.49), 0.5, 0.6), 'concrete': L.concrete})

if __name__ == '__main__':  # OUT: a folder of your own, for when another bake is using /tmp/close
    o = longbarn(); OUT = os.environ.get('OUT', '/tmp/close'); os.makedirs(OUT, exist_ok=True)
    if 'look' in sys.argv:
        for i, a in enumerate((((14, 17, 6), (8, 0, 3), 32), ((-9, -14, 7), (3, -8, 2), 30), ((24, -20, 9), (8, -6, 2), 32), ((-3.3, 9.0, 4), (4, 0, 3), 32))): (str(i) in sys.argv or not any(q in sys.argv for q in '0123')) and picture(o, f'{OUT}/lb{i}.png', *a, 900, 560)
    else: bake(o, int(os.environ.get('SIZE', 4096)), out=OUT); flatten(o, longbarn, out=OUT)
