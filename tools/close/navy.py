# Voyager of St Martin's before 2017: the baked colour with its mid blue turned navy, as in photographs of 2002 and June 2014. Everything else about her is the same file.
import shutil, numpy as np
from PIL import Image
D = '/tmp/close/voyager'
c = np.asarray(Image.open(D + '_colour.png').convert('RGB')).astype(np.float32) / 255; lin = np.where(c < 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4); r, g, b = lin[..., 0], lin[..., 1], lin[..., 2]
hue = (g - r) / np.maximum(b - r, 1e-4); k = np.clip((b - r) / np.maximum(b, 1e-4) * 3 - 1, 0, 1) * np.clip(1 - np.abs(hue - 0.37) / 0.22, 0, 1) ** 0.5  # how much of a dot is her blue
new = lin * (1 + k[..., None] * (np.array([0.8, 0.27, 0.56], np.float32) - 1)); s = np.where(new < 0.0031308, new * 12.92, 1.055 * np.maximum(new, 1e-6) ** (1 / 2.4) - 0.055)
Image.fromarray((np.clip(s, 0, 1) * 255 + 0.5).astype(np.uint8)).save(D + '-navy_colour.png'); [shutil.copy(D + e, D + '-navy' + e) for e in ('_orm.png', '_normal.png', '.glb')]
