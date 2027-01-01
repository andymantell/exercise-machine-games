# Recipes: finishes that have been tried

Settings and small functions in `src/scenery/recipes.js`. Start from one, then set `tones` from a small crop of your photograph. **Try it on a patch first**: copy a line in `tools/kit/samples.js` and draw it, which takes seconds, before a whole wall gets it:

    npm run dev, then /tools/kit/sheet.html?sample=coursed&eye=1.2,1.25,3.3&to=1.2,0.9,0&fov=34&sun=0.5,0.6,0.6

Each picture below is 2.4 m of wall or roof. The sheet's light is harsher than the game's, and greens come out paler: judge colours once more in the game.

## Granite

| `coursed` | `squared` | `packed` |
|---|---|---|
| ![](pictures/coursed.jpg) | ![](pictures/squared.jpg) | ![](pictures/packed.jpg) |
| Courses that wander, stones of all sizes: ordinary old cottages | Cut blocks, true courses, hairline joints: villas and later fronts | No courses, each stone fitted to the next: barns and the oldest cottages |
| 600 triangles a square metre close to | 250 | 1,300: only walls seen from near; `grain: 0.1` elsewhere |

    granite(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, T], [L, T]], holes }, 'coursed', { tones: [...].map(lin), seed: 3 })

### Old stones seen from a stride away: `src/scenery/hewn.js`

| `worn` (`oldwall`) |
|---|
| ![](pictures/worn.jpg) |
| Blunt blocks with flat faces, one fine grain at one scale on all of them, pale lichen in patches as big as a hand, slips packed between, pointing nearly flush: 18th century cottages, barns, chimneys. About 2,900 triangles a square metre close to; `cell: 0.1` a quarter of it, for walls no one stands before |

    oldwall(m, f, { u0: 0, u1: L, y0: FOOT, top: [[0, T], [L, T]], holes }, { tones: [...].map(lin), mortar: { layer: LAYER.render, color: lin(0x726b5d) }, seed: 3 })

**Use this when `coursed` or `packed` comes out too rounded, too clean or too even.** What made the difference on The Forge, whose first stones read as cobbles:
- Flat faces. A stone built as a fan round its middle point catches the light like folded foil; `hewn` lays a small even net over the face and only its rim is bevelled, a centimetre.
- One scale of grain. Stretching a scanned stone to fit each block magnifies the big ones; `hewn` keeps the scan's own scale, on a scanned block the stone fits on, and folds the grain to and fro only over a stone larger than all of them. Lichen, moss and dark pits are colour on top, by place on the wall, so they run on from stone to stone.
- However long a stone, its face stays at least 5 mm off the pointing (`LEAST`), so its ends never sink into the wall.
- Corners. An outline by eye has too few and cuts them off. Boxes with their corners knocked off (`blunt`) read better than ovals. For worn walls mix in `lump`, rounder and no two corners alike.
- Big stones by openings. `fit: true` lets a stone that meets a window or a lintel (`skip`) keep its largest part; without it great blocks leave bare mortar there (Aldersyde).
- From further off. At the middle level the same tones come out warmer (`hewn` itself darkens them to match): pass them a little greyed there (`greyed` in `aldersyde.js`).
- Slips. Fill the triangles where four stones meet, but only with slips at least twice as long as high, or they look like ladders.
- No courses at all: give `oldwall` `lay: fitted` (from `hewn.js`; the Island Bakery, P1710). `size` is a middling stone, `small` how many chips fill the gaps, `joint` the lime between them, `quoins: ['left', 'right']` squared blocks up the corners. It lays stones at the wall's own place, so for a wall off its frame move the frame, not `o`.
- A round or swelling stone: `sheet` with `...grained(seed, across, high, along, up)`, which lays one scanned block over the whole stone, so its grain never folds. Stones taller than about 0.45 m come out blurred: give those `LAYER.concrete` (`lump` in St Martin's Church).
- One stone at a time: `hewn(m, f, outline, { color }, { seed, pale, orange, moss, grow, cell, tint })`; `tint: (u, y) => ({ moss, pale, orange })` puts more of them in one place. `stump` is a chimney of the same stone worn to one lump, `sheet` a smooth skin through a net of points (mortar over a gable, a ridge, a post, a tank).

- Too much mortar showing? `rag` (how far corners stray) is nearly always why, more than `joint`. At 0.075 the first try of this recipe was half mortar; at 0.034 it is a wall.
- More small stones between the big ones: `split` up. Rounder faces: `swell`. Stones like putty: give them a split face with `rough: 0.012` (Silver Street), or use `hewn.js` above.
- A wall whose stones can be read one by one off the photograph: `faced` (Gilstone, Harbour Lights) or `theforge.js`.
- Where a photograph has 150 pixels to a metre or more, trace the stones instead of boxing them: warm pointing stands out from grey stone in the blue-to-yellow channel of the wall laid flat, and a watershed there gives each stone's true outline (The Forge's south wall). At 60 pixels a metre it fails: read boxes by eye.
- Pointing and stone are often equally light and differ only in warmth. Measure both on the flat picture before choosing: joints drawn too yellow or too dark are what makes a wall look like a toy.

## Pointing

| `POINTING.tan` | `POINTING.pale` | `POINTING.dark` |
|---|---|---|
| ![](pictures/pointing-tan.jpg) | ![](pictures/pointing-pale.jpg) | ![](pictures/pointing-dark.jpg) |
| Old lime, close to the stone's own colour: most walls | New or limewashed joints | Deep, dry or washed-out joints |

    granite(m, f, wall, 'coursed', { mortar: POINTING.pale, joint: 0.009 })

`POINTING.brown` goes with `squared`. The pointing decides how a wall reads from across a street: compare it with the photograph at that distance too.

## Tiles with lichen

| none | `lichen()` | `lichen({ ridge: 0.95, all: 0.45 })` |
|---|---|---|
| ![](pictures/tiles-new.jpg) | ![](pictures/tiles.jpg) | ![](pictures/tiles-gold.jpg) |

    pantiles(m, f, { u0, u1, top: [TOP, R], foot: [EAVE, front(EAVE)], grown: lichen({ ridge: 0.9, all: 0.2, left: 0.3, long: L }), seed: 11 })

`all` is how much everywhere, `ridge` along the top, `left` and `right` at the ends. The lichen still shows from further off, as squares of colour. Slates: below; from further off only, a cover's `stain` in `kit-house.js`; clay tiles with a roll: `rolltiles`.

## Slates, one by one

| `slated`, `grown: () => 0.02` | `lichen({ ridge: 0.7, all: 0.2, left: 0.6 })` |
|---|---|
| ![](pictures/slates.jpg) | ![](pictures/slates-gold.jpg) |

    slated(m, f, { left: () => -0.1, right: () => L + 0.1, top: [MID, TOP], foot: [0.23, EAVE], grown: lichen({ ridge: 0.6, all: 0.05, left: 0.4, long: L }), wide: 0.29, gauge: 0.205 })

`left` and `right` say where the slope's sides are so many metres down it, so a hip or a pyramid is the same call (the tower of St Agnes Church, `stagneschurch.js`). `slate` and `growth` are the colours. It draws the slope only: ridge, gutter and verges are yours. About 100 triangles a square metre close to.

## Bracken, brambles, long grass, an open shrub

`src/scenery/thicket.js`, for what grows against a house or along a lane (The Forge): `bank` from a line on the ground to a line on the wall, its fronds lapping over each other and arching down to the earth; `mound` of small oval leaves; `sward` of long grass where the ground's own grass is too short, or on a path, where none grows; `airy`, a shrub with the sky between its branches. Fronds are dear, about 110 triangles each: `fine: false` and fewer of them where nobody gets near. Give `floor` the survey's heights, not a guess, or stems hang in the air.

## Rock armour

![](pictures/armour.jpg)

`armour(mesh, level, { crest, foot, size, looks })` in `src/scenery/armour.js` tips angular quarried boulders between two lines along a shore (Periglis, St Agnes); `splitStone` is one of them.

## Old wood

| `OLD_WOOD.silver` | `OLD_WOOD.brown`, `way: 'u'` | `OLD_WOOD.tarred` |
|---|---|---|
| ![](pictures/silver.jpg) | ![](pictures/brown.jpg) | ![](pictures/tarred.jpg) |

    oldBoards(m, f, { u0, u1, o: 0.01, y0, y1, way: 'y', wide: 0.15, wood: OLD_WOOD.silver, seed: 2 })

`loose: 0` for boards kept in order, 2 for a shed near its end. Single pieces, posts and furniture: `timber(f, hex, way, seed)`. Painted boards: `shiplap`.
