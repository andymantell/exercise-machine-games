"""Which photographs each hand-made building was made from, and how close the best of them is -> page/built.json, for the grades on the photo map.

usage: built.py PHOTOS.json DTM.tif DSM.tif CAMERAS [NOTES]
PHOTOS.json is the page's `photos` collection, a list of { id, data }, and CAMERAS a folder of solved cameras (P123.json, P123-place.json), both kept outside the repo.
NOTES: a folder of .md files with a line for each group of finished houses. Run it before the page is built, whenever buildings have been made since.

The photographs are the P-numbers named in the building's own file in src/scenery/made/ and on its line in NOTES. How close one shows it is worked out as in covers.py,
pixels to the metre on its clearest wall, from the camera solved on the houses themselves if there is one, else from the saved view. Where none of them has a camera,
or none of them is named, every photo with a saved view is looked at instead. A file made for a group names the photographs of all of it, so each building
takes only those it is really in.

The landmarks have no file of their own that can be asked, so every photo with a saved view is looked at for them too. Photos named but not lined up are left out, and listed.

built.json is { ids: [clearest wall or roof, tenths of a pixel to the metre; its P-number; 1 if that was taken from the air; 1 if only the roof shows] }. [0] is a building
made from photographs that show too little of it to measure, or that are not lined up. One made with no photograph at all, to a likely style, belongs in guesses.json, by hand. The page turns the numbers into grades (page/grades.js).
"""
import glob
import json
import math
import os
import re
import subprocess
import sys

import numpy as np

from covers import HERE, at, heights, points, shown

ROOT = os.path.join(HERE, "..", "..")
ROOM = {"parbeach.js"}          # only makes room for models made in Blender (close.js), which name their photographs elsewhere
PART = 1 / 5                    # of a wall, that a photo it was made from must show: less than in covers.py, as whoever made it has seen the wall there
HIGH = 40                       # m over the ground: a camera that far up is in the air, as no hill or tower here puts anybody

# Each building's file, asked of the files themselves: some work their ids out.
FILES = """
import { readdirSync } from 'node:fs'; import { MADE } from './src/scenery/made/index.js';
const dir = './src/scenery/made/', out = Object.fromEntries(Object.keys(MADE).map((id) => [id, []]));
for (const f of readdirSync(dir)) if (/^(?!index|own).*(?<!\\.gen)\\.js$/.test(f)) for (const v of Object.values(await import(dir + f))) if (v && typeof v === 'object' && !Array.isArray(v)) for (const id of Object.keys(v)) if (out[id] && !out[id].includes(f) && MADE[id] === v[id]) out[id].push(f);
console.log(JSON.stringify(out));
"""


def named(text):
    return {int(n) for n in re.findall(r"\bP(\d{1,4})\b", text)}


def sources(notes):
    """{ building: the P-numbers it was made from }"""
    files = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", FILES], cwd=ROOT))
    texts = {f: named(open(os.path.join(ROOT, "src/scenery/made", f), encoding="utf-8").read()) for f in {f for fs in files.values() for f in fs}}
    out = {f"w{i}": set().union(*(texts[f] for f in fs if f not in ROOM)) for i, fs in files.items()}
    for path in glob.glob(f"{notes}/*.md") if notes else []:
        for line in open(path, encoding="utf-8"):
            for ref in set(re.findall(r"\bw\d{7,}", line)) & out.keys():
                out[ref] |= named(line)
    return out


def cameras(folder, photo):
    """The solved cameras of a photo as views that covers.py can look from."""
    out = []
    for path in glob.glob(f"{folder}/P{photo['no']}.json") + glob.glob(f"{folder}/P{photo['no']}-*.json"):
        d = json.load(open(path))
        c, size = d.get("camera"), d.get("size")
        if c and size and c["y"] > -1:
            k = photo["w"] / size[0]    # solved on a smaller copy, or a larger one
            out.append({"eye": [c["x"], c["y"], c["z"]], "camera": {"yaw": c["yaw"], "pitch": c["pitch"], "roll": c["roll"], "F": c["F"] * k, "cx": c["cx"] * k, "cy": c["cy"] * k}})
    return out


def main():
    photos, dtm, dsm = [r["data"] for r in json.load(open(sys.argv[1]))], heights(sys.argv[2]), heights(sys.argv[3])
    folder, notes = sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else None
    things = json.load(open(f"{HERE}/page/map.json", encoding="utf-8"))["things"]
    row = {t["i"]: k for k, t in enumerate(things)}
    made = {ref if ref in row or ref.replace("w", "r") not in row else ref.replace("w", "r"): nos for ref, nos in sources(notes).items()}
    made |= {ref: made.get(ref, set()) for ref in json.load(open(f"{ROOT}/tools/scenery/facts.json"))["landmarks"]}
    off = sorted(made.keys() - row.keys())
    made = {ref: nos for ref, nos in made.items() if ref in row}
    spots = points(things, dtm, dsm)
    sides = np.zeros((len(things), 5))
    np.add.at(sides, (spots[:, 0].astype(int), spots[:, 1].astype(int)), spots[:, 2])
    of = {}                             # by photo, the buildings that name it
    for ref, nos in made.items():
        for n in nos:
            of.setdefault(n, set()).add(row[ref])
    best, rest, blind = {}, {}, {}

    def look(into, p, v, wanted, part=1 / 3):
        mine = spots[np.isin(spots[:, 0], list(wanted))] 
        if not len(mine):
            return
        e = v["eye"]
        up = e[1] - float(at(dtm, e[0], e[2]))
        for b, r in shown(v, p["w"], p["h"], mine, dsm, sides, up < 5, part).items():
            wall = max(r[:4])
            got = (wall or r[4], p["no"], int(up > HIGH), int(not wall))
            if (not got[3], got[0]) > (not into.get(b, (0, 0, 0, 1))[3], into.get(b, (0,))[0]):
                into[b] = got

    for p in photos:
        saved = [p["view"]] if (p.get("view") or {}).get("angle") else []
        if p.get("no") in of:
            solved, got = cameras(folder, p), {}
            for v in solved:
                look(got, p, v, of[p["no"]], PART)
            for v in saved:             # for those the solved ones don't show: a house in another part of the picture, or a camera in a hedge
                look(got, p, v, of[p["no"]] - got.keys(), PART)
            for b, g in got.items():
                best[b] = max(g, best.get(b, (0, 0, 0, 1)), key=lambda g: (not g[3], g[0]))
            if not solved and not saved:
                blind[p["no"]] = of[p["no"]]
    left = {row[r] for r in made} - best.keys()
    for p in photos:
        if (p.get("view") or {}).get("angle"):
            look(rest, p, p["view"], left)
    out, how = {}, {"its own photographs": 0, "another photo in the map": 0, "none that could be measured": 0}
    for ref in sorted(made):
        k = row.get(ref)
        got = best.get(k) or rest.get(k)
        how["its own photographs" if best.get(k) else "another photo in the map" if got else "none that could be measured"] += 1
        out[ref] = list(got) if got else [0]
    with open(f"{HERE}/page/built.json", "w") as f:
        f.write("{\n" + ",\n".join(f'"{r}":{json.dumps(v, separators=(",", ":"))}' for r, v in out.items()) + "\n}\n")
    print(len(out), "buildings made;", "; ".join(f"{n} by {k}" for k, n in how.items()))
    low = {k for k in row.values() if out.get(things[k]["i"], [999])[0] < 150}
    print("made, but not on this map:", off)
    print("named, not lined up, and might lift a building:", {f"P{n}": len(bs & low) for n, bs in sorted(blind.items()) if bs & low})
    print("not measured:", [r for r, v in out.items() if v == [0]])


if __name__ == "__main__":
    main()
