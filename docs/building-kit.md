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

## Parts (`src/scenery/kit.js`)

| Part | Choices |
|---|---|
| `window` | any size. `style`: `one`, `tall`, `pair`, `cross`, a number of lights, or `{ split, vent, grid, head }` (`head: [across, up]`: small panes in the light that opens at the top); `make`: `sash` or `casement` (by its shape if not said); `bars: [across, up]`; `paint` (`PAINTS`); `net: true` in the style hangs lace behind the lower sashes, `net: 'full'` behind both; one in six has a light standing ajar (`ajar: false` stops it, a number says which light stands open) |
| `door` | `farm` (small panes over upright boards), `boards` (`straps: false` for no iron hinges across), `stable`, `panel`, `half`, `glazed`, `twin` (two tall lights over two panels), `slit` (flat, with a small upright `pane: [wide, foot, head]`; `boarded` makes it of upright boards), `garage`; `paint`; two leaves over 1.25 m wide, or `leaves`; `lock`, the side its handle is on; `plain`, one flat panel as plastic doors have; a step |
| `chimney` | any size and finish; `pots`; `pot`: `roll`, `taper`, `tall`, `short`; `drip` slates; `clay`: a colour of `PAINTS`, or a look, for its pots; `plain`: one block, with no courses standing out round its top |
| `brickStack` | a stack of brick laid brick by brick close to, its head stepping out, with a row of rolled pots on a `foot` of lead (Spanish Ledge) |
| `archDoor`, `archHoles` | a door set deep in a round-headed opening, with a fanlight, a plastered band round it and its own reveal; `archHoles` gives the holes to cut in the wall |
| `hippedDormer` | a small dormer flush with the wall that breaks up through the eaves, wide at its head, under a little hipped roof; with `y0` and `step` just over the slates it stands wholly on the slope (`maryshall.js`) |
| `porch` | `gabled`, `lean` (both closed, with windows and a door to the front or side), `open` (posts), `hood` (brackets); its own wall and cover, `trim` for its boards, `blind` for no side windows, `over` for how far its roof stands out, `surround`; or `glazed: { dwarf, n, sides, rails, side, from, leaf, panes }` for one of glass over a low wall |
| `glazing` | glass in a painted frame cut to a sloping top, with posts and rails where asked: porches, gables, garden rooms |
| `lightWall` | the glass wall of a garden room: tall lights between posts `at`, a row of small ones hung at their heads over `rail`, `ajar` for those that stand open |
| `sashBay` | a splayed bay of sashes with a sill, dentils, cornice and lead top, over a `foot` of any finish; two can stand one on the other (`top: false` on the lower) |
| `streetDoor` | a panelled door set back between pilasters, with a half-round light, a cornice and panelled sides |
| `ashlar` | squared stones laid one by one in courses, each its own shade: `tones`, `high`, `long`, `joint`; `rag` for roughly squared ones, `low` for a darker foot, `skin` for the texture of their faces, `swell` for rough faces that belly out, close to, as they do under thick paint; `split`: how many of its places hold two or three smaller stones, for rough walls that keep no true courses (Claremont) |
| `shiplap` | painted boards laid level on a wall, close to only: each with a hollow at its top that takes the light and a dark lip under it; `span` for a wall whose ends lean, `holes` for its openings |
| `tub`, `moulding`, `dentils` | a flower tub; any profile run round a line of corners |
| `coping` | coping stones and kneelers on a gable that stands up through its roof; a house's `coped: { look, up, wide, kneel }` puts them on both ends (`left: false` leaves one out) |
| `breast` | a chimney on the outside of a wall: slated shoulders, corner stones, a stone slab and a cowl |
| `lamp` | a small black bulkhead lamp |
| `gutter`, `pipe` | half round on brackets; a rain pipe with its bend, collars and shoe |
| `ridge`, `slateEdge` | ridge tiles one by one; the ragged edge of the slates at the eaves |
| `cobble` | one boulder of a dry wall, or set on end; about 130 triangles close to, so only for walls beside a photograph's camera |
| `faced` | one stone of a wall seen only from in front, with no back: a pillow of 60 triangles close to, 18 further off. For boulder walls laid stone by stone off a photograph (Gilstone) |
| `block` | a box with its edges taken off, which may lean or turn (`way`): what all the rest is made of |
| in `parts.js` | `dormer` (`trim`, `lip`, `over`, `seams` for sheet lead, `ridge`; a house's dormer takes them in `more`), `bay`, `boxWindow`, `parapet`, `quoins`, `railing`, `skylight` |
| `rolltiles` | clay tiles with a roll, laid one by one close to (`wide`, `rolls` 1 or 2, `courses`, `tones`, `lichen`); flat from further off. Red pantiles of old barns (P1077, P983) |
| `corrugated` | a sheet of corrugated iron or board over a slope from (`o0`, `y0`) to (`o1`, `y1`) (P714) |
| `packed` | a wall of rough granite, every stone its own shape, fitted close with thin pointing: `size`, `big`, `joint`, `swell`, `round`, `tones`, `stain`, `lichen`, `grain`; `skip` for lintels standing out of it. Use it in place of `ashlar` where the stones are not squared (P980, P983). `grain` 0.04 for a wall people stand before, 0.1 for one they don't: a gable at 0.04 is some 60,000 triangles |
| `boulder` | a field stone worn round, smooth close to: gateways and garden walls (P980) |

Which light is ajar, which door colour or pot: by the place, so it is always the same one. **These are guesses** where nobody has said: give `paint`, `door` and `pot` when a photograph shows them.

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
`?made=<id>&ground=<its height>&eye=&to=&fov=` draws a real one from where a photograph was taken. Real houses made this way: `src/scenery/made/highertown.js`, `middletown.js` (old barns and sheds), `ashvale.js` (rough granite, a clear glasshouse), `dolphinhouse.js`, `stmarys.js`, `pentland.js`, `bryher.js`, `paintedterrace.js` (three under one roof), `spanishledge.js` (two joined houses, dormers through the eaves), `silverstreet.js` (a row of five of one plan: small slates of many colours hung one by one with a scalloped course under the windows, piers of single stones, shallow bow windows, boarded gablets breaking the eaves; `ashlar`'s `rough` breaks each stone's face as a split one, a door's `plate` places its letter plate), `baytree.js` (rubble cottage, stone porch, cottage garden: `berries` over a bush, `lavender`), `maryshall.js` (a hotel: hipped slates, square bays, a great stack with its flue, wings, tables on the lawn; `cross`, `rear` and `lid` make its many plain walls and flat roofs in a line each; `blossom` and `copperleaf` for small trees seen through), `claremont.js` (rough granite under new boards), `belmont.js` and its twin `avoca.js` (villas with raised corner blocks and canted bays, both from `src/scenery/kit-villa.js`: `cantedBay`, `raised`; Avoca adds a hipped roof under red tiles, a drive, a bed behind a boulder wall and `buggy.js`, the golf buggy), `appletree.js` (a glazed gable standing forward, a flat lid behind the ridge, a rubble screen, woven chairs), `chycarn.js` (cedar boards in a gable, flush cedar dormers, a porch wing, a flagged terrace), `altamira.js` (a square granite house: two-storey canted bays of varnished timber, boxed eaves, a hipped roof with a wing running into it, an ivied bank: `clippedHedge` with `leaf`, `under` and `back`), `prospect.js` (a white street front: dormers whose faces stand in the wall and break the gutter, a square bay under small stone slates laid one by one, a street lamp on its bracket), `neaptide.js` (smooth white under a long low tiled roof drawn course by course, rails of clear glass, a boarded garage, a glazed lean-to, a drive of single setts; `roundbush`, `camellia`, `gladioli` in garden.js), `oldtown.js`, `clarence.js` (a garden wall with a rounded top, cabbage palms on trunks of their own), `pennlyon.js` (a flat-lidded dormer, a deck, two houses under one roof), `peacehaven.js` (a flat-roofed wing with a water tank, a square hipped block, a lean-to under grey sheets, washing on a rotary airer, two old palms of many trunks with their heads placed one by one, a shed), `seaspray.js` (a dormer flush with its wall, solar panels, a slatted gate), `smugglersride.js` (a slate mansard laid slate by slate, two dormers under one lid, a stone porch with steps behind a wall), `carronchalet.js` (a boarded chalet whose end walls run out as leaning fins), `harbourlights.js` (granite stones read off a photograph one by one, piers and hung slate, timber balconies), `bellrock.js` (dormers with hipped caps and slate-hung cheeks, raised corner blocks, cut letters 3 cm thick, spearhead railings, a wrought-iron arch with rings and a lantern), `honeysuckle.js` (oiled boards over render and rubble, a timber stair, a court of flags laid one by one, a table and chairs, a barn with a boarded gable), `belmont.js` (raised corner blocks, windows and bays under curved heads, flower boxes, a stone frog). `segment` in `src/scenery/kit.js` turns a square hole into one with a curved head, `carriageLamp` hangs a lantern, `timber` is bare or oiled wood whose grain follows the piece; `shiplap`'s `vary` lets one board differ from the next. Furniture for their gardens: `dining`, `teaset`, `deckchair`, `seat`, `bench` (the same in oiled brown, its back boarded across), `redbench` in `src/scenery/garden.js`; `hydrangea`, `cabbage` (an old forked cabbage palm) and `mophead` (a young one, a single mop), `crown` (a palm's head alone, for a trunk made by hand), `clipped` (the clipped head of a small tree, its stems made by hand), `palehydrangea`, `euryops` (a bush under yellow daisies), `whiteagapanthus`, `leafy` (a bright small shrub), `petunias` and `darkpetunias` (flowers to lay over one), `straps` (agapanthus in leaf) and `alyssum` grow there too; `spindle`, `russet`, `daisies` and `stonecrop` are small leaves or flowers to lay over a `bush` at the same place; `picnic` (a picnic table) and `armchair` (dark folding slats, high back), `darkcrown` (an old palm's head; `shadecrown` is one deep in its shade), `plume` (its brown flower heads), `euonymus`, `rosemary` and `hebe` (close clipped shrubs) are from P1412 and P1402. `clippedHedge` takes `coat`, the share of its leaves, for a big one. Where the survey runs the ground up between close houses, sink it with a ring in `feet.js`; where a yard is paved, add a path of kind 2 so no grass grows in it.
`src/scenery/cannon.js` is a ship's gun on its truck carriage, to stand anywhere: `cannon(m, frame, u, o, ground, { turn, up })`. Rockery plants from P1481, in `garden.js`: `iceplant` and its colours `redice`, `purpleice`, `paleice`, `iceleaves` (its shaded side, nearly all leaf), `yellowcrop` (a yellow-green stonecrop) and `arctotis` (silver-leaved daisies); `teak` is `seat` in red-brown, a chair at `size` 0.6. For the plain level pass `plant` level 1: these cushions are 100 times lighter there.
`slipcottages.js` has `boarded`, a wall of upright boards of uneven tone round its openings; `slipterrace.js` has `wing`, a gabled wing that dies into another roof, and `lean`; `slipground.js` has `paving`, bricks laid within any outline.
`graniterow.js` is three cottages under one roof (Puffin, Tern, Kittiwake), one function with a table of differences. It has `wall`, a garden wall of rough stone with stones set along its head, `flags`, `slats`, and `behind`, rows of clipped hedge with palms.

`theforge.js` has a way to lay rough granite that another old cottage could use: every stone is its own block, and each wears the face of one whole stone cut out of the scanned wall (`FACES`, `skin`), so it has real grain and no scanned joint runs across it. `clad` does the same for a chimney's blocks. Its stones were read off photographs into `theforge.gen.js`. Bracken is the plant `fern` in `garden.js`.

`flyingboat.js` has parts another beach could use: `crag` (a split granite block), `growth` (low plants all over a bank, laid on the survey's heights), `trunks` (a wall of split logs with steps through it), `flight` (one flight of wooden steps with rails), `mat` (a lumpy sheet of low growth between any two lines over any land: lawn, green bank or dry grass, by its options), `bars` (thin iron railings).
`src/scenery/drywall.js` has `boulderWall`: a wall of beach boulders laid dry along a line, for one face and its top, in front of the low core of a mapped wall or of a bank (Coastguard Cottages, St Agnes: `coastguards.js`, garden and lane in `coastguardgarden.js`). Plants made for it, in `garden.js`: `silverbush`, `sourfig`, `rustcrop` (a red-tipped stonecrop), `mirrorbush` and `agapleaves` (agapanthus with no flower).
`sandpiper.js` (Harbourside: a harbour front of two stone blocks round a white court, and a street front with stacked bays, a pillared porch and dormers that break the eaves; `lift` raises one side of a house measured apart from the other, `pavement` lays flags and a kerb on the survey's slope). `grenofen.js`: `flags` (broken paving, each stone what lies nearest its own middle, inside any outline), `tamarisk` (crooked stems with fine sprays), a hollowed granite trough, `wall` (rough granite between two points, with stones along its top), a balcony of upright boards. `garden.js` has `reddeckchair`, `whitedeckchair` and `deadheath`, a cushion that has died back.
Not in the kit yet: shop fronts, garden gates (one of pales in `stmarys.js`, one of slats in `seaspray.js`, one of iron in `bellrock.js`), stone lintels with a cut face.

## In Blender (`tools/close/`)

`building.py`: walls of real stones, boarding, corrugated sheets, pantiles, slates (any length; `gauge`, `wide`), gutters. `house.py`: `slope` (slates down one side of a roof), `stack` (chimney and pots), `sash`, `rooflight`, and `glass(name)`, which writes the panes. `looks.py`: surfaces.
A part made for one model that another could use is moved there.
