"""Clear Sentinel-2 passes -> WORKDIR/s2.npy, what the ground looks like in summer, WORKDIR/season.npy, how it changes, and
WORKDIR/passes.npy, the four summer passes by themselves for seabed.py (red, green, blue, near infrared).

usage: satellite.py WORKDIR. Contains modified Copernicus Sentinel data 2018, 2021, 2022 and 2024.
s2.npy: red, green, blue reflectance, the middle one of four June and July passes.
season.npy: how green the ground is in summer (NDVI), and how much greener than in March. Bracken dies back to brown each
winter and heather, gorse and grass do not, so the second tells bracken from the rest.
"""
import os
import sys
from concurrent.futures import ThreadPoolExecutor

os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif")
import numpy as np
import rasterio
from rasterio.enums import Resampling
from rasterio.transform import from_origin
from rasterio.vrt import WarpedVRT

from cover_grid import X0, Z0, SIZE

BASE = "/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/29/U/PR/"
SUMMER = ("2018/6/S2A_29UPR_20180622", "2022/6/S2A_29UPR_20220621", "2024/7/S2A_29UPR_20240710", "2021/7/S2A_29UPR_20210716")
MARCH = ("2022/3/S2B_29UPR_20220318", "2022/3/S2A_29UPR_20220323")
BANDS = ("B04", "B03", "B02", "B08")               # red, green, blue, near infrared


def read(job):
    with rasterio.open(f"{BASE}{job[0]}_0_L2A/{job[1]}.tif") as src, WarpedVRT(
            src, crs="EPSG:27700", transform=from_origin(90000 + X0, 10000 - Z0, 8, 8),
            width=SIZE // 8, height=SIZE // 8, resampling=Resampling.cubic) as v:
        return v.read(1).astype("f4") / 10000


with ThreadPoolExecutor(8) as pool:
    bands = np.stack(list(pool.map(read, [(p, b) for p in SUMMER + MARCH for b in BANDS])))
bands = bands.reshape(-1, 4, *bands.shape[1:])
summer, march = np.median(bands[:4], 0), bands[4:].min(0)
green = lambda a: (a[3] - a[0]) / (a[3] + a[0] + 1e-3)
np.save(f"{sys.argv[1]}/s2.npy", summer[:3])
np.save(f"{sys.argv[1]}/passes.npy", bands[:4])
np.save(f"{sys.argv[1]}/season.npy", np.stack([green(summer), green(summer) - green(march)]))
