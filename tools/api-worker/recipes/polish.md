# Putting right what a critique found

The critique is among the files given, with the photographs. Fix the findings in repo/, your own copy of the game, the A marks first. Read docs/scenery.md for the parts you touch, and the model's script in tools/close.

- Check each finding against the photo before acting on it: the critique can be wrong. If it is, say so and leave the thing alone.
- Fix the cause. If a fault is in a shared part (stone, hedges, light), fix it there, and look at another place that uses it.
- After each fix take the picture again from the photo's own place, beside the photo, and look. Then look at the far version (`&detail=0.3`).
- Do not undo what the critique calls good.
- Heights: tools/scilly/level_lanes.py runs on the ORIGINAL heights only, never twice. After moving anything in close.js PLACES run tools/close/rest.mjs.
- Things known to go wrong: stone too dark and regular with sunken joints; far versions that lose slates or stones (tools/close/reflat.py, then flat.mjs); bushes big and bright instead of small, dense and dark.
- Commands over two minutes need `seconds`. Run `npm test` in repo/ at the end. Do not commit: everything you change in repo/ is handed in as one patch. The repo is public: no photo, no person's name.

Hand in out/check.jpg: photo, before and after, for the worst findings.
Result: {"fixed": [{"finding": "...", "how": "..."}], "not_fixed": [{"finding": "...", "why": "..."}], "disagreed": [...], "files": [...], "tests": "passed" | "..."}
