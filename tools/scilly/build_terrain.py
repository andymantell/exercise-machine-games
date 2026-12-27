#!/usr/bin/env python3
"""Builds the game's land and seabed (public/scilly/) from open survey data. How it works and what each source is:
docs/scilly-map.md. Raw data is not in the repo: tools/scilly/fetch.sh gets it.

  python3 tools/scilly/build_terrain.py RAW OUT

Heights in the sources are above Ordnance Datum St Mary's (ODL). The game's y = 0 is mean sea level, so y = ODL - MSL."""
import glob, gzip, json, os, sys, zipfile
import cv2
import fiona
import numpy as np
import rasterio
from rasterio.features import rasterize
from rasterio.transform import from_origin
from rasterio.warp import Resampling, reproject

RAW, OUT = sys.argv[1:3]
MSL = 0.29        # m above ODL: mean sea level 3.20 above chart datum, chart datum 2.91 below ODL
LAT = -2.84       # m above ODL: lowest astronomical tide, 0.07 above chart datum (TICON-4)
X0 = Z0 = -10240  # the game square's north-west corner (E 79760, N 20240)
SIZE = 18432      # m
FINE, BASE, FAR = 2, 8, 128
TILE = 1024       # m, one fine file
STEP = 0.02       # m, one unit of the stored heights
SHOAL = -14       # m: fine tiles are kept where anything stands above this
E0, N1 = 90000 + X0, 10000 - Z0
N = SIZE // FINE + 1


def lidar(pattern):
    """1 m tiles averaged on to the 2 m grid's points (a point is the mean of the four cells round it)."""
    total, count = np.zeros((N, N), np.float32), np.zeros((N, N), np.uint8)
    seen = set()
    for z in sorted(glob.glob(f'{RAW}/tiles/{pattern}')):
        for name in zipfile.ZipFile(z).namelist():
            if not name.endswith('.tif') or name in seen:
                continue
            seen.add(name)
            with rasterio.open(f'zip://{z}!{name}') as r:
                a = r.read(1)
                left, top = round(r.bounds.left), round(r.bounds.top)
            ok = (a > -100) & (a < 200)
            # cell (row, col) has its centre half a metre in; it belongs to the nearest even metre
            rows = (np.arange(a.shape[0]) + (N1 - top) + 1) // 2
            cols = (np.arange(a.shape[1]) + (left - E0) + 1) // 2
            r0, c0 = rows[0], cols[0]
            h, w = rows[-1] - r0 + 1, cols[-1] - c0 + 1
            s = np.add.reduceat(np.add.reduceat(np.where(ok, a, 0), np.unique(rows, return_index=True)[1], 0),
                                np.unique(cols, return_index=True)[1], 1)
            k = np.add.reduceat(np.add.reduceat(ok.astype(np.uint8), np.unique(rows, return_index=True)[1], 0),
                                np.unique(cols, return_index=True)[1], 1)
            y0, x0 = max(0, -r0), max(0, -c0)
            y1, x1 = min(h, N - r0), min(w, N - c0)
            if y1 <= y0 or x1 <= x0:
                continue
            total[r0 + y0:r0 + y1, c0 + x0:c0 + x1] += s[y0:y1, x0:x1]
            count[r0 + y0:r0 + y1, c0 + x0:c0 + x1] += k[y0:y1, x0:x1].astype(np.uint8)
    out = np.full((N, N), np.nan, np.float32)
    np.divide(total, count, out=out, where=count > 0)
    return out


def emodnet(step, n, e0, n1):
    with rasterio.open(f'{RAW}/emodnet__mean_2022.tif') as r:
        a, t = r.read(1), r.transform
    # Where the coarse model says land, it says nothing about the seabed: spread the water's depths under it.
    bad = (a > -0.5).astype(np.uint8)
    a = cv2.inpaint(np.clip(-a, 0, 250).astype(np.uint8), bad, 3, cv2.INPAINT_TELEA).astype(np.float32) * -1 * bad + a * (1 - bad)
    o = np.zeros((n, n), np.float32)
    reproject(a, o, src_transform=t, src_crs='EPSG:4326', dst_transform=from_origin(e0 - step / 2, n1 + step / 2, step, step),
              dst_crs='EPSG:27700', resampling=Resampling.cubic, src_nodata=None)
    return o + LAT


def smoothstep(x):
    x = np.clip(x, 0, 1)
    return x * x * (3 - 2 * x)


def charted():
    """Where Ordnance Survey draws foreshore, rock or a tide line, and 15 m round it."""
    f = glob.glob(f'{RAW}/os/oml/**/SV.gml', recursive=True)[0]
    geoms = [g['geometry'] for layer in ('Foreshore', 'TidalBoundary') for g in fiona.open(f, layer=layer)]
    m = rasterize([(g, 1) for g in geoms], (N, N), transform=from_origin(E0 - FINE / 2, N1 + FINE / 2, FINE, FINE),
                  all_touched=True, dtype=np.uint8)
    return cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))).astype(bool)


def survey_land(new, old, deep):
    """Ground the laser saw. Both flights were near low water of a spring tide, but the sea surface is in the data,
    waves and all. A wave is never in the same place twice; a rock is, so ground is what both flights agree on."""
    both = np.fmin(new, old)
    one = np.isnan(new) | np.isnan(old)
    chart = charted()
    land = both > np.where(one & ~chart, 0.5, -1.85)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(land.astype(np.uint8), connectivity=8)
    idx = lab[land]
    top = np.full(n, -99, np.float32)
    np.maximum.at(top, idx, both[land])
    agree = np.bincount(idx, weights=(np.abs(new - old) < 0.35)[land] , minlength=n) / np.maximum(1, stats[:, 4])
    drawn = np.bincount(idx, weights=chart[land], minlength=n) > 0
    shoal = np.bincount(idx, weights=deep[land], minlength=n) / np.maximum(1, stats[:, 4]) > -8
    once = np.bincount(idx, weights=one[land], minlength=n) / np.maximum(1, stats[:, 4]) > 0.5  # Bishop Rock: one flight only
    keep = (drawn & ((agree > 0.1) | (once & (top > 0.5)))) | ((top > 2) & (agree > 0.15)) | (shoal & (agree > 0.6) & (stats[:, 4] >= 6))
    keep[0] = False
    land = keep[lab]
    return land, np.where(np.isnan(new), old, new)


def pack(q):
    """int16 rows, each the change from the point to its west, low bytes then high bytes, gzipped."""
    d = q.astype(np.int16).copy()
    d[:, 1:] = np.diff(q.astype(np.int32), axis=1).astype(np.int16)
    b = d.astype('<i2').tobytes()
    a = np.frombuffer(b, np.uint8)
    return gzip.compress(a[0::2].tobytes() + a[1::2].tobytes(), 9, mtime=0)


def main():
    new, old = lidar('lidar_tiles_dtm-2023*.zip'), lidar('lidar_composite_dtm-2022*.zip')
    deep = np.minimum(emodnet(FINE, N, E0, N1), -2.8)
    land, ground = survey_land(new, old, deep)
    # Gaps inside the islands (no return from a pond, say) take the other flight or the ground round them.
    holes = cv2.morphologyEx(land.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)).astype(bool) & ~land
    both = np.fmax(new, old)
    fill = holes & (both > -2.6)
    ground[fill] = both[fill]
    land |= fill
    del new, old, both
    # The seabed: the EU's chart model (about 115 m cells) well off, running up to the surveyed low water line.
    d = cv2.distanceTransform((~land).astype(np.uint8), cv2.DIST_L2, 5) * FINE
    near = -2.1 - 0.05 * d
    w = smoothstep(d / 120)
    y = np.where(land, ground, np.minimum(near, 0) * (1 - w) + deep * w) - MSL
    y[np.isnan(y)] = -60
    print('land above MSL km2', round((y > 0).sum() * 4e-6, 2), 'dry at LAT', round((y > LAT - MSL).sum() * 4e-6, 2), 'highest', y.max())

    os.makedirs(f'{OUT}/fine', exist_ok=True)
    for f in glob.glob(f'{OUT}/fine/*'):
        os.remove(f)
    q = np.round(y / STEP).astype(np.int16)
    m, tiles, total = TILE // FINE, [], 0
    for j in range(SIZE // TILE):
        for i in range(SIZE // TILE):
            t = q[j * m:j * m + m + 1, i * m:i * m + m + 1]
            if t.max() * STEP > SHOAL:
                b = pack(t)
                open(f'{OUT}/fine/{i}_{j}.bin', 'wb').write(b)
                tiles.append([i, j]); total += len(b)
    # The base map: the mean of the ground round each point, but on land three quarters of the way to its highest, so
    # tors and rocks keep their height in the distance.
    k = BASE // FINE
    mean = cv2.blur(y, (k + 1, k + 1))[::k, ::k]
    top = cv2.dilate(y, np.ones((k + 1, k + 1), np.uint8))[::k, ::k]
    base = np.where(top > -2, mean + 0.75 * (top - mean), mean)
    b = pack(np.round(base / STEP)); open(f'{OUT}/base.bin', 'wb').write(b)
    fn = 385
    fx = (X0 + SIZE / 2) - (fn - 1) / 2 * FAR
    far = emodnet(FAR, fn, 90000 + fx, 10000 - fx) - MSL
    fb = pack(np.round(far / STEP)); open(f'{OUT}/far.bin', 'wb').write(fb)
    json.dump({'step': STEP, 'x0': X0, 'z0': Z0, 'size': SIZE, 'fine': FINE, 'base': BASE, 'tile': TILE, 'tiles': tiles,
               'far': {'cell': FAR, 'x0': fx, 'z0': fx, 'n': fn}, 'mslAboveODL': MSL}, open(f'{OUT}/map.json', 'w'))
    print(len(tiles), 'fine tiles', total // 1024, 'KB; base', len(b) // 1024, 'KB; far', len(fb) // 1024, 'KB')
    np.save(f'{RAW}/y2.npy', y.astype(np.float32))


main()
