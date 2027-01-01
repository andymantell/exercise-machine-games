# Conventions: how the parts of the gig racing game fit together

## Three parts

Andy wants the islands, the rowing and the exploring to be separate repositories one day (2026-12-30), and so apart from each other in this one now (2026-12-31).
`test/apart.test.js` fails when one uses another that it must do without, and when a new folder of `src/` is in no part.

| Part | Folders | May use |
|---|---|---|
| The world: islands, sea, boats, and the tools for looking | `src/app/`, `scilly/`, `scenery/`, `sea/`, `sound/`, `boats/`, `air/`, `debug/`, `photo/` | itself alone |
| The machines | `src/trainers/`, `workout/` | themselves alone |
| The histories | `src/history/` | nothing: it is plain data |
| The rowing, `index.html` | `src/main.js`, `src/race/`, `game/` | the world and the machines |
| The explorer, `explore.html` | `src/explore/` | flying round with no rowing: its page, on-screen controls, scenes, weather, boats in the harbour and the histories' panel | `docs/debug-tools.md` "Just flying round"; a scene is one entry in `scenes.js` |
| `src/history/` | the histories of places | `docs/histories.md` |

The photo map (`tools/photomap/`) shows the world and uses neither the rowing nor the explorer.

`src/app/world.js` is where a page starts: `createWorld` makes the renderer, asks each part of the world for its piece and runs the frame. A page hands it what it adds:
the weather to begin with, what is afloat, what to do each frame, and the switches that bring its view back. The world never asks what page it is on. Both pages share
`src/app/page.css`, the credits (`credits.js`) and the switches (`address.js`). A page must stay at the top of the repository, as the models are fetched from beside it.

## The folders

Read this before adding to the game. Each part starts as a placeholder that keeps to the contract below, and is replaced in place.

| Folder | What | Contract |
|---|---|---|
| `src/scilly/` | land, seabed, tide heights, navigation marks | `createGeography(ctx)`, documented in `index.js`; the data is in `scilly-map.md` |
| `src/scenery/` | buildings, quays, walls, plants | `createScenery(ctx, geography)`, documented in `index.js` |
| `src/scenery/animals.js` | cows, horses, seals | `docs/animals.md`; when the rocks' shapes change, `tools/animals/surface.cjs` and `places.py` are run again, or seals hang in the air |
| `src/sea/` | sea, sky, light, weather, what the water does to a hull | "The sea" below |
| `src/scenery/birds*.js`, `bird-*.js` | gulls, shags, waders | [birds.md](birds.md); `scenery.birds.near(x, z, reach)` says which are where |
| `src/sound/` | what is heard: sea, wind, rigging, engines, calls | "Sound" below, and `docs/sound.md` |
| `src/boats/gigs/`, `ferries/`, `scillonians/` | the catalogue, one list per fleet; models in `public/models/<fleet>/` | "Boats" below |
| `src/boats/comings/` | yachts and a fishing boat that come and go | [comings.md](comings.md); `ctx.underWay.boats` says where they are |
| `src/race/` | rowing, the cox, opponents, courses, results, the views from the gig | |
| `src/air/` | aircraft at St Mary's and Tresco: places, timetable, flight paths, models in `public/models/air/` | [aircraft.md](aircraft.md) |
| `src/app/` | the world put together (`world.js`), shared light, air and wind, grid references, the address | "Three parts" above |
| `src/explore/` | flying round with no rowing: its page, on-screen controls, scenes, weather, boats in the harbour and the histories' panel | `docs/debug-tools.md` "Just flying round"; a scene is one entry in `scenes.js` |
| `src/history/` | the histories of places | `docs/histories.md` |
| `src/history/` | histories of buildings and places, plain data | `docs/histories.md`; a place is one file in `places/` |
| `src/explore/` | flying round with no rowing: its page, on-screen controls, scenes, weather, boats in the harbour and the histories' panel | `docs/debug-tools.md` "Just flying round"; a scene is one entry in `scenes.js` |
| `src/history/` | the histories of places | `docs/histories.md` |
| `src/debug/` | flying, comments and replies to them, for finding what needs fixing | `docs/debug-tools.md` |
| `src/trainers/`, `src/game/machine.js`, `src/workout/` | exercise machines and sessions | `docs/trainers.md`, `docs/plans/workouts.md` |

`ctx` is `{ renderer, scene, camera, env, year, raceYear, query }`. `ctx.raceYear` is the year picked on the race menu. It is
for the gigs, their crews and the launches (ferries and spectator boats) alone (Andy, 2026-12-29). Everything else goes by `ctx.year`,
which in the game is always today's; the photo map sets it to a photograph's year, and `?islands=1960` does so by hand.

## Space

- 1 unit = 1 metre. **Y up, +X east, +Z south** (north is -Z).
- The origin is British National Grid E 90000, N 10000 (EPSG:27700), so `x = E - 90000`, `z = 10000 - N`.
  `src/app/grid.js` converts, and reads references such as `SV 9020 1085`.
- `y = 0` is mean sea level (at Scilly, 0.29 m above the local Ordnance Datum that surveys use, and 3.20 m above chart datum).
  The tide moves the water, never the land.
- A **heading** is radians about +Y: forward is `(sin h, cos h)` in x, z, and it grows to port. A **bearing** is
  compass degrees from grid north. `bearingOf` and `headingOf` convert.
- Wind and swell are named by where they come **from**, the tidal stream by where it sets **to**.

## The sea

```js
const sea = await createSea({ renderer, scene, env, bathymetry, conditions });
await sea.setConditions(c);                 // src/sea/conditions.js; a second or two, the old sea runs on meanwhile
const tides = sea.tides({ low, high });     // the tide on the move, until the next setConditions: tides.set(level) every frame (src/sea/tides.js)
sea.height(x, z, t);                       // only the y of sample, for about half the work: use it where that is all you need
sea.sample(x, z, t, out);                   // { y, nx, ny, nz, vx, vy, vz, depth } on the CPU, as drawn, any time t
sea.update(dt, t, camera);                  // once a frame
sea.render(scene, camera);                  // instead of renderer.render
sea.addWake(hull); sea.removeWake(hull); sea.splash({ x, z, vx, vz, strength }); // a hull no longer stepped loses her wake by herself
const hull = createHull({ length, beam, draught, freeboard, mass, ... });
hull.place(x, z, heading, speed);
hull.addForce(F, worldPoint);               // oars, rudder, wind; cleared by each step
hull.step(dt, sea, t);                      // buoyancy, waves, resistance, grounding. dt = 1/120 s
hull.position, hull.quaternion, hull.velocity, hull.heading, hull.yawRate
```

Changing the light: a material lit by three.js needs nothing. The solid world is drawn first and the water over it, so
everything solid, the seabed too, belongs in the scene as usual; what should be drawn over the water (spray, glass in
front of it) goes in `sea.over`.

The sea owns everything the water does to a hull. The race owns what the crew does. `env` (`src/app/env.js`) holds
the uniforms for sun, sky and haze and the scene's lights: the sea sets their values, everyone else only reads them.
By night `uSunDir` and `uSunColor` are the moon's; `uNight` goes
from 0 to 1 as lamps are lit, `uDark` as colours fade, and `uLit` says which windows are lit and how strongly (`src/app/lamps.js`). Any material three.js lights takes lamplight by itself.
Use the uniform objects themselves in a shader, not copies. `uTide` is the water's level; `uSurge` and `uSurgeAt` say how high the
sea is running up each bit of shore: `src/sea/wash.js` turns them into white water and wet stone for anything standing at the edge.

## The wind

`env.wind` (`src/app/wind.js`) is the one wind that moves things, and that is heard. It follows `sea.conditions.wind`, live weather included, and is set once a frame before anything else.

- In a shader: `Object.assign(s.uniforms, windUniforms(env))` and `${WIND}` among the declarations. That gives `uWind`, a vec4 (the way the air goes in x and in z, its speed
  in m/s, and the metres of air gone by so far), and `gust(p)`, how strong it blows at a place (x, z) as a share of that speed: 1 on average, about 0.3 to 1.7.
- In code: `env.wind.x`, `.z`, `.speed`, `.blown`, `.gust(x, z)`, the same numbers.
- Move things by `uWind.w`, not by time multiplied by speed, or they jump when the wind changes. The speed is the forecast's, for 10 m up; shelter is not worked out.
- Cloth on buildings: `clothOn(mesh)` in `src/scenery/cloth.js` marks points as they are made, and costs no script. `.staff(...)` is a flag on its staff, `.hung(p, n, u, d, free)`
  anything hung by its top edge: bunting, pennants, washing. The parts `georgeFlag`, `scillonianFlag`, `unionFlag`, `bunting` and `pennants` already use it.
- Plants: `sways(mesh, from, root, give, size)` in `src/scenery/sway.js` roots all that was added to the mesh since it had `from` points. `plant()` does it for every garden plant (how far
  each bends is in `GIVE`, garden.js), and so do the trees and palms of `kit/planting.js`; a new one with leaves of its own wants one call at its end. In a shader of your own, `${PLANT}` gives `bent` and `leant`.
- A boat's flags: name the material `ensign` or `flag` and have the hoist towards the bow. `src/boats/ensign.js` does the rest, in the wind less the boat's own speed.

## Sound

`ctx.sound` (`src/sound/index.js`, `docs/sound.md`) is there before anything else is made. It does nothing until the page has been touched, or while it is turned off, and never in stills.

- `ctx.sound.call(name, x, y, z, loudness)`: a bird or beast gives voice there, once. Too far off or too many at once are dropped. Names: `CALLS` in that file.
- `ctx.sound.engine(id, kind, x, y, z, effort)`: an engine is running there. Say so every frame; it fades out when you stop. Kinds: `ENGINES` there. effort is 0 ticking over to 1 flat out.
- `ctx.sound.add()`: `{ context, out }` for a sound of your own, or null while there is none. Play into `out`, so that the button and the volume work for it too.

## Boats

- An entry is plain data with the fields at the top of `src/boats/schema.js`; `test/boats.test.js` checks them all.
- Every fact has a source in `sources`. Anything judged, measured off a photo or guessed is named in `estimated`.
- Models are glTF binary (`.glb`), **bow towards +Z, so port is +X**, origin on the centreline amidships at the
  waterline she floats at with her crew. Meshopt compression is supported. Name materials: a livery recolours by name.
- `loadBoat(boat, year)` gives a copy in that year's livery. A boat with `model: null` gets a plain hull of her size.

Nodes in a **gig**, so the game can row her:

| Node | Where its origin is |
|---|---|
| `oar_1` to `oar_6` | between the thole pins. 1 is bow, 6 is stroke. The oar lies straight out from the boat, level, blade square, its own axes parallel to the boat's |
| `seat_1` to `seat_6` | on top of the thwart, where that rower sits |
| `stretcher_1` to `stretcher_6` | the middle of the foot bar in front of that rower (optional) |
| `cox` | on the cox's seat |
| `rudder` | on the pintles, blade trailing aft (-Z) |

Also there: `userData.oar`, `{ inboard, outboard }` in metres from
the pins. The gigs are built in code (`model: { build }`), not from files: `docs/gigs.md`.

**Open boats and the sea.** A gig's bottom boards are below the waterline, so she carries a mesh named `watermask` that
writes depth and no colour. Order: boats and people (`renderOrder` 0), the mask (1), the sea (2 or more).
The ferries' files carry one too; `loadBoat` sets it up in any model that has a mesh of that name.

Draw no people in the model; the race adds the crews, and `board()` in `src/boats/ferries/passengers.js` fills a ferry
(`docs/ferries.md`). In gigs strokeside is
**starboard**: oars 2, 4 and 6 are out to starboard (-X), 1, 3 and 5 to port (`docs/races.md`). The game reads the
side from the sign of the oar's x, and each rower sits on the side away from their oar.

## Phone, licences and honesty

- The target is a powerful Android phone in Chrome (WebGL2). No arrays local to a function in a shader: Andy's
  phone rejects them. A shader error shows on screen.
- The game is public on GitHub Pages. Ship only data, images and models whose licence allows it, and list each in
  `docs/assets.md` (source, author, licence, date). Photographs and charts are for looking at unless licensed.
- Photographs still needed are listed in `docs/photos-wanted.md`. Add a gap you find; mark one you fill.
- Andy's photos, and which building is where in them, are on the photo map: `docs/photo-map.md`.
- Andy wants facts, not invention. If something is not known, say so in the data and the docs.

## Working together

- Keep to your own folder. `src/main.js`, `index.html`, `explore.html` and `src/app/` are shared by all: ask, or make the change
  small. To change a contract, tell the threads on both sides of it and change this page in the same PR.
- There are no checks on GitHub: run `npm test` and `npx vite build --config vite.pages.config.js` before merging.
- Every push to main publishes <https://andymantell.github.io/exercise-machine-games/>.
- `node tools/shot.cjs OUT.png "sea=fresh&auto&cam=1" 20` takes a still, with `npm run dev` running.

## The date

Plants, tents and anything else that follows the year go by `dateFor(ctx, sea)` (`src/scenery/season.js`): null means the islands as modelled, in June and July. [seasons.md](seasons.md).
