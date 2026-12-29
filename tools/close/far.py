# The small pictures for far.mjs, out of the packed WebP: python far.py FOLDER. As pictures.py's little(), but what was black between the pieces is only nearly so now.
import json, sys
import numpy as np
from PIL import Image
at = sys.argv[1]
def little(c, S=256):
    a = np.asarray(c, 'f4'); m = (a.sum(2, keepdims=True) > 14).astype('f4'); k = a.shape[0] // S; box = lambda v: v.reshape(S, k, S, k, -1).mean((1, 3)); w = box(m); full = box(a * m) / np.maximum(w, 1e-6)
    for _ in range(4):
        near = [np.roll(v, s, x) for v in (full * (w > 0), (w > 0) * 1.0) for s, x in ((1, 0), (-1, 0), (1, 1), (-1, 1))]; many = sum(near[4:]); full = np.where(w > 0, full, sum(near[:4]) / np.maximum(many, 1)); w = np.where(w > 0, w, (many > 0) * 1.0)
    return full.round().clip(0, 255).astype('u1').tobytes()
for f in json.load(open(f'{at}/far.json')):
    c = Image.open(f"{at}/{f['name']}_colour.webp").convert('RGB'); s = 256 * max(1, min(16, c.width // 256)); open(f"{at}/{f['name']}_small.rgb", 'wb').write(little(c.resize((s, s)) if c.size != (s, s) else c))
