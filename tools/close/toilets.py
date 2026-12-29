# The toilet block at St Martin's campsite: rough granite under a hipped slate roof that runs on down over a porch on each side, and the red timber front with its
# washing-up bay. x points to its east side, y to its north front, the middle is the origin and the path 0. Sizes solved from two photographs (2010s) together with the
# laser survey, good to 10 cm. The north and west sides are as photographed; the east side is known only by its north end; the south side is judged, and left plain.
from building import *
from vessel import Vessel
import looks as L
HX, HY, PX, PY, EAVE, TOP, R = 3.34, 3.84, 4.95, 4.61, 2.95, 4.9, 0.8  # half sizes of the middle and out to the porches; the eaves, the ridge, half the ridge
O = 0.08; SX, SY = (TOP - EAVE) / (HX + O), (TOP - EAVE) / (HY + O - R)
roof = lambda x, y: TOP - max(SX * abs(x), SY * (abs(y) - R))
SANS = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'

def slate(p):  # Welsh slate, each its own grey, greener where it stays damp, with pale lichen in spots
    o = L.own(p); n = p.noise(7, 7, 0.7); c = p.mix(p.ramp(o, 0.05, 0.95), (0.115, 0.118, 0.124), (0.175, 0.176, 0.18)); c = p.mix(p.ramp(p.m('FRACT', p.m('MULTIPLY', o, 9.7)), 0.93, 0.97), c, (0.2, 0.185, 0.175)); c = p.mix(p.m('MULTIPLY', p.ramp(n, 0.4, 0.75), 0.5), c, (0.12, 0.125, 0.115))
    s = p.ramp(p.m('ADD', p.noise(24, 8, 0.76), p.m('MULTIPLY', p.noise(1.1, 3), 0.45)), 0.86, 0.92); c = p.mix(p.m('MULTIPLY', s, 0.6), c, (0.36, 0.36, 0.31)); return p.mix(L.grime(p, 0.5), c, (0.03, 0.032, 0.03)), p.lerp(n, 0.5, 0.78), 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(35, 6, 0.7, (1, 0.3, 1)), 0.0016), p.m('MULTIPLY', s, 0.001))
def hip(p):  # tiles of grey cement along the hips, half hidden by orange and grey lichen
    l = L.lichen(p); g = p.ramp(p.m('ADD', p.noise(5, 9, 0.75), p.m('MULTIPLY', p.m('SUBTRACT', p.sep[2], 3.9), 0.09)), 0.5, 0.62); c = p.mix(p.noise(9, 7, 0.7), (0.1, 0.095, 0.085), (0.27, 0.26, 0.23)); return p.mix(g, c, l[0]), 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', g, 0.006), p.m('MULTIPLY', p.noise(50, 5), 0.003))
def render(p): n = p.noise(3, 8, 0.7); run = p.ramp(p.noise(8, 6, 0.7, (1, 1, 0.12)), 0.5, 0.8); return p.mix(L.grime(p, 0.5), p.mix(p.m('MULTIPLY', run, 0.35), p.mix(n, (0.19, 0.19, 0.18), (0.29, 0.285, 0.265)), (0.1, 0.105, 0.09)), (0.06, 0.065, 0.045)), 0.95, 0.0, p.m('ADD', p.m('MULTIPLY', p.noise(90, 4), 0.004), p.m('MULTIPLY', n, 0.006))
def frosted(p): return p.mix(p.noise(2, 3), (0.1, 0.11, 0.11), (0.17, 0.18, 0.18)), 0.3, 0.0, p.m('MULTIPLY', p.noise(70, 3), 0.0015)
RED = (0.235, 0.024, 0.018)

def make():
    m = Vessel('toilets'); LOW = -0.35
    # ---- the roof: each slope a trapezium between the hips, and a strip on down over the porch
    ends = {'n': (2.14, PY), 's': (2.14, PY), 'w': (2.33, PX), 'e': (3.12, PX)}
    for q, k in ((1, 'n'), (-1, 's')):
        d = V((0, q, -SY)).normalized(); n = V((0, q * SY, 1)).normalized(); o = V((0, q * R, TOP)); e = V((-q, 0, 0)); U = (HY + O - R) / abs(d.y); w, far = ends[k]; F = (far + O - R) / abs(d.y); at = lambda a, u: o + e * a + d * u
        slates(m, at, n, [[(0.0, 0.0), (HX + O, U), (-HX - O, U)], [(w, U - 0.001), (w, F), (-w, F), (-w, U - 0.001)]], 3 + q, F + 0.03)
        for s in ([(0, 0.05), (HX + O - 0.05, U - 0.02), (0.05 - HX - O, U - 0.02)], [(w - 0.02, U - 0.03), (w - 0.02, F - 0.03), (0.02 - w, F - 0.03), (0.02 - w, U - 0.03)]): m.slab([at(*p) - n * 0.03 for p in s], n * 0.028, 'dark', 0)
    for q, k in ((1, 'e'), (-1, 'w')):
        d = V((q, 0, -SX)).normalized(); n = V((q * SX, 0, 1)).normalized(); o = V((0, 0, TOP)); e = V((0, q, 0)); U = (HX + O) / abs(d.x); w, far = ends[k]; F = (far + O) / abs(d.x); at = lambda a, u: o + e * a + d * u
        slates(m, at, n, [[(-R, 0.0), (R, 0.0), (HY + O, U), (-HY - O, U)], [(w, U - 0.001), (w, F), (-w, F), (-w, U - 0.001)]], 13 + q, F + 0.03)
        for s in ([(-R, 0.05), (R, 0.05), (HY + O - 0.05, U - 0.02), (0.05 - HY - O, U - 0.02)], [(w - 0.02, U - 0.03), (w - 0.02, F - 0.03), (0.02 - w, F - 0.03), (0.02 - w, U - 0.03)]): m.slab([at(*p) - n * 0.03 for p in s], n * 0.028, 'dark', 0)
    r = random.Random(8); tiles = lambda a, b: hiptiles(m, a, b, r)
    tiles((0, -R, TOP), (0, R, TOP))
    for x in (-1, 1):
        for y in (-1, 1): e = V((x * (HX + O + 0.02), y * (HY + O + 0.02), EAVE + 0.0)); tiles((0, y * R, TOP), e); m.turned([(0.0, 0.1), (0.02, 0.1)], e + V((0, 0, 0.03)), (x, y, -0.5), 'hip', 12); m.tube([e + V((x * 0.0, 0, 0.06)), e + V((x * 0.05, y * 0.05, 0.05)), e + V((x * 0.07, y * 0.07, 0.1))], 0.008, 'rust', 6)
    # ---- walls. Wall(foot, along, out): along runs to the right of someone facing it
    W = lambda x, y, along, out, seed: Wall(m, (x, y, 0), along, out, seed); wallN = W(0, HY, (-1, 0, 0), (0, 1, 0), 4); wallS = W(0, -HY, (1, 0, 0), (0, -1, 0), 5); wallW = W(-HX, 0, (0, -1, 0), (-1, 0, 0), 6); wallE = W(HX, 0, (0, 1, 0), (1, 0, 0), 7)
    bit = lambda w, a, b, top, low=LOW: w.blocks([(a, low), (b, low), (b, top), (a, top)], (), size=(0.42, 0.2), cell=0.055, joint=0.011, small=0.7, flush=0.014, proud=(0.012, 0.022))  # flat rubble, squared more or less, in pale mortar rubbed nearly flush (P785)
    T = EAVE - 0.14
    bit(wallN, -HX, -1.97, T); bit(wallN, 1.97, HX, T); bit(wallS, -HX, -1.97, T); bit(wallS, 1.97, HX, T); bit(wallW, -HY, -2.15, T); bit(wallW, 2.15, HY, T); bit(wallE, -HY, -2.95, T); bit(wallE, 2.95, HY, T)
    # fascias and gutters under the middle's eaves, either side of each porch
    def eave(w, a, b, off, z): w.plate([(a, z - 0.15), (b, z - 0.15), (b, z - 0.015), (a, z - 0.015)], 0.0, 0.05, 'red', 0.003); gutter(m, w.at(a, z - 0.01, 0.052), w.at(b, z - 0.01, 0.052), w.n)
    for w, half, c in ((wallN, HX, 2.14), (wallS, HX, 2.14), (wallW, HY, 2.33), (wallE, HY, 3.12)):
        for a, b in ((-half - 0.05, -c), (c, half + 0.05)): eave(w, a, b, 0, EAVE)
    zy, zx = roof(0, PY + O), roof(PX + O, 0)
    # the raking boards at each porch's sides, and what is over the walls under them
    def rake(base, out, side, u0, u1, S, edge, fill, z0):  # base: on the middle's wall; side: which way the porch's side faces
        z = lambda u: EAVE + 0.0 - S * (u - 0.08); p = lambda u, h, o: V(base) + V(out) * u + V((0, 0, h)) + V(side) * o
        m.slab([p(u0, z(u0) - 0.2, edge), p(u1 + 0.06, z(u1 + 0.06) - 0.17, edge), p(u1 + 0.06, z(u1 + 0.06) - 0.012, edge), p(u0, z(u0) - 0.012, edge)], V(side) * 0.024, 'red', 0.003)
        if fill:
            h = z0
            while h < z(u0) - 0.04:
                t = min(h + 0.135, z(u0) - 0.04); far = lambda q: min(u1, 0.08 + (EAVE - 0.03 - q) / S); line = [p(u0, h, 0.0), p(far(h), h, 0.0)] + ([p(far(h), min(t, z(u1) - 0.03), 0.0)] if far(h) >= u1 and z(u1) - 0.03 > h else []) + [p(max(u0 + 0.01, far(t)), t, 0.0), p(u0, t, 0.0)]; m.slab(line, V(side) * (0.018 + 0.004 * r.random()), 'red', 0.002); h += 0.139
    # ---- the north porch: red boards, two windows and the washing-up bay. s runs west: -1.97 is its east corner
    f = W(0, PY, (-1, 0, 0), (0, 1, 0), 9); B0, B1, W0, W1, SILL, HEAD, TOPF = -1.84, -0.70, 1.0, 0, 1.36, 2.2, zy - 0.1
    lap = lambda w, *a: w.lap(*a)
    lap(f, B1, 1.97, 0.06, SILL - 0.05); lap(f, B1, -0.47, SILL - 0.05, TOPF); lap(f, 1.55, 1.97, SILL - 0.05, TOPF); lap(f, 0.47, 0.57, SILL - 0.05, TOPF); lap(f, B1 - 0.0, 1.97, HEAD + 0.02, TOPF, 0.001); lap(f, -1.97, B0, 0.06, TOPF); lap(f, B0, B1, HEAD + 0.1, TOPF)
    f.plate([(B1, 0.0), (1.95, 0.0), (1.95, TOPF), (B1, TOPF)], -0.05, -0.012, 'dark', 0)
    for a0 in (-0.47, 0.57):  # frames, with the casement set in and a drip under it
        a1 = a0 + 0.98; c = lambda a, b, z0, z1, off: [f.at(a, z0, off), f.at(b, z0, off), f.at(b, z1, off), f.at(a, z1, off)]; m.pane(c(a0, a1, SILL, HEAD + 0.02, 0.045), (0.065 / 0.98, 1 - 0.065 / 0.98, 0.07, 0.93), 0.09, 'red', 0.005); m.pane(c(a0 + 0.07, a1 - 0.07, SILL + 0.06, HEAD - 0.045, 0.03), (0.075, 0.925, 0.085, 0.915), 0.045, 'red', 0.006, 'frosted', None); m.box(*[sorted((f.at(a1 - 0.19, SILL + 0.15, 0.04)[i], f.at(a1 - 0.12, SILL + 0.165, 0.055)[i])) for i in range(3)], 'upvc', 0.003)
    f.plate([(-0.56, SILL - 0.045), (1.6, SILL - 0.045), (1.6, SILL), (-0.56, SILL)], 0.0, 0.075, 'red', 0.006)
    # the bay: lined with boards, a steel sink on a red apron, a window over it, notices, a draining rack
    D = 0.86; back = W(0, PY - D, (-1, 0, 0), (0, 1, 0), 10); lap(back, B0, B1, 0.5, 1.5); back.plate([(B0, 0), (B1, 0), (B1, 2.4), (B0, 2.4)], -0.04, -0.012, 'dark', 0); m.pane([back.at(a, z, 0.03) for a, z in ((B0 + 0.32, 1.42), (B1, 1.42), (B1, 2.3), (B0 + 0.32, 2.3))], (0.08, 0.92, 0.08, 0.92), 0.06, 'red', 0.005, 'frosted'); lap(back, B0, B0 + 0.32, 1.5, 2.4)
    for a, q in ((B0, 1), (B1, -1)): e = Wall(m, f.at(a, 0, 0), V((0, -1, 0)), V((-q, 0, 0)), 12); e.plate([(0.0, 0.0), (D, 0.0), (D, 2.4), (0.0, 2.4)], -0.02, 0.0, 'red', 0)
    for a in (B0 - 0.05, B1 - 0.05): f.plate([(a, 0.0), (a + 0.1, 0.0), (a + 0.1, HEAD + 0.12), (a, HEAD + 0.12)], 0.012, 0.032, 'red', 0.004)
    f.plate([(B0, HEAD + 0.03), (B1, HEAD + 0.03), (B1, HEAD + 0.12), (B0, HEAD + 0.12)], 0.012, 0.032, 'red', 0.004); f.plate([(B0, HEAD + 0.12), (B1, HEAD + 0.12), (B1, HEAD + 0.14), (B0, HEAD + 0.14)], -D, 0.0, 'red', 0)
    f.plate([(B0, 0.56), (B1, 0.56), (B1, 0.85), (B0, 0.85)], -0.13, -0.10, 'red', 0.004)
    top = [[f.at(a, 0.87, -o) for a in np.linspace(B0 + 0.01, B1 - 0.01, 25)] for o in np.linspace(0.09, 0.62, 13)]
    for i, row in enumerate(top):
        for j, p in enumerate(row):
            a, b = (j / 24 - 0.36) / 0.24, (i / 12 - 0.5) / 0.36; p.z -= 0.17 * max(0, 1 - max(abs(a), abs(b)) ** 7) if max(abs(a), abs(b)) < 1 else 0
            if j > 16 and 1 < i < 11: p.z -= 0.006 * (j % 2)
    m.sheet(top, 'steel', 0.003, smooth=True, flip=True); f.plate([(B0 + 0.01, 0.84), (B1 - 0.01, 0.84), (B1 - 0.01, 0.875), (B0 + 0.01, 0.875)], -0.095, -0.085, 'steel', 0.003); f.plate([(B0 + 0.01, 0.86), (B1 - 0.01, 0.86), (B1 - 0.01, 1.0), (B0 + 0.01, 1.0)], -0.632, -0.62, 'steel', 0.003)
    for a in (-1.5, -1.3): m.tube([f.at(a, 0.87, -0.58), f.at(a, 1.0, -0.58)], 0.013, 'steel', 10); m.turned([(0, 0.02), (0.03, 0.026), (0.045, 0.02)], f.at(a, 1.0, -0.58), (0, 0, 1), 'steel', 10); m.tube([f.at(a, 0.97, -0.58), f.at(a, 0.985, -0.5), f.at(a, 0.95, -0.46)], 0.011, 'steel', 10)
    for z in (1.12, 1.23): back.plate([(-1.42, z), (-1.27, z), (-1.27, z + 0.085), (-1.42, z + 0.085)], 0.02, 0.024, 'green', 0)
    for k in range(9): a = -1.12 + k * 0.047; m.tube([f.at(a, 0.9, -0.3), f.at(a, 1.22, -0.4)], 0.006, 'upvc', 6)
    for z in (0.9, 1.0, 1.1, 1.22): m.tube([f.at(-1.14, z, -0.3 - (z - 0.9) * 0.31), f.at(-0.73, z, -0.3 - (z - 0.9) * 0.31)], 0.008, 'upvc', 6)
    m.tube([f.at(-1.42, 0.68, -0.4), f.at(-1.42, 0.12, -0.4), f.at(-1.42, 0.06, -0.33), f.at(-1.42, 0.06, 0.07)], 0.021, 'upvc', 10); m.tube([f.at(-0.85, 0.7, -0.45), f.at(-0.85, 0.05, -0.45)], 0.021, 'galv', 10); f.plate([(B0, -0.02), (B1, -0.02), (B1, 0.02), (B0, 0.02)], -D, -0.02, 'black', 0)
    m.tube([f.at(B1 + 0.02, 0.055, 0.075), f.at(1.93, 0.035, 0.075), f.at(2.03, 0.035, 0.03), f.at(2.05, 0.09, -0.05), f.at(2.05, 0.78, -0.25), f.at(2.02, 0.83, -0.3), f.at(1.99, 0.83, -0.4)], 0.021, 'upvc', 12); [m.tube([f.at(a, 0.05, 0.075), f.at(a + 0.05, 0.049, 0.075)], 0.027, 'upvc', 12) for a in (0.1, 0.85, 1.6)]
    for q, s in ((-1.97, V((1, 0, 0))), (1.97, V((-1, 0, 0)))):  # its two sides
        g = Wall(m, f.at(q, 0, 0), V((0, -1, 0)) if q < 0 else V((0, 1, 0)), s, 14); a, b = (0.0, PY - HY) if q < 0 else (HY - PY, 0.0); lap(g, a, b, 0.06, zy - 0.12); rake((f.at(q, 0, 0).x, HY, 0), (0, 1, 0), s, 0.05, PY - HY, SY, 0.16, True, zy - 0.13); g.plate([(a, zy - 0.12), (b, zy - 0.12), (b, zy + 0.02) if q < 0 else (b, zy - 0.02), (a, zy - 0.0)], -0.02, 0.018, 'red', 0)
    m.box((-2.12, 2.12), (HY + 0.05, PY + 0.05), (zy - 0.16, zy - 0.145), 'red', 0); eave(f, -2.14, 2.14, 0, zy + 0.035); D0 = f.at(1.72, zy - 0.03, 0.105); pipe(m, [D0, D0 + V((0, 0, -0.08)), D0 + V((0, -0.035, -0.18)), D0 + V((0, -0.035, 0.12 - D0.z)), D0 + V((0, 0.04, 0.05 - D0.z))], (0.9, 1.7, 2.1)); m.turned([(0, 0.13), (0.03, 0.12), (0.035, 0.0)], (D0.x, D0.y + 0.03, 0.0), (0, 0, 1), 'black', 16)
    pipe(m, [wallN.at(2.24, EAVE - 0.05, 0.11), wallN.at(2.24, EAVE - 0.16, 0.11), wallN.at(2.22, EAVE - 0.3, 0.1), wallN.at(2.2, zy + 0.1, 0.1)])
    # ---- the west porch: stone, open at its north end
    g = W(-PX, 0, (0, -1, 0), (-1, 0, 0), 21); bit(g, -2.15, 2.15, zx - 0.13); eave(g, -2.33, 2.33, 0, zx + 0.035); P = g.at(0.5, zx - 0.03, 0.105); pipe(m, [P, P + V((0, 0, -0.1)), P + V((0.03, 0, -0.2)), P + V((0.03, 0, 0.14 - P.z)), P + V((-0.05, 0, 0.05 - P.z))], (0.8, 1.6)); s = W(0, -2.15, (1, 0, 0), (0, -1, 0), 22); bit(s, -PX, -HX, zx - 0.13)
    rake((-HX, 2.15, 0), (-1, 0, 0), (0, 1, 0), 0.05, PX - HX, SX, 0.16, True, 2.02); rake((-HX, -2.15, 0), (-1, 0, 0), (0, -1, 0), 0.05, PX - HX, SX, 0.16, True, zx - 0.16)
    e = W(-PX + 0.0, 2.15, (1, 0, 0), (0, 1, 0), 23); bit(e, 0.0, 0.24, zx - 0.13); m.slab([(-PX + 0.2, -1.95, 0), (-HX, -1.95, 0), (-HX, -1.95, 2.8), (-PX + 0.2, -1.95, 2.0)], (0, 0.05, 0), 'dark', 0); m.box((-HX + 0.0, -HX + 0.03), (-2.1, 2.15), (0, 2.7), 'dark', 0); m.box((-PX + 0.23, -PX + 0.25), (-2.0, 2.0), (0, 2.0), 'dark', 0); m.box((-PX + 0.25, -HX), (-1.95, 2.12), (-0.02, 0.01), 'path', 0)
    for x in (0.0, 0.3): m.beam((-HX - 0.14 - x, 1.75, 0.0), (-HX - 0.1 - x, 1.45, 1.05), 0.025, 0.05, 'timber')
    for k in range(5): z = 0.18 + k * 0.19; y = 1.75 - 0.286 * z; m.beam((-HX - 0.13, y, z), (-HX - 0.43, y, z), 0.022, 0.06, 'timber')
    # ---- the east porch: its north end is rendered; the rest has not been seen
    g = W(PX, 0, (0, 1, 0), (1, 0, 0), 31); bit(g, -2.95, 2.95, zx - 0.13); eave(g, -3.12, 3.12, 0, zx + 0.035); s = W(0, 2.95, (-1, 0, 0), (0, 1, 0), 32); t = lambda x: EAVE - 0.03 - SX * (x - HX - 0.08)
    for y, q in ((2.97, 1), (-2.97, -1)): m.slab([(PX, y, LOW), (HX, y, LOW), (HX, y, t(HX)), (PX, y, t(PX))], (0, -q * 0.15, 0), 'render', 0.01); rake((HX, y, 0), (1, 0, 0), (0, q, 0), 0.05, PX - HX, SX, 0.14, False, 0); m.box((HX, PX - 0.02), sorted((y, y + q * 0.02)), (LOW, 0.2), 'render', 0.01)
    # ---- the south porch, judged: stone, with nothing in it
    g = W(0, -PY, (1, 0, 0), (0, -1, 0), 41); bit(g, -1.97, 1.97, zy - 0.13); eave(g, -2.14, 2.14, 0, zy + 0.035)
    for q in (-1, 1): h = W(q * 1.97, 0, (0, q, 0), (q, 0, 0), 42 + q); a, b = sorted((-q * PY, -q * HY)); bit(h, a, b, zy - 0.13); rake((q * 1.97, -HY, 0), (0, -1, 0), (q, 0, 0), 0.05, PY - HY, SY, 0.16, True, zy - 0.16)
    # ---- the path round it, the fire point, a red box, a bin
    for x, y in (((-4.9, 3.6), (3.8, 5.55)), ((-6.0, -4.9), (-2.9, 5.2)), ((-4.9, -3.3), (2.1, 3.85))): m.box(x, y, (-0.25, 0.0), 'path', 0.02)
    a0, a1, y0, y1 = 2.18, 3.12, HY + 0.12, HY + 0.62; k = W(0, y1, (-1, 0, 0), (0, 1, 0), 51); m.box((-a1, -a0), (y0, y1), (0.03, 0.93), 'fire', 0.012); m.slab([(-a1 - 0.03, y0, 0.98), (-a0 + 0.03, y0, 0.98), (-a0 + 0.03, y1 + 0.035, 0.93), (-a1 - 0.03, y1 + 0.035, 0.93)], (0, 0, 0.03), 'fire', 0.008); k.plate([(a0 - 0.03, 0.885), (a1 + 0.03, 0.885), (a1 + 0.03, 0.935), (a0 - 0.03, 0.935)], 0.015, 0.035, 'fire', 0.004)
    m.turned([(0, 0.1), (0.05, 0.1), (0.06, 0.085), (0.09, 0.085), (0.1, 0.06)], (-a1, y1 - 0.2, 0.72), (-1, 0, 0), 'fire', 20)
    m.words('Fire', k.at(a0 + 0.16, 0.66, 0.001), k.u, (0, 0, 1), 0.075, 'white', SANS); m.words('point', k.at(a0 + 0.19, 0.57, 0.001), k.u, (0, 0, 1), 0.075, 'white', SANS)
    k.plate([(a0 + 0.13, 0.745), (a0 + 0.35, 0.745), (a0 + 0.35, 0.845), (a0 + 0.13, 0.845)], 0.0, 0.003, 'white', 0); k.plate([(a0 + 0.15, 0.785), (a0 + 0.24, 0.785), (a0 + 0.24, 0.825), (a0 + 0.15, 0.825)], 0.003, 0.005, 'ink', 0); k.plate([(a0 + 0.27, 0.765), (a0 + 0.31, 0.765), (a0 + 0.31, 0.83), (a0 + 0.27, 0.83)], 0.003, 0.005, 'ink', 0)
    k.plate([(a0 + 0.6, 0.45), (a0 + 0.83, 0.45), (a0 + 0.83, 0.74), (a0 + 0.6, 0.74)], 0.0, 0.003, 'green', 0); [k.plate([(a0 + 0.63, z), (a0 + w, z), (a0 + w, z + 0.012), (a0 + 0.63, z + 0.012)], 0.003, 0.0045, 'pale', 0) for z, w in ((0.7, 0.78), (0.66, 0.8), (0.62, 0.74), (0.58, 0.8), (0.54, 0.77), (0.5, 0.79))]
    m.box((1.99, 2.42), (HY + 0.15, HY + 0.7), (0.02, 0.42), 'red', 0.01); m.box((1.97, 2.44), (HY + 0.13, HY + 0.72), (0.42, 0.45), 'red', 0.006)
    m.turned([(0.0, 0.105), (0.01, 0.112), (0.32, 0.118), (0.325, 0.125), (0.37, 0.125), (0.385, 0.11), (0.395, 0.0)], (0.92, PY + 0.2, 0.0), (0, 0, 1), 'cream', 28); m.box((0.86, 0.98), (PY + 0.3, PY + 0.36), (0.01, 0.03), 'black', 0.004)
    def rubble(p):  # granite in greys and browns, no two stones alike, dry and pale in the sun
        g = L.granite(p); o = L.own(p); c = p.mix(p.ramp(o, 0.25, 0.75), p.mix(1.0, g[0], (1.12, 1.14, 1.16), 'MULTIPLY'), p.mix(1.0, g[0], (1.25, 1.08, 0.9), 'MULTIPLY')); c = p.mix(p.ramp(p.m('FRACT', p.m('MULTIPLY', o, 7.3)), 0.2, 0.9), p.mix(1.0, c, (0.86, 0.86, 0.87), 'MULTIPLY'), c); return p.mix(0.2, c, (0.33, 0.3, 0.26)), *g[1:]
    flat = lambda c, r=0.5: lambda p: (p.mix(L.grime(p, 0.4), c, tuple(v * 0.3 for v in c)), r, 0.0, 0.0)
    return m.done({'slate': slate, 'hip': hip, 'granite': rubble, 'mortar': lambda p: (lambda g: (p.mix(0.6, g[0], (0.42, 0.385, 0.32)), *g[1:]))(L.mortar(p)), 'red': L.gloss(RED, 0.25, 0.25, 0.2, rough=0.42), 'black': L.dullblack, 'dark': L.black, 'rust': L.rust, 'frosted': frosted, 'upvc': L.upvc, 'steel': L.steel, 'green': flat((0.03, 0.3, 0.11)), 'galv': L.galv, 'path': L.concrete, 'timber': L.timber, 'render': render,
                   'fire': L.gloss((0.55, 0.012, 0.014), 0.2, 0.15, 0.15, rough=0.3), 'white': flat((0.75, 0.75, 0.74)), 'ink': L.black, 'pale': flat((0.3, 0.55, 0.36)), 'cream': flat((0.5, 0.46, 0.36))})

if __name__ == '__main__':
    o = make()
    if 'look' in sys.argv:
        picture(o, '/tmp/s/tb1.png', (-7.6, 20, 1.7), (-0.6, 0, 1.9), 50, 1400, 875); picture(o, '/tmp/s/tb2.png', (-26, 15, 1.6), (-0.6, 0, 1.6), 75, 1400, 875); picture(o, '/tmp/s/tb3.png', (12, -12, 5), (0, 0, 1.6), 45, 1000, 625)
    else: bake(o, int(os.environ.get('SIZE', 4096)))
