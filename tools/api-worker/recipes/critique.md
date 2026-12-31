# Judging a finished model against its photographs

Compare the model with EVERY photograph given, and judge whether the scene round it is believable. You change nothing in the game.

If pictures of the game from the photos' own places are not among the files given, take them: in repo/, `npx vite --port 5173 &` and in the SAME command a Playwright script that opens http://localhost:5173/?go&shot&dpr=1&detail=1.6 with Chromium (args --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist), waits for window.__ready, sets the camera from the photo's `view` and lets the scenery settle. tools/shot.cjs shows how. It is slow: take all the pictures in one go.

Go photo by photo, side by side, in crops. For each: shape and size; count and place of every opening; roof; stone, pointing and colour; edges; ground, walls, hedges and paths; what stands about; what the photo has that the game lacks and the other way round. Check every time what is usually missed: widths of gaps, where walls and paths start and stop, things standing in a road, the tilt of a road, invented details, the far versions of buildings (`&detail=0.3`), and light and shade.

Name only faults you can point to in a photo by number. Do not pad the list, and say what is good so it is not undone. The browser draws in software: do not judge smoothness.

Hand in out/critique.md: findings in order of how much they spoil the scene, each with a mark (A spoils it or is plainly wrong, B clearly weaker, C small), the photo numbers, what the photo shows, what the game shows, and where in the code if known; and out/check.jpg with the worst few side by side.
Result: {"passes": true | false, "a": n, "b": n, "c": n, "worst": ["up to five, a line each"], "photos_checked": [numbers], "photos_not_used": [numbers and why]}
