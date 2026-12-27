# The Scillonians

The ships that carry Scilly's passengers and freight from Penzance. Code: `src/boats/scillonians/`. Models:
`public/models/scillonians/`, built by the scripts in `tools/scillonians/` (Blender as a Python module: `pip install bpy`,
and `npm i -g gltfpack` to compress). No photograph or drawing is in the game; they were measured and put away.

| Ship | In the game | Size | Modelled from |
|---|---|---|---|
| Scillonian III, Appledore yard no. 421 | 1977 to 2026 | 68 × 11.85 × 2.89 m | her 1977 general arrangement drawings and dated photographs, on [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Scillonian_III_(ship,_1977)) |
| Scillonian IV, Piriou, Vietnam | from 2027 | 74.85 × 12.8 × 3.0 m | the figures on the [Steamship Group's page](https://islesofscillysteamshipgroup.co.uk/new-vessels/scillonian-4/), and her published views and trials photographs by eye |

Scillonian III last left St Mary's on 8 November 2026. Scillonian IV is due in service in March 2027, so that date is still a plan.

## Scillonian III's colours

The order is from [Wikipedia](https://en.wikipedia.org/wiki/RMV_Scillonian_III) and each has a photograph. The years marked ≈ are
"around 1990" and "the early 2000s" turned into numbers.

| Years | Colours |
|---|---|
| 1977 to ≈1989 | White, with buff funnel, crane, davits and masts. Orange dodgers on the bridge wings |
| ≈1990 to ≈1991 | Dark blue up to the upper deck; blue funnel with a white band and the house flag; blue crane and davits, white masts |
| ≈1992 to ≈1999 | White hull again, the blue funnel, crane and davits kept |
| ≈2000 to 2009 | Buff again, with the house flag on the funnel. No clear photograph of this one: its flag is placed as in the 1990s |
| 2010 to 2026 | White funnel with a black top and the company's mark, and the mark on her side |

Guessed: her shape under water, the seats' colour, the name on her stern, what cargo is on deck.

## Coming in to St Mary's

`passage.js` holds her timetable. From the harbour authority's [passage plans](https://www.stmarys-harbour.co.uk/) and
[visitmyharbour](https://www.visitmyharbour.com/harbour/st-marys/):

- In by St Mary's Sound on 307° true, Mincarlo in line with Great Minalto.
- On to the harbour's leading lights in line, 097° true, between the Newman and Bacon Ledge buoys.
- 3 knots in the harbour. She turns to starboard into the Pool and lies starboard side to, bow in, at the outer end of the quay.
- She leaves stern first and turns in the water west of the lifeboat.

Judged: her speeds outside the harbour, the radius of each turn, how long each move takes, and how she rolls and pitches.

In a training row she comes in as you start, stays 20 minutes, and leaves once you are well up St Mary's Road. In a race she is
alongside. In life she has usually sailed by the time of an evening race. For testing: `?ship=arrive|sound|alongside|sail|off`
(or a ship's id), `?shipat=` seconds along, `?stay=` seconds at the quay.

The quay was extended by 25 m in 2015 (Maritime Journal, on Red7Marine's works). The berth here is on the quay as it is now, whatever the year.
