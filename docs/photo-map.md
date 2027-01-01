# The photo map

A private page where Andy adds photographs, clicks a building on a map of Scilly and draws an arrow to where it is in the
photo. It shows what no photo covers yet, area by area, grades every building by how it was made, has the islands in 3D as the game has them,
and keeps comments about either as conversations with Claude.

**The page:** <https://claude.ai/artifact/WpFY2NtJfVubnHzvBeuANj> (only Andy can open it). Its files are in `tools/photomap/page/`,
and `npx vite build --config tools/photomap/vite.config.js` makes what is published, in `tools/photomap/dist/`.
The page may hold 256 MiB in one version. The models came to that on 29 December 2026, so the build squeezes them with gzip (`squeeze` in `pack.mjs`) and
leaves out the middle versions (`-mid.glb`); `page/squeezed.js` opens them as they load, and gives the full model where a middle one is asked for.
The build also halves the models' big shine pictures (roughness and metal, `lighter` in `pack.mjs`) and packs the 4096 colour pictures
harder at the same size. That filled again the same day, so the models' pictures of 500 kB and up now live in the
page's store of assets, which has 1 GB of its own: `lift` in `pack.mjs` takes them out of the models at build time, `models/close/pictures.json` says which asset goes where, and `page/squeezed.js`
puts them back, byte for byte. The build was 215 MB after that. New models bring new pictures: after a build run `node tools/photomap/pictures.mjs OUTDIR`, upload what it writes with `upload_asset`,
note their ids with `pictures.mjs --note` in `stored.json` (project files, `scenery-work/photo-tools/`; `STORED` names another), and build again. Lower LEAST from 500000 when room runs short: pictures
of 200 kB and up come to about 34 MB more. Never delete those assets while a version uses them. Check with `du -sb tools/photomap/dist` before publishing. It may also hold no more than 512 files, which it reached that evening: the build puts the models under 60 kB (squeezed) together in `models/close/small.bin`, with `small.json` to say where each is, which left 448. Raise `small` in `squeeze` when they run short again.

**The photos stay there.** This repo and the game are public and the photos are mostly other people's, so no photo, file name
or note of Andy's comes here. Only the lines do: `tools/photomap/links.json`.

## What it keeps

Seven collections in the page's own store, read with the artifact tools (`db_list`), and the photos themselves (`read_asset`):

| Collection | Fields |
|---|---|
| `photos/<id>` | `no` (its number, shown as P24: given once, one more than the highest in the store at the moment of writing, and never changed: Andy and several threads add photos at the same time, so read the highest just before writing, not from an older list, and look for a number given twice just after; Andy calls photos by it), `asset`, `thumb` (ids of the stored pictures), `w`, `h`, `name`, `bytes`, `year` (Andy's words, such as "about 1985"), `note`, `taken` (the date in the file, which may be a scan's), `time` (the camera's clock, for the tide), `view`, `shot` (below), `credit` (whose it is, and the licence), `link` (where it came from), `status` (what Claude is doing with it, shown on the page as it changes) |
| | and on a photo: `used` (`none`, `some` or `most` of its detail is in the model; empty counts as none) and `left` (what is still to take from it), which Claude keeps up to date as it works (Andy, 2026-12-28: every photo is meant to be looked at and have its detail taken); `extras` (`none`, `some` or `done`; empty counts as none) and `seen`, the same for incidental detail such as parked boats and stored kayaks (what counts: docs/scenery.md, "What to take from a photograph"), checked as a pass of its own; `fixes`, points of the photo whose place on the ground Andy has given: `x`, `y`, `at` (game metres), `up` (metres above the ground there), `rough` (metres it may be out by); `show`, what the 3D view is set to when the photo has no date of its own: `year`, and `tide` as { level, hour, range } |
| `wants/<id>` | a link Andy gave for Claude to fetch: `url`, `at`, `status` |
| `links/<photo>_<thing>` | `photo`, `thing`, `label`, `x`, `y`, `note`, `at`, `on` if the building was clicked in the 3D view: the very point, `[x, y, z]` in the game, which makes a good tie for a line-up; and `by`: `claude` for one Claude added. With no `by` it is Andy's: never change or delete those. An arrow of Claude's that Andy moves, at either end, loses its `by`; moved to another building, it has that building's id, and the old one is gone: do not add the old one again |
| `covers/<photo>` | which buildings a lined-up photo shows, written by `covers.py` (below): `no`, `eye` (the view it was worked out for: the page ignores it if the photo has been lined up again), `things`: by building, how clear its north, east, south and west walls and its roof are, in tenths of a pixel to the metre |
| `comments/<id>` | a conversation, as in the game: [debug-tools.md](debug-tools.md), "Answering one". `thing`, the building it is about, or null; `on`: `map`, `3d` or `photo`; `photo`, the one that was open; `eye`, the 3D view's camera and what it looked at (x y z each); `box`, what the game has there; `picture`; and on a photo `mark` and `told` (below) |
| `reviews/<id>` | a place for Andy to look over, tick off or send back: "Andy's review queue" below |
| `questions/<id>` | something a thread needs to know from Andy: "Quick checks" below |

- `thing` is the OpenStreetMap id with its letter, as in `tools/scenery/facts.json` (`w232776301`); `quay:higher-town-quay` for a
  quay; `place:…` for the named landmarks, sea marks, rocks, beaches and hills in `places` of `map.json`; or `spot:X:Z` in game
  metres for any other point, with what it is in `note`.
- While a photo is being lined up, hedges and bushes within about 12 m of the camera are see-through, and clicks go through them (Andy, 2026-12-30; `thin()` in `page/world.js`). The game itself is not changed.
- "Go to coordinates" over the map and the 3D view, and the search box, take what is copied from Google Maps (the numbers, a plus code or a long link) and go there (Andy, 2026-12-30).
- "Google Maps" over the map and the 3D view opens Google's picture from above at the same place, for Andy to look at (Andy, 2026-12-30). Nothing is read or copied from it.
- The year is Andy's, or the one in `taken` where `year` is empty (Andy, 2026-12-27).
- `view` is a whole photo lined up at once with the 3D view: `eye` as above, and `angle`, what the photo sees from top to bottom
  in degrees. The camera looks at the middle of the photo, with no lens distortion. Straight down, the place looked at must not be exactly under the camera, or the turn is lost and the photo opens facing north: put it a hair out (0.002 of the height) the way the top of the photo points, to five decimals, as `where()` in `page/world.js` does. `tilt`, if it is
  there, is how far the camera leaned sideways, in degrees (for a point `u` right and `up` above the middle of a level view, the photo has it at `u cos t + up sin t` across: tools that fit a view must save it with this sign): the page turns the photo by that, and keeps the 3D view level. `by` is `you` for a view Andy saved, `claude` for
  one fitted by the tools: the page calls the first "Roughly lined up by you" until it is fitted (Andy, 2026-12-28). One of Claude's whose `status` says "roughly" is in the list "roughly lined up by Claude, for you to look at" until Andy presses "Looks right", which sets `checked` to `yes` (Andy, 2026-12-30): empty `checked` whenever such a photo is fitted again and is still rough. When Claude goes over a rough one again it sets `queue`: `again` for one redone, listed as "redone by Claude, for you to double-check" whatever its `status`, or `stuck` for one it can't manage, with or without a `view`, listed with those that have an `ask`, whose words are shown on it. Set `checked` to empty with either. A photo leaves both lists when Andy presses "Looks right" or saves a line-up. A photo with `keep_until` (the day its copy must be deleted by) comes first in these lists. With no `by`, a photo with no `status` is Andy's. One saved before
  27 December 2026, 23:50, has `lens` (the angle of the whole pane), `pane` and `rect` (where the photo lay on it) instead.
- "Clear the line-up" (Andy, 2026-12-30) empties `view`, `status` and `checked`, so the photo is waiting again; what they were is kept in `cleared`.
- A stitched panorama is not what one camera sees. Its `view` also has `round`: `face`, `tip`, `focal`, `stretch` from `lineup.py`. The page
  hangs it round the eye instead of laying it flat.
- `shot` is what the file says of the camera, if it says anything (`page/camera.js`): `lens35`, `at` (game metres), and from a
  drone `up` (above where it took off), `face` and `tip`. A pasted photo has lost all of it. Lining up starts from it.
- `x`, `y` are fractions of the photo's width and height, from the top left.

`links.json` has the same by photo: `{ photo: { asset, w, h, year, things: { thing: [x, y] } } }`.

**The front pane has four tabs** (Andy, 2026-12-29: too many headings for one scroll): Photos, Review (places to review and Andy's comments, with how many wait for Andy),
Missing photos (by area, and the ground) and Worst buildings ("How it grades", below). The one last used comes up again. Something new goes in the tab it belongs to, or a tab of its own.

**Over 1,000 of anything.** One read of the store holds 1,000 documents. The page reads photos and covers in parts by `no`, and links by `photo` (`page/whole.js`), so **every
document must have that field**: one without it is not on the page. A part that fills up is cut in two by the page itself (since 2026-12-31, when one part of the links had filled and 563 were
missing), so nobody has to make the cuts finer; only 1,000 links on one photo would be too many, and then the page says so. `db_list` gives 1,000 a page too: follow `nextCursor` until it is
empty, and have scripts read every page saved, not just the newest.

## Andy's review queue

The last stage of a place (Andy, 2026-12-29): made, critiqued, polished, looked at again, and then Andy sees it beside every photo used and ticks it off. **Only Andy
ticks.** A place is `reviews/<id>`, `id` being a short name such as `par-beach-yard`:

| Field | |
|---|---|
| `title` | what Andy calls it |
| `photos` | the numbers of **every** photo it was made from, as `[226, 224]` for P226 and P224 |
| `things` | the ids of its buildings and places, as in `comments` above; may be empty if `eye` is there |
| `eye` | where the 3D view first looks from, and what at (x y z each, game metres), chosen to show it well |
| `about` | in a sentence or two, what was built. `left`: what was left out on purpose or guessed |
| `state` | `ready` for Andy, `back` with Claude, `done` ticked off. Claude writes only `ready` |
| `at` | when it was last put in the queue, ISO time |
| `notes` | what was said: `{ <stamp>: { who: 'andy' or 'claude', at, text } }` |
| `doneAt` | the page's own, when Andy ticked it |

- **To put a place in**: publish the model to the photo map first (its 3D view is what Andy looks at), then `db_write` the document with `state: 'ready'`.
  `#review-<id>` after the page's address opens it.
- **Andy sends one back** with words, comments marked on its photos, or both: `state` becomes `back`, the words are the last of `notes`, and Claude is woken once, naming the
  place. The comments that went with it have `told` set to the time in the message; answer those in themselves, as below.
- **To answer**: fix it, publish it, then `update` with `state: 'ready'`, a new `at` and a note in `notes` (`who: 'claude'`) saying what changed. Leave Andy's notes there.
- A tick is not announced: read `state`. Andy can put a ticked place back in the list.

## Quick checks

One photo or question at a time over the whole screen, for a phone (Andy, 2026-12-31: "it's hard on mobile"; the questions so that Andy "can answer them asynchronously"). `page/checks.js`. The button
"Quick checks" at the top opens it, as do `#checks` and `#questions` after the page's address. Nothing in it wakes Claude: **whoever starts a shift looks for the answers.**

- **Line-ups**: every photo of the piles "redone by Claude" and "roughly lined up by Claude" (panoramas aside): those Claude found close first, then those it has not judged, those it could not, and those clearly out; in each, those with `keep_until` first, and neighbours together. The photo and a still of the 3D view from
  its `view` are shown at one size and zoom together; a finger held on the model shows the photo in its place. "Looks right" sets `checked` to `yes`, as in the full page. "Not right" sets `checked` to `no`,
  `wrong` (what Andy chose or wrote) and `wrongAt`: the photo is then in the list "that you said are not right", which is **Claude's to do again**. Empty `checked` and `wrong` when it has been, with `queue: 'again'`, and it comes back to Andy.
  The same picture under several numbers is shown once and a press is saved on them all (Andy, 2026-12-31: "a few duplicates so far"), **as long as their `view` is exactly the same** (`eye`, `angle`, `tilt`): so give a copy the line-up of the first, number for number, never a fit of its own.
- **Claude's verdicts** (Andy, 2026-12-31: "approve ones that you think are obviously right but still flag any that arent"; next day, of those not approved: "I'll get the rest", so none is hidden). Each line-up shows what Claude made of it, and under that its `status`. Claude writes, always with `ifVersion`:
  - one that is obviously right when laid over the 3D view: `checked: 'yes'`, `checkedBy: 'claude'`, `checkedAt`. It is then "approved by Claude, not by you", in a list of its own in Photos and in the box at the top of Quick checks. Any press or line-up of Andy's empties `checkedBy`, so **`checked: 'yes'` without it is Andy's**.
  - any other: `doubt`, which is `close`, `out`, `plain` (the 3D building is too plain to compare) or `blocked` (something is in the way, or too little to go by); `doubtWhy`, a sentence of its own for this photo, shown in place of the general one; and `doubtEye`, a copy of `view.eye` as judged. A `doubt` whose `doubtEye` is not the photo's `eye` no longer counts. Empty all three, and the three above, when a photo is lined up again. Give every copy of a picture the same.
- **Questions**: photos with an `ask` (or `queue: 'stuck'`), and `questions/<id>`. An answer to an `ask` goes in `answer` and `answeredAt` on the photo, which leaves the list. Use it, then empty `ask` and `answer`; to ask again, write a new `ask` and empty `answer`.
- "I don’t know" is an answer too (`I don’t know.`): don't ask the same again. Undo puts back what was there. Skip saves nothing, and puts it last until the page is loaded again.

**To ask Andy something**, `db_write` `set` `questions/<id>`, `id` being a short name such as `rocks`. One question each, in plain words that stand on their own, as Andy may read it days later:

| Field | |
|---|---|
| `text` | the question. `about`: a sentence or two of what is needed to answer it, or left out |
| `kind` | `choose` (work waits for it), `look` (what Andy thinks of something), `know` (a fact), `place` (where a photo was taken). They come in that order; a `place` question goes by itself once all its photos have a `view` |
| `photos` | numbers of photos in the map, `[1646]`. `pictures`: ids of other pictures, put in the page's store with `upload_asset`. Both may be left out |
| `options` | answers to press, best at most four. There is always room to write as well |
| `link` | an https address to look at, such as the game at a place |
| `for` | whose it is: `0` to `5` for the steps of the production line, or a word such as `rocks` |
| `at` | when it was asked, ISO time. `answer`: empty |

**To read the answers**, `db_query` `questions` where `for` is yours, and take those with an `answer`. When it has been acted on, set `state` to `closed`; do the same to one that no longer needs an answer. Never write an `answer` for Andy.

## Comments on photos

For the review, once a photo's detail has been taken (Andy, 2026-12-28): **Comment on this photo** (or C), then click what was missed or drag a box
round it, and say so. The photo stays in sight with the words under it, and on a lined-up photo the same mark stands at the same place in the 3D view beside
it, as does the pointer. Saving one leaves the page ready for the next. "About the whole photo" needs no mark. Each has a letter that stays its own,
so P226 B is the second comment on P226. Photos kept only for reference (no `view`, and a `status` starting "Boat reference" or "Set aside") are out of the list and off the map unless the tickbox under Show is on (Andy, 2026-12-29); a link or a search for one still opens it. The list of photos can show those with a comment open, those Claude has answered and those with none, and
the arrows then go through just these.

- **Claude is not woken for each**, as a look through the photos makes many. They wait with `told` empty until Andy presses "Tell Claude about 5 comments"; that
  wakes Claude once, and `told` becomes the time given in the message. With `told` empty, Andy may still be going through them.
- `mark` is `{ x, y }`, or `{ x, y, w, h }` for a box from its top left, in fractions of the photo. A reply of Andy's can have a new one: the last is what counts.
- `picture` is the spot in the photo on the left and the same spot in the game, as it was then, on the right. `box.on` and `box.holds` say what the game had there and
  where that is in game metres, and `thing` the building, if it is one. With a photo that is not lined up there is only the photo's half.
- Answer as for any comment, after the fix is published. Andy then sees the photo with its mark beside the new model. Leave `told` and `state` alone.
- Keep `left`, `seen` and the rest on the photo up to date with what a comment turned up.

## After Andy adds photos

1. Save the two collections as one `{ "id", "data" }` to a line, outside the repo.
2. `node tools/photomap/report.mjs photos.jsonl links.jsonl` writes `links.json` and the table in [photos-wanted.md](photos-wanted.md).
3. Look at each photo, and put what it shows in `tools/scenery/facts.json` by id. Mark any numbered gap it fills in the list.
4. Rebuild the page's data and the page, and publish `dist/` to the same address, so the map knows what is done.

Comments (those on photos all together, above) wake the thread that last published the page. Answer in the comment itself, after publishing the fix; only Andy sets
it done. A comment in the game's private copy is kept there and does not show here, or the other way round.

```
bash tools/scenery/fetch.sh WORK && python3 tools/scenery/extract.py WORK
python3 tools/photomap/build_map.py WORK DSM.tif tools/photomap/page/map.json      # also needs contourpy and node; then covers.py, for the sides of buildings
python3 tools/photomap/built.py PHOTOS.json DTM.tif DSM.tif CAMERAS NOTES          # how good the photos behind each model are: "How it grades", below. Every time, before the build
npx vite build --config tools/photomap/vite.config.js
```

**A photo lined up by hand.** Save keeps the `view` with `by: 'you'`. It wakes nobody, as each one cost Andy credits (2026-12-29): whoever lines photos up lists the ones by Andy when they start. Take the view
as a first guess, fit it closer (below) with any `links` on that photo as ties, and set `status` as you go.

**The arrows** (Andy, 2026-12-29: "instead of numbers, let's have little arrows joining the two"). Each match is an arrow from its dot on the photo to
the building, on the map or in the 3D view, whichever is up, and one follows the pointer while it is being drawn. The Arrows button hides them all,
except the one being drawn or just made. A view being moved by hand is kept in the browser, so an update of the page does not lose it (`draft` in `app.js`).

**Where the photos were taken.** Each photo with a `view`, or with a place in its file, hangs in the 3D view as a thumbnail with lines for what it
saw, and stands on the map with a wedge. Clicking one opens it lined up. The "Photos" button hides them.

**Links.** The page cannot read other sites, so a link waits in `wants`, and **nothing wakes Claude for it**: look there whenever working on
the photo map. For each: download the picture (at most one a second from any site), `node tools/photomap/read.mjs PHOTO.jpg` for `taken` and
`shot` and whether they are enough to place it, make a thumbnail 360 px long, `upload_asset` both, write the `photos` document with
`link` and `credit` as its page gives them, then delete the `wants` document. If it cannot be fetched, say why in its `status`. A link to a
page rather than a picture is fine: take the photo it is about. The page does the same reading for a file or a paste.

If a site answers with a check for bots, do not work round it: say so in `status`, and Andy saves the picture and drops it in.

**Tide.** A photo with a date and a time says what the sea was doing (Andy, 2026-12-27: sandbars seen at low tide must not be drawn as if
they always show). The height is the game's own prediction for St Mary's (`src/scilly/tide.js`), taking the camera's clock as right and as British time.
With the photo laid over it, the 3D sea stands at that height and the sun where it was. In 13 photos where the tide's edge could be measured the best fit was 0.3 m under the prediction
in the middle one, with some spread; the reason is not known.
Many files give no time. The Tide slider in the line-up panel sets the sea by hand (Andy, 2026-12-29); it is kept as `show.tide` (`level` above mean sea level, `hour`, `range`)
and goes before the prediction.

**Asking Andy.** Put the question in `ask` on a photo that cannot be placed. It shows on the photo until it has a view, and the first page has a button that steps through them all
(a link from a chat loads the whole page again, which the page cannot help).

**Moving on.** Going from one lined-up photo to the next flies there, turning and zooming on the way.

**Which buildings each photo shows** (Andy, 2026-12-28: without this "we aren't fully tracking which buildings aren't covered"). After lining photos up or
fitting one again, save the `photos` collection as a list of `{ id, data }` outside the repo, run `python3 tools/photomap/covers.py PHOTOS.json DTM.tif DSM.tif OUTDIR`
(about 40 seconds; numbers after it do only those) and write each `OUTDIR/<id>.json` to `covers/<id>`. It looks at every open wall and roof of the map's outlines from the camera,
over the laser survey, so what is behind other roofs or trees does not count. 5 pixels to the metre is enough for windows and 2.5 for colours; both were set by what could be
read off P24 and P54. The map colours each building by it, draws the walls no photo shows in red when close in, and says the sides on the building's card. It also writes the
table by area in [photos-wanted.md](photos-wanted.md). It is worked out, not looked at: trees are as in 2023, and an old photo is taken to show buildings that were not there yet.
Lines drawn by hand now only count for photos that are not lined up.

**Linking the buildings** (Andy, 2026-12-29: a step of its own, after lining up). Work out where each building falls in each lined-up photo, draw the outlines over the photo,
and look at every one before saving it: put the point on the building itself where the outline is a little out, and leave it out if a hedge hides it, if it is too small to be
sure of, or if the outline is so far out that it could be the house next door. Skip photos lined up roughly by Andy or marked rough. A link to a photo that is lined up again has
to be looked at again. Then save both collections, one document to a line, and run `node tools/photomap/report.mjs photos.jsonl links.jsonl`.
For the table by area above, run `covers.py` over photos fitted by Claude only: a rough view names the wrong walls.

**Ground cover.** `views.json` holds where each lined-up photo was taken from (position, angle and size only). After lining photos up, add them there and run
`python3 tools/photomap/coverage.py DSM.tif`: it looks out from each camera over the laser survey and writes `page/seen.png` and `seen.json` (the "Show photo cover" shading and
the list of patches) and the table in [photos-wanted.md](photos-wanted.md). Andy asked to keep track of patches as well as buildings (2026-12-27).

**Room.** 1 GB and 5,000 files for the page, two files to a photo. Pictures over 1.5 MB are saved at 3,200 px.

## Points from Google Maps

Click a point on a photo and paste where it is on Google Maps (Andy, 2026-12-28): the numbers a right-click there copies, a plus code
(good to about 8 m) or a long link (`page/places.js`; a short `maps.app.goo.gl` link cannot be followed from the page). The 3D view then
keeps that place under that point while Andy goes round it and nearer or further. The points are `fixes` on the photo: use them as ties
when fitting it. Only what Andy pastes is used; nothing is fetched from Google.

## Lining up exactly

By eye a photo comes within a few degrees. `tools/photomap/lineup.py` does the rest: give it the place the file or Andy's
`view` says, and four or more things seen for certain, near and far, and it fits our land's outline to the photo's. Look at the
picture it writes before trusting it. Save its `view` on the photo as soon as there is one, with a `status`: an open page follows it, and Andy likes
to watch (2026-12-27). A lined-up photo opens in that view.

The first, St Martin's Daymark from a drone (28 June 2018): half of the outline within a pixel, the camera 9 m from where its GPS had
it, its compass 10 degrees out. Two runs with different weights put the camera 2.5 m apart, so a thing 150 m off is good to a metre or two,
and one 400 m off, seen at a low angle, to several. Footpaths traced on it are in `tools/scenery/paths_traced.json`.
The second and third, from the north-east and a panorama from the east: half within 1.1 and 1.7 pixels. The first and second put the same rocks within about 1 m.

**By itself.** A photo with GPS, compass and lens in its file needs no ties: `tools/photomap/autolineup.py`. It takes the tip and roll from the sea's horizon
and slides the land's outlines and the waterline at that hour's tide over the photo's edges. The survey was flown at a very low
tide, so the beach's shape is in it. Of 21 aerial photos (2018 and 2019), 13 of the 18 not looking steeply down came out right alone; the other five settled
some way off and needed a height or a heading, and three looking almost straight down needed ties. The compass was up to 8 degrees out, the lens about 3% longer than it says.
Always look at the picture it writes.

**Then check it inland.** `autolineup.py` works from the shoreline and the horizon, so it can fit the shore and still be out further off or higher up:
ten of the first 21 were, by 8 to 40 pixels. Before reading a building off a photo, look at two or three roofs well apart in the check picture. If they are off,
add them as ties and fit again with `lineup.py`. Keep the horizon while doing it: ties on near buildings alone tipped the Hugh Town photo 38 pixels.

**Straight down.** A fit a hair past vertical came out turned right round in the page (The Flats, Andy, 2026-12-28); both tools now stop at 89.8 degrees. For these the compass
is some degrees out and the sand has moved since the survey, so tie them to something built, such as a quay.

## What it counts

A building counts if some part of it can be seen from a boat: a line from near its top, over the laser survey's roofs, trees and
land, to eyes 1.5 m above mean tide and at most 1.5 km off, in at least 2 of 48 directions. That is **worked out, not checked by
eye**, and trees are as they stood in 2023. Buildings in no lined-up photo whose walls are in `facts.json`, and the landmarks, have been read off other
pictures and show in a colour of their own. The areas and their edges are ours, not official ones.

## How it grades

**The Worst buildings tab says how good each building is, and where a new photo would help** (Andy, 2027-01-01: "make sure it's clear what it actually is showing me"). Every building has one of
four grades, in `page/grades.js` with the words the page uses for them:

| Grade | What it means |
|---|---|
| Plain block | not modelled: the game makes a plain building on the map's outline |
| Best guess | modelled from kit pieces with no photo to go by. None yet. Put the id of each one made in `guesses.json`, by hand, and take it out when it is made again from a photo |
| Distant photo | modelled, but its best photo is from far off or from the air, or shows little but the roof: shape and colours are right, doors and windows partly judged |
| Close photo | modelled from a photo clear enough for doors and windows: its clearest wall has 15 pixels to the metre or more |

15 was set by looking at photos from 5 to 25 pixels to the metre; nearly all those from the air have under 10. It is ours, and it is about the photo: it does not say that a model is a good likeness.

- **The list** has every building but the close ones, plain blocks first, then best guesses, then distant ones. Within a grade, those that look largest from the nearest race course come
  first. Pressing a grade lists that one alone. A building whose close photo is in the map already, waiting for Claude to model from it, is left out, and the page says how many.
- **On the map**, "How good each building is" colours the buildings by the same grades, with a key of its own; in the 3D view it colours the pins. The other colours ("Which buildings are in a photo") are about photos, not models.
- **`page/built.json`** holds, for each modelled building, `[tenths of a pixel to the metre on its clearest wall, the photo's number, 1 if from the air, 1 if little but the roof shows]`, or `[0]` if no photo could be
  measured. `built.py` writes it: it takes the P-numbers named in the building's own file (and on its line in NOTES, the notes of finished houses, outside the repo), and measures its walls in those photos as `covers.py` does, with the camera
  solved for that house (CAMERAS, a folder of `P123*.json`) where there is one. So **name the photos a house was made from in its file**. A house whose photos can't be measured is measured in any lined-up photo that shows it. It prints
  what it could not measure.

A building's fault, 0 to 100, is added up from what the game has wrong or has guessed: walls and roof covering (little for one read close
to, more from far off, most for a guess), and how far the game's roof is from the laser survey. The points are in `build_map.py`. They are **ours, made up**. It ordered the list until 2027; `build_map.py` still keeps it with each building.

**Links.** `#P208` after the page's address opens that photo; `#w232699768` or `#quay-new-grimsby-quay` finds that building or place. The address follows what is open. Opened again, the page goes back to the 3D view as it was left (kept in the browser), so a photo with no place yet opens over the last view.

**Compass.** At the top right (Andy, 2026-12-29). North is always up on the map; in the 3D view the dial turns with the camera, also while lining a photo up, with the way it looks under it (SW 231°). It is the British grid's north, about 3 degrees from true north here.

**Road names.** `page/roads.json` has the names OpenStreetMap gives (Andy, 2026-12-29), written along the roads on the map once it is close enough, and on white plates in the 3D view. The Place names button hides them too. Made with `python3 tools/photomap/roads.py WORK/features.json tools/photomap/page/map.json tools/photomap/page/roads.json`; run it again when the OpenStreetMap data is fetched anew.

**Place names.** `page/beaches.js` lists the islands and beaches shown over the map and the 3D view (Andy, 2026-12-29); the Place names button hides them, and on the map every other name too: areas with their counts, buildings, landmarks and sea marks. Their diamonds and rings stay. Names and places
are OpenStreetMap's, except Par Beach.
