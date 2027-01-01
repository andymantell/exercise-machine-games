# The boats in the harbours

St Mary's Pool, New Grimsby Sound between Bryher and Tresco, Tean Sound, and Higher Town, St Martin's, have their moored boats, and each island's launches lie at home unless
they are out. `src/scenery/harbour.js` draws them, `src/scenery/moorings.js` says who lives where.

## What is seen

Places, lengths and colours from above are read off aerial photographs and kept in `tools/harbours/seen.json`. The photographs themselves are for looking at only.

| Harbour | From | Boats | Good to |
|---|---|---|---|
| St Mary's Pool | P82 (date not known, by its boats about 2018) | 211, and 22 yellow visitors' buoys | a few metres |
| New Grimsby Sound | P8 (25 September 2018), and the visiting yachts at the north end from P434 (26 August 2017) | 26 and 10 | 15 to 20 m |
| Tean Sound | P26 (26 June 2018) | 19 | a few metres near, 15 m far |
| Higher Town | P226, off the hill behind; and the yachts and bigger boats further out, with five empty moorings, from Flickr 15054579455 (23 August 2014) | 15 and 7 | 5 m; about 50 m for the second lot |

A second count of the Pool, from an aerial of June 2011 (Flickr 13125507754), gave 150 boats of the same mix: small open boats most of all, then cabin boats, dinghies and a dozen yachts.
The kinds and their fittings are from photographs at sea level of August 1993 and June 2017 (Geograph 5438096).

## What is judged

- **The boats themselves.** An aerial shows a length and a colour, not a make. Each is the nearest of twelve typical models (`tools/close/moorings.py`), scaled to her length. Those white from
  above have hull sides coloured in rough shares, as do the floats.
- **The year.** One layout serves every year: none before 1970, half then, all by 1995. The game shows today's whatever year is raced; only the launches at home follow the race's year.
- **The season.** Local moorings are laid from April to October ([harbour's guide](https://stmarys-harbour.co.uk/wp-content/uploads/2024/08/Swinging-Mooring-Guide.pdf)). The game keeps the summer's boats all year. Photographs agree: none off Higher Town in November 2009 and one in April 2015, against 10 to 13 on three summer days.
- **Room.** `tools/harbours/layout.mjs` moves a boat up to 12 m, or leaves her out and says so, where she would swing into another, a quay, the ships' ways in, the lifeboats' way out or a
  race's finish. Eleven of the 211 are left out in the Pool, mostly round Star of Life's buoy.

### Down to the seabed

Every float, buoy and moored boat has a rope from under it to a sinker on the bed (`src/scenery/risers.js`; Andy, 2026-12-29: "mooring ropes should go to the bottom of the seabed"): the boats and empty floats here, the launches at home, the lifeboat's ring, the older lifeboats and Star of Life's buoy. The sinker lies to windward. The rope is long enough for the top of a spring tide, so it stands steep at high water and trails at low, and where the harbour dries it lies on the sand. How such a mooring is laid is general practice; the length, thickness, weed and sinker are judged, as no photograph of the ground tackle has been found.

### One boat, three models

A boat is drawn as her full model close to (36 m, and only where the machine has room), as a light one to 90 m (a launch 170 m), and as a far one of one or two thousand triangles beyond; each reach is multiplied by the detail setting. Andy (2026-12-29) saw a boat and her buoy change colour between them, so:

- the far models keep every colour's own edge, the floats round, and the fenders, engines and masts. Only what is thinner than a hand or shorter than half a metre is left out (rails, the strop, small lettering), and nothing moves more than 4.5 cm. On the way to the light model a boat's mean colour now changes by 2 per cent or less;
- each kind is as shiny in all three as her full model is on the whole;
- one gives way to the next speck by speck over 0.7 s, so there is no jump.

To compare them, add `?moored=far`, `lite` or `full` to the address: every boat is then that model.

## The launches' home moorings

`HOMES` in `moorings.js`. 'Seen': she is on the photograph there. 'Likely': a boat like her is. 'Told': Andy, who knows the islands,
says which water (2026-12-29); the spot in it is ours. 'Guess': only her island is known. Andy thinks the guesses about right.

- Seen: Sea King.
- Likely, by size and colour in P82: Guiding Star, Seahorse, Golden Spray, Kingfisher, Sapphire, Blue Hunter; and Britannia, by a red open launch in 2011.
- Told: the St Martin's boats lay in Tean Sound: Voyager, both Commodores and Enterprise (to 2007). They are in the deep water off Lower Town quay.
- Guess: every other boat of St Mary's; Spirit of St Agnes and Enterprise (from 2008) in Porth Conger; Cyclone and
  Faldore off New Grimsby quay; Hurricane and Firethorn off Bryher.
- Guess: the fishing boats. Gallos was photographed on a mooring in St Mary's harbour, the spot not known; Our Karenza and SC169 were seen dried out by New Grimsby quay, so they lie off it. The green ketch was on a mooring in St Mary's Pool in July 2012, with the lifeboat's mooring behind her; the spot is not known.
- Springfield and the pale blue launch have no known island, so no mooring.

A launch that follows a race is not on her mooring. That is the only time they go out so far: they keep no timetable yet. Visiting yachts and one fishing boat do come and go: [comings.md](comings.md).
Star of Life, Lyonesse Lady, the ships and the lifeboats have their own places (`docs/scillonians.md`, `docs/lifeboat.md`).

## How they swing

`src/scenery/swing.js`. A moored boat points against the two pushes on her together: the wind on what is above the water, and the stream, which the game solves for the tide, on what is below. In St Mary's Pool the stream is under about 0.06 m/s, so
all lie to the wind. In New Grimsby Sound and Tean Sound it reaches 0.7 to 0.95 m/s at springs, so yachts turn to the tide while light motor boats stay nearer the wind, which is [how sailors describe it](https://forums.ybw.com/threads/using-boats-on-moorings-to-assess-tidal-streams.442719). Each also sheers
to and fro, more in a stronger wind, and wanders where wind and stream cancel out. Boats close enough to touch turn together, none straying further than leaves her neighbours room.

Estimated: how much of each kind is above and below the water (from the typical models), how far and how slowly they sheer, and that they take about half a minute to come round.

## How they ride

Within 90 m of the eye (more on a PC) a boat is laid on the sea every frame. Further off the sea under her is looked up about four times a second, for where she will be a quarter of a second on, and she glides there in between. Buoys do the same, ten times a second. So nothing steps, and it costs less than looking her up once in eight frames did.

## Making them

1. `python3 tools/close/moorings.py KIND`, then `pictures.py` and `pack.mjs` as for any close model (`LITE=6000`). Hulls are pure green and floats pure magenta in the pictures; the game dyes them.
2. `node tools/harbours/layout.mjs` writes `src/scenery/made/harbours.gen.js`, after any change to `seen.json`, `HOMES`, a quay or a course.
3. `node tools/harbours/afar.mjs` writes `public/models/close/afar.glb`, the one or two thousand triangles a boat has far off (`LOOSE` is how far its outline may move, in metres), after any change to a typical boat or a launch. It also writes `lifeboats-afar.glb`, for the lifeboats.
