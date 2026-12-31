# The kit for buildings

Andy (2026-12-29): use the kit, as this has to reach 1,500 buildings and more; keep them individual, but start from a kit piece and vary it.

**Why not a Blender model for each.** A stone house from `tools/close/` is 5 to 13 MB with its own pictures. The models took 419 MB on 29 December, and
[a GitHub Pages site may be no larger than 1 GB](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). So:

| Building | Made with | Costs |
|---|---|---|
| Ordinary: cottage, terrace, bungalow, shop, plain barn | the game's kit: numbers in `fronts.json`, or `cottage({ ... })` in `src/scenery/made/` | about 1 kB, no files; 6,000 to 12,000 triangles close to |
| One with something of its own | the same, with that thing made in `more(m, f, s)`, or as a small model stood against it in `close.js` | the same, and that one thing |
| A hero, or one no kit wall can be (heaped boulders, a ruin) | a model of its own in Blender, from `tools/close/house.py` and `building.py` | 5 to 13 MB |

**If a part does not fit, do not bend the building: add the part, or a choice to the part.** Two houses should differ wherever their photographs do. Do not leave a value of a type standing when a photograph shows another.

## How near it is seen

`addBuilding(mesh, b, level)`: 0 far off, 0.5 and 1 flat (0.5 from 340 m off on a phone: the same without what is under a pixel there, done by itself), 2 set in and framed, **3 the kit** (`FINE`, where 3.5 cm is more than a pixel: 14 to 90 m by the screen). `Maker` in `parts.js` hands
its windows, boxes, chimneys, roofs, dormers and pipes to `kit.js` at level 3, so every building made by hand or read into `fronts.json` has them already. The walls and slates are the scanned
ones (`scans.js`). Paint, brass, iron and clay are `open: 8` in `material.js`: smooth, with the roughness in the door byte. On phones the shapes are the same, with the light material.
At levels 0.5 and 1 a window or door is one flat piece in its own paint (its vertex colour), with a door's glass and frame told by `farDoor` in `parts.js`.

## The parts

| Page | What it says |
|---|---|
| [kit/parts.md](kit/parts.md) | every part and what it is for |
| [kit/settings.md](kit/settings.md) | every setting and what it is when left out, read from the source |
| [kit/recipes.md](kit/recipes.md) | granite, pointing, lichened tiles and old wood, each tried, with a picture |
| [kit/houses.md](kit/houses.md) | the houses made so far, by island, and what each has that another could use |

Files here and in `src/scilly/`, `src/sea/`, `src/boats/`, `src/app/` import nothing from `src/race`, `src/game`, `src/workout`, `src/trainers`, `src/explore` or `src/explore`: the islands stand without the rowing.

What a place changes outside its own code (trees, paths, ground, garden): [tools/scenery/own/README.md](../tools/scenery/own/README.md).

## A whole house (`src/scenery/kit-house.js`)

In `src/scenery/made/`, by OpenStreetMap id:

```js
112233: cottage({ type: 'double', at: [2900.1, -5410.4], along: [0.87, -0.49], l: 8.6, eave: 3.7, wall: 'limewash', cover: 'scantle',
  front: [{ u: 1.8, y: 0.7, w: 1, h: 1.2, style: { split: [], grid: [3, 4] } }, { u: 4.3, y: 0, w: 0.9, h: 2, style: 'door', door: 'half', paint: PAINTS.blue, sill: false }],
  chimneys: [{ u: 0.4, pots: 1, pot: 'tall' }], porch: { u: 4.3, kind: 'open' } })
```

- `type`: `double`, `single`, `low`, `bungalow` (`TYPES`): what is not said comes from there. Add a type when three houses share it.
- `at` is its middle; `along` the way its length runs, the front to its right hand. `u` is metres from the left end of a wall seen from outside, `y` above the floor. `base` and `foot` come from the survey.
- `wall`, `ends`, `rear`, `cover`: names in `looks.js`. `quoins`, `lintel`, `verge`, `tiles`, `spout`, `eaves`, `deep` (how far windows stand in).
- `surround: { look, w, sill }`, for the house or one opening: a flat band of stone round it.
- `hip: { left, right }`: an end where the roof slopes too, and how far in the ridge begins. `behind`: how far back the rear wall stands from the ridge, when the roof runs lower there. `panels`: bands of another finish on a wall (slates hung between windows, a strip of render). `pipes`: where rain pipes stand. A cover with `stain` (point => colour) has lichen in places.
- `dormers`, `rooflights`, `chimneys`, `porch`, `wings` (lower parts built on at `left`, `right` or `back`, each with the same choices), `joined` (an end the next house stands against), `more(m, f, s)`.

`tools/kit/examples.js` has four houses that share the recipe; `/tools/kit/sheet.html?n=granite,white` draws them under `npm run dev` (`eye=`, `to=`, `fov=`, `level=`, `near=` for a very long lens, `&light` for a phone's material). `test/kit.test.js` builds every part.
`?made=<id>&ground=<its height>&eye=&to=&fov=` draws a real one from where a photograph was taken.

## In Blender (`tools/close/`)

`building.py`: walls of real stones, boarding, corrugated sheets, pantiles, slates (any length; `gauge`, `wide`), gutters. `house.py`: `slope` (slates down one side of a roof), `stack` (chimney and pots), `sash`, `rooflight`, and `glass(name)`, which writes the panes. `looks.py`: surfaces.
A part made for one model that another could use is moved there.
