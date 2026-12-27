#!/usr/bin/env python3
"""Builds the game's land and seabed (public/scilly/) from open survey data. How it works and what each source is:
docs/scilly-map.md. Raw data is not in the repo: tools/scilly/fetch.py gets it.

  python3 tools/scilly/build_terrain.py RAW OUT

Heights in the sources are above Ordnance Datum St Mary's (ODL). The game's y = 0 is mean sea level, so y = ODL - MSL."""
import glob, gzip, json, os, re, sys, zipfile
import cv2
import fiona
import h5py
import numpy as np
import rasterio
from pyproj import Transformer
from rasterio.features import rasterize
from rasterio.transform import from_origin
from rasterio.warp import Resampling, reproject

RAW, OUT = sys.argv[1:3]
MSL = 0.29        # m above ODL: mean sea level 3.20 above chart datum, chart datum 2.91 below ODL
CD = 3.20         # m: chart datum below mean sea level
LAT = -2.84       # m above ODL: lowest astronomical tide, 0.07 above chart datum (TICON-4)
X0 = Z0 = -10240  # the game square's north-west corner (E 79760, N 20240)
SIZE = 18432      # m
FINE, BASE, FAR = 2, 8, 128
TILE = 1024       # m, one fine file
STEP = 0.02       # m, one unit of the stored heights
SHOAL = -14       # m: fine tiles are kept where anything stands above this
E0, N1 = 90000 + X0, 10000 - Z0
N = SIZE // FINE + 1
# Sheer quay walls (OpenStreetMap), x, z from end to end with the deep water on the right going along: a 2 m cell that
# straddles one would leave a ramp where a ship lies.
WALLS = [((228.6, -904.2), (287.4, -982.5))]  # St Mary's quay, harbour side, where the laser survey's deck ends


def geotiffs(pattern):
    """The Environment Agency's 1 m tiles: cells, the ones that hold a height, west edge, north edge."""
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
            yield a, ok, left, top


def ascii_grids():
    """The 2015 laser survey's 1 m tiles, filtered of what stands on the ground."""
    for f in sorted(glob.glob(f'{RAW}/cco/*abf.asc')):
        with open(f) as r:
            head = dict(r.readline().split() for _ in range(6))
            a = np.fromstring(r.read(), np.float32, sep=' ').reshape(int(head['nrows']), int(head['ncols']))
        yield a, a > -9000, round(float(head['xllcenter']) - 0.5), round(float(head['yllcenter']) - 0.5) + a.shape[0]


def average(tiles):
    """1 m cells averaged on to the 2 m grid's points (a point is the mean of the four cells round it)."""
    total, count = np.zeros((N, N), np.float32), np.zeros((N, N), np.uint8)
    for a, ok, left, top in tiles:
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


def sounding(pattern):
    """One UK Hydrographic Office survey (.bag) on the 2 m grid, in metres above its own datum. The
    change of map projection uses Ordnance Survey's OSTN15 grid."""
    h = h5py.File(glob.glob(f'{RAW}/bag/*{pattern}*.bag')[0])['BAG_root']
    meta = h['metadata'][:].tobytes().decode('utf8', 'replace')
    x0, y0 = [float(v) for v in re.search(r'<gml:coordinates[^>]*>([^ <]*)', meta)[1].split(',')]
    cell = float(re.search(r'<gco:Measure[^>]*>([^<]*)', meta)[1])
    step = 64
    k = np.arange(0, N + step, step)
    e, n = np.meshgrid(E0 + FINE * k, N1 - FINE * k)
    x, y = Transformer.from_crs('EPSG:27700', 'EPSG:4326', always_xy=True, allow_ballpark=False).transform(e, n)
    if not np.isfinite(x).all():
        sys.exit('PROJ has no OSTN15 grid: see fetch.py')
    if x0 > 180:  # in metres, not degrees
        x, y = Transformer.from_crs('EPSG:4326', 'EPSG:32629', always_xy=True).transform(x, y)
    x, y = (x - x0) / cell, (y - y0) / cell
    rows, cols = h['elevation'].shape
    c0, r0 = max(0, int(x.min()) - 4), max(0, int(y.min()) - 4)
    a = h['elevation'][r0:min(rows, int(y.max()) + 4), c0:min(cols, int(x.max()) + 4)].astype(np.float32)
    a[a > 9000] = np.nan
    full = lambda v: cv2.warpAffine(v.astype(np.float32), np.float32([[1 / step, 0, 0], [0, 1 / step, 0]]), (N, N),
                                    flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP)
    return cv2.remap(a, full(x - c0), full(y - r0), cv2.INTER_LINEAR, borderValue=float('nan'))


def soundings(land, ground):
    """The seabed surveys, as heights above mean sea level: the harbour (2025), the Road and Crow Sound (2017), the
    deeper water outside (2016, 2017), and the 2015 laser survey of the shallows over everything they miss."""
    laser = average(ascii_grids())
    dry = land & (ground > 3) & (ground < 45)
    level = float(np.nanmedian((laser - ground + MSL)[dry]))  # its zero, from the land both surveys saw
    slope = [(np.roll(ground, -1, i) - np.roll(ground, 1, i))[dry] / 2 for i in (0, 1)]
    d = (laser - ground + MSL)[dry] - level
    ok = np.isfinite(d) & (np.abs(d) < 1) & (np.hypot(*slope) < 1.5) & np.isfinite(slope[0] + slope[1])
    print('laser survey sits', *np.round(np.linalg.lstsq(np.c_[slope[0], slope[1], np.ones(len(d))][ok], d[ok], rcond=None)[0][:2] * -FINE, 2), 'm south and east of the land; spread', round(float(np.nanstd(d[ok])), 2))
    out = laser - level
    for name in ('Harbour', '199108', 'HI1505', 'HI1470'):
        s = sounding(name) - CD
        both = np.isfinite(s) & np.isfinite(out) & (s < -4)
        print(name, 'km2', round(np.isfinite(s).sum() * 4e-6, 2), 'against the laser, m', *(np.round(np.percentile((s - out)[both], [25, 50, 75]), 2) if both.sum() > 1000 else ['no overlap']))
        # The echo sounder is the finer in deep water, the laser in the shallows and over rock near the surface.
        use = np.isfinite(s) & (np.isnan(out) | (s < -5))
        if name == 'Harbour':
            late = use
        elif name == '199108':
            use &= ~late
        out[use] = s[use]
    print('laser survey zero', round(level, 3), 'm below mean sea level; seabed surveyed km2', round((np.isfinite(out) & ~land).sum() * 4e-6, 2))
    return out


def spread(v, known):
    """Carry the known values smoothly across the gaps: halve until all is known, then fill back down."""
    if known.all():
        return v
    if min(v.shape) < 3:
        return np.where(known, v, v[known].mean() if known.any() else 0).astype(np.float32)
    size = ((v.shape[1] + 1) // 2, (v.shape[0] + 1) // 2)
    w = cv2.resize(known.astype(np.float32), size, interpolation=cv2.INTER_AREA)
    half = cv2.resize(np.where(known, v, 0).astype(np.float32), size, interpolation=cv2.INTER_AREA) / np.maximum(w, 1e-6)
    return np.where(known, v, cv2.resize(spread(half, w > 0), v.shape[::-1], interpolation=cv2.INTER_LINEAR)).astype(np.float32)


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
    new, old = average(geotiffs('lidar_tiles_dtm-2023*.zip')), average(geotiffs('lidar_composite_dtm-2022*.zip'))
    deep = np.minimum(emodnet(FINE, N, E0, N1), -2.8)
    land, ground = survey_land(new, old, deep)
    # Gaps inside the islands (no return from a pond, say) take the other flight or the ground round them.
    holes = cv2.morphologyEx(land.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)).astype(bool) & ~land
    both = np.fmax(new, old)
    fill = holes & (both > -2.6)
    ground[fill] = both[fill]
    land |= fill
    del new, old, both
    y = np.where(land, ground - MSL, soundings(land, ground))
    # Where no survey reaches, the EU's chart model (about 115 m cells), corrected at the edges of what was surveyed
    # by however much it is wrong there, less and less over 150 m. The laser stops where the water is too deep or too
    # broken for it, so a gap is not a shoal: beside dry rock the ground drops from the low water line over 80 m.
    deep -= MSL
    known = np.isfinite(y)
    wet = known & ~land
    error = cv2.blur(spread(np.where(wet, y - deep, 0).astype(np.float32), wet), (5, 5))
    away = lambda m: cv2.distanceTransform((~m).astype(np.uint8), cv2.DIST_L2, 5) * FINE
    guess = np.minimum(deep + error * (1 - smoothstep(away(wet) / 150)), LAT - MSL)
    d = away(land)
    w = smoothstep(d / 80)
    y = np.where(known, y, np.minimum(guess, (LAT - MSL - 0.05 * d) * (1 - w) + guess * w))
    y[np.isnan(y)] = -60
    for a, b in WALLS:
        along = np.subtract(b, a) / np.hypot(*np.subtract(b, a))
        off = np.array([-along[1], along[0]])
        for t in np.arange(0, np.hypot(*np.subtract(b, a)) + 3, 1):
            cell = lambda k: tuple(int(round((v - X0) / FINE)) for v in (np.array(a) + along * t + off * k)[::-1])
            bed = y[cell(7)]
            for k in (1.2, 2, 3, 4, 5, 6):
                y[cell(k)] = min(y[cell(k)], bed)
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
