# The kit's settings
Made by `node tools/kit/index.mjs` from the source. Do not edit. What each part is for: [parts.md](parts.md). `f` is a Frame (u along the wall, o out of it, y up), sizes are metres, what stands after `=` holds when you say nothing. Look for the part's name here before opening its file.

## On the maker: `m.wall(f, ...)` (parts.js)
- `flat(f, points, out, look)`
- `box(f, u0, u1, o0, o1, y0, y1, look, { under = false, back = false } = {})`
- `wall(f, { u0, u1, o = 0, y0, top, look, holes = [] })`
- `opening(f, o, { u0, u1, y0, y1, style = 'cross', deep = 0.13, sill = true, lintel = null, surround = null, ...more }, look)`: surround: { look, w, sill }: a flat band of stone round it on every side, and a thicker stone under it
- `window(f, o, { u0, u1, y0, y1, style = 'cross', frame = 0.065, look = white, ...more })`
- `door(f, o, d)`
- `porch(f, o, p)`
- `coping(f, o, p)`
- `sashBay(f, o, p)`
- `lightWall(f, o, p)`
- `streetDoor(f, o, p)`
- `breast(f, o, p)`
- `lamp(f, u, o, y, look)`
- `dormer(f, o, { u0, u1, y0, y1, peak = 0, into = 2.5, wide = 0.22, style = 2, look = white, cheeks = look, cover = COVERS.slate, foot = 0.9, trim = look, lip = 0.12, over = 0.1, seams = false, ridge = null, eave = 0.16, ...more })`: eave: how far over the window's head its roof begins; below 0 the window runs up into the gable. trim: the boards up its gable; lip, over: how far its roof stands out at the sides and before; seams: rolls in sheet lead
- `roof(f, { u0, u1, mid = 0, ridge, front, back, cover = COVERS.slate, eaves = 0.2, gutter = true, tiles = lichen, spout = black, hip = {} })`: hip: { left, right }: how far in from that end the ridge begins, where the roof falls to the end too
- `parapet(f, { u, wide = 0.32, mid = 0, ridge, front, back, y0, look, rise = 0.24, band = 0, cope = coping, capped = lichen })`: band: only this much of its faces under the roof's line, where a wall with windows stands behind
- `boxWindow(f, o, { u0, u1, y0, y1, deep = 0.42, peak = 0.85, into = 2.2, cover = COVERS.slate })`
- `bay(f, o, { u0, u1, y0, y1, deep = 0.7, splay = 0.6, lights = 4, cap = 0.9, cover = COVERS.slate, shelf = coping })`
- `quoins(f, { u, o, y0, y1, way = 1, look = coping, high = 0.3 })`
- `pipe(f, u, o, y0, y1, look = black)`
- `railing(f, line, y, { high = 1.05, gap = 0.135, board = 0.085, look = tarred } = {})`
- `chimney(f, { u, o, y0, y1, l = 0.9, w = 0.55, look, pots = 2, ...more })`
- `skylight(f, { u0, u1, mid, ridge, o, y, from, to, bar = false, sash = SASH })`

## kit.js: `window(m, f, ...)`
- `chance(n)`
- `block(f, u0, u1, o0, o1, y0, y1, look, { c = 0.004, back = false, way = same } = {})`
- `window(f, o, { u0, u1, y0, y1, style = 'cross', frame = 0.065, look, make, ajar = true, bars, seed })`
- `doorPaint(f, u, y)`
- `door(f, o, { u0, u1, y0, y1, kind, look, frame = white, step = true, panes, pane = [0.16, 1.3, 1.67], lock: side, plain = false, boarded = false, straps = true, metal = BRASS, plate, platelook = metal, leaves = u1 - u0 > 1.25 ? 2 : 1 })`
- `chimney(f, { u, o, y0, y1, l = 0.9, w = 0.55, look, pots = 2, pot, clay: fired, drip = true, cope = STONE, plain = false })`
- `brickStack(f, { u, o, y0, y1, w = 0.45, l = 1.1, bricks, mortar, pots = 2, pot = 'rolled', clay = CLAY[1], foot = 0, footing = LEAD, seed = 1 })`
- `archHoles({ u0, u1, spring, foot })`
- `archDoor(f, o, { u0, u1, y0, y1, spring, deep = 0.45, band = 0.13, out = 0.035, foot, look, sill = STONE, paint: leaf, kind = 'panel', reveal = look, lock })`
- `hippedDormer(f, o, { a0, a1, u0, u1, y0, step, eave, rise = 0.4, glass: [g0, g1, h0, h1], roof, look = white, cheeks, cover, style = { split: [], grid: [3, 4] }, make = 'sash', ajar = false, cap = LEAD, lip = 0.03 })`
- `gutter(f, u0, u1, o, y, look, way = 1)`
- `pipe(f, u, o, y0, y1, look, o1 = o)`
- `ridge(f, u0, u1, o, y, fall, look, { long = 0.45, r = 0.13 } = {})`
- `slateEdge(f, u0, u1, o, y, fall, look, { wide = 0.28, way = 1 } = {})`
- `rolltiles(f, { u0, u1, mid, ridge: top, o, y, wide = 0.33, courses, rolls = 2, high = 0.032, tones, lichen, far, seed = 1, from = () => u0, to = () => u1, skip = () => false, thick = 0.02, dark = DARK, vary = 1 })`
- `corrugated(f, { u0, u1, o0, y0, o1, y1 }, look, { pitch = 0.076, deep = 0.018, seed = 1, vary = 0.16, under = { layer: LAYER.concrete, color: lin(0x3f3d39) } } = {})`
- `glazing(f, o, { u0, u1, y0, top, at = [], rails = [], look = white, w = 0.075, seed = 90 })`
- `lightWall(f, o, { u0, u1, y0, y1, at = [], rail, w = 0.075, look = white, vents = look, ajar = [], sill = 0.13, seed = 60 })`
- `coping(f, o, { mid = 0, top, ends, up = 0.13, wide = 0.3, thick = 0.12, over = 0.04, long = 0.85, kneel = 0, look = STONE })`
- `breast(f, o, { u, w = 1.7, neck = 1.3, deep = 0.55, into = 0.35, y0, y1, y2, y3, look, corners, cope = STONE, slab = 0.16, pot = 'cowl', slates = { layer: LAYER.slate, color: lin(0x565a5f) } })`
- `lamp(f, u, o, y, look = black)`
- `porch(f, o, { over = 0.12, surround, frame, wide = 0.92, u0, u1, y0, deep = 1.4, high = 2.1, rise = 0.6, kind = 'gabled', wall, cover, look = white, door: where = 'front', leaf, doorLook, glazed, foot = 0.5, tiles, blind = false, trim = look })`
- `ashlar(f, wall, { tones, look: far, mortar, high = [0.24, 0.4], long = [0.35, 0.95], seed = 1, low = 0, joint = 0.011, rag = 0, vary = 0.24, skin = LAYER.concrete, swell = 0, split = 0, rough = 0, skip = [], fill = false } = {})`
- `packed(f, wall, { tones, look, mortar, size = [0.42, 0.26], big = 0.14, joint = 0.016, swell = 0.045, round = 0.6, stain = null, lichen = null, vary = 0.22, grain = 0.05, skip = [], seed = 1 })`
- `boulder(f, u, o, y, [l, w, h], turn, seed, { tones, lichen = null, sides = [18, 9], square = 0, rough = 0.05, way = null, cut = 0 })`
- `segment(f, w, { o = 0, rise = 0.12, look, paint = null, depth = 0.13 })`
- `carriageLamp(f, u, o, y, out = 0.16)`
- `timber(f, hex, way = 'u', seed = 0)`
- `shiplap(f, { o = 0, y0, y1, span, holes = [] }, look, { high = 0.185, thick = 0.02, seed = 1, vary = 0.06 } = {})`
- `outset(plan, g)`
- `moulding(f, plan, line, look)`
- `dentils(f, plan, g, y0, y1, look, { pitch = 0.062, out = 0.022 } = {})`
- `castRail(f, { u0, u1, o = 0, foot, rail, gap = 0.155, look = black, ends = [true, true] })`
- `sashBay(f, o, { u0, u1, deep = 0.6, splay = 0.5, y0, y1, look = white, style = { split: [], grid: [2, 2] }, ends = style, post = 0.1, rail = 0.13, head = 0.3, foot = null, top = true, cap = null, reeds = 0, lead = LEAD, teeth = true })`
- `streetDoor(f, o, { u0, u1, y0, y1, pil = 0.33, out = 0.2, deep = 0.18, foot = y0 - 0.3, top, plinth = 0.46, look = white, paint: leaf, kind = 'panel', knocker = true })`
- `tub(f, u, o, y, size = 0.42, look = CLAY[0])`
- `faced(f, u0, u1, o, y0, y1, out, seed, look)`
- `cobble(f, u, o, y, [l, w, h], turn, seed, skin)`

## recipes.js, finishes ([recipes.md](recipes.md))
- `lichen({ ridge = 0.8, all = 0.12, left = 0, right = 0, long = 10, seed = 1 } = {})`
- `pantiles(f, { u0, u1, top, foot, wide = 0.3, gauge = 0.34, clay = [0x73442e, 0x6a3d2a, 0x7b4933, 0x623929], growth = [0x9b6728, 0x8f5c28, 0xa3702e, 0x7e5a33], grown = lichen(), under = 0x2b221d, thick = 0.05, seed = 1 })`
- `slated(f, { left, right, top, foot, wide = 0.28, gauge = 0.2, slate = [0x5c5a55, 0x65625b, 0x545350, 0x6c675d], growth = [0x8a7434, 0x95803c, 0x7c6a38, 0xa08a48], grown = lichen(), thick = 0.03, seed = 1, backed = true })`
- `granite(f, wall, kind = 'coursed', more = {})`
- `oldBoards(f, { u0, u1, o = 0, y0, y1, way = 'y', wide = 0.15, gap = 0.007, thick = 0.022, wood = OLD_WOOD.silver, loose = 1, nails = true, seed = 1 })`

## kit-villa.js
- `raised(f, look, high = 0.3)`
- `cantedBay(f, a, { wide, splay, deep, ground, band, top, lid, over, win, rise, look, foot, trim, paint, lead, sill, cornice, plain, depth = 0.13, each })`

## kit-gothic.js
- `head(a, n = 7, grow = 0)`
- `pointedHoles(a, steps = 5)`
- `pointedStones(f, a, { n = 5, wide = 0.38, out = 0.07, deep = 0.16, tones, mortar, seed = 1, jambs = [0.18, 0.4], high = 0.34, foot = a.y0 })`
- `pointedWindow(f, a, { lights = 2, rows = 4, cols = 1, transom = true, leaded = 0, paint, deep = 0.14, p = 0.07, bar = 0.045, glass = null, seed = HALL })`
- `roundHoles(c, y, r)`
- `roundVent(f, { c, y, r, wide = 0.3, stones = 20, boards = 8, paint, tones, mortar, seed = 1, slats = paint })`

## kit-inn.js
- `bulbs(f, points, { every = 0.32, sag = 0.05, r = 0.024 } = {})`
- `canopy(f, { u, o, half = 1.8, y, edge, peak, turn = 0, look = CANVAS, wood = OAK, lit = true })`
- `basket(f, u, o, y, { r = 0.27, out = 0.34, leaf = [0x59693f, 0x46552f, 0x6c7a4c, 0x8b9168], bloom = [0xe6dfd8, 0xc9a5b4], seed = u * 7 } = {})`
- `easel(f, u, o, y, { turn = 0, wide = 0.62, high = 1.05 } = {})`
- `seat(f, u, o, y, { turn = 0, wide = 0.58, wood = TEAK, back = 0.92 } = {})`
- `slatTable(f, u, o, y, { turn = 0, long = 1.4, wide = 0.85, round = false, wood = TEAK } = {})`
- `furled(f, u, o, y, { top = 2.6, look = of('render', 0xd6cdb6), wood = OAK } = {})`
- `dome(f, u0, u1, o0, o1, y, { up = 0.16, rise = 0.16, kerb = of('render', 0xd9dad8), look = { ...white, color: lin(0xdfe6ea) } } = {})`
- `louvredPot(f, u, o, y, { high = 1.0, look = of('render', 0xcdbd9a), cap = of('render', 0x6e2b28) } = {})`

## drywall.js and garden.js
- `boulderWall(f, line, { looks, side = 1, wide = 0.6, size = 0.42, seed = 1, round = false })`
- `clippedHedge(points, { high = 1.8, wide = 1.1, tint = [0x46602c, 0x3a5226, 0x56703a, 0x2f4520], under = 0x263518, leaf = 1, back = 1, coat = 1 }, level)`
- `plant(mesh, rows, level, bare = false)`

## A frame (parts.js)
- `at(u, o, y)`
- `across(u, o, way)`
- `back(u = 0, o = 0)`

## Plants and furniture for `garden` rows (garden.js)
`flax`, `fern`, `agapanthus`, `tuft`, `bush`, `clipped`, `goldconifer`, `darkconifer`, `creeper`, `gazania`, `iceplant`, `purpleice`, `arctotis`, `mesem`, `beet`, `potato`, `marigold`, `fuchsia`, `roses`, `spindle`, `purplebush`, `russet`, `laurel`, `bankalexanders`, `valerian`, `olearia`, `heathery`, `greenechium`, `pinkdaisies`, `glossleaf`, `tussock`, `rugosa`, `darkpetunias`, `daisies`, `turfdaisies`, `euonymus`, `rosemary`, `featherbush`, `camelliatree`, `silverbush`, `sourfig`, `rustcrop`, `silvermat`, `goldmat`, `pelargonium`, `pinkpelargonium`, `daisybush`, `goldheath`, `mirrorbush`, `bluebells`, `agapleaves`, `berries`, `lavender`, `blossom`, `copperleaf`, `hebe`, `plume`, `alyssum`, `straps`, `camellia`, `gladioli`, `montbretia`, `echium`, `alexanders`, `wintertree`, `echiumclump`, `echiumleaves`, `fatsia`, `aeonium`, `greenaeonium`, `hanger`, `capedaisies`, `geranium`, `rosettes`, `shoots`, `palmclump`, `oldpalm`, `treeechium`, `cordyline`

- `greenflax`: the plain green kind, old leaves going straw (P1210)
- `whiteagapanthus`: the white kind (P1494)
- `evergreen`: a tall shrub clipped by a door, bright leaves: several make a column (P1370)
- `goldball`: a shrub with gold in its new leaves, kept as a ball (P1130)
- `redice`: crimson
- `yellowcrop`: a stonecrop with yellow-green rosettes
- `iceleaves`: its shaded side, nearly all leaf
- `paleice`: going over
- `palm`: dead: how far down its fronds are green, of 1; wide: how thick its trunk is; reach: how long its fronds are
- `euryops`: a bush hidden under yellow daisies (P400, P1398)
- `poker`: red hot pokers over a tuft of straps
- `palehydrangea`: faded pinks over a coat of leaves (P400)
- `fadedhydrangea`: purple and mauve heads going brown among leaves turning red (P1413)
- `hydrangea`: florets: more than 26 makes each head of smaller ones, less even, as they look going over
- `flecks`: `low`: how high it stands for its size; under 0.6 a flat carpet, as thick in the middle as at its edge
- `stonecrop`: (P1393)
- `hogweed`: the same habit under white heads (P716)
- `deadheath`: a cushion that has died back, grey-brown (P1517)
- `leafy`: a small shrub under a coat of bright leaves
- `bramble`: brambles: small dark leaves, a few of them new (P1707)
- `petunias`: over a `bush` in a flower box (P1478)
- `redpetunias`: red and a few pale ones among their leaves (P1406)
- `pinkice`: the brighter kind beside `purpleice`, crimson buds among it (P1374)
- `goldpetunias`: yellow and violet (P1406)
- `fewdaisies`: the same with more leaf than flower, magenta ones among them
- `redfuchsia`: a hardy fuchsia grown tall: small leaves, red bells hanging (P1559)
- `maroonleaf`: a shrub with dark red leaves (P1160)
- `cloud`: leaves and flowers all through a ball `size` across its half, not only on its skin
- `creamplume`: a cabbage palm's flower head, full out (P1466)
- `tanplume`: the same going over (P1466)
- `roundbush`: a dense round shrub kept in shape (P1522)
- `purpleechium`: the same in flower (P1230)
- `blueechium`: pride of Madeira: a shrub of grey leaves, a blue spike on every shoot (P1317)
- `golddaisies`: the same under gold daisies (P1295, P1352)
- `magentadaisies`: the same in full flower (P1302)
- `bronzeflax`: P1309
- `blueflax`: blue-green swords (P1309)
