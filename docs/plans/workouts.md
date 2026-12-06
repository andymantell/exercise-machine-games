# The exercise layer: sessions on the river

Andy, 2026-12-06: "The course is gonna be too short in reality though. Let's work on the exercise layer - ie a
menu where you choose between intervals or other exercise types - I'll take your suggestions here".

## Built (first step)

- **Menu** on the intro card, after the PM5's workout types
  ([Concept2](https://www.concept2.com/service/monitors/pm5/how-to-use/understanding-workout-types)):
  Just row; Steady 10/20/30/45 min; Distance 2 km test, 5 km, 10 km; Intervals 10 x 40 s/20 s and 4 x 4 min with
  2 min rest ([Concept2's published sessions](https://concept2.com/blog/concept2-erg-workouts-to-kickstart-2025)),
  8 x 500 m with 1 min rest (the PM5's standard 500 m / 1 min, run 8 times), and a 1-2-3-4-3-2-1 min pyramid
  (chosen). Optional 5 min warm-up and cool-down. `src/workout/sessions.js`.
- **Engine** (`src/workout/engine.js`, `test/workout.test.js`): blocks by time or erg metres, split exactly at
  their marks; erg metres from power by Concept2's formula watts = 2.80 / pace^3
  ([calculator](https://concept2.com/training/watts-calculator)), so distances match a monitor whatever the raft
  does.
- **Targets**: power bands as multiples of the rower's own steady watts (easy 0.6-0.8, steady 0.85-1.0, hard
  1.15-1.4, all out 1.5+). Chosen placeholders, stated as such, until a 2 km test or heart rate sets real zones.
- **Panel** for the block: label, countdown, target band with current watts (blue low, green in, orange high), next
  block, Skip on warm-up and cool-down. **Summary** at the end: per block time, metres, watts, /500 m, spm.
- **Too short a course**: until the river grows to fit, a session that outlasts the river carries the raft back to
  the put-in for another run. Just row ends at the take-out.

## Next, proposed

1. **A river that fits the session**: grown in pieces as the raft goes, rapids during work blocks and pools during
   rest, so an hour's session is an hour of new river. Needs the world (bed and guess grids) streamed in tiles
   instead of baked once for the whole course.
2. Custom intervals (build your own blocks).
3. Real zones from a 2 km test result or heart rate (the trainers layer already reads heart rate monitors).
4. History of sessions on the device.
