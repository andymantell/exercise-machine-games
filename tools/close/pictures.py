# The baked pictures as WebP, and a small one of the colours for pack.mjs: python pictures.py FOLDER NAME...
import os, sys
import numpy as np
from PIL import Image
at, *names = sys.argv[1:]; SMALL = int(os.environ.get('SMALL', 256))
def little(c):  # each dot the mean of what is baked there: the black between the pieces, left in, turned roofs of many small pieces black from afar
    a = np.asarray(c, 'f4'); m = (a.sum(2, keepdims=True) > 0).astype('f4'); k = a.shape[0] // SMALL; box = lambda v: v.reshape(SMALL, k, SMALL, k, -1).mean((1, 3)); w = box(m); full = box(a * m) / np.maximum(w, 1e-6)
    for _ in range(4):  # and dots with nothing in them take it from their neighbours
        near = [np.roll(v, s, x) for v in (full * (w > 0), (w > 0) * 1.0) for s, x in ((1, 0), (-1, 0), (1, 1), (-1, 1))]; many = sum(near[4:]); full = np.where(w > 0, full, sum(near[:4]) / np.maximum(many, 1)); w = np.where(w > 0, w, (many > 0) * 1.0)
    return full.round().clip(0, 255).astype('u1').tobytes()
for n in names:
    c = Image.open(f'{at}/{n}_colour.png').convert('RGB'); c.save(f'{at}/{n}_colour.webp', quality=86, method=5); open(f'{at}/{n}_small.rgb', 'wb').write(little(c))
    for k, q in (('orm', 82), ('normal', 90)): im = Image.open(f'{at}/{n}_{k}.png').convert('RGB'); im.resize((im.width // 2,) * 2, Image.BOX).save(f'{at}/{n}_{k}.webp', quality=q, method=5)
