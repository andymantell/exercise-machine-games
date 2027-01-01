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

## The families, src/scenery/kit/: `import { boxSash } from '../kit/windows.js'`
### kit/basics.js
The small things every house made by hand begins with: colours, where a wall faces, and how a house is handed over.

- `of(layer, hex)`: A surface and its colour: of('concrete', 0x8b867b). Names of surfaces: LAYER in textures.js.
- `gloss(hex, as = 'white', rough)`: Gloss paint, plastic or metal of any colour; `as`: the paint of PAINTS whose sheen it has; rough: its roughness, 0 to 255, when that is not right.
- `paint(hex, layer = LAYER.render)`: A colour on a surface given by its number, render if none is said: paint(0xcfc8b8, LAYER.concrete).
- `hexes(list)`: Colours for `tones`: hexes([0x8a7c69, 0x7b6e5c]).
- `mix(a, b, t)`: A colour t of the way from a to b.
- `tint(look, n, by = 0.2)`: The same surface a little lighter or darker, by luck `n`: no two stones alike.
- `xz(f, u, o)`: A place of a frame on the ground, [x, z].
- `placed(f, line, y)`: A line of [u, o] places as [x, z, y], all at height y, as hedges and paths want them.
- `outward(f, u, way)`: A wall that runs outward at u, seen from its `way` side (1 from the right, -1 from the left): its frame g, and s, by which a distance out is turned into g's own u.
- `flipped(s, holes)`: Openings given in the front's own u or o, turned for the frame of a wall seen from behind (s -1) or from the side (`outward`'s s), left to right.
- `mirrored(holes)`: The same for a back wall, in the order they were given.
- `between([ax, az], [bx, bz])`: A wall between two places on the ground [x, z], the first on the left as it is seen from outside; `far` turns a distance measured from its right-hand end.
- `turnedAt(f, u, o, turn)`: A frame of its own for a thing that stands at u, o of f: `turn`, in radians, from the way f looks towards more u.
- `facing(f, u, o, turn)`: The same, turned towards less u.
- `stretch(f, [a, p], [b, q])`: A stretch of wall or fence between two places [u, o] of a frame: [its own frame, u from the first place, looking as f does where it runs towards more u; its length].
- `lineAt(top)`: The height of a line of [u, y] at u: lineAt(line)(u).
- `inside(ring, u, o)`: Is [u, o] inside a ring of such places?
- `landTable(us, os, rows)`: The height of the land from a table of it: us and os are its columns and rows, both rising, rows[j][i] the height at us[i], os[j]; in between it slopes evenly: landTable(us, os, rows)(u, o).
- `edged(c)`: A box whose edges are taken off by c close to, and a plain one from further off: const box = edged(0.008), then box(m, f, u0, u1, o0, o1, y0, y1, look).
- `sheet(look)`: A wall of one finish, for parts that are handed a way to make their walls.
- `built(...draw)`: A house out of the functions that draw it, for made/index.js: { 112233: built(walls, roof, garden) }.
- `raised(by, ...draw)`: The same drawing set `by` metres higher: for a house whose roofs and ground were measured from two different levels.
- `surveyed(grid, u0, o0, step = 2)`: Heights between measured ones: grid[i][j] stands at u0 + i * step, o0 + j * step. Gives (u, o) => y, for paths and gardens that are the model's own over the game's ground.

### kit/chimneys.js
Chimneys: shafts, pots and cowls.

- `chimneyPot(f, u, o, y, high, look, r = 0.12)`: A clay pot, a little wider at its foot and head, `high` tall.
- `shaft(f, u0, u1, o0, o1, y0, y1, look, cap = look)`: A shaft of cement or stone with a course standing out near its top.
- `plainPot(f, u, o, y, { high = 0.55, look = POT, cowl } = {})`: A pot on a stack: a plain red one, with or without a cowl on top.
- `cowl(f, u, o, y)`: A dark cowl on a chimney's pot.
- `lowStack(f, S, u, look, pot, high = 0.52)`: A low stack on a ridge at u, S its { o, y }: rendered, a flat cap, one pot and its cowl.
- `octagon(f, u, o, rings, look, seed = 1)`: A shaft of eight flat sides: rings of [half its width, y].
- `taperPot(f, u, o, y, h, r, look)`: A pot that narrows upward to a collar, h tall and r wide.
- `cementStack(f, u0, u1, o0, o1, { foot, band, top, look, inn = 0.14, rise = 0.1 })`: A stack of bare cement from `foot`: its shaft, a thin course standing out at `band`, more shaft, and a top that slopes in to its pots.
- `oldStack(f, [u0, u1, o0, o1, y0, y1], { far = WEATHERED_FAR, ...more } = {})`: An old stone stack worn to a rounded block, lichen on it; courses: heights of its joints over y0. Two, one on the other, make a stack that steps in.
- `turnedPot(f, u, o, rings, look)`: A pot or cowl of any outline, turned: rings are [[how wide from its middle, height], ...] from the foot up.
- `blockStack(f, u, o, w, l, y0, y1, look)`: A stack that is one block, with nothing standing out round its top: its middle at u, o, w by l.
- `cowledStack(f, u0, u1, o0, o1, foot, neck, top)`: A rendered stack: straight, then a band standing out, from which the cap leans in to its flat top; a black steel cowl of three rings.
- `steppedStack(f, u0, u1, o0, o1, stages, look, pots)`: A stack of old stone: [y0, y1, how much it stands out] a stage.
- `squareStack(f, u, o, l, y0, y1, w = 0.62, look = BUFF, pot = 1)`: A rendered square stack, its middle at u, o: a slab for its cap, lead round its foot, one red pot (pot 0: none).
- `slabStack(f, { u0, u1, o0, o1, foot, cap, tip, look = FLUE, over = 0.13 })`: A rendered stack with a flat slab for its cap, lead round its foot and one red pot, whose top is at `tip`.
- `octagonShaft(f, u, o, r, y0, y1, pot, seed)`: An eight-sided shaft with a moulded foot and head, and a short pot.
- `laidStack(f, { u0, u1, o0, o1, y0, y1 }, w, { look, high = 0.06, hip = 0, over = 0.08 }, pots, clay, seed = 1)`: A stack whose four sides are made by `laidWall` (w, or side => w where they differ: front, back, left, right), under a slab of `look`; hip: how far the slab leans in to its top; pots: [u, o, kind].
- `coursedStack(f, u0, u1, o0, o1, y0, y1, pots, { how = ANCIENT, band = y1 - 0.45, seed = 1, high = 0.45, cowl = false } = {})`: A stack of the house's own stone: coursed on its four sides, a band standing out, a head of cement drawn in, and its pots.
- `ridgeStack(f, S, u0, u1, look, pot = CLAY_RIDGESTACK)`: A stack on a ridge from u0 to u1, S its { o, y }: a slate cap and one ringed pot.
- `pipeStem(f, u, o, y0, y1, r, look, cap)`: A round upright pipe from y0 to y1, r its radius, with a small hood if `cap`.
- `drumCowl(f, u, o, y, pot, { look = STEEL, wide = 0.5 } = {})`: A short clay pot with a steel cowl on it: a pipe across, an upright open drum at each end, in the shape of an H (P1190). y: the top of the stack; the drums stand `wide` apart along u.
- `wornStack(f, [u0, u1, o0, o1, foot, top], { look = WORN, skirt, pots = [], clay = RED, slump = 0.01, r = 0.105 })`: A stone stack rendered over long ago: one course standing out near its top, mortar drawn in round the pots, a skirt where it leaves the slates at height `skirt`. pots: [[u, o, high], ...]; slump: how far the mortar draws in, more for one rounded off.
- `louvredPot(f, u, o, y, { high = 1.0, look = of('render', 0xcdbd9a), cap = of('render', 0x6e2b28) } = {})`: A cowl of thin rings, one over another, as stoves and gas fires have, on a fired pot.
- `lichenedStack(f, u0, u1, o0, o1, { foot, top, slab, how = LICHENED, seed = 1 })`: A stack of old granite blocks gone gold with lichen, a course of slabs standing out at `slab` if it has one (P1226, P1266). Give its pots yourself.
- `tiledPot(f, u, o, y, { high = 0.42, r = 0.12, look = of('concrete', 0x8c4332), way = 'o' } = {})`: A clay pot with a half-round ridge tile laid over its mouth on two bits of brick to keep the rain out (P710). way: the way the tile runs, 'u' or 'o'.
- `partyStack(f, u, [o0, o1], y, top, look, { wide = 0.58, pots = 3, clay = of('pantile', 0x9a5a40), high = 0.28 } = {})`: A plain broad stack that stands on a ridge across the wall between two houses (Church Street, P24, P22): cement, a thin course near its top, short pots in a row along o. y: the ridge.
- `corbelFoot(f, { u0, u1, out, y, drop = 0.34, tongue: [wide, high] = [0.34, 0.42], look, proud = 0.03 })`: The foot of a stack that stands out on a wall above the ground (the Strand's Catholic church, P182, P668): a broad course under the shaft, and below it a narrow tongue with a round end. u0, u1: the shaft's sides; out: how far it stands from the wall; y: the shaft's foot; drop: how deep the broad course is, tongue: [its width, its height]; proud: how far the course stands out past the shaft.
- `shoulderedStack(f, { u, o, l = 1.0, w = 0.6, y0, y1, y2, pot = 0.65, look, clay })`: A low stack of cement whose shoulders draw in steeply to one square pot (the Strand, P207, P80). u, o: its middle; l, w: along u and o; y0: its foot, y1: where it begins to draw in, y2: under its pot.

### kit/church.js
What churches are built with: mouldings over pointed openings, weathered set-offs on piers, corbel tables, louvres of a belfry, stained glass, a tower's clock, crosses on gables.

- `hoodMould(f, p, { gap = 0.16, wide = 0.1, out = 0.1, stops = [0.26, 0.26], within = [-Infinity, Infinity], look = MOULD })`: The stone moulding that throws the rain off a pointed or round opening p (`pointedArch`, `roundArch`), with a short level stop at each foot (P394). gap: how far outside the opening it begins; wide: how broad; out: how far it stands out; stops: how long its level foot is at the left and the right, 0 for none; within: [u0, u1] it is cut off at, where two of them meet.
- `setOff(f, { u0, u1, low, high, y, rise = 0.34, lip = 0.05, thick = 0.085, look = MOULD, growth = null, seed = 1 })`: The weathering where a pier or a wall grows thinner: a lip over the thicker part below, then a slope back to the thinner one above (P394, P1143). low, high: how far out the faces under and over it stand; y: the lip's foot; rise: lip and slope together; u0, u1: its ends, or [at the lip, at the head] where it is mitred to the next side; growth: a colour of lichen on its slope.
- `corbelRow(f, { u0, u1, n, w = 0.2, y0, y1, o0 = 0, o1 = 0.16, look = MOULD, gap = of('concrete', 0x3d3a35), seed = 1 })`: A row of square stones under a wall's head, dark between them (P394, P206): n of them from u0 to u1, each w wide, y0 to y1, standing from o0 out to o1. gap: what lies in the shade between them.
- `belfryLouvres(f, p, o, { n = 6, deep = 0.22, look = SLAT, seed = 1 } = {})`: The sloping boards of a belfry light in a pointed opening p (`pointedArch`), their front edges at o, dark between, a pointed board at the head under the arch's shade (P394). n: how many; deep: how far back each rises.
- `stainedGlass(f, p, o, { glass = [0x2c415a, 0x344b65, 0x25394d, 0x3d556c, 0x4e657a, 0x2f4455, 0x223243], pane = [0.11, 0.13], bar = 0.62, lead = LEADS, seed = 1 } = {})`: Stained glass seen from outside by day in a pointed or round opening p, at o: small panes of `glass` colours, dull and dark, in a net of lead, an iron bar across every `bar` metres (P394). pane: [across, up].
- `towerClock(f, { c, y, half = 0.95, o = 0.05, time = [4, 31], face = SKY, rim = RIM, hands = GOLD, figures = PALE })`: A tower's clock: an eight-sided painted board with a raised rim, Roman figures read from the middle and two gilt hands (P394). half: from its middle to a flat side; time: [hours, minutes]; figures: their look.
- `knobCross(f, u, o, y, { high = 1.3, wide = 1.05, thick = 0.17, look = MOULD } = {})`: A stone cross for a gable's point, its head and arms ending in round knobs (P394, P206): its foot at y, high and wide over all, its face in f. tilt none; look: its stone.
- `leadCistern(f, { u0, u1, o0, o1, y0, y1, panels = 4, look = OLD_LEAD, soil = of('concrete', 0x4a4034), seed = 1 })`: An old lead water cistern, long and low, with raised strips in panels on its front and ends and a rolled rim; planted or dry (P394, P1143). Its long side from u0 to u1, o0 back to o1 front.

### kit/churchyard.js
What stands in a churchyard: gravestones, crosses, kerbs round graves, posts and chains, a hung bell.

- `HEADS`: Gravestone heads, by name: half the breadth (of 1) at each height (of 1), from the foot up.
- `STONE`: Gravestones' colours: g grey, p pale, l green with lichen, d dark, b blue-grey, t near black, w white marble, k blackened slate green, r purple-grey, y red-brown, s the pale blue slab.
- `headstone(f, [u, o, y, w, h, head, tone, lean = 0], i)`: A gravestone facing +u: [u, o, foot, broad, high, head (HEADS), stone (STONE), how far its top leans along o for each metre]. Worn blotches, a raised edge on the better ones, and its lettering only as marks no one can read: names are left off. i: its number, for its luck.
- `brokenCross(f, [u, o, y, , h])`: A stone cross on a plinth whose arms are broken short (P143)
- `steppedCross(f, u, o, y, high, look = { layer: LAYER.concrete, color: STONE.w[0] }, wide = 0.42)`: A plain stone cross on three steps, its face to +u (P1117). y: the ground; high: all told, steps and all.
- `graveKerb(f, line, { wide = 0.16, deep = 0.3, long = 0.7, tones = [0x8f8d84, 0x9f9c91, 0x7f7d74, 0xb0ada2], posts = 0, seed = 1 } = {})`: Kerb stones round a grave or a plot, along a line of [u, o, top] in f: squared blocks of uneven length, butted, each its own shade (P1117). wide, deep: across, and how far down they go; posts: a stump at every place of the line, `posts` high.
- `chainPosts(f, places, { high = 0.62, look = gloss(0x6e7575, 'grey'), chain = gloss(0xa9adab, 'grey'), closed = false, sag = 0.16 } = {})`: Cast iron posts with pointed heads and a chain hung between them, round a grave (P1117): places [u, o, ground]. high: of a post; closed: the chain comes back to the first.
- `hungBell(f, u, o, y, [o0, o1], wide = 0.42, look = gloss(0x2c3230, 'black'), iron = gloss(0x2a2724, 'black'))`: A bell hung from an iron bar between two piers (P1117): its middle at u, o, its bar at y, the bar running along o from o0 to o1. wide: across its mouth.

### kit/fittings.js
What is fixed to a house: aerials, lamps, name slates, meters, pipes.

- `aerial(f, u, o, y, high, way = 1)`: A television aerial on its pole, `high` over y; way: which way along u its boom points.
- `downpipe(f, u, o, y0, y1, look = white)`: A rain pipe from y0 up to a square hopper at y1.
- `roundLamp(f, u, y, o = 0)`: A round black lamp on a wall.
- `nameSlate(f, name, u, o, y, long)`: A name in white capitals on a slate, on a wall's stones, looking out to the sea.
- `nameplate(f, u0, u1, y0, y1, lines, high, o = 0)`: A slate with a cottage's name on it, each line of it in white letters: [name, foot, how wide].
- `meterBox(f, u0, u1, y0, y1, stripe)`: A white plastic meter box on a wall; stripe: a grey band across its door in place of a lock.
- `bulbs(f, points, { every = 0.32, sag = 0.05, r = 0.024 } = {})`: A string of bulbs hung through `points` [u, o, y], one each `every` metres, sagging between them.
- `basket(f, u, o, y, { r = 0.27, out = 0.34, leaf = [0x59693f, 0x46552f, 0x6c7a4c, 0x8b9168], bloom = [0xe6dfd8, 0xc9a5b4], seed = u * 7 } = {})`: A ball of small leaves and flowers in a wire basket, hung by chains from a bracket on the wall at o. y: the basket's rim.
- `fairyLights(f, line, seed = 1)`: Small white lamps on a dark wire, hung in shallow loops from one point [u, o, y] of a frame to another.
- `steppedPole(f, u, o, y, top, { r = 0.13, steps = 2.4, guard } = {})`: A wooden telegraph pole, leaning a little, with step irons up it by turns and a black guard over the cable at its foot (P564). top: [u, o, y] of its head; guard: how high the cable's cover goes, and on which side along u.
- `ovalSign(f, u, o, y, [wide, high], { face, rim = ENAMEL_WHITE, words = [] })`: An enamelled oval sign with a rim, both faces, hung across a wall's line from a bracket or under a beam: its middle at u, y. words: [name in lettering.py, foot over the middle, capitals' height].
- `noticeBoard(f, u0, u1, y0, y1, { o = 0, doors = 2, papers = [], wood = 0x9a7040 } = {})`: A glazed notice board of oak on a wall, its doors side by side, papers pinned on a pale back (P702). papers: [u, y, wide, high, colour] over its lower left corner.
- `bentPipe(f, places, look = white, r = 0.034)`: A thin round pipe through places [u, o, y], for a rain pipe that turns aside or runs out over a roof.
- `telegraphPole([x, z], y0, y1, { turn = 0.2, look = TARRED, r = 0.13 } = {})`: A telegraph pole at [x, z], from y0 to y1, with two short irons at its head; turn: which way those point.
- `georgeFlag(mesh, [x, y, z], { long: L = 1.5, high: H = 0.95, turn = 0, level = 3 } = {})`: Saint George's flag as it flies, a red cross on white: its foot by the staff at [x, y, z], `long` and `high`; turn: which way it blows, as for `unionFlag`.
- `flagstaff(f, u, o, y0, y1, { guys = [], hold = y1 - 2.2, flag = [1.3, 0.72], turn = 0, r = 0.07, draw = unionFlag } = {})`: A tall white flagstaff from y0 to y1 with a flag at its head and wire guys: guys are where they are made fast, [u, o, y], from `hold` up the staff; flag: [long, high]; turn: which way it blows; draw: whose flag, `unionFlag` or `georgeFlag`.
- `scillonianFlag(f, u, o, y0, y1, { flag: [L, H] = [1, 0.55], turn = 0, drop = 0.3, r = 0.022, pole = of('boards', 0x4a4038) } = {})`: The Scillonian Cross, blowing from a pole at u, o that stands from y0 to y1: orange over blue, a white cross between, five small white stars in the orange away from the pole (P354). flag: [long, high]; turn: which way it blows, in radians from more u towards more o; drop: how far it hangs for each metre out.
- `basketBracket(f, u, o, y, look = ENAMEL)`: A bracket on a wall with a hanging basket on it, the basket's earth at y; its plants are the house's own.
- `hoseCoil(f, u, y, look = HOSE)`: A garden hose hung in a coil on a wall, its middle at u, y.
- `wire(f, points, look = WHITE, r = 0.007)`: A wire or thin pipe through points [u, o, y].
- `boomAerial(f, a, b, n, wide, look = IRON)`: A television aerial of the old sort: a boom from one point [u, o, y] to another, `n` rods across it, each `wide` long.
- `wallAerial(f, u, o, y, l)`: A television aerial lying flat along a wall, l long.
- `slackWire(a, b, drop, r = 0.012)`: A wire between two places [x, y, z] that hangs `drop` at its middle.
- `cappedPole(f, u, o, y0, y1)`: A telegraph pole with the cap its wires run to.
- `lifebuoy(f, u, o, y, r)`: A cork lifebuoy hung on a wall, r its radius: white with four red bands, a line looped round it.
- `streetLamp(f, u, o, y0)`: A street lamp: a black iron post, its glass wider above, a hood and a ball.
- `wallCable(f, pts, o = 0.035)`: A thin cable along a wall through places [u, y].
- `eaveGutter(f, u0, u1, o, y, look)`: A gutter under an eave; from further off a plain strip, and nothing from afar.
- `pipeRun(f, points, look = WHITE_PIPERUN, r = 0.034)`: A pipe or pole through points [u, o, y].
- `swanPipe(f, u, o, y0, y1, ou)`: A rain pipe from a gutter at `ou` out from the wall, bent back to the wall at o and down to y0.
- `bentGutter(f, u0, u1, at, look, board, deep = 0.27)`: A gutter, and its board if one is given, along an eave that is not level: at(u) its height.
- `gutterEither(f, u0, u1, o, y, look, way = 1)`: A gutter on the front (way 1) or the back (-1).
- `dishAt(c, n, look = gloss(0x4a4e52, 'grey'))`: A dish for the television with its middle at c [x, y, z], looking along n.
- `wallDish(f, u, o, y, look, r = 0.34, way = 0.4, rim)`: A dish for the television on a wall: u, o where its bracket stands, y its middle, r its half width, turned `way` along the wall; rim: a look for its edge, where it hangs on a wall as white as itself.
- `bracketLantern(f, u, o, y)`: A gas lantern of the old pattern: four panes wider at the top, a black hood with a ball on it, on a bar out from the wall at u with a stay under it.
- `hangingSign(f, u, o0, o1, y0, y1, bands)`: A sign hung out from the wall on an iron bracket, its two faces along the street.
- `hangingBasket(f, u, y)`: A basket of flowers hanging from an iron arm.
- `windowTrough(f, u0, u1, y, kind)`: A trough of flowers on a sill.
- `bunting(f, u0, u1, o, y, seed)`: Small pennants on a string under an eave, faded by the sun.
- `lampPost(f, u, o, y, { high = 4.35 } = {})`: A black iron street lamp (P304): a fluted foot, a slim shaft, a four-sided lantern. high: to the lantern's foot (a taller one: P1573).
- `hoop(f, u, y, o, R, r, look, lean = 0)`: A ring as thick as a lifebuoy, standing against a wall: its middle at u, y, o; `lean`: how far its head goes back for each metre up; look: its colour by where round it.
- `discLamp(f, u, y, o = 0)`: A flat round lamp on a wall, pale.
- `bollardLight(f, u, o, y)`: A bollard light: a squat post with a hooded lamp in its face.
- `stoneCross(g, u, o, y, { foot, neck, arms, top, wide, thick = 0.13 }, look)`: A stone cross, its arms flaring: on a foot, its face in g, at u.
- `steelStreetLamp(f, u, o, y, { high = 6.15, band, ring = gloss(0xc9b640), post = LAMPPOST, head = LAMPHEAD } = {})`: A modern street lamp at u, o on ground at y: a grey steel post, thick for its first metre and a half, and a flat dark head tipped up over the road (P1190, P1606). high: to its head; band: a painted ring at this height, in `ring`.
- `buoyBox(f, u, o, y, { w = 0.72, h = 0.8, deep = 0.2, look = gloss(0xc8201c) } = {})`: A lifebuoy in its red housing on a wall, or on a post's board, standing out from o: two shells with their corners rounded, and white arcs where the ring's shape stands in the lid. u, y: its middle
- `rustRun(f, u, y0, y1, w = 0.09, look = of('concrete', 0x6b4128))`: The brown stain iron leaves down a wall, widest at its head. Only close to.
- `ironWheel(f, u, o, y, r = 0.4, { spokes = 6, lean = 0.12, turn = 0, look = IRON_WHEEL } = {})`: An old iron wheel leaning on a wall, its foot at u, o: a rim on thin spokes about a hub. lean: how far its foot stands out from under its head.
- `steelFlue(f, u, o, y, top, r = 0.085)`: A flue of bright steel through a roof: a cone where it leaves the slates at height y, the pipe, a collar and a dark lid at `top`.
- `nestBox(f, u0, u1, y0, y1, { o = 0, out = 0.17, n = 5, look = NESTWOOD } = {})`: A long nest box for sparrows up on a wall at o, from u0 to u1: weathered boards, a lid that stands out, `n` round holes in a row under it (P1477).
- `picturePanel(f, { u0, u1, y0, y1, o = 0, layers, bits = [], back = 0xe8e8e4 })`: A printed picture on a board, u0 to u1 and y0 to y1, standing o out from a wall: each of `layers`, [hex, height at the left, in the middle, at the right], is a field of colour from that line (shares of the height) down to the foot, the later over the earlier, so that sky, hills and sea come out of three or four of them. bits: [hex, u, y, w, h], small things on it, all shares. back: the board's own colour, for its edge.
- `wordBoards(f, { u0, u1, y0, y1, o = 0, planks, seed = 1 })`: Words painted on old planks, one over another on a wall, no two the same length (P1573, P1574). planks: [colour, name of its lettering or null, colour of its words] from the top down.
- `hungNet(f, { u0, u1, o = 0.03, y0, y1, hooks = 3, sag = 0.18, cloth = NET_CLOTH, twine = NET_TWINE, seed = 1 })`: A fishing net hung along a wall for show: its top edge looped from hook to hook, its folds hanging to a ragged foot (P1573). `cloth`: how it looks where the mesh is too fine to tell.
- `markerPost(f, u, o, y, { plate = 0xe0b322, high = 0.72 } = {})`: A water or hydrant marker: a stub of concrete post with an enamel plate at its head (P1573, P1564). plate: its colour.
- `noticeCase(f, { u0, u1, y0, y1, deep = 0.09, look = gloss(0x1b1c1d, 'black'), papers = [[0.06, 0.5, 0xd9dcd6], [0.54, 0.94, 0x9fb0c0]], w = 0.055 })`: A glazed notice case on a wall, black framed, with paper and cork behind its glass (P246, P1171). papers: [from, to, colour], shares of its width.
- `waterButt(f, u, o, y, { high = 1.25, r = 0.33, look = gloss(0x1d2422, 'black') } = {})`: A dark plastic water butt on the ground or a plinth at y (P1117): ribs round it, a lid, a tap towards +o.
- `leafedNoticeCase(f, u0, u1, y0, y1, { leaves = 1, o = 0, look = gloss(0x5b2a20, 'brown'), sheets = [0xe9e7de, 0xdfe3e2, 0xf0eadb], back = 0xa9a79f, deep = 0.09, seed = 1 } = {})`: A glazed case for notices or a menu on a wall at o: `leaves` doors side by side in painted frames, sheets of paper pinned behind the glass. look: its paint; sheets: colours of the paper.
- `writing(f, u0, u1, y0, y1, o, ink, high = 0.05, seed = 1)`: Lines of writing too small to read, from u0 to u1 and down from y1 to y0 on a face at o: each line broken into words; high: from one line to the next.
- `chalkedBoard(f, u0, u1, y0, y1, bands, { edge = gloss(0xeceae4), o = 0, rim = 0.035, seed = 1 } = {})`: A board of boat trips or dishes hung on a wall at o: `bands` from the top down, each [its share of the height, its colour, the colour of its writing (none if left out), how high a line of it is]; edge: its frame.
- `steelKiosk(f, u, o, y, { w = 0.9, high = 2.1, strip = COINS, figure = [3] } = {})`: A glass and steel telephone box of the 1990s: aluminium corner posts and hood, a sheet of glass to each side, a coloured strip across the top of each and along the handrail, the telephone on its back wall. Its middle at u, o, its door looking along f's out; w: how wide each way; strip: the strips' colour; figure: the white piper etched on the glass of these sides (0 front, 1 right, 2 back, 3 left, as it faces).
- `heatPump(f, u, o, y, { w = 0.88, high = 0.72, deep = 0.34, lid = null } = {})`: The outdoor half of a heat pump, standing against a wall: a pale metal case with a round fan behind a grille. u: its middle, o: its back; lid: a wooden roof built over it on two posts.
- `roundCable([cx, cz], r, places, { off = 0.03, thick = 0.014, look = CABLE_BLACK } = {})`: A cable that hangs along a round wall: through [turn, y] places, `off` the wall of radius r about c, sagging between them by what the places say.
- `parapetArm(foot, tip, stay, look = CABLE_BLACK)`: An iron arm on a parapet, for an aerial or a block: from its foot up and out to an eye at its tip, a thin stay from the tip down to the wall. foot, tip, stay: [x, y, z].
- `rolledBlind(f, u0, u1, y, { look = gloss(0x1d6a4c, 'green'), out = 0.19, drop = 0.2, scallop = 0.05, arm = 0.9 } = {})`: A shop's blind rolled up under its board, only its scalloped edge showing, with an iron arm folded down at each end (P119). From u0 to u1, y: the top of its box; arm: how far the arms hang.
- `fingerPost(f, u, o, y, { high = 2.7, arms = [], plates = [], look = FINGERS } = {})`: A black finger post at [u, o], its foot at y. arms: [height over its foot, length, [along u, along o]] each; plates: dark plates on it, [foot, head, width, [along u, along o], colour of its mark].
- `glassKiosk(f, u, o, y, { wide = 0.9, high = 2.15, band = KIOSKBAND } = {})`: A telephone box of glass and steel, as put up from 1985: a square `wide` across with its near left corner at u, o and its foot at y; a coloured band under the lid, the telephone on a grey back.
- `hydrantPlate(f, u, o, y, { high = 0.72 } = {})`: The yellow plate of a fire hydrant, a black H on it, on a short concrete post with its foot at y; it looks out of frame f.
- `chainBasket(f, u, o, y, hook, { look = of('boards', 0x5d5140), kind = 'goldheath' } = {})`: A small basket of green and yellow hung on three chains from a hook at `hook`, its rim at y (P541).
- `roundPlaque(f, u, y, r, { o = 0, rim = ENAMEL, field, bits = [] })`: A round plaque on a wall in a raised rim, its middle at u, y: its ground, and low relief on it, each of `bits` [[u, y], ...] a flat shape round its middle in shares of its radius, with a colour (the Strand's Catholic church, P182).
- `flagpole(f, u, o, y0, y1, { r = 0.085, lean = [0, 0], look = PALE_POLE, hoist = null } = {})`: A tall tapered flagpole with a round button on its head, from [u0, o0, y0] to y1, leaning [along u, along o] by its head (P975); `hoist`: the heights a flag is made fast at, for its line.
- `whipAerial(f, u, o, y0, y1, { clamps = [], r = 0.022, look = PALE_POLE } = {})`: A long whip aerial on a wall: a stouter foot in clamps, a thin rod above, from y0 to y1.
- `floodlight(f, u, y, { o = 0, look = CAST } = {})`: A floodlight on a bracket, tipped down: a round shade with its glass.
- `kerbBollard(f, u, o, y, { high = 1.08, wide = 0.42, deep = 0.3, look = BOLLARD_WHITE, plate = BOLLARD_LAMP } = {})`: A white plastic bollard on a kerb with a yellow plate in its face, as at crossings (P394): at u, o on ground at y, its face towards +o.

### kit/furniture.js
What stands in a garden or on a terrace: chairs, tables, parasols, barbecues, pots. Most of it stands at u, o of a frame, at height y; `turn` is round from the way the frame looks.

- `tiedParasol(f, u, o, y, top)`: A cream parasol, tied up.
- `tubChair(f, u, o, y, turn, back = 0.42)`: A low tub chair of woven cane with a pale seat, its middle at u, o, looking the way `turn` says.
- `whiteChair(f, u, o, y, turn)`: A white slatted garden chair with arms.
- `whiteTable(f, u, o, y, w = 0.36)`: A square white garden table, w to each side of its middle.
- `openParasol(f, u, o, y, r = 1.2)`: A cream parasol, open.
- `lounger(f, u, o, y, turn)`: A lounger: a woven bed on four feet with a pale mattress, its back raised at the end away from `turn`.
- `kettleGrill(f, u, o, y)`: A kettle barbecue of black enamel on three steel legs.
- `flowerpot(f, u, o, y, k = 1)`: A terracotta pot, 47 cm high or k times that, full of earth.
- `barbecue(f, u, o, y)`: A round black kettle barbecue on three legs.
- `sunshade(f, u, o, y, { top = 2.5, r = 1.6, turn = 0.2, canvas = PALE_CANVAS } = {})`: A square parasol of pale canvas, up: eight sides, a skirt round its edge, on a wooden pole.
- `steamer(f, u, o, y, turn = 0, bare = false, cloth = TEAL)`: A steamer chair of teak gone grey with a green cushion on it: head at u, o, its feet `turn` round from +o.
- `teakTable(f, u, o, l, w, y)`: A long table of teak gone silver, its middle at u, o: l by w.
- `caneTable(f, u, o, y, turns, r = 0.75)`: A round table of woven cane with curved seats about it. turns: where each seat stands.
- `teakChair(f, u, o, y, turn, hex = 0xa39a8a)`: A teak garden chair with arms, gone grey.
- `canopy(f, { u, o, half = 1.8, y, edge, peak, turn = 0, look = CLOTH, wood = OAK_POST, lit = true })`: A square canopy of white cloth drawn up to a peak, on four timber posts tied by rails, with bulbs under its edge. u, o: its middle; half: from there to a side; `edge`, `peak`: heights.
- `easel(f, u, o, y, { turn = 0, wide = 0.62, high = 1.05 } = {})`: A blackboard that stands like a letter A, its broad face to +o of the turned frame.
- `seat(f, u, o, y, { turn = 0, wide = 0.58, wood = SILVER_TEAK, back = 0.92 } = {})`: A garden seat of slatted teak with arms: a bench when `wide`, a chair at 0.58. Its middle is at u, o, and it looks along +o of the turned frame.
- `slatTable(f, u, o, y, { turn = 0, long = 1.4, wide = 0.85, round = false, wood = SILVER_TEAK } = {})`: A slatted teak table, round or square-cornered (`long` by `wide`).
- `panelSunshade(f, u, o, y, { lean = 0, seed = 0, r = 1.12, high = 2.32, colours = [0x5b2f86, 0xf0eef2] } = {})`: A big sunshade of eight panels in two colours by turns, with a hanging edge; lean: how far it tips along u, seed: turns it on its pole.
- `castSeat(f, u0, o0, y, turn, { long: len = 1.5, paint = 0xefeee8 } = {})`: A painted garden seat: three boards to its back, its scrolled ends of cast iron. u, o: the end it starts from, at the back; `long` runs from there.
- `milkChurn(f, u, o, y, look, k = 1)`: A milk churn: a straight can, a sloped shoulder, a narrow neck under a lid like a mushroom, two handles. look: its paint (blue at Moonrock, P564).
- `barrelGrill(f, u, o, y, turn, lid)`: A barbecue like a small barrel: a long enamelled bowl and lid on black legs, two of them with wheels (P564). lid: the colour of its lid, faded.
- `plankBench(f, u0, u1, o0, o1, y, hex = 0x8b8072, high = 0.46)`: A plain bench of two planks on short legs, as it stands against a wall.
- `aBoard(f, u, o, y, { wide = 0.62, high = 0.95, words = [], turn = 0, wood = 0xb08a5c } = {})`: A blackboard in a wooden frame that stands on the ground, two leaves leaning together (P702). words: [name in lettering.py, foot over the ground, capitals' height, wide], written on its front.
- `bistroChair(f, u, o, y, turn, hex = 0x5f4536)`: A folding chair of oiled slats, without arms: two crossed frames, a slatted back and seat (P702). turn: round from the way the frame looks to the way its sitter does.
- `foldingTable(f, u, o, y, r = 0.45, hex = 0x77604f)`: A round folding table of the same slats on crossed legs.
- `netChair(f, u, o, y, turn)`: A garden chair of black net stretched on a tube frame, with arms (P1524).
- `slatChair(f, u, o, y0, turn = 0, look = ALLOY)`: A stacking armchair of aluminium, its back four slats, each arm one tube with the front leg. y: the ground. turn: the way its sitter looks, 0 along o, a quarter turn to -u.
- `cafeTable(f, u, o, y, { l = 0.75, w = 0.75, high = 0.735, round = false, look = ALLOY } = {})`: A square or long table of the same, l along u and w along o; round: on one foot, l across.
- `leaningBoard(f, { u0, u1, o, y0, y1, lean = 0.14, look, thick = 0.03 }, write = null)`: A board that leans back, its foot at o and y0; lean: how far back for each metre up. write(g) letters it: g is a frame bent to its face, o outward from it.
- `leaningParasol(f, p, q, look = gloss(0x1d1e20, 'black'))`: A parasol folded and leant, from its foot p to its tip q, both [u, o, y]: a pole in hanging folds of cloth.
- `openAirer(f, u, o, y, top, r = 1.25)`: A clothes airer that turns on its post, open.
- `loweredAirer([x, y, z], turn)`: A rotary airer, its arms half let down (P1505 has one by each chalet, blue-green).
- `castTableSet(f, u, o, y)`: A round table of cast metal with six chairs, and a parasol through it (P1421).
- `cushionBox(f, u0, u1, o0, o1, y, { look = CHEST, lid = LID } = {})`: A box for cushions; look: its sides, lid: its lid, if not the usual.
- `diningSet(f, u, o, y, { l = 1.9, w = 0.95, side = 2, ends = 2, shade = 2.4, turn = false } = {})`: A table for so many a side, a chair at each end, with a parasol shut over it.
- `wickerChair(f, u, o, y, a)`: A wicker armchair, dark brown, looking `a` round from +o.
- `weatheredChair(f, y)`: A weathered teak chair with arms, standing at the middle of its own frame f (`turnedAt`) and looking to +o.
- `binStore(f, u0, u1, o, y, high, doors, { wood = RED, deep: d = 0.85 } = {})`: A store for bins: boards with gaps between them, under a sloping lid of the same. Its front is at o. wood: the boards' three colours, dark red if none are said; deep: from its front to its back.
- `slattedArmchair(f, u, o, y, turn)`: A garden armchair of teak gone grey: slats up its back and along its seat. turn: 0 faces along +o.
- `caneChair(f, u, o, y, a, wide = 0.66)`: A garden chair of cane with grey cushions, turned by `a` (`facing`). wide: over 1 a seat for two.
- `tripodTable(f, u, o, y, r, h, look)`: A small round table on three crossed legs, r its half width, h high.
- `ovalCaneTable(f, u, o, y, a, b)`: An oval table of cane with a glass top, a pot of pinks on it.
- `driftwood(f, u, o, y)`: A trunk from the sea set on end, rust red where its bark has gone, silver at its broken top, with a small notice on it.
- `squareTable(x, y, z, a)`: A square grey cafe table, its middle at [x, z].
- `basketChair(x, y, z, a)`: A tall-backed chair of grey basketwork on tube legs at [x, z]. a: the way its sitter looks.
- `quayBench(f, u, o, y)`: A bench with iron ends and boards for a seat and a back.
- `picnicTable(f, u, o, y)`: A picnic table with its two benches.
- `squarePicnic(f, u, o, y, { r = 1.02, hex = 0x8a6a48 } = {})`: A square picnic table for eight: a planked top on sloping struts and a bench along each side on its own posts, the whole 2 r across (P182). Close to only.
- `foldingChair(f, u, o, y, s)`: A small slatted table (s 0) or a folding chair looking along s
- `tanChair(f, u, o, y, s)`: An armchair of tan basketwork looking along s (1 or -1).
- `slattedTable(f, u0, u1, o0, o1, y, hex = 0xa59a88)`: A teak table gone grey, slatted, from u0 to u1 and o0 to o1.
- `slattedChair(f, u, o, y, turn, hex = 0xa59a88)`: A teak armchair of upright slats whose sitter looks the way `turn` says (0 out of the wall).
- `teakSet(f, u0, u1, o0, o1, y, { side: n = 2, ends = true, hex } = {})`: A whole set: the table, its chairs along both sides and one at either end if `ends`.
- `poleParasol(f, u, o, y, { top = 2.35, r = 1.3, shut = false, look = of('render', 0xded5c0), drop = 0.45, lip = 0.12, pole = of('boards', 0x8a6f52) } = {})`: A parasol tied up (`shut`) or open, r its half width; drop: how far its rim hangs below its tip; lip: how deep the edge of its cloth; pole: its wood.
- `eggChair(f, u, o, y)`: A chair of woven cane like an egg, hung from a bent pole.
- `boardLounge(f, u, o, y, turn)`: A low broad chair of boards with wide arms, pale oak.
- `furledShade(f, u, o, y, high, look)`: A sunshade tied shut, `high` tall, its cloth in deep folds round the pole.
- `armlessChair(f, u, o, y, a)`: A grey teak chair with no arms, slats up its back.
- `slattedRoundTable(f, u, o, y, r = 0.6)`: A round teak table, its slatted top on two crossed pairs of legs.
- `plankTop(f, u0, u1, o0, o1, h, look, n)`: A top of n planks from u0 to u1 and o0 to o1 at height h: for a bench or a table.
- `slatSide(f, u0, u1, o, y0, y1, look, n)`: n level slats one over another from y0 to y1: the side of a planter or a bin store.
- `standingTender(f, u, o, y)`: A small inflatable standing on its stern, its inside to the sea: two tubes that meet at the bow, a grey floor, a dark board across the foot.
- `tyre(g, u, o, y, r, w, hub = HUB, lugs = 0)`: A wheel standing on its tread, its axle along o: r its radius, w its width; lugs: as many as a tractor's tyre has.
- `rustyWheel(g, u, o, y, r, w, near)`: A tyre on a rusty hub, standing on its tread, its axle across g.
- `eggLump(f, [u, o, y], [a, b, c], look, { lean = 0, n = 10 } = {})`: An egg-shaped lump, for an ornament or a pebble: its middle, its half sizes along the wall, out and up, `lean` how far it tips up towards +u.
- `ovalBody(f, u, rings, look, n = m.level > 2 ? 22 : 8)`: Rings of an ellipse, [half its width, half its depth, height, out from the wall], joined into a body.
- `bowBench(f, a, b, o, y, woods = TEAKS, rise = 0.1)`: A teak garden bench from u = a to b, its back at o and its front half a metre out, with a top rail over upright slats, bowed up by `rise` in the middle (P1535) or straight (P182). Close to only.
- `ovalTrestle(f, u, o, y, { long = 0.68, wide = 0.48, high = 0.72, woods = OILED } = {})`: An oval table of teak slats in a rim, on two pairs of splayed legs (P1535): half its length and width, its height. Close to only.
- `adirondack(f, u, o, y, turn = 0, tones = SUNWORN)`: An Adirondack chair of sun-worn boards: a fan of slats for its back, broad flat arms, a seat that falls to the rear (P1327). turn: round from the way the frame looks; hexes: its boards.
- `pedestalTable(f, u, o, y, { long = 1.5, wide = 0.75, high = 0.72, look = of('boards', 0x7a4520) } = {})`: An old oak table on two carved slabs for legs, a bar between them (P831): its middle at u, o, its top `long` along u and `wide` across, `high` over y.
- `ovalTable(f, u, o, l, w, y, turn = 0)`: An oval table of teak gone grey on crossed legs, its middle at u, o: l long along u turned by `turn`, w wide.
- `coveredGrill(f, u, o, y, { w = 1.1, d = 0.6, high = 0.98, look = SHROUD } = {})`: A barbecue under its fitted cover of dark cloth, wider at its head than at its foot, its corners hanging. Its middle at u, o; w, d: how wide and deep it is.
- `slattedChest(f, u0, u1, o0, o1, y, high = 0.5)`: A low chest of grey boards with a slatted lid that falls a little to the front.
- `slatArmchair(f, u, o, y, turn, tones = ORANGE)`: An armchair of oiled hardwood slats, still orange: deep seat, upright slats in its back and under its arms.
- `basketTub(f, u, o, y, turn = 0)`: A tub chair of tan basketwork: arms and back one curved band that is highest behind, on four short feet. turn: the way its sitter looks, from o.
- `tubTable(f, u, o, y, { r = 0.55, square = false, turn = 0, chairs = [] } = {})`: A table of the same basketwork with a sheet of glass on it: round, r its half width, or `square`; chairs: the turns at which its chairs stand, each looking at it.
- `boxPlanter(f, u, o, y, { wide = 0.62, high = 0.44, turn = 0, hex = 0xa39a8c } = {})`: A square planter of weathered boards on four short feet, a flat rim round its top, full of earth: its middle at u, o, `wide` across (P838).
- `boardedPlanter(f, u, o, y, { l = 1.5, w = 0.42, h = 0.58, turn = 0, boards = 5, tones = [0x5d5a4c, 0x646052, 0x565346], plate = false, seed = 1 } = {})`: A long planter of weathered boards laid level, with gaps between them, on a dark plinth (the Parade's, P307): its middle at u, o of f, l long and w wide, h high; plate: a white notice screwed to its front.
- `steelTrolley(f, u0, u1, o0, o1, y, high = 0.85, look = gloss(0x8e9294, 'grey'))`: A trolley of grey steel tube on castors with two trays, as plants for sale stand on (P308): from u0 to u1 and o0 to o1, high tall.
- `cantedParasol(f, u, o, y, { r = 1.5, eave = 2.1, peak = 2.65, cloth = [0xefeee9], pole = 0x8a6a45, turn = 0 } = {})`: A big parasol of eight panels with a hanging edge, open: cloth one colour or two by turns; eave, peak: how high over y its edge and its top are; pole: its colour. The green one behind Raven's Cottage (P1348) and the white ones on the beach cafe's terrace (P1349).
- `gardenSofa(f, line, y, { deep = 0.75, seat = 0.36, high = 0.68, n = [3], base = of('render', 0xcfc9bb), cloth = of('render', 0xf0eee8) } = {})`: A low garden sofa: white cushions on a pale woven base along a line of [u, o] places, its back on the left hand as the line runs; seat: how deep; n: how many cushions to each stretch (P541).
- `boatBench(f, u, o, y, turn = 0, { l = 1.45, tones = [0x8d877d, 0x9b958a, 0x7b756c] } = {})`: A bench cut like a boat's ribs: two thick rounded ends, each a quarter of a wheel, a broad plank to sit on and a bowed board along the top of its back (P1101, P1207). Its middle is at u, o, and it looks along +o turned by `turn`; l: how long it is.
- `roundPot(f, u, o, y, { r = 0.34, high = 0.46, foot = 0.74, swell = 0.02, tones = [0x3f6f78], look = 'render', seed = 1 } = {})`: A great round pot, full of earth, its middle at u, o: a rolled rim, sides that swell a little and draw in to the foot (P829). r: of its rim; tones: one all round, or several that run down it in streaks, as verdigris does on old copper; swell: how far the sides belly out under the rim.
- `splayedBench(f, u0, u1, o0, o1, y, { hex = 0x9c4740, high = 0.45, back = 0.78 } = {})`: A bench made of two thick planks, one to sit on and one along its back, on two pairs of boards that splay: one leg forward, the other up behind to the back plank (P829). Its back stands at o0, its seat's front edge at o1.
- `wallPot(f, u, o, y, { r = 0.11, high = 0.2, look = of('render', 0xd98a2e) } = {})`: A half pot hung on a wall at o, its flat back against it, earth in it at y: a small glazed or painted thing for a plant or two (P829).
- `boardTable(f, u, o, y, { long = 1.2, deep = 0.7, high = 0.74, hex = 0x5b7d98, turn = 0, seed = 1 } = {})`: A plain painted table of boards, as cafes have outdoors (Island Fish): a top of planks with a rail under it and four square legs. long: along u; deep: along o; high: to the top. Made higher and narrower it is a bar to sit up at.
- `barChair(f, u, o, y, turn, { hex = 0x5b7d98, seat = 0.74, high = 1.2, wood = 0xb98d5c } = {})`: A tall painted chair to sit at such a bar: square legs with a rung to put one's feet on, and a back of two rails, the upper of bare wood. turn: round from the way the frame looks to the way its sitter does.
- `washingLine(f, [u0, o0], [u1, o1], foot, top, { wash = [0xe9ecef, 0xe4e7ea, 0x46506a, 0xeceeee, 0, 0x86a9cc, 0xdfe5ea, 0xf0f0ee, 0x9fb9d2, 0, 0xe9e9e6], seed = 1 } = {})`: A washing line between two posts at [u, o], the line at height `top`, with a wash hung out on it (P135). wash: the colours of what hangs there, in order, as many as are wanted; 0 leaves a gap.

### kit/ground.js
What is underfoot: paving, flags, brick.

- `flags(f, ring, y, seed, tones = FLAGS)`: Paving inside a ring of [u, o] that turns no corner inwards along o: one bed, and close to a flag to each 0.6 by 0.45 m on it. tones: four looks for the flags.
- `brickPaving(f, u0, u1, o0, o1, y)`: Brick paving inside u0..u1, o0..o1: one bed, and close to each brick to itself.
- `flatRing(f, ring, y, look)`: One level sheet inside a ring of [u, o] at height y: a lawn, a bed, a terrace.
- `herringboneRing(f, ring, y, { size: [L, W] = [0.21, 0.105], turn = Math.PI / 4, tones = BUFF_BRICKS, bed = of('concrete', 0x7f725c), seed = 1 } = {})`: Brick paving laid in a herringbone inside a ring of [u, o] that turns no corner inwards: one bed with each brick by itself close to. size: [long, wide] of a brick; turn: which way the pattern runs.
- `drainCover(f, u, o, y, l = 0.62, w = 0.46)`: An iron cover over a drain in a lane, its plate cast in small squares. l by w, its middle at u, o.
- `gravel(f, near, far, land, { look = of('concrete', 0x7d746b), stones = [0x9a9186, 0x6a625a, 0xb0a79b, 0x857a6e, 0x58524c], many = 130, big = 1, seed = 1 } = {})`: Gravel of a drive between two lines of [u, o] places, `near` and `far`, as many in each, over the `land` (u, o => height); close to, loose stones on it. big: how large the stones are; look: null for loose stones alone, where the ground itself is right.
- `bigFlags(f, u0, u1, o0, o1, y, looks, { size = 0.6, deep = 0.5, seed = 1, square = false } = {})`: Flagstones inside u0..u1, o0..o1, their tops at y: a bed, and close to each stone by itself; square: all of one size, in straight rows both ways. y: their height, a number or a sum of (u, o) where the ground falls away.
- `squareSlabs(f, u0, u1, o0, o1, y, seed)`: Square slabs of 60 cm from u0 to u1 and o0 to o1, each its own shade, their tops at y.
- `brickYard(f, ring, y, bare = [])`: Paving within `ring` at height y: one flat sheet, with the bricks over it close to. The sheet's strips run along u, each as wide as the ring is there.
- `brickPath(f, line, up, half = 0.35)`: A path of bricks that follows the ground along [u, o, height] places, its courses running across it.
- `flagPath(f, u0, u1, line, seed)`: Flags laid down a slope, a length at a time: line: [o, y] places.
- `pavement(f, u0, u1, y, { wide = 1.15, kerb = 0.1, seed = 1, wet = true } = {})`: A street's pavement along a front from u0 to u1, out to `wide` (a number, or a sum of u where it narrows): grey concrete in long bays, darker along the wall where the rain runs, a granite kerb. y: its height at u, so that it climbs with the street; kerb: how far it stands over the road (0.01 where it is dropped for cars).
- `roadLine(line, { wide = 0.1, look = ROADPAINT, up = 0.03 } = {})`: Paint worn thin on a road, lifted a little off the tar: a line `wide` across through points [x, z, y]. Close to only.
- `roadWord(f, name, { foot, o0, o1, high, y, look = ROADPAINT, up = 0.03 })`: A word painted on a road for drivers to read: its name in lettering.py, its letters' feet along u = `foot` from o0 (its first letter) to o1, `high` long towards smaller u. y: the road's height at (u, o). Close to only.
- `herringbone(f, u0, u1, o0, o1, y, { unit = 0.11, tones = [0x8b7a6e, 0x7c6c62, 0x95857a, 0x827066, 0x8f7c6c], bed = 0x5c5149, bare = () => false } = {})`: Bricks laid herringbone over the ground inside u0..u1, o0..o1, its height `y` a number or a sum of (u, o); `bare(u, o)`: true where beds leave it out. One sheet from further off.
- `brickWalk(f, line, wide, tones = DARKBRICK)`: A path of brick paving along places [u, o, y], `wide` across: each brick to itself close to, one ribbon from further off.
- `settPath(f, line, { size = [0.21, 0.125], seed = 1, looks = SETTS } = {})`: A path of worn grey setts laid in courses across it, their joints full of sand (P702). line: [u on the left, u on the right, o, y] at each bend, from one end to the other; size: [long, wide] of a sett.
- `deck(f, ring, y, { wide = 0.14, deep = 0.22, tones = DECKING, seed = 1 } = {})`: Decking inside a ring of [u, o] that turns no corner inwards along o: boards gone grey laid along u, a dark gap between each and the next, its edge `deep` high (P1327).
- `ironCover(f, u, o, y, { w = 0.6, l = w, round = false, look = CAST_IRON } = {})`: An iron cover let into a road or pavement in its frame, ribbed close to, at height y (P1573): round, `w` across, or w by l.
- `swimmingPool(f, ring, y, { wide = 0.32, down = 0.16, water = gloss(0x2f9fd0, 'blue', 25), rim = POOL_RIM, tile = POOL_TILE, lanes = [], pieces = [ring] } = {})`: A swimming pool inside a ring of [u, o] places, its paving at y: a pale rim of stones `wide` across, a band of tiles down to the water, and the water itself, `down` below the rim; lanes: [u0, o0, u1, o1] dark lines seen through it; pieces: a ring with a hollow corner cut into parts that have none.
- `SAND_SLABS`: Sand-coloured slabs for `bigFlags`.
- `poolRoller(f, [u0, o0], [u1, o1], y, look = of('render', 0x1d4a86))`: The roller a pool's cover winds on: a drum of blue quilted sheet between two stands, its axle from [u0, o0] to [u1, o1].
- `raisedRound(f, line, inner, y0, y1, { stone, cope = of('concrete', 0xc9b99c), wide = 0.42, floor = SANDY[0], seed = 1 } = {})`: A raised floor with a curved front: `line` [u, o] places round its edge from left to right as one looks at it, and `inner` the place they all see; y0 the ground before it, y1 its floor. Rough stone in front, flat stones along the top.
- `roadStrip(line, wide, look, up = 0.022)`: A strip laid on the ground along places [x, z, y], `wide` across and `up` above it: a painted line on a road, or a band of pale setts or cement across tar. look: a colour, or several that change from one place to the next.
- `graniteKerb(line, { wide = 0.18, up = 0.1 } = {})`: A kerb of long granite stones along places [x, z, y], each stone from one place to the next, `wide` across and standing `up` over the road; the road is on the side to the left of the line as the map has it.
- `kerbedPavement(f, inner, kerb, { look = TARMAC, stone = KERBSTONE, wide = 0.14, drop = 0.1, line = 0, paint = YELLOWLINE } = {})`: A pavement along a street that bends and falls: `inner` and `kerb` are as many [u, o, height of its top] places each, against the wall and at the kerb; granite kerb stones, and `line` metres out from them a yellow line.
- `torSlab(f, outline, { o0, o1, thin = 0.18, lean = 0.2, round = 0.5, rough = 0.07, lichen = 0.3, tones = TOR, n: seed = 1 })`: A great slab of weathered granite of a shape taken from a photograph, as tors and standing heaps are made of (Signal Rock, P1056): `outline` is its edge as it is seen from in front, [u, y] all the way round, and it goes back from o0 to o1, its edges worn round. Each slab is laid by itself; let them run into one another. thin: how far its back is drawn in; lean: how far back its front lies for each metre up; round: how blunt its edges are, 0 to 1; rough: how uneven its faces; lichen: white and black spots, how much of it; n: its luck.

### kit/lettering.js
The words on signs (tools/scenery/lettering.py makes their shapes from open typefaces, each picked to match its sign's photograph).

- `lettering(f, name, { mid, o, y, high, wide, look = white })`: The sign called `name`, centred on `mid` along a wall's frame, standing at o, its foot at y, its capitals `high` tall and the whole `wide` across (as the typeface has it if not given). Nothing is drawn far off, where it could not be read.
- `lifeboatFlag(P, long, high, { both = true, print = false } = {})`: The flag of the lifeboats: white, a red cross edged with navy, R N L I in its quarters, a crown over an anchor at its middle (P975). P(s, t, k) says where a place of its cloth is in the world: s from the hoist, t up, k off it towards the one who reads it. print: as it stands small on their signs, without the crown. Both its faces are drawn if `both`.

### kit/metal.js
Railings and steps.

- `kerbRailings(f, u0, u1, o, foot, rail, look)`: Plain iron railings on a kerb: round bars through a flat rail, each with a small pointed head (P1389). At the middle level fewer bars and two rails.
- `thinRails(f, line, y0, y1, look, gap = 0.12)`: Thin upright bars between a top and a bottom rail along [u, o] places, from height y0 to y1.
- `timberSteps(f, [a, b], [o0, y0], [o1, y1], { n = m.level > 1 ? 14 : 5, tread = OAK, side = GREYED, rail = OAK } = {})`: A flight of timber steps between u = a and b, from its foot at [o, y] up to its head, with a board and a handrail each side.
- `stoveFlue(f, u, o, y0, y1, look = BLACK_FLUE, r = 0.1)`: A round stove flue out of a flat roof at [u, o], from y0 to y1, a collar at its foot and its head.
- `hopperPipe(f, { u, y0, y1, look = BLACK_FLUE, wide = 0.22 })`: A rain hopper under a flat roof's edge, its box u0..u1 from y1 down 0.17, and its pipe down the wall to y0.
- `ironRailings(f, line, high = 1.05)`: Black iron railings along [u, o, foot] points in f: round-headed posts, two rails close together at the top, thin bars.
- `quayRail(f, line, y, high = 1.05)`: Iron posts and two bars along [u, o] places at height y, as along the quays.
- `roundBars(f, line, { gap = 0.45, r = 0.009, rail = 0.014, spears = false, low: foot = 0 })`: Plain round bars under a rail: line [u, o, foot, top]; each: between bars.
- `uprightBars(f, line, y, { high = 1.0, gap = 0.115, look = STEEL })`: A rail of thin upright bars along [u, o] places, or [u, o, y] where the ground falls.
- `looseSteps(f, a, b, o, y, n, rise, going)`: n steps of rough stone between u = a and b, from (o, y) down and outward: rise and going of each.
- `stoneSteps(f, u0, u1, o, y0, y1, n, look = STONE)`: n steps against a wall at o, from y0 up to y1, the widest at the foot.
- `sleeperSteps(f, u0, u1, o1, y1, o0, y0)`: Steps of old sleepers from (o1, y1) at the top down to (o0, y0), between u0 and u1.
- `tubeRail(f, posts, { high = 1.05, r = 0.026, mid = 0.52, look = black, loops = [0, 0] } = {})`: A rail of tube in clamps along a line of [u, o, y] from post to post: two rails, feet bolted down. high: of the top rail; loops: [at the first post, at the last], how far its rails run on past it to turn into one another in a half round (P458)
- `hoopGate(f, [a, p], [b, q], y, high = 1.15, look = of('concrete', 0x6b3a22))`: An old iron garden gate, rusty: round bars bent over in hoops above its top rail, from [u, o] to [u, o] of a frame, so that it may stand open. high: to the top of the hoops.
- `copingRails(f, line, { gap = 0.17, r = 0.008, posts = [0], over = 0.2, look = WROUGHT } = {})`: Iron railings set in a garden wall's coping (Quarter Deck, P1499): thin round bars up to a flat rail, and here and there a stouter post with a ball and a spearhead. line: [u, o, foot, rail] places; posts: those of the line that carry one.
- `spearGate(f, u0, u1, o, y0, y1, { mid = y0 + 0.16, n = Math.round((u1 - u0) / 0.13), look = WROUGHT } = {})`: An iron garden gate with a spearhead on every bar, a pair of rails low down with a ring between them (Quarter Deck, P1499): from u0 to u1, foot and head of its bars, the ring at `mid`.
- `wallFlue(f, u, { off = 0.13, y0, bend, clear = 0.32, aside = 0, y1, r = 0.075, clips = [], look = GALVANISED, top = gloss(0xa9aca6, 'grey', 120) })`: A tall galvanised flue up the face of a wall: straight up at u, standing `off` from it, from y0 to `bend`, there a short crank outward past the eave to o = `clear`, then up to y1 under a pale collar; clips to the wall at the heights `clips`.
- `hoopedRail(f, line, { look = STEEL, gap = 0.105, hoops = [], gate = null, r = 0.05 } = {})`: A rail of thin round bars round a terrace, hoops standing on its top bar here and there (P1691). line: [u, o, foot, head] from post to post; hoops: how far along the longest stretch each ring stands, in metres of u; gate: [the stretch that is one, the u where it opens], a stouter bar there.
- `terraceRail(f, line, { high = 1.1, gap = 1.25, post = 0.09, look = PALEWOOD, wires = 2 } = {})`: A wind screen along a terrace: timber posts under a flat handrail, and clear glass between them shown by its edges and two thin wires, as glass itself can't be seen through here (P1349, P1557). line: [u, o, floor] places; high: of the handrail.
- `palisadeGate(f, u0, u1, o, y, { high = 1.35, gap = 0.1, look = gloss(0xa7b0b3, 'grey'), panel = null, board = gloss(0xa9c6d2) } = {})`: A gate of galvanised palisade between two stout posts at u0 and u1: a flat bar every `gap`, each cut to a blunt point, on two angle rails (P458). panel: [from, to, foot, head] of a notice board on it, in `board`.
- `cleatWalk(f, [a, p], [b, q], o0, o1, { deep = 0.2, step = 0.46, look = gloss(0x97a2a6, 'grey'), tread = gloss(0x808b8f, 'grey') } = {})`: A steel gangway laid down a slope, [u, y] of its deck at its two ends: a channel along each side (at o0 and o1), flat treads between them with the light showing through (P458, P128).
- `lanternArch(f, { u0, u1, o = 0, y0, shoulder, top, r = 0.017, drop = 0.12, size = 1, look = WROUGHT, glass = gloss(0xa9aba2) })`: A thin iron arch over a gateway between two uprights, drawn in straight lengths, with an old four-sided lantern hung under its point and a brace each side (P394): uprights at u0 and u1 from y0 to `shoulder`, the point at `top`, the lantern's head `drop` under it.

### kit/planting.js
Plants of a place, from its rows in tools/scenery/own/ or given in the house's own frame. The plants themselves are in garden.js.

- `grow(name)`: The plants of a place by its name in tools/scenery/own/: all of them close to, and from further off only those a metre or more across.
- `growShrubs(name)`: The great leafy shrubs of a place (`limeshrub`, `whorlshrub` and others made by `leaved`), which have a lighter shape of their own for the middle distance, and are plain green domes from afar.
- `growBig(name)`: The same, where a garden is thick: from further off only its big shrubs and palms, every other one.
- `growTall(name, thin = false)`: The same, for gardens of low cushions: from further off only the tall shrubs and palms. thin: leaves out every other small one from the middle distance on.
- `set(f, rows)`: Plants given in a frame, on ground that is the model's own: [kind, u, o, y, size, turn].
- `hedgeAlong(f, line, y, how)`: A clipped hedge along [u, o] places at height y; how: as `clippedHedge` in garden.js.
- `mat(f, [u0, u1], from, to, land, { lip = () => 0, rough = 1, thick = 26, tall = 0.07, long = 0.42, leaves = LEAFY, under = BENEATH, blades = STRAW, step = m.level > 2 ? 0.5 : m.level > 1 ? 1.2 : 4, leaf = 1 } = {})`: A mat of low growth in frame f from u0 to u1, between o = from(u) and to(u): one lumpy sheet over the `land` (u, o => height), with leaves standing out of it close to: lawn, green bank or dry grass. rough: how deep its lumps are; thick: leaves a square metre; tall: how many of them are long blades, and `long` how long those are; lip: what it rises by at its far edge.
- `BRIER`: Leaf colours of a rose gone wild, some of it bronze, for `thicket` and `leafMound`.
- `BUSHY`: Leaf colours of brambles and ivy, plain green, for the same.
- `thicket({ at: [X, Z], cell = 0.5, base, heights, foot, deep = Infinity, wild = () => 0, brier = BRIER, bush = BUSHY, leaves = 1520, few = () => 1 })`: A garden grown over into one thicket of shrubs and climbers, leaf by leaf, over ground given in squares: at: [x, z] of the first; cell: metres to a square; base: the height nothing stands for; heights: rows of centimetres over base its leaves reach, 0 where there are none; foot: how low its sides come, and no more than `deep` below its leaves, on ground that falls; wild: (x, z) => how much more of it is brier there; few: (x, z) => what share of the leaves is drawn there, each so much larger, 0 to 1, for the part nobody gets near. Gives back (x, z) => how high it stands.
- `leafMound([x, z, y], r, h, { looks = BUSHY, flowers = 0, flower = CREAMY, many = 2600, thick = 1, size = 0.06, core = 0.84, afar = AFAR, seed = 1 } = {})`: One round shrub of the thicket's leaves standing by itself, foot at y, r across from its middle and h high. flowers: how many of its leaves are small cream flowers, 0 to 1; many: leaves to a square metre, fewer drawn larger; afar: its colours from further off; thick: how many times as many without changing their size, for a tall one; size: a leaf's own; core: how near its dark middle comes to them, about 1 for a close glossy bush.
- `roseHeads(over, eye, rays, { petal = PETAL, heart = PETAL_HEART, size = 0.055 } = {})`: Full-blown roses on a thicket, each where a photograph has it: eye is where the photograph was taken from, rays which way each flower lies from there, over what `thicket` gave back.
- `forkedTrunk([x, z], y0, fork, heads, { r = 0.21, look = PALM_BARK } = {})`: The bare trunk of an old cabbage palm that forks: at [x, z], from y0 to the fork, then a bough to each of heads [turn, how far out, height]. Put a `darkcrown` or `crown` on each in the garden's rows.
- `palmTree(f, { low, fork, r = 0.1, heads, kind = 'palecrown', bark = of('concrete', 0x8c8070), far = 0x66763c, skirt = 0, limb = 0.75, knee = 0 })`: A palm or yucca of its own shape: a trunk from `low` to `fork` ([u, o, y]), a branch to each of `heads` [u, o, y, size], a crown of `kind` on it, and `skirt` dead leaves hanging against the trunk; limb: a branch's thickness for the trunk's, knee: how far each leans out (0 to 1) before it turns up. far: the colour of its heads from further off.
- `forkedPalm(f, { at: [u, o], foot, fork, r = 0.12, heads, plumes = [], kind = 'darkcrown', plume = 0.62, bloom = 'tanplume' })`: An old cabbage palm built limb by limb, as a photograph has it: its trunk at `at` [u, o] from `foot` to `fork`, r thick, a limb to each of `heads` [u, o, y, size], and its dead flower stalks where `plumes` [u, o, y] says. kind: the leaves, a head of garden.js; bloom: its flowers, `tanplume` going over or `creamplume` full out. fork: a height, or [u, o, y] where the trunk leans.
- `brownPalm(f, u, o, y, high)`: An old palm, its two heads gone brown in the wind (P1240, P1241).
- `lowForkedPalm(f, u, o, y, high, heads, seed, dead = 0)`: A cabbage palm with a thin stem that forks low, each limb a small round head of blades; dead: bare limbs as well (P1311, P1251).
- `youngPalm(f, u, o, y, size)`: A young cabbage palm, all blades from the ground (P1291).
- `flowerPlumes([x, y, z], r, plumes, sprigs, seed)`: Loose plumes of thin sprigs standing out of a palm's head at [x, y, z], each an arching stalk with the sprigs all round it.
- `plumedPalm(f, u, o, y, heads, plumes = [], fork = 0.55, { crown = 'darkcrown', thick = 0.13 } = {})`: A cabbage palm forking at `fork` of its height, its heads at [a, b, height, size] from its foot, and tan plumes of flowers.
- `cabbagePalm(f, u, o, y, fork, heads, thick = 0.16, kind = 'crown')`: A cabbage palm (from afar with thicker stems, or they would not be drawn) as its photograph has it: trunks from the fork to each head, [u, o, height over the sea, how wide across]. thick: half the trunk's width; kind: which head of leaves.
- `weeds(f, rows, o, y)`: Rank grass and weeds along the foot of a wall: [from, to, how many, how high].
- `flowerSpire(x, y, z, high, seed)`: A spire of blue flowers over a few leaves (P370): florets all round it, fewer and smaller to the tip.
- `hedgeOrBlock(pts, more)`: A clipped hedge through places [x, z, y], a plain green block from afar; more: as `clippedHedge` in garden.js.
- `silverTree(f, u, o, y, high)`: A silver tree (Leucadendron argenteum, P1447): a grey ringed trunk that forks low, and at every twig's end an upright brush of narrow silver leaves.
- `windmillPalm(f, u, o, y)`: The head of a windmill palm: fans on stalks, a skirt of dead ones hanging round the trunk (P1406 shows little but the skirt).
- `agave(f, u, o, y, size)`: Variegated agaves, a dozen stiff blades edged with cream.
- `seedHead(f, a, b, seed = 1, dry = false)`: An agapanthus gone to seed: a tall bare stem from a to b ([u, o, y]) and a round green head of pods on it (P1080); dry: straw-coloured, as in winter
- `climber(f, [u, o, y], [u1, y1], n = 24, seed = 1, tones = [0x4e6a34, 0x5d7a3c, 0x3f5a2c])`: One shoot of bramble or another climber up a wall, from its foot [u, o, y] to its tip [u, y], with n pairs of leaves (P1080)
- `aloe(f, u, o, y, size, { leaves = 22, slim = 1, droop = 0.35, tones = [0x5f7a63, 0x527058, 0x6c866c, 0x48654f], tip = 0x8a6a48, seed = u * 5 + o } = {})`: An agave or a large aloe: thick leaves out of one heart, each hollow along its middle and drawn to a point. size: how high and how far out the longest reach; slim: under 1 for an aloe's narrow ones.
- `pampas(f, u, o, y, { high = 2.4, r = 1.1, plumes = 16, tones = [0x7d8560, 0x6b7450, 0x929670, 0x5d6644], plume = [0xd9bfa6, 0xcbb096, 0xe3cdb6] } = {})`: Pampas grass: a mound of long fine leaves and pale plumes standing out of it.
- `ivyCoat(f, { u0, u1, y0, y1, o = 0, spread, deep = 0.22, leaves = 190, size = 0.125, looks = IVY_COAT, seed = 1 })`: Ivy grown over the face of a wall, hung in lumps, leaf by leaf close to. Any frame, a leaning one too. spread: (u, y) => how thick it is there, nothing at 0 and a full coat from 1; deep: how far the thickest stands off the wall.
- `flowerTray(f, [u0, u1], [o0, o1], y, kinds, { high = 0.26, seed = 1 } = {})`: A nursery tray of bedding plants in flower, for sale or waiting to be planted (P831): a shallow black tray from u0 to u1, o0 to o1, its foot at y; kinds: plants of garden.js, one tuft every 20 cm of whichever comes up.
- `roseClusters(list, { looks = CLUSTER, seed = 1 } = {})`: The heads of a rambling rose in full flower, each a bunch of small ruffled blooms packed into a ball (P748). list: [x, z, y, how far across from its middle]; looks: their pinks, or another colour. From further off each is a few flat dabs of colour.
- `treeFern(f, u, o, y, { high = 2.6, trunk = 0.6, fronds = 26, looks, seed = 1 } = {})`: A tree fern or a great old male fern: a shuttlecock of long arching fronds on a short shaggy trunk (P748). high: how far its tips stand over y; r: how far out they reach.
- `osteospermums(f, u, o, y, size, seed, pink = 0.55, many = 1)`: Osteospermums (P1446): bright narrow leaves, and on long stalks daisies half shut, white inside and rose behind. size: across; pink: how many of them are, 0 to 1, and under 0.3 smaller flowers wide open; many: times as many flowers, then from top to bottom and turned to face along o, as a drift of them does (P257).
- `yellowAeonium(f, u, o, y, size, seed, tones = [0xd0ba20, 0xbda71b, 0xdccb38, 0xa8951c, 0x969028])`: Tree aeoniums in flower (P1446): red-stalked rosettes of thick leaves, each head a tall cone of small yellow stars.
- `stem(pts, look, { sides = 8, rough = 0, seed = 1 } = {})`: A round, tapering stem through [[x, y, z, r], ...], its skin knobbly by `rough` of its thickness: one smooth sheet, so that it is lit as something round.
- `oldTree(f, { stems, twigs = 3, reach = 1.2, up = 0.25, from = 0.4, every = 0.5, leaves = 12, leaf = 0.1, bare = 0, looks = TREE_LEAF, bark = 0x6d6052, twig = bark, rough = 0.12, stumps = [], ivy = [], ivies = IVY_GREEN, seed = 1 })`: An old tree as a photograph has it, seen right through: a trunk and limbs put where they stand, each [[u, o, y, r], ...] from its foot, and twigs that part again and again from the limbs (P1088, P1670). twigs: how often they part; reach: the first ones' length; up: how much they turn upward (below 0 they hang); from: how far along a limb they begin, 0 to 1; leaves: to a twig's end, `leaf` long, of `looks`; stumps: numbers of limbs that are cut off short, with no twigs; bare: how many of the ends carry none, 0 to 1. ivy: [{ on: the limb's number (0 the trunk), from, to: how far along it, thick, many: leaves to a square metre of it }].
- `echiumRosette(f, u, o, y, size, { high = 0.25, leaves = 34, seed = 1 } = {})`: A tree echium in its first years, no spire yet: one big rosette of long pointed leaves, each creased along its rib, the young ones upright in the middle (P1088). y: the ground; high: its bare stem; size: a leaf's length.
- `heap(f, us, os, land, high, look = of('render', 0x26351a))`: A rounded heap under plants that grow close and high, such as an old clump of agapanthus, so that no light comes through between them (P354). us, os: where its corners stand; land(u, o) and high(u, o): the ground there and how far the heap stands over it.
- `tallEchium(f, u, o, y, { bare, top, long = 0.6, spire = 0, bend = 0, tones, leaves = 190, seed = 1 })`: A tree echium as it stands in spring (P51, P1639): a bare brown stem, long narrow leaves all round it that arch out and hang at their tips, and, where `spire` is given, the flower spike over them, still dark with buds or gone over. y: the ground; bare: where its leaves begin; top: where they end in a bright tuft, or the spike begins; long: the longest leaf; spire: the spike's own tip; bend: how far that tip has swung along u; tones: the leaves' colours.
- `redTipShrub(f, [u, o, y], { r, high, base = 0.5, heads = 120, looks = [0x6e3430, 0x7d4038, 0x5a2b2a, 0x8a5a48, 0x66603a, 0x95352f], wood = 0x8d8170, seed = 1 })`: A shrub whose leaves sit only at its twigs' ends, in whorls going dark red, over an open fan of pale bare branches (P1639). [u, o, y] its foot; r: half its width, high; base: the height under which nothing but wood shows, as a share; looks: its leaves.
- `domedTree([x, z, y], { clear = 1.1, r = 2.6, high = 5.6, clumps = 11, stems = 6, looks = DEEP_LEAF, bark = STEM_BARK, seed = 1 } = {})`: A dark evergreen tree grown into one dome of smaller domes on several leaning stems from one foot (P394, P1143). at: [x, z, y] of its foot; clear: how high its stems stand bare; r: half its breadth; high: to its top; clumps: how many domes round it.
- `beschorneria(f, u, o, y, size, stems = [[0.4, 1.6, 1.5], [2.6, 1.3, 1.3]], seed = 1)`: A lily of the Mexican highlands, beschorneria (P135): a rosette of soft grey-green swords, and out of it coral-red stems that lean right over, hung along their outer half with bracts of the same red. stems: [which way it leans, how far it reaches, how high it rises] each.
- `twigBush(f, u, o, y, { high = 1.1, wide = 1.2, many = 150, tones = [0x6d4a34, 0x7c563c, 0x5c3f2e, 0x8a6547], seed = 1 } = {})`: A bare brown shrub in winter, all fine twigs (Island Fish): `high` and `wide` its size, many: twigs from the foot, each of which forks twice.

### kit/porches.js
What is built on to a house: porches, hoods, balconies, garden rooms, flat-roofed rooms, and sheds.

- `glazedPorch(f, { a, b, out, y0, dwarf, eave, top, door, panes, over = 0.3, wide = 0.4, side, plate })`: A gabled porch: white posts, boards up the gable, windows over a low wall of granite with a slate sill, slates and a red ridge. door: the doorway's edges; panes: the front's windows either side.
- `smallPorch(f, o, { u, half = 1.05, out = 1.7, y0, eave, peak, look, cover = SLATES_SMALLPORCH, door = true })`: A porch on a front wall that stands at `o`: a small gabled roof with white boards, on walls of the house's stone.
- `gabledPorch(f, { u, half, out, peak, eave, look, stone, cover, tiles = BLUE, boards = true, front = [], side = [], other = [], foot, flash = LEAD, bare = false })`: A gabled porch: its ridge at u, meeting the wall at `peak`; its roof's edges `half` to each side at `eave`.
- `gardenRoom(f, { a, z, mid, half, out, top, eave, head, floor, foot, glass, stone, shut, plank, paint, seed = 71, boards: cloth = [0x64625f, 0x5a5856, 0x6e6b67], split })`: A garden room before the house, gable on: walls at a and z round `mid`, its roof `half` wide to each side, its front at `out`. glass: [u0, u1, sill] each; its left side is glazed near the front, or stone if `shut`; its right side is stone, or boards between posts for the last `plank` metres and render behind; stone: where the front turns to granite.
- `balcony(f, { b0, b1, deep = 1.36, deck, rail = deck + 1.1, stands = [], rests = [], foot, seats = [], beam = true })`: A balcony from b0 to b1, `deep` out from the wall: beam, joists, rails and posts, its ends boarded, sheets of glass before it. rests: the u of each post it stands on, down to `foot`.
- `ridgedShed(a, b, half, { y0, eave, ridge, looks: [first, last, sides], cover = SHEET, verge = 0.18 })`: A shed under one ridge between two places on the ground [x, z], `half` its width to each side. looks: the wall at a, the wall at b, the long sides.
- `flatRoom(f, u0, u1, o0, o1, foot, top, look, holes = [], sides = [])`: A flat-roofed room built on behind: u0 to u1, from the back wall out to o1, its roof at `top`.
- `tiledPorch(f, { u, half, out, y0, eave, peak, door, stone, gable = of('concrete', 0x9a9182), tiles = {}, leaf = OLDPLANK, lay = (g, w, n) => granite(m, g, w, 'coursed', { ...stone, seed: n }), seed = 1 })`: A small old porch on a front wall at o = 0, its ridge running out at u: rough walls, a boarded door between the corner stones, a rendered gable under thin stone slabs, and worn pantiles deep in lichen and moss (P1185). half: half its width; out: how far it stands; door: [u0, u1, head]; stone: for `granite`, or lay(frame, wall, seed): whatever else makes its walls; tiles: what `pantiles` is told of clay and growth.
- `squareRails(f, line, y, { high = 0.97, gap = 0.125, posts = 1.15, tones = DECKING, post = 0.09 } = {})`: Square balusters between posts, under a flat rail: along `line` ([u, o] places), from the floor at y to `high` over it. gap: from one baluster to the next; posts: at most so far apart. From afar only what is wide enough is drawn.
- `raisedDeck(f, parts, y, { deep = 0.3, legs = [], braces = [], tones = DECKING, wide = 0.145 } = {})`: A raised floor of boards, each of `parts` a rectangle [u0, u1, o0, o1] of it, its top at y and a deep board round its edges; posts of `legs` ([u, o, foot]) under it, and braces ([u, o, y] to [u, o, y]). Rails: squareRails.
- `glazedLean(f, { u0, u1, out, y0, dwarf, top, low, wall, look = white, bays = 4, foot = y0 - 0.5 })`: A glass lean-to against a wall at o = 0 of `f` (P1088): glass in a white frame on three sides over a low wall, its roof of glass between bars falling from `top` to `low`. u0..u1 along the wall, `out` from it; dwarf: the low wall's height.
- `hippedPorch(f, { u0, u1, out, foot, sill, rail, head, eave, over = 0.22, top, crest: [c0, c1], lights: [front, beside, blank], door: [way, d0, d1, d2, d3], wall = of('render', 0x8d8478), paint = WHITE, slates = PORCH_SLATES, tiles = of('render', 0xa8573c), seed = 1 })`: A glazed porch under a hipped roof of old slates that leans on the house: lights all round on a low rendered wall, a half-glazed door in one side beside the house, a few clay tiles where the roof meets the wall (Carron Farm, P838). u0, u1, out: its plan; foot, sill, rail, head: heights of the ground, the low wall's top, the bar across the lights and the lights' top; eave, over: its roof's edge; top, crest: where the roof meets the wall, [from, to]; lights: how many in the front, the side with the door and the other; door: [side, 1 or -1, from, to along o, foot, head].
- `castPorch(f, { a, b, back = 0, out, y0, plinth, top, roof: [high, low, lip = 0.1], front = [], left = [], right = [], look, painted = look, ledges: sill, board, spout, cover = look })`: A closed porch of bare cast concrete between u = a and b, out to `out` from a wall at `back`: three walls with openings left in them, a plinth, and a thin slab of a roof that leans out, a pale board round its edge and a gutter along its front (P541). front, left, right: its openings as for a wall; those of the sides give u0, u1 as places out from the house (o). y0: the ground; plinth: where the thicker foot ends; top: head of its walls; roof: [height at the wall, height at the front edge, how far it stands over]; painted: the look of the right-hand side where that is painted; ledges: its concrete sills.
- `clearPorch(f, { u0, u1, out, foot, floor = foot, sill, rail, head, lights: [front, beside], peak, tip: [half, low], over = 0.23, boards, deep = 0.22, door = 0, stone, paint = WHITE, lime = WALL, slates = CLEAR_SLATES, hung = HUNG_PALE, seed = 1 })`: A garden porch of clear glass between thin white bars on a low wall of field stones, under a low gable hung with big slates (Periglis Cottage, P51). Near to, the glass is left out, as it can't be told from air, and the room behind shows. u0, u1, out: its plan; foot, floor, sill, rail, head: heights of the ground, the floor, the wall's top, the bar across the lights, the lights' top; lights: [in the front, in each side]; peak: the bargeboards' point; tip: [how far out from the middle, y] of their lower ends; boards, deep: their paint and depth; door: -1 or 1, the side that has a half-glazed door beside the house, 0 for none; stone: the low wall's (as `granite` has it); hung: the gable's slates.
- `slateHood(f, { u0, u1, out, foot, top, low, crest = top + 0.25, span: [c0, c1] = [u0, u1], cheek = 0.3, wall, deep = 0.16, paint = WHITE, over = 0.1, seed = 1 })`: A lean-to hood of old slates over a door between two whitened cheeks, with a row of slates set upright against the wall over it to throw the rain off (Old Lane, St Agnes, P1639). u0, u1, out: its plan; foot: the ground; top, low: the slates' height at the wall and at their edge; crest: the height of the upright slates' tops, which reach from c0 to c1; cheek: how wide each side wall is; wall: its finish; deep: the white board under the slates' edge.
- `stripedHut(f, { u0, u1, deep, foot, eave, apex, low = foot, paints = [HUT_BLUE, HUT_CREAM] })`: A little beach hut of painted boards, as tickets are sold from (P42, P1573): its door, f's side, in upright stripes, its other walls in level ones, and a small finial on the ridge, which runs back from the door. u0, u1: along the door; deep: how far back it goes; foot, eave, apex: heights; low: the door's foot; paints: the two colours.
- `oakVerandah(f, { posts, o, back = 0, y, floor, every = 0.66, out = 0.3, thick = 0.18, beam = 0.13, brace = 0.62, bays = [], tones = OAK_VERANDAH, seed = 1 })`: An open verandah of heavy oak (Island Fish): posts at each of `posts` along the line o, a beam over them whose underside is at y, a second beam on the wall at `back`, a brace from each post to the beam on both sides, and rafters laid over the two, `every` so far, their ends standing `out` past the front and cut off slanting. floor: the posts' feet; thick: a post's width; bays: no brace into the bay after the post of these numbers.

### kit/quayside.js
What lies and stands on a working quay or in a farmyard: pallets, lobster pots, tanks.

- `pallets(f, u, o, y, { high = 12, l = 1.2, w = 1.0, paints = [...BLUE, ...BLUE, 0x8c3428, ...WOOD], turn = 0, seed = 1 } = {})`: Pallets stacked `high` deep, their long side along u: u, o the middle of the stack, y its foot. paints: hex colours, one picked for each
- `creels(f, u, o, y, { n = [4, 2, 3], wide = 0.5, long = 0.68, tall = 0.4, ropes = [0x2f8f8c, 0x3a9c98, 0x277a7c, 0x5fb0a8, 0xbfc4b4], seed = 1 } = {})`: Lobster pots stacked in rows: each a bowed cage on a flat base, its frame bound with blue-green rope and dark netting over it. n: [along u, across o, high]; the ends of the pots face along o
- `steelTank(f, u0, u1, o0, o1, y0, y1, look = of('render', 0xa3adb2))`: A tank of galvanised steel, open on top, with a rolled rim: from u0 to u1, o0 to o1, y0 to its rim at y1
- `drawnGig(stern, bow, { beam = 1.5, hull = 0x2a74cc, band = 0xf1f1ee, name = null, high = 0.2, from = 0.9, letters = 0xf2f2ec, cover = null } = {})`: A pilot gig drawn up ashore, to the lines of the gigs that race (boats/gigs/lines.js): her sternpost at `stern` and her stem at `bow`, each [x, z, height of the keel]. hull, band: her paint below and on the top plank; name: of her letters (kit/lettering.js) on both bows, `high` tall. She sits on a small trolley. cover: the colour of a cloth over her, instead of her thwarts.
- `bareMast(foot, high, { lean = [0, 0], stays = [], boom = null, r = 0.034, look = ALLOY } = {})`: A dinghy's bare mast of `high` metres from its foot [x, y, z], leaning (dx, dz) at its head, with a wire to each of `stays` ([x, y, z]) from near the top; boom: a place its boom reaches to.
- `slipway(f, { fall, right, left, deep = 1.4, look = SLAB, side = SLABSIDE, worn = of('concrete', 0x767161), wet = 1.6 })`: A concrete slip from a quay's top down a beach: fall: [u, y] down it from its head; right, left: u => o, its two edges; deep: how far its side walls go down under it; worn: the look of its foot, below `wet`, where the tide keeps it dark and green (P240, P1115, P536).
- `cheekedSteps(f, [a, b], [o1, y1], [o0, y0], { n = 13, cheek = 0.28, up = 0.22, deep = 1.2, look = TREAD, wall = CHEEK } = {})`: Steps down a sea wall between two sloping walls of concrete: u from a to b between the walls, from y1 at o1 out and down to y0 at o0; cheek: how thick the walls are, up: how high they stand over the steps (P536, P1115).
- `oilTank(f, u, o, y, { l = 1.35, w = 1.0, high = 1.15, up = 0.6, look = TANKBROWN, lean = 0.1 } = {})`: A plastic oil tank behind a house, ribbed and wider at its shoulder than its foot, a dark lid on top, on a slab over concrete blocks: u, o its middle, y the ground, up: how high it is lifted (P1115, P240).
- `laidUpBoat(f, u, o, y, { long = 4, beam = 1.5, deep = 0.55, turn = 0, over = false, tail = 0.8, look = of('render', 0xdfe2e2), inside = of('render', 0x8c8577), rail = look, wrap = 0, chocks = true, seed = 1 } = {})`: A small open boat laid up ashore (P135): her stern at -long/2 and bow at +long/2 of a frame turned by `turn` at u, o, her keel (or, `over`, turned upside down, her gunwale) at y. tail: how much of her beam the transom keeps; wrap: shrink-wrapped for the winter in white sheet drawn tight over her console, as high over the gunwale as `wrap` says.
- `boxTrailer(f, u, o, y, turn = 0, { long = 1.7, wide = 1.1, look = gloss(0xaab0b4, 'grey', 150) } = {})`: A small box trailer, its drawbar along +u (P135): galvanised sides, a red triangle either end of its tail, one wheel a side under a guard.
- `smallContainer(f, u, o, y, { long = 2.43, wide = 2.2, high = 2.26, turn = 0, look = gloss(0x24507e, 'blue', 170), roof = of('concrete', 0x8a7a70) } = {})`: A small steel storage container (P150, P151), its middle at u, o: ribbed sides in a steel frame, a pair of doors with their rods at the end +u, its roof gone to rust. turn: as for the boats above.

### kit/roofs.js
Roofs: slopes of slates and tiles with their undersides, edges, hips and boards.

- `slateSlope(f, { top, foot, left, right, knees = [], gold, kind = ASH, seed = 1, wide = 0.27, gauge = 0.2, eave = BLACK, trough = true, lip = 0.13 })`: A slope of slates between lines `left` and `right` (u by how far down it is), with the boards under it; knees: how far down its sides bend.
- `crest(f, a, b, look = CREST, r = 0.1)`: Tiles along a ridge or a hip, between two places.
- `bargeLine(g, line, o, deep, look)`: A bargeboard: the line of the roof's edge on a gable, [[u, y], ...], its face o out.
- `slatePitch(f, { u0, u1, top, foot, kind, grown = lichen({ ridge: 0.4, all: 0.07 }), seed = 1, wide = 0.27, gauge = 0.19, trough = true, fascia = SPOUT, high = 0.13, spout = SPOUT })`: A slope of slates from `top` [o, y] to `foot`, its eaves, and a gutter along it.
- `hippedSlope(f, a, b, top, foot, { hips = {}, ...more })`: One side of a roof, slate by slate: from the ridge [o, y] to its foot [o, y]. hips: { left: [y, in], right: [y, in] }: over that height the slope draws in, by `in` metres at the ridge.
- `halfHip(g, [p, q], mid, y, inn, ridgeY, more)`: The end of a half-hipped roof: the small slope that leans in over the end wall. g looks out of the end; its o runs out, so the ridge lies at -inn.
- `flatSlope(f, pts, look)`: A roof slope by its corners, as photographs have them, in one piece at every distance.
- `bargeBoard(f, [u, o, y], [v, p, z], out, look = UPVC, deep = 0.2)`: The board under a sloping or level edge of a roof, from one corner to another, looking `out`.
- `gableCopings(g, { mid, half: wide, eave: low, top, thick = 0.13, back = -0.32, front = 0.05, look = CAPSTONE })`: Coping up a gable that looks along +o or -o of `g`: stones that stand over the slates, a small block at the top, one carved foot each side. half, eave: one number, or [left, right] where the two slopes differ.
- `boxDormer(f, { u0, u1, o, foot, lid, slope: [[mid, top], [e, ye]], holes = [], look = UPVC, cheeks = look, edge = UPVC, cover = DORMER_LID, thick = 0.12, over = 0.1, sides = [1, 1], to = null })`: A wide boxed dormer under a flat lid, with any windows in its front: f looks out of it, its front at o from u0 to u1, from `foot` up to `lid`. slope: [[o, y] of the ridge, [o, y] of the eave], so its cheeks end where the tiles reach the lid; holes: its windows; over: how far the lid stands out; sides: which cheeks are to be seen, [left, right]; to: where its lid ends behind, if it runs on.
- `tileSlope(f, { left, right, top: [o0, y0], foot: [o1, y1], kind = 'brown', seed = 1 })`: One slope of rolled tiles. left, right: where its sides are, a share t of the way down from its top to its foot; kind: one of KINDS, or your own { far, tones, wide, gauge }.
- `lichenSlate(hex, patch, much)`: Slates with the grey-green and orange lichen the sea wind brings, as a cover for `roof`: their colour, the lichen's, how much of it.
- `dome(f, u0, u1, o0, o1, y, { up = 0.16, rise = 0.16, kerb = of('render', 0xd9dad8), look = { ...white, color: lin(0xdfe6ea) } } = {})`: A white domed rooflight on a kerb, over a flat roof whose top is at y.
- `crossSlope(f, u, w, top, foot, o0, o1, more)`: A slope of slates down from a ridge that runs out (along o, at u) towards `w`, 1 or -1: top and foot are [how far from the ridge, y]; o0 and o1, its ends, may be sums of how far down it is, 0 to 1.
- `lappedTiles(f, P, { out, down, u0: a, u1: b, courses: n, hex = 0xa39d95, edge = 0x45403c, side = 0.8, crown = 0.12, grow = 0.55 })`: A slope of flat concrete tiles, each course lying on the one below and showing its dark edge, lichen along the top (Santamana, P1486). P(u, k, h): the place at u, a share k down the slope, h over it; out, down: which way the slope and its edges face. crown, side: how far down from the top, and in from its left end, lichen grows; grow: on how many of the tiles there.
- `tentRoof(corners, [X, Z, Y], eave, { over = 0.15, hip = CREST, thick = 0.07, ...more } = {})`: A hipped roof that runs up to one point over any ring of corners: each side a slope of slates, a cement or tiled line down every hip. corners: [x, z], each side's left end first as seen from outside (so the ring runs against the clock on the map); tip: [x, z, y]; over: how far its eaves stand out. The rest as `slateSlope`.
- `leadDormer(f, o, { u0, u1, y0, y1, into = 1.6, rise = 0.14, style = 2, cheeks = LEADEN, look = gloss(0xe9e8e3), cover = LEADEN, ...more })`: A small dormer with a white front and a round-backed head of sheet lead, standing on a slope: f looks out of it, its front at o from u0 to u1, glass from y0 to y1, and it runs back `into` the roof. rise: how round its head is; cheeks: its sides.
- `seamedZinc(f, { u0, u1, top: [o0, y0], foot: [o1, y1], pitch = 0.98, look = ZINC, growth = RUST, stain = 0.6, thick = 0.2, seed = 1 })`: A slope of zinc sheets with standing seams up it, `pitch` apart, grey going orange where lichen has hold. top, foot: [o, y]; stain: how much of it is orange.
- `solarPanels(f, { u0, u1, top: [o0, y0], foot: [o1, y1], across, down = 1, lift = 0.11 })`: Solar panels side by side on a slope from `top` to `foot` ([o, y] on the tiles): `across` of them in `down` rows, a hand above the roof in thin black frames.
- `eaveBoards(f, a, b, o, y, { deep = 0.17, inn = 0.3, look = UPVC, spout = UPVC, way = 1 } = {})`: The boards and gutter under an eave that runs from u = a to b, its edge at o, y; `way` is the side it looks to.
- `hippedTiles(f, { u0, u1, o0, o1, eave, mid = (o0 + o1) / 2, ridge: top, left = 0, right = 0, kind = 'dark', seed = 1, caps = CREST, deep = 0.17, spout = UPVC })`: A whole roof of rolled tiles over a rectangle of eaves, u0..u1 by o0..o1, its ridge at `mid`. left, right: how far in from that end the ridge begins, where the roof falls to the end too; 0 leaves that end open. `caps`: the tiles along ridge and hips.
- `rainStreaks(f, { u0, u1, o, y0, y1, seed = 1, looks = [0x7a665b, 0xa5a09d, 0x82736c, 0x9a9491, 0x6b574d, 0x938884, 0xb3aeab] })`: The inner face of a parapet round a flat roof, run down with rain: narrow streaks from u0 to u1 between heights y0 and y1, o out. looks: their colours, over the wall's own.
- `twoSlopes(f, { u0, u1, mid, top, front, back, slate, growth, grown, along, wide = 0.27, gauge = 0.19, seed = 1 })`: Two slopes of slates laid one by one, their undersides and ends, and what lies along the ridge.
- `twoSlopesAcross(f, { o0, o1, mid, top, west, east, slate, growth, grown, gauge, wide = 0.27, tiles, seed = 1, edge = DARK, more = {} })`: The same for a house whose ridge runs along o of its own frame, from o0 (the back) to o1. west, east: [u, y] where each slope ends; edge: what its edges are made of.
- `vergeStrip(f, ends, o0, o1, under, over, look)`: A board, a strip of lead or a bed of mortar up a gable's two edges: from `under` below the slates to `over` above them, o0 to o1. ends: [[u, y], [mid, top], [u, y]].
- `simpleSlope(f, u0, u1, [mid, top], [o, y], { clay = false, seed = 1 } = {})`: One slope of a roof between u0 and u1, from its ridge down to its eave; clay lays red tiles in place of slates.
- `mortarVerge(g, pts, deep = 0.07, out = 0.06, look = BLACK_SIMPLESLOPE)`: The thin white mortar and black strip up a gable's edge; g: the gable's own frame, pts: its roofline in that frame.
- `sunPanels(f, u0, u1, [mid, top], [o, y], a, b)`: Two sheets of a sun-warmed water heater on a slope, in black frames.
- `slateVent(f, u, o, y, fall)`: A flat black vent among the slates at u, o.
- `ridgeFinial(f, u, o, y)`: A clay finial at the end of a ridge.
- `slopeByHeight(f, { top, foot, left, right, ...more })`: A slope of slates whose sides are said by height, y => u, as hips and valleys are measured.
- `interlockingTiles(f, { left, right, top: [o0, y0], foot: [o1, y1] })`: Interlocking brown tiles, going orange with lichen near the ridge: each square coloured at its corners. left, right: the slope's sides a share t of the way down.
- `slateLines(f, a, b, o0, y0, o1, y1, look, dark, n = 0.21)`: The edges of slates in courses on a slope from (o0, y0) down to (o1, y1), close to: n metres to a course.
- `hippedRoof(f, { u0, u1, o0, o1, R, top, eave, over = 0.16, slate, growth, grown, wide = 0.34, gauge = 0.24, seed = 1, sides = ['front', 'right', 'back', 'left'], fascia, hips = MORTAR })`: A hipped roof over a plain block from (u0, o0) to (u1, o1). R: its ridge from one end to the other as [u, o]; hips: what lies along the hips and the ridge, or (side, 0 left or 1 right) => look or null, side 'ridge' too, where one is a valley or runs into another roof; sides: those to be drawn, each with the eave it may have of its own.
- `pitchedRoof([a, b, c, d], { eave, ridge, clip = [ridge, ridge], back = 1.5, cover, over = 0.16 })`: A pitched roof over a plan of four corners that need not be square: the eave from a to b on one side, d to c on the other. At each end the gable is cut off at `clip` by a hip that starts `back` metres along the ridge.
- `vergeSlates(g, [a, ya], [b, yb], seed, { looks = VERGES, wide = 0.33, deep = 0.235 } = {})`: Slates hung flat on a gable under the verge, one here and there longer (P1081, P143): from (a, ya) up or down to (b, yb), `wide` along and `deep` down.
- `leanRoof(f, s0, s1, [d0, y0], [d1, y1], cover, board = BLUE)`: A roof of one slope between s0 and s1 falling from [d0, y0] to [d1, y1] as one goes back, with its boards under and round it.
- `roofVents(f, list, { mid, R, k })`: Square black vents [s, d] on a roof whose ridge stands at `mid`, R high, and falls k a metre.
- `glassHips(f, { u0, u1, o0, o1, y, top, ridge: [r0, r1], bars = [], glass = TINTED, look = UPVC, vent = true, crested = true })`: The glass roof of a garden room, hipped all round up to a short ridge (P1535): dark tinted glass between white bars, an opening light in the slope toward +o, finials and a little cresting along the ridge. u0..u1, o0..o1: its eaves, at y; top: the ridge's height; ridge: [from, to] along u; bars: more bars, at these u, in the two long slopes; vent, crested: false for none.
- `proppedLight(f, { mid, ridge: top, o, y }, u0, u1, a, b, lift = 0.15, lid = gloss(0xa3adb2, 'grey', 120), kerb = gloss(0x9aa0a3, 'grey', 150))`: A skylight's kerb and glass on the slope, and its ribbed metal cover propped up off it, hinged at the top. The slope runs from its eave at o, y to its ridge at `mid`, `ridge`; a, b: from and to, up it from the eave; lift: how far its foot is propped
- `slopeRib(f, u, [o0, y0], [o1, y1], { wide = 0.26, up = 0.13, look = of('render', 0xd9d6cc) } = {})`: A low rib of cement up a slope, over the wall between two houses of a row (Church Street, P24): from its foot [o, y] to its head [o, y], `wide` across and standing `up` over the slates.
- `vergeBed(f, u, line, { w = 0.1, look = MORTARED, side = 0 } = {})`: The bed of cement along the sloping edge of a slate roof, or where two roofs meet: `line` [[o, y], ...] down the slates at u, `w` wide; side: -1 or 1 where it also shows from the gable on that side.
- `ballFinial(f, u, o, y, look = BLACK, k = 1)`: A turned finial on the point of a gable: a stem, a collar and a ball on a spike (P702, P1678).
- `glassLean(f, { u0, u1, top, foot, pane = 0.6, look, glass = GLAZED })`: A glass roof leaning on a wall, in long panes between painted bars: top and foot its [o, y]. glass: pale, as it looks with the sky in it.
- `oldSheets(f, { u0, u1, rows, wide = 1.0, tones, slips = {}, seed = 1, lap = 0.09 }, more = {})`: A slope of old corrugated sheets, no two of one shade, each row lapping the one below (the long shed by St Martin's phone box, P1709). rows: [o, y] places from the top to the foot, a row between each two; wide: a sheet's width; slips: { 'row,sheet': [how far it has slid down, how far its foot has swung along, its own colour if it has one] }; more: as in `corrugated` (pitch 0.146 and deep 0.05 are the big waves of asbestos). From further off a flat sheet each, then one slope.
- `mossClumps(f, list, y, { looks = MOSSES, seed = 1 } = {})`: Cushions of moss on a slope of slates (P710): each of `list` is [u, o, across, how many]; y: o => the slope's height there, fall: how much it falls a metre. Close to only.
- `rafterFeet(f, u0, u1, [o, y], k, { wall = 0, gap = 0.4, look = RAFTER } = {})`: Rafter feet left showing under an open eave, one every `gap` from u0 to u1: the eave's edge at [o, y], the slates falling k a metre, the wall at o = wall (P1070).
- `outSlope(f, u, way, { o0, o1, y, half, drop }, draw)`: One slope of a roof whose ridge runs straight out from the front `f` at u, height y: way 1 the slope that falls to the right, -1 to the left. draw(g, a, b, [0, y], [half, y - drop]) is handed the slope's own frame g, in which u runs between a and b (the roof's back at o0 and its front edge at o1, turned for g) and o down the slope's way, just as `pantiles`, `slated` and `corrugated` want them.
- `shedDormer(f, { u0, u1, o, y0, y1, slope, rise = 0.2, holes = [], look = gloss(0xeceef0), edge = DORMER_EDGE, cover = DORMER_FELT, trim = gloss(0xf3f4f5), over = 0.12, high = 0.15, cheeks = [true, true], ledge = true })`: A wide dormer in white boards under a nearly flat roof of its own, standing on a slope (P1573, P1574): f looks out of it. Its face stands at o from u0 to u1, y0 up to y1; `slope`: how far the big roof climbs for each metre back, `rise`: how far its own does; the two meet behind. holes: its windows; cheeks: which sides show their boards, [at u0, at u1]; over: how far its roof stands out on each side.
- `eaveBox(f, { tip, foot, top, o = 0.05, look = gloss(0x3b332e, 'brown') })`: A boxed eave seen from the gable's end: the dark board that closes it, its lower edge a hollow curve from the tip of the eave in to the wall (P1564, P1574). tip, foot: [u, y] of its outer point and where it ends on the wall; top: where its curve begins, up under the verge.
- `clippedGable({ mid, ridge: top, front, back }, y)`: The line of a half-hipped gable's wall, as [o, y] from the back to the front, for a wall that runs across the house: up both slopes and level at `y` between them. mid, ridge, front, back: as `clippedRoof` has them.
- `clippedRoof(f, { u0, u1, mid, ridge: top, front, back, left, right, over = 0.14, skin = {}, caps = CREST, verge, spout = BLACK, spouts = [true, true], seed = 1 })`: A roof of slates whose gables are cut off at the top by small hips, as on old houses in Hugh Town (P308, P398). front, back: [o, y] where each slope meets its wall; left, right: [height of the small hip's foot, how far in the ridge begins], or nothing for a plain gable; over: how far the eaves stand out; skin: the slates, as `slated` has them; verge: the board or mortar up the gables; spouts: front, back.
- `slateHooks(f, { u0, u1, top: [oa, ya], foot: [ob, yb], wide = 0.28, gauge = 0.2, look = HOOK })`: The bright steel hooks that hold each slate by its foot, on a slope of `slated` with the same `wide` and `gauge` (P1316). top, foot: [o, y]. Close to only.
- `mansardSide(f, { u0, u1, y0, y1, inn = 0.2, ends = [0, 0], boards = [0.14, 0.14], slate, growth, grown, look = UPVC, seed = 1, wide = 0.25, gauge = 0.17, vary = 0.14 })`: One side of a mansard: slates hung on a wall that leans back, with a painted board up each end (Anjeric on the Strand, P182, P112, P24). f: along its foot, which stands at o = 0 from u0 to u1 at height y0; at y1 it has gone back by `inn`, and its two ends have drawn in by `ends`, [left, right]. boards: [left, right] width of the boards, 0 for none. Windows: `mansardLight`.
- `mansardLight(f, { u0, u1, y0, y1, o = 0.03, split = [], vent, rail = 0.13, deep = 0.3, look = UPVC })`: A window that stands upright in a mansard's slates, in a broad painted frame with a cheek each side: u0..u1, y0..y1 the frame's outside, its face at o; split: where its uprights stand; rail: how wide the frame is.
- `orielRoof(f, { plan, eave, tip, back: [o, y], look, clay, finial = 0.5 })`: The small slated roof of an oriel that runs back into the house's own (P320, P207): hips up from three eaves to a clay finial, and a clay ridge from there to the slope behind. plan: its eaves as four [u, o] places, left to right; eave: their height; tip: [u, o, y] of the finial's foot; back: [o, y] where the ridge meets the slope.
- `slatedDormer(f, { mid, half, face, back, foot, eave, top, win, clad, cheeks = clad, slates, board = UPVC, ridge = CREST, lip = 0.12, over = 0.1, seed = 1 })`: A gabled dormer under slates of its own, with a clad front and cheeks: f looks out of it. mid: its middle; half: half as wide as its front; face, back: how far out its front stands and its ridge ends; foot, eave, top: of its front; win: its window, { half, y0, y1, style }; slates: as for `slated`; board: the white boards along its edges.
- `capTiles(f, a, b, { r = 0.11, long = 0.45, tones = CAPS, grown = CAPS_GROWN, much = 0.35, seed = 1 } = {})`: Half-round clay tiles laid one by one along a ridge or a hip, each lapping the next by a hand, orange with lichen here and there (P1207, P1285): from a up to b, both [u, o, y]. tones: the clay's colours; grown: the lichen's, on `much` of them; long: of one tile. One line from further off, and there from afar too, for these make the roof's outline.
- `paleRuns(f, { top: [o0, y0], foot: [o1, y1], u0, u1, from, to, many = 16, look = of('concrete', 0x767e86), seed = 1, lift = 0.045 })`: Pale runs down the slates below a chimney or a sheet of lead, where the rain has carried lime (P1207, P1203). The slope falls from `top` to `foot` ([o, y]); runs from u0 to u1 begin `from` metres down it and reach at most `to`. Close to, and from the middle distance the broad ones.
- `seamedPyramid(f, { u0, u1, o0, o1, eave, head: H, pitch = 0.5, edge = 0.14, look = STANDING_GREY, trim = gloss(0x3f444a, 'grey'), seed = 1 })`: A low roof of grey metal sheet on four sides, standing seams running up each to a flat-topped lantern in the middle (the church hall, P394). eave: its height at the edge u0, u1, o0, o1; head: { u0, u1, o0, o1, y }, where it meets the lantern; edge: how deep the sheet is folded down.
- `hipTiles(f, a, b, { look = of('concrete', 0xc4714c), r = 0.125, long = 0.42, joint = of('concrete', 0x8a5a42), seed = 1 } = {})`: New clay hip or ridge tiles, each butted to the next with a line of mortar between (Island Fish): from a to b, [u, o, y]; long: a tile; r: half its width.
- `edgedFelt(f, { u0, u1, o0, o1, y, look = PALE_FELT, edge = METAL_EDGE, high = 0.11, over = 0.04, sides = [true, true, true, true] })`: A flat roof of pale felt from (u0, o0) to (u1, o1), its top at y, with a thin metal edge standing a little proud of the walls (Godolphin House, P43). sides: [front, back, left, right], those that have the edge; high: of the edge.

### kit/round.js
Things built round: the walls of towers and windmills stone by stone, what hangs on them, and the roofs and seats that run round their feet (walls.js has `bentRound`, for thin work in courses).

- `roundFace(x, z, r, deg)`: The flat frame that looks out from a round thing's middle at an angle, r from it: for windows, doors, signs, and piers that stand against it.
- `roundSkin({ x, z, r, out = () => r, y0, y1, holes = [], look, step })`: The bare skin of a round wall with its holes left open: holes { a, half, y0, y1 }, a in degrees, half in metres. out: y => its radius.
- `ringWall({ x, z, r, courses, holes = [], tones, mortar, long = [0.42, 0.78], joint = 0.014, pale = 0.2, moss = 0, special = [], tint = null, cell = 0.11, out = [0.006, 0.016], wear = 0.7, pits = 0.35, look = of('coursed', 0x8f8a7b), seed = 1 })`: A round wall of big worn blocks in true courses, every stone laid by itself in pale pointing (Buzza Tower, P1610). courses: from the top down, { y: [foot, head], joints: [degrees] }: joints as read off a photograph, going down from the first; what they leave of the circle is laid by luck, `long` from and to. holes as for roundSkin. tones: linear colours; special: [{ a, y, color }] stones of a colour of their own; tint: (degrees, y) => { pale, moss, orange }; r is the face of the pointing.
- `lichenSpots(f, { spots = [], area = null, many = 130, o = 0.021, tones = [0xc3c3b8, 0xb4b5a9, 0xa9aa9d], seed = 1 })`: Round spots of white lichen on a stone wall: those a photograph shows, [[along, y, radius], ...], and `many` small ones by luck over `area` [from, to, foot, head]. On a RoundFrame `along` is in degrees, on a flat frame in metres. o: how far out the stones stand.
- `roundCoping({ x, z, line, stones = 20, color, pale = 0.5, moss = 0.5, rough = 0.01, seed = 1 })`: A ring of stone worn round at its edge, as a coping or a string course: line [[radius, y], ...] from below to above and over; stones: how many it is made of. Lichen and moss lie thickest on what looks up.
- `corbelRing({ x, z, n, from = 0, a, b, y, r = 0.12, look, square = 0.4 })`: Stone rollers set in a round wall under what it carries: n of them, the first at the angle `from`, each r thick, standing out from `a` to `b` from the middle at height y.
- `slateRings({ x, z, line, gauge = 0.1, wide = 0.14, slate = [0x5b5a56, 0x66635f, 0x525255, 0x6d6a64], growth = [0xb0b0a5, 0x8b8a7d], fleck = 0.34, thick = 0.014, seed = 1 })`: Slates laid in rings on a cone, more of them in each ring going down: line [[radius, y], ...] from its top to its eave (a little hollow, if it has a middle point); fleck: how many carry pale lichen.
- `stoneFin(f, { half, deep, foot, top, joints, tones, mortar, pale = 0.2, pits = 0.35, cell = 0.09, look = of('coursed', 0x8f8a7b), seed = 1 })`: A pier of the same big stones standing out from a round wall like a fin, to carry a roof: half as wide as `half` twice, from the wall to `deep`, its top a slope from `top[0]` at the wall to `top[1]` at its face. joints: the heights of its courses, from above down. f: its roundFace at the wall.
- `ringSlab({ x, z, r0, r1, a0, a1, y0, y1, look, under = false, step = 8 })`: A piece of a ring, flat on top: a bench's seat, a step, a slab of paving. From r0 to r1 from the middle, between two angles (degrees), from y0 to y1.
- `obscuraCabin(f, { wide, y0, y1, peak, wall = of('render', 0xe9e9e4), lid = gloss(0x3a3d40, 'black'), over = 0.12 })`: The white cabin of a camera obscura on a roof: a square box with a thin dark edge and a very low pointed lid, the lens's hood on top. f: its middle; wide: along each side; y0 its floor, y1 under its lid, peak the lid's point.

### kit/walls.js
Walls of a house: stone, boards, hung slates, piers, and plain ones with their openings; lower blocks and wings.

- `wallFace(f, { u0, u1, o = 0, y0, top, holes = [], stone, worn, look, seed = 1 })`: A wall in a frame, of granite, of old masonry (`worn`, settings of `rubbleFace`) or one finish; `top` is [[u, y], ...] from left to right.
- `wallFlank(f, u, way, { o0, o1, y0, top, holes = [], ...more })`: The same for a wall that runs outward from o0 to o1 along u, seen from its `way` side; top and holes give their places in o.
- `wallRear(f, { u0, u1, o, top, holes = [], ...more })`: The wall behind: u0, u1, o and its holes as seen from the front's own frame.
- `paintedBoards(g, o, u0, u1, y0, y1, look, holes = [], top)`: A wall of painted boards laid level: flat, with a shadow line to each board close to. top: a line of [u, y] if it is not square.
- `GREY_RUBBLE`: Rough grey granite for `granite(..., 'coursed', { ...GREY_RUBBLE, seed })`, its `look` for further off.
- `GREY_LOOSE`: Loose stones of the same granite, for `boulderWall`.
- `uprightBoards(f, { u0, u1, o = 0, y0, top, holes = [], tones = SILVER, look = BOARDS, wide = 0.11, seed = 1 })`: Upright boards on a wall from u0 to u1, cut to the line `top` ([u, y], left to right) and round `holes`, each board of its own shade; one flat wall from further off.
- `granitePier(f, u0, u1, o0, o1, y0, y1, seed, how = GREY_RUBBLE)`: A rough granite pier: its front, its two sides and loose stones on its head.
- `post(f, u0, u1, o0, o1, y0, y1, hex = 0x8a847a, way = 'y')`: A post or beam of weathered timber whose grain runs `way` (y up, u along, o out).
- `tonedBoards(f, { u0, u1, o = 0, y0, top, holes = [], hex, seed = 1, wide = 0.145 })`: A wall of upright boards, no two of one tone, with a dark joint between each and the next. top: u => its height there.
- `sideWall(f, u, way, { o0, o1, y0, y1, top, look, holes = [], stone, seed = 1 })`: A wall that runs outward: along u, seen from the `way` side (1 from the right), from o0 to o1, up to `top` ([[o, y], ...]). Its holes give their places in o.
- `levelBoards(g, { u0, u1, o = 0, y0, y1, top = [[u0, y1], [u1, y1]], holes = [], look = WEATHER, high = 0.15, seed = 1, vary = 0.17, thick = 0.018 })`: Boards laid level on a wall, gone silver in the weather, each a little its own shade. top: a line of [u, y], which may peak once.
- `jambs(g, list, o, y0, y1, w = 0.12, hex = FRAME, deep = 0.06)`: Oak posts at the edges of openings, from y0 to y1.
- `plainAfar(f, { holes = [], ...wall })`: From afar a wall is one piece with its windows laid on it: strips too narrow to be drawn at that distance would leave gaps beside them.
- `hungSlates(f, { u0, u1, y0, y1, holes, round = [], seed, lip = LIP, size = [0.162, 0.114], uneven = 0.44, tones = SLATES, hung = HUNG, rounded = SCALLOP, bands = [], under: edge = [[u0, y1], [u1, y1]] })`: Slates hung on a wall one by one, about 16 by 11 cm showing, none quite true, each course breaking the joints of the one below; brown and ochre ones keep company. round: windows with a course of rounded slates under them. size: [wide, high] of what shows; uneven: how far their widths differ; under: [[u, y], ...], a sloping edge they are cut to, as under a low gable (P268); bands: heights to cut the wall behind at, where `f` bends it (porthcressaview.js).
- `splitStone(f, u0, u1, o0, o1, y0, y1, look, seed, swell = 0.024)`: One dressed stone with a split face: a block, and close to the broken face laid on it.
- `stonePier(f, u, y0, y1, seed, { w = 0.31, foot, tones = PIERS, far = GRANITE, proud = 0.09, swell })`: A pier of single granite stones standing a hand's breadth out of the wall, from the street to the soffit.
- `backBlock(f, u0, u1, o0, o1, y0, y1, look, { holes = [], roof = FELT, ends = [true, true], foot })`: A plain block built on behind, down to `foot`, under a flat roof or a lean of slates: o0 is its far wall, o1 the wall it stands against; y0, y1 its height at each.
- `OLD_RUBBLE`: Weathered brown and pink rubble that reads as rough stone and not as pebbles, for `granite(..., 'coursed', { ...OLD_RUBBLE, seed })`.
- `flatBlock(plan, { y0, top, look, walls = [], sunk = 0.45, roof = OLD_FELT, cope = coping, thick = 0.3 })`: A flat-roofed block on a convex plan, its corners in order with each wall's left first. `walls[i]` = { look, holes(side) }; its roof lies `sunk` below the wall head.
- `plainHouse(a, b, half, { y0, eave, ridge, look, cover = ROOF, front = () => [], back = () => [], ends = [], verge = 0.12 })`: A house under one ridge, from a to b, `half` as deep to each side. Its front is on the right hand of a to b turned to look back: n of the frame b to a.
- `evenWindows(long, y0, high, floors, style = SASH, gap = 3.1)`: Openings where no photograph shows them: as many as fit, evenly, on each of `floors` (heights over y0). Say so where you use it.
- `gabledWing(f, { a, w, R, E, d0, d1, from, walls: [gable, side], holes = [], left = [], right = [], cover = OLD, foot = 4.7, trim = 0.1, spout = GUTTER_BLACK, tiles = TERRACOTTA })`: A wing with a gable, running back from a roof it dies into: `a` its ridge along the front, half its width, [ridge, eave], from d0 (where the ridge meets the other roof) to d1.
- `battenWall(g, { u0, u1, o = 0, y0, top, holes = [], look, gap = 0.29, batten = 0.05, out = 0.026, from = u0 + 0.06, seed = 1 })`: Upright boards set edge to edge with a narrow batten nailed over each joint (Moonrock, Bryher, P564). top: [[u, y], ...] left to right; gap: from batten to batten; look: its paint; out: how far a batten stands proud.
- `verandah(f, { o: [back, front], roof: [top, foot], u0, u1, posts, open = [], floor, rail = [0.82, 0.09], look, slates, spout, seed = 1, gap = 0.13 })`: A verandah under a lean of slates against a wall: square posts with a small cap under a beam, a rail on thin balusters between them but where one walks in, and a boarded ceiling (Bryher's post office, P702). o: [the wall, the posts]; roof: its [o, y] at the wall and at the eaves; posts: where they stand along u; open: pairs of posts with no rail between.
- `limeFlakes(g, { u0, u1, o = 0, y0, y1, many = 300, patches = 7, seed = 1 })`: The last of an old limewash on a stone wall, in flakes that hang together in patches, from u0 to u1 and y0 to y1 on a wall at o. many: how many flakes.
- `streaks(g, { top, foot, o = 0, many = 46, tones = STREAKS, seed = 1 })`: Weather run down a smooth cement gable, from under its roof: top is a line of [u, y], foot how low the longest may reach. tones: some darker than the wall, some paler.
- `bentRound([cx, cz], r, draw)`: A wall bent into a tube round a place [cx, cz], for a mill or a tower: r(y) its radius; draw(m, f) lays it on the flat, and every corner is carried round.
- `onRound([cx, cz], r, a)`: A frame that touches a round tower of radius r about [cx, cz] where it looks towards `a` (radians from +x towards +z): u to the right as seen from outside, o out of the wall.
- `roundWall([cx, cz], { r: [r0, r1], y0, y1, holes = [], stone, weather = () => [1, 1, 1], joints = weather, seam = 0, sill = of('concrete', 0x8a8274), cut = m.level > 2 ? 0.34 : m.level > 1 ? 0.5 : m.level > 0.5 ? 0.9 : 1.3 })`: A round wall of squared stone in courses, true to the curve, for a tower or a mill, with flat windows let into it. r: [its radius at y0, at y1]; stone: as for `ashlar`, its `look` for further off; holes: { a: the way it looks, half: half its width, y0, y1, head: how high the long stone over it is, sill: a stone under it, and the rest as for a window }, `deep` from the wall to its frame; weather(a, y): [red, green, blue], how much darker or redder the stone is there; joints(a, y): the same for the mortar; seam: where the courses begin and end, clear of every window.
- `endWall(f, u, way, line, make, foot, holes = [])`: A wall across a frame at u, looking along `way`, its top a line of [o, y]; holes in o too. make(g, wall): what makes it, given the wall's own frame.
- `quoins(f, u0, u1, right, left, { y0, y1, high = 0.34 })`: Bigger stones up a front's two corners, long and short by turns, standing a little proud of both faces.
- `bigQuoins(f, u, o, su, so, y0, y1, tones, seed, big = 1)`: Large stones at a corner, long and short by turns; su, so: which way the walls run from it.
- `lichenFreckles(g, { u0, u1, o = 0, y0, top, holes = [] }, { many = 24, black = 0.35, pale = [0xa9a89f, 0xb7b6ad, 0x9a9a90], dark = [0x3b3a36, 0x45443f], big = 1, seed = 1 } = {})`: What makes old granite out here look grey: spots of pale lichen and of black on the stones, a few to each (P1081, P143). Close to only. holes: none fall there; black: their share of black ones; big: how large they grow, 1 for a thumb's breadth or two.
- `roughQuoins(f, u, o, su, so, y0, y1, seed)`: The big rough stones at a corner, long and short by turns, standing out from both walls. su, so: which way the walls run from it.
- `roughJambs(f, u, s, y0, y1, seed, { out = 0.07, wide = [0.24, 0.46], skip = 0 } = {})`: Rough stones that stand out at a side of an opening or a corner, short and long by turns. s: which way they run from u.
- `roughCourse(f, u0, u1, y0, y1, seed, out = 0.07)`: One long rough stone across a wall from u0 to u1, standing `out` of it.
- `slateSkirt(g, [a, b, p, q], y0, y1, flare, seed)`: Slates hung cornerwise, each row lapping the one under it, on a slope that flares outward to its foot: [a, b] along its foot, [p, q] along its top.
- `lichenPatches(f, { u0, u1, o, y0, y1, n, size = [0.015, 0.11], tones, seed = 1, holes = [] })`: Patches of lichen, each a flat ragged ring a hair off the wall: n of them between u0 and u1, y0 and y1, out of the `holes`.
- `lichenRounds(g, list)`: Rounds of white lichen on the stones: [u, y, across].
- `brokenWall(f, [u0, u1], [o0, o1], foot, line, { holes = [], skip = [], seed = 1 } = {})`: A broken stretch of wall from u0 to u1, o0 to o1 across, standing on `foot`, as high as `line` says, [u, y] from left to right. holes and skip are for its front, at o1.
- `greatStone(f, u0, u1, y0, y1, o, deep, seed, tones = GREY, lichen = LICHEN)`: A large squared stone of a wall by its face, going `deep` into it.
- `ashlarFar(f, wall, how)`: Stones one by one close to; from the middle distance only in the walls that say `far`, for there each is still two triangles.
- `boardedWall(f, w, look, band)`: A wall of painted boards laid level, each drawn close to; band: the look of the boards round its openings
- `baySlates(f, { u0, u1, deep, splay }, y0, y1)`: Slates hung in three rows round a bay, a strip of lead at each corner.
- `greatCourses(f, u0, u1, o0, o1, y0, y1)`: Great squared stones in courses, each its own shade, standing round a darker heart that shows as their joints.
- `tideStain(f, u0, u1, y, o = 0)`: The dark foot of a wall that spring tides reach, up to y.
- `cedarBoards(g, p, tones = CEDAR)`: Upright cedar boards on a wall between two of its u's.
- `laidWall(g, { u0, u1, o = 0, y0, top }, w, s = 1, seed = 1)`: One wall and what is on it. w: { look } for render or boards, { stone } for granite (with { hewn } too: near to, real stones one by one, as `oldwall` in hewn.js takes it), { worn: { far, ... } } for old masonry flush with its pointing on a wall at any o (`rubbleFace`), or { boards: { tones, look, wide } } for upright boards laid one by one; holes; blocks: long stones [u0, u1, y0, y1]; lines: level lines in render; drip: a dark line over each opening.
- `gabledBlock(f, { u0, u1, ridge: [om, ym], front, back, foot, walls, over = [0, 0], gaps, barge, fascia, cover, slates, lay, crest, spout = BLACK, seed = 1 })`: A whole block under one ridge: walls by `laidWall`, roof, gables and gutters. ridge: [o, y]; front, back: where each side ends, { eave: [o, y], ... }; over: how far its slates stand out at each end; barge: { look, high } boards there; slates: settings of `slated`, for a roof seen from near, with `back` for what the far slope has different; lay: or what lays something else there, tiles say: (m, f, { u0, u1, top, foot, seed }); cover: the plain one.
- `gabledCross(f, { way, mid, half, from, to, top, eave, walls, over = 0.1, ...more })`: The same for a wing that runs out from a house, `way` along o. walls: { low, high, end }: the sides towards less and more u (holes in o), and its gable (holes in u).
- `lappedBoards(f, { u0, u1, o = 0, y0, top: line, holes = [], look = BOARDS, wide = 0.19, out = 0.024, tones = [0xa09a92, 0x938c84, 0xaaa49c, 0x8b857e], seed = 1 })`: Upright boards, every other one laid over its neighbours' edges, on a wall from u0 to u1, cut to the line `top` ([u, y], left to right) and round `holes`; one flat wall from further off. wide: how much of each shows; out: how far the outer ones stand off the inner; tones: hex colours, a board each; fade: how much paler or darker a board is at its foot.
- `batter(head, foot, y0, y1)`: The frame of a wall that leans back as it rises (a battered wall, as forts have): head and foot are its top and bottom lines, each [[x, z], [x, z]] with the left end first as it is seen from outside, at heights y1 and y0; above y1 it stands upright. u runs along the head, so any wall part can be handed it.
- `bareStones(f, { u0, u1, o = 0, y0, y1, much = 0.35, size = 0.34, tones = BARE, holes = [], seed = 1 })`: Stones showing where the render has come off a wall, in patches, from u0 to u1 and y0 to y1 on a wall at o. much: how much of it is bare, 0 to 1.
- `battenBoards(f, { top, foot, o = 0, look, wide = 0.16, vary = 0.26, seed = 1 })`: Upright boards with a batten over each joint, in one old paint, hung from a sloping edge: top and foot are lines of [u, y] from left to right, so a gable's foot may step or curve over a porch.
- `PAINTED_RUBBLE`: Rough granite under many coats of white, for `wallFace` and its like: every stone still stands out, the joints filled with the same paint (P1254, P1226).
- `rubbleFace(f, { o = 0, ...wall }, { far, ...how }, seed = 1)`: Old rubble with no courses (`oldwall` with `lay: fitted`, or whatever else `how` says) on a wall that may stand at o; how.far: the one look it has from further off than the stones can be told apart.
- `tracedWall(f, wall, stones, { seed = 1, cell = 0.06, pale = 0.2, ...more } = {})`: A very old wall whose big stones are where the photograph has them: stones [u0, u1, y0, y1, colour], each worn and flat faced; between and round them smaller ones, each fitted to the next. more: as for `oldwall` (hewn.js).
- `boardAndBatten(f, { u0, u1, o = 0, y0, top, holes = [], tones = SILVER, look = BOARDS, wide = 0.25, batten = 0.055, thick = 0.028, pale = 1.06, seed = 1 })`: Boards set upright edge to edge with a batten nailed over each joint (P456, P331), cut to the line `top` and round `holes`. wide: from joint to joint; tones: the boards' colours, pale: how much lighter the battens are.
- `boardedBarn(f, { u0, u1, ridge: [om, ym], front, back, foot, cover, walls = {}, tones = SILVER, look = BOARDS, wide = 0.16, verge = look, cap = verge, over = 0.14, inside = of('render', 0x1c1a19), spout, seed = 1 })`: A barn or shed of upright boards under one ridge. ridge: [o, y]; front, back: { o: its wall, eave: [o, y] }; cover: { sheet: a look } for corrugated sheets or { slates: a kind, grown } for slates; walls: for front, back, left and right (the sides at u0 and u1) what is other than boards of `tones`: { look } painted or rendered, { tones, look } other boards, holes (places in u, or in o for the sides), open: no wall there, and dark inside. verge, cap: the boards up the gables and along the ridge.
- `jambStones(holes, { long: [far, short] = [0.5, 0.3], high = 0.42, over = 0.36, keep = [-1e9, 1e9] } = {})`: The dressed stones round openings, as `blocks` for `laidWall`: up each side of every hole big ones and small ones in turn, and one long one over it (P829, P1434). long: how far the big and the small ones reach into the wall; high: about how tall each is; over: the lintel's height, 0 for none; keep: [from, to] along the wall that no stone may pass.
- `backWing(f, { mid, half, top, eave, o0, o1, look, slates, end = [], side = [], other = [], foot, seed = 11 })`: A wing behind a house: its ridge runs back at u = mid to o0, slates to both sides, a plain gable at its end. half: half its width; top, eave: heights; o0..o1: how far back it goes; end, side, other: the openings of its gable, of the wall on the side of more u and of the other, in the front's own u and o; slates: `slateSlope`'s kind; foot: its foundations.

### kit/windows.js
Windows, doors and what goes with them, more than kit.js has: what a wall leaves open (for the `holes` of a wall), sills, and windows with a shape of their own.

- `oakLight(u0, u1, y0, y1, split = [], more)`: Glazed doors or a fixed window in oak, its uprights at the shares `split`.
- `ledges(g, holes, o = 0)`: A slate sill under each opening that has `ledge` (true, or a look of its own).
- `casement(u0, u1, y0, y1, style, more)`: A white plastic window standing 8 cm back; `style` as in `window`.
- `sillsAt(f, o, list, look = PALE_SILL, h = 0.07)`: Sills under the openings `list` of a wall that stands at o.
- `paintedGap(u0, u1, y0, y1, more)`: What a wall leaves open for a `paintedSash`; bars: panes across and down.
- `paintedSash(g, h, o, paint)`: A white sash set back in painted boards as wide as the hole, over a painted ledge: h is the `paintedGap` it stands in, o the wall, paint the boards. In h, curtains: false leaves the room behind bare, net hangs a net curtain.
- `twinDoor(u0, u1, y0, y1, paint, more)`: A door of two tall lights over two panels, set back 15 cm, in one paint with its frame.
- `boxSash(u0, u1, y0, y1, across = 2, more = {})`: A white box sash with its frame showing, `across` panes wide, one row to each half of it or two.
- `sills(f, holes, look = STONE_SILL, out = 0.08)`: Stone sills under the openings of a wall at o = 0.
- `ledgesAndHeads(g, holes, o, stone)`: Slate sills under openings that have `ledge`, long stone lintels over those that have `head` when the wall is of `stone`.
- `flushCasement(u0, u1, y0, y1, style, more)`: A white casement almost flush with its wall.
- `bowWindow(f, { a, b, y0, y1, rise = 0.24, hood = 0, light = {}, seed = 1 })`: A shallow bow window from a to b: four lights round a curve, `rise` forward at its middle, on a white sill under a hood of slate, or, with `hood`, a flat white one that high. light: what its windows are given (paint, style and so on).
- `hungSash(u0, u1, y0, y1, paint = white, more)`: A sash of two lights over two, set back 15 cm, over a slate ledge.
- `lightPane(u0, u1, y0, y1, paint = white, more)`: A plain light in a frame, set back 10 cm.
- `pairDoors(u0, u1, y0, y1, paint = white, more)`: A pair of glazed doors, three panes to each.
- `halfDoor(u0, u1, y0, y1, paint = white, more)`: A door glazed in its upper half, its frame in the same paint.
- `hoodedBay(f, { u0, u1, deep = 0.7, splay = 0.3, foot, y0, y1, lights = 3, roof: [top, inn = 0.5, lip = 0.14], paint, wall, slates, cover, hips, shut = [false, false], split, seed = 1 })`: A bay of glass between posts under a slope of slates with hipped ends, on a low wall. u0, u1: along its face; splay: how much wider it is where it meets the wall; lights: how many its face has; roof: [height at the wall, how far its ends draw in there, overhang]; shut: [left, right], an end that is wall and not glass. slates: settings of `slated`; hips: what its two hips are covered with.
- `lightStrip(f, o, { u0, u1, y0, y1, panes, look, slab = STONE_SILL, rail = 0.1, seed = 5 })`: A long strip of glass under an eave, as on old workshops: panes [u0, u1] of any width between broad painted posts, standing at o, with a thin slab under it.
- `limeBand(f, u0, u1, y0, y1, o = 0, w = 0.13)`: A flat band of white round an old window, its sill a little proud.
- `smoothBand(f, h, o = 0, band = 0.085)`: A smooth band of render round an opening, and a sill of slate.
- `blackBand(f, holes, o = 0, w = 0.11)`: The black band painted on the stone round an opening, with a black sill.
- `slabAndLintel(f, o, h, lintel = true)`: A slab for a sill under an opening h of a wall at o, and one long stone over it.
- `boardShutter(f, o, u, way, y0, y1, w, turn)`: A board shutter swung back against the wall: from its hinge at u, `way` along it; two ledges, a brace falling from the hinge's foot.
- `stoneAndSlate(f, o, h, over, wide = 0.22)`: A stone over an opening h of a wall at o (over: how far it reaches past each side, null for none), and a slab of slate under it.
- `drawnCurtains(f, o, spans, y0, y1)`: Curtains drawn back from the middle of a big window, in folds behind the glass: one for each of `spans`, [from, to].
- `frenchDoors(g, [u0, u1, y0, y1])`: White french doors: each leaf two panes across and three up over one sunk panel; a brass handle.
- `boardTrim(f, o, h, look, sill = true)`: Flat boards round an opening h of a wall at o, and a sill under it if it is a window.
- `longLights(f, o, { u0, u1, y0, y1, low, head, list, seed })`: A long window of many lights in one broad white frame. list: [from, to, whether it opens]; posts of whatever width is left stand between them. The glass is one sheet, as there is one room behind.
- `stoneLintel(f, u0, u1, y0, y1, look, seed, out = 0.05)`: One long stone over an opening, its face broken.
- `bowedShopWindow(f, { u0, u1, y0, y1, n, rows, o0 = -0.25, rise = 0.17, look, seed = 90 })`: A shop window bowed a hand forward at its middle, thin bars, `n` panes by rows, standing back in its hole from o0 at its ends.
- `openLeaf(f, u, o, w, y0, y1, t, dir, how)`: A leaf standing open: hinged at u, o, turned by `t` radians from lying along +u (dir 1) or -u (-1), out from the wall.
- `doorSlab(f, u0, u1, y1, foot, look = STEP, out = 0.12)`: A slab for a step before a door, its top at y1, down into the ground at `foot`.
- `driftLintel(f, u0, u1, y0, y1, seed)`: An old ship's timber used again as a lintel: rough, grey-brown, split along its length (P1130).
- `wallOfLights(g, a, b, y0, y1, n, o = 0)`: A wall of windows from a to b: n tall panes with a small one over each.
- `pointedHead(g, a, b, h, top, rise, front, back, look)`: The head of a pointed light in an oak frame: solid oak over two arcs that meet at `h`, springing `rise` below.
- `voussoirs(g, { c, r, spring, deep, n = 11, wide = 0.27, seed, tones })`: A ring of cut stones over a round-headed opening, and the round of its reveal.
- `pointedArch({ c, r, foot, spring, rise })`: An opening with a pointed head, for the parts that go round it. c: its middle; r: half its width; it rises `rise` from `spring`, two arcs that meet. Gives back `holes` for the wall, arc(n, more) for its head, and wide(y), half its width there.
- `archStones(f, p, { deep, ring = 0.2, tones, seed = 1, sides = true, sill = true, mortar = WARM.mortar })`: Cut stones round a pointed opening p (a `pointedArch`): round its head (`ring` wide) and down its sides, their returns `deep` into the wall, and a sill; sides false: none down the sides, the wall's own run up to it.
- `leadedLight(f, p, o, { bars = [], amber = null, glass = 0x223a3e })`: Leaded glass in a pointed opening p (a `pointedArch`): dark panes in a net of lead, `bars` of iron across it, a strip of amber in one of them (P303, P143).
- `slimWindow(g, { u0, u1, y0, y1 }, paint)`: A tall narrow window of two panes, one over the other, flush in the tower's wall (P303, P1576).
- `stepAndMat(f, u0, u1, y, mat)`: A wet stone step at a door and a rubber mat before it, its top at `mat`.
- `stoneSides(f, holes, deep, look = SIDES)`: The sides of openings cut through a thick stone wall, from its face back to the frame, `deep` behind it: cement, or `look`. Only close to.
- `doorBand(f, { u0, u1, y1 }, { wide = 0.15, deep = 0.2, foot, look = DOORBAND })`: A plain painted band up both sides of a door and across its head, standing proud of a stone wall, its sides painted to the door `deep` behind; foot: the pavement.
- `roundWindow(f, u, y, o = 0, { r = 0.26, ring = 0.42, frame = gloss(0xeef0ef), cement = of('concrete', 0x8b8780), glass = gloss(0x6f8b99, 'grey') } = {})`: A small round window, its middle at u, y on a wall at o: glass in a white frame of radius r, in a broad ring of cement that reaches `ring`.
- `porthole(f, u, y, r, { o = 0, rim = gloss(0xd7dad8), wide = 0.035 } = {})`: A round light in a flat rim, on a wall or a door at o: r its glass.
- `portholeDoor(f, u0, u1, y0, y1, { o = 0, look, port = 1.5, r = 0.13 } = {})`: A flat painted door in its frame, flush with a boarded wall at o, a porthole at eye height (port: how high over its foot, 0 for none).
- `panelLight(u0, u1, y0, y1, sill, more)`: The hole for a glazed garden door or window with a white panel below its glass: the panel stands from y0 up to `sill`, drawn by `panelled`.
- `panelled(f, holes, o = 0)`: The panels under the `panelLight`s of a wall at o.
- `threeSash(u0, u1, y0, y1, { side = 0.22, ...more } = {})`: A wide sash window between two narrow ones in one white frame, one pane to each half (P1070); side: what share of its width each narrow one has.
- `strapLeaf(f, u, o, w, y0, y1, { t = 0, dir = 1, tones = LEAF_WOOD, wide = 0.14, straps = [0.16, 0.84], strap = 0.62, hatch = null, seed = 1 } = {})`: A big door leaf of upright boards, as sheds and boat stores have: hinged at u, o, `w` wide, lying along +u (dir 1) or -u (-1) when shut and swung `t` radians out from there. Ledges and a brace on its inner face, strap hinges on its outer one. hatch: [from the hinge, to, y0, y1] of a dark square in it. Gives back the frames of its two faces, { out, inn }, each with u from 0 to w, to hang things on.
- `bowSash(f, { a, b, y0, y1, rise = 0.36, n = 7, rows = 4, post = 0.1, band = 0.34, foot = y0 - 0.5, lid = 0.13, side = 0.07, look = gloss(0xeeeeea), lead = LEADEN, seed = 1 })`: A bow window in one piece, curved from end to end (Quarter Deck, P1499): thin bars, `n` panes by `rows`, a flat post at each end, an apron down to `foot`, and over it a deep moulded band under a lid of lead. a, b: its glass; y0, y1: foot and head of it; rise: how far its middle stands out; post: how wide its ends are; band: how high what is over the glass is; lid: how far that stands out.
- `fanDoor(f, { u0, u1, y0, spring, deep = 0.18, rows = [[0.09, 0.32], [0.45, 0.55], [0.6, 0.83], [0.87, 0.96]], fan = [5, 0.2], leaf, frame = gloss(0xeeeeea), reveal, fill = reveal, glass = false, bar = 0.011, w = 0.05, top = spring - 0.025, seed = HALL })`: A street door in a round-headed opening (Albany House, P1399; Quarter Deck, P1499): a leaf of raised panels in two columns, a white or painted frame, and over it a half-round light with bars like a fan. u0, u1: the opening; y0: the step; spring: where its arch begins; deep: how far back it all stands; rows: [height, height, ...] of the panels from the foot up, as shares of the leaf; fan: [bars, radius of the hub, 0 for none, share of the way out of a second ring, 0 for none, how far out the bars run]; frame, leaf: their paints; reveal: what the sides of the opening are; fill: what closes the square corners the wall leaves round the arch; glass: how many of the rows, from the top, are glass; top: the leaf's head, if it ends lower than the arch begins. `archHoles` cuts the wall. Gives back the leaf's own { l, r, o, top } for its knocker and plates.
- `hungVent(f, o, { u0, u1, y0, y1, out = 0.3, w = 0.045, paint: look = CASEMENT_WHITE })`: A light hung at its head that stands open: its frame pushed out at the foot by `out` (P1549).
- `panelFront(f, o, { u0, u1, y0, y1, door: d, lights, rail = y0 + 1.0, over = y1 - 0.36, kick = y0 + 0.16, open = [], leaf = true, look = CASEMENT_WHITE, panel = PANELLED, seed = 1 })`: The glazed front of a flat or a small terrace house in white plastic (Great Ganilly, P1549): a glass door with a light over it, and beside it tall lights over flat panels, with hinged vents along the top. u0, u1, y0, y1: the opening it fills; door: [from, to]; lights: where the others stand, [from, to] each; rail: the height of their sill; over: that of the bar under the vents; kick: of the plinth; open: how far each vent is pushed out, in turn; leaf: false where the door stands open.
- `glassLeaf(f, o, [a, b], y0, y1, { look = CASEMENT_WHITE, low = 'glass', seed = 1, way = -1 } = {})`: The leaf of a plastic door: glass over glass, a broad rail between them at the height of its handle. low: glass or a flat panel below; way: which side its handle is on, -1 the left.
- `roundArch({ c, r, foot, spring, rise = r, steps = 9 })`: An opening with a round head, or a flatter one where `rise` is less than r: one arc of a circle. Used as `pointedArch` is, by `archStones`, `leadedLight` and `archedBoards`. steps: how many pieces the wall's own hole is cut in.
- `archedBoards(f, p, o, { from = p.c - p.r, to = p.c + p.r, n = 6, wood = [0x2e2320, 0x332825, 0x291f1d], thick = 0.045, straps = [], back = false, seed = 1 } = {})`: Upright boards cut to the head of an arched opening p (`roundArch` or `pointedArch`), their face at o: a door, or one leaf of two (from, to: its edges). n: how many boards; gaps show dark between them, each has its own shade. back: seen from behind as well.
- `lightHoles({ lights, y0, y1, deep = 0.16 })`: The bare holes for a wall that `mullionedLights` fills.
- `mullionedLights(f, { lights, y0, y1, deep = 0.16, band = 0.14, tones = [0x8b8170, 0x94897a, 0x7e7566], glass = 0x1e2628, net = 'diamond', panes = [1, 4], lead = gloss(0x7f8886), sill = null, mesh = [0.085, 0.135], seed = 1 })`: Old square-headed lights side by side in a frame of cut stone with stone mullions between (P246, P1117). lights: [[u0, u1], ...]; band: how broad the stone is round them; net: 'diamond' for leads laid cornerwise, 'bars' for plain panes, null for none; panes: for bars, how many each way; sill: its colour when that differs.
- `splayedShopWindow(f, { u0, u1, y0, y1, deep = 0.55, splay = 0.45, foot, fascia = 0.2, rise = 0.24, look = UPVC_WHITE, lead = of('render', 0x7f8588), base, goods, seed = 1 })`: A shop window that stands out from its wall on a stone base, its two sides splayed (Tideline's, P308): sheets of plain glass between square painted posts from y0 to y1, a deep painted fascia over them, and a lid of lead leaning back to the wall. u0, u1: at the wall; deep: how far out; splay: how much narrower each side is at its front; foot: where its base ends below; base(g, wall): what makes the base's walls; goods(g, long, i): what each side shows behind its glass, which stands at -0.045.
- `shopGoods(f, o, { hang, sill, tones = BEADS, seed = 1 })`: Goods in a shop's window, close to only, a finger's breadth before its dark glass at o: strings of beads and shells hung from `hang` ([from u, to u, top, lowest]), and small pots, boxes and bottles standing on `sill` ([from u, to u, y, tallest]). tones: what they are coloured.
- `rollerShutter(f, { u0, u1, y0, y1, o = 0, look = ROLLED, slat = 0.095, deep = 0.1 })`: A steel roller shutter, down: curved slats one over another between two guides, a heavier bar at its foot. u0..u1, y0..y1: the opening; o: the wall's face, the slats a little behind it.
- `upAndOver(f, { u0, u1, y0, y1, o = 0, deep = 0.1, look = UPOVER, ribs = 9 })`: A garage's up-and-over door: one sheet pressed in level ribs, its lock and handle low in the middle. u0..u1, y0..y1: the opening; o: the wall's face, `deep` in front of the door.
- `splayedShopBay(f, { u0, u1, splay = 0.7, deep = 0.9, foot, sill, head, top, look = WHITE, lead = of('concrete', 0x8c8f90), front = 2, panes = [2, 3], side = panes, blind = 0, over = 0.12, seed = 90 })`: A shop's bay with a broad front and two slanting ends, white posts, panes in thin bars and a flat roof that stands out over it (P1691). u0..u1: where it meets the wall; it stands `deep` out, its ends slant over `splay`. foot: where the boards under it end; sill, head: the glass; top: of the flat roof; front: how many windows side by side; panes, side: [across, up] in each of those and in the ends; blind: how far a woven blind hangs.
- `lunetteVent(f, { u0, u1, y0, y1 }, { o = 0, wall, look, sill, deep = 0.14, n = 5 } = {})`: A half-round hole for air in a thick wall, louvres across it, a sill under it (the Watch House, Tresco, P1316). Give the wall a hole of the same u0, u1, y0, y1 (no `style`); wall: the look of the wall round its head; deep: how far back the louvres stand.
- `openDoorway(f, o, { u0, u1, y0, y1 }, { frame, leaf = frame, half = null, wide = 0.1, room = of('render', 0x17181a) })`: A doorway standing open, for a hole made with `style: null` and the same h: its frame, the dark room behind, and, with `half`, the lower leaf of a stable door shut across it up to that height (P354).
- `dressings(holes, { over = 0.2, high = 0.3, sides = [0.42, 0.18], tall = 0.36, foot = 0.1, seed = 1 } = {})`: Dressed stones round the openings of a coursed wall: one long stone over each, and up its sides blocks long and short by turns. Gives the places [{ u0, u1, y0, y1, part }] to keep the wall's own stones out of (`skip` of ashlar); hand the same list to `dressed` to draw them. over: how far the long stone reaches past each side; high: its height; sides: how wide the long and the short blocks are; tall: how high each; foot: the height of the sill stone, 0 for none.
- `dressed(f, o, list, { tones, sill = tones[0], out = 0.075, deep = 0.12, seed = 1 })`: The stones of `dressings` on a wall at o, their tones (looks) by turns; the sill stands `out` and is as deep as the opening.
- `roundHeads(f, { u0, u1, spring, y1, n, o, look, post = 0.05, edge = 0.05, rise = 9 })`: The head of a row of lights with round tops, as old shop fronts have (P668, P182): a painted board over n lights between u0 and u1, cut to an arc over each, from `spring` up to y1. The glass is a plain window behind it, of n lights. o: the board's face; post: what stands between two lights; rise: of a flatter arc.
- `pilasterDoorcase(f, { u0, u1, foot, head, top, pil = 0.34, out = 0.14, over = 0.42, deep = 0.46, look })`: A plain Georgian door surround (Lyonesse, P182, P668): a flat pilaster each side on a block, a deep frieze, and a broad flat hood on two mouldings. u0, u1: the opening; foot: the pavement; head: the opening's top; top: the hood's; pil: a pilaster's width; out: how far it stands out; over: how far the hood reaches past the pilasters, deep: out from the wall.
- `blockedJambs(f, { u0, u1, y0, y1, tones, lintel, high = 0.36, seed = 1, o = 0, over = 0.3 })`: Dressed stones up both sides of an opening in a rendered wall, long and short by turns, under one long lintel (the Strand's Catholic church, P182, P668). u0, u1: the opening; y0, y1: its foot and head; o: the wall's face.
- `paintedReveal(f, { u0, u1, y0, y1 }, look, { deep = 0.16, sash = gloss(0xeeefec) } = {})`: A white sash at the back of a deep opening in a rendered wall, whose sides, head and ledge are painted `look` (the pink house on the Strand, P668, P207). h: the hole, left bare by its wall; deep: how far back the sash stands.
- `foldingDoors(f, { u0, u1, y0, y1, o = 0, look, seams = [], hinges = [[], []], iron = gloss(0xa79a86, 'grey'), wide = 0.105 })`: Tall folding doors of upright boards, as a boathouse has: u0 to u1, y0 to y1, standing at o. seams: where one leaf meets the next; hinges: [[u, ...], [y, ...]], a pair of plates at every crossing (P458, P128).
- `slabHeads(f, o, list, { look = CAST_HEAD, high = 0.42, out = 0.05, side = 0.12 } = {})`: The flat concrete head of a 1960s window, standing proud of the render, with a thin lip along its top (Godolphin House, P43). list: the openings of a wall that stands at o; high: of the whole; out: how far it stands forward, its lip 7 cm more.

### kit/yardwalls.js
Walls, boulders and fences of gardens and yards, along a line of places.

- `lineWall(f, line, { foot, top, wide = 0.45, seed = 1, how = OLD_RUBBLE, cap = CUT, sides = [1, -1], capLong = [0.35, 0.8], lip = 0.03 })`: A mortared wall along [u, o] points, a row of rough stones laid along its top. foot, top: [height, height] at its ends; capLong: the shortest and longest of the top stones, which stand out by `lip`.
- `dryWall(f, line, side, seed, size = 0.4, { looks = STONE, core = CORE, round = false, half = 0.2 } = {})`: Field stones laid dry along a line of [u, o, foot, top], shown on the side `side`; behind them a low core.
- `fieldWall(f, line, foot, top, seed, wide = 0.34)`: A low wall of field stones along a line of [u, o], both faces.
- `boulderLine(f, line, foot, top, how)`: Boulders laid dry along places [u, o, top], from `foot` up to `top` where none is said.
- `wallCore(f, line, foot, top)`: The core of a dry wall and the edge of the bed it holds.
- `freeWall(a, b, y0, y1, wide, look, y2 = y1)`: A free wall with a rough coping between two places [x, z], from height y1 to y2.
- `crag([x, , z], r, top, n, tones = SPLIT)`: A block of granite as it was split: a ball cut by some eight planes, so that it has faces and worn corners. r: half its width; it goes down into the ground below its `top`; n its luck.
- `boulders(stones, { under = 1.4, pale = false, lowest = 99 } = {})`: Weathered granite boulders [x, z, r, top] on the ground. Each runs down `under` metres below its top, or to `lowest` if that is lower; pale ones lie clean on sand.
- `pickets(f, line, y, high = 0.95, PALE = GREY, gap = 0.15)`: A fence of pale upright boards on two rails, posts behind.
- `boardRail(f, line, { low = 0.5, paint = 0x36443a, post = gloss(0x8d9497, 'grey', 150) } = {})`: Two painted boards bolted to galvanised posts, sloping with the ground they follow (Leumeah's ramp, P1502). line: [u, o, foot, head] for each post; low: how far the second board is under the first.
- `iviedWall(line, { stones = GREY_RUBBLE, bare = 1, size = 0.3, leaves = 2300, ivy = IVY_LEAF, shade = IVY_SHADE, far = IVY_FAR, squared = null, seed = 1 } = {})`: An old stone wall with ivy grown over its upper half and its top, hanging in lumps. line: [[x, z, foot, how high the ivy stands], ...], each at least 1.3 m high; it shows its stones to the left hand as the line runs back. bare: the height of stone left showing; shade: what is dark between its leaves; far: all of it from afar; squared: { tones, mortar, ... } as for `oldwall`, for one of rough blocks in courses instead of boulders (Buzza Hill, P1609).
- `plankFence(f, { planks, posts, foot, high = 0.15, look = of('boards', 0x98948c), wood = [0xa39f99, 0x98938b, 0xaca8a2, 0x8c877d] })`: A fence of weathered planks laid flat with gaps between: planks [u0, u1, top], posts [u, top] behind them down to `foot`.
- `slatPergola(f, { u0, u1, rails: [a, b], y, gap = 0.2, look = of('boards', 0xb7b1a6) })`: A light pergola over a path: two rails along u, their middles at `rails`, thin slats across them.
- `heapedWall(f, line, { tones, side = 1, wide = 0.6, size = 0.36, seed = 1, shape })`: Boulders heaped into a wall along [u, o, foot, top] points, each its own shape and smooth, the face at `side` of the line and the top; behind them stands the mapped wall. shape: what else `boulder` may be told of each: { square, cut, rough, sides }.
- `turfWall(line, wide, seed, turf = true)`: A dry wall of golden field stones with turf growing over its top, along points [x, z, foot, top].
- `roundBoulder(f, u, o, y, [l, w, h], turn, seed, tone)`: A rounded boulder at u, o, its middle at y: l by w by h, turned by `turn`.
- `shard(x, y, z, r, n, tone)`: A piece of broken granite: flat faces that meet at sharp edges, as it splits, each turned its own way to the light. [x, z] and y its middle, r its size.
- `tumbledBank(f, line)`: The face of a bank: broken granite tumbled against the earth, no two alike and none in line, smaller towards the top (P47).
- `rubbleWall(f, line, foot, top, seed)`: A garden wall of field stones along a line of [u, o], its outer face to the road.
- `roundTopWall(f, line, { how, wide = 0.42, seed = 1, cap = CAST, high = 0.12 })`: A mortared wall along points [u, o, foot, top], with a rounded cement back that follows it.
- `roughWall(f, line, { thick = 0.42, how = YARD, cap = true, seed = 1, back = true })`: A wall between two places of f, seen from both sides: rough stones, a top of their own. line: [u, o, foot, top].
- `pyramidPier(f, u, o, w, y0, y1, tip, seed)`: A square pier under a low stone pyramid.
- `cobbleTopWall(f, line, { foot, high, wide = 0.5, seed = 1, tones = DRY.tones })`: A dry wall along [u, o] places with rounded stones along its top, seen from both sides. foot: the ground's height so many metres along it; high: how high it stands over that; tones: its stones' colours.
- `copedWall(f, line, y0, wide, look, cope = coping)`: A free wall along [u, o, top] points, `wide` thick, with a rough coping; cope: what that is made of.
- `plankRail(f, line, y, { rows, high, look, posts, foot = null, gap = 1.25 })`: A rail of level boards along a line of places, between posts.
- `paleFence(f, a, b, foot, high, n, seed)`: Upright silver boards from a to b ([u, o]) on two rails, n of them.
- `closeFence(f, line, y0, y1, seed, { look = FENCE, tones = GREYED } = {})`: A close fence of greyed upright boards along [u, o] places, from height y0 to y1.
- `boardGate(f, a, b, o, y, woods = [0xb98f68, 0xa97f5a, 0xc39a73])`: A garden gate of upright boards from a to b, its top in a shallow curve.
- `archedGate(f, u0, u1, o, y, { high = 0.55, up = 0.2, n = 7, look = gloss(0x3f7fc4), iron = gloss(0x8d8f8e, 'grey') } = {})`: A small painted gate of boards whose tops make one round arch between two straight uprights (P1146): u0 to u1 at o, its foot at y; high: to the top of its uprights, up: how much higher the arch stands.
- `blockCoping(f, line, { o0 = -0.32, o1 = 0.06, high = 0.2, long = 0.62, tones, far = of('coursed', 0xb59c78), seed = 1 })`: Rough blocks with worn edges laid end to end along the top of a parapet, no two as high: line [[u, y], ...] is what they lie on, in the wall's own frame; o0 to o1: their depth (P458, P975).
- `boardScreen(f, u, o0, o1, y0, y1)`: A tall grey screen of level boards between two gardens.
- `lattice(f, u0, u1, y0, y1, o, step = 0.115)`: Painted lattice, bars laid cornerwise in a frame, over a place of a wall's frame. Further off a paler board.
- `castPanels(f, { u0, u1, o = 0, top, foot = 0.4, joints = [], beds = [0.5, 1.05], gap = 0.035, out = 0.035, tone = 0xb9b6ab, wet = 2.35, seed = 1 })`: The panels a quay's wall was cast in, standing a little proud of it, with open joints between. f: along the wall, o out to the water; top: u => y of the deck; joints: where the upright joints are; beds: how far the level ones lie under the deck; wet: below this height the tide has darkened them
- `standingStone(f, u, o, y, high, wide, seed, tones = STANDING)`: A rough stone set on end, `high` above the ground at y and `wide` at its foot.
- `barGate(f, u0, u1, o, y, { high = 1.1, mid = (u0 + u1) / 2, rails = 5, hexes = [0x8f877a, 0x81786b, 0x9b9385, 0x756c60], posts = [true, true], stout = 0.085, rope = true } = {})`: A field gate of weathered boards between u0 and u1, hung at u0: level rails, an upright at each end and in the middle, a long brace up to the middle one; a stout post at either side (posts: [left, right], false leaves one out), rope round the head of the one it shuts on. mid: where its middle upright stands; stout: half the posts' width.
- `openTopGate(f, u0, u1, o, y, high = 1.15, hex = SILVERED)`: A garden gate of old boards between two posts, a row of square openings under its top rail (P1152). u0, u1: the gap; y: the ground.
- `windShelter(f, u, o, y, { r = 2.05, high = 1.75, thick = 0.24, seat = 0.5, long = 1.2 } = {})`: A wind shelter on a promenade: a rendered wall bent round in a horseshoe, falling at its two ends, with a slatted seat inside (P22, P92). It opens along +o; u, o: the middle of its curve, r: half its width, `long` its depth as a share of that.
- `cementTopped(f, line, { foot, top, wide = 0.42, seed = 1, how = OLD_RUBBLE, cement = CEMENT })`: A mortared wall with a thick bed of cement trowelled over its top, pale and lumpy, here and there cracked back to the stone (Moonrock, P564). line: [u, o] places, both faces built; top: the height of the cement, or one for each place.
- `crossGate(f, u, o, y, turn, { wide = 0.9, high = 1.12, look })`: A small framed garden gate, boarded below and with two crosses above, standing open `turn` round from +u on its hinge at u, o; its posts' heads are cut to a slope (Moonrock, P564).
- `palingGate(f, [u0, o0], [u1, o1], y, high, { paint, pales = 7, arch = 0.14, post = 0.1 } = {})`: A garden gate of painted pales between two places [u, o], shut, seen best from its left as you go from the first to the second: wide pales on two rails, their tops in a low arch, a broad post board at each end (P1226, P1327, P1266). high: at the middle of the arch; pales: how many.
- `wornPost(f, u, o, y0, y1, { wide = 0.5, deep = 0.34, hex = 0xb3a594, rust, turn = 0, seed = 1 } = {})`: A tall stone stood on end in a wall or by a gate, `wide` by `deep`, its head worn round (P1226). rust: [from, to], heights over its foot between which old iron has run down its outward face.
- `looseStone(f, y0, { l, w, h, lean = 0 }, look, seed = 1)`: A field stone lying loose at the middle of its own frame (`turnedAt`), its underside at y0: l long, w across, h thick, its seven or eight sides rough and its top a little domed; lean: how much higher its far end (more u) lies. For a pile of slabs or a boulder that is no ball (P831, P710).
- `picketGate(f, a, b, o, y, { high = 1.1, rise = 0.1, paint = gloss(0xeeeeea), gap = 0.02, boards = Math.round((b - a) / 0.14) } = {})`: A gate of painted upright boards on two rails, its head a shallow bow or a hollow. a, b: from where to where along u; rise: how much higher (or, below 0, lower) its middle stands than its sides.
- `paintedFence(f, line, y, { high = 0.95, paint = gloss(0x86a9bf), gap = 0.155, wide = 0.1, post = high + 0.06 } = {})`: A painted picket fence along a line of [u, o]: flat boards with a hand's gap on two rails, and a post at each end of every stretch. There from every distance, as one thin board far off.
- `panelFence(f, line, y, { high = 1.75, tones = LARCH } = {})`: Garden fence panels of thin boards lapped one over the next, gone grey, between square posts; each panel as long as its stretch of `line` [u, o] divides into about 1.8 m.
- `castWall(f, line, { wide = 0.3, round = 0.1, look = CEMENT_CAST, cap = of('concrete', 0x9a948a), ends = [true, false] } = {})`: A garden wall rendered smooth in grey cement, bending as it goes, its top rounded over (P1573, P1564): line: [u, o, foot, top] places; wide: how thick; round: how far down the rounding reaches; ends: a round end at its [beginning, end].
- `concretePostFence(f, posts, { gravel = 0.15, tones = [0x9a9186, 0x8d8479, 0xa59c90, 0x857c72], post = CONCRETE_POST, proud = 0.08, seed = 1 } = {})`: A fence of boarded panels let in between concrete posts, each panel level and stepping down with the ground (P1573, P1574). posts: [u, o, foot, top] places; gravel: how high the concrete board under each panel is; tones: its wood.
- `sleeperBed(f, line, { y0, top, courses = 3, wide = 0.2, out = 1, long = 2.4, looks = SLEEPERS, seed = 1 })`: A raised bed held by heavy pale beams laid on edge, one course on another (before the Watch House, P1316). line: [u, o] places; out: 1 where its face looks the way `stretch` does, -1 the other; y0, top: its foot and head; courses: how many beams high.
- `logFence(f, line, { wide = 0.24, seed = 1, looks = SPLIT_LOG, vary = 0.16 } = {})`: A fence of split logs set on end, side by side and bark to the land, no two as high (the beach at Old Grimsby, P1349, P1557). line: [u, o, foot, top]; each log a half round about `wide` across.
- `greatSlab(f, { long, o = 0, top, under, deep, tone, pale = 0.5, moss = 0.35, rough = 0.05, seed = 1 })`: One great slab of old granite, weathered and lichened, lying on other stones: the lid of a burial chamber, a fallen standing stone. Along f's u from 0 to `long`: top and under are lines of [u, y], its crest and its belly; deep: [u, across] how far it runs from front to back, its middle at o. tone: linear colour.
- `logStumps(f, list, { r = 0.06, look = of('boards', 0x8d8270), top = of('concrete', 0xa3967f) } = {})`: Short ends of old logs stood along the edge of a track to keep wheels off the grass (P541, P53): each [u, o, ground, height].
- `bracedGate(f, from, to, y, { high = 1.1, hex = 0x4f463a, posts = [true, true], post = 0x8f836f, stout = 0.075, tall = 1.25 } = {})`: A five-barred field gate of dark boards with crossed braces to its middle upright, from [u, o] to [u, o], and the squared posts it hangs between (P541). y: [the ground at each end]; high: to the top of its top rail.
- `latticeGate(f, u0, u1, o, y, { high = 1.7, split = 0.6, arch = 0.07, paint = gloss(0xc9c8b8), step = 0.1 } = {})`: A tall garden gate of painted upright boards with a panel of lattice over them and a shallow arch for a head, shut between two posts of its own (Periglis Cottage, P51). u0, u1: from post to post at o; split: how much of its height is boards.
- `boulderCope(f, line, { wide = 0.5, tones = [0x9c8f80, 0x8a7d6f, 0xaa9d8d, 0x7c7064, 0xa08c78].map(lin), upright = 0.3, long = [0.3, 0.7], seed = 1 } = {})`: Rough boulders set along the top of a wall, no two alike, some lying and some stood on edge against each other (P1284, P1285): line as in `roughWall`, [u, o, foot, top]; they sit on the heights `top`. wide: of the wall they lie across; upright: how many of them stand, 0 to 1. Close to, and bigger and fewer from the middle distance.
- `ropePosts(f, line, { high = 0.5, sag = 0.16, hex = 0x8b7a66, rope = of('render', 0xb9a980) } = {})`: Short square posts with one slack rope looped from head to head, along a garden path (Island Fish). line: [u, o, y] of each post's foot; high: a post's height; sag: how far the rope hangs in the middle.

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
- `corrugated(f, { u0, u1, o0, y0, o1, y1 }, look, { pitch = 0.076, deep = 0.018, seed = 1, vary = 0.16, grown = null, under = { layer: LAYER.concrete, color: lin(0x3f3d39) } } = {})`
- `glazing(f, o, { u0, u1, y0, top, at = [], rails = [], look = white, w = 0.075, seed = 90, bare = false })`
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
- `slated(f, { left, right, top, foot, wide = 0.28, gauge = 0.2, slate = [0x5c5a55, 0x65625b, 0x545350, 0x6c675d], growth = [0x8a7434, 0x95803c, 0x7c6a38, 0xa08a48], grown = lichen(), thick = 0.03, vary = 0.32, seed = 1, backed = true })`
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

## drywall.js and garden.js
- `boulderWall(f, line, { looks, side = 1, wide = 0.6, size = 0.42, seed = 1, round = false })`
- `unionFlag([x, y, z], { long: L = 1.6, high: H = 0.8, turn = 0, level = 3 } = {})`
- `clippedHedge(points, { high = 1.8, wide = 1.1, tint = [0x46602c, 0x3a5226, 0x56703a, 0x2f4520], under = 0x263518, leaf = 1, back = 1, coat = 1 }, level)`
- `plant(mesh, rows, level, bare = false)`

## A frame (parts.js)
- `at(u, o, y)`
- `across(u, o, way)`
- `back(u = 0, o = 0)`

## Plants and furniture for `garden` rows (garden.js)
`flax`, `brownfern`, `fern`, `agapanthus`, `tuft`, `bush`, `clipped`, `goldconifer`, `darkconifer`, `creeper`, `gazania`, `iceplant`, `purpleice`, `arctotis`, `mesem`, `beet`, `potato`, `marigold`, `fuchsia`, `roses`, `spindle`, `purplebush`, `russet`, `twiggy`, `pinkescallonia`, `laurel`, `bankalexanders`, `valerian`, `olearia`, `gorse`, `marram`, `heathery`, `greenechium`, `pinkdaisies`, `glossleaf`, `oxeye`, `harestail`, `tussock`, `rugosa`, `darkpetunias`, `daisies`, `turfdaisies`, `euonymus`, `rosemary`, `limefeather`, `featherbush`, `camelliatree`, `bough`, `silverbush`, `sourfig`, `rustcrop`, `olivemat`, `bronzehebe`, `silvermat`, `goldmat`, `pelargonium`, `pinkpelargonium`, `daisybush`, `goldheath`, `mirrorbush`, `bluebells`, `agapleaves`, `freshstraps`, `darkstraps`, `berries`, `lavender`, `blossom`, `copperleaf`, `hebe`, `plume`, `alyssum`, `agave`, `bottlebrush`, `sapling`, `straps`, `camellia`, `gladioli`, `montbretia`, `pinklavatera`, `echium`, `alexanders`, `wintertree`, `echiumclump`, `echiumleaves`, `madeira`, `fatsia`, `leaved`, `latehydrangea`, `pinkhydrangea`, `hydrangeaheads`, `tangle`, `bluntleaf`, `pridetree`, `echiumstar`, `yellowflag`, `fennel`, `goldleaf`, `seaspindle`, `limeshrub`, `mallow`, `whorlshrub`, `aeonium`, `greenaeonium`, `hanger`, `ivy`, `freshivy`, `russetivy`, `aeoniumfall`, `capedaisies`, `geranium`, `rosettes`, `aloe`, `shoots`, `palmclump`, `oldpalm`, `treeechium`, `cordyline`

- `greenflax`: the plain green kind, old leaves going straw (P1210)
- `whiteagapanthus`: the white kind (P1494)
- `evergreen`: a tall shrub clipped by a door, bright leaves: several make a column (P1370)
- `goldball`: a shrub with gold in its new leaves, kept as a ball (P1130)
- `pencilcypress`: a tall narrow cypress, `size` high (P196)
- `redice`: crimson
- `yellowcrop`: a stonecrop with yellow-green rosettes
- `iceleaves`: its shaded side, nearly all leaf
- `paleice`: going over
- `mauveice`: pale mauve, full out (P1266)
- `palm`: dead: how far down its fronds are green, of 1; wide: how thick its trunk is; reach: how long its fronds are
- `euryops`: a bush hidden under yellow daisies (P400, P1398)
- `poker`: red hot pokers over a tuft of straps
- `palehydrangea`: faded pinks over a coat of leaves (P400)
- `fadedhydrangea`: purple and mauve heads going brown among leaves turning red (P1413)
- `hydrangea`: florets: more than 26 makes each head of smaller ones, less even, as they look going over
- `flecks`: `low`: how high it stands for its size; under 0.6 a flat carpet, as thick in the middle as at its edge
- `stonecrop`: (P1393)
- `hogweed`: the same habit under white heads (P716)
- `redvalerian`: the crimson kind, each head a long full one (P48)
- `strawmarram`: marram in spring, last year's straw still thick in it (P151)
- `longgrass`: rough grass left uncut, a little of it gone to straw (P1080)
- `deadheath`: a cushion that has died back, grey-brown (P1517)
- `leafy`: a small shrub under a coat of bright leaves
- `bramble`: brambles: small dark leaves, a few of them new (P1707)
- `petunias`: over a `bush` in a flower box (P1478)
- `redpetunias`: red and a few pale ones among their leaves (P1406)
- `pinkice`: the brighter kind beside `purpleice`, crimson buds among it (P1374)
- `whitepetunias`: white, in the Parade's planters (P307), as is the next
- `lobelia`: violet
- `purplepetunias`: over the sills of the cream restaurant (P307)
- `goldpetunias`: yellow and violet (P1406)
- `fewdaisies`: the same with more leaf than flower, magenta ones among them
- `strawtussock`: the same in winter, most of it straw (P787)
- `redcrop`: a stonecrop gone red, as on a planted roof in June (P750)
- `browncrop`: the same in brown cushions, dry (P750)
- `redfuchsia`: a hardy fuchsia grown tall: small leaves, red bells hanging (P1559)
- `oliveheath`: a heath-like cushion hanging over a wall, olive and brown (P48)
- `maroonleaf`: a shrub with dark red leaves (P1160)
- `cloud`: leaves and flowers all through a ball `size` across its half, not only on its skin
- `creamplume`: a cabbage palm's flower head, full out (P1466)
- `tanplume`: the same going over (P1466)
- `greyagave`: the plain blue-grey kind (P1070)
- `lushstraps`: agapanthus in leaf, broad and shining, the outer ones arching to the ground (P583, P788)
- `bronzebush`: a dense small-leaved shrub, dark and brownish (P583)
- `roundbush`: a dense round shrub kept in shape (P1522)
- `redmontbretia`: the same in scarlet, over fresher leaves (P1499)
- `purpleechium`: the same in flower (P1230)
- `echiumbloom`: the same in flower, mauve (P583)
- `echiumseed`: and gone to seed, a rough green-brown (P1003)
- `blueechium`: pride of Madeira: a shrub of grey leaves, a blue spike on every shoot (P1317)
- `greenmadeira`: the same over, its spikes green (P1266)
- `prideshrub`: a young one without a trunk, its spires only half out
- `greenfennel`: in full growth, bright green (P1477)
- `brightleaf`: a tall shrub of small bright leaves, and the gold and green one beside it (P1486)
- `variegated`: the clipped head of a standard with cream-edged leaves (P1486)
- `magentamound`: osteospermums in full flower over the edge of a lawn (P1486)
- `lilacmound`: the same paler and thicker, hanging over a raised bed (P1283)
- `aeoniumbloom`: the same with its cones of yellow flowers (P1226)
- `greataeonium`: a few broad rosettes on tall bare stems (P1516)
- `shadeaeonium`: the same, dark and glossy out of the sun (P1498)
- `golddaisies`: the same under gold daisies (P1295, P1352)
- `magentadaisies`: the same in full flower (P1302)
- `bronzeflax`: P1309
- `purpleflax`: dark purple-brown, nearly black (P702)
- `blueflax`: blue-green swords (P1309)
- `freshaeonium`: a hill of full green rosettes, each of many broad leaves cupped one inside another, lying edge to edge (P1524)
