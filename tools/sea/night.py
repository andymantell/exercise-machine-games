# The night sky's pictures and numbers, for src/sea/night.js. Needs numpy, pillow and OpenEXR. Sources and licences: docs/assets.md.
#   python3 tools/sea/night.py bsc5.dat.gz milkyway_2020_4k.exr lroc_color_2k.jpg public/sky
import gzip, sys
import numpy as np
import OpenEXR
from PIL import Image

catalogue, milky, moon, out = sys.argv[1:5]

# Every star of the Yale catalogue down to magnitude 6.5, about what the eye sees from a dark place: right ascension (65536 to the circle), declination
# (32767 to 90 degrees), magnitude (30 to one, from -2) and colour (B - V, 80 to one, from -0.5). Places are for the year 2000. Brightest first. 6 bytes each.
rows = []
for line in gzip.open(catalogue, 'rt', encoding='latin-1'):
    try:
        ra = (int(line[75:77]) + int(line[77:79]) / 60 + float(line[79:83]) / 3600) / 24
        dec = (int(line[84:86]) + int(line[86:88]) / 60 + int(line[88:90]) / 3600) * (-1 if line[83] == '-' else 1)
        mag = float(line[102:107])
    except ValueError: continue  # the handful of novae and clusters that are not stars
    if mag > 6.5: continue
    bv = float(line[109:114]) if line[109:114].strip() else 0.6
    rows.append((mag, ra, dec, bv))
rows.sort()
a = np.zeros(len(rows), dtype=[('ra', '<u2'), ('dec', '<i2'), ('mag', 'u1'), ('bv', 'u1')])
a['ra'] = [round(r[1] * 65536) % 65536 for r in rows]; a['dec'] = [round(r[2] / 90 * 32767) for r in rows]
a['mag'] = [round((r[0] + 2) * 30) for r in rows]; a['bv'] = [min(255, max(0, round((r[3] + 0.5) * 80))) for r in rows]
a.tofile(f'{out}/stars.bin')
print(len(rows), 'stars')

# The Milky Way without its bright stars, by right ascension (0h in the middle, growing to the left) and declination. Square roots, to keep the faint parts.
m = OpenEXR.File(milky).channels()['RGB'].pixels.astype(np.float32)
m = m.reshape(512, 4, 1024, 4, 3).mean((1, 3))
Image.fromarray(np.uint8(np.clip(np.sqrt(m) * 255, 0, 255))).save(f'{out}/milkyway.webp', quality=82)

# The side of the moon that faces the earth, 90 degrees either way of its middle, by longitude and latitude.
im = Image.open(moon).convert('RGB'); w, h = im.size
im.crop((w // 4, 0, w * 3 // 4, h)).resize((512, 512), Image.LANCZOS).save(f'{out}/moon.webp', quality=84)
