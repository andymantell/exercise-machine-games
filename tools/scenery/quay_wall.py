"""Paints the stains on Lower Town Quay's cast walls: public/scenery/quay-wall.webp, laid over them by `skins` in src/scenery/quays.js.
A row is a depth below the top (0 to 3.6 m), a column a place along the quay (0 to 76 m from its head). Drawn by rule, with noise: where the pour line, the grime,
the runs and the weed lie was read off a photograph from the water (P78) as far as 31 m along; from there to the end is a guess. No pixel of the photograph is in it.
    python3 tools/scenery/quay_wall.py"""
import json, os
import numpy as np
from PIL import Image

W, H, LONG, DEEP = 4096, 256, 76.0, 3.6
R = np.random.default_rng(163137)
S, D = np.meshgrid((np.arange(W) + 0.5) * LONG / W, (np.arange(H) + 0.5) * DEEP / H)

def noise(ps, pd, more=4, keep=0.55):  # smooth noise, 0 to 1 about 0.5, with features ps metres long and pd deep, and finer ones on them
    out, k, all_ = 0, 1.0, 0
    for o in range(more):
        a, b = S / ps * 2 ** o + 7 * o, D / pd * 2 ** o + 3 * o; i, j = a.astype(int), b.astype(int); g = R.random((j.max() + 2, i.max() + 2)); u, v = a - i, b - j; u, v = u * u * (3 - 2 * u), v * v * (3 - 2 * v)
        out = out + k * ((g[j, i] * (1 - u) + g[j, i + 1] * u) * (1 - v) + (g[j + 1, i] * (1 - u) + g[j + 1, i + 1] * u) * v); all_ += k; k *= keep
    return out / all_
ease = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
lin = lambda *c: np.array([(v / 255 / 12.92 if v < 10.3 else ((v / 255 + 0.055) / 1.055) ** 2.4) for v in c])
def lay(c, colour, much): return c + (np.asarray(colour) - c) * np.clip(much, 0, 1)[..., None]
between = lambda a, b, soft=0.6: ease(a - soft, a + soft, S) * (1 - ease(b - soft, b + soft, S))

quay = next(q for q in json.load(open(os.path.join(os.path.dirname(__file__), '../../public/scenery/quays.json')))['quays'] if q.get('irons'))
x0, z0, x1, z1 = quay['ribs']['along']; l = np.hypot(x1 - x0, z1 - z0); near = quay['ring'][:8]
top = np.interp(S, [((x - x0) * (x1 - x0) + (z - z0) * (z1 - z0)) / l for x, z, _ in near], [y for *_, y in near]); high = top - D  # m above mean sea level

broad, blot, fine, grit = noise(6, 1.6), noise(0.9, 0.35, 5, 0.6), noise(0.12, 0.1, 3), R.random(S.shape)
streak = noise(0.10, 2.4, 3, 0.7); thin = noise(0.045, 1.1, 2); far = noise(0.5, 3.0, 3)
c = np.ones(S.shape + (3,)) * lin(198, 184, 158); c = lay(c, lin(208, 203, 192), ease(12, 2, S) * 0.7); c = c * (0.52 + 0.52 * blot + 0.12 * fine + 0.10 * (grit - 0.5) + 0.12 * broad)[..., None]
pour = 0.13 + 0.16 * noise(5, 99, 3)[:1] + 0.05 * (noise(0.8, 99, 3)[:1] - 0.5); below = D - pour  # where one day's concrete was poured on another's: a wavy line, paler under it
c = lay(c, lin(168, 146, 108), (1 - ease(-0.02, 0.02, below)) * (0.25 + 0.55 * ease(0.35, 0.7, streak)))
c = lay(c, lin(96, 84, 62), (1 - ease(0.0, 0.016, np.abs(below))) * ease(0.35, 0.6, noise(0.7, 99, 3)) * 0.75)
run = ease(0.52, 0.72, streak) * (1 - ease(0.25, 1.1, D + 0.9 * (far - 0.5))); c = lay(c, lin(140, 118, 82), 0.65 * run); c = lay(c, lin(226, 222, 212), 0.55 * ease(0.62, 0.8, thin) * (1 - ease(0.2, 0.9, D)))  # thin runs, brown and of lime, near the top only
c = lay(c, lin(104, 88, 66), between(1.6, 7.5, 1.2) * ease(0.18, 0.3, D) * (1 - ease(0.5, 0.75, D)) * ease(0.36, 0.56, blot * 0.7 + streak * 0.3) * 0.7)  # grime under the pour near the head
wet = between(23.6, 27.3, 0.5) + 0.75 * sum(between(a, b, 0.4) for a, b in ((33.5, 35.0), (39.6, 42.4), (47.0, 48.4), (52.6, 56.2), (61, 63.5)))  # where water finds its way over the edge
c = lay(c, lin(92, 80, 44), wet * (0.35 + 0.65 * ease(0.38, 0.62, streak))); c = lay(c, lin(38, 38, 20), wet * ease(0.52, 0.66, thin * 0.6 + streak * 0.4) * 0.85)
for s in quay['irons']: c = lay(c, lin(150, 82, 40), np.exp(-(((S - s) + 0.03 * (streak - 0.5)) / 0.05) ** 2) * np.exp(-D / 0.45) * (0.55 + 0.5 * fine)); c = lay(c, lin(168, 122, 78), np.exp(-((S - s) / 0.14) ** 2) * np.exp(-D / 0.8) * 0.4)
edge = 0.34 * (noise(0.7, 0.5, 5, 0.65) - 0.5) + 0.12 * (thin - 0.5); foot = np.interp(S, [0, 7, 9, 11, 14, 14.6, 16.6, 17.2, 18.5, 24, 31, 45, 76], [2.6, 1.75, 1.5, 1.12, 0.95, 0.62, 0.6, 1.05, 1.45, 1.75, 1.6, 1.15, 0.8])  # how far down weed starts
weed = ease(-0.012, 0.012, D - foot + 1.6 * edge); green = noise(0.35, 0.2, 5, 0.65)
c = lay(c, lin(150, 134, 92), 0.55 * ease(-0.3, 0.0, D - foot + edge)); leaf = (lin(78, 82, 22)[None, None] * (0.45 + 1.1 * green)[..., None]); leaf = lay(leaf, lin(66, 96, 24) , ease(12, 6, S) * 0.8 * green * 1.3)
c = c + (leaf - c) * (weed * (0.7 + 0.3 * ease(0.35, 0.5, green)))[..., None]; c = lay(c, lin(27, 25, 18) , ease(-0.015, 0.015, D - foot - np.where(S < 17, 0.42, 0.22) + 1.5 * edge) * ease(8, 12, S) * (0.75 + 0.3 * green))
c = c * (1 - 0.35 * ease(0.03, 0.0, D))[..., None] * 1.0
srgb = np.where(c < 0.0031308, c * 12.92, 1.055 * np.maximum(c, 1e-6) ** (1 / 2.4) - 0.055)
out = os.path.join(os.path.dirname(__file__), '../../public/scenery/quay-wall.webp'); Image.fromarray((np.clip(srgb, 0, 1) * 255).round().astype('u1')).save(out, quality=78, method=6); print(os.path.getsize(out))
