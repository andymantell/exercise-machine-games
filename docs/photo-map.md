# The photo map

A private page where Andy adds photographs, clicks a building on a map of Scilly and drags a line to where it is in the
photo. It shows what no photo covers yet, area by area.

**The page:** <https://claude.ai/artifact/WpFY2NtJfVubnHzvBeuANj> (only Andy can open it). Its files are in `tools/photomap/page/`.

**The photos stay there.** This repo and the game are public and the photos are mostly other people's, so no photo, file name
or note of Andy's comes here. Only the lines do: `tools/photomap/links.json`.

## What it keeps

Two collections in the page's own store, read with the artifact tools (`db_list`), and the photos themselves (`read_asset`):

| Collection | Fields |
|---|---|
| `photos/<id>` | `asset`, `thumb` (ids of the stored pictures), `w`, `h`, `name`, `bytes`, `year` (Andy's words, such as "about 1985"), `note`, `taken` (the date in the file, which may be a scan's) |
| `links/<photo>_<thing>` | `photo`, `thing`, `label`, `x`, `y`, `note`, `at` |

- `thing` is the OpenStreetMap id with its letter, as in `tools/scenery/facts.json` (`w232776301`); `quay:higher-town-quay` for a
  quay; or `spot:X:Z` in game metres for something no longer there, with what it was in `note`.
- `x`, `y` are fractions of the photo's width and height, from the top left.

`links.json` has the same by photo: `{ photo: { asset, w, h, year, things: { thing: [x, y] } } }`.

## After Andy adds photos

1. Save the two collections as one `{ "id", "data" }` to a line, outside the repo.
2. `node tools/photomap/report.mjs photos.jsonl links.jsonl` writes `links.json` and the table in [photos-wanted.md](photos-wanted.md).
3. Look at each photo, and put what it shows in `tools/scenery/facts.json` by id. Mark any numbered gap it fills in the list.
4. Rebuild the page's data, and publish `page/` to the same address, so the map knows what is done.

```
bash tools/scenery/fetch.sh WORK && python3 tools/scenery/extract.py WORK
python3 tools/photomap/build_map.py WORK DSM.tif tools/photomap/page/map.json      # also needs contourpy
```

## What it counts

A building counts if some part of it can be seen from a boat: a line from near its top, over the laser survey's roofs, trees and
land, to eyes 1.5 m above mean tide and at most 1.5 km off, in at least 2 of 48 directions. That is **worked out, not checked by
eye**, and trees are as they stood in 2023. Buildings already in `facts.json`, and the landmarks, are drawn from other photos
and are left out of the count. The areas and their edges are ours, not official ones.
