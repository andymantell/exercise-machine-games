# Parts of a house for any model made in Blender: slate slopes, chimneys, sash windows, roof windows. Start from these and change them; what a building needs that is not here goes in here if another could use it.
# The game's own kit (src/scenery/kit.js, docs/building-kit.md) makes ordinary houses with no model at all: use that unless the building is one of a kind.
from building import *
import json
CLEAR = []  # the panes of every sash and roof window made, for NAME_glass.json: `glass(name)` writes it. Clear it at the top of the model's function
def glass(name, more=()): os.makedirs('/tmp/close', exist_ok=True); json.dump([[[x, z, -y] for x, y, z in q] for q in [*CLEAR, *more]], open(f'/tmp/close/{name}_glass.json', 'w'))

def slope(m, line, ridge, foot, seed, mat='dark'):  # slates down from the ridge (y, z) to a foot (y, z). line(y): the two ends of the roof there
    (y0, z0), (y1, z1) = ridge, foot; way = 1 if y1 > y0 else -1; long = math.hypot(y1 - y0, z1 - z0); d = V((0, y1 - y0, z1 - z0)) / long; n = V((0, -d.z * way, abs(d.y))); n = n if n.z > 0 else -n
    mid = sum(line(y0)) / 2; e = V((-way, 0, 0)); at = lambda a, u: V((mid, y0, z0)) + e * a + d * u; q = [(line(y0)[i], 0.0) if k == 0 else (line(y1)[i], long) for i, k in ((0, 0), (1, 0), (1, 1), (0, 1))]
    shape = [((x - mid) * -way, u) for x, u in q]; shape = shape if sum(p[0] * r[1] - r[0] * p[1] for p, r in zip(shape, shape[1:] + shape[:1])) > 0 else shape[::-1]
    slates(m, at, n, [shape], seed, long); m.slab([at(a * 0.995, min(max(u, 0.03), long - 0.03)) - n * 0.03 for a, u in shape], n * 0.026, mat, 0)

def stack(m, r, x, y, w, d, z0, z1, mat, pots, cap=0.05, taper=0.0, pot=(0.13, 0.45)):  # a chimney: its shaft, a course standing out at the top, clay pots set in mortar
    if mat == 'brick':
        z = z0
        while z < z1 - 0.01: g = 0.0 if z < z1 - 0.16 else 0.03; m.box((x - w / 2 - g, x + w / 2 + g), (y - d / 2 - g, y + d / 2 + g), (z, z + 0.066), 'brick', 0.004); m.box((x - w / 2 + 0.006, x + w / 2 - 0.006), (y - d / 2 + 0.006, y + d / 2 - 0.006), (z + 0.06, z + 0.078), 'mortar', 0); z += 0.076
    else:
        t = taper; m.box((x - w / 2, x + w / 2), (y - d / 2, y + d / 2), (z0, z1 - 0.2), mat, 0.02, steps=3); m.box((x - w / 2 - cap, x + w / 2 + cap), (y - d / 2 - cap, y + d / 2 + cap), (z1 - 0.2, z1 - 0.06), mat, 0.02, steps=3); m.box((x - w / 2 + 0.05, x + w / 2 - 0.05), (y - d / 2 + 0.05, y + d / 2 - 0.05), (z1 - 0.08, z1 + 0.03), mat, 0.03, steps=3)
    for dx, dy in pots:
        a, h = pot; m.turned([(-0.02, a * 1.3), (0.05, a * 1.05), (0.06, a), (h - 0.07, a * 0.92), (h - 0.06, a * 1.06), (h, a * 1.06), (h, a * 0.8), (h - 0.25, a * 0.78), (h - 0.25, 0.0)], (x + dx, y + dy, z1 + 0.0), (0, 0, 1), 'clay', 24)

def sash(w, a0, a1, z0, z1, two=True, bars=(0.5,), hung=0.0, sill='white', paint='white', part=0.5):  # a white box sash in its opening: the upper light stands before the lower. hung: the upper one pushed out at its foot so far
    w.plate([(a0, z0), (a1, z0), (a1, z1), (a0, z1)], -0.24, -0.23, 'room', 0)
    for a, b, c, d in ((a0, a0 + 0.055, z0, z1), (a1 - 0.055, a1, z0, z1), (a0, a1, z1 - 0.05, z1), (a0, a1, z0, z0 + 0.04)): w.plate([(a, c), (b, c), (b, d), (a, d)], -0.2, -0.055, paint, 0.004)
    zm = z0 + (z1 - z0) * part; lights = ((zm - 0.02, z1 - 0.05, -0.075, hung), (z0 + 0.04, zm + 0.02, -0.115, 0.0)) if two else ((z0 + 0.04, z1 - 0.05, -0.08, hung),)
    for c, d, off, out in lights:
        w.light(a0 + 0.055, a1 - 0.055, c, d, 0.045, paint, off, 0.036, 'pane', bars=bars, open=out); o = lambda z: off - 0.012 + out * (d - z) / (d - c); q = [w.at(a, z, o(z)) for a, z in ((a0 + 0.1, c + 0.045), (a1 - 0.1, c + 0.045), (a1 - 0.1, d - 0.045), (a0 + 0.1, d - 0.045))]; CLEAR.append([tuple(map(float, p)) for p in q])
    w.plate([(a0 - 0.04, z0 - 0.07), (a1 + 0.04, z0 - 0.07), (a1 + 0.04, z0), (a0 - 0.04, z0)], -0.14, 0.05, sill, 0.006)

def rooflight(m, at, n, a, u, w, h, frame='flash', pane='pane', apron=None):  # a roof window lying in a slope. at(a, u): a point, a along the eaves and u down from the ridge; n: out of the slope; a, u: its middle
    put = lambda q, up, d, mat, r: m.slab([at(x, y) + n * up for x, y in q][::-1 if ((at(1, 0) - at(0, 0)).cross(at(0, 1) - at(0, 0))).dot(n) < 0 else 1], n * d, mat, r); box = lambda x0, x1, y0, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
    for q in (box(a - w / 2, a + w / 2, u - h / 2, u - h / 2 + 0.07), box(a - w / 2, a + w / 2, u + h / 2 - 0.07, u + h / 2), box(a - w / 2, a - w / 2 + 0.07, u - h / 2 + 0.07, u + h / 2 - 0.07), box(a + w / 2 - 0.07, a + w / 2, u - h / 2 + 0.07, u + h / 2 - 0.07)): put(q, 0.02, 0.07, frame, 0.004)
    put(box(a - w / 2 + 0.06, a + w / 2 - 0.06, u - h / 2 + 0.06, u + h / 2 - 0.06), 0.05, 0.012, pane, 0); CLEAR.append([tuple(map(float, at(x, y) + n * 0.064)) for x, y in box(a - w / 2 + 0.07, a + w / 2 - 0.07, u - h / 2 + 0.07, u + h / 2 - 0.07)])
    if apron: put(box(a - w / 2 - 0.05, a + w / 2 + 0.05, u + h / 2, u + h / 2 + 0.16), 0.016, 0.004, apron, 0)
