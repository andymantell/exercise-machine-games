# The baked pictures as WebP, and a small one of the colours for pack.mjs: python pictures.py FOLDER NAME...
import sys
from PIL import Image
at, *names = sys.argv[1:]
for n in names:
    c = Image.open(f'{at}/{n}_colour.png').convert('RGB'); c.save(f'{at}/{n}_colour.webp', quality=86, method=5); c.resize((256, 256), Image.BOX).tobytes() and open(f'{at}/{n}_small.rgb', 'wb').write(c.resize((256, 256), Image.BOX).tobytes())
    for k, q in (('orm', 82), ('normal', 90)): im = Image.open(f'{at}/{n}_{k}.png').convert('RGB'); im.resize((im.width // 2,) * 2, Image.BOX).save(f'{at}/{n}_{k}.webp', quality=q, method=5)
