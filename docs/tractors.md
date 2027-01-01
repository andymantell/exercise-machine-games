# Tractors on St Martin's

Four tractors that worked for the campsite or stood by it, and their trailers. Models: `tools/close/tractor.py` (the Zetor), `ford.py` (the Ford and the mesh trailer), `bags.py`,
`fergie.py` (the dead grey Ferguson) `carts.py` (the teal and red trailers, and the long grass round them) and `dexta.py` (the Super Dexta, her bag trailer and its load); places: `PLACES` in `src/scenery/close.js`. The photographs they are read from are private and are not in the repository.

| Thing | Where | Which one, and how sure |
|---|---|---|
| `fergie` | half way down the campsite's path, in the grass by the hedge | A Ferguson of the TE20 family, grey, more rust than paint. Which of the family (TE, TEA, TED) can't be told from the photographs |
| `tealcart` | still hitched behind her | A home-made or farm-made box trailer, 2.93 m by 1.5 m, its tail open |
| `redcart` | beside the hedge further down, tail to the road | A small tipping trailer, make unknown |
| `zetor` | in front of the barn by the road, 49.966271, -6.295985 | An old Zetor, most likely a 3011 (1960 to 1967). The wheelbase read off three photographs rules out the 2011 but not the 4011; the height of the steering wheel and the tyre sizes favour the 3011. The plate on the bonnet can't be read |
| `ford` | the landward end of Lower Town Quay, facing up the slip | A Ford 1920 with a cab (the number is on the bonnet). Built from 1987, so the photo map leaves it out of older photos. In the game it is always there |
| `bagtrailer` | hitched to it | A galvanised box trailer with a mesh cage. The faded name on its side reads LIZARD TRAILERS, with a small creature at each end whose shape is judged |
| `dexta` | Higher Town Quay, heading for the campsite | A Fordson Super Dexta (the name is on the badge). TractorData gives the model as built from 1962 to 1964. The campsite used her in 2011 |
| `dextacart`, `dextabags` | hitched to her | A home-made or farm-made trailer of blue steel and white ply with galvanised rails, 2.50 m by 1.21 m, and the campers' bags in it with a bicycle on top |

## Sizes

Published sizes came first, then the photographs were solved together (camera places and the tractor's points at once) with the wheelbase held.

| | Zetor 3011 | Ford 1920 | Ferguson TE20 family | Fordson Super Dexta |
|---|---|---|---|---|
| Wheelbase | 1.92 m | 1.77 m | 1.78 m | 1.80 m or 1.87 m: the two sources differ |
| Length, published | 3.01 m | 3.21 m | 2.92 m, 1.32 m to the bonnet's height | 2.99 m or 3.01 m |
| Tyres, front and back | 6.00-16, 11-28 | 7-16, 13.6-24 | 4.00-19, 10-28 | 5.50-16 or 6.00-16, 12.4-28 |
| Source | [TractorData](https://www.tractordata.com/farm-tractors/001/7/4/1746-zetor-3011-dimensions.html), [Koneviesti](https://www.koneviesti.fi/en/konedata/traktorit/zetor-zts/zetor-2011-4045) | [TractorData](https://tractordata.com/farm-tractors/005/9/3/5932-ford-1920-dimensions.html) | [TractorData](https://www.tractordata.com/farm-tractors/005/0/4/5040-ferguson-tea-20-dimensions.html) | [TractorData](https://www.tractordata.com/farm-tractors/000/7/2/724-fordson-super-dexta-dimensions.html), [Koneviesti](https://www.koneviesti.fi/en/konedata/traktorit/ford/fordson-dexta) |

- The Ford's points come back to within a few pixels in all three photographs, about 1 to 3 cm.
- The trailer is measured from one photograph that shows it with the Ford: box 3.57 m by 1.28 m, solid to 1.42 m, cage to 2.67 m, good to about 5 cm.

- The lettering is traced: `1920` and `FORD` from the photograph of the Ford's left side, and the trailer's name, now read as LIZARD TRAILERS in plain serif capitals, from the one of its right side. To pack either again:
  (the Zetor's badge wants `KEEP=2.329,1.167,0,0.05,1,0.28,0` in front of both as well)
  `LETTERS=0.008 LITE=15900 SMALL=2048 PAINTED=1 node tools/close/pack.mjs FOLDER ford`, then `LETTERS=0.008 MOST=40000 OFF=0.0015 SIDE=2048 node tools/close/mid.mjs ford`, or the letters turn ragged and the bonnet's stripe smears in the lighter versions.

- The Ferguson was solved from two close photographs together, to 1 to 5 pixels, about 1 cm. A third, of her driving some years earlier, was not used for that and fits the result to a few pixels; it gave the
  hitch, the holes in the left mudguard, the front wheels and the narrower front tyres.
- The teal trailer is solved from the third and one of the path, with the tractor as the rule: about 3 cm. The photograph of its back shows the open tail and the bare grey insides.
- The red trailer is small in one photograph: about 1.35 m by 2 m, good to 15 cm.
- To pack them: `LETTERS=0.008 LITE=15900 SMALL=2048 PAINTED=1` and `mid.mjs` with `LETTERS=0.008 MOST=50000 OFF=0.0025 SIDE=2048` for `fergie`; `LITE=11900 SMALL=2048 PAINTED=1` and
  `MOST=36000 OFF=0.0015 SIDE=2048` for the trailers; `THIN=1 LITE=1000 SMALL=256 PAINTED=1` for `tussock`.

- The Super Dexta and her trailer are solved from one photograph of 2011, front and left side. The tyres' published sizes set the scale and the sea's horizon the level; of the two published wheelbases 1.87 m
  fitted. Her tyres come back to about 1 pixel (one edge to 4), her trailer to 1 to 6. The trailer's sizes hang on hers: good to about 5 cm.
- To pack them: `LETTERS=0.008 LITE=15900 SMALL=2048 PAINTED=1` (`LITE=11900` for `dextacart`, and `KEEP=2.145,1.18,0.17,0.034,1,0,0` for `dexta`, or her badge loses its S), then `mid.mjs` with `LETTERS=0.022 STONES=1 MOST=36000 SIDE=2048` and `OFF=` 0.0025 for `dexta`, 0.0015 for `dextacart`,
  0.002 for `dextabags`.

## Judged, not seen

- Super Dexta: her right side, her back, the seat, the dials and the underside, from photographs of others of the kind on TractorData; the gearbox and back axle are the Ferguson's castings (`fergie.py`), which are close but not hers.
  Her trailer: the right side is taken as the left; the drawbar, the floor and the hurdle's lower half are judged, and so are the bags that can't be seen from the front or the left.

- Ferguson: the left side of the engine and her underside, from others of the kind.
- Teal trailer: the hedge side (taken as the other) and part of the chassis. Red trailer: the front, the drawbar and the inside.
- Zetor: the underside, and the far side of the engine.
- Ford: the inside of the cab, the gearbox and front axle, and the right side of the bonnet behind the door post.
- Trailer: the front end, the floor and the drawbar. The left side is taken to match the right.

## Where they stand

- **Ferguson and teal trailer.** Beside the path as remembered and as in the photograph of it (P957), whose camera gives the place: about 10 m along the path, 1 m across. She did not drive any more, so grass comes up
  through and round them (`grown` in `close.js`, and `tussock`). Her frame lies about 1 degree nose down on level ground, as solved.
- **Red trailer.** From the same photograph, about 17 m further down.
- **Zetor.** On a point given on the map from memory (2026-12-29): in front of the barn where the campsite's owners kept other things. Which way she faces is judged. The building behind her is still drawn as an
  ordinary house. She was photographed another time in the gap in the dunes below the campsite, and first stood there in the game, then by the entrance.
- **Pots, rope and buoys.** In that gap, either side of the track, as in the photograph of her between them. OpenStreetMap has one vehicle track crossing the dunes to this beach, at the one clear
  notch in the laser survey. Their places come from the camera's place, solved from the tractor: good to about 0.3 m for the nearer stack, less for the far side. The pots are the Par Beach creel
  (`gear.py`) a quarter larger. New there: `hank` (rope hung in loops) and `portbuoy` (lettered SC, for Scilly; the numbers after it can't be read, so there are none).
- **Bags.** `bags.py`, a load of its own in the trailer. Those against its right side and back doors are read off the photograph; the left side is judged, from the same kinds and colours.
- **The sand in the gap** is a path of its own kind (`paths_traced.json`, kind 5): loose sand from bank to bank with no turf between the ruts. Marram is taller and greener, with straw among it, from the same photograph.
- **Super Dexta and trailer.** On the flat of Higher Town Quay, on its north side with Par Beach behind, as in the photograph. The spot is judged to a few metres, and by the day she stands there, further out or nearer the quay's root (`MOVES` in `close.js`). They stand to each other as photographed, the trailer a little askew.
- **Ford and trailer.** This is where the Ford used to be parked, as remembered. They stand at its landward end because the seaward end is narrow and covers at high water.

They have their ground written in (`y`, `rise`, `lean`), because the heights known when the game starts are 8 m apart and were 0.9 m out in the gap.

## Left out

The blue crate on the Ferguson's far side (it looked temporary), a strap across the teal trailer's back corner that was there when she drove and not later, the tents,
the drop-side trailer by the barn, the strap lying on the sand by the Zetor, the red tractor behind her, the rubber gloves on the Super Dexta's bonnet, the red
topmark post, the railing and the container behind her on the quay, and the red slurry tanker the Ford is hitched to in one photograph.
