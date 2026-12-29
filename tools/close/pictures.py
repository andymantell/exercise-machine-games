# The baked pictures as WebP, and a small one of the colours for pack.mjs: python pictures.py FOLDER NAME...
# FILL=1 for a thing of thousands of small leaves: what lies between them on the pictures takes the look of the nearest, or from afar it mixes in, black and shining.
import os, sys
import numpy as np
from PIL import Image
def filled(im, colour):
    if not os.environ.get('FILL'): return im
    from scipy.ndimage import distance_transform_edt
    a, at = np.array(im), distance_transform_edt(np.array(colour).max(2) < 4, return_distances=False, return_indices=True); return Image.fromarray(a[at[0], at[1]])
at, *names = sys.argv[1:]; SMALL = int(os.environ.get('SMALL', 256))
def little(c):  # each dot the mean of what is baked there: the black between the pieces, left in, turned roofs of many small pieces black from afar
    a = np.asarray(c, 'f4'); m = (a.sum(2, keepdims=True) > 0).astype('f4'); k = a.shape[0] // SMALL; box = lambda v: v.reshape(SMALL, k, SMALL, k, -1).mean((1, 3)); w = box(m); full = box(a * m) / np.maximum(w, 1e-6)
    for _ in range(4):  # and dots with nothing in them take it from their neighbours
        near = [np.roll(v, s, x) for v in (full * (w > 0), (w > 0) * 1.0) for s, x in ((1, 0), (-1, 0), (1, 1), (-1, 1))]; many = sum(near[4:]); full = np.where(w > 0, full, sum(near[:4]) / np.maximum(many, 1)); w = np.where(w > 0, w, (many > 0) * 1.0)
    return full.round().clip(0, 255).astype('u1').tobytes()
for n in names:
    raw = Image.open(f'{at}/{n}_colour.png').convert('RGB'); c = filled(raw, raw); c.save(f'{at}/{n}_colour.webp', quality=86, method=5); open(f'{at}/{n}_small.rgb', 'wb').write(little(c))
    for k, q in (('orm', 82), ('normal', 90)): im = filled(Image.open(f'{at}/{n}_{k}.png').convert('RGB'), raw); im.resize((im.width // 2,) * 2, Image.BOX).save(f'{at}/{n}_{k}.webp', quality=q, method=5)
