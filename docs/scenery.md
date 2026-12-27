# The islands' look

`src/scenery/` draws what stands on the land: buildings, landmarks, hedges, trees, and the ground's own surface. The land's shape is `src/scilly/`.
It is made to be seen from a boat. Nothing here is meant to be walked round.

## Where it comes from

| What | From | Sure or not |
|---|---|---|
| Where buildings stand and their outline | OpenStreetMap | mapped by hand from the air; shifted to fit the laser survey (about 0.5 m) |
| Roof shape and height | fitted to the 1 m LiDAR (`tools/scenery/blocks.py`) | measured for 2,103 buildings, half of them within 0.5 m. 397 were too small or new to measure and have a **guessed** height |
| Wall and roof material, colour | `tools/scenery/facts.json` where a photograph or listing shows it | everything else is **by rule** from use, size and age, so **estimated**. Old means listed, or on the Ordnance Survey's 25 inch map of about 1906 |
| Windows, doors | drawn by rule (`material.js`): fronts, backs, gable ends and walls joined to a neighbour are told apart from the map | **invented** pattern, except on landmarks |
| Dormers | wherever the LiDAR stands clear of a fitted roof's slope | place, width and height measured; their windows and whether they are boxed or pitched are **made up** |
| Field walls, retaining walls, the Garrison walls | lines from OpenStreetMap, heights off the LiDAR (`tools/scenery/walls.py`) | a field wall the survey could not see is drawn 1.15 m high, an **estimate** |
| Sea wall on Town Beach | traced on the LiDAR, it is not on the map | measured |
| Boulders and carns | every knob of rock the LiDAR shows more than 0.55 m clear of what is round it (`tools/scenery/rocks.py`) | place, height and width measured; the shape of each stone is **made up** |
| Trees, bushes, hedges | places and heights from the LiDAR; hedge lines from the map | measured; the species are not known |
| Ground kind and colour | map land use, Sentinel-2 in May, LiDAR roughness | measured at 10 m; the fine grain is made up. Heath and rough ground are greened in patches for summer bracken, by eye |

Photographs (Wikimedia Commons, Geograph, listed building texts) were looked at and are not shipped.

## Landmarks (`src/scenery/landmarks.js`)

Made one at a time. Positions, plans and heights are off the LiDAR and OpenStreetMap; shapes and colours are by eye from photographs.

| Landmark | Published fact used | Note |
|---|---|---|
| St Martin's Daymark | 1683, about 11 m | six bands, spaced off a photograph |
| Bishop Rock | 1858, raised by 1887; 49 m; light 44 m above high water (Trinity House); helideck 1976 (Wikipedia) | before 1976 it has no helideck. The LiDAR only caught its foot |
| Round Island | 1887, light 55 m above high water | |
| St Agnes | first lit 1680 | top 48.8 m above sea by LiDAR |
| Peninnis | 1911, 14 m, light 36 m above high water | |
| Star Castle | 1593 | plan off the LiDAR |
| Cromwell's Castle | 1651 to 1652 | platform and tower off the LiDAR |
| Telegraph Tower and Buzza Tower 1803, Smith Monument 1872 | listing texts | |
| Churches | St Mary's 1838, St Nicholas 1879, Methodist 1899 | others are not dated here, so always stand |
| Tresco Abbey | 1834 on; square tower 1891 | the tower is left out before 1891 |
| Halangy Down mast | 1969; 76.2 m tower (planning application P/24/032) | the aerial on top is about 11 m, **measured on photographs** (two, by different ways, give 87 and 88 m in all). OpenStreetMap says 120 m, which is not used. Dish positions are **estimated** |
| Power station chimney | a 1 MW set "requiring a larger chimney" was agreed in September 1971 (SWEB chronology, wpehs.org.uk supplement 28); a photograph of 1972 has no chimney, so it is shown from 1973 | 32 m, give or take 2, **measured on a photograph** against the church and Buzza Tower |
| Telegraph masts | | heights and the year 1970 are **estimated** |

## Quays (`src/scenery/quays.js`, `tools/scenery/quays.py`)

Outlines traced on the LiDAR, deck heights measured from it. St Mary's Quay is about 25 m shorter before 2015, when it was extended
(the Harbour works of 2014 to 2015); its harbour face is the line the Scillonians berth on (`QUAY` in `src/boats/scillonians/passage.js`).
Anneka's Quay on Bryher was built in 1990. The others have no date here and always stand. Lamps, bollards and containers on
St Mary's Quay are placed **by eye**, and the containers' first year (1980) is a **guess**. The land's own lump at each quay is drawn
sunk, by `carver`; the heights that boats meet are not changed.

## Years

`ctx.year` leaves out what was not built or had gone. A building row carries `from` and `to` (0 when not known), set in `facts.json`. A building with no date always stands.

`tools/scenery/survey1906.py` lays today's outlines on the Ordnance Survey 25 inch map of about 1906 (the National Library of Scotland's
scan, looked at and not shipped) and sorts them: 667 were there, 990 were not and are left out before 1907. The other 879, mostly sheds
under 30 square metres, could not be told and always stand. It was checked by eye at Hugh Town, Old Town, Lower Town and New Grimsby.
What was built between 1907 and today mostly has **no known year**, so a race in the 1960s shows some houses that came later. Buildings
that have gone since, such as Carn Thomas school, are not drawn yet. St Martin's Hotel stands from 1989; it was there by 1990, and the
exact year is **not confirmed**.

## Rebuilding the data

```
bash tools/scenery/fetch.sh WORK                                   # OpenStreetMap, listed buildings, the grid shift
python3 tools/scenery/extract.py WORK
python3 tools/scenery/survey1906.py WORK tools/scenery/survey1906.json
python3 tools/scenery/place.py WORK DTM.tif DSM.tif public/scenery/buildings.json
python3 tools/scenery/satellite.py WORK && python3 tools/scenery/cover.py WORK DTM.tif public/scenery
python3 tools/scenery/quays.py DTM.tif public/scenery/quays.json       # before plants.py
python3 tools/scenery/plants.py WORK DTM.tif DSM.tif public/scenery # after cover.py: plants grow only on ground that grows
python3 tools/scenery/walls.py WORK DTM.tif DSM.tif public/scenery/quays.json public/scenery/walls.json
python3 tools/scenery/rocks.py DTM.tif DSM.tif public/scenery        # after cover.py and quays.py
node tools/scenery/look.cjs OUT 'ex,ey,ez,tx,ty,tz,fov' ...         # stills in the game
```

Needs Python with shapely, pyproj, rasterio, scipy, numpy and pillow. The rasters are described in [scilly-map.md](scilly-map.md).
