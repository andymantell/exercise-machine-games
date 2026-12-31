"""Gives every glasshouse already in public/scenery/buildings.json its pitched roof, by the rule place.py uses (glazed in blocks.py), without
placing all the buildings again. Run from the repository's root; running it twice changes nothing."""
import json
from pathlib import Path

from blocks import ROOFS, glazed

FILE = Path("public/scenery/buildings.json")
data, changed = json.loads(FILE.read_text()), []
for row in data["buildings"]:
    if row[8] != "glass":
        continue
    out = []
    for i in range(0, len(row[12]), 9):
        cx, cz, a, length, width, kind, turn, eave, ridge = row[12][i:i + 9]
        now = glazed(cx / 10, cz / 10, a / 1000, length / 10, width / 10, dict(roof=ROOFS[kind], turn=turn, eave=eave / 10, ridge=ridge / 10))
        if len(now) == 1 and now[0][5]["roof"] == ROOFS[kind] and abs(now[0][5]["ridge"] * 10 - ridge) < 0.6 and abs(now[0][5]["eave"] * 10 - eave) < 0.6:
            out += row[12][i:i + 9]
            continue
        for x, z, b, l, w, r in now:
            out += [round(x * 10), round(z * 10), round(b * 1000), round(l * 10), round(w * 10), ROOFS.index(r["roof"]), r["turn"], round(r["eave"] * 10), round(r["ridge"] * 10)]
    if out != row[12]:
        changed.append(row[0])
        row[12] = out
FILE.write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False))
print(len(changed), "glasshouses given a new roof", changed)
