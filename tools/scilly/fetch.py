#!/usr/bin/env python3
"""Downloads the open data the map is built from into RAW (about 2.5 GB). None of it needs a sign-in, but
the seabed surveys do and are fetched by hand.
  python3 tools/scilly/fetch.py RAW
Slow on purpose: one file at a time. What each source is: docs/scilly-map.md."""
import json, os, sys, time, urllib.request, zipfile
import pyproj

RAW = sys.argv[1]
SQUARE = {'type': 'Polygon', 'coordinates': [[[-6.44, 49.85], [-6.23, 49.85], [-6.23, 49.99], [-6.44, 49.99], [-6.44, 49.85]]]}
LIDAR = {('lidar_composite_dtm', '2022', '1'), ('lidar_composite_last_return_dsm', '2022', '1'),
         ('lidar_tiles_dtm', '2023', '1'), ('lidar_tiles_dsm', '2023', '1')}


def get(url, path, data=None, headers={}):
    if os.path.exists(path):
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(url, data, headers), timeout=300) as r, open(path + '.part', 'wb') as f:
        while b := r.read(1 << 20):
            f.write(b)
    os.rename(path + '.part', path)
    print(path)
    time.sleep(1)


get('https://environment.data.gov.uk/tiles/collections/survey/search', f'{RAW}/tiles.json', json.dumps(SQUARE).encode(),
    {'Content-Type': 'application/geo+json'})
for t in json.load(open(f'{RAW}/tiles.json'))['results']:
    if (t['product']['id'], t['year']['id'], t['resolution']['id']) in LIDAR:
        get(t['uri'], f"{RAW}/tiles/{t['label']}.zip")
get('https://ows.emodnet-bathymetry.eu/wcs?service=WCS&version=2.0.1&request=GetCoverage&CoverageId=emodnet__mean_2022'
    '&format=image/tiff&subset=Lat(49.70,50.15)&subset=Long(-6.70,-6.0)', f'{RAW}/emodnet__mean_2022.tif')
# Ordnance Survey's OSTN15 grid, which PROJ needs to put the seabed surveys within a metre
get('https://cdn.proj.org/uk_os_OSTN15_NTv2_OSGBtoETRS.tif', f'{pyproj.datadir.get_data_dir()}/uk_os_OSTN15_NTv2_OSGBtoETRS.tif')
get('https://api.os.uk/downloads/v1/products/OpenMapLocal/downloads?area=SV&format=GML&redirect', f'{RAW}/os/oml.zip')
os.makedirs(f'{RAW}/bag', exist_ok=True)
print(f'Now put the five seabed surveys (.bag) in {RAW}/bag: they need a free sign-in, see docs/scilly-map.md')
zipfile.ZipFile(f'{RAW}/os/oml.zip').extractall(f'{RAW}/os/oml')
