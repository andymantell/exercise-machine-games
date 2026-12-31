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


def burn(cover, ground, areas):
    """The class map and the colour map with these rings in them; the colours only change where an area has one."""
    cover = np.array(Image.open(cover))
    srgb = np.asarray(Image.open(ground).convert("RGB")).astype("f4") / 255
    albedo = np.where(srgb < 0.04045, srgb / 12.92, ((srgb + 0.055) / 1.055) ** 2.4)
    k = cover.shape[0] // albedo.shape[0]
    for a in areas:
        flat = Image.new("L", cover.shape[::-1])
        ImageDraw.Draw(flat).polygon([((x - X0) / CELL - 0.5, (z - Z0) / CELL - 0.5) for x, z in a["ring"]], fill=1)
        m = np.array(flat) > 0
        cover[m & ((cover != CLASSES.index("rock")) | (a.get("over_rock", a["kind"] in ("shingle", "paved", "sand", "wood"))))] = CLASSES.index(a["kind"])
        if "colour" in a:
            n = albedo.shape[0]
            soft = (ndimage.gaussian_filter(m.astype("f4"), 0.8) * 0.8).reshape(n, k, n, k).mean((1, 3))[..., None]
            albedo = albedo * (1 - soft) + np.array(a["colour"], "f4") * soft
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
