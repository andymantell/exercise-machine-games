"""Paints the years of sea on the concrete of St Mary's Quay's sea wall: public/scenery/quay-sea-wall.webp, laid over it by `seaWallCoat` in src/scenery/made/quayseawall.js.
Where each piece lies and how high it stands comes from quay_sea_wall.mjs. Read off P1118 (2024), P132, P762 and P209: black runs that end in points under every edge and joint, white lime washed out between them,
gold lichen on the ledge, the blotched skirt past the bend, the nearly black end of the quay, the dark band over high water, weed and barnacles below. Where each run and blotch lies is by rule, with noise. No pixel of a photograph is in it.
    python3 tools/scenery/quay_sea_wall.py"""
import json, os, subprocess
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom

here = os.path.dirname(os.path.abspath(__file__)); plan = json.loads(subprocess.check_output(["node", f"{here}/quay_sea_wall.mjs"]))
W = 4096; PX = W / plan["long"]; H = round(plan["rows"][-1] * PX); R = np.random.default_rng(1982); S = np.broadcast_to((np.arange(W) + .5) / PX, (H, W)); V = np.broadcast_to(((np.arange(H) + .5) / PX)[:, None], (H, W))
lin = lambda h: np.array([(lambda v: v / 12.92 if v < .04045 else ((v + .055) / 1.055) ** 2.4)(((h >> k) & 255) / 255) for k in (16, 8, 0)])
ease = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
def noise(ps, pd, more=4, keep=.55):  # smooth, 0 to 1 about 0.5, its features ps metres long and pd high, with finer ones on them
    out, k, total = 0, 1., 0
    for o in range(more):
        a, b = S / ps * 2 ** o, V / pd * 2 ** o; i, j = a.astype(int), b.astype(int); g = R.random((j.max() + 2, i.max() + 2)); u, v = a - i, b - j; u, v = u * u * (3 - 2 * u), v * v * (3 - 2 * v)
        out = out + k * ((g[j, i] * (1 - u) + g[j, i + 1] * u) * (1 - v) + (g[j + 1, i] * (1 - u) + g[j + 1, i + 1] * u) * v); total += k; k *= keep
    return out / total
def lay(c, colour, much): return c + (np.asarray(colour) - c) * np.clip(much, 0, 1)[..., None]

# what each point of the picture is: how high it stands, how far under its piece's upper edge, and that piece's settings
Y = np.full((H, W), -9.); D = np.zeros((H, W)); T = np.zeros((H, W)); base = np.ones((H, W, 3)) * lin(0x6b675f); K = {k: np.zeros((H, W)) for k in ("drips", "lime", "gold", "spots", "b0", "b1", "b2", "joint")}; K["b0"] += 3.1; K["b1"] += 1.7
runs, washes = np.zeros((H, W)), np.zeros((H, W))
def run(mask, s, v, long, half, dark):  # one run down from v, which wanders a little and ends in a point
    a, b = int(v * PX), min(H, int((v + long) * PX) + 1); w0 = R.random() * 9
    for r in range(max(0, a), b):
        t = (r + .5) / PX - v; f = max(0, t / long); h = half * (1 - f ** 1.6) * (1 + .35 * np.sin(t * 9 + w0) * np.sin(t * 23 + w0 * 2)); x = s + .025 * np.sin(t * 4 + w0); i, j = int((x - h) * PX - 1), int((x + h) * PX + 2); q = (np.arange(i, j) + .5) / PX; ok = (np.arange(i, j) >= 0) & (np.arange(i, j) < W)
        e = np.clip((h - np.abs(q - x)) * PX + .5, 0, 1) * dark * (1 - .45 * f); n = np.arange(i, j)[ok]; mask[r, n] = np.maximum(mask[r, n], e[ok])
for p in plan["pieces"]:
    top = plan["rows"][p["row"]]; (s0, s1), (a, b, c, d) = p["s"], p["d"]; sea = {"drips": .7, "lime": .3, "gold": 0, "spots": .3, "black": [3.1, 1.7, .75], **p["sea"]}
    i, j = max(0, round(s0 * PX)), min(W, round(s1 * PX)); t = ((np.arange(i, j) + .5) / PX - s0) / (s1 - s0); up, lo = top + a + (b - a) * t, top + d + (c - d) * t; rows = (np.arange(H) + .5)[:, None] / PX
    e = (rows - up) / np.maximum(1e-6, lo - up); on = (rows >= up - .6 / PX) & (rows < lo + 1.2 / PX); y = p["y"]; high = (y[0] + (y[1] - y[0]) * t) * (1 - e) + (y[3] + (y[2] - y[3]) * t) * e
    w = np.ix_(range(H), range(i, j)); Y[w] = np.where(on, high, Y[w]); D[w] = np.where(on, rows - up, D[w]); T[w] = np.where(on, lo - up, T[w]); base[w] = np.where(on[..., None], lin(p["hex"]), base[w])
    for k, v in (("drips", sea["drips"]), ("lime", sea["lime"]), ("gold", sea["gold"]), ("spots", sea["spots"]), ("b0", sea["black"][0]), ("b1", sea["black"][1]), ("b2", sea["black"][2]), ("joint", p["joints"])): K[k][w] = np.where(on, v, K[k][w])
    tall = (lo - up).mean(); steep = abs(y[0] - y[3]) / max(tall, .01)
    if tall < .12 or steep < .3: continue
    for what, many, size, longest in ((runs, 3.6 * sea["drips"] ** 1.5, (.012, .05), 1.3), (runs, 1.0 * sea["drips"] ** 2, (.05, .16), 2.6), (washes, 1.3 * sea["lime"], (.012, .06), 1.8)):
        for _ in range(R.poisson(many * (s1 - s0))): s = s0 + (s1 - s0) * R.random(); u = (s - s0) / (s1 - s0); run(what, s, top + a + (b - a) * u - .01, min(tall * 1.15, .12 + longest * R.random() ** 2.2), size[0] + (size[1] - size[0]) * R.random() ** 2, .45 + .55 * R.random())

broad, blot, mid, fine, grit = noise(7, 2.2), noise(1.1, .6, 5, .62), noise(.45, .3, 4), noise(.14, .1, 3), R.random((H, W)); streak, thin = noise(.16, 2.6, 4, .7), noise(.07, 1.3, 3); BLACK, LIME = lin(0x23211c), lin(0xc4bfb0)
c = base * (.5 + .46 * blot + .24 * broad + .2 * fine + .16 * (grit - .5) + .1 * streak)[..., None]
patch = ease(.5, .68, .6 * blot + .4 * streak); c = lay(c, LIME, K["lime"] * .55 * patch)  # lime in clouds, drawn out downwards
c = lay(c, BLACK, K["drips"] * .62 * ease(.5, .7, .55 * streak + .45 * mid) * (1 - .55 * ease(.2, 1.8, D)))
c = lay(c, LIME, .7 * washes * (.6 + .6 * fine)); c = lay(c, BLACK, .88 * runs * (.75 + .4 * fine))
c = lay(c, lin(0xa9a493), K["spots"] * .75 * ease(.63, .7, noise(.11, .11, 2)) * ease(.4, .55, mid)); c = lay(c, lin(0x3c3a33), K["spots"] * .7 * ease(.63, .72, noise(.17, .15, 2)))  # lichens, pale and black
c = lay(c, lin(0xa47b34), K["gold"] * .55 * ease(.42, .62, noise(.3, .2, 4, .65) + .25 * ease(.35, 0, D) - .12)); c = lay(c, BLACK, .5 * ease(.05, 0, D) * ease(.3, .6, mid) * (T > .3))
j = np.where(K["joint"] > 0, np.abs(S - np.round(S / np.maximum(K["joint"], .1)) * K["joint"]), 9); c = lay(c, BLACK, .6 * ease(.05 + .35 * mid, 0, j) * ease(.35, .6, thin)); c = lay(c, lin(0x1c1a17), .85 * ease(1.1 / PX, .3 / PX, j)); c = lay(c, lin(0x1c1a17), .75 * ease(1.3 / PX, .3 / PX, D) * (T > .5))
h = Y + 1.3 * (noise(3.2, 9, 3) - .5) + .9 * (streak - .5) + .35 * (fine - .5); wet = K["b2"] * ease(0, 1, (K["b0"] - h) / (K["b0"] - K["b1"])); c = lay(c, lin(0x25231d), wet * (.62 + .7 * (mid - .25)))
weed = noise(.5, .5, 5, .65); c = lay(c, lin(0x3a4222), .6 * ease(1.9, 1.1, h) * ease(.42, .6, weed)); c = lay(c, lin(0x2a2411) * 1.0, ease(.95, .45, h) * (.55 + .5 * weed)); c = lay(c, lin(0x4a3d1a), ease(.7, .2, h) * ease(.52, .66, noise(.16, .34, 4, .65)) * .8)
c = lay(c, lin(0x847f6f), .3 * ease(.6, .7, noise(.055, .05, 1)) * ease(1.5, 1.0, h) * ease(-1.6, -.9, h) * ease(.45, .6, noise(.9, .5, 3)))  # barnacles
srgb = np.where(c < .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-6) ** (1 / 2.4) - .055); out = f"{here}/../../public/scenery/quay-sea-wall.webp"
Image.fromarray((np.clip(srgb, 0, 1) * 255).round().astype("u1")).save(out, quality=80, method=6); print(W, H, os.path.getsize(out))
