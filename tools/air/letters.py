# Writes src/air/letters.gen.js: the outlines of the letters that registrations are painted in, from Liberation Sans (SIL Open Font License), 1000 high for a capital, y down from its top.
#   python3 tools/air/letters.py
# Photographs show plain upright capitals, a little narrower than these: craft.js draws them in.
import glob, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
here = os.path.dirname(os.path.abspath(__file__)); font = TTFont(glob.glob('/usr/share/fonts/**/LiberationSans-Regular.ttf', recursive=True)[0]); glyphs, cmap, high = font.getGlyphSet(), font.getBestCmap(), font['OS/2'].sCapHeight; k = 1000 / high
rows = []
for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ-':
    pen = SVGPathPen(glyphs, ntos=lambda v: str(round(v))); glyphs[cmap[ord(c)]].draw(TransformPen(pen, (k, 0, 0, -k, 0, 1000))); rows.append(f"  '{c}': [{round(glyphs[cmap[ord(c)]].width * k)}, '{pen.getCommands()}'],")
open(os.path.join(here, '../../src/air/letters.gen.js'), 'w').write("// Made by tools/air/letters.py from Liberation Sans (SIL Open Font License): [how far to the next letter, its outline], a capital 1000 high.\nexport default {\n" + '\n'.join(rows) + '\n};\n')
