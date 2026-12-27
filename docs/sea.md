# The sea: how it works and where its numbers come from

Owned by the sea thread. The contract with boats and scenery is in [conventions.md](conventions.md) "The sea".

## The parts

| File | What |
|---|---|
| `spectrum.js` | dispersion, JONSWAP spectra, wind-sea growth, swell split into separate waves |
| `field.js` | how the open sea's waves reach each place: swell over the seabed, wind sea by fetch |
| `waves.js` | the surface as a sum of 72 waves, sampled on the CPU at any point and time |
| `gpu.js` | the same 72 waves summed on the graphics card in four nested windows; slopes, foam, ripples |
| `surface.js` | the water's look |
| `sky.js`, `sun.js` | sun position for the date, air, clouds, fog, and the scene's lights taken from them |
| `hull.js` | what the water does to a hull |
| `kelvin.js`, `wake.js` | wakes from ship-wave theory, laid along each boat's track; oars' puddles |
| `spray.js` | drops off blades and bows, bursts on steep rock |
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

**White water on the shore** is drawn, not solved: a band along every rock and beach, as wide and as white as the waves
arriving within 45 m are tall (`shoreField` in `field.js`), brightest as each crest comes in. Its width was set by eye.

## Checked against the buoy

The St Mary's Sound wave buoy (49.892 N 6.311 W, 53 m) has reported every half hour since 2014. Three years of it
(30 December 2023 to 27 December 2026, 52,455 readings, not quality controlled): median Hs 1.05 m, 10 % under 0.47 m,
10 % over 2.37 m. In May the median is 0.68 m and in July 0.55 m. Half of all peak directions lie from 180 to 270 degrees.

The model, given the open sea's wind and swell at nine times on the last three Championship weekends (Open-Meteo's
archive, 49.85 N 6.70 W), against the buoy. This is the game's own map and settings (`node tools/sea/buoy.mjs`); its seabed
is still EMODnet's, about 100 m cells.

| Time (UTC) | Open-sea swell | Model Hs at the buoy | Buoy Hs |
|---|---|---|---|
| 3 May 2024 14:00 | 1.0 m from 265 | 0.54 | 0.54 |
| 4 May 2024 14:00 | 1.0 m from 217 | 0.97 | 1.30 |
| 4 May 2024 18:00 | 1.7 m from 191 | 1.70 | 1.95 |
| 5 May 2024 14:00 | 1.8 m from 207 | 1.95 | 1.78 |
| 2 May 2025 10:00 | 1.7 m from 296 | 0.41 | 0.82 |
| 3 May 2025 14:00 | 0.8 m from 289, 9 m/s northerly | 0.82 | 0.89 |
| 4 May 2025 10:00 | 0.9 m from 43, 8 m/s easterly | 0.78 | 1.51 |
| 1 May 2026 14:00 | 1.1 m from 289 | 0.39 | 0.52 |
| 3 May 2026 14:00 | 1.1 m from 293 | 0.31 | 0.40 |

The swell's spread, 35 degrees, was chosen by looking at an earlier run of this table (25, 32 and 38 were tried), so it is a fit as well as a
check. It is low in most rows and badly low in two. Likely but unconfirmed reasons: on 4 May 2025 the point the open
sea was read from is itself in the islands' lee; on 2 May 2025 the buoy's peak came from 207 degrees, so it was seeing
a sea that the archive's single swell train leaves out. To be repeated on the better seabed.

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
  Hillaire 2020. Water colour: clear coastal water, estimated for Scilly, not measured.
