# The St Mary's lifeboats

All of them lie in the Pool together unless the race menu's "Lifeboats in the harbour" is set to "Today's", which leaves The Whiteheads. The race year has no say in it (Andy, 2026-12-29). With that switch and `?islands=1985` the year given chooses: the station's own boat from 1998 ([The Whiteheads](#the-whiteheads)), her forerunner from 1981 to 1997 ([Robert Edgar](#robert-edgar-the-arun)) with a relief boat that sometimes stands in for her, and the yellow prototype that turns up now and then ([Fast Afloat Boat 3](#fast-afloat-boat-3)). `?lifeboats=today` is the same switch. The yellow one keeps her chance of one visit in five either way.

Each boat has three models: the full one close to on a strong machine, the light one (about 40,000 triangles), and beyond 180 m one of 3,000 to 4,500 in `lifeboats-afar.glb`. Run `node tools/harbours/afar.mjs` after baking any of them again.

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
Not done: she lies to the wind only, not the tide.

## Shouts

Asked for by Andy on 2026-12-28: now and then the station's boat goes out on a shout. About one race or row in four has one (`?shout=1` always, `?shout=0` never), from 40 seconds to five minutes in.
`src/scenery/shout.js` is the voyage and `lifeboat.js` draws it; `test/shout.test.js` rows a race on every course against it.

- She drops back off her buoy, turns, goes through the Pool at 5 knots and then opens up: 25 knots for The Whiteheads, 18 for the Arun, their classes' top speeds. She goes out by Broad Sound, the North Channel or St Mary's Sound, and comes home some minutes later.
- Of the ways out that are deep enough, she takes the one that passes nearest to 85 m from the player, and none that would come within 70 m of a gig. If a gig, a launch or the Scillonian still gets in her way she eases down, and stops if she must.
- Under way she has two crew at the upper wheel, a flashing blue light and no mooring ropes, and lifts her bow. Her wake is the sea's own (`sea/wake.js`), worked out to higher speeds than before. Fast Afloat Boat 3 does not go: she was here on trial.

Judged by eye or guessed: how often, how long she is gone, her speed in the Pool, how fast she gathers way, her trim, the spray, the length of the white water, the crew's clothes and where the blue light is. In life she might well slow down to spare a fleet of gigs her wash; the gigs here do not feel it.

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

Judged: the breadth of the hull away from the stern and below the deck; everything under water; the starboard fore deck and the front windows' angle, seen only from afar; the RIB's cover. No written record of a visit to St Mary's was found, so the year of the photographs is a likelihood, not a fact.

Likely year: the summer of 1992, about July. She was handed over on 15 May 1991, with a grey hull (journal 516). She "completed a month-long circumnavigation of the mainland in mid-July" 1992 so that crews could try her (journal 521), with launches on passage on 25 June and 9 July (journal 522), and by that winter the trial yellow had been given up (journal 522). The relief Arun in the other photograph, 52-25, launched from St Mary's on service on 5 July (twice) and 29 July 1992 (journal 522) and on 3 August 1992 (journal 523). She was also there on 26 May 1990 (journal 513), before Fast Afloat Boat 3 existed. So that summer fits both boats, if both photographs are of one visit. Not every journal of those years could be read.

## Robert Edgar, the Arun

52-18 *Robert Edgar* (ON 1073), an Arun class boat, 15.85 by 5.1 m. She was handed over at St Mary's Quay on 15 September 1981 and was the station's boat until The Whiteheads came on 1 December 1997. The game shows her from 1981 to 1997.
Her sister 52-25 *A.J.R. & L.G. Uridge* (ON 1086) was in the relief fleet from 1983 to 1994, and a photograph shows her on the mooring at St Mary's. The game puts her in Robert Edgar's place on about one visit in five in those years; `?arun25=1` always, `?arun25=0` never.

- Where: stern at game x 499.9, z -918.9, bow to the west and a little south (`POOL` in `src/scenery/lifeboat.js`). The photograph gives where the camera stood in the boat's own frame, 63.4 m off her starboard side and 9.8 m astern of her stern, and its skyline gives where it stood on the map. Good to about 15 m. Seen from there at high water, the game and the photograph fall on each other, boat and shore. That Robert Edgar lay on the same mooring is assumed.
- Model: `tools/close/arun.py` (`NAME=arun25` for the relief boat), baked and packed as the lifeboat is.

| What | From |
|---|---|
| Lengths, heights, windows, numbers, rails | the St Mary's photograph of 52-25, solved for the camera, and a side elevation of 54-05; the two agree to about 5 cm where the boats are alike |
| Fittings, decks, bridge, stern | sale photographs of ON 1108; photographs of 54-03 on the National Historic Ships register; photographs of 52-02 |
| Names, numbers, dates | RNLI journals 451, 478 and 514; Wikipedia, "Arun-class lifeboat" and "St Mary's Lifeboat Station" |

Judged: breadths, and the hull under water; the port side forward and the fore deck, from sister boats; loose gear on deck; how often the relief boat was there. Her stern probably carried lettering; no photograph shows it, so there is none (L3 in `photos-wanted.md`). The RNLI's own drawings of the class (16M/8821/A, 16M/10689/A) exist but were not found online.

## The boats before 1981

They were kept in the boathouse at Carn Thomas and went down its slip, so they did not lie in the Pool. The game puts each on a berth there in her own years, so that she can be seen: two rows ahead of where the Arun lay later (`row` in `src/scenery/lifeboat.js`). The berths are ours, not history.
The older boats show when all of them are out, which is the menu's first choice. In the game only The Whiteheads goes on shouts now, as the station's boat of today; with `?islands=` the motor boats of that year go as the later boats do, at their own speeds, with no blue light; the crews of Elsie and Cunard wear dark oilskins.

### Cunard, 1930 to 1953

ON 728, a 45 ft 6 in Watson with a cabin, 13.87 by 3.81 m, two 40 hp engines, 8.5 knots. Model: `tools/close/cunard.py`.

| What | From |
|---|---|
| Hull, decks, cockpits, shelters, casing, funnel, every fitting's place | the general arrangement and eight cross sections of the class in *The Life-Boat*, March 1933, pp. 27 to 30. Sections were read every 10 cm of height, good to about 2 cm |
| Colours and materials | the builder's model of the class of about 1925 at Royal Museums Greenwich (SLR1459) |
| Name, emblem, white stanchions, mast lowered, three fenders over the side, the crew's dress | a photograph of her at sea off Scilly in the 1930s, Cornish Memory WAT_16_049 |

Judged: the name's letters and their colour, for the photograph is black and white; the lifebuoy; the propellers' shape; dials and small gear in the cockpit. The drawing is of the class, so her own changes in 23 years are not known.

### Elsie, 1919 to 1930

ON 648, a 45 ft Watson, 13.72 by 3.81 m, one 60 hp Tylor engine, about 8 knots. Model: `tools/close/elsie.py`. In 1930, the year she left, the game shows Cunard.

| What | From |
|---|---|
| Everything above the water, and colours | five photographs of a model of the class of about 1919, Royal Museums Greenwich (SLR1447), measured off its side view: good to about 5 cm along and 10 cm in height |
| Hull under water, breadth along her length | Cunard's sections: same designer, same breadth, 15 cm longer. No lines of her own type were found |

Judged: her name's place and letters, taken as Cunard's; the sails furled; the gear in the well. No photograph of Elsie herself was found.

### Guy and Clare Hunter, 1955 to 1981

ON 926, a 46 ft 9 in Watson, 14.25 by 3.89 m, 8 knots, steered from amidships. Model: `tools/close/guyclare.py`. She is drawn as she was in her later years on station: her wheel was open at first, and the class had wheelhouses put over it from 1960 and radar in the years after.

| What | From |
|---|---|
| Length, breadth, speed, the wheelhouse and radar, the exhaust that goes up the mast | Wikipedia, "46ft 9in Watson-class lifeboat" and "St Mary's Lifeboat Station" |
| Everything above the water | a photograph of her port side under way, after her service (boymatt.blogspot.com, and National Historic Ships 2258), measured against her length: good to 5 to 10 cm |
| Colours, name and emblem, bow fender, brass fairlead, boards, rudder | three photographs of her ashore, National Historic Ships 2258, and one of her bow in Penlee's boathouse, Cornish Memory CTR_11_035 |
| Hull under water | Cunard's sections, drawn out to her length and breadth: the same designers, a generation on. No lines of her type were found; Royal Museums Greenwich hold 135 plans (box JSWB0091), not online |

Judged: "ST. MARY'S" on her quarters (the photographs show Donaghadee, where she went later); white below the water, as ashore, because at St Mary's she was kept in the boathouse; the inside of the wheelhouse; the well aft; loose gear; the starboard side, taken as the port side's mirror.

### The four called Henry Dundas, 1874 to 1919

Boats under oars and sail, of one name; the first was paid for by a bequest of Mrs Dundas Drummond (*The Life-Boat*, vol. 10, no. 103). Model: `tools/close/dundas.py`, with `NAME=` for each.

| In the game | Boat | Hull and decks from |
|---|---|---|
| 1874 to 1889, `dundas74` | 37 by 9 ft, self-righting, Woolfe | *The Life-Boat*, April 1869, p. 67: profile, deck, body plan and midship section of the type |
| 1890, `dundas90` | ON 271, 42 by 11 ft, self-righting, Forrestt | *The Life-Boat*, August 1901, p. 244: the same four views of the type after 1887 |
| 1891 to 1898, `dundas91` | ON 313, 38 by 8 ft, self-righting, Woolfe | the same |
| 1899 to 1918, `dundas99` | ON 434, 38 ft by 9 ft 4 in, a Watson, Thames Ironworks | *The Life-Boat*, February 1902, p. 291: the same four views, and depths in the text for a boat of her very size |

The drawings are of each type, small in print, and good to about 5 cm; each hull is drawn out to her own length and breadth.

- Colours. 1874: the RNLI's own rule (*The Life-Boat*, vol. 5, no. 45, p. 145): white to the water-line and swept up at the ends, sky blue above, a vermilion wale, white inside. The later three: dark blue over white with a red wale, off a model of 1885 at Royal Museums Greenwich (rmgc-object-67123) and another with the Institution's badge at her bow (rmgc-object-68468). A distant photograph of the last boat, 20 September 1903 (rmgc-object-1098230), shows a dark hull.
- Fittings: the same models, and *Mariners Friend* of 1877 (rmgc-object-67044) for the masts lowered along the thwarts, as the 1874 boat has hers.
- The 1874 boat has ten oars, as *The Life-Boat* says of her (vol. 10, no. 103); Wikipedia says twelve.

Judged: when sky blue gave way to dark blue; the colour of the 1899 boat's big fender; names and their letters; the height of the masts and the sails furled on them; gear. They do not go on shouts, because nobody is modelled rowing them.
St Mary's first two lifeboats, of 1837 and 1840, had no names. No drawing of either has been looked for yet, so they are not in the game.
