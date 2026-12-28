# The sea: how it works and where its numbers come from

Owned by the sea thread. The contract with boats and scenery is in [conventions.md](conventions.md) "The sea".

## The parts

| File | What |
|---|---|
| `spectrum.js` | dispersion, JONSWAP spectra, wind-sea growth, swell split into separate waves |
| `field.js` | how the open sea's waves reach each place: swell over the seabed, wind sea by fetch |
| `waves.js` | the surface as a sum of 72 waves, sampled on the CPU at any point and time |
| `gpu.js` | the same 72 waves summed on the graphics card in four nested windows; slopes, foam, ripples |
| `surface.js`, `wash.js` | the water's look; white water on the rocks |
| `sky.js`, `sun.js` | sun position for the date, air, clouds, fog, and the scene's lights taken from them |
| `hull.js` | what the water does to a hull |
| `kelvin.js`, `wake.js` | wakes from ship-wave theory, laid along each boat's track; oars' puddles |
| `spray.js` | drops off blades and bows, bursts on steep rock |
| `stream.js` | the tidal stream among the islands |
| `conditions.js` | the presets |

One sea, two readers: the boats and the picture add up the same waves from the same tables, so a boat rides the wave
you see. There is no tiling patch of sea; only ripples under 1.5 m repeat (a 6 m patch, laid twice at an angle).

**Swell** (16 waves) is marched over the seabed with a parabolic mild-slope model, the method of REF/DIF 1 (Kirby and
Dalrymple 1983): it slows and bends in the shallows, spreads into the lee of islands, steepens and breaks. This takes
one or two seconds in workers when the conditions change.
**Wind sea** (56 waves in 8 directions) grows with the fetch, the open water upwind, by JONSWAP's laws (Hasselmann et
al. 1973), taking each direction's energy from the fetch that way (Seymour 1977). So the lee of an island is calm.

Stated approximations are at the top of each file. The main ones: nothing reflects off rocks or quays; short waves do
not bend over the bed; the tide's height and stream do not change during a race; surf is where linear waves reach breaking height, not a
simulation of a breaker.

**Looking into the water** within 90 m, the bent ray is followed through the picture's depth (`surface.js`). It never runs
flatter than 41 degrees, so from a boat only a narrow strip of a hull shows below her waterline.

**White water on the shore** is drawn, not solved. `shoreField` in `field.js` says how white each stretch of edge is, from the
waves arriving within 45 m, and finds rocks smaller than its 15 m cells. From it come five things, their sizes set by eye:
- a band of foam that breaks in patches, here and then there, strongest as crests come in (`gpu.js`);
- foam that lasts longer near the rocks, and drifts off them with the stream and 2% of the wind;
- long thin lines of foam out to a few hundred metres, going with the drift: a pattern, not solved from where the streams meet;
- a swash line that fits every boulder, from the depth under each pixel (`surface.js`);
- water thrown up the rocks and draining back, with a dark wet band above it (`wash.js`, used by the land's shader). It keeps
  its own time, not that of each wave arriving.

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

| | low (phones, no graphics card) | mid | high (strong cards) |
|---|---|---|---|
| cells across each window of waves | 256 | 256 | 512 |
| mesh, rings by spokes | 224 x 192 | 320 x 288 | 640 x 576 |
| wave slopes read smoothly, long reflections, blurred by ripples | no | yes | yes |
| sky picture | 2048 | 3072 | 4096 |

## Checked against the buoy

The St Mary's Sound wave buoy (49.892 N 6.311 W, 53 m) has reported every half hour since 2014. Three years of it
(30 December 2023 to 27 December 2026, 52,455 readings, not quality controlled): median Hs 1.05 m, 10 % under 0.47 m,
10 % over 2.37 m. In May the median is 0.68 m and in July 0.55 m. Half of all peak directions lie from 180 to 270 degrees.

The model, given the open sea's wind and swell at nine times on the last three Championship weekends (Open-Meteo's
archive, 49.85 N 6.70 W), against the buoy. This is the game's own map and settings (`node tools/sea/buoy.mjs`), with
the 2 m seabed surveys in it.

| Time (UTC) | Open-sea swell | Model Hs at the buoy | Buoy Hs |
|---|---|---|---|
| 3 May 2024 14:00 | 1.0 m from 265 | 0.52 | 0.54 |
| 4 May 2024 14:00 | 1.0 m from 217 | 0.96 | 1.30 |
| 4 May 2024 18:00 | 1.7 m from 191 | 1.70 | 1.95 |
| 5 May 2024 14:00 | 1.8 m from 207 | 1.94 | 1.78 |
| 2 May 2025 10:00 | 1.7 m from 296 | 0.37 | 0.82 |
| 3 May 2025 14:00 | 0.8 m from 289, 9 m/s northerly | 0.80 | 0.89 |
| 4 May 2025 10:00 | 0.9 m from 43, 8 m/s easterly | 0.78 | 1.51 |
| 1 May 2026 14:00 | 1.1 m from 289 | 0.43 | 0.52 |
| 3 May 2026 14:00 | 1.1 m from 293 | 0.30 | 0.40 |

The swell's spread, 35 degrees, was chosen by looking at an earlier run of this table (25, 32 and 38 were tried), so it is a fit as well as a
check. It is low in most rows and badly low in two. Likely but unconfirmed reasons: on 4 May 2025 the point the open
sea was read from is itself in the islands' lee; on 2 May 2025 the buoy's peak came from 207 degrees, so it was seeing
a sea that the archive's single swell train leaves out.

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
- Whitecaps: Monahan and O'Muircheartaigh 1980. Slopes and glitter: Cox and Munk 1954. Air: Bruneton and Neyret 2008,
  Hillaire 2020. Water colour: Copernicus Sentinel-2 (contains modified Copernicus Sentinel data).
