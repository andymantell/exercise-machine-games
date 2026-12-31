#!/usr/bin/env python3
"""Makes St Martin's concrete lanes level from side to side, as they were cast (P721, P730, P851).

  python3 tools/scilly/level_lanes.py PUBLIC      after build_terrain.py, build_close.py and tools/scenery/paths.py

The laser survey's hillside runs through the lanes: it takes the banks and hedges beside a lane 3 m wide into its cells, and a lane drawn on
that leans by up to 1 in 7. So for every path of kinds 6 and 8, the ground within BED of its edge is set to the height along its middle
(smoothed over about 6 m, so its own slopes stay), and goes back to the survey's over the BLEND beyond. It changes both the 2 m
tiles and the 1 m squares near rock. Near a quay nothing is changed. What stands on the ground beside a lane (hedges.bin, trees.bin and walls.json hold
their own heights) moves by as much. Run again on ground already level it changes almost nothing."""
import gzip, json, sys
import numpy as np
from scipy.ndimage import gaussian_filter1d
from shapely import STRtree
from shapely.geometry import LineString, Point, Polygon

OUT = sys.argv[1]
BED, BLEND = 0.8, 2.6   # m
LEAST = 15              # m: a shorter piece is a yard, which may slope
KINDS = (6, 8)
AREA = (1250, 3400, -6900, -4900)
EXTRA = [[1.6, (1836, -6155.0), (1818, -6155.0)]]  # half width and line: the lane runs right up to the wall of the Old Stable (P730)

KEEP = [(1919.6, -6177.2, 2.0, 2.2)]  # x, z, within, fading over: where the boulders at the campsite's entrance were set on the survey's ground, from two photographs

m = json.load(open(f'{OUT}/scilly/map.json'))
K, F, S = m['tile'] // m['fine'], m['fine'], m['step']
tiles = {}
for i, j in m['tiles']:
    x, z = m['x0'] + i * m['tile'], m['z0'] + j * m['tile']
    if x < AREA[1] and x + m['tile'] > AREA[0] and z < AREA[3] and z + m['tile'] > AREA[2]:
        b = np.frombuffer(gzip.open(f'{OUT}/scilly/fine/{i}_{j}.bin').read(), 'u1').reshape(2, K + 1, K + 1)
        tiles[i, j] = np.cumsum((b[0].astype('u2') | b[1].astype('u2') << 8).astype('i2'), 1).astype('i2') * S


def fine(x, z, of=tiles):
    x, z = np.atleast_1d(np.asarray(x, float)), np.atleast_1d(np.asarray(z, float))
    out = np.full(x.shape, np.nan)
    ti, tj = ((x - m['x0']) // m['tile']).astype(int), ((z - m['z0']) // m['tile']).astype(int)
    for (i, j), y in of.items():
        at = (ti == i) & (tj == j)
        u, v = (x[at] - m['x0'] - i * m['tile']) / F, (z[at] - m['z0'] - j * m['tile']) / F
        a, b = u.astype(int).clip(0, K - 1), v.astype(int).clip(0, K - 1); s, t = u - a, v - b
        out[at] = (y[b, a] * (1 - s) + y[b, a + 1] * s) * (1 - t) + (y[b + 1, a] * (1 - s) + y[b + 1, a + 1] * s) * t
    return out


quays = [Polygon([p[:2] for p in q['ring']]).buffer(12) for q in json.load(open(f'{OUT}/scenery/quays.json'))['quays']]
lanes = []
for kind, half, *p in json.load(open(f'{OUT}/scenery/paths.json'))['paths']:
    if kind in KINDS and LineString(np.array(p).reshape(-1, 2) / 10).length > LEAST and AREA[0] < p[0] / 10 < AREA[1] and AREA[2] < p[1] / 10 < AREA[3]:
        lanes.append((half / 10, LineString(np.array(p).reshape(-1, 2) / 10)))
lanes += [(h, LineString(l)) for h, *l in EXTRA]
bits = []  # (half, line, distances along, heights there)
for half, line in lanes:
    s = np.linspace(0, line.length, max(3, int(line.length) + 1))
    p = np.array([line.interpolate(d).coords[0] for d in s])
    d = np.gradient(p, axis=0); n = np.stack([-d[:, 1], d[:, 0]], 1) / np.hypot(*d.T)[:, None]
    y = np.median([fine(*(p + n * o).T) for o in (-1, -0.5, 0, 0.5, 1)], 0)
    bits.append((half, line, s, gaussian_filter1d(y, 3 / (s[1] - s[0]), mode='nearest')))
# A side road's ends take the height of the lane they come out on.
main = sorted(range(len(bits)), key=lambda i: -bits[i][1].length)
for r, i in enumerate(main):
    half, line, s, y = bits[i]
    for end in (0, -1):
        for k in main[:r]:
            _, other, t, w = bits[k]
            if other.distance(q := Point(line.coords[end])) < 2.5:
                y += (np.interp(other.project(q), t, w) - y[end]) * np.exp(-np.abs(s - s[end]) / 5); break
tree = STRtree([b[1] for b in bits]); shore = STRtree(quays)


def level(x, z, y):
    """The height the ground should have at a point where it now has y."""
    q = Point(x, z)
    if len(shore.query(q, 'intersects')):
        return y
    top = total = most = 0.0
    for k in tree.query(q.buffer(6)):
        half, line, s, h = bits[k]
        over = line.distance(q) - half - BED
        w = 1 - min(1, max(0, over / BLEND)); w = w * w * (3 - 2 * w)
        if w > 0:
            e = max(w, 1e-6) ** 4 * line.length ** 0.5; top += e * np.interp(line.project(q), s, h); total += e; most = max(most, w)
    for a, b, r, soft in KEEP:
        most *= min(1, max(0, (np.hypot(x - a, z - b) - r) / soft))
    return y + (top / total - y) * most if total else y


def near(x0, x1, z0, z1, step, shift=0.0):
    """The points of a grid close enough to a lane to matter: (row, column, x, z)."""
    seen = set()
    for half, line, *_ in bits:
        a, b, c, d = line.buffer(half + BED + BLEND).bounds
        if a > x1 or c < x0 or b > z1 or d < z0:
            continue
        for g in np.linspace(0, line.length, int(line.length / 2) + 2):
            p = line.interpolate(g); r = int(6 / step) + 1
            i, j = round((p.x - x0) / step - shift), round((p.y - z0) / step - shift)
            seen.update((v, u) for v in range(j - r, j + r + 1) for u in range(i - r, i + r + 1))
    lim = round((x1 - x0) / step)
    return [(v, u, x0 + (u + shift) * step, z0 + (v + shift) * step) for v, u in seen if -1 <= v <= lim and -1 <= u <= lim]


old = {k: y.copy() for k, y in tiles.items()}
most = 0
for (i, j), y in tiles.items():
    x0, z0 = m['x0'] + i * m['tile'], m['z0'] + j * m['tile']
    for v, u, x, z in near(x0, x0 + m['tile'], z0, z0 + m['tile'], F):
        if 0 <= v <= K and 0 <= u <= K:
            y[v, u] = level(x, z, y[v, u])
    q = np.round(y / S).astype('i4'); most = max(most, np.abs(y - old[i, j]).max())
    if not (q == np.round(old[i, j] / S)).all():
        d = q.astype('i2'); d[:, 1:] = np.diff(q, axis=1).astype('i2'); b = np.frombuffer(d.astype('<i2').tobytes(), 'u1')
        open(f'{OUT}/scilly/fine/{i}_{j}.bin', 'wb').write(gzip.compress(b[0::2].tobytes() + b[1::2].tobytes(), 9, mtime=0))
print('2 m tiles: moved by at most', round(float(most), 2), 'm')
if 'where' in sys.argv:
    for (i, j), y in tiles.items():
        for v, u in np.argwhere(np.abs(y - old[i, j]) > 0.7): print('  ', m['x0'] + i * m['tile'] + u * F, m['z0'] + j * m['tile'] + v * F, 'from', round(float(old[i, j][v, u]), 2), 'to', round(float(y[v, u]), 2))

c = json.load(open(f'{OUT}/scilly/close.json')); P, step, N = c['patch'], c['step'], c['patch'] + 2
for i, j in c['patches']:
    x0, z0 = m['x0'] + i * P, m['z0'] + j * P
    if not (AREA[0] - P < x0 < AREA[1] and AREA[2] - P < z0 < AREA[3]):
        continue
    todo = near(x0, x0 + P, z0, z0 + P, 1, 0.5)
    if not todo:
        continue
    f = f'{OUT}/scilly/close/{i}_{j}.bin'; b = np.frombuffer(gzip.decompress(open(f, 'rb').read()), 'u1'); n = N * N
    z = (b[:n].astype('i4') | b[n:2 * n].astype('i4') << 8).reshape(N, N); e = np.where(z & 1, -(z + 1) // 2, z // 2); q = np.zeros((N, N), 'i4')
    for v in range(N):
        for u in range(N):
            a, k = (q[v, u - 1] if u else 0), (q[v - 1, u] if v else 0)
            q[v, u] = e[v, u] + (a if not v else k if not u else max(min(a, k), min(max(a, k), a + k - q[v - 1, u - 1])))
    was = q.copy()
    for v, u, x, zz in todo:
        if 0 <= v + 1 < N and 0 <= u + 1 < N:
            q[v + 1, u + 1] = round(level(x, zz, q[v + 1, u + 1] * step) / step)
    if (q != was).any():
        a, k, d = np.zeros_like(q), np.zeros_like(q), np.zeros_like(q)
        a[:, 1:], k[1:], d[1:, 1:] = q[:, :-1], q[:-1], q[:-1, :-1]
        g = np.maximum(np.minimum(a, k), np.minimum(np.maximum(a, k), a + k - d)); g[0], g[1:, 0] = a[0], k[1:, 0]
        e = q - g; z = np.where(e < 0, -2 * e - 1, 2 * e).astype('<u2')
        open(f, 'wb').write(gzip.compress((z & 255).astype('u1').tobytes() + (z >> 8).astype('u1').tobytes() + b[2 * n:].tobytes(), 9, mtime=0))
        print('1 m square', i, j, 'moved by at most', round(float(np.abs(q - was).max() * step), 2), 'm')

moved = lambda x, z: np.nan_to_num(fine(x, z) - fine(x, z, old))
d = np.fromfile(f'{OUT}/scenery/hedges.bin', '<i2'); o = 0
while o < len(d):
    r = d[o + 1:o + 1 + 5 * int(d[o])].reshape(-1, 5); r[:, 2] += np.round(moved(r[:, 0] / 2, r[:, 1] / 2) * 10).astype('i2'); o += 1 + 5 * int(d[o])
d.tofile(f'{OUT}/scenery/hedges.bin')
t = np.fromfile(f'{OUT}/scenery/trees.bin', '<i2').reshape(-1, 6); t[:, 2] += np.round(moved(t[:, 0] / 2, t[:, 1] / 2) * 10).astype('i2'); t.tofile(f'{OUT}/scenery/trees.bin')
f = f'{OUT}/scenery/walls.json'; text = open(f).read(); w = json.loads(text)
for r in w['walls']:  # kind, then x, z, top, foot, thickness each
    p = np.array(r[1:]).reshape(-1, 5); up = np.round(moved(p[:, 0] / 10, p[:, 1] / 10) * 10).astype(int)
    if up.any():
        p[:, 2] += up; p[:, 3] += up; text = text.replace(json.dumps(r, separators=(',', ':')), json.dumps([r[0], *p.ravel().tolist()], separators=(',', ':')))
open(f, 'w').write(text)
