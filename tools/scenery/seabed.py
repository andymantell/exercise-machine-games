"""How much of the seabed is sand and how much weed -> WORKDIR/seabed.npy, 0 (all weed or dark rock) to 1 (all sand), every 8 m,
and the same as a picture without gaps -> public/scenery/seabed.webp, which ground.js colours the seabed by.

usage: seabed.py WORKDIR SCILLYDIR     after satellite.py; SCILLYDIR is public/scilly. Contains modified Copernicus Sentinel data.
Light coming back from sand fades with the depth of water over it, and from weed there is next to none at any depth. The depth is the
survey's plus the tide at the hour of each pass, so each pixel is held against what sand would show there. Where a pass caught
the shore dry, sand is what is bright. NaN is too deep to tell (about 15 m).
"""
import json
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

from cover_grid import SIZE, X0, Z0

WORK, SCILLY = sys.argv[1:3]
# The sea's level at each pass of satellite.py's SUMMER, about 11:21 UTC, by src/scilly/tide.js (tideAt).
TIDES = (1.30, 1.22, -0.72, 0.45)
DEEPEST = 15                    # m of water

at = json.load(open(f"{SCILLY}/map.json"))
n = at["size"] // at["base"] + 1
raw = np.fromfile(f"{SCILLY}/base.bin", "u1")       # rows of steps, low bytes then high (src/scilly/heights.js)
if raw[0] == 0x1F and raw[1] == 0x8B:
    import gzip
    raw = np.frombuffer(gzip.decompress(raw.tobytes()), "u1")
steps = (raw[:n * n].astype("i4") | raw[n * n:].astype("i4") << 8).astype("u2").view("i2").reshape(n, n)
heights = np.cumsum(steps, 1) * at["step"]
c = SIZE // 8
points = np.arange(c) * 8 + 4.0
height = ndimage.map_coordinates(heights, np.meshgrid((points + Z0 - at["z0"]) / at["base"], (points + X0 - at["x0"]) / at["base"], indexing="ij"), order=1)

land = ndimage.binary_dilation(height > -1, iterations=3)
total, weight = np.zeros((c, c)), np.zeros((c, c))
for (red, green, blue, infra), tide in zip(np.load(f"{WORK}/passes.npy"), TIDES):
    depth = tide - height
    deep = (depth > 30) & ~land
    fair = (depth > 2) & (depth < DEEPEST) & ~ndimage.binary_dilation(depth < 0.5, iterations=2)
    calm = np.percentile(infra[deep], 5)
    shares = []
    for band in (green, blue):
        x, y = infra[deep] - infra[deep].mean(), band[deep] - band[deep].mean()
        band = band - (x * y).sum() / (x * x).sum() * (infra - calm)      # infrared sees only the glint on top: take that much off
        band = band - np.median(band[deep])
        # what sand shows at each depth: the bright end of what is there, which must fade evenly
        zs = np.arange(2.5, 12, 1)
        tops = np.array([np.percentile(band[fair & (np.abs(depth - z) < 0.5)], 93) for z in zs])
        fade, top = np.polyfit(zs, np.log(tops), 1)
        shares.append(band / np.exp(top + fade * depth.clip(0)))
        print(f"tide {tide}: sand shows {np.exp(top):.3f} at the top, and falls by {1 - np.exp(fade):.0%} a metre")
    under = np.clip(np.mean(shares, 0), 0, 1.2)
    dry = np.clip(((red + green + blue) / 3 - 0.09) / 0.07, 0, 1)
    for m, share, w in (((depth > 1) & (depth < DEEPEST), under, np.exp(-depth.clip(0) / 8)), (depth < 0.2, dry, np.ones((c, c)))):
        total[m] += (share * w)[m]
        weight[m] += w[m]
sand = np.where(weight > 0, total / np.maximum(weight, 1e-6), np.nan).clip(0, 1)
np.save(f"{WORK}/seabed.npy", sand.astype("f4"))
for a, b in ((-15, -10), (-10, -6), (-6, -3), (-3, 0)):
    print(f"{-b} to {-a} m under mean sea level: {np.nanmean(sand[(height > a) & (height < b)] > 0.4):.0%} sand")

# The picture. Near the depth where the satellite loses the bottom its word counts for less and less, and beyond it the seabed
# is a guess: whatever is about it, blurred ever wider, down to a third sand. So nothing ends in an edge the sea hasn't got.
sure = np.where(np.isnan(sand), 0, np.where(height > -1, 1, np.clip((DEEPEST - 1 + height) / 5, 0, 1)))
known, got = np.nan_to_num(sand) * sure, sure.copy()
for wide in (4, 12, 40):
    share, w = ndimage.gaussian_filter(np.nan_to_num(sand) * sure, wide), ndimage.gaussian_filter(sure, wide)
    left = (1 - got) * np.clip(w * 4, 0, 1)
    known, got = known + left * share / np.maximum(w, 1e-6), got + left
picture = known + (1 - got) * 0.33
Image.fromarray((picture.clip(0, 1) * 255).round().astype("u1")).convert("RGB").save(f"{SCILLY}/../scenery/seabed.webp", quality=82, method=6)
