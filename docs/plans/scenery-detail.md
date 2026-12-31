# Far more detail on the islands, on a phone or a PC

**Started 2026-12-28, in the order at the end.** The order (buildings first, then the cluster trial) is Claude's choice and Andy may change it. Andy asked whether the islands are one massive model, whether something like Nanite
is needed, and for far more detail from the photographs on any machine ("we're going to run into a scaling issue on even a powerful pc").

## Before (2026-12-28, morning)

It is not one model, but the buildings are close to it.

| Part | How it loads | Levels of detail |
|---|---|---|
| Land | 8 m map at the start; 2 m tiles over HTTP within 1.5 km of the camera | five, by distance |
| Trees, bushes, boulders | all at the start | three, by distance, and thinned far off |
| **Buildings**, quays, landmarks | all 2,445 rows at the start, built into 500 m squares on the main thread | **none**: whatever is in view is drawn whole |

Measured at commit 395b746, with the year as 2026. Frame counts are from headless Chromium, 960 x 440, fov 55, eye 2 m up.
**No frame rate has been measured on a real phone or PC.**

| | |
|---|---|
| Scenery files | 4.2 MB, of which the buildings are 0.44 MB (0.15 MB gzipped) |
| All the buildings | 194,000 triangles, 20.6 MB of vertex data (106 bytes a triangle), 0.57 s to build in Node on the cloud machine |
| Middle building; the harbour-front ones with openings read off a photo | 42 triangles; 70 to 594 |

| View | Draw calls | Triangles | Built | Plants | Boulders | Land and marks |
|---|---|---|---|---|---|---|
| Hugh Town, from the harbour | 354 | 1.90 M | 0.10 M | 0.36 M | 0.33 M | 0.72 M |
| St Mary's Road, 2 km off | 399 | 1.67 M | 0.15 M | 0.54 M | 0.00 M | 0.57 M |
| New Grimsby | 405 | 2.53 M | 0.06 M | 1.36 M | 0.07 M | 0.64 M |

The rest is the sea, boats and people. Buildings are about 3 to 9% of the triangles now.

## What gives out first

The photo thread guesses 2,000 to 20,000 triangles for a fully detailed building. At 10,000 each, scaled up from the figures above:

- **Memory:** 24 M triangles, about 2.6 GB as they are stored now.
- **Start-up:** over a minute building them, with the page frozen.
- **Triangles:** no levels, so Hugh Town alone would be several million a frame, most smaller than a pixel.
- **Download is not the problem**, if what is sent is facts and not triangles. An opening is about 25 bytes in the row.
- **Draw calls** stay the same with bigger squares of geometry, and grow only if every building or part is drawn by itself.

But very little of that detail can be seen at once. One pixel covers:

| Size of thing | 1080 pixels tall | 2160 pixels tall |
|---|---|---|
| glazing bar, 3 cm | 31 m | 62 m |
| set-back of a window, 10 cm | 104 m | 207 m |
| gutter or chimney pot, 30 cm | 311 m | 622 m |

And from the water (a 50 m grid over sea deeper than 1 m at mean tide), the most buildings ever within 60, 120, 200 and 400 m are 4, 56, 235 and 605.

## Proposal: send facts by square, build near ones on the device

1. **Squares.** Split the buildings, walls and other built things into squares of about 250 m, one file each, plus one light file for
   everything far off. Squares are fetched round the camera, as the land's fine tiles are, with a cap on how many are kept.
   The source stays as small rows of facts in the repo.
2. **Build in a worker.** `mesh.js` and `buildings.js` already run without three.js, so they can move to a worker. At today's speed a
   10,000 triangle building takes about 30 ms there, and the frame does not wait for it. Finished geometry goes to the graphics card a little a frame.
3. **Levels for each building**, picked by how big an error would look in pixels, so a 4K PC gets more than a phone from the same rule:

   | Level | What | About how far, phone |
   |---|---|---|
   | full | everything modelled: bars, set-back panes, gutters | to 60 m |
   | near | windows set back, porches, balconies, chimneys; bars drawn by the material | to 200 m |
   | plain | today's building, openings drawn by the material | to 1 to 2 km |
   | far | walls and roof only, a whole square in one draw | beyond |

   Every part is made by code that knows what it is, so a coarse level leaves parts out. That is cleaner than simplifying triangles, which does badly
   on flat-faced things with many small pieces.
4. **Pack the vertices.** 47 bytes a point is 28 now: positions in 16 bits within a square, small normals. The uvs, 8 of those bytes, can shrink further.
5. **A quality setting:** pixel error and memory cap, set by the machine, with an override. The photo map asks for full detail at its own camera.

With 10,000 / 1,500 / 80 triangles for the first three levels, the most crowded water (56 buildings within 120 m, 605 within 400 m) needs roughly
1.5 M triangles of buildings, and 99% of positions far fewer. These are **estimates** until step 2 below is measured.

A side gain: the buildings were made once, for the year the page opened with. Picking another year on the race menu did not change them, and now does.

## Where Nanite's idea fits

Nanite cuts a mesh into clusters of about 128 triangles, and draws each at the level that keeps the error under a pixel, streaming clusters in as needed.

- **Good for:** solid, lumpy, unrepeated surfaces. Here that is the cliffs, carns and boulders, if we model them from the survey and photographs.
- **Poor for:** leaves, and buildings made of small separate parts, which do not simplify well.
- **On the web** it wants WebGPU, for choosing clusters on the graphics card. Our renderer is three.js on WebGL2, with our own shaders for the sea, sky, ground,
  plants, buildings and crews; three.js's WebGPU renderer has no `onBeforeCompile`, so all of those would be rewritten first. WebGPU also has no 64-bit atomics, so
  Nanite's own way of drawing pixel-sized triangles is a compromise there ([nanite-webgpu](https://github.com/Scthe/nanite-webgpu)).
- **A smaller version works in WebGL2:** clusters made beforehand with meshoptimizer's [clusterlod.h](https://github.com/zeux/meshoptimizer/blob/master/demo/clusterlod.h),
  chosen on the processor and drawn in one multi-draw call. It is worth a trial on one headland.

The Xbox cycle trainer did this natively (DirectX 12, clusters of 64 triangles chosen on the graphics card), starting with boulders and land for the same
reason. The method carries over, the code does not. That is from the coordinator's reading of part of that thread.

Ready-made [3D Tiles](https://github.com/NASA-AMMOS/3DTilesRendererJS) would stream finished triangles over HTTP. It is a fallback if some models cannot
be made from facts, but it makes the files far larger and needs a copy for every year.

GitHub Pages allows a site of 1 GB and about 100 GB of traffic a month ([limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)). Facts stay far inside both.

## Order

1. A frame-time readout in the game (**built**: `?go&race=nut-rock&bench`), run on Andy's phone and PC, so that the budgets are real. **Done 2026-12-28, below.**
2. Squares, the worker and today's look as the plain and far levels (**built 2026-12-28**, `squares.js`, `stream.js`). Five views matched the old ones: at most 36 of
   616,000 pixels clearly different. In memory: 23 MB of built things by Hugh Town and 13 to 15 MB elsewhere, where it was 31 MB everywhere (28 bytes a point, was 47). Picking a year now changes the buildings.
   The facts still come in one file: they are split by square, over HTTP, when the detail makes them big enough to matter.
3. Near and full levels, tried on Hugh Town's harbour front, then every building as the photo thread reads it. **Begun 2026-12-28:** squares of 62.5 m, each in detail where 10 cm is more than a pixel
   (60 m to 1.5 km), with windows and doors read off a photograph set back 12 cm. From 60 m that alone is hard to see: porches, balconies, gutters and shade under them will show more.
4. The cluster trial on one headland (**done 2026-12-28, below**): simplified tiles do nearly as well for far fewer draws, so clusters wait.
5. Cliffs and carns at the survey's 1 m, as simplified squares (**built 2026-12-28**, `src/scilly/close.js`, [scilly-map.md](../scilly-map.md)): 530 squares of 256 m,
   12 MB in all, about 24 KB each, fetched near the camera only. They are simplified in a worker to within 8, 20 or 50 cm of the survey, each used where that is under a pixel, so a big
   screen gets finer rock and gets it further off. The rock's shape is now as good as the survey. What limits it close to is the stone's surface, finer than 1 m, which the material has to supply.
6. Detail by machine. Andy (2026-12-28): "scalable for lower powered, whilst making it look as beautiful as it can on this PC". **Built 2026-12-28**, `src/app/detail.js`: one number that every
   level's reach is multiplied by, from 0.5 to 2.8, on top of the screen's height. It climbs a step at a time while the page and the graphics card each need under 5 ms a frame, and drops when
   graphics need over 11 ms, script over 14 ms, or frames come slower than 48 a second. A machine that will not give graphics times (Andy's phone) drops when a tenth of its frames are that slow, and climbs
   back by trying, never above 1. `?detail=` sets it by hand; stills use 1.
   At 1977 pixels tall the top step draws 16 to 29% more triangles than 1 in three views, so there is far more room on the PC than there is detail yet to fill it.

## What Andy's machines did

`?bench`, 2026-12-28, before the 1 m rock:

| | Picture | Frames a second | Script | Graphics | Triangles |
|---|---|---|---|---|---|
| PC, RTX 5090, Nut Rock race | 3840 x 1977 | 370 to 455 | 1.9 to 2.3 ms | 1.9 to 2.4 ms | 2.9 to 3.8 M |
| Android phone, Mali-G1-Ultra MC12 | 747 x 1421 | 60, most likely the screen's limit | 9.5 to 10.9 ms | not given | 2.4 to 3.1 M |

The same day with the 1 m rock, shadows, new sea, leaves and grass in (main at 9267f6c):

- PC, 3840 x 1977, detail 1: graphics 2.3 to 3.3 ms, script 2.5 to 3 ms, up to 8.2 M triangles; at detail 2.8, 2.5 to 3.4 and 3.1 to 3.7 ms.
- Phone (Mali-G1-Ultra MC12), 747 x 1421: about 60 frames a second in all six places, script 10.1 to 11 ms, 2.2 to 4.8 M triangles, but with detail down at 0.5.

Less detail did not shorten the phone's script, so it was looked at in a profiler (headless Chromium in the cloud, middle of the Nut Rock race, detail 0.5). About 12.9 ms a frame came down to 8.2:

- The keep-the-sea-out-of-the-boats draw went through the whole world a second time and saw no lights, which had three.js look up every material's program again, twice a frame. The masks are now a scene of their own.
- 5,370 blocks of rock and plants that never move had their matrices worked out again at every draw.
- Oars, the ships and the camera asked the sea for slope and flow when they wanted only its height (`sea.height`), and oars asked twice.

On the PC afterwards, script went from 2.7 to 1.9 to 2.5 ms near Hugh Town and 2.5 to 2.2 at New Grimsby. Three places close to leaves, grass and rock, first timed then (graphics, script): Karma's garden 2.2 and 1.5 ms,
the hedges by Lower Town 5.6 and 1.7 (the heaviest view so far, 8.6 M triangles), the cobbles 2.1 and 2.6. Walking through the first two at about 4 m/s, no frame took over 11.3 ms.

On the phone afterwards: 61 to 89 frames a second, script 7.2 to 9.2 ms, detail back at 1 until New Grimsby, whose slow frames (worst 38.8 ms, 5.5 M triangles) dropped it to 0.5 for the rest. Two things were drawn that could not be seen:

- Grass filled a whole round of 34 m, behind the eye and over the sea too: 1.24 M triangles there at detail 0.5, 2.47 M at 1. It is now cut like a cake into 16 slices, and a slice is drawn only if the eye faces it and its ground
  is high enough for grass: 0.36 M and 0.72 M in a phone's narrow view. Stills are the same dot for dot.
- All 56 rowers and coxes were drawn wherever they were, about 0.75 M triangles. Now only the crews of gigs in view, within 2.5 km.

Below detail 1 the coarser tree crowns also come nearer in step.

Andy's own run on the PC that evening, on screen, with live weather and spray in (PR 87) and in the Winter gale: 286 to 400 frames a second at 3840 x 1977, graphics 2.3 to 3.8 ms, script 2.2 to 3 ms, slowest frame 16.3 ms, detail at 2.8 from the second place on.

And on the phone, standard sea, after the grass and crews were cut (PR 86): 60 to 85 frames a second, script 6.8 to 10.1 ms, New Grimsby 85 a second (worst 27.9 ms) with 2.55 M triangles, 0.8 to 1.3 M elsewhere. Detail was 0.7 for four places, then 1:
loading had pushed it down, so it now waits 10 s before it judges.

In the Winter gale the phone gave 60 to 89 frames a second, script 7.6 to 10.5 ms, worst frame 41.3 ms (gliding). In both seas script reads about 10 ms where the screen ran at 60 a second and 7 to 8 where it ran faster, for the
same place: probably the phone slows its processor when it has time to spare, so compare script only between runs at the same rate.

On 29 December (main 3990fc8, with the harbours full of boats and the scanned materials) the phone gave 61 to 89 frames a second in the gale at detail 1, script 8.3 to 13.8 ms, 2.7 to 4.4 of it the islands.
Worst frames were 24 to 33 ms, and in the longest up to 19.3 ms was the islands. Timed in the cloud, by part, at Hugh Town and gliding past it:

- Long frames: each of the land's two shadow maps was drawn in one frame, the far one with some 780 things and 5 M triangles, often straight after the near one. Now a map is drawn a part a frame in a spare one and
  swapped in when whole (`src/app/shade.js`), about 5 frames for the near map and 20 for the far. The maps come out the same in every texel. The far map also looks for changes a third as often.
- Every frame: moored boats near by asked the sea for its height each frame, behind the eye too, and lifeboats five times each. Now each looks 0.1 to 0.15 s ahead and goes evenly between.
- Every frame: rocks, stones and plants chose what to show. Now only when the eye has moved 1 or 2 m, or what is there changes.

The islands' own update went from 3.6 to 0.7 ms at Hugh Town in the cloud, and its 1 in 100 frame from 17.4 to 6.7 ms gliding. Not yet timed on the phone.

At Campsite beach at the finest detail (2.8), which the materials thread had timed at about 17 ms a frame on Andy's PC, most of it script, the scene held 18,945 things, 10,887 of them rocks at levels not on show. three.js goes through them all several
times a frame. Now the groups of rocks, plants and bracken hold only what shows, the land's and the stones' places are not worked out again each frame, and the small shadow map round the boat tries only what stands within 6 m of it, not every piece of every island.
Script with the graphics card's work left out, in the cloud: 28.3 to 15.6 ms. What is left there is mostly the 1,020 things drawn, 369 of them land.

**The rule from this:** a thing that stands still must cost no script. Put it in a group that is not updated, never draw the world again with other layers or lights, and keep what is not on show out of its group's list.

The phone has 16.7 ms a frame, so script is its tight spot: more detail there must not cost more work a frame on the page's own thread. One of its five places was lost when it slept.

## The cluster trial: Peninnis Head

512 m square of the 1 m laser survey, 507,000 triangles, seen from 2 m above the sea off its south end. Three ways of drawing it with the error under a pixel, worked out in Node:
triangles, and pieces to draw. `scenery-work/cluster-trial/` in the project files has the scripts.

| Off the point | Screen | Even grids in tiles | Simplified tiles | Clusters |
|---|---|---|---|---|
| 40 m | 1080 | 438,000 in 217 | 210,000 in 104 | 164,000 in 1,330 |
| 300 m | 1080 | 495,000 in 250 | 142,000 in 70 | 111,000 in 914 |
| 1 km | 1080 | 432,000 in 217 | 39,000 in 19 | 33,000 in 280 |
| 120 m | 2160 | 485,000 in 243 | 317,000 in 159 | 261,000 in 2,115 |
| 1 km | 2160 | 489,000 in 247 | 82,000 in 40 | 75,000 in 620 |

- Clusters save 9 to 22% of the triangles over simplified tiles here, and need about 13 times as many pieces. On rock with **made-up** roughness at 25 cm it was 10 to 33%.
- The large gain is from even grids to simplified meshes: triangles where the rock is, few on the smooth ground. The grid's error is counted more strictly than
  the other two, so part of that gap is the way of measuring.
- Not tried: leaving out what is hidden behind a ridge, which the Xbox game's clusters also did, and timing any of it on a graphics card.

So: no cluster renderer now. If cliffs and carns are to have the survey's 1 m detail, bake them as simplified tiles and stream those over HTTP. Look at clusters again if a single
piece of rock is ever modelled so finely that a 32 m tile of it is too much to draw whole.

**For the photo thread:** keep adding facts, not triangles, one entry a part (kind, wall, place, size). A new kind of part needs a rule for how it looks at each level.

## Budgets (2026-12-31)

Until now one test held the sum of every building on the islands at the plain level under 300,000 triangles. It stood at 294,944, so it had room for three to six more houses made from photographs. But that sum is never
drawn: far off, the wide squares leave hand-made houses out altogether and draw every building by rule. What was wrong was the ring between, 136 m to 1.4 km off on a phone, where a garden's leaves and a window's
sill were drawn at a tenth of a pixel. So there is a level more, and the budget is now what is drawn at once.

| Level | A pixel is about | On Andy's phone (1421 tall, 55 degrees) | What |
|---|---|---|---|
| `FINE` 3, `DETAIL` 2 | under 10 cm | to 136 m | as before |
| `PLAIN` 1 | 10 to 25 cm | 136 to 341 m | as before, without faces narrower than 10 cm |
| **`LIGHT` 0.5** | 25 cm to 1 m | 341 m to 1.4 km | without faces narrower than 25 cm; a garden is one lump for each 2 m, as big, high and coloured as what grows there |
| `FAR` 0 | over 1 m | beyond | by rule, no hand-made houses |

It is done to the mesh (`LEAST` in `squares.js`, `lumps` in `garden.js`), so **a new house needs nothing written for it**. Slices of walls and roofs, and glass, are kept however narrow (`whole` in `mesh.js`: without that, one house in Hugh Town had a white slot down its front from 500 m), and a test looks at every hand-made building from twelve sides for gaps. A long strip is kept too, however slim (`SLIM`, `LARGE` in `mesh.js`: the edge of a roof is 10 cm by 7 m), and at `LIGHT` glass stands flush with its wall, as the sides of its opening are not drawn. Each building passes or fails on its own gaps; `node tools/scenery/gaps.mjs ID` says how many and which lines of code lost them. The sum is taken only over a fixed set, to catch a slice dropped from every wall, so new houses do not move it. Squares of 250 m change between the two as they come nearer, so there are no more draws than before.

| Triangles | Before | Now |
|---|---|---|
| All the buildings, plain | 294,944 | 288,496 |
| All the buildings, light | | 182,397 |
| Karma and its garden, 341 m to 1.4 km off | 46,886 | 4,928 |
| The six kit houses of 30 December, each (mean), at that distance | 2,699 | 497 |
| All round the worst place for a phone, beyond 136 m | 226,850 | 212,353 |
| The same if every one of the 2,452 buildings were made like those six, gardens and all | 3.95 M | 1.5 M |

`test/scenery.test.js` now asks: at most 1,200 triangles light and 9,000 plain for any one building (Karma has its own line), and at most 1,000,000 all round the worst place. A phone held upright sees a fraction of that circle, and
it has held 85 frames a second with 2.55 M triangles in all (above). **The limits are Claude's choice, and this change has not been timed on the phone.** If the last limit is ever reached, look first at gardens at the plain level: leaves are most of it.
