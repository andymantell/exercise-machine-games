# The launching trolley the St Martin's gigs are wheeled to the water on: two fat knobbly tyres, a box-steel axle with a channel for the keel, two bent
# tubes and a cross handle. From Andy's photograph of Galatea's, its shape solved together with the camera (typically within 1 cm), the scale from its
# tyres, taken as the common 22 in, which puts the camera 1.54 m up; the far side of the hubs is judged. x runs from the axle to the handle, the
# ground is 0. It stands at rest, on the bends of its tubes.
from kit import *
import looks as L

R, TREAD, T = 0.287, 0.24, 0.45  # m: a tyre's radius and width; half the track
TUBE, HANDLE = 0.016, 0.0165; BEND, END = (0.605, 0.257, 0.212), (1.541, 0.251, 0.624)
TILT = math.radians(20.0)  # from how it was held in the photograph to how it stands by itself


def pipe(p): return p.mix(p.ramp(p.noise(26, 6, 0.7), 0.4, 0.75), (0.5, 0.5, 0.5), (0.3, 0.3, 0.3)), p.lerp(p.noise(18, 6), 0.22, 0.48), 0.9, 0.0
def stained(p):  # galvanised, gone brown with salt and sand
    g = L.zinc(p); return p.mix(p.ramp(p.noise(7, 8, 0.72), 0.22, 0.6), g[0], (0.15, 0.1, 0.045)), p.lerp(p.noise(9), 0.45, 0.8), 0.35, g[3]

def knob(p): return p.mix(p.ramp(p.noise(40, 5, 0.7), 0.35, 0.8), (0.022, 0.022, 0.022), (0.13, 0.12, 0.1)), p.lerp(p.noise(30), 0.32, 0.6), 0.0, 0.0  # rubbed smooth by sand, which is left on it


def wheel(m, y):
    s = 1 if y > 0 else -1; h, q = TREAD / 2, 0.112; k = R - 0.0075
    crown = lambda u: k - 0.075 * min(1.0, abs(u) / h) ** 3.2  # a fat round tyre
    prof = [(-h * 0.7, q - 0.004), (-h * 0.78, q + 0.012), (-h * 0.94, q + 0.045), (-h, k * 0.66), (-h, k * 0.73)] + [(u * h, crown(u * h)) for u in (-0.97, -0.9, -0.8, -0.65, -0.45, -0.2, 0)]
    m.turned(prof + [(-u, r) for u, r in prof[-2::-1]], (0, y, R), (0, 1, 0), 'rubber', 72)
    n = 36  # rows of low blocks round the tread, the rows of one half between those of the other
    for i in range(n):
        for j in range(-5, 5):
            u = (j + 0.5) * 0.0229; a = 2 * math.pi * (i + (0.12 if j < 0 else -0.12)) / n; tip = math.atan2(crown(abs(u) + 0.002) - crown(abs(u) - 0.002), 0.004) * (1 if u > 0 else -1)
            bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); w, l, d = 0.018, 0.0165, 0.017
            for v in bm.verts:
                if v.co.z > 0: v.co.x *= 0.82; v.co.y *= 0.88
            bm.transform(Matrix.Translation((0, y, R)) @ Matrix.Rotation(-a, 4, 'Y') @ Matrix.Translation((0, u, crown(u))) @ Matrix.Rotation(tip, 4, 'X') @ Matrix.Diagonal((l, w, d, 1))); m.take(bm, 'knob')
    for e in (1, -1): m.turned([(e * h * 0.8, q * 1.0), (e * h * 0.86, q * 1.08), (e * h * 0.82, q * 1.1), (e * h * 0.74, q * 0.95), (e * h * 0.16, q * 0.86), (e * h * 0.1, q * 0.5), (e * h * 0.2, q * 0.42), (e * h * 0.22, 0.02)], (0, y, R), (0, 1, 0), 'rim', 40)
    m.turned([(0, 0.03), (0.1, 0.03), (0.105, 0.024)], (0, y - s * h * 0.86, R), (0, s, 0), 'rim', 20)  # the hub, and its cap outside
    m.turned([(0, 0.026), (0.04, 0.026), (0.05, 0.018), (0.052, 0.002)], (0, y + s * h * 0.2, R), (0, s, 0), 'rim', 20)
    for i in range(4): a = i * math.pi / 2 + 0.5; m.turned([(0, 0.011), (0.012, 0.011), (0.014, 0.007)], (0.052 * math.cos(a), y + s * h * 0.22, R + 0.052 * math.sin(a)), (0, s, 0), 'rim', 6)


def trolley(rest=True):
    m = Model('trolley'); [wheel(m, q * T) for q in (1, -1)]
    if rest: m.at = Matrix.Translation((0, 0, R)) @ Matrix.Rotation(TILT, 4, 'Y') @ Matrix.Translation((0, 0, -R))
    e = T - TREAD / 2 + 0.03
    m.box((-0.04, 0.04), (-e, e), (0.208, 0.295), 'box', 0.006, steps=3); m.turned([(-T, 0.0125), (T, 0.0125)], (0, 0, R - 0.03), (0, 1, 0), 'rim', 12)
    # the channel the keel sits in, its flanges' corners rounded off
    w, z, hf, r = 0.056, 0.2955, 0.04, 0.018; x0, x1 = -0.171, 0.121; m.box((x0, x1), (-w, w), (z, z + 0.006), 'galv', 0.0015)
    side = [(x0, z), (x1, z)] + [(x1 - r + r * math.cos(k * math.pi / 12), z + hf - r + r * math.sin(k * math.pi / 12)) for k in range(7)] + [(x0 + r - r * math.sin(k * math.pi / 12), z + hf - r + r * math.cos(k * math.pi / 12)) for k in range(7)]
    for q in (1, -1): m.slab([(x, q * w, h) for x, h in side], (0, -q * 0.006, 0), 'galv', 0.0012); m.beam((-0.03, q * (w + 0.003), z + 0.001), (0.035, q * (w + 0.003), z + 0.001), 0.009, 0.007, 'rim')  # and the welds
    bend = lambda a, b, c, k=0.045: [a] + [tuple((V(b) + (V(a) - V(b)).normalized() * k).lerp(V(b), u).lerp(V(b).lerp(V(b) + (V(c) - V(b)).normalized() * k, u), u)) for u in np.linspace(0, 1, 9)] + [c]
    for q in (1, -1): s = lambda p: (p[0], q * p[1], p[2]); m.tube(bend((0.0, q * 0.214, 0.2), s(BEND), s(END)), TUBE, 'pipe', 18); g = V(s(END)) - V(s(BEND)); g.normalize(); m.tube([V(s(END)) - g * 0.02, V(s(END)) - g * 0.01], TUBE + 0.0025, 'pipe', 14)
    x, d, z = END[0], 0.448, END[2]; m.tube([(x, -d, z), (x, d, z)], HANDLE, 'pipe', 24, ends=False)
    for q in (1, -1): m.tube([(x, q * d, z), (x, q * (d + 0.0004), z), (x, q * d, z), (x, q * (d - 0.06), z)], [HANDLE, HANDLE - 0.001, HANDLE - 0.0026, HANDLE - 0.0026], 'dark', 24, ends=False); m.turned([(0, HANDLE - 0.001), (0.001, HANDLE - 0.001)], (x, q * (d - 0.055), z), (0, 1, 0), 'dark', 16)
    return m.done({'rubber': L.rubber, 'knob': knob, 'rim': lambda p: (lambda r: (p.mix(p.nook(0.2), p.tint(r[0], 0.9, 0.55), (0.02, 0.012, 0.009)), *r[1:]))(L.rust(p)), 'box': stained, 'galv': L.zinc, 'pipe': pipe, 'dark': L.black})


if __name__ == '__main__':
    how = sys.argv[1] if len(sys.argv) > 1 else ''
    if how == 'photo':  # from where Andy's photograph was taken: the numbers of its camera
        o = trolley(False); px, py, pz, yaw, pit, roll, f = [float(v) for v in sys.argv[2].split(',')]; F = V((math.cos(yaw) * math.cos(pit), math.sin(yaw) * math.cos(pit), math.sin(pit))); r = F.cross(V((0, 0, 1))).normalized(); u = r.cross(F); r, u = r * math.cos(roll) + u * math.sin(roll), u * math.cos(roll) - r * math.sin(roll)
        picture(o, '/tmp/s/trolley_photo.png', (2, -2, 1), (0, 0, 0), w=2048, h=1536, samples=8); c = bpy.context.scene.camera; c.data.lens = f * 1000 / 2048 * 36; mat = Matrix((r, u, -F)).transposed().to_4x4(); mat.translation = (px, py, pz); c.matrix_world = mat
        s = bpy.context.scene.render; s.use_border = s.use_crop_to_border = True; s.border_min_x, s.border_max_x, s.border_min_y, s.border_max_y = 900 / 2048, 1, 0, 536 / 1536; bpy.ops.render.render(write_still=True)
    elif how == 'look': o = trolley(); picture(o, '/tmp/s/trolley_rest.png', (2.4, -1.7, 1.25), (0.5, 0, 0.2), 45, samples=12)
    else: bake(trolley(), 2048)
