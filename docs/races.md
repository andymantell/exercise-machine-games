# The races: what is known, from where, and what is estimated

Researched 2026-12-27. Andy knows these waters better than any page here: Andy's word wins.

## The World Championship courses

| | St Agnes ("the long race") | Nut Rock |
|---|---|---|
| Length | 1.6 nautical miles, with a dog leg | 1.18 nautical miles, straight |
| Start | a line over a mile long, marked by 5 equally spaced tall buoys making 4 sections, section 1 at the St Agnes (south) end; laid so nobody has less far to row | between marker buoys, a berth each, up to 12 gigs |
| Signals | radio countdown, "get set", "go" | flag level while lining up; upright on "get set"; dropped on "go" |
| Finish | between the end of St Mary's Quay and a large orange buoy with chequers | the same |

Lengths: [Exmouth Gig Club's guide](https://www.exmouthgigclub.com/wp-content/uploads/2025/04/Scillies-Guide-2025-v4.pdf)
(Wikipedia gives 1.16 for Nut Rock). Starts: [WPGC start instructions](https://www.wpgc.uk/start-instructions.html) and
[section positions](https://www.wpgc.uk/section-positions.html). Rules, including keeping outside the yellow buoys along
the St Mary's shore: [WPGC race rules](https://www.wpgc.uk/race-rules.html).

**What a cox steers by**, from GigRower's [Preparing to cox at WPGC 2024](https://www.gigrower.co.uk/2024/04/30/preparing-to-cox-at-wpgc-2024/):

- From St Agnes: the Bartholomew buoy and pole, then the Steval, on strokeside; Samson on bowside; along the shore under
  the Garrison towards the Newman, outside a buoy there; then the harbour opens and the line is ahead.
- From Nut Rock: halfway, St Martin's Daymark lines up with Crow Rock. "The marks" are about 2 minutes, or 60 strokes, from
  the finish: on bowside a white square on Taylor's Island with a white diamond below the golf club; on strokeside
  Bishop Rock lighthouse with the second Haycock.

**The check.** With the start laid off Nut Rock at the published distance and the finish at the quay head, the line
from the Daymark through Crow Rock crosses the course 0.52 of the way down. `test/race.test.js` keeps that true.

**Sides.** St Mary's is on strokeside coming from St Agnes, so in gigs strokeside is starboard. Photographs of Dolphin,
Shah and Alfie Jenkins agree (gigs thread): oars 2, 4 and 6 to starboard, 1, 3 and 5 to port.

## The islands' own races

Women race on Wednesday evenings and men on Fridays, May to September
([Tresco](https://www.tresco.co.uk/enjoying/events/gig-racing-spectator-boats)), usually eight or nine gigs
([Scilly Archive](http://www.scillyarchive.com/page/pilot_gigs.html)). In a **swap race**, crews change gigs, to part the best
crew from the best gig; these run from Nut Rock. **Triangle** races start and finish in the harbour.

The [St Mary's club's 2009 fixtures and results](https://scillygigs.blogspot.com/2009/) name the trophies and courses:

| Race | Course | In the game |
|---|---|---|
| Swap races; Broken Paddle | Nut Rock to St Mary's | Nut Rock |
| Dustcart Trophy; Zimber Cup | St Agnes to St Mary's | St Agnes |
| Turks Head Trophy | St Mary's to St Agnes | Turks Head |
| Old Wreck race (Round Table Trophy) | Old Wreck buoy to St Mary's | Old Wreck |
| Morley Cup | Higher Town to St Mary's ([still raced in 2026](https://hellbay.co.uk/event/watch-a-gig-race/)) | Morley Cup |
| John Jenkins Trophy; Simpson Trophy | St Mary's to Tresco; Tresco to St Mary's | not yet |
| Americas Cup; Carnweathers Shield | Guthers to Lower Town | not yet |
| Silver Teapot | Long Crow to Tresco | not yet |
| Jubilee Cup | Nut Rock to New Grimsby | not yet |
| Rose Bowl, Island Hotel, Scillonian Club, Yacht Club | Triangle | not yet: its marks are not published anywhere I found |

## History

- Racing between Scilly and Newquay grew up in the early 1960s; Bonnet came back to the islands in 1963
  ([The Pilot](https://www.pilotmag.co.uk/pilot-gigs-of-cornwall-and-the-scilly-isles/),
  [St Mary's Gig Club](https://stmarysgigclub.com/our-gigs/)). The year slider starts at 1963 for that reason.
- The World Championships began in 1990. **The game lets any year race any course.** I found nothing on which courses the
  Friday races used in the 1960s to 1980s. Alf Jenkins's *Gigs and Cutters of the Isles of Scilly* (1975) may say.

## Speed

Racing crews rate about 40, and good crews sustain about 7 knots (The Pilot, above). GigRower timed Falmouth's Arwenack
at 44 in the [2025 final](https://www.gigrower.co.uk/2025/06/02/wpgc2025-round-up/). No race times are published that I could
find. So the hull's resistance is set from the 7 knots, and the watts that go with it are estimated: about 275 W a rower
for 7 knots, 200 W for 6.2.

## Estimated, so far

- Where the St Agnes start line lies (from the 1.6 miles, the "over a mile", and its ends), and which part of it the game
  uses: the south.
- The finish buoy's place, 100 m off the quay head and square to the course.
- The start and finish off St Agnes, Higher Town and the Old Wreck buoy, and the way each longer course goes round the rocks.
  A test holds every course to at least half a metre of water at mean low water springs, across the width gigs use; the
  seabed it reads is surveyed at 2 m along every course but not everywhere (`scilly-map.md`). The Morley Cup starts south
  of the sand spit off Higher Town and clears the ledge south-east of Guther's for the same reason. The Morley Cup passes
  north-west of Crow Rock for that reason; which side crews really take I don't know.
- Berths 14 m apart, other lines at most 22 m. Buoy sizes, and the colour of the start buoys.
- Crews' kit, except: Dolphin's men in navy in 1994, and a crew in plain white with the cox in yellow oilskins in 1983
  (photographs, gigs thread).
- How crews pace a race and how much stronger one is than another (`src/race/field.js`).

Positions of rocks, buoys and quays: © OpenStreetMap contributors, ODbL.
