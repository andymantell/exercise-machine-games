"""Gardens: sets what gardens.json lists on the ground and scatters the plants of its beds.

usage: garden.py DTM.tif   writes src/scenery/made/gardens.gen.js: { name: [[kind, x, z, y, size, turn or thickness, metres off the ground if any], ...] },
and { 'name line': [[x, z, y], ...] } for its `lines`
"""
import json
import os
import sys

import numpy as np
import rasterio
from shapely import contains_xy
from shapely.geometry import Polygon

here = os.path.dirname(os.path.abspath(__file__))
with rasterio.open(sys.argv[1]) as r:
    A = r.read(1).astype("f4") / 100 - 0.29


def at(x, z):
    u, v = x + 10000 - 0.5, z + 10000 - 0.5
    i, j = int(u), int(v)
    s, t = u - i, v - j
    return float((A[j, i] * (1 - s) + A[j, i + 1] * s) * (1 - t) + (A[j + 1, i] * (1 - s) + A[j + 1, i + 1] * s) * t)


out = {}
for name, g in json.load(open(f"{here}/gardens.json")).items():
    if name == "about":
        continue
    rows = [[k, x, z, at(x, z), size, turn, *up] for k, x, z, size, turn, *up in g["items"]]
    for n, bed in enumerate(g["fill"]):
        ring, chance = Polygon(bed["ring"]).buffer(0), np.random.default_rng(n)
        x0, z0, x1, z1 = ring.bounds
        want, got, tries = int(ring.area * bed["many"]), [], 0
        share = np.cumsum([w[1] for w in bed["what"]])
        while len(got) < want and tries < want * 40:
            tries += 1
            x, z = chance.uniform(x0, x1), chance.uniform(z0, z1)
            # apart from each other by most of what their number leaves them, so a bed fills evenly
            if not contains_xy(ring, x, z) or any((x - a) ** 2 + (z - b) ** 2 < 0.4 / bed["many"] for a, b in got):
                continue
            got.append((x, z))
            kind, _, size = bed["what"][int(np.searchsorted(share, chance.random() * share[-1]))]
            rows.append([kind, x, z, at(x, z), size * chance.uniform(0.75, 1.25), chance.uniform(0, 6.28)])
    for n, r in enumerate(g.get("rows", [])):  # crops in straight rows: every row from one end to the other, `apart` metres between plants
        chance = np.random.default_rng(100 + n)
        (ax, az), (bx, bz) = r["from"], r["to"]
        count = int(np.hypot(bx - ax, bz - az) / r["apart"])
        for i in range(count + 1):
            x, z = np.array([ax + (bx - ax) * i / count, az + (bz - az) * i / count]) + chance.uniform(-0.07, 0.07, 2)
            edge = min(i, count - i) * r["apart"] / 1.8 if r.get("ragged") else 1  # it thins out into weeds and bare soil at its ends
            if chance.random() > 0.25 + 0.85 * edge:
                continue
            rows.append([r["kind"], x, z, at(x, z), r["size"] * chance.uniform(0.8, 1.2) * min(1, 0.55 + 0.45 * edge), chance.uniform(0, 6.28)])
    out[name] = [[k, *(round(float(v), 2) for v in r)] for k, *r in rows]
    for line, points in g.get("lines", {}).items():  # kerbs, walls and the like, laid on the ground
        out[f"{name} {line}"] = [[round(float(v), 2) for v in (x, z, at(x, z))] for x, z in points]
    print(name, len(rows))
with open(f"{here}/../../src/scenery/made/gardens.gen.js", "w") as f:
    f.write("// Made by tools/scenery/garden.py from gardens.json: [kind, x, z, y, size, turn, metres off the ground]; a line is [x, z, y]. Do not edit.\nexport default {\n")
    for name, rows in out.items():
        f.write(f"  {json.dumps(name)}: [\n" + "".join(f"    {json.dumps(r)},\n" for r in rows) + "  ],\n")
    f.write("};\n")
