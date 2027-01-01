# Flying and comments

Tools for finding what needs fixing (Andy, 2026-12-27), after the ones in Andy's Alice game. Code: `src/debug/`.

- **F** flies the camera from where it is, from the menu too. WASD or the arrows move where you look, dragging looks round,
  Space goes up and X down, Shift is four times as fast and the wheel sets the speed. The row carries on without you. F again
  goes back. The eye stays above the land and the water.
- **C** makes a comment: drag a box round something, say what is wrong, press Enter. The game stands still meanwhile. Esc
  leaves it. (The camera's views moved from C to **V**.)
- **L** puts the live water round you on or off, to compare (docs/sea.md "Solved water round the eye"). For strong graphics cards.
- **R** goes back over the comments, in the private copy only. Those Claude has answered come first, and a button at the top
  right says when there are any. Opening one takes the eye to where its last box was drawn, with the box, and shows everything said so
  far. Andy can reply in words, reply with a new box and picture, or press Done. Closing gives the view back.

All need a keyboard. They are in every build.

- **`?fps`** shows frames a second, the slow frames, time spent by the script and by the graphics card, draws and triangles.
- **`?bench`** (add `&go`, and `&race=nut-rock` for a full field) stands at five places, then glides past a sixth, for 12 seconds each, measures the last 6 (again, if the screen slept or the tab was hidden), and
  gives a table with a button to copy it for Claude. No keyboard needed. Do not touch the page meanwhile. The graphics card's time is only given where the
  browser offers it. It names the sea, the version and the screen, and for each place what the script's time went on (`meter.mark` in the frame) and its longest frame. `src/debug/bench.js`.

## Just flying round

**I just want to fly around!** (Andy, 2026-12-29) has been a page of its own since 2026-12-31: `explore.html`, "Explore Scilly". The button on the rowing's start screen opens it, in the weather and
with the boats picked there; one on the loading screen opens it without waiting. There is only the flying, with a stick and Up and Down buttons
on the screen for phones, and a menu on the left of scenes. Code: `src/explore/`. C, R, L and P work there; F does not, as there is no boat to go back to.

- A scene is one entry in `src/explore/scenes.js`, which says what it must give. The menu, the play button and the slider come by themselves.
- Under the scenes are the weather, the tide, the time of day and the time of year, which the plants follow ([seasons.md](seasons.md)) (`src/explore/weather.js`). The weathers are the rowing's (`src/sea/choice.js`). Each stays put when another
  changes. A new weather takes some seconds to work out, and a dragged tide moves at once with its waves following. The day runs from midnight to midnight, night and all
  (sea.md, "Night").
- Under them too are the histories of places (`docs/histories.md`); `story=the-forge` opens one.
- **Boats in the harbour** picks the Scillonian, the lifeboats and whose year's launches lie moored (`src/explore/harbour.js`): `ship=`, `lifeboats=today`, `year=`.
- Addresses with `?around` (or `#around`) are from before it had a page. `index.html` sends them on to `explore.html` with all they say, so they go on working. `scene=tide&at=0..1` stands at a place in a scene, `height=` (m from mean sea level) and `time=HH:MM` set the tide and the hour, `sea=` the weather, and `fly=` puts the eye somewhere.

## The address

The game's address follows it: every setting, and where the eye is, is written there as it changes, so a copied one brings the same view back for anyone (Andy, 2026-12-29).
`src/app/address.js` writes it over itself, so the browser's Back button still leaves the game, once things rest or every other second while they move.

- On the start screen it holds what is picked there, and only what differs from a first visit. An address with any of it wins over what this browser remembers, which stays as it was until something is picked.
- `row=race` or `row=train` goes straight on to the water with whoever rows on this machine. A race starts from the line, with the same crews (`seed=`); how far it had got is not kept.
- On `explore.html`, `height=`, `scene=`, `at=`, `story=` and the boats in the harbour are as under "Just flying round". `fly=`, `pace=` (m/s), `panel=0` (menu hidden), `cam=` (which view), `auto=1` and `near=` (live water) are the rest.
- `tide=2026-12-29T18:50` is St Mary's tide at that moment, and `sea=as@...` the live weather as it was, so neither moves on by the time a link is opened.
- Left out: who is rowing (name, age, watts), whether the cox speaks, the detail level, which each machine finds for itself, the waves' and boats' own movements, and the photo button. In another site's frame, and with `shot` or `bench`, nothing is written.

A new setting must be added to `asItIs` in `src/main.js` for the rowing, to `standing` in `src/explore/main.js` for the explorer, or to the `address()` or `stand()` of the menu it is on, to `OWN` in `address.js`, and be read back at the start.

## The photo button

**Photo** (or **P**) path traces the view you are looking at, in the page. It shows on machines with a mouse and WebGPU, and is for strong
graphics cards; a phone never sees it. The game stands still meanwhile. The picture clears as samples gather; Save picture gives a PNG at any
time, the slider sets the brightness, H hides the bar and Esc closes it. `?samples=` (1500) is where it stops, `?photoscale=` (1) its
size against the screen, which is at most 3840 wide.

- `src/photo/capture.js` takes the view out of the game: every triangle as the graphics card placed it, and each point's own colour, facing,
  roughness and distance, unlit. It changes the shaders' text to do so and stops with a message if that text is no longer there.
- `build.js` (in a worker) joins that into shapes and the sky with the sun in it. `trace.js` hands them to
  [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer), which none of the rest of the game loads.
- Not exact: what the eye cannot see is coloured by its corners; leaves and grass let no light through, so their colour is raised by 1.6;
  spray and smoke are left out; the sea's own colour is the game's, and only its mirror is traced.
- Every push to main takes the last build's files off the site, so a page left open can no longer fetch this. It then asks the site whether there is a newer build
  (`src/app/newer.js`) and offers to load it, back at the same place when flying around.
- Two traps. three.js multiplies a node material's colour by the corners' colours if `vertexColors` is on. And version 0.0.31 takes a picture read by a node
  material for a new one every frame, until the graphics card is full (`steady` in `trace.js` stops that); look again when it is updated.
- `#photo`'s `data-report` has the size, the triangles, and how long each step took. In headless Chromium add
  `--enable-unsafe-webgpu --use-webgpu-adapter=swiftshader --disable-gpu-watchdog`, and use `photoscale=0.2`.

## Where a comment goes

- **In the private copy on claude.ai**, straight to Claude: the picture and the note are kept in the page's own store, and a
  comment on the page wakes Claude. Its address is in the project's memory. Bluetooth is not expected to work there, so
  it is for looking, not for rowing.
- **Anywhere else** (GitHub Pages, `npm run dev`) one picture with the words under it goes on the clipboard, to paste into the
  chat; or to the downloads where the browser will not allow that.

## Reading one

The photo map's comments are kept and answered the same way ([photo-map.md](photo-map.md)); `src/debug/talk.js` is what the two share.

Each is `comments/<id>` in the page's store (`db_list`, `db_get`), the id being the local time it was made. Look at the
picture as well (`read_asset`, the id in `picture`): the red box is on it.

| Field | What |
|---|---|
| `text` | Andy's words |
| `box.on`, `box.holds` | what the box is on, most of it first, and nine places in it: name, game metres, grid reference, metres from the eye, and the water's depth. A building is `building w` and its OpenStreetMap id, as in `tools/scenery/facts.json` |
| `scene`, `gigs`, `tide`, `seconds` | the race and the state of it |
| `camera` | x, y, z, yaw, pitch |
| `stand` | the switches that bring the view back (after `?go&` in an address) |
| `build` | the commit it was made in |

To stand there again: `node tools/shot.cjs OUT.png "<stand>" 1`. The land, the light and the sea's state are the
same; waves and gigs are where they are at that second (`seconds` is how far in it was, but strokes are not kept), and a tide
taken from the clock is stood in for by the nearest of low, mid and high.

## Answering one

A comment is a conversation. `replies` holds what was said after the first words, each under the time it was made
(`2026-12-27_224614`) as `{ who: 'claude' | 'andy', at, text, build }`; one of Andy's made with a box also has `picture`, `box`,
`camera`, `stand` and the rest, as a comment does. Whoever spoke last, the other is waited for.

1. Read all of `replies` before starting: the newest of Andy's is what is wanted now.
2. Put the fix on main and publish the private copy (below), so that it is there when Andy looks.
3. Add the answer with `db_write`, op `update`, at the version last read, leaving the other replies alone:
   `{ "replies": { "<UTC time>": { "who": "claude", "at": "<date -u +%FT%T.000Z>", "text": "what was done", "build": "<commit>" } } }`.
   Say what changed, or ask what is not clear. `at` must be the true time, since replies are put in order by it.

`state` is Andy's: `done` once they have pressed Done, `open` again if they reply after that. Claude never sets it, and never
deletes a comment. A reply wakes Claude as a comment does, starting "Reply on comment" and its id. Done wakes nobody.

## Publishing the private copy

After a merge that Andy should see there: `npx vite build`, then publish every file in `dist/` to the **same** address,
or the comments are lost. It declares `db`, `assets`, `comments` and `ui: { claims: "all" }`.
