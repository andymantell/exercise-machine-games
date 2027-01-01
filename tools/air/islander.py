# Skybus's Britten-Norman Islander, a BN-2B: python3 tools/air/islander.py FOLDER. Sizes from the maker's general arrangement with its dimensions, sections from a plan of 1970s date
# drawn up from the maker's; her paint off photographs. She stands level here; the drawing has her nose a degree up. Judged: what is inside the intakes, and the underside.
from air import *
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/air'
G, MAINS, NOSE = 0.37, 4.40, 0.395  # the ground below the line of her belly; wheels
m = Craft('islander')
B = [(0, .48, .46, .01, .47, 2, 2), (.03, .55, .41, .12, .47, 2, 2), (.1, .625, .36, .2, .47, 2.1, 2.1), (.25, .74, .28, .30, .47, 2.3, 2.3), (.45, .84, .205, .39, .46, 2.5, 2.5), (.75, .915, .115, .485, .45, 2.8, 2.8), (1.08, .965, .05, .55, .47, 3.1, 3.2), (1.2, 1.03, .035, .565, .5, 3.1, 3.3), (1.45, 1.235, .015, .585, .55, 3.2, 3.6), (1.7, 1.415, .004, .598, .6, 3.5, 3.9),
    (1.88, 1.49, 0, .603, .65, 3.9, 4.1), (2.1, 1.512, 0, .605, .68, 4.3, 4.3), (3.3, 1.512, 0, .605, .7, 4.6, 4.6), (5.3, 1.512, 0, .605, .7, 4.6, 4.6), (5.55, 1.512, .045, .598, .72, 4.5, 4.5), (6.5, 1.51, .255, .52, .82, 4.4, 4.4), (7.9, 1.51, .555, .402, .98, 4.2, 4.2), (9.3, 1.50, .85, .285, 1.15, 4, 4), (10.0, 1.44, .99, .2, 1.2, 3.5, 3.5), (10.5, 1.36, 1.09, .12, 1.21, 3, 3), (10.85, 1.25, 1.165, .035, 1.21, 2, 2)]
m.body([(s, t + G, b + G, w, c + G, p, q) for s, t, b, w, c, p, q in B], 'skin', 0.05, 72)
hull = m.wall()
def on(s, y, up=0.0): p, n, *_ = hull.ray_cast(V((-s, y, 5)), V((0, 0, -1))); return p + n * up
m.tube([on(s, 0, 0.004) for s in (1.12, 1.25, 1.4, 1.55, 1.7, 1.82)], 0.028, 'white', 8)
for k in (1, -1): m.tube([on(1.16, k * 0.1, 0.02), on(1.35, k * 0.28, 0.02), on(1.5, k * 0.36, 0.018)], 0.006, 'dark', 6)
up = V((0, 0, 1)); inc = math.radians(2); CH = 2.04; chord = V((-CH * math.cos(inc), 0, -CH * math.sin(inc))); le = lambda y, d=0.0, z=0.0: V((-3.32 - d, y, 1.555 + G + z))
m.foil([(le(y), chord, up, 0.14) for y in (-6.82, -4, -2.3, -0.7, 0, 0.7, 2.3, 4, 6.82)], 'white', n=30, camber=0.022)
for k in (1, -1):
    rows = []
    for t in np.linspace(0, 1, 9): d = 0.62 * (1 - math.sqrt(max(0, 1 - t * t))); l = CH - d; rows.append((le(k * (6.82 + 0.64 * t), d, 0.055 * t), chord.normalized() * l, up, 0.14 * CH * max(0.1, 1 - t ** 1.5) / l))  # the tip, its underside cut up to meet the top
    m.foil(rows, 'white', n=30, camber=0.022)
    m.turned([(0, 0.025), (0.05, 0.028), (0.11, 0.015), (0.125, 0.002)], le(k * 7.1, 0.02, 0.0) + V((-0.1, 0, 0)), (1, 0, 0), 'red' if k > 0 else 'green', 12)
    lower = lambda y, x: le(k * y) + chord * x + V((0, 0, -0.14 * CH * (0.53 - 0.42 * x)))
    for y in (1.05, 2.6, 3.9, 4.8, 6.6): p = lower(y, 0.66); m.slab([tuple(p + V(q)) for q in ((0.1, -0.01, 0.04), (-0.55, -0.01, 0.0), (-0.52, -0.01, -0.09), (-0.3, -0.01, -0.17), (-0.18, -0.01, -0.13))], (0, 0.02, 0), 'white', 0.003)
    for x, a, b in ((0.79, 0.65, 4.35), (0.8, 4.9, 6.8)): m.tube([le(k * y) + chord * x + V((0, 0, 0.075)) for y in (a, b)], 0.005, 'dark', 6); m.tube([le(k * y) + chord * x + V((0, 0, -0.03)) for y in (a, b)], 0.009, 'dark', 6)
    m.tube([lower(6.75, 0.25), lower(6.75, 0.25) + V((0, 0, -0.12)), lower(6.75, 0.25) + V((-0.12, 0, -0.13))], 0.009, 'metal', 8); m.turned([(-0.09, 0.02), (-0.05, 0.07), (0.05, 0.07), (0.09, 0.03)], lower(3.35, 0.2) + V((0, 0, -0.03)), (1, 0, 0), 'white', 16)
    # the engines: flat boxes of four cylinders, hung under the leading edge
    y = k * 1.805; z = 1.19 + G
    m.body([(2.83, z + .21, z - .2, .36, z + .01, 3, 2.8), (2.845, z + .245, z - .25, .405, z, 3.2, 2.8), (2.9, z + .285, z - .33, .435, z, 3.5, 2.6), (3.05, z + .35, z - .46, .455, z, 3.8, 2.3), (3.25, z + .43, z - .535, .455, z, 3.8, 2.2), (3.5, z + .44, z - .54, .455, z, 3.6, 2.2), (3.8, z + .40, z - .49, .445, z, 3.6, 2.2), (4.1, z + .33, z - .42, .42, z, 3.4, 2.2), (4.12, z + .3, z - .4, .4, z, 3.4, 2.2)], 'white', 0.05, 48, y)
    oval = lambda c, h, w, tall, x, lean=0.0: m.slab([(-x - lean * math.sin(a), c + w * math.cos(a), h + tall * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)[:-1]], (0.006, 0, 0), 'hole', 0)
    for q in (1, -1): oval(y + q * 0.235, z + 0.02, 0.125, 0.082, 2.832); m.tube([(-3.55, y + q * 0.2, z - 0.48), (-3.7, y + q * 0.22, z - 0.58), (-3.86, y + q * 0.22, z - 0.63)], 0.032, 'exhaust', 12)
    oval(y, z - 0.37, 0.105, 0.045, 2.93, -0.05)
    m.leg((-4.23, y, 1.38 + G), (-4.27, y, 0.02 + G), 0.37, 0.27, 0.48, 'white', 16); m.tube([(-MAINS, y, 0.06 + G), (-MAINS, y, 0.2)], 0.045, 'oleo', 16); m.tube([(-MAINS, y - 0.26, 0.205), (-MAINS, y + 0.26, 0.205)], 0.028, 'metal', 12)
    m.line([(MAINS + 0.1, y, 0.3 + G), (MAINS + 0.13, y, 0.0 + G), (MAINS + 0.05, y, 0.22)], 0.009)
    for q in (1, -1): m.wheel(MAINS, y + q * 0.17, 0.21, 0.155, q)
    # the tailplane, its corners rounded
    t0 = lambda q, d=0: V((-9.45 - d, k * q, 1.44 + G)); tv = V((-1.45, 0, 0.05)); rows = [(t0(0), tv, up, 0.12), (t0(2.05), tv, up, 0.12)] + [(t0(2.05 + 0.29 * a, 0.3 * (1 - math.sqrt(max(0, 1 - a * a)))), tv * ((1.45 - 0.3 * (1 - math.sqrt(max(0, 1 - a * a)))) / 1.45), up, 0.12 * (1 - 0.6 * a ** 3)) for a in (0.3, 0.6, 0.85, 1)]
    m.foil(rows, 'white', n=22); m.tube([t0(0.3) + tv * 0.64 + V((0, 0, 0.075)), t0(2.25) + tv * 0.64 + V((0, 0, 0.075))], 0.006, 'dark', 6)
# the fin and its long fillet
Z = [1.2, 1.5, 1.56, 1.66, 1.78, 1.84, 1.9, 2.4, 3.0, 3.6, 3.8, 3.87]; LE = [9.0, 7.4, 7.62, 8.03, 8.5, 8.72, 8.79, 9.045, 9.35, 9.655, 9.755, 9.84]; TE = [10.1, 10.61, 10.61, 10.61, 10.61, 10.61, 10.61, 10.605, 10.6, 10.595, 10.59, 10.58]
m.foil([(V((-a, 0, z + G)), V((-(b - a), 0, 0)), V((0, 1, 0)), (0.2 if z > 1.85 else 0.17) * (1 - 0.42 * max(0, z - 1.9) / 2) / (b - a)) for z, a, b in zip(Z, LE, TE)], 'skin', n=34)
m.turned([(0, 0.03), (0.06, 0.03), (0.1, 0.02), (0.11, 0.003)], (-9.95, 0, 3.86 + G), (0, 0, 1), 'red', 14)
# nose leg
m.leg((-0.33, 0, 0.3 + G), (-0.37, 0, 0.05 + G), 0.13, 0.09, 0.6, 'white'); m.tube([(-0.38, 0, 0.1 + G), (-0.39, 0, 0.32)], 0.032, 'oleo', 12)
for k in (1, -1): m.tube([(-0.37, k * 0.02, 0.36), (-0.37, k * 0.1, 0.34), (-NOSE, k * 0.1, 0.2)], 0.018, 'white', 10)
m.tube([(-NOSE, -0.12, 0.21), (-NOSE, 0.12, 0.21)], 0.018, 'metal', 10); m.wheel(NOSE, 0, 0.21, 0.15)
m.line([(2.1, 0, 1.85), (2.32, 0, 2.26)], 0.008); m.line([(5.72, 0, 1.85), (5.93, 0, 2.28)], 0.008); m.tube([(-3.4, 0.5, 0.4), (-3.42, 0.75, 0.33)], 0.014, 'dark', 8)
m.turned([(0, 0.045), (0.03, 0.045), (0.07, 0.025), (0.08, 0.003)], (-4.9, 0, G), (0, 0, -1), 'red', 14)
regs = grid(hull, 6.72, 8.08, 1.44, 1.78)
finish(m, dict(LOOKS, skin=skin('islander', 11.2, 4.6)), MAINS, OUT, regs=regs, view=[((3, 11, 1.5), (-5.2, 0, 1.6), 42, 1400, 800), ((8, 6, 2.4), (-3, 0, 1.4), 48, 1400, 800), ((-17, -8, 4), (-6, 0, 1.6), 48, 1400, 800)])
