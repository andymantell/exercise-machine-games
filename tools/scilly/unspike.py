#!/usr/bin/env python3
"""Takes a post or the like out of the 1 m survey where it stands as a spike of land, on which blocks.js would build a tower of boulders.

  python3 tools/scilly/unspike.py [PUBLIC/scilly]      after build_close.py; a second run changes nothing
"""
import gzip, json, sys
import numpy as np

SPOTS = [(3030.5, -5153.5)]  # x, z, both in the middle of a cell: St Martin's, at the top of the bank of stones by the quay road
AT = sys.argv[1] if len(sys.argv) > 1 else 'public/scilly'
SIDE, N, OFF = 256, 258, 40  # as build_close.py has them; the files are counted from 40 squares west and north of nought
STEP = json.load(open(f'{AT}/close.json'))['step']


def guess(q, i, j):
    a, c = int(q[j, i - 1]) if i else 0, int(q[j - 1, i]) if j else 0
    return a if not j else c if not i else max(min(a, c), min(max(a, c), a + c - int(q[j - 1, i - 1])))


for x, z in SPOTS:
    i, j = int(x // SIDE), int(z // SIDE); name = f'{AT}/close/{i + OFF}_{j + OFF}.bin'; b = open(name, 'rb').read(); zipped = b[:2] == b'\x1f\x8b'; b = gzip.decompress(b) if zipped else b
    lo, hi = (np.frombuffer(b[k * N * N : (k + 1) * N * N], 'u1').astype('i4') for k in (0, 1)); v = lo | hi << 8; d = np.where(v & 1, -(v + 1) // 2, v // 2).reshape(N, N); q = np.zeros((N, N), 'i4')
    for r in range(N):
        for c in range(N): q[r, c] = guess(q, c, r) + d[r, c]
    c, r = round(x - i * SIDE + 0.5), round(z - j * SIDE + 0.5); was = q[r, c] * STEP; u = np.arange(-4, 5); box = q[r - 4 : r + 5, c - 4 : c + 5].astype('f8')
    X, Z = np.meshgrid(u, u); near = (abs(X) <= 1) & (abs(Z) <= 1); ring = ~near  # the ground without it: a plane bent both ways, through the cells round about
    A = np.stack([np.ones_like(X), X, Z, X * X, X * Z, Z * Z], -1).astype('f8'); fit = A @ np.linalg.lstsq(A[ring], box[ring], rcond=None)[0]
    box[near & (box - fit > 0.4 / STEP)] = fit[near & (box - fit > 0.4 / STEP)]; q[r - 4 : r + 5, c - 4 : c + 5] = box.round(); print(name, f'{was:.1f} m, now {q[r, c] * STEP:.1f}')
    e = np.array([[q[r, c] - guess(q, c, r) for c in range(N)] for r in range(N)]).ravel(); v = np.where(e < 0, -2 * e - 1, 2 * e)
    out = (v & 255).astype('u1').tobytes() + (v >> 8).astype('u1').tobytes() + b[2 * N * N :]; open(name, 'wb').write(gzip.compress(out, 9, mtime=0) if zipped else out)
