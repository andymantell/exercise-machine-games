#!/usr/bin/env python3
"""Fills in the ground where the laser survey dips under a tree or behind a wall, so that a road there lies as it does in a photograph:

  python3 tools/scilly/fill.py public FILLS.json

FILLS.json (tools/scilly/fills.json): a list of { "ring": [[x, z], ...], "along": [[x, z, height], ...] }. Inside a ring the ground is brought up to the height of the nearest place on the line `along`;
where it is higher already it stays. Both the 2 m tiles and the 1 m squares near rock are changed, nothing else. Run again it changes nothing. Keep every fill in that file,
as the ground has to be filled again after build_terrain.py and build_close.py."""
import gzip, json, os, re, sys
import numpy as np
from shapely.geometry import LineString, Point, Polygon

OUT, WHICH = sys.argv[1], sys.argv[2]
exec(re.search(r'def pack\(.*?\n\n\n', open(f'{os.path.dirname(os.path.abspath(__file__))}/build_close.py').read(), re.S)[0])
fills = []
for f in json.load(open(WHICH)):
    line = LineString([p[:2] for p in f['along']]); fills.append((Polygon(f['ring']), line, [line.project(Point(p[:2])) for p in f['along']], [p[2] for p in f['along']]))
m = json.load(open(f'{OUT}/scilly/map.json')); K, F, S = m['tile'] // m['fine'], m['fine'], m['step']


def places(x0, z0, size, step, shift=0.0):
    """The points of a grid inside a ring: row, column, the height they should have at least."""
    for ring, line, s, y in fills:
        a, b, c, d = ring.bounds
        for v in range(max(0, int((b - z0) / step) - 1), min(size, int((d - z0) / step) + 2)):
            for u in range(max(0, int((a - x0) / step) - 1), min(size, int((c - x0) / step) + 2)):
                p = Point(x0 + (u + shift) * step, z0 + (v + shift) * step)
                if ring.contains(p): yield v, u, float(np.interp(line.project(p), s, y))


for i, j in m['tiles']:
    path, x0, z0 = f'{OUT}/scilly/fine/{i}_{j}.bin', m['x0'] + i * m['tile'], m['z0'] + j * m['tile']
    todo = list(places(x0, z0, K + 1, F))
    if not todo: continue
    b = np.frombuffer(gzip.open(path).read(), 'u1').reshape(2, K + 1, K + 1); q = np.cumsum((b[0].astype('u2') | b[1].astype('u2') << 8).astype('i2'), 1).astype('i4'); was = q.copy()
    for v, u, y in todo: q[v, u] = max(q[v, u], round(y / S))
    print('2 m tile', i, j, int((q != was).sum()), 'points up, by at most', round(float((q - was).max() * S), 2), 'm')
    if (q != was).any():
        d = q.copy(); d[:, 1:] = np.diff(q, axis=1); b = np.frombuffer(d.astype('<i2').tobytes(), 'u1'); open(path, 'wb').write(gzip.compress(b[0::2].tobytes() + b[1::2].tobytes(), 9, mtime=0))

c = json.load(open(f'{OUT}/scilly/close.json')); P, step, N = c['patch'], c['step'], c['patch'] + 2
for i, j in c['patches']:
    todo = list(places(m['x0'] + i * P - 1, m['z0'] + j * P - 1, N, 1, 0.5))
    if not todo: continue
    path = f'{OUT}/scilly/close/{i}_{j}.bin'; b = np.frombuffer(gzip.open(path).read(), 'u1'); n = N * N; z = (b[:n].astype('i4') | b[n:2 * n].astype('i4') << 8).reshape(N, N); e = np.where(z & 1, -(z + 1) // 2, z // 2); q = np.zeros((N, N), 'i4')
    for v in range(N):
        for u in range(N): a, k = q[v, u - 1] if u else 0, q[v - 1, u] if v else 0; q[v, u] = e[v, u] + (a if not v else k if not u else max(min(a, k), min(max(a, k), a + k - q[v - 1, u - 1])))
    stony = np.unpackbits(b[2 * n:])[:n].reshape(N, N) > 0; assert np.array_equal(np.frombuffer(gzip.decompress(pack(q, stony)), 'u1'), b); was = q.copy()
    for v, u, y in todo: q[v, u] = max(q[v, u], round(y / step))
    print('1 m square', i, j, int((q != was).sum()), 'points up, by at most', round(float((q - was).max() * step), 2), 'm')
    if (q != was).any(): open(path, 'wb').write(pack(q, stony))
