# Cows, horses and seals

Andy asked for the islands to feel alive without people (2027-01-01). Cattle and a few horses are in the fields where they are known to graze, and grey seals lie on the outer rocks with the tide.
`?animals=0` leaves them all out.

| File | What it does |
| --- | --- |
| `src/scenery/animals.js` | which are near, how finely each is drawn, their coats, their shadows, when one calls |
| `src/scenery/animal-body.js` | loads a model, draws many of it at once, each in its own pose; the patterns of the coats |
| `src/scenery/herds.js` | what a cow or a horse does: graze a step at a time, look up, walk, stand, lie down and chew |
| `src/scenery/seals.js` | what a seal does: lie, look up, go off over the rocks, swim, stand upright in the water, dive, come back |
| `src/scenery/made/herds.gen.js` | where: made by `tools/animals/places.py` |
| `tools/animals/` | the models, and the places (below) |

## What is known, and from where

### Cattle

| Where | What is known | Source |
| --- | --- | --- |
| St Mary's: Peninnis, Porth Hellick Down, Pendrethen | The Isles of Scilly Wildlife Trust's Red Ruby Devons. Peninnis in spring and autumn; Pendrethen and Porth Hellick this winter | the Trust's pages; CornishStuff, 18 December 2026 |
| St Martin's | Churchtown Farm's pedigree Red Ruby Devons ("the Scilly Cow"), out all year, also on the Trust's heath | scillyflowers.co.uk |
| Bryher | Hillside Farm's North Devons; Shipman Head Down grazed in winter | the farm and the Trust; Geograph 1960900, 1766239 |
| St Mary's: Salakee Farm | two house cows and a herd of Dexters | the farm |
| St Agnes: Troytown Farm | nine milking cows, Jersey and Ayrshire, and a Devon bull, on 14 acres | the farm |
| St Agnes: Wingletang Down | grazed | the Trust |
| Tresco | about 100 Limousin crosses, with Hereford, South Devon and North Devon, on about 160 acres | tresco.co.uk, "Island farming"; Geograph 3241715, 3445412, 5139382 |

### Horses

St Mary's Riding Centre at Maypole keeps horses. A horse was photographed by the Great Pool on Tresco (Geograph 3396635, 5139397). The ponies that grazed Peninnis and the Garrison about 2008 to 2012 have gone, so they are left out.

### Seals

Counts by boat in autumn 2016 (Natural England and the University of Exeter, published in 2019) found 399 to 565 grey seals, on average 282 in the Eastern Isles, 108 on the Western Rocks, 13 in the Norrard Rocks and
9 about St Martin's. They were made within three hours of low water, when seals lie out. That report blacks out which islands have pups, to keep people away from them. So **only places that are named in public, or are in published
photographs, are used here, no pups are shown, and nothing here says where they are born.** Please keep it so.

## What is judged

- How many are in each herd, but for Troytown's nine, Salakee's two house cows and Tresco's hundred, which are shared out among five fields. Which field each herd is in on a day.
- The months on Chapel Down and by Carn Morval.
- How many horses there are, their sizes and colours. Nobody's own horse is meant by any of them. The house cows' breed.
- How the counts of seals are shared out between rocks, and the spot each one lies on. That one in three is a bull.
- How they behave is from general knowledge, not from watching these ones: a seal takes to the water when a boat comes within 45 m and lifts its head within 130 m. A person flying about does not frighten it.
- The shapes were sculpted from general knowledge of the animals' build, and checked by eye against small photographs. They are not measured from any one animal.

Goats graze Mount Todden this winter (CornishStuff). They are not made yet.

## The models

Nothing is downloaded: each animal is modelled in code. `sculpt.py` blends swept tubes and balls into one skin, and `cow.py`, `horse.py` and `seal.py` say what these are and which bone each belongs to.

1. `python build.py cow` (with `SIZE=2048 OUT=/tmp/an/cow`; about 3.5 minutes) makes the skin, its four levels of detail, and the picture with its small bumps and the lie of its hair, read from the shape itself.
2. `python hair.py cow` makes the long hair: tail, mane, forelock, whiskers.
3. `python pack.py cow` puts all of it in `public/models/animals/`.

`look.py`, a quick preview, needs Blender as a Python module (bpy); the rest need numpy, scipy, scikit-image, xatlas, meshoptimizer and Pillow.
`tools/animals/view.html`, with `npx vite` running, shows one animal by itself in any pose, and `view.cjs` takes pictures of it.

Only half of a body is stored; the game turns it over for the other side. A `.bin` is a length (4 bytes), a JSON header that says where each list of numbers begins, and the numbers.

## Drawing them

Every animal of a kind is drawn in one go at each level of detail: a row of a small floating-point picture holds where each of its bones is, and its colours. The fuller levels reach 8, 26 and 85 m, times the detail setting
(`src/app/detail.js`), and the plainest goes on to 1,500 m. Those far off move less often. Nothing is fetched, and nothing is worked out, until the eye is within that of a herd or a colony.

Shadows: the nearest one has the small sharp shadow map that the boats use (`shade()`, as the kayakers do). The rest are in the land's own maps, as simple shapes nobody sees (`STAND_IN`). When one of those moves on, the near map is drawn again (`env.shade.stirred()`).

Sound: `ctx.sound?.call('cow' | 'seal', x, y, z)` when one calls, with its mouth open and its head up.

## Places

`places.py` takes the open ground of the right kind round each place a herd is known from, less hedges, walls, gardens, steep ground and whatever stands on it.

Seals lie on the boulders as the game draws them. `surface.cjs` looks straight down on each site in the running game and writes how high everything stands; `places.py` finds spots there where a whole seal can lie, and from each
the easiest way over the rocks to water that is deep at any tide. **When the rocks' shapes change (`src/scilly/blocks.js`, `src/scenery/stones.js`) run both again**, or seals will hang in the air or sink into stone.
