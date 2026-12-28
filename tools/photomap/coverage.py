"""How well the photographs cover each patch of land -> page/seen.png and page/seen.json for the photo map, and a table in docs/photos-wanted.md.

usage: coverage.py DSM.tif     reads views.json beside this file, and page/map.json for the names of places
For every 24 m square of land: how many pixels of a photograph fall on it, by looking out from each camera over the laser survey's surface (trees
and roofs hide what is behind them). The best single photograph counts. 0 none, 1 far off or edge on, 2 fair, 3 close: enough for paths and boulders.
"""
import json
import math
import os
import sys
from concurrent.futures import ProcessPoolExecutor

import numpy as np
import rasterio
from PIL import Image
from rasterio.windows import Window
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
X0, Z0, SIZE, CELL = -7936, -8448, 13824, 24
LEVELS = (60, 600, 5000)        # pixels on a square: worked out by eye from what could be told in the 2018 photographs
BIG = ("St Mary's", "Tresco", "St Martin's", "Bryher", "St Agnes")    # too large to say where
REACH, STEP = 3000, 3
COLOURS = ((178, 24, 60, 165), (240, 130, 40, 150), (250, 215, 90, 120), (60, 150, 70, 90))

with rasterio.open(sys.argv[1]) as r:
    top = r.read(1, window=Window(X0 + 10000, Z0 + 10000, SIZE, SIZE)).astype("f4")
top = np.where(top < -30000, -3, top / 100 - 0.29)
n = SIZE // CELL


def cast(eye, face, tip, focal, w, h):
    """The square each STEPth pixel falls on, counted."""
    a, b = np.meshgrid(np.arange(0, w, STEP) + 0.5 - w / 2, h / 2 - np.arange(0, h, STEP) - 0.5)
    ahead, up = focal * math.cos(tip) - b * math.sin(tip), focal * math.sin(tip) + b * math.cos(tip)
    dx, dz = ahead * math.sin(face) + a * math.cos(face), -ahead * math.cos(face) + a * math.sin(face)
    long = np.sqrt(dx * dx + dz * dz + up * up)
    x, z, s = (dx / long).ravel(), (dz / long).ravel(), (up / long).ravel()
    ok = s < 0.05
    x, z, s = x[ok], z[ok], s[ok]
    t = np.full(len(x), 2.0)
    seen = np.zeros((n, n))
    while len(x):
        i, j = (eye[0] + x * t - X0).astype(int).clip(0, SIZE - 1), (eye[2] + z * t - Z0).astype(int).clip(0, SIZE - 1)
        ground, y = top[j, i], eye[1] + s * t
        hit = y <= ground
        np.add.at(seen, (j[hit] // CELL, i[hit] // CELL), STEP * STEP)
        go = ~hit & (t < REACH) & (y > -3)
        t = (t + np.clip(np.maximum(t * 0.0025, (y - ground) * 0.25), 0.35, 40))[go]
        x, z, s = x[go], z[go], s[go]
    return seen


def job(v):
    if len(v) == 2:             # a 360: four square views round, from an assumed 50 m up
        ground = top[int(v[1] - Z0), int(v[0] - X0)]
        return np.max([cast((v[0], ground + 50, v[1]), a * math.pi / 2, -math.pi / 6, 900, 1800, 1800) for a in range(4)], 0)
    d = np.subtract(v["to"], v["eye"])
    w, h = v["size"]
    return cast(v["eye"], math.atan2(d[0], -d[2]), math.atan2(d[1], math.hypot(d[0], d[2])), h / 2 / math.tan(math.radians(v["angle"] / 2)), w, h)


if __name__ == "__main__":
    views = json.load(open(f"{HERE}/views.json"))
    with ProcessPoolExecutor(3) as pool:
        best = np.max(list(pool.map(job, views["photos"] + views["rounds"])), 0)
    land = (ndimage.uniform_filter((top > 2.7).astype("f4"), CELL)[CELL // 2::CELL, CELL // 2::CELL]) > 0.5
    level = np.digitize(best, LEVELS)
    Image.fromarray(np.where(land[..., None], np.array(COLOURS, "u1")[level], 0).astype("u1")).save(f"{HERE}/page/seen.png", optimize=True)
    # name each square by the nearest place on land worth the name, and add up what is poorly covered there
    there = [p for p in json.load(open(f"{HERE}/page/map.json"))["places"] if p["k"] not in ("rock", "rock or islet", "buoy", "beacon", "wreck") and p["n"] not in BIG]
    names = {}
    for p in there:             # one name, one place
        names.setdefault(p["n"], p["c"])
    at = np.array(list(names.values()), float)
    j, i = np.nonzero(land)
    x, z = i * CELL + CELL / 2 + X0, j * CELL + CELL / 2 + Z0
    who = np.hypot(x[:, None] - at[:, 0], z[:, None] - at[:, 1]).argmin(1)
    ha = CELL * CELL / 1e4
    rows = []
    for k, name in enumerate(names):
        own = who == k
        bad = own & (level[j, i] < 2)
        if bad.sum() * ha < 1:
            continue
        rows.append({"n": name, "ha": round(bad.sum() * ha, 1), "of": round(own.sum() * ha, 1), "none": round((own & (level[j, i] == 0)).sum() * ha, 1), "c": [round(float(np.median(x[bad]))), round(float(np.median(z[bad])))]})
    rows.sort(key=lambda r: -r["ha"])
    share = [round(float((level[land] == q).mean() * 100)) for q in range(4)]
    json.dump({"box": [X0, Z0, SIZE], "share": share, "patches": rows}, open(f"{HERE}/page/seen.json", "w"), ensure_ascii=False, separators=(",", ":"))
    doc = f"{HERE}/../../docs/photos-wanted.md"
    text = open(doc, encoding="utf-8").read()
    a, b = "<!-- patches -->", "<!-- /patches -->"
    table = "\n".join(f"| {r['n']} | {r['ha']} of {r['of']} | {r['none']} |" for r in rows[:30])
    body = f"{a}\nOf all the land, {share[3]}% has a close photograph, {share[2]}% a fair one, {share[1]}% only a far one, and {share[0]}% none.\n\n| Near | Hectares with no fair photo | Of them, none at all |\n|---|---|---|\n{table}"
    if a not in text:
        text = text.replace("## Gigs\n", f"## Ground: the 30 patches most in need\n\nWritten by `tools/photomap/coverage.py`, not by hand. Any aerial photograph, or one from a hill, helps most.\n\n{a}\n{b}\n\n## Gigs\n", 1)
    # buildings the game has guessed and no photograph comes near, by area
    page = json.load(open(f"{HERE}/page/map.json"))
    guessed = [t for t in page["things"] if t.get("h") and t.get("q", 0) >= 45 and t["s"] >= 4]
    lone = [t for t in guessed if level[int((t["c"][1] - Z0) // CELL), int((t["c"][0] - X0) // CELL)] < 2]
    by = sorted(((sum(t["a"] == k for t in lone), sum(t["a"] == k for t in guessed), area["name"]) for k, area in enumerate(page["areas"])), reverse=True)
    body += "\n\n**Buildings where nothing has turned up:** " + f"{len(lone)} of the {len(guessed)} whose walls or roof are guesses, seen from the water, are in no fair photograph.\n\n| Area | Buildings with nothing | Of the guessed ones there |\n|---|---|---|\n"
    body += "\n".join(f"| {name} | {none} | {all_} |" for none, all_, name in by if none)
    open(doc, "w", encoding="utf-8").write(text[:text.index(a)] + body + "\n" + b + text[text.index(b) + len(b):])
    print(share, len(rows), "patches; worst", [(r["n"], r["ha"]) for r in rows[:12]])
