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

## Day, hour and tide

By Andy's choice the tide is the real one at St Mary's as you play, height and stream, and the menu can hold it at low, mid
or high water of a spring tide instead (`src/race/when.js`). "On the day" takes it from the race's own day and start time,
which the championship days do unless another is picked. The day and hour always set the sun. Left alone,
a race takes its sea's own day, moved to the same day of the week this year, so the evening race stays on a
Friday. The year of the gigs does not change it; a date picked with an older year does bring that year's tide. The championship days keep their real day, weather and tide.

- The tide is the sun and moon's, from the St Mary's gauge's constants (`scilly-map.md`), without the weather's share. The
  rise in mean sea level since the older gigs raced is left out.
- No race starts in the dark, nor with less than 0.75 m of tide over chart datum, about mean low water springs: the start
  waits for the flood, and a lower tide "now" is held there. About one low water in eight goes lower. The limit is the game's; I found no rule about it.
- The height and stream stay as they were at the start for the whole race.

## The stroke

From the Torridge Pilot Gig Club's [Best Practice Rowing Procedures](https://www.torridgepilotgig.club/wp-content/uploads/2023/03/BPRP-Rev-3-Team-corrections-10.03.23.pdf)
(2023), pages 9 to 20; the [Exmouth club's handbook](https://www.exmouthgigclub.com/manual/) agrees on the blade and the feather. One club's teaching, not
Scilly's own: I found nothing published by a Scilly club.

- The blade "should only just be covered", and stays at the same depth all through the drive, the hands level with the
  gunwale. It goes in and comes out quickly: its path is a rectangle, not an oval. A blade that goes in at the wrong angle dives.
- It is square in the drive, hooded about 10 degrees at the catch and as much the other way at the exit; feathered 30 to 45.
- Legs first, then the back, then the arms. Going forward, the hands go away before the body moves.
- It says to lean back to about 45 degrees. The game's crews go to 31, by eye.
- It wants the recovery to take twice as long as the drive. The game keeps the drive time the machine gives, so at racing
  rates it is less.

Each rower sets the blade to the water under it (`crew.js`). Before that the oars kept one angle to the boat, and a blade's
middle went up to 0.4 m down when she rolled or a wave rose; now it is within 0.17 m in the rough sea.

## Estimated, so far

- Where the St Agnes start line lies (from the 1.6 miles, the "over a mile", and its ends), and which part of it the game
  uses: the south.
- The finish buoy's place, 100 m off the quay head and square to the course.
- The start and finish off St Agnes, Higher Town and the Old Wreck buoy, and the way each longer course goes round the rocks.
  A test holds every course to at least half a metre of water
  at the lowest tide the game races on (below), across the width gigs use. The Morley Cup passes
  north-west of Crow Rock for that reason; which side crews really take I don't know.
- Berths 14 m apart, other lines at most 22 m. Buoy sizes, and the colour of the start buoys.
- Crews' kit, except: Dolphin's men in navy in 1994, and a crew in plain white with the cox in yellow oilskins in 1983
  (photographs, gigs thread).
- How crews pace a race and how much stronger one is than another (`src/race/field.js`).

Positions of rocks, buoys and quays: © OpenStreetMap contributors, ODbL.
