# Tractors on St Martin's

Two tractors that stood by the campsite, and the trailer that carried the campers' bags. Models: `tools/close/tractor.py` (the Zetor) and `tools/close/ford.py`
(the Ford and the trailer); places: `PLACES` in `src/scenery/close.js`. The photographs they are read from are private and are not in the repository.

| Thing | Where | Which one, and how sure |
|---|---|---|
| `zetor` | the gap in the dunes below the campsite | An old Zetor, most likely a 3011 (1960 to 1967). The wheelbase read off three photographs rules out the 2011 but not the 4011; the height of the steering wheel and the tyre sizes favour the 3011. The plate on the bonnet can't be read |
| `ford` | the landward end of Lower Town Quay, facing up the slip | A Ford 1920 with a cab (the number is on the bonnet). Built from 1987, so it is not there in earlier years |
| `bagtrailer` | hitched to it | A galvanised box trailer with a mesh cage. The faded name on its side is read as "Lizard Trailers"; that is uncertain |

## Sizes

Published sizes came first, then the photographs were solved together (camera places and the tractor's points at once) with the wheelbase held.

| | Zetor 3011 | Ford 1920 |
|---|---|---|
| Wheelbase | 1.92 m | 1.77 m |
| Length, published | 3.01 m | 3.21 m |
| Tyres, front and back | 6.00-16, 11-28 | 7-16, 13.6-24 |
| Source | [TractorData](https://www.tractordata.com/farm-tractors/001/7/4/1746-zetor-3011-dimensions.html), [Koneviesti](https://www.koneviesti.fi/en/konedata/traktorit/zetor-zts/zetor-2011-4045) | [TractorData](https://tractordata.com/farm-tractors/005/9/3/5932-ford-1920-dimensions.html) |

- The Ford's points come back to within a few pixels in all three photographs, about 1 to 3 cm.
- The trailer is measured from one photograph that shows it with the Ford: box 3.57 m by 1.28 m, solid to 1.42 m, cage to 2.67 m, good to about 5 cm.

## Judged, not seen

- Zetor: the underside, and the far side of the engine.
- Ford: the inside of the cab, the gearbox and front axle, and the right side of the bonnet behind the door post.
- Trailer: the front end, the floor and the drawbar. The left side is taken to match the right.

## Where they stand

- **Zetor.** The skyline in the photograph gives the direction (about 200 degrees) but not how far along the beach. OpenStreetMap has one vehicle track crossing the dunes to this
  beach, at the one clear notch in the laser survey, so she stands there. The slope she sits on in the photograph (about 11 degrees nose up) agrees with the survey there (11).
  A second photograph, of her between stacks of pots, was lined up on its own and looks along a line that passes about 5 m from this spot.
- **The sand in the gap** is a path of its own kind (`paths_traced.json`, kind 5): loose sand from bank to bank with no turf between the ruts. Marram is taller and greener, with straw among it, from the same photograph.
- **Ford and trailer.** This is where the Ford used to be parked, as remembered. They stand at its landward end because the seaward end is narrow and covers at high water.

They have their ground written in (`y`, `rise`, `lean`), because the heights known when the game starts are 8 m apart and were 0.9 m out in the gap.

## Left out

The drop-side trailer by the barn, the strap lying on the sand by the Zetor, the red tractor behind her, the pots, ropes and buoys stacked beside her, the bags in the trailer, and the red slurry tanker the Ford is hitched to in one photograph.
