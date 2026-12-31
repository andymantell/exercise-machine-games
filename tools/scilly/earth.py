"""Low cliffs of earth that photographs show: where the edge of each runs, its foot and its top, to the decimetre, off the 1 m survey.

  python3 tools/scilly/earth.py DTM.tif      writes src/scenery/made/earthcliffs.gen.js

build_close.py cuts the ground back behind these lines, and close.js bends the lengths of modelled cliff (tools/close/earthcliff.py) along them.
"""
import json
import sys

import numpy as np
import rasterio
from rasterio.windows import Window
from scipy import ndimage

# Roughly along the edge, x and z, with the sea on the right hand; the survey is asked for the rest.
GUIDES = {
    # The east end of Campsite beach, St Martin's: unbroken from the end of the dune to the point (P1021), turf over its south end (a family photograph).
    'campsite': [(2131, -5905), (2140, -5898), (2150, -5887.5), (2158, -5880.5), (2164.5, -5872), (2167, -5864), (2165.5, -5857), (2166, -5848), (2166, -5840), (2166, -5832), (2169.5, -5822), (2172, -5812)],
}


def edge(guide, dtm):
    g = np.array(guide, float); along = np.r_[0, np.cumsum(np.hypot(*np.diff(g, axis=0).T))]
    p = ndimage.gaussian_filter1d(np.column_stack([np.interp(np.arange(0, along[-1], 0.5), along, c) for c in g.T]), 4, axis=0, mode='nearest')
    over = np.arange(-7, 7.01, 0.25)  # m, towards the land
    for _ in range(3):
        d = np.gradient(p, axis=0); d /= np.hypot(*d.T)[:, None]; n = np.column_stack([d[:, 1], -d[:, 0]])  # the sea is on the right: x east, z south, so land is to the left
        q = p[:, None] + n[:, None] * over[None, :, None]
        h = ndimage.map_coordinates(dtm, [q[..., 1] - 0.5 + 10000 - Z, q[..., 0] - 0.5 + 10000 - X], order=1)
        foot, top = h[:, (over > -3.2) & (over < -1.8)].mean(1), h[:, (over > 2.5) & (over < 4)].mean(1)
        rise = h - ((foot + top) / 2)[:, None]; mid = []
        for r in rise:
            k = np.flatnonzero((r[:-1] < 0) & (r[1:] >= 0)); k = k[np.argmin(abs(over[k]))] if len(k) else len(over) // 2
            mid.append(np.clip(over[k] - 0.25 * r[k] / (r[k + 1] - r[k]) if r[k + 1] > r[k] else 0, -2, 2))
        p = ndimage.gaussian_filter1d(p + n * ndimage.median_filter(np.array(mid), 7, mode='nearest')[:, None], 3, axis=0, mode='nearest')
    soft = lambda v: ndimage.gaussian_filter1d(ndimage.median_filter(v, 9, mode='nearest'), 4, mode='nearest')
    return np.column_stack([p, soft(foot), soft(top)])[::2]


if __name__ == '__main__':
    out = {}
    for name, guide in GUIDES.items():
        X, Z = int(min(p[0] for p in guide)) + 9980, int(min(p[1] for p in guide)) + 9980
        dtm = rasterio.open(sys.argv[1]).read(1, window=Window(X, Z, 200, 200)).astype('f4') / 100 - 0.29
        out[name] = np.round(edge(guide, dtm), 2).tolist()
    open('src/scenery/made/earthcliffs.gen.js', 'w').write('// Made by tools/scilly/earth.py from the 1 m survey: x, z, foot and top of each low cliff of earth, a metre apart, the sea on the right hand.\nexport default ' + json.dumps(out, separators=(',', ':')) + ';\n')
