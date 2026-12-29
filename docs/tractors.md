# Tractors on St Martin's

Two tractors that stood by the campsite, and the trailer that carried the campers' bags. Models: `tools/close/tractor.py` (the Zetor) and `tools/close/ford.py`
(the Ford and the trailer), `bags.py`; places: `PLACES` in `src/scenery/close.js`. The photographs they are read from are private and are not in the repository.

| Thing | Where | Which one, and how sure |
|---|---|---|
| `zetor` | by the road at the campsite's entrance, across the drive from its sign | An old Zetor, most likely a 3011 (1960 to 1967). The wheelbase read off three photographs rules out the 2011 but not the 4011; the height of the steering wheel and the tyre sizes favour the 3011. The plate on the bonnet can't be read |
| `ford` | the landward end of Lower Town Quay, facing up the slip | A Ford 1920 with a cab (the number is on the bonnet). Built from 1987, so it is not there in earlier years |
| `bagtrailer` | hitched to it | A galvanised box trailer with a mesh cage. The faded name on its side reads LIZARD TRAILERS, with a small creature at each end whose shape is judged |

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

- The lettering is traced: `1920` and `FORD` from the photograph of the Ford's left side, and the trailer's name, now read as LIZARD TRAILERS in plain serif capitals, from the one of its right side. To pack either again:
  (the Zetor's badge wants `KEEP=2.329,1.167,0,0.05,1,0.28,0` in front of both as well)
  `LETTERS=0.008 LITE=15900 SMALL=2048 PAINTED=1 node tools/close/pack.mjs FOLDER ford`, then `LETTERS=0.008 MOST=40000 OFF=0.0015 SIDE=2048 node tools/close/mid.mjs ford`, or the letters turn ragged and the bonnet's stripe smears in the lighter versions.

## Judged, not seen

- Zetor: the underside, and the far side of the engine.
- Ford: the inside of the cab, the gearbox and front axle, and the right side of the bonnet behind the door post.
- Trailer: the front end, the floor and the drawbar. The left side is taken to match the right.

## Where they stand

- **Zetor.** By the road at the entrance, on the other side of the drive from the campsite's sign, as remembered (2026-12-29). The exact spot is judged: the grass just past the end of the
  hedge on that side. She first stood nearer the drive, where the photographs of the entrance (P725, P726) have since shown a hedge. Which way she faced is judged too. She was photographed another time in the gap in the dunes below the campsite, and first stood there in the game.
- **Pots, rope and buoys.** In that gap, either side of the track, as in the photograph of her between them. OpenStreetMap has one vehicle track crossing the dunes to this beach, at the one clear
  notch in the laser survey. Their places come from the camera's place, solved from the tractor: good to about 0.3 m for the nearer stack, less for the far side. The pots are the Par Beach creel
  (`gear.py`) a quarter larger. New there: `hank` (rope hung in loops) and `portbuoy` (lettered SC, for Scilly; the numbers after it can't be read, so there are none).
- **Bags.** `bags.py`, a load of its own in the trailer. Those against its right side and back doors are read off the photograph; the left side is judged, from the same kinds and colours.
- **The sand in the gap** is a path of its own kind (`paths_traced.json`, kind 5): loose sand from bank to bank with no turf between the ruts. Marram is taller and greener, with straw among it, from the same photograph.
- **Ford and trailer.** This is where the Ford used to be parked, as remembered. They stand at its landward end because the seaward end is narrow and covers at high water.

They have their ground written in (`y`, `rise`, `lean`), because the heights known when the game starts are 8 m apart and were 0.9 m out in the gap.

## Left out

The drop-side trailer by the barn, the strap lying on the sand by the Zetor, the red tractor behind her, and the red slurry tanker the Ford is hitched to in one photograph.
