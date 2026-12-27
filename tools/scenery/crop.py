"""crop.py DTM.tif OUT.bin x0 z0 n: a square of ground for look.cjs, in game metres above mean sea level."""
import sys

import numpy as np
import rasterio
from rasterio.windows import Window

x0, z0, n = map(int, sys.argv[3:6])
with rasterio.open(sys.argv[1]) as r:
    a = r.read(1, window=Window(x0 + 10000, z0 + 10000, n, n)).astype("i4")
a = np.where(a == -32768, -600, a - 29)
a = np.where(a < -190, np.minimum(a - 200, -400), a)      # the sea's surface, not ground
with open(sys.argv[2], "wb") as f:
    f.write(np.array([x0, z0, n], "<i4").tobytes() + a.astype("<i2").tobytes())
