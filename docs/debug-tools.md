# Flying and comments

Two tools for finding what needs fixing (Andy, 2026-12-27), after the ones in Andy's Alice game. Code: `src/debug/`.

- **F** flies the camera from where it is, from the menu too. WASD or the arrows move where you look, dragging looks round,
  Space goes up and X down, Shift is four times as fast and the wheel sets the speed. The row carries on without you. F again
  goes back. The eye stays above the land and the water.
- **C** makes a comment: drag a box round something, say what is wrong, press Enter. The game stands still meanwhile. Esc
  leaves it. (The camera's views moved from C to **V**.)

Both need a keyboard. They are in every build.

## Where a comment goes

- **In the private copy on claude.ai**, straight to Claude: the picture and the note are kept in the page's own store, and a
  comment on the page wakes Claude. Its address is in the project's memory. Bluetooth is not expected to work there, so
  it is for looking, not for rowing.
- **Anywhere else** (GitHub Pages, `npm run dev`) one picture with the words under it goes on the clipboard, to paste into the
  chat; or to the downloads where the browser will not allow that.

## Reading one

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

Once the fix is on main, set the comment's `state` to `done` with what was done in `answer`, and tell Andy. Never delete one.

## Publishing the private copy

After a merge that Andy should see there: `npx vite build`, then publish every file in `dist/` to the **same** address,
or the comments are lost. It declares `db`, `assets`, `comments` and `ui: { claims: "all" }`.
