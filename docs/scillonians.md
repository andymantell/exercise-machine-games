# The Scillonians

The ships that carry Scilly's passengers and freight from Penzance. Code: `src/boats/scillonians/`. Models:
`public/models/scillonians/`, built by the scripts in `tools/scillonians/` (Blender as a Python module: `pip install bpy`,
and `npm i -g gltfpack` to compress). No photograph or drawing is in the game; they were measured and put away.

| Ship | In the game | Size | Modelled from |
|---|---|---|---|
| Scillonian, Ailsa, Troon, yard no. 396 | 1926 to 1956 | 54.5 × 8.75 × 2.6 m | two photographs: a port bow view in [The Engineer, 1956](https://www.gracesguide.co.uk/SS_Scillonian), and J. Gibson's postcard no. 652 of her port side |
| Scillonian, Thornycroft, Woolston | 1956 to 1977 | 63.55 × 9.37 × 2.84 m | I. R. Stair's scale plan and article for Ship Plans, on [freeshipplans.com](https://freeshipplans.com), checked against [postcards](http://www.simplonpc.co.uk/IsleOfScillySC.html) |
| Scillonian III, Appledore yard no. 421 | 1977 to 2026 | 68 × 11.85 × 2.89 m | her 1977 general arrangement drawings and dated photographs, on [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Scillonian_III_(ship,_1977)) |
| Scillonian IV, Piriou, Vietnam | from 2027 | 74.85 × 12.8 × 3.0 m | the figures on the [Steamship Group's page](https://islesofscillysteamshipgroup.co.uk/new-vessels/scillonian-4/), and her published views and trials photographs by eye |

Scillonian III last left St Mary's on 8 November 2026. Scillonian IV is due in service in March 2027, so that date is still a plan.

## The first Scillonian (1926)

The photographs are black and white and there is no plan of her on line. In the postcard the horizon gives the height of the camera
and how much nearer her stern is than her bow, which puts her fittings in place along her length and gives their heights.

- Known: registered length 170.7 ft, beam 28.7 ft, 429 tons, 12 knots; one funnel, two masts, the long openings in her side.
- Estimated: the 2.5 m of counter behind her rudder post, her draught, her hull under water, her starboard side (made the same as her
  port side), the small fittings on deck, and the name on her stern.
- Colours are read from the grey tones and from the next ship's: white hull, buff funnel (dark on the film of the 1920s, pale on later
  film, as buff is), varnished bridge and masts. Her green boot topping is a guess. What she wore in the war is not known.

## The second Scillonian (1956)

Her colours are in Stair's article and on colour postcards: white with green boot topping, black rubbing strakes, pine decks, hatches light
grey with green covers, and buff funnel, masts, davits, ventilators and name. Some colour postcards have the islands' crest on her stem and
three blue streaks each side; the earlier ones do not. The cards are undated, so the game's change in 1965 is a guess. Her house flag
also carried the company's initials in red, too small to draw here. The underwater hull is from the plan's sections.

## Scillonian III's colours

The order is from [Wikipedia](https://en.wikipedia.org/wiki/RMV_Scillonian_III) and each has a photograph. The years marked ≈ are
"around 1990" and "the early 2000s" turned into numbers.

| Years | Colours |
|---|---|
| 1977 to ≈1989 | White, with buff funnel, crane, davits and masts. Orange dodgers on the bridge wings |
| ≈1990 to ≈1991 | Dark blue up to the upper deck; blue funnel with a white band and the house flag; blue crane and davits, white masts |
| ≈1992 to ≈1999 | White hull again, the blue funnel, crane and davits kept |
| ≈2000 to 2009 | Golden buff, with a black rim to the funnel and a large house flag on it, as on [17 May 2008](https://www.geograph.org.uk/photo/812175) |
| 2010 to 2026 | White funnel with a black top and the company's mark, and the mark on her side |

Guessed: her shape under water, the name on her stern, what cargo is on deck.

### Rust, runs and grime

`tools/scillonians/wear.py` draws a picture (`scillonian-iii-wear.webp`) that multiplies her white, red and green paint. Where the rust
is comes from photographs on Wikimedia Commons, chiefly three of July 2026: from both anchors to the waterline, down her stem, below the
mooring rollers, and under the two black strakes, thickest where the lower one ends. Thin runs under windows, grey rain streaks and
the marks on deck are drawn at random. Before 2010 she wears a lighter version: photographs of 1993 and 2002 show the same places, less of it.
It is drawn at about half the strength of the photographs, by choice. On a touch screen the picture is half the size. After changing a model or the picture, run `python3 wear.py` and `python3 scillonian_iii.py`.

The benches on the open decks are dark slats on white frames, from a photograph along the bridge deck.

## Coming in to St Mary's

`passage.js` holds her timetable. From the harbour authority's [passage plans](https://www.stmarys-harbour.co.uk/) and
[visitmyharbour](https://www.visitmyharbour.com/harbour/st-marys/):

- In by St Mary's Sound on 307° true, Mincarlo in line with Great Minalto.
- On to the harbour's leading lights in line, 097° true, between the Newman and Bacon Ledge buoys.
- 3 knots in the harbour. She turns to starboard into the Pool and lies starboard side to, bow in, at the outer end of the quay.
- She leaves stern first and turns in the water west of the lifeboat.

Judged: her speeds outside the harbour, the radius of each turn, how long each move takes, and how she rolls and pitches.

In a training row she comes in as you start, stays 20 minutes, and leaves once you are well up St Mary's Road. In a race she is
alongside. In life she has usually sailed by the time of an evening race. The race menu's "Scillonian" picks today's ship, which is the default, or any of the others, whatever the year raced; so does `?ship=` with her id, such as `scillonian-ii`. For testing: `?ship=arrive|sound|alongside|sail|off`
(or a ship's id), `?shipat=` seconds along, `?stay=` seconds at the quay.

The quay was extended by 25 m in 2015 (Maritime Journal, on Red7Marine's works). The berth here is on the quay as it is now, whatever the year.

Her bow lies 17 m from the root of the quay. Photographs put it there to within about 5 m, and the bed is deeper there than further in
(5.1 m below the game's zero against 4.4 m at 12 m). Scillonian III still touches by about 0.2 m at the lowest spring tides.

## Gry Maritha, the freight ship

37.6 m by 9.82 m, 590 tons, built by Moen Slip in Norway in 1981 and Scilly's freight ship from 1989 until
[Menawethan](https://islesofscillysteamshipgroup.co.uk/corporate/latest-news/menawethan-enters-service/) took over on 13 July 2026
([Wikipedia](https://en.wikipedia.org/wiki/Gry_Maritha)). Made by `tools/close/gry.py`, which says how: five photographs were solved together
for their cameras and some forty points of the ship. `python3 gry.py photos A` draws her from where a photograph was taken, to lay beside it;
that needs the solved cameras, which are not in the repository. The points fit to about 5 cm, and to about 10 cm at her stern, which is far off in all of them.

| Years | Colours |
|---|---|
| 1989 to ≈1999 (`gry.py old`) | Navy hull, white upperworks and crane, the company's name along the crane. Photographs of 1990 and 1993 |
| ≈2000 to 2026 | Blue hull, buff houses and crane, a lighter blue band round the wheelhouse. Photographs of 2009 to 2018. Drawn as in August 2015 |

Guessed: the year of the change, everything under water, the port side of her deck, and her cargo. Her name on the side was white in 2012 and yellow in 2015.

She lies at the same face of the quay as the Scillonian but bow out, port side to: so on [Geograph in 2009](https://www.geograph.org.uk/photo/1803266),
[2010](https://www.geograph.org.uk/photo/2174967), [2012](https://www.geograph.org.uk/photo/3241852) and [2018](https://www.geograph.org.uk/photo/6176504).
Her [November 2023](https://www.islesofscilly-travel.co.uk/gm-timetable-nov-2023) and March 2024 timetables bring her in on Monday, Wednesday and Friday evenings
and take her out about 09:30 the next day. So she is at the quay instead of the Scillonian from 19:00 on those days to 09:45 the next, and at any hour from
9 November to 14 March, when the Scillonian is laid up (`freightIsIn`). The winter part is judged: she keeps her timetable then too, but weather and tide move it about.
In a training row she leaves after 20 minutes, once you are clear, ahead and round the head of the quay. Her coming in is not drawn.
For testing: `?ship=gry-maritha`, with `?shipat=1200` to see her leave.

## Lyonesse Lady, the launch to the off islands

Built in 1991 by Lochabar Marine ([Wikipedia](https://en.wikipedia.org/wiki/Isles_of_Scilly_Steamship_Company)), she takes the freight on from St Mary's. Made by `tools/close/lyonesse.py` from
five photographs solved together ([August 2015](https://www.flickr.com/photos/traumahawk/20352370424/), [and on her mooring](https://www.flickr.com/photos/traumahawk/20978681301/),
Geograph [6285533](https://www.geograph.org.uk/photo/6285533) of October 2019, [3095438](https://www.geograph.org.uk/photo/3095438) of November 2011 and
[3145241](https://www.geograph.org.uk/photo/3145241) of September 2012): some forty points, mostly within 2 cm. `python3 lyonesse.py photos C` draws her from where a photograph was taken.
15.5 m by 5.3 m: the scale is the draught marks on her bow, and ship trackers have 16 m by 6 m in whole metres. She could be 3 % out.

| Years | Colours |
|---|---|
| 1991 to ≈2017 (`lyonesse.py teal`) | Teal, a white band over the red, yellow roof edge and letters. The paint is measured against the white beside it in both photographs of August 2015; in 2011 and 2012 it looks bluer. Before 2011 is a guess |
| ≈2018 on | Blue, red below, orange-red roof edge, white letters. Photograph of 2019 |

Guessed: the year of the change, what is under water, her deck, and the starboard side behind her wheelhouse. Her crane was teal in September 2012 and is drawn black throughout.

**Where she is** (`src/boats/lyonesse/`). She lies inside the root of St Mary's Quay, bow in, ahead of the Scillonian, as in November 2011. Her launch lists of
[June 2017](https://www.islesofscilly-travel.co.uk/wp-content/uploads/2017/06/Launch-list.-19.06.17.pdf) have her leave at 08:30 on some mornings for St Agnes (08:45) and Carn Near (09:20), and about 13:00
on every day but Sunday, first to St Agnes. So on Tuesday, Thursday and Saturday mornings and every afternoon but Sunday's she sails that round, by the hour of the row, unless the tide is under 0.6 m below its mean.
The way between the quays is found on the seabed by `tools/ferries/legs.mjs`. She stops for gigs, launches and the Scillonian.
Not drawn yet: the afternoon's calls at St Martin's and at New Grimsby or Bryher, where there is too little water on many tides; she goes to Carn Near then instead.
Guessed: which mornings, how she lies at Carn Near, how long she stops, and her moves close to a quay. For testing: `?lyonesse=08:40` puts her where she would be at that time, `?lyonesse=off` leaves her out.
