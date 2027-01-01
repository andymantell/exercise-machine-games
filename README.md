# exercise-machine-games

**Scilly Gigs:** race six-oared pilot gigs round the Isles of Scilly on a rowing machine. Built for a Concept2 rower
(PM5) and other Bluetooth machines, on an Android phone in Chrome.
Play it at <https://andymantell.github.io/exercise-machine-games/>.

**Explore Scilly**, in the same islands with no rowing: fly round, change the weather, the tide, the time of day and the time of year, and read the histories of places.
It is at <https://andymantell.github.io/exercise-machine-games/explore.html>.

The game before this one, White Water (rafting down a simulated river), is on the branch
`archive/white-water-rafting`.

```bash
npm install
npm run dev      # http://localhost:5173 (and on your network, for the phone)
npm run build    # static build in dist/, relative paths
npm test         # under Node
```

**Where it is now:** you can race. Five real courses, a year from 1963, the other crews, and Scilly's own gigs in the
paint of that year (`docs/gigs.md`), followed by the launches of that year. All else is as it is today. The islands, the ferries and the sea itself are being built into it;
`docs/conventions.md` says how they fit. `docs/photos-wanted.md` lists the old photographs still needed.

You give the power and the cox steers. **Space** or **ROW** is one stroke; **A** or **Auto-row** rows by
itself; **V** or the view button changes the camera; the left and right arrow keys override the cox, for testing.

**F** flies the camera and **C** makes a comment for Claude, with a picture; in the private copy **R** goes back over them, to read the answers and reply: `docs/debug-tools.md`.

Switches, after `?` or `#`, joined by `&`: `cam=0..3`, `air=HH:MM` or `air=off` (the planes and the helicopter, `docs/aircraft.md`), `fly=x,y,z,yaw,pitch`, `auto`, `watts=`, `spm=`, `dpr=1`, `fps`, `bench` (times the machine at six places, `docs/debug-tools.md`), `detail=0.5..2.8` (how finely the islands are drawn, otherwise set by the machine's speed). `go` skips the menu; `date=MM-DD` (or `YYYY-MM-DD`) and `time=HH:MM` set the tide and sun; `tide=now, low, mid, high` or `day` picks the tide;
with it, `race=nut-rock|st-agnes|turks-head|old-wreck|morley-cup`, `gig=ID`, `year=1970`, `others=7`,
`level=fun|fair|hard`, `sea=calm|light|fresh|rough`, `seed=1`, or `session=ID` for training.

## How it works

- **Machines** (`src/trainers/`, `docs/trainers.md`): each machine has a small adapter; the game sees only strokes.
- **Rowing** (`src/race/rowing.js`): each stroke's energy becomes a push on the hull; the cox works a rudder.
  Its stated approximations are at the top of the file.
- **Races** (`src/race/`, sources in `docs/races.md`): each course is a line down real water. The other crews row at their
  own power and pace and never look at where you are, so there is no rubber band. In a fair race your own race pace moves
  the gig as a sound club crew's does, so a child and an adult can both race; "true watts" turns that off.
- **Sessions** (`src/workout/`, `docs/plans/workouts.md`): timed, distance and interval sessions, riders, under-14 rules.
