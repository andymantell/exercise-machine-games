# Sound

What the islands sound like, in both games (`src/sound/`, 2027-01-01). Nothing is played by the clock: each sound follows what is there to see.

| File | What |
|---|---|
| `index.js` | `ctx.sound`: the button, and who sounds when. For other parts: `call` and `engine`, in `docs/conventions.md` "Sound" |
| `shore.js` | where the shore is, what it is made of, and when the next drawn wave breaks. Plain sums, tested |
| `mix.js` | fetching and playing: how loud, how dull and from which side; engines fall in pitch as they pass; far-off bursts are seen before they are heard |
| `made.gen.js`, `public/sound/` | the sounds, made by `tools/sound/build.py` (about 4 MB, each fetched when first wanted) |

**The sea.** The edge of the water is looked for along 32 ways round the ear, out to 950 m. What stands there (the map of kinds, the slope) says whether it is sand, shingle, rock or a wall, and `sea.waves.hs` how
high the sea is just off it. All of it together makes a bed of surf, with a low roar for big seas far off. Within 140 m the waves on up to six pieces of shore are heard one by one: on a beach each is timed
by the same numbers that draw it (`src/sea/beach.js`; `shore.js` must be changed with it), on rock as the crests of the sea reach it. Bursts on rocks tell of themselves (`sea.spray.heard`).

**Wind.** Made from noise and not recorded, so that it can follow `env.wind` and its gusts. Grass is heard where there is some underfoot. Halyards knock on the moored yachts (`scenery.moored.boats`) above about 3.5 m/s, and the rigging sings above 9.

**On and off.** A browser plays nothing until the page is touched, so it begins with the first tap or key. The button is remembered (`scilly.sound` in localStorage). Off, or with the page out of sight, no work is done. Stills and the bench have no sound at all.

**To hear a place without the game:** `node tools/sound/listen.cjs OUT.wav "fly=470,3,-930,0,0&sea=fresh" 12` writes what would be heard there and prints how loud everything was.

## Judged, not known

- How loud everything is beside everything else. It was set by measuring and from pictures of the sound, not by ear.
- Which waves are small enough to lap and which break; that half the yachts have their halyards tied back; how much the wind is less low down. No shelter from wind or sound behind hills and houses.
- The place of the gulls' nests: the recording is of gulls on Gugh, but where on it is not said. They are heard from April to July, by day.
- The engines are of other boats and aircraft than those here (`docs/assets.md`).
- There is no recording for the shag. Nobody has asked for the harbour's voices, cars or church bells.
