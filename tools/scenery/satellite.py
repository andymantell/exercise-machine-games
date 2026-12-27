"""Clear spring Sentinel-2 passes (May, as the World Pilot Gig Championships are) -> WORKDIR/s2.npy, reflectance.

usage: satellite.py WORKDIR. Contains modified Copernicus Sentinel data 2018, 2021 and 2026.
"""
import os
import sys

os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif")
import numpy as np
import rasterio
from rasterio.enums import Resampling
from rasterio.transform import from_origin
from rasterio.vrt import WarpedVRT

from cover_grid import X0, Z0, SIZE

BASE = "/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/29/U/PR/"
PASSES = ("2018/5/S2A_29UPR_20180523_0_L2A", "2021/5/S2B_29UPR_20210502_0_L2A", "2026/5/S2B_29UPR_20260526_0_L2A")
out = []
for p in PASSES:
    with rasterio.open(f"{BASE}{p}/TCI.tif") as src, WarpedVRT(
            src, crs="EPSG:27700", transform=from_origin(90000 + X0, 10000 - Z0, 8, 8),
            width=SIZE // 8, height=SIZE // 8, resampling=Resampling.cubic) as v:
        out.append(v.read().astype("f4") / 255 * 0.3558)       # the true colour image is reflectance, scaled
np.save(f"{sys.argv[1]}/s2.npy", np.median(out, 0))
