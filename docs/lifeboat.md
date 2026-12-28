# The St Mary's lifeboats

Two so far: the station's own boat, and the yellow prototype that turns up now and then ([below](#fast-afloat-boat-3)).

## The Whiteheads

17-11 *The Whiteheads* (ON 1229), a Severn class boat, 17.3 by 5.9 m. She came on station on 1 December 1997 and is drawn from the year 1998.
Asked for by Andy on 2026-12-28 from a photo of August 2015. The boat in that photo is **17-34 *Osier***, a relief boat standing in; the game has St Mary's own.

- Model: `tools/close/lifeboat.py` (Blender, with `kit.py` and `looks.py`; to bake: `SCANS=folder FONTS=folder python lifeboat.py lifeboat`, then `pictures.py` and `pack.mjs` with `SMALL=4096 PAINTED=1 LITE=40000`; for `mooring` `SMALL=1024 PAINTED=1 LITE=1500`). It makes two things, `lifeboat` and `mooring`.
- In the game: `src/scenery/lifeboat.js`. The full one is for machines with power to spare, close to; the light one, made from it, is for phones and for afar.

## Where she lies

Afloat, on the RNLI's mooring in St Mary's Pool, not on the slip: the station's boats have lain afloat since 1981, and Andy says the same (2026-12-28).
The buoy is where OpenStreetMap has it (49.9192493, -6.3146174; game x 408.1, z -1045.1), and OpenStreetMap's own point for the lifeboat is 16 m from it.
She lies head to wind with her stem 2.5 m short of the buoy, sheers slowly, and floats on the water under her: a plane fitted to five points, eased over half a second.
Launches that follow a race keep 42 m from the buoy. `test/lifeboat.test.js` checks that she has water at the lowest tide and that the Scillonians and the race courses pass clear.
Her shadow on herself is looked up where she was when the still shadow maps were last drawn, or she would be striped as she moves (`steady`).
Not done: she does not put to sea, and she lies to the wind only, not the tide.

## What she is taken from

| What | From |
|---|---|
| Which boat, her dates, size, draught (1.78 m) | Wikipedia, "St Mary's Lifeboat Station" and "Severn-class lifeboat"; the RNLI's page for St Mary's |
| Heights and lengths | a side elevation of the class (the-blueprints.com), 1500 pixels long |
| The hull's edge from above, the line of the bow, spray rails, draught marks, bollards | the RNLI's general arrangement of the class, drawing 1702/02/01A, sent by Andy on 2026-12-28. The heights and lengths from the older elevation are moved on to it by a smooth field through measured points (`WARP` and `fitted()`), and the house is 9 cm narrower each side than photos had suggested. Laid over it, side and plan, the model agrees to about 2 to 3 cm by eye, which is the width of a pixel on the copy we have. The fore rails follow photos of her instead |
| Paint and lettering | the RNLI's photo of April 2025 by Nicholas Leach; Flickr photos of her from 2011 to 2019 (49784707791 and 41805083910 are the best) |
| Deck, bridge, stern, boat deck | the same; sister boats on Flickr (Osier, 17-26 at Mallaig) and in a sale's photos of ON 1254 |
| Mooring buoy and bridles | Flickr 41805083910, May 2018 |

They were looked at only. None is in this repository or in the game.

## What is judged, not known

- Breadths below the deck: how the sides flare is from photos. The drawing gives only the deck's edge.
- The hull under water, her propellers and rudders: simple shapes from the side drawings. The water hides nearly all of it.
- Colours: by eye from the photos.
- Paint is as in 2025 in every year. Earlier photos differ in small ways (mast and panels).
- The clear screen round the upper steering position is left out.
- Straight on from ahead, and the top of the mast from above: no photo. In `photos-wanted.md` as L1.
- The buoy's size, about 2.5 m across, is judged against the boat; how far she lies from it, how she sheers, and the half second are guesses.

## Fast Afloat Boat 3

17-01 (ON 1179), the RNLI's prototype of the Severn class: launched on 3 February 1991, 17.0 by 5.5 m, later named *Maurice and Joyce Hardy*. Andy asked for her on 2026-12-28 as something to come across by luck.

- She is there on about one visit in five, in any year from 1991, for as long as the page stays open. `?fab3=1` always shows her, `?fab3=0` never.
- She lies where one of the St Mary's photographs shows her, west of the quay: stern at game x 438.6, z -1006.5, bow to the west. The photograph was lined up on the skyline of the Garrison and the quay's warehouses, to about 2 pixels, which places her to about 15 m. She keeps that heading whatever the wind, and only sheers a little. Her stern sits 20 cm deeper than the drawing has it, as it does in the photograph.
- Model: `tools/close/fab3.py`, baked and packed as the lifeboat is. In the game: `VISITORS` in `src/scenery/lifeboat.js`. Launches keep 30 m from her middle.

| What | From |
|---|---|
| Profile, heights, windows, mast, rails | the RNLI's livery drawing and profile drawing of her, sent by Andy |
| Plan of the deck's edge, fittings, stern, well, boat deck, upper steering position | two photographs of her at St Mary's, one from the quay above her stern; one of her at sea; two of her capsize trial |
| Colours: blue hull, red line, yellow house, no lettering | the St Mary's photographs. The drawing and the photograph at sea show her grey and with lettering, so she was repainted |
| Dates and size | RNLI journals 515 and 516 |

Judged: the breadth of the hull away from the stern and below the deck; everything under water; the starboard fore deck and the front windows' angle, seen only from afar; the RIB's cover. No written record of her visits to St Mary's was found, so the years are open: only that the photographs show her there.
