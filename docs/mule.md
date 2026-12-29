# The off islands' ambulances

One Kawasaki Mule for each of the four off islands, none on St Mary's, new in 2026: `since` in `PLACES` (`src/scenery/close.js`)
leaves them out of the photo map's older photos. In the game they are always there: the race year changes only gigs and launches.
Model: `tools/close/mule.py`. The two photographs it is read from are private and are not in the repository.

## Sizes

- A Mule PRO-DXT by the maker's figures ([Kawasaki UK](https://www.kawasaki.co.uk/)): 3,385 x 1,625 x 1,970 mm, wheelbase 2,345 mm, tyres 26 x 9.00-12 and 26 x 11.00-12.
- The closed cab and the box body are a converter's. They come from the photographs, solved together with the wheelbase held: mostly within a pixel, about 1 cm. The number plate, not used in the solve, came out
  0.51 m long against the standard 0.52.

## Where they stand

The council's papers on the fire service say that every off island's station is shared by the ambulance service, the coastguard and the police.

| Island | Station | Source |
|---|---|---|
| St Martin's | Higher Town, by the road | OpenStreetMap way 233562835 |
| St Agnes | the middle of the island | OpenStreetMap ways 234332492 and 1427612211 |
| Tresco | the north-east end of Cobblers Row, New Grimsby | planning papers P/19/067 and P/22/050 |
| Bryher | South'ard, at the cross roads north-west of the church | planning papers P/20/036 |

## Judged, not seen

- The spot in each station's yard and which way she faces.
- Her right side (taken to match the left, without a mirror), the roof, underneath, and most of the inside.
- The number plates say only `WK26`: one vehicle was photographed, and the other three numbers are not known.
- The motto on the badge and the converter's plate are too small to read, so they are marks and not words. A jacket and other things lying in the cab are left out.
- The stations are still the ordinary buildings the game makes from the map, not models of them.

## To pack her

`SMALL=2048 python3 tools/close/pictures.py FOLDER mule`, `LETTERS=0.008 LITE=15900 SMALL=2048 PAINTED=1 node tools/close/pack.mjs FOLDER mule`, then
`LETTERS=0.022 OFF=0.0025 STONES=1 MOST=36000 SIDE=2048 node tools/close/mid.mjs mule`. Without `STONES=1` the middle one stays over the limit of 60,000 triangles.
