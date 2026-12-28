# The baked pictures as WebP, and a small one of the colours for pack.mjs: python pictures.py FOLDER NAME...
import os, sys
from PIL import Image
at, *names = sys.argv[1:]; SMALL = int(os.environ.get('SMALL', 256))
for n in names:
    c = Image.open(f'{at}/{n}_colour.png').convert('RGB'); c.save(f'{at}/{n}_colour.webp', quality=86, method=5); open(f'{at}/{n}_small.rgb', 'wb').write(c.resize((SMALL, SMALL), Image.BOX).tobytes())
    for k, q in (('orm', 82), ('normal', 90)): im = Image.open(f'{at}/{n}_{k}.png').convert('RGB'); im.resize((im.width // 2,) * 2, Image.BOX).save(f'{at}/{n}_{k}.webp', quality=q, method=5)
