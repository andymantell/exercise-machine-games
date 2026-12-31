# The sea: how it works and where its numbers come from

Owned by the sea thread. The contract with boats and scenery is in [conventions.md](conventions.md) "The sea".

## The parts

| File | What |
|---|---|
| `spectrum.js` | dispersion, JONSWAP spectra, wind-sea growth, swell split into separate waves |
| `field.js` | how the open sea's waves reach each place: swell over the seabed, wind sea by fetch |
| `waves.js` | the surface as a sum of 72 waves, sampled on the CPU at any point and time |
| `gpu.js` | the same 72 waves summed on the graphics card in four nested windows; slopes, foam, ripples |
| `near.js`, `long.js` | on trial: the water close to the eye solved as it goes, instead of added up |
| `surface.js`, `wash.js` | the water's look; white water on the rocks |
| `sky.js`, `sun.js` | sun position for the date, air, clouds, fog, and the scene's lights taken from them |
| `heavens.js`, `night.js`, `sky-map.js` | where the moon, planets and stars are; how they are drawn; the sky's map as shaders read it |
| `streaks.js` | the streaks of light that lamps lay on the water at night |
| `hull.js` | what the water does to a hull |
| `kelvin.js`, `wake.js` | wakes from ship-wave theory, laid along each boat's track; oars' puddles |
| `spray.js` | drops off blades and bows, seas bursting on the rocks, spindrift |
| `burst.js` | the big bursts on the rocks, for machines with graphics to spare (`mid` and `high`) |
| `crest.js` | the heaps of foam tumbling on breaking waves in a blow (`mid` and `high`) |
| `beach.js` | the small waves that run up beaches and slide back, at every level of detail |
| `stream.js` | the tidal stream among the islands |
| `conditions.js` | the presets, and any sea as a word for a web address (`?sea=as:...`) |
| `live.js` | the weather and sea off Scilly now, from the Met Office |

One sea, two readers: the boats and the picture add up the same waves from the same tables, so a boat rides the wave
you see. There is no tiling patch of sea; only ripples under 1.5 m repeat (a 6 m patch, laid twice at an angle).

**Swell** (16 waves) is marched over the seabed with a parabolic mild-slope model, the method of REF/DIF 1 (Kirby and
Dalrymple 1983): it slows and bends in the shallows, spreads into the lee of islands, steepens and breaks. This takes
one or two seconds in workers when the conditions change.
**Steep rock throws swell back** (`coastMap` and `rebound` in `field.js`): against a cliff in deep water the sea stands up to 1.7
times as high as in the open, and a beach gives almost nothing back. The share is a tenth of the square of the surf similarity
number (Battjes 1974), held under 0.7 for broken rock.
**Wind sea** (56 waves in 8 directions) grows with the fetch, the open water upwind, by JONSWAP's laws (Hasselmann et
al. 1973), taking each direction's energy from the fetch that way (Seymour 1977). So the lee of an island is calm.

Stated approximations are at the top of each file. The main ones: a reflection is reckoned with only near the
rock it comes off, as if that rock ran straight, and wind waves have none; short waves do
not bend over the bed; the tide's height and stream do not change during a race (they do in the tide scene, below); surf is where linear waves reach breaking height, not a
simulation of a breaker.

**From high up** (`high.js`) the near plane goes out and the haze thins with the eye's height, or sea and seabed show as streaks. The bent ray below is only
followed from under 16 m, and fades to the straight look between 55 and 90 m: a hard change there drew a line across the sea on one machine.

**Looking into the water** within 90 m, the bent ray is followed through the picture's depth (`surface.js`). It never runs
flatter than 41 degrees, so from a boat only a narrow strip of a hull shows below her waterline.

**White water on the shore** is drawn, not solved, but it keeps time with the waves you see. `shoreField` in `field.js` says how
white each stretch of edge is, from the waves arriving within 45 m, which way the open water lies, and finds rocks smaller
than its 15 m cells. From it come, their sizes set by eye unless said:
- a band of foam that breaks in patches, here and then there, strongest as crests come in (`gpu.js`);
- foam that lasts longer near the rocks, and drifts off them with the stream and 2% of the wind;
- long thin lines of foam out to a few hundred metres, going with the drift: a pattern, not solved from where the streams meet;
- a swash line that fits every boulder, from the depth under each pixel (`surface.js`);
- white water run up the rocks and draining back, with a dark wet band above it (`wash.js`). The graphics card keeps a map of how
  high the water has got at each stretch of shore: up with each crest that arrives, down again under its own weight;
- bursts (`spray.js`): when a crest reaches a steep rock, water is thrown as high as Hunt's (1959) run-up rule gives for that
  wave and slope, times how well that spot throws it (fixed for each spot) and some luck for each wave, 38 m at most.
  Each puff is thrown once and then falls and blows downwind by itself on the graphics card.
- on `mid` and `high` any burst over 3 m is a cloud of 4000 or 12,000 lumps (`burst.js`): heavy water, fingers of drops and mist, placed by the
  graphics card from when the burst began, so the processor only writes a line in a table. It slides over the rock it lands on (a 32 x 32
  map of the land under each burst), is shaded by the water between it and the sun (drawn first from the sun, in four layers of depth) and is
  added up in a picture of its own. 48 at once; the largest and nearest win. What it looks like is by eye, against gale photographs taken from
  Tresco's north shore. Cameras for those, with `tools` stills at 3:2: eye -1488.9,13.55,-6561 to -1407.42,13.5,-6618.97 at 3.47 degrees
  (Round Island) and -1531,14.5,-6540.4 to -1464,13.8,-6614.6 at 4.11 (Men-a-vaur). On an RTX 5090 at 4K the bursts took about 1 ms where they filled the view (2026-12-29).
- breaking crests (`crest.js`), on `mid` and `high` in a blow or a big swell: `gpu.js` marks where a crest is breaking now, and lumps of foam on
  a grid that travels with the waves heap up there, roll and sink back. They share the bursts' picture. Heights and shapes are by eye.
- colour: waves over 1.5 m stir up the bed, and by 5 m the water is dark green and hides the sand. How much, by eye, from the same photographs.
- beaches (`beach.js`): where the shore rises more gently than about 1 in 3, and within about 110 m of the eye, the sum of waves gives
  way at the water's edge to one wave after another. Each arrives when its crest has had time to run in over the slope, is no higher than
  the depth allows, and runs up by Stockdon and others' (2006) rule, 0.35 x slope x root(wave height x deep-water length). The sheet's
  shape, its thick edge, its lace of foam and how one wave differs from the next are by eye, set against two photographs of a shingle cove.
  Foam close to the eye (`froth` in `surface.js`) is a layer up to 5 cm thick lying on the water: the look goes in through its top and meets
  its side, it is made of bubbles, it shades the water beside it, and on a beach it goes up and down with the sheet.
  How high the waves are is the most `waves.js` has within about 150 m, so a sheltered beach stays quieter than an open one, and a rougher day
  brings higher waves, further up, with more foam left behind. Campsite beach, tide 0.85 m: about 0.2 m in the light breeze, 0.4 m in rough, 0.5 m in the gale.
  It is for the eye only: boats still ride `waves.js`. Not modelled: water parting round single boulders, or stones rolling.

**Spindrift** blows off breaking crests from about 9 m/s of wind.

**Whitecaps** start where the waves crowd together, set so that half of the cover Monahan and O'Muircheartaigh give for the wind
is breaking afresh. Each falls in a couple of seconds and leaves a thinning lace for several more. From about 11 m/s of wind old foam is
also drawn into streaks along it, as the Beaufort scale describes for force 7. How the lace and streaks look is by eye.

**The water's colour.** Sentinel-2's clear summer passes over water deeper than 30 m off Scilly, less the glint that infrared
sees, give the sea a reflectance of about 0.0016 red, 0.008 green and 0.012 blue (middle of four passes, between which green
runs 0.004 to 0.011). The game keeps that balance of green and blue, but gives back about four times as much green and blue light, and three times as much red: with the screen's exposure the
true amount reads as black beside photographs. That is a choice by eye. Sand fades
with depth in the same pictures by about a fifth a metre, there and back; the game's water is a little clearer, about a seventh.

**The seabed's colour** below low water is the satellite's share of sand and weed as a smooth picture (`seabed.webp`), broken into
clumps close to (`src/scenery/ground.js`).

**Shadows of the islands** fall on the water from the two maps in `src/app/shade.js`. Boats' shadows do not yet.

## How finely it is drawn

`DETAIL` in `index.js`, chosen by the name of the graphics card; `?water=low`, `mid` or `high` overrides it.

### Edges against the water

The water reads the solid world's picture to see through itself, so that has to be finished first. Laying the water over it on the canvas
then decides whole pixels at a time, which undid the smoothing of every edge with sea behind it, and broke thin oars and ropes into dashes.
So the water is drawn back into the same many-sampled picture (4 samples a pixel), each sample against its own depth, and the whole then goes to
the canvas. Spray still goes on last. Phones keep the plain way, as going back to a picture costs them much memory traffic (not measured on one).
`?edges=plain` or `smooth` overrides it, for comparing. The leaves' and bracken's cut-out edges are not smoothed by this.

| | low (phones, no graphics card) | mid | high (strong cards) |
|---|---|---|---|
| cells across each window of waves | 256 | 256 | 512 |
| mesh, rings by spokes | 224 x 192 | 320 x 288 | 640 x 576 |
| wave slopes read smoothly, long reflections, blurred by ripples | no | yes | yes |
| sky picture | 2048 | 3072 | 4096 |
| puffs of spray at once, and how far off rocks throw them | 2500, 700 m | 6000, 1200 m | 14000, 2200 m |

## Solved water round the eye (on trial)

Off unless asked for: key **L** in the game, or `?near` (`?near=512,1` for 512 cells across of 1 m). Meant for strong graphics cards.

`near.js` solves the shallow water equations on 1024 x 1024 cells of 50 cm round the eye, over the ground's own heights, so waves run
up the rocks that are there, fill gullies, pour over ledges and meet the backwash. How it joins the rest:

- **The same waves drive it.** The long ones (over about 60 m, `long.js`) are added up on a coarse map each frame. Away from the
  shore, and along the square's edge, the solved water is held to them. Within about 45 m of a shore it is free, and in between it
  is eased from one to the other, so what the rocks throw back dies away instead of bouncing off an edge.
- **Short waves are laid on top**, as everywhere else, since these equations would run them too fast in deep water.
- **Nothing is seen starting.** Water new to the square is given 5 s out of sight and then faded in over 8 s, and not
  within 50 m of the square's edge. Measured in a gale: at 4 m/s the share of solved water at any one spot changes by at most
  0.035 in a tenth of a second. Flying at 40 m/s it does not show at all until the eye slows down.
- **Boats ride it.** A coarser copy (256 x 256) is read back each frame, a frame or two late, and carried forward by how fast it was rising.
  The rocks' bursts are set off by it too.

Approximations: no overturning crests, and no water in the air but what `spray.js` throws; depth is cut off at 16 m; the tidal stream
does not push it; boats do not push it; boulders set on the land as props are not in it. Foam is by eye.
In the cloud there is no graphics card, so it has been looked at on small squares (256 cells) only.

## Live from the Met Office

"Live now" on the menu is what the Met Office's models have for this hour. `live.js` reads it straight from their open data on
Amazon's servers, which needs no key and which any web page may read. It takes about 3 seconds and 3.5 MB, because only the
blocks that hold Scilly are fetched out of files for the whole country.

| What | From | How often |
|---|---|---|
| swell in up to two trains (height, period, direction, spread), wind sea | north-west European shelf wave model, WAVEWATCH III, 1.5 km | every 6 hours, an hour at a time |
| wind, cloud, visibility, rain | UKV weather model, 2 km | every hour |
| the height measured at sea, shown on the menu and not used in the model | Seven Stones light vessel | every hour |

The open sea is read at one point 22 km out on the bearing the waves come from, so that the islands' own shelter is not counted
twice: the Met Office has their lee as well, but on a grid too coarse for the channels. The game's own model brings it in from there.

The newest run is tried first and older ones if it is not out yet, so the browser logs a few "not found"s: they are expected. If
the Met Office cannot be read the menu says so and the sea is the light breeze. After dark the sea is as it is now, and the
light is the last of the day's. `?go` skips it unless `sea=live` is there too. Sources:
<https://registry.opendata.aws/met-office-nws-wave/> and the others in [assets.md](assets.md).

## Checked against the buoy

The St Mary's Sound wave buoy (49.892 N 6.311 W, 53 m) has reported every half hour since 2014. Three years of it
(30 December 2023 to 27 December 2026, 52,455 readings, not quality controlled): median Hs 1.05 m, 10 % under 0.47 m,
10 % over 2.37 m. In May the median is 0.68 m and in July 0.55 m. Half of all peak directions lie from 180 to 270 degrees.

The model, given the open sea's wind and swell at nine times on the last three Championship weekends (Open-Meteo's
archive, 49.85 N 6.70 W), against the buoy. This is the game's own map and settings (`node tools/sea/buoy.mjs`), with
the 2 m seabed surveys in it.

| Time (UTC) | Open-sea swell | Model Hs at the buoy | Buoy Hs |
|---|---|---|---|
| 3 May 2024 14:00 | 1.0 m from 265 | 0.53 | 0.54 |
| 4 May 2024 14:00 | 1.0 m from 217 | 0.96 | 1.30 |
| 4 May 2024 18:00 | 1.7 m from 191 | 1.72 | 1.95 |
| 5 May 2024 14:00 | 1.8 m from 207 | 1.93 | 1.78 |
| 2 May 2025 10:00 | 1.7 m from 296 | 0.40 | 0.82 |
| 3 May 2025 14:00 | 0.8 m from 289, 9 m/s northerly | 0.81 | 0.89 |
| 4 May 2025 10:00 | 0.9 m from 43, 8 m/s easterly | 0.78 | 1.51 |
| 1 May 2026 14:00 | 1.1 m from 289 | 0.44 | 0.52 |
| 3 May 2026 14:00 | 1.1 m from 293 | 0.33 | 0.40 |

The swell's spread, 35 degrees, was chosen by looking at an earlier run of this table (25, 32 and 38 were tried), so it is a fit as well as a
check. It is low in most rows and badly low in two. Likely but unconfirmed reasons: on 4 May 2025 the point the open
sea was read from is itself in the islands' lee; on 2 May 2025 the buoy's peak came from 207 degrees, so it was seeing
a sea that the archive's single swell train leaves out.

**With the Met Office's own open sea**, which is what the live sea uses: 31 days through 2026 at 14:00 (`tools/sea/days-2026.json`,
and the same script), 30 of them with a buoy reading, from 0.3 to 5.2 m. The game's heights at the buoy average 14 % too high,
the Met Office's 20 %; the scatter is the same (0.29 in the logarithm). The game is within 35 % on 20 days of 30, the Met
Office on 17. So the live sea is about as good in St Mary's Sound as the forecast it starts from, no better. The game is lower
than the Met Office's grid in the lee of the islands and behind reefs, by a quarter on average. There is no measurement there
to say which is right.

## The tidal stream

`stream.js` solves how the tide finds its way between the islands: depth-averaged flow over the game's own seabed, pushed
by the sea's slope, held back by the bed, filling and emptying the flats. Its only inputs are the open sea's stream and
the rise and fall, so the published streams between the islands are a check, not a fit. It takes under a second in a worker
when the conditions change. The stream carries boats, foam, ripples and wakes, and wind waves that run against it
grow steeper (up to 1.8 times taller; by the wave-action rule of Longuet-Higgins and Stewart 1961).

At springs, times on high water at Devonport (`node tools/sea/stream.mjs` prints the whole tide):

| Place | Published | Model |
|---|---|---|
| St Mary's Sound | NW from +0230, SE from -0400, nearly 2 kn | NW from about +0235, SE from -0335, 2.6 kn |
| North of Round Island | E from -0530, W from +0030, 2.5 kn | E from about -0400, W from +0215, 1.6 kn |
| Bryher to Samson | E from +0500, W from +0100 | E from about +0600, W from 0000, 0.7 kn |
| Crow Sound | rarely over 1 kn; NW from +0440 | 0.7 kn; NW from about +0220 |
| North West Passage | SE from -0415, 1.5 kn; NW from +0115, 2 kn | SE from about -0150, NW from +0420, 0.7 kn |
| West of Annet | clockwise, E -0200, W +0300, 1.5 kn | clockwise, E about -0230, W +0340, 1.0 kn |
| Off Pednathise Head | NE from -0430, 1.8 kn; SW from +0130, 2.5 kn | NE from about -0400, SW from +0215, about 1.3 kn |
| Off Watermill Cove | about 0.9 kn, NW and SE | 0.3 kn |

So St Mary's Sound is right to about half an hour, and most other places turn within an hour or two; the outer passages
run at half to two thirds of the published rates, and the North West Passage turns two to three hours late. The likely
cause is that the open sea is given one stream all round, where the Directions have it stronger east of the islands.
No eddies or races form behind headlands.

Sources: the 1947 Admiralty Sailing Directions as given by Visit My Harbour (open sea, Round Island, Annet, Pednathise,
Bryher), <https://www.visitmyharbour.com/articles/3179/hourly-tidal-streams-west-country-falmouth-to-padstow-np255>, and
eOceanic's pilotage notes (St Mary's Sound, Crow Sound, Watermill Cove, North West Passage), <https://eoceanic.com>.

The tide on each preset's day comes from `src/scilly/tide.js`, the St Mary's gauge's own constants (docs/scilly-map.md).

## Hulls

Strip theory, listed at the top of `hull.js`. A gig is fitted to about 320 N at 7 knots, an estimate from the race
thread built on a published 7 knots for good crews; no measured gig resistance was found. Her wake's height comes
from the wave-making part of that resistance, about 8 cm at 7 knots. Metacentric heights and roll
damping are estimates. `test/sea.test.js` holds the checks.

The lid that keeps the sea out of an open boat (`watermask`, conventions.md "Boats") is drawn between the solid world and
the water, and left out of the picture the water refracts.

## Sources

- Wave buoy: National Network of Regional Coastal Monitoring Programmes, <https://coastalmonitoring.org/realtimedata/?chart=113>
- Wind, swell and wind sea on past days: Open-Meteo historical forecast and marine APIs, <https://open-meteo.com>
- Tide at St Mary's (metres above chart datum): MHWS 5.7, MHWN 4.3, mean 2.91, MLWN 2.0, MLWS 0.7 (eOceanic)
- Streams: 1.5 to 2 knots at springs in the North West Passage, seldom over 1 knot inside the islands (eOceanic). Not in
  the game yet.
- Live sea and weather: the Met Office, CC BY-SA 4.0. Run-up: Hunt 1959. Reflection: Battjes 1974.
- Whitecaps: Monahan and O'Muircheartaigh 1980. Slopes and glitter: Cox and Munk 1954. Air: Bruneton and Neyret 2008,
  Hillaire 2020. Water colour: Copernicus Sentinel-2 (contains modified Copernicus Sentinel data).

## Clouds and the low sun

`src/sea/clouds.js` walks a ray through a layer of 3D noise (made by the graphics card at the start) from 650 m up, with the sun's light worked out through the cloud between. `sky.js` paints the
result into its map, for the water, the lights, and the background on phones and lesser machines. On the best machines (`DETAIL.high`) the clouds are walked again for every pixel of the view, at half
its size, and bettered from frame to frame; `?clouds=map` turns that off, to compare. How much sun gets through to each place in the air is kept as a volume of its own (`Light`), a layer a frame,
for the shafts. The share of the sky hidden comes out within a few hundredths of the `cloud` asked for (measured from 0.1 to 1).

When the sun is lower than 16 degrees (`uLow`) more things change, all judged by eye against six photographs of sunrise at Old Grimsby: the exposure follows how bright the sky looked at is (`meter()`),
shade is opened a little to make up for it, the band over the horizon is made more orange, distant cloud thins so that it does not hide the sun, and the sun's path on the water is eased off
(`surface.js`). In a gale with much cloud a dark bank stands low across the sky from the sun.

## Haze and exposure

Things seen through d metres of air keep exp(-3.912 d / visibility) of their light (Koschmieder), on land and sea alike (`src/app/air.js`, which changes three.js's own fog). The air
glows towards the sun: the sky just above the horizon is split into an even part and a part that follows how haze throws light forward. The picture's exposure opens as the light falls,
to 2.4 times at most (`light()` in `sky.js`); how far is judged by eye.

Fair weather has 55 km of visibility. That is the middle of 79 dated Flickr photographs of the islands lined up with the land (2026-12-29): the darkest things in each were read in steps of
distance, from the laser survey, against the sky just above the horizon. Half of the photographs lie between 35 and 117 km. They were taken on days people like to photograph, and some were edited
for contrast. The rough sea's 28 km and the gale's 22 km are guesses.

## Night

`heavens.js` puts the moon (Astronomical Almanac's short formulae, about 0.3 of a degree), four planets (the Jet Propulsion Laboratory's approximate elements) and the stars where they are over
Scilly at the date and hour. `test/night.test.js` checks it by the eclipse of 12 August 2026, a full moon and the Pole Star. The 8,404 stars are the Bright Star Catalogue's, each with its own
brightness and colour; the Milky Way and the moon's face are NASA's pictures. `tools/sea/night.py` makes `public/sky/` from them ([assets.md](assets.md)).

- **One key light.** With the sun lower than 5 degrees under the horizon, `uSunDir` and `uSunColor` are the moon's, so its shadows, its path on the sea and the light in the clouds come by the sun's own code.
- **How bright.** Real light falls about 400,000 times from noon to a moonlit night. What is drawn is what eyes used to the dark would make of it, **judged by eye**: moonlight at a share of its
  true strength (`MOON_E`), a sky that is never quite black (`DARK`), and colours that fade towards a bluish grey, as they do in the dark, except where a lamp falls (`src/app/lamps.js`).
- **Lamps.** Windows are in [scenery.md](scenery.md). `streaks.js` draws each light as a strip on the water from under the eye to under the lamp, by the same sum as the sun's glitter, into a picture
  of its own; the water reads that off the slope of its ripples. The lights shine far stronger there beside the moon than their panes are drawn, and still weaker than real ones (`GAIN`, by eye).
  A light hidden from the eye is taken as hidden from the water before it as well. Off the screen it is taken as in plain sight.
- **Left out:** beams sweeping from the lighthouses (they flash by their charted rhythms), street lamps (none are mapped yet), lights on boats, haze lit up by the town, and the bending of light by the air near the horizon.
- The live sea still keeps the day's last light after dark (`live.js`). Not timed yet on a real graphics card.

## The tide on the move

The fly-around tide scene (`src/explore/scenes.js`) takes the sea from the lowest to the highest the St Mary's gauge has recorded: 3.31 m below mean
sea level (20 March 2007, 11:45 GMT) to 3.25 m above (30 March 2006, 05:15 GMT). The readings are the British Oceanographic Data Centre's, by way of
[GESLA](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_gesla.html). The gauge's record starts in 1968 with a gap from about 1989 to 1994;
a reading 4 cm higher on 3 February 2014 is in a stretch the Centre marks as suspect, so it is not used.

`src/sea/tides.js` solves the swell, the wind sea's fetch, the stream, the surf and the rocks that throw spray for eight heights up the range (five on a
phone), in workers, each about 6 s of one core. The sea is then read from the two heights either side of the water, on the graphics card and on the processor alike,
so boats ride what is drawn. The six hours of the flood play in a minute, but waves and stream run at their own speed.

- The level is the same everywhere, so low ground behind a bank or dune floods as if the sea could reach it. Weather's part in the two records (a surge, a high barometer) is in the levels, not in the sky.
- The Scillonian and Lyonesse Lady are left out of the scene: there is too little water at the quay for them at the bottom of it.
- A few boats drawn up on the beaches and the campsite's bag trailer stand below the highest level and go under.
- The solved water round the eye (L) is off while the tide moves, and after the menu's tide slider has been dragged, until the weather is changed.
- That slider uses the same solves, the nearest heights first. Its stream is that of the whole range on record, so it runs harder than on most days. `sea.setTime(date, time)` moves only the sun.
