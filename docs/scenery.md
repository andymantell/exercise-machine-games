# The islands' look

`src/scenery/` draws what stands on the land: buildings, landmarks, hedges, trees, and the ground's own surface. The land's shape is `src/scilly/`.
It is made to be seen from a boat. Nothing here is meant to be walked round.

## Where it comes from

| What | From | Sure or not |
|---|---|---|
| Where buildings stand and their outline | OpenStreetMap | mapped by hand from the air; shifted to fit the laser survey (about 0.5 m) |
| Roof shape and height | fitted to the 1 m LiDAR (`tools/scenery/blocks.py`) | measured for 2,103 buildings, half of them within 0.5 m. 397 were too small or new to measure and have a **guessed** height |
| Wall and roof material, colour | `tools/scenery/facts.json` where a photograph or listing shows it | everything else is **by rule** from use, size and listing, so **estimated** |
| Windows, doors | drawn by rule (`material.js`) | **invented** pattern, except on landmarks |
| Trees, bushes, hedges | places and heights from the LiDAR; hedge lines from the map | measured; the species are not known |
| Ground kind and colour | map land use, Sentinel-2 in May, LiDAR roughness | measured at 10 m; the fine grain is made up |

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
| Telegraph Tower 1814, Buzza Tower 1803, Smith Monument 1872 | listing texts | |
| Churches | St Mary's 1838, St Nicholas 1879, Methodist 1899 | others are not dated here, so always stand |
| Tresco Abbey | 1834 on; square tower 1891 | the tower is left out before 1891 |
| Halangy Down mast | 1969; 76.2 m (planning application P/24/032) | OpenStreetMap says 120 m, which is not used. Dish positions are **estimated** |
| Telegraph masts | | heights and the year 1970 are **estimated** |

## Years

`ctx.year` leaves out what was not built or had gone. A building row carries `from` and `to` (0 when not known), set in `facts.json`. A building with no date always stands.

## Rebuilding the data

```
bash tools/scenery/fetch.sh WORK                                   # OpenStreetMap, listed buildings, the grid shift
python3 tools/scenery/extract.py WORK
python3 tools/scenery/place.py WORK DTM.tif DSM.tif public/scenery/buildings.json
python3 tools/scenery/satellite.py WORK && python3 tools/scenery/cover.py WORK DTM.tif public/scenery
python3 tools/scenery/plants.py WORK DTM.tif DSM.tif public/scenery # after cover.py: plants grow only on ground that grows
node tools/scenery/look.cjs OUT 'ex,ey,ez,tx,ty,tz,fov' ...         # stills in the game
```

Needs Python with shapely, pyproj, rasterio, scipy, numpy and pillow. The rasters are described in [scilly-map.md](scilly-map.md).
