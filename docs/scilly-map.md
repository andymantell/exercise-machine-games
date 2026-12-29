# The map of Scilly

The land, ledges and seabed in `public/scilly/` are survey data, not modelled by hand. `src/scilly/` reads and draws them.

## Where the heights come from

| What | Source | Detail | Licence |
|---|---|---|---|
| Land, beaches, rocks and ledges that dry | Environment Agency LiDAR (terrain model), flown 22 March 2023, with the 2022 composite (2007 to 2020 flights) | 1 m, averaged to 2 m | OGL v3 |
| Shallows, sand bars and channels | laser survey of 17 and 18 June 2015, from White Island to the Western Rocks | 1 m, averaged to 2 m | OGL v3 |
| St Mary's harbour; the Road and Crow Sound; outside the islands to 40 m | echo sounder surveys of 2025; 2017; 2016 (HI1470) and 2017 (HI1505) | 1 to 2 m | UKHO, see below |
| Seabed nobody else covers | EMODnet Bathymetry DTM, 2022 release | about 115 m N to S by 75 m E to W | CC BY 4.0 |
| Which low rocks are real | Ordnance Survey OpenMap Local, foreshore and tide lines | drawn for 1:10,000 | OGL v3 |

- **Ledges.** The 2023 flight was near low water of an equinoctial spring tide. The sea stands at about 0.5 m above chart
  datum in it, so nearly every rock and bar that dries was seen. Low water that day was predicted at 0.2 m.
- **Telling rock from wave.** The laser also records the sea surface, swell and all. A point is taken as ground when two
  flights years apart agree on it, and it is on the Ordnance Survey foreshore, or stands well clear of the tide, or is in
  shoal water. A rock that only just dries, away from any drawn foreshore, can be missed.
- **Bishop Rock** is in the older flight only.
- Buildings and trees are not in these heights. The scenery thread stands them on top.
- **Cliffs, ledges and carns** are drawn from the full 1 m near the camera (`close/`, below). On bare rock that uses the
  laser's surface model where it is less than 4 m above the terrain model, since the terrain model shaves boulders off. Below about 1.1 m under
  mean sea level it fades into the 2 m map, and where the 2 m map has water so has it, so no wave stands as a rock.
  Squares by a quay are left out. Boats still meet the 2 m heights.

## The seabed surveys

The laser survey is the Channel Coastal Observatory's copy (its catalogue asks for an email; `*abf.asc` files into
`RAW/cco/`), under the Open Government Licence. The echo sounder surveys come from the ADMIRALTY Seabed Mapping Service
(free sign-in; `.bag` files into `RAW/bag/`), under the UKHO Bathymetry Data Licence v1.0: "Contains United Kingdom
Hydrographic Office data © Crown copyright and database right". None of it is for navigation. In all they cover 35 km² of the
seabed and the drying flats.

- **Level.** The laser survey's zero is measured, not assumed: where both saw dry land, the Environment Agency's heights
  put it 0.71 m below mean sea level. The echo sounder surveys are taken to be on chart datum, 3.20 m below mean sea level.
  Put together like that, the 2017 and 2025 surveys agree with the laser to 1 cm (median; half of all points are within
  about 10 cm). HI1470 and HI1505 state no datum and overlap nothing, so chart datum is assumed for them.
- **Position.** The laser survey's slopes line up with the land's to within 5 cm.
- **Which wins.** Dry ground is always the Environment Agency's. Below that the echo sounder is used deeper than about 2 m
  under chart datum, and the laser above that and wherever nothing else reaches.
- **Gaps.** The laser could not see the bottom in deep or broken water: round St Agnes, Annet and the Western Rocks, and
  under exposed cliffs. There the EMODnet grid is used, corrected to meet the surveys at their edges.
- **Quay walls.** St Mary's quay is cut sheer on its harbour side, along OpenStreetMap's line. The scenery's quays are drawn over the rest.

## What is estimated

- **The seabed in the gaps** (above) is a coarse grid with a guess within 80 m of dry rock. Ledges that never dry can be
  missing there. Never use any of this for navigation.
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

## The tide

`src/scilly/tide.js` works out the tide at St Mary's for any date from 50 constants fitted to the harbour gauge's record of
1973 to 1989. Against published tables for two days in 2025 it was within 7 minutes and 12 cm. Weather is not in it, and one
level is used for all the islands. In the game the tide moves the water; the land stays put.

## Sea marks

`src/scilly/marks-data.js` lists them and `marks.js` draws them. Positions, colours and lights are OpenStreetMap's; the list and
the lights were read against [eOceanic's sailing directions](https://eoceanic.com/sailing/routes/57). The shapes:

| Mark | Known from | Estimated |
|---|---|---|
| Crow Rock | photographs; its size from the surveyed width of the rock it stands on | 8 m tall, give or take a fifth |
| Woolpack | photographs: the same iron pattern as Crow Rock | its height, from Crow Rock's |
| Bartholomew Ledges | photographs: a plain red column | its height and width |
| Tins Walbert | photographs; length, bearing and top (16.3 m) measured in the laser survey. Built by Seacore for Trinity House in 2002 | its thickness |
| Harbour leading marks | photographs; top of the rear one measured | the front one's size |
| Cardinal buoys | a photograph of the Hats buoy, scaled by a 3 m float (Irish Lights' Type 2) | |
| Red and green buoys, wave buoy | distant photographs only | sizes and shapes |
| Hulman, Little Rag Ledge, Higher Town, Bryher, the plain poles | OpenStreetMap's tags only | everything but place and colour |

**Years.** An almanac correction of March 2004 to a 2001 edition adds the lights on Crow Rock, Hulman and Spanish Ledge, the
Bartholomew beacon, and the Bacon Ledge, Spencers Ledge and Steeple Rock buoys. The game takes 2002 for all of these; the true
years are not known. What the older marks looked like before then is not known either, so they are drawn as they are now.
Flash lengths are guesses except Round Island's.

## Files

`map.json` describes the rest. Each `.bin` is gzipped int16, in units of 2 cm, row by row from the north-west, stored as the
change from the point to the west, all the low bytes and then all the high bytes.

- `base.bin`: the whole 18.4 km square at 8 m, always loaded.
- `fine/I_J.bin`: 1024 m tiles at 2 m where anything stands above -14 m, fetched within 1.5 km of the camera.
- `close/I_J.bin`: 256 m squares of rocky ground at 1 m, in units of 4 cm, listed in `close.json`. Each cell is stored as the
  difference from a guess made from its three neighbours before it (`pack` in `build_close.py`). Fetched and simplified in a worker (`src/scilly/close*.js`)
  to within 8, 20 or 50 cm, by how much of that shows at the screen's height. After the heights comes a bit a cell for where rock shows, which `blocks.js` builds in separate stones ([scenery.md](scenery.md), "Rock close to").
- `far.bin`: 49 km across at 128 m, seabed only.

## Rebuilding

    pip install numpy rasterio fiona pyproj h5py opencv-python-headless
    python3 tools/scilly/fetch.py RAW
    python3 tools/scilly/build_terrain.py RAW public/scilly
    python3 tools/scilly/build_close.py DTM.tif DSM.tif public
    python3 tools/scilly/unspike.py public/scilly

The last needs the scenery's files too (`cover.png`, `quays.json`, `buildings.json`, `rocks.bin`), and is run again when they or the land change.

`tools/scilly/view.cjs` takes stills from any grid reference, height and bearing.
