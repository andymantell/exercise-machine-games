# One file for each place modelled by hand

`tools/scenery/own/PLACE.json` holds all that a place changes outside its own code: trees and hedges, roads and paths, field walls, sunk ground, and its garden. Nobody edits
`public/scenery/trees.bin`, `hedges.bin`, `paths.json` or `walls.json` for a place any more; they are built from `tools/scenery/base/` and every file here:

    node tools/scenery/own.mjs            builds them, and src/scenery/made/own.gen.js; running it again changes nothing
    node tools/scenery/own.mjs --check    says whether they are up to date (test/own.test.js asks the same)
    node tools/scenery/own.mjs --near x,z,20   the trees, hedges, paths and walls within 20 m, to see what is in the way
    node tools/scenery/own.mjs --adopt    takes into base/ what somebody changed in the public files themselves

Take a place's file away and build: its trees are back. All keys may be left out:

```json
{ "from": "Which place, and the photographs read (P-numbers only)",
  "frames": { "M": [-1098.29, -4870.42, 0.8429, 0.5381] },
  "treesGone": [{ "line": [["M", 0, -4], ["M", 9, -4]], "within": 5 }],
  "trees": [["M", 12, 3, 4.0, 1.8, 0]],
  "hedgesGone": [{ "line": [[100, 200], [110, 205]], "within": 1.5 }],
  "hedges": [[[100, 200, 1.4, 1.0], [110, 205, 1.4, 1.0]]],
  "pathsGone": [[6, 13, 19181, -61722, 19191, -61670]],
  "paths": [[2, 1.2, [100, 200], [110, 205]]],
  "wallsGone": [], "walls": [],
  "feet": [{ "floor": 5.45, "ring": [["M", 0, 2], ["M", 9, 2], ["M", 9, 0]], "for": "the terrace, where the survey runs up over a hedge" }],
  "garden": { "maiden": [["flax", "M", 2.5, 3, 1.2, 0.4]] } }
```

- A place is `[x, z]`, or `["M", u, o]` in one of `frames` (x, z of its corner and which way u runs: the `at` of the house's own frame; o is outward).
- `trees`: place, height, crown radius, kind (0 broadleaf, 1 pine, 2 bush, 3 palm). `treesGone` takes out every tree within so many metres of a line, or of one place.
- `hedges`: a run of place, height, width. `hedgesGone` takes out the points near a line and leaves the ends standing.
- `paths`: kind, half width, places (kinds: src/scenery/ground.js). `pathsGone`, `wallsGone` and `walls`: whole rows as they stand in the public files (`--near` prints them).
- `feet`: the ground is drawn at `floor` within `ring` (src/scenery/made/feet.js says why).
- `ground`: `{ "kind": "bracken", "colour": [0.06, 0.092, 0.03], "ring": [...], "for": "..." }`, what the ground is within `ring` (kinds: `CLASSES` in cover_grid.py) and, if given, its colour as light sent back, 0 to 1. The map has 4 m squares, colours 8 m. Compare with the photo first: ground takes up more of a picture than the house does. Wants Python with numpy, scipy and Pillow.
- `garden`: kind, place, size, turn, metres off the ground (0 if left out; on a floor of `feet`, off that). Draw it with `plant(m.mesh, OWN.gardens.maiden, m.level)`.
- Ground heights are filled in by the tool, from the game's own heights.

**Finished?** Commit, test once, then `node tools/scenery/land.mjs "Title" BODY.md` merges main in, pushes, opens the pull request and merges it, and goes round again if another branch got there first.
**Merging main** by itself: commit, then `node tools/scenery/merge.mjs`. It builds again what two places changed at once, and takes in what main changed in the public files themselves. A building's line in `src/scenery/made/index.js` goes on a line of its own; git keeps both sides'.
**After making the land's own files again** (plants.py, paths.py, cover.py): put what they write into `tools/scenery/base/`, not `public/scenery/`, and run `own.mjs`.
