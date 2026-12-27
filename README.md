# exercise-machine-games

**Scilly Gigs:** race six-oared pilot gigs round the Isles of Scilly on a rowing machine. Built for a Concept2 rower
(PM5) and other Bluetooth machines, on an Android phone in Chrome.
Play it at <https://andymantell.github.io/exercise-machine-games/>.

The game before this one, White Water (rafting down a simulated river), is on the branch
`archive/white-water-rafting`.

```bash
npm install
npm run dev      # http://localhost:5173 (and on your network, for the phone)
npm run build    # static build in dist/, relative paths
npm test         # under Node
```

**Where it is now:** an open sea and Scilly's own gigs to row on it, twenty of them in the paint of the year you choose
(`docs/gigs.md`). The islands, the ferries, the sea and the races are being built into it. `docs/conventions.md` says how they fit together.

You give the power and the cox steers. **Space** or **ROW** is one stroke; **A** or **Auto-row** rows by
itself; **C** or the view button changes the camera; the left and right arrow keys override the cox, for testing.

Switches, after `?` or `#`, joined by `&`: `sea=calm|light|fresh|rough`, `gig=ID`, `year=1965`, `at=SV90201085`,
`brg=300`, `cam=0..3`, `auto`, `watts=`, `spm=`, `dpr=1`, `fps`, `go` (skip the menu).

## How it works

- **Machines** (`src/trainers/`, `docs/trainers.md`): each machine has a small adapter; the game sees only strokes.
- **Rowing** (`src/race/rowing.js`): each stroke's energy becomes a push on the hull; the cox works a rudder.
  Its stated approximations are at the top of the file.
- **Sessions** (`src/workout/`, `docs/plans/workouts.md`): timed, distance and interval sessions, riders, under-14 rules.
