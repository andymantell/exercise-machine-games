# exercise-machine-games

Games for a Concept2 rower (PM5) and an Adidas X-21FD cross trainer, played on an Android phone in Chrome.
The plan is one game engine with one driver per machine; the game only sees a common layer of strokes,
stroke rate and power (`src/game/machine.js`).

## White Water (the first level)

Row a small inflatable raft down 870 m of white water: a put-in pool, a boulder garden, a 1.6 m ledge, a
gorge, a long rapid and a 2.6 m drop. The water is simulated, not drawn on: the raft is carried, spun and
pushed into rocks by the solved flow.

```bash
npm install
npm run dev      # http://localhost:5173 (and on your network, for the phone)
npm run build    # static build in dist/, relative paths
npm test         # the course's rules, under Node
```

Controls for now (the rower's Bluetooth driver comes next): **Space** or **ROW** is one stroke; **A** or
**Auto-row** rows at 24 strokes a minute; the guide steers toward the line, so the rower only gives power (Andy, 2026-12-05: "L R control isn't
necessary from the rower"; the arrow keys still override it, for testing); **C** or **View** changes the camera; **R** or **Reset** puts the raft back on the line.

URL switches: `?n=320` a bigger solved window (default 256 cells of 25 cm = 64 m), `?dpr=1` render at
lower resolution, `?seed=8` another river from the same rules, `?s=300` start further down, `?auto`
start auto-rowing, `?cam=1` start in the high view. `#lite` is `?n=192&nc=96&dpr=1`. Any switch also works after `#`, joined by `&` (artifact links keep only the hash): `#fps` shows the frame rate, the solver's CPU time, triangles and the GPU's name; `#fps&n=320&nc=192` tries bigger windows; `?nc=` sets the coarse window (default 128 cells of 1 m).

### How the river works

- **The course** (`src/river/course.js`) is made by rule from a seed, following skate-game's
  `docs/plans/river-channel.md`: curvature from noise (no sine meanders), a pool-and-drop long profile, a
  channel deeper on the outside of bends, boulders in the rapids and along the banks, ribs of rock across the
  rapids, ledges that are river-wide stoppers, and a spur of rock at the head of each pool below a drop
  that throws a big eddy beside the line. The line always has water on it (`test/course.test.js`).
- **The river grows to fit the session** (`src/river/plan.js`): Just row is the fixed run to the take-out;
  every other session grows its river about 650 m ahead of the raft, a piece at a time, each piece as hard as
  the block the session will be in when the raft gets there: pools and riffles for warming up, resting and easy
  rowing, rapids for steady work, steep rapids, gorges and ledges for hard and all-out blocks. The course's
  heading is pulled back toward the valley's direction, so it never turns back on itself however long it
  grows.
- **Effort shows on the river** (`src/game/raft.js`): the guide's paddle grips fully only as the raft moves
  through the water, so rowing under target loses the line and finds the rocks, and a stopper holds a raft that
  stops rowing. Custom interval sessions are built on the menu (`src/workout/custom.js`).
- **The bed** is baked into a 25 cm grid over a 384 m square round the raft (`src/river/world.js`), with the
  drawn river (level and speed) at 1 m beside it. A worker (`src/river/worker.js`, `baker.js`) keeps its own
  copy of the course and bakes the next square before the solvers' windows reach the edge of this one; the
  windows then move onto it with their water. It also makes the valley a 100 m stretch at a time
  (`src/river/valley.js`, `src/render/valley.js`), from 160 m behind the raft to about 500 m ahead.
- **The water** (`src/river/sim.js`) is a WebGL2 port of skate-game's shallow-water solver
  (`native/src/river_swe.cpp`): Kurganov-Noelle-Petrova central-upwind fluxes with the hydrostatic
  reconstruction, second order, well balanced, wet and dry, Manning friction, SSP Runge-Kutta; and its
  white-water model (air entrained where fast water converges, rising out into foam), plus air torn into
  water plunging down a steep surface; and a stopper's roller (the surface backflow below a jump, which a
  depth-averaged solver cannot have), carried as a mask: where it is full the surface runs back upstream at
  about 0.4 of the inflow's speed, as measured in hydraulic jumps (Chanson 2011). The raft, the drawn
  ripples, the foam and the particles all ride that surface velocity, so a stopper visibly churns back. It runs in two nested windows that scroll with the raft: a fine
  one (0.25 m cells, 64 m) round the raft, reaching about 48 m ahead, fed by a coarse one (1 m cells, 128 m)
  reaching about 100 m ahead, so water arrives at the raft already settled. Both are drawn: the fine one round the raft, the coarse one beyond it, then the drawn river. The coarse window's edges are fed
  by the drawn river. The stated approximations are listed at the top of the file.
- **The look** (`src/render/water.js`): the surface straight from the solver, ripples and foam lace carried
  by the solved velocity (a two-phase flow map), white where there is air and foam, clear over shallow
  rock, the sky's reflection by Fresnel.
- **Spray, foam and bubbles** (`src/render/spray.js`): GPU particles emitted only where the water breaks,
  after Ihmsen et al. 2012 (trapped air and wave-crest potentials, gated by kinetic energy) and Chentanez and
  Mueller 2010 (steep, rising, convex crests; water pouring over a lip). They leave with the water's own
  velocity and a little spread, so they fan out of the flow rather than squirting up. Spray flies and is
  drawn streaked along its motion, foam rides the surface as flat flecks, bubbles rise under it. Look only.
- **The valley** (`src/render/valley.js`, `src/render/trees.js`): pines grown by
  [EZ-Tree](https://github.com/dgreenheck/ez-tree) (@dgreenheck/ez-tree 1.1.0, MIT, Daniel Greenheck), three
  variants grown at load and instanced; full detail within 40 m of the camera, sparser to 170 m, low cones
  beyond (`?pines=0` for cones only).
- **The raft** (`src/game/raft.js`): a rigid body dragged by the water at five points, pushed downhill by
  the surface's slope, held up by buoyancy, pushed back by rocks at ten points round its outline, and driven
  by the oars; it floats in the surface current, so stoppers and eddies hold it until it is rowed out hard. Its
  stated approximations are at the top of the file.

### Tools

`tools/shot.cjs`, `tools/clip.cjs`, `tools/stats.cjs`, `tools/descent.cjs`, `tools/hole.cjs`, `tools/spraycount.cjs`, `tools/emitstats.cjs` and `check.html` run the game headless in Chrome
(software WebGL, slow) for stills, white-water numbers, a hands-off run down the river and a solver check.
They expect `npm run dev` on port 5173.
