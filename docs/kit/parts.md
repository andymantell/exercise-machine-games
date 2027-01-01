# The kit's parts

What there is and what it is for. Every setting with what it is when left out: [settings.md](settings.md). Walls of granite, pointing, lichened tiles and old wood that have been tried: [recipes.md](recipes.md). Who has used what: [houses.md](houses.md).

**Parts are in families, one file each, in `src/scenery/kit/`.** Every part with its settings and a line on what it is: the head of [settings.md](settings.md), which is made from the files themselves.

| Family | What is in it |
|---|---|
| `basics.js` | `of`, `gloss`, `paint` (colours), frames and openings turned for a side or back wall, `edged` boxes, `built` |
| `windows.js` | presets for what a wall leaves open, sills, lintels, bands and boards round openings, bow and shop windows, french doors, shutters, leaded and pointed windows |
| `roofs.js` | slopes of slates or tiles, whole roofs in two slopes or hipped, half hips, lean-tos, ridges, bargeboards, verges, vents, sun panels |
| `chimneys.js` | shafts, stacks, pots, cowls |
| `walls.js` | stone, boards of every sort, hung slates, corner stones, lichen, piers, side and back walls, broken walls, a whole gabled block and its wings |
| `porches.js` | porches, balconies, garden rooms, flat-roofed rooms, sheds |
| `yardwalls.js` | garden walls, dry walls, boulders, banks, fences, gates, screens |
| `metal.js`, `ground.js`, `fittings.js` | railings and steps; flags, slabs and brick; aerials, dishes, lamps, wires, gutters, signs, name slates, meters |
| `vehicles.js` | minibuses, a small car, light aircraft parked up |
| `concrete.js` | bare concrete cast in one piece, as gun platforms and lookouts are: `castMass` a wall or slab on any plan with a worn edge, `wallRing` and `softCorners` for its plan, `castSlope` with notches, `castSteps`, `castCrack`, `castStain` |
| `churchyard.js` | gravestones with eleven and more heads, crosses on steps, broken crosses, kerbs round graves, posts with chains, a hung bell |
| `furniture.js`, `planting.js` | chairs, tables, parasols, barbecues, airers, wheels; the plants of a place, palms and other plants drawn by themselves |
| `quayside.js` | pallets, lobster pots, steel tanks |
| `seawalls.js` | sea walls of any cross-section in concrete and laid stone, piers of slabs, crash barriers, chains on posts; a painted skin over them (`coatOf`), hanging weed (`hungWrack`) |
| `lettering.js` | the words on signs |
| `forts.js` | parapets with openings for guns, a gateway with a low stone arch, rough squared walling seen from near, a barred door |
| `shopfronts.js` | old painted shop fronts: canted bays on turned posts, leaning name boards, canopies, cast-iron cresting, consoles, pilasters, glass lights in the pavement |

Below are the parts of `kit.js`, which windows, doors, chimneys and gutters go through by themselves at level 3, and a few more.

| Part | Choices |
|---|---|
| `window` | any size. `style`: `one`, `tall`, `pair`, `cross`, a number of lights, or `{ split, vent, grid, head }` (`head: [across, up]`: small panes in the light that opens at the top); `make`: `sash` or `casement` (by its shape if not said); `bars: [across, up]`; `paint` (`PAINTS`); `net: true` in the style hangs lace behind the lower sashes, `net: 'full'` behind both, `curtains: false` leaves the glass dark and bare; one in six has a light standing ajar (`ajar: false` stops it, a number says which light stands open) |
| `door` | `farm` (small panes over upright boards), `boards` (`straps: false` for no iron hinges across), `stable`, `panel`, `half`, `glazed`, `twin` (two tall lights over two panels), `slit` (flat, with a small upright `pane: [wide, foot, head]`; `boarded` makes it of upright boards), `garage`; `paint`; two leaves over 1.25 m wide, or `leaves`; `lock`, the side its handle is on; `plain`, one flat panel as plastic doors have; a step |
| `chimney` | any size and finish; `pots`; `pot`: `roll`, `taper`, `tall`, `short`; `drip` slates; `clay`: a colour of `PAINTS`, or a look, for its pots; `plain`: one block, with no courses standing out round its top |
| `brickStack` | a stack of brick laid brick by brick close to, its head stepping out, with a row of rolled pots on a `foot` of lead (Spanish Ledge) |
| `archDoor`, `archHoles` | a door set deep in a round-headed opening, with a fanlight, a plastered band round it and its own reveal; `archHoles` gives the holes to cut in the wall |
| `hippedDormer` | a small dormer flush with the wall that breaks up through the eaves, wide at its head, under a little hipped roof; with `y0` and `step` just over the slates it stands wholly on the slope (`maryshall.js`, `lowerstrand.js`); `make: 'casement'` for two lights, `lip` for a wider roof |
| in `kit-gothic.js` | chapel windows (`methodistchurch.js`): `pointedWindow` is a tall pointed one with curved bars in its head, or `leaded`; `pointedStones` its dressed stones and arch, `pointedHoles` the holes to cut, `head` the outline of its arch (for a door too); `roundVent` and `roundHoles` a round louvred opening high in a gable |
| in `kit-bicycle.js` | `bicycle`: a bicycle or a `tandem`, `low` to step through, with a wire `basket`, to lean on a wall or stand at a kerb (`lowerstrand.js`) |
| `porch` | `gabled`, `lean` (both closed, with windows and a door to the front or side), `open` (posts), `hood` (brackets); its own wall and cover, `trim` for its boards, `blind` for no side windows, `over` for how far its roof stands out, `surround`; or `glazed: { dwarf, n, sides, rails, side, from, leaf, panes }` for one of glass over a low wall |
| `slabCanopy`, `sharedPorch` | a thin flat concrete canopy along a front; a flat-fronted stone porch that two doors share (`pinkterrace.js`) |
| `steppedRoof` | a roof of the 1960s: flat in front, a step with a row of windows, one slope down behind (`pinkterrace.js`) |
| `glazing` | glass in a painted frame cut to a sloping top, with posts and rails where asked: porches, gables, garden rooms |
| `lightWall` | the glass wall of a garden room: tall lights between posts `at`, a row of small ones hung at their heads over `rail`, `ajar` for those that stand open |
| `sashBay` | a splayed bay of sashes with a sill, dentils, cornice and lead top, over a `foot` of any finish; two can stand one on the other (`top: false` on the lower); `cap: { y, in, over, look }` gives it a hipped top of slates in place of lead, `reeds: 3` beads up its corner posts (Church Street) |
| `castRail` | cast-iron railings set in a wall's top, as Victorian terraces have: round bars, a diamond knob and a spearhead on each, a turned post at either end (`ends`); `foot` and `rail` may be sums of u (Church Street, P1493) |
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
| in `parts.js` | `dormer` (`trim`, `lip`, `over`, `seams` for sheet lead, `ridge`, `eave: -0.1` for a window that runs up into the gable, with `segment` for its curved head; a house's dormer takes them in `more`), `bay`, `boxWindow`, `parapet`, `quoins`, `railing`, `skylight` |
| `rolltiles` | clay tiles with a roll, laid one by one close to (`wide`, `rolls` 1 or 2, `courses`, `tones`, `lichen`); flat from further off. Red pantiles of old barns (P1077, P983) |
| `corrugated` | a sheet of corrugated iron or board over a slope from (`o0`, `y0`) to (`o1`, `y1`) (P714) |
| `packed` | a wall of rough granite, every stone its own shape, fitted close with thin pointing: `size`, `big`, `joint`, `swell`, `round`, `tones`, `stain`, `lichen`, `grain`; `skip` for lintels standing out of it. Use it in place of `ashlar` where the stones are not squared (P980, P983). `grain` 0.04 for a wall people stand before, 0.1 for one they don't: a gable at 0.04 is some 60,000 triangles |
| `boulder` | a field stone worn round, smooth close to: gateways and garden walls (P980) |
| `lappedBoards` | upright boards, every other one laid over its neighbours' edges, each its own grey (the quay hut on Church Quay, Bryher) |
| `tubeRail` | a rail of black tube with a mid rail, its posts given as places; two pale bands from afar |
| `buoyBox` | the red housing of a lifebuoy, on a wall |
| `castPanels` | the cast concrete wall of a quay in panels, with open joints and a green tide line |
| `proppedLight` | a small roof light standing open on its stay |
| `pallets`, `creels`, `steelTank` | what stands in a working yard: pallets and lobster pots in stacks, a galvanised tank |
| `seedHead`, `climber` | agapanthus gone to seed; shoots of bramble up a wall |
| `sward` in `thicket.js` | long grass blade by blade over a ring; `fine: true` beside a photograph's camera |

Which light is ajar, which door colour or pot: by the place, so it is always the same one. **These are guesses** where nobody has said: give `paint`, `door` and `pot` when a photograph shows them.

## More parts, furniture and plants

`segment` in `src/scenery/kit.js` turns a square hole into one with a curved head, `carriageLamp` hangs a lantern, `timber` is bare or oiled wood whose grain follows the piece; `shiplap`'s `vary` lets one board differ from the next. Furniture for their gardens: `dining`, `teaset`, `deckchair`, `seat`, `bench` (the same in oiled brown, its back boarded across), `redbench` in `src/scenery/garden.js`; `hydrangea`, `cabbage` (an old forked cabbage palm) and `mophead` (a young one, a single mop), `crown` (a palm's head alone, for a trunk made by hand), `clipped` (the clipped head of a small tree, its stems made by hand), `palehydrangea`, `euryops` (a bush under yellow daisies), `whiteagapanthus`, `leafy` (a bright small shrub), `petunias` and `darkpetunias` (flowers to lay over one), `straps` (agapanthus in leaf) and `alyssum` grow there too; `spindle`, `russet`, `daisies` and `stonecrop` are small leaves or flowers to lay over a `bush` at the same place; `picnic` (a picnic table) and `armchair` (dark folding slats, high back), `darkcrown` (an old palm's head; `shadecrown` is one deep in its shade), `plume` (its brown flower heads), `euonymus`, `rosemary` and `hebe` (close clipped shrubs) are from P1412 and P1402. `clippedHedge` takes `coat`, the share of its leaves, for a big one. Where the survey runs the ground up between close houses, sink it with a ring in `feet.js`; where a yard is paved, add a path of kind 2 so no grass grows in it.

Not in the kit yet: garden gates other than `palingGate` in kit/yardwalls.js (one in `stmarys.js`, one of slats in `seaspray.js`, one of iron in `bellrock.js`), stone lintels with a cut face.
