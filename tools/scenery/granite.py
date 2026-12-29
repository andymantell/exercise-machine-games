# Scilly's granite walls, laid stone by stone for scans.py. No scan of such a wall was found, so the laying is ours, by the photographs (Geograph 5777266,
# 6143055, 6176154, 5438141: squared or rounded stones in uneven rows, gritty faces of grey, buff and pink, pale flush pointing, white lichen on some),
# and what the stones, the mortar and the lichen are made of is scanned: rough_concrete for the grit, gravel_concrete for the crystals,
# rough_plasterbrick_05 for the mortar, lichen_rock for the lichen. Judged by eye.
import numpy as np

M = 2048  # laid at twice the size it is kept at
HUES = np.array([[1, 1, 1], [1.14, 1.0, 0.80], [1.16, 0.96, 0.84], [0.98, 0.99, 0.97], [1.22, 1.06, 0.78]])

def noise(rng, cells, n=M):  # smooth and tiling, about -1 to 1
    f = np.fft.fftfreq(n) * n; k = np.exp(-((f[:, None] ** 2 + f[None] ** 2) / cells ** 2))
    a = np.fft.ifft2(np.fft.fft2(rng.standard_normal((n, n))) * k).real
    return a / (a.std() * 2)

def cuts(rng, total, low, high):
    w = []
    while sum(w) < total - low / 2: w.append(rng.uniform(low, high))
    return np.concatenate([[0], np.cumsum(np.array(w) * total / sum(w))])

# side: metres; rows and longs: the least and most height and length of a stone; split: how often one is two thin ones; joint, corner: m; wander: how far edges stray; pillow: how round a face is, m; proud: how unevenly they stand out, m
def lay(seed, side, rows, longs, split, joint, corner, wander, pillow, proud, tones=0.22, lichen=0.12, pale=1.35):
    def make(scan):  # scan(name, part) -> 2048 squared, 0 to 1
        rng = np.random.default_rng(seed); stones = []
        ys = cuts(rng, side, *rows)
        for a, b in zip(ys, ys[1:]):
            xs = cuts(rng, side, *longs); off = rng.uniform(0, side)
            for c, d in zip(xs, xs[1:]):
                if b - a > rows[0] * 1.35 and rng.random() < split:
                    m = a + (b - a) * rng.uniform(0.35, 0.65)
                    if rng.random() < 0.5: stones += [(c + off, d + off, a, m), (c + off, d + off, m, b)]
                    else: n = c + (d - c) * rng.uniform(0.35, 0.65); stones += [(c + off, d + off, a, m), (c + off, n + off, m, b), (n + off, d + off, m, b)]
                else: stones.append((c + off, d + off, a, b))
        px = side / M; best = np.full((M, M), 9.0); which = np.zeros((M, M), int)
        wx, wy = (noise(rng, side / 0.16) * 0.6 + noise(rng, side / 0.05) * 0.3 for _ in 'xy'); wave = noise(rng, side / 0.9) * wander * 0.8
        for i, (x0, x1, y0, y1) in enumerate(stones):
            cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; hx, hy = (x1 - x0) / 2 - joint / 2 - rng.uniform(0, joint * 0.6), (y1 - y0) / 2 - joint / 2 - rng.uniform(0, joint * 0.6)
            r = min(corner * rng.uniform(0.6, 1.4), hx * 0.9, hy * 0.9); reach = 3 * wander + 0.02
            I = np.arange(int((cx - hx - reach) / px), int((cx + hx + reach) / px) + 1); J = np.arange(int((cy - hy - reach) / px), int((cy + hy + reach) / px) + 1)
            at = np.ix_(J % M, I % M); X = I[None] * px - cx + wx[at] * wander; Y = J[:, None] * px - cy + wy[at] * wander + wave[at]
            t = rng.normal(0, 0.03 if wander > 0.004 else 0.003); qx, qy = np.abs(X + t * Y) - hx + r, np.abs(Y - t * X) - hy + r
            d = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r
            near = d < best[at]; b, w = best[at], which[at]; b[near] = d[near]; w[near] = i; best[at], which[at] = b, w
        n = len(stones); up = rng.uniform(0, proud, n)[which]; lean = rng.normal(0, 0.02 if wander > 0.004 else 0.004, (n, 2))
        yy, xx = np.mgrid[0:M, 0:M] * px
        mid = np.array([[(a + b) / 2, (c + d) / 2] for a, b, c, d in stones]); dx = (xx - mid[which, 0] + side / 2) % side - side / 2; dy = yy - mid[which, 1]
        inside = np.clip(-best / 0.006, 0, 1); inside = inside * inside * (3 - 2 * inside); deep = np.maximum(-best, 0)
        grit, crystals, mortar = scan('rough_concrete', 'height'), scan('gravel_concrete', 'color'), scan('rough_plasterbrick_05', 'color')
        grit = (grit - grit.mean()) / grit.std(); crystals = crystals / crystals.mean((0, 1)); mortar = mortar / mortar.mean((0, 1))
        # Each stone has its own piece of every scan, so no two faces are alike.
        jump = rng.integers(0, M, (n, 2)); sx, sy = (np.arange(M)[None] + jump[which, 0]) % M, (np.arange(M)[:, None] + jump[which, 1]) % M
        face = grit[sy, sx]; h = np.where(inside > 0, inside * (0.004 + pillow * (1 - np.exp(-deep / 0.03)) + up + lean[which, 0] * dx + lean[which, 1] * dy + face * 0.0016 + noise(rng, side / 0.07) * 0.0015), 0)
        bed = pillow * 0.4 + proud * 0.25; ms = scan('rough_plasterbrick_05', 'height'); h = np.maximum(h, bed + (ms - ms.mean()) * 0.01 + noise(rng, side / 0.05) * 0.0008)
        stone = np.clip((h - bed) / 0.003, 0, 1) * inside
        tone = np.exp(rng.normal(0, tones, n))[which]; hue = (1 + (HUES[rng.choice(5, n, p=[0.3, 0.27, 0.15, 0.13, 0.15])] - 1) * rng.uniform(0.4, 1, (n, 1)))[which]
        speck = crystals[sy, sx].mean(-1, keepdims=True) ** 1.4; salt = noise(rng, side / 0.006)[..., None]
        c = tone[..., None] * hue * speck * (1 + 0.16 * salt) * (1 + 0.07 * face[..., None]) * (1 + 0.10 * noise(rng, side / 0.12)[..., None])
        old = scan('lichen_rock', 'color').mean(-1); old = np.clip((old - np.percentile(old, 62)) / 0.12, 0, 1)
        much = (rng.random(n) < lichen)[which] * np.clip(noise(rng, side / 0.10) * 1.6 + 0.55, 0, 1) * old[sy, sx]
        c = c * (1 - much[..., None]) + np.array([1.95, 1.95, 1.8]) * much[..., None]
        c = c * stone[..., None] + mortar * pale * np.array([1.02, 1.0, 0.95]) * (1 - stone[..., None])
        edge = np.clip(1 - np.abs(best) / 0.008, 0, 1) * (0.3 if pillow > 0.004 else 0.45); c *= (1 - edge)[..., None]
        gy, gx = ((np.roll(h, -1, k) - np.roll(h, 1, k)) / (2 * px) for k in (0, 1)); l = np.sqrt(1 + gx ** 2 + gy ** 2)
        broad = np.maximum(h, 0); from_, k = np.fft.fft2(broad), np.exp(-2 * (np.pi * np.fft.fftfreq(M) * 0.02 / px) ** 2); around = np.fft.ifft2(from_ * k[:, None] * k[None]).real
        return dict(color=c, normal=np.stack([0.5 - gx / l / 2, 0.5 - gy / l / 2], -1), height=h, rough=np.clip(0.88 - 0.10 * (speck[..., 0] - 1) - 0.06 * face * stone, 0.55, 1), ao=np.clip(1 - np.maximum(around - h, 0) / 0.02, 0.35, 1), deep=float(np.percentile(h, 99.5) - np.percentile(h, 0.5)))
    return make
