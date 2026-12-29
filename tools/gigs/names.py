"""The gigs' names in roman and italic letters, as outlines, so that every machine draws the same letters (a phone and a PC have different typefaces of their own).

usage: names.py FONTS   writes src/boats/gigs/names.gen.js: { face: { name: [width, path] } }
FONTS holds the packages named below, unpacked from npm: npm pack @fontsource/NAME, tar x into FONTS/NAME. Both are under the SIL Open Font License, which lets
outlines of words be used freely; no font is shipped. Units are thousandths of a capital's height, y down, the foot of the letters at 0. The paths are SVG's.
"""
import json
import os
import re
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "../../src/boats/gigs/names.gen.js")
# face: package, weight, style, extra space between letters as a share of a capital
FACES = {
    "serif": ("gelasio", 700, "normal", 0.0),
    "roman": ("tinos", 400, "normal", 0.05),  # Galatea's: thin serifs and a pointed A, set a little wide (Andy's photographs)
    "sloped": ("tinos", 400, "italic", 0.05),  # Czar's now: thin and leaning, set a little wide (Andy's photograph)
    "italic": ("gelasio", 700, "italic", 0.0),
}


def word(font, text, track):
    glyphs, cmap, k = font.getGlyphSet(), font.getBestCmap(), 1000 / font["OS/2"].sCapHeight
    pen, x = SVGPathPen(glyphs, ntos=lambda v: str(round(v))), 0
    for c in text:
        g = glyphs[cmap[ord(c)]]
        g.draw(TransformPen(pen, (k, 0, 0, -k, x, 0)))
        x += g.width * k + track * 1000
    return [round(x - track * 1000), pen.getCommands()]


def main(fonts):
    src = open(os.path.join(HERE, "../../src/boats/gigs/index.js"), encoding="utf-8").read()
    found = {(m[0], m[1]) for m in re.findall(r"(serif|roman|sloped)\('([^']+)'", src)} | {("italic", t) for t in re.findall(r"text: '([^']+)'[^}]*face: 'italic'", src)}
    out = {}
    for face, text in sorted(found):
        name, weight, style, track = FACES[face]
        font = TTFont(os.path.join(fonts, name, f"files/{name}-latin-{weight}-{style}.woff2"))
        out.setdefault(face, {})[text] = word(font, text, track)
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write("// Made by tools/gigs/names.py: the gigs' names as outlines, from Gelasio and Tinos (SIL Open Font License). Do not edit.\n")
        f.write("export default " + json.dumps(out, separators=(",", ":")) + ";\n")
    print({k: list(v) for k, v in out.items()}, os.path.getsize(OUT))


main(sys.argv[1])
