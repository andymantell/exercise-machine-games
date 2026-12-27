# The map of Scilly

The land, ledges and seabed in `public/scilly/` are survey data, not modelled by hand. `src/scilly/` reads and draws them.

## Where the heights come from

| What | Source | Detail | Licence |
|---|---|---|---|
| Land, beaches, rocks and ledges that dry | Environment Agency LiDAR (terrain model), flown 22 March 2023, with the 2022 composite (2007 to 2020 flights) | 1 m, averaged to 2 m | OGL v3 |
| Seabed | EMODnet Bathymetry DTM, 2022 release | about 115 m N to S by 75 m E to W | CC BY 4.0 |
| Which low rocks are real | Ordnance Survey OpenMap Local, foreshore and tide lines | drawn for 1:10,000 | OGL v3 |

- **Ledges.** The 2023 flight was near low water of an equinoctial spring tide. The sea stands at about 0.5 m above chart
  datum in it, so nearly every rock and bar that dries was seen. Low water that day was predicted at 0.2 m.
- **Telling rock from wave.** The laser also records the sea surface, swell and all. A point is taken as ground when two
  flights years apart agree on it, and it is on the Ordnance Survey foreshore, or stands well clear of the tide, or is in
  shoal water. A rock that only just dries, away from any drawn foreshore, can be missed.
- **Bishop Rock** is in the older flight only.
- Buildings and trees are not in these heights. The scenery thread stands them on top.

## What is estimated

- **The seabed.** The EMODnet grid is far too coarse for the bars and channels between the islands. Within 120 m of dry
  ground the bed is a guess that slopes from the low water line down to that grid. A 2 m survey of 2015 exists and will
  replace it. Do not trust under-water ledges or depths until then. Never use any of this for navigation.
- **Distant land** (8 m cells and coarser) leans towards the highest ground in each cell, so rocks keep their height.

## Levels

Everything is stored in metres above mean sea level.

| Level at St Mary's | Above chart datum | y in the game |
|---|---|---|
| Local Ordnance Datum (the LiDAR's zero) | 2.91 | -0.29 |
| Mean sea level | 3.20 | 0 |
| Lowest astronomical tide | 0.07 | -3.13 |

Chart datum is 2.91 m below the local Ordnance Datum (NTSLF, BODC). Mean sea level is 3.165 m in the tide gauge's record
for 1973 to 1989 and 3.231 m in a later one (TICON-4), so 3.20 is good to about 5 cm. That the LiDAR uses the local datum
is inferred: its sea surface matches the tide predicted for that morning, and Ordnance Survey's transformation gives
Scilly heights on the local datum.

## Files

`map.json` describes the rest. Each `.bin` is gzipped int16, in units of 2 cm, row by row from the north-west, stored as the
change from the point to the west, all the low bytes and then all the high bytes.

- `base.bin`: the whole 18.4 km square at 8 m, always loaded.
- `fine/I_J.bin`: 1024 m tiles at 2 m where anything stands above -14 m, fetched within 1.5 km of the camera.
- `far.bin`: 49 km across at 128 m, seabed only.

## Rebuilding

    pip install numpy rasterio fiona opencv-python-headless
    python3 tools/scilly/fetch.py RAW
    python3 tools/scilly/build_terrain.py RAW public/scilly

`tools/scilly/view.cjs` takes stills from any grid reference, height and bearing.
