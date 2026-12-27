#!/bin/sh
# Fetches the open sources the scenery is built from into WORK (first argument).
# OpenStreetMap: ODbL 1.0, (c) OpenStreetMap contributors. National Heritage List: OGL v3, (c) Historic England.
# OSTN15 grid: Ordnance Survey, via PROJ. The LiDAR comes from tools/scilly.
set -e
WORK=${1:?usage: fetch.sh WORKDIR}
mkdir -p "$WORK"
curl -sSf --data-urlencode 'data=[out:json][timeout:170];(nwr(49.84,-6.47,49.99,-6.22););out body geom;' \
  https://overpass.kumi.systems/api/interpreter -o "$WORK/osm.json"
curl -sSf https://cdn.proj.org/uk_os_OSTN15_NTv2_OSGBtoETRS.tif -o "$WORK/ostn15.tif"
NHLE=https://services-eu1.arcgis.com/ZOdPfBS3aqqDYPUQ/arcgis/rest/services/National_Heritage_List_for_England_NHLE_v02_VIEW/FeatureServer/0/query
curl -sSf -G "$NHLE" --data-urlencode 'geometry=79000,2000,98000,20000' -d geometryType=esriGeometryEnvelope \
  -d inSR=27700 -d outSR=27700 -d 'outFields=ListEntry,Name,Grade' -d 'where=1=1' -d f=json -o "$WORK/listed.json"
