# Making a building or thing from photographs

Build what the brief names, in Blender (Python's `bpy`, already installed), to the standard of what is there. repo/ is your own copy of the game. Read first, and only as much as you need: docs/scenery.md, "Models with scanned surfaces" and "Masonry"; tools/close/kit.py, looks.py and building.py; and one finished script like yours (tools/close/oldstable.py or slatehouse.py for stone, lanestore.py, barn.py). src/scenery/close.js places the models.

- Work from the photographs, all of them. Read off sizes, counts and places: windows, doors, panes, chimneys, roof covering and its courses, gutters, colour and size of stone, pointing, lichen, what stands about. Write the list down before modelling, and go through it again at the end.
- Take in what makes the place look lived in and stays put. Leave out what is plainly temporary, such as scaffolding and bins.
- **An ordinary house is not a Blender model.** Read docs/building-kit.md first: it is `cottage({ ... })` in src/scenery/made/, from sizes and choices read off the photos, with only what is its own made by hand. Blender is for heroes, and for walls no kit part can be.
- Use the kit where its parts fit. Where one does not, make a new part; do not bend the building to the kit. Signs need real letter shapes.
- Model what is seen. What no photo shows is kept plain, and listed as judged.
- 10 cm is a large error on something seen close to. Take plan and heights from the survey and the lined-up photos.
- Stone in photos here is pale, of mixed sizes, with pale mortar almost flush: not dark, regular or with sunken joints.
- Compare from the photograph's own viewpoint, side by side, and close up. Render often and small, and look at every render. Look at the light, far version too: it is often black or patchy when something was missed (`pictures.py` before `pack.mjs`, `flatten` and flat.mjs for stone).
- Commands over two minutes need `seconds`. A bake takes about five minutes.
- Do not commit whole regenerated files such as gardens.gen.js: change only your part. Do not touch what others own beyond what the brief names.
- Write down in docs/scenery.md, briefly, what the next person needs. The repo is public: no photo, no person's name, nothing personal.

Everything you change in repo/ is handed in as one patch by itself. Do not commit. Run `npm test` in repo/ at the end.
Also hand in out/check.jpg: for the best two or three photos, photo and model side by side from the same place, large enough to judge.
Result: {"made": "...", "files": [...], "photos_used": [numbers], "seen": ["what was read off photos"], "judged": ["what was guessed"], "not_done": [...], "tests": "passed" | "..."}
