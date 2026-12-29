"""The walls and roofs for the light material (phones): the scans packed by scans.py, brought down to the one small picture a surface that material reads.
    python tools/scenery/light.py          after scans.py; writes public/scenery/scans/light.webp
A row a surface, in the order of LIGHT in src/scenery/scans.js; across it: how bright over the surface's mean (half scale, with the shade of its joints), how much
warmer than its mean (0.5 is no different), and its lean, x and y."""
import json, os
import numpy as np
from PIL import Image
OUT = os.path.join(os.path.dirname(__file__), '../../public/scenery/scans/'); N = 512
LIGHT = ['rubble', 'ashlar', 'limewash', 'render', 'slate', 'pantile', 'sheet', 'boards', 'coursed', 'squared', 'dry']
half = lambda a: a.reshape(N, 2, N, 2, *a.shape[2:]).mean((1, 3))
byte = lambda v: (np.clip(v, 0, 1) * 255 + 0.5).astype(np.uint8)
rows = []
for name in LIGHT:
    c = np.asarray(Image.open(f'{OUT}{name}-c.webp').convert('RGB'), np.float64) / 255; s = np.asarray(Image.open(f'{OUT}{name}-s.webp').convert('L'), np.float64) / 255; M = 2 * N
    c = half(np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4) * 2); nx, ny, ao = half(s[:M, :M]), half(s[:M, M:2 * M]), half(s[M:, M:2 * M])
    grey = c @ [0.2126, 0.7152, 0.0722]; bright = grey * (0.35 + 0.65 * ao); bright /= bright.mean()
    warm = np.log(np.maximum(c[..., 0], 0.02) / np.maximum(c[..., 2], 0.02)); warm = (warm - warm.mean()) / (0.95 if name in ('rubble', 'dry') else 0.32)  # how far material.js turns a colour for the whole of the second channel
    rows.append(np.concatenate([byte(bright * 0.5), byte(0.5 + warm * 0.5), byte(nx), byte(ny)], 1)); print(name, f'over {(bright > 2).mean():.4f}, warm {np.abs(warm).mean():.2f}')
Image.fromarray(np.concatenate(rows)).save(OUT + 'light.webp', quality=62, method=6); print(os.path.getsize(OUT + 'light.webp') // 1024, 'KB')
