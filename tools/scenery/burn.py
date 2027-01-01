"""Puts new rings of ground_traced.json into the maps that are there, without the satellite's passes cover.py starts from.

usage: burn.py OUTDIR WORDS   only the areas whose "from" has WORDS in it. Changes cover.png, and ground.webp where they give a colour.
cover.py, run whole, comes to the same (but for hollows below the sea, which it turns to pasture afterwards).
"""
import json
import os
import shutil
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from cover_grid import CELL, CLASSES, X0, Z0

HERE = os.path.dirname(os.path.abspath(__file__))
EDGE = 12  # cells


def burn(cover, ground, areas):
    """The class map and the colour map with these rings in them; the colours only change where an area has one."""
    cover = np.array(Image.open(cover))
    srgb = np.asarray(Image.open(ground).convert("RGB")).astype("f4") / 255
    albedo = np.where(srgb < 0.04045, srgb / 12.92, ((srgb + 0.055) / 1.055) ** 2.4)
    k = cover.shape[0] // albedo.shape[0]
    rows, cols = cover.shape
    for a in areas:
        # Only the piece of the maps round this ring is gone over: each was the whole of them once, and with 200 rings that took 80 seconds of every merge. EDGE is past the blur's reach.
        at = [((x - X0) / CELL - 0.5, (z - Z0) / CELL - 0.5) for x, z in a["ring"]]
        x0, z0 = (max(0, int(min(p[q] for p in at)) - EDGE) // k * k for q in (0, 1))
        x1, z1 = (min(size, -((-int(max(p[q] for p in at)) - EDGE) // k) * k) for q, size in ((0, cols), (1, rows)))
        if x1 <= x0 or z1 <= z0:
            print("0 cells of", a["kind"], "-", a.get("from", "")); continue
        flat = Image.new("L", (x1 - x0, z1 - z0))
        ImageDraw.Draw(flat).polygon([(x - x0, z - z0) for x, z in at], fill=1)
        m, here = np.array(flat) > 0, cover[z0:z1, x0:x1]
        here[m & ((here != CLASSES.index("rock")) | (a.get("over_rock", a["kind"] in ("shingle", "paved", "sand", "wood"))))] = CLASSES.index(a["kind"])
        if "colour" in a:
            soft = (ndimage.gaussian_filter(m.astype("f4"), 0.8) * 0.8).reshape((z1 - z0) // k, k, (x1 - x0) // k, k).mean((1, 3))[..., None]
            part = albedo[z0 // k:z1 // k, x0 // k:x1 // k]
            part[:] = part * (1 - soft) + np.array(a["colour"], "f4") * soft
        print(int(m.sum()), "cells of", a["kind"], "-", a.get("from", ""))
    return cover, albedo


def save(out, cover, albedo, colours):
    Image.fromarray(cover).save(f"{out}/cover.png", optimize=True)
    if colours:
        srgb = np.where(albedo < 0.0031308, albedo * 12.92, 1.055 * albedo ** (1 / 2.4) - 0.055)
        Image.fromarray((srgb * 255).round().astype("u1")).save(f"{out}/ground.webp", quality=82, method=6)


if __name__ == "__main__":
    OUT, WORDS = sys.argv[1:3]
    if WORDS == "--own":                                # own.mjs: from base/ every time, with the areas of the places' own files on standard input
        areas, base = json.load(sys.stdin), f"{HERE}/base"
        shutil.copy(f"{base}/ground.webp", OUT), shutil.copy(f"{base}/cover.png", OUT)
        if areas:
            save(OUT, *burn(f"{base}/cover.png", f"{base}/ground.webp", areas), any("colour" in a for a in areas))
    else:
        areas = [a for a in json.load(open(f"{HERE}/ground_traced.json"))["areas"] if WORDS in a["from"]]
        save(OUT, *burn(f"{OUT}/cover.png", f"{OUT}/ground.webp", areas), any("colour" in a for a in areas))
