# The photo map

A private page where Andy adds photographs, clicks a building on a map of Scilly and drags a line to where it is in the
photo. It shows what no photo covers yet, area by area, lists the buildings worst first, has the islands in 3D as the game has them,
and keeps comments about either as conversations with Claude.

**The page:** <https://claude.ai/artifact/WpFY2NtJfVubnHzvBeuANj> (only Andy can open it). Its files are in `tools/photomap/page/`,
and `npx vite build --config tools/photomap/vite.config.js` makes what is published, in `tools/photomap/dist/`.

**The photos stay there.** This repo and the game are public and the photos are mostly other people's, so no photo, file name
or note of Andy's comes here. Only the lines do: `tools/photomap/links.json`.

## What it keeps

Three collections in the page's own store, read with the artifact tools (`db_list`), and the photos themselves (`read_asset`):

| Collection | Fields |
|---|---|
| `photos/<id>` | `asset`, `thumb` (ids of the stored pictures), `w`, `h`, `name`, `bytes`, `year` (Andy's words, such as "about 1985"), `note`, `taken` (the date in the file, which may be a scan's), `view` (below) |
| `links/<photo>_<thing>` | `photo`, `thing`, `label`, `x`, `y`, `note`, `at` |
| `comments/<id>` | a conversation, as in the game: [debug-tools.md](debug-tools.md), "Answering one". `thing`, the building it is about, or null; `on`: `map`, `3d` or `photo`; `photo`, the one that was open; `eye`, the 3D view's camera and what it looked at (x y z each); `box`, on the 3D view only; `picture` |

- `thing` is the OpenStreetMap id with its letter, as in `tools/scenery/facts.json` (`w232776301`); `quay:higher-town-quay` for a
  quay; `place:…` for the named landmarks, sea marks, rocks, beaches and hills in `places` of `map.json`; or `spot:X:Z` in game
  metres for any other point, with what it is in `note`.
- The year is Andy's, or the one in `taken` where `year` is empty (Andy, 2026-12-27).
- `view` is a whole photo lined up at once with the 3D view: `eye` as above, `lens` the angle seen from top to bottom of the pane in
  degrees, `pane` its size in pixels, and `rect` where the photo lay on it (left, top, right, bottom, as fractions). So a place in
  the photo is a place in the pane, and the camera says what is there. It was done by eye: **refine it against roofs and shore
  before reading single buildings off it**. There is no tilt sideways and no lens distortion in it.
- `x`, `y` are fractions of the photo's width and height, from the top left.

`links.json` has the same by photo: `{ photo: { asset, w, h, year, things: { thing: [x, y] } } }`.

## After Andy adds photos

1. Save the two collections as one `{ "id", "data" }` to a line, outside the repo.
2. `node tools/photomap/report.mjs photos.jsonl links.jsonl` writes `links.json` and the table in [photos-wanted.md](photos-wanted.md).
3. Look at each photo, and put what it shows in `tools/scenery/facts.json` by id. Mark any numbered gap it fills in the list.
4. Rebuild the page's data and the page, and publish `dist/` to the same address, so the map knows what is done.

Comments wake the thread that last published the page. Answer in the comment itself, after publishing the fix; only Andy sets
it done. A comment in the game's private copy is kept there and does not show here, or the other way round.

```
bash tools/scenery/fetch.sh WORK && python3 tools/scenery/extract.py WORK
python3 tools/photomap/build_map.py WORK DSM.tif tools/photomap/page/map.json      # also needs contourpy and node
npx vite build --config tools/photomap/vite.config.js
```

## What it counts

A building counts if some part of it can be seen from a boat: a line from near its top, over the laser survey's roofs, trees and
land, to eyes 1.5 m above mean tide and at most 1.5 km off, in at least 2 of 48 directions. That is **worked out, not checked by
eye**, and trees are as they stood in 2023. Buildings whose walls are in `facts.json`, and the landmarks, have been read off other
pictures and are left out of the count. The areas and their edges are ours, not official ones.

## How it grades

Every building has a fault, 0 to 100, added up from what the game has wrong or has guessed: walls and roof covering (little for one read close
to, more from far off, most for a guess), and how far the game's roof is from the laser survey. The points are in `build_map.py`. They are **ours, made up
to put the list in order**. 45 and over is poor, 20 and over fair, the rest good. No ordinary building is better than 10, because its windows and doors are invented.

The list is ordered by the fault times how large the building looks from the nearest race course, cut down if little of the water has a view of it. As of
2026-12-27: 1,814 poor, 314 fair, 296 good.
