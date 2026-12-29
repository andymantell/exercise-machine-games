"""Puts new rings of ground_traced.json into the maps that are there, without the satellite's passes cover.py starts from.

usage: burn.py OUTDIR WORDS   only the areas whose "from" has WORDS in it. Changes cover.png, and ground.webp where they give a colour.
cover.py, run whole, comes to the same (but for hollows below the sea, which it turns to pasture afterwards).
"""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from cover_grid import CELL, CLASSES, X0, Z0

OUT, WORDS = sys.argv[1:3]
areas = [a for a in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ground_traced.json")))["areas"] if WORDS in a["from"]]
cover = np.array(Image.open(f"{OUT}/cover.png"))
srgb = np.asarray(Image.open(f"{OUT}/ground.webp").convert("RGB")).astype("f4") / 255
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
    print(int(m.sum()), "cells of", a["kind"], "-", a["from"])
Image.fromarray(cover).save(f"{OUT}/cover.png", optimize=True)
if any("colour" in a for a in areas):
    srgb = np.where(albedo < 0.0031308, albedo * 12.92, 1.055 * albedo ** (1 / 2.4) - 0.055)
    Image.fromarray((srgb * 255).round().astype("u1")).save(f"{OUT}/ground.webp", quality=82, method=6)
