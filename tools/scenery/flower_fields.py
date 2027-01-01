"""Which small fields grow narcissi: public/scenery/flowers.json. Outlines are OpenStreetMap's farmland; WHICH of them grow flowers is not known, and is picked here.

python3 tools/scenery/flower_fields.py FEATURES.json public/scenery
FEATURES.json: of extract.py (/mnt/project-files/scenery-work/features.json). Each row: [kind, way the rows run in sixteenths of half a turn, x, z, x, z, ...] in decimetres.
How many: three growers give 20, 20 and 14 acres (Country Life; the 14 all on St Agnes) and nine farms grow most of the flowers, so about two fifths of the small fields. docs/seasons.md.
"""
import json, math, re, sys
import numpy as np
from PIL import Image, ImageDraw

X0, Z0, CELL = -7936, -8448, 4
SHARE = {"marys": 0.4, "agnes": 0.55, "martins": 0.5, "bryher": 0.25, "tresco": 0.3}
MADE = [(1158, -1071, 22), (1518, -1114, 22)]  # fields made by hand (rockyhill.js, sunnyside.js)


def island(x, z):
    return "martins" if x > 300 and z < -5200 else "agnes" if z > 0 and x < -700 else "bryher" if x < -1500 and z < -2800 else "tresco" if x < -300 and z < -2800 else "marys"


def chance(n):
    s = math.sin(n * 12.9898 + 4.1) * 43758.5453
    return s - math.floor(s)


def main(features, out):
    text = open("src/scenery/season.js").read()
    shares = [float(s) for s in re.findall(r"share: ([\d.]+) }", text)]
    cover = np.array(Image.open(f"{out}/cover.png"))
    cover = cover if cover.ndim == 2 else cover[..., 0]
    fields, total = [], {}
    for f in json.load(open(features))["areas"]:
        if f["tags"].get("landuse") != "farmland":
            continue
        ring = f["rings"][0]
        ring = ring[:-1] if ring[0] == ring[-1] else ring
        area = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ring, ring[1:] + ring[:1]))) / 2
        x, z = (sum(p[i] for p in ring) / len(ring) for i in (0, 1))
        if not 350 < area < 3500 or any(math.hypot(x - a, z - b) < r for a, b, r in MADE):
            continue
        cells = [((p[0] - X0) / CELL, (p[1] - Z0) / CELL) for p in ring]
        i0, j0 = (int(min(c[k] for c in cells)) for k in (0, 1))
        size = [int(max(c[k] for c in cells)) - o + 2 for k, o in ((0, i0), (1, j0))]
        mask = Image.new("L", size)
        ImageDraw.Draw(mask).polygon([(a - i0, b - j0) for a, b in cells], fill=1)
        kinds = cover[j0:j0 + size[1], i0:i0 + size[0]][np.array(mask) > 0]
        if np.isin(kinds, (5, 6, 7)).mean() < 0.8:
            continue
        n = int(f["id"][1:]) % 99991
        if chance(n) > SHARE[island(x, z)]:
            continue
        pick, kind = chance(n + 0.37) * sum(shares), 0
        while pick > shares[kind] and kind < len(shares) - 1:
            pick -= shares[kind]
            kind += 1
        a, b = max(zip(ring, ring[1:] + ring[:1]), key=lambda e: math.dist(*e))  # rows along the longest side
        way = round(math.atan2(b[1] - a[1], b[0] - a[0]) / math.pi * 16) % 16
        fields.append([kind, way, *(round(v * 10) for p in ring for v in p)])
        total[island(x, z)] = total.get(island(x, z), 0) + area / 4047
    json.dump({"from": "OpenStreetMap contributors (ODbL), outlines; which grow flowers, and which kind, is judged", "fields": fields}, open(f"{out}/flowers.json", "w"), separators=(",", ":"))
    print(len(fields), "fields; acres", {k: round(v, 1) for k, v in total.items()})


main(*sys.argv[1:])
