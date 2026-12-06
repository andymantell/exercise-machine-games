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

## Built (second step): machines, targets that talk, riders

Andy, 2026-12-06, on the fan's 1-10 lever: "Its a concept 2 but we should try and cope with other machines that
might be added. So long as we can do that without compromising the concept2 code". On targets he chose "Both"
(the guide's calls and an in-band score now; the river responding to power later). And: "My 11 year old will
probably do this for fun - so we should have difficulty modes in some way"; "Can we learn anything from the
cycle trainer xbox repo on that note".

- **The damper and the watts.** Targets are watts, so they hold at any damper. A Concept2 monitor measures the
  flywheel's slowing (the drag factor) and works power out from it, so the damper is in the watts
  ([Concept2](https://concept2.co.uk/node/108)). Every adapter now says where its power comes from
  (`Trainer.powerSource`: measured for the PM5, machine for FTMS until a machine is known, simulated), and a
  machine that sends no power is marked estimated. `src/workout/machine-log.js` keeps the drag factor (or another
  machine's level) for the panel and the summary, with a line on where the watts came from.
- **The guide's calls** (`src/workout/coach.js`): each block as it starts, ten seconds left, and "dig in" or
  "ease off" after 4 s off the band on 3 s smoothed watts, no more than one every 15 s. On screen and spoken
  (speechSynthesis; "Guide speaks" in the menu). Timings chosen.
- **In band**: the share of each block's time inside its target, in the summary.
- **Riders** (`src/workout/riders.js`, from cycle-trainer-xbox's profiles): name, age, steady watts and an
  intensity of 70-130% that scales every target (the cycle game's range). Kept in localStorage.
- **Under 14** (cycle-trainer-xbox's line, after British Cycling): only Just row and steady rows up to 30 min,
  no tests or all-out intervals; the guide never says push or ease off, only praises 30 s in band. British
  Rowing's [How much and how often?](https://www.britishrowing.org/wp-content/uploads/2019/03/How-Much-How-Often-210219.pdf)
  puts rowers from 11 at level 1: skill development only, at most 2 rowing sessions a week, 30-40 min. It says
  nothing on machines in particular; treating machine sessions the same is our reading.
- **The river is the same difficulty for everyone**: a stroke at 1.2 x the rider's steady watts moves the raft as
  a 180 W stroke used to (`Machine.reference`). A stated game choice, not physics.
- **Steady watts learned**: in a steady session, 10 minutes in a row above the rider's steady band raises their
  steady watts to that average (never lowered by a session). Rule chosen, like the cycle game's FTP from the best
  20 minutes.

## Next, proposed

1. **A river that fits the session**: grown in pieces as the raft goes, rapids during work blocks and pools during
   rest, so an hour's session is an hour of new river. Needs the world (bed and guess grids) streamed in tiles
   instead of baked once for the whole course.
2. Custom intervals (build your own blocks).
3. Real zones from a 2 km test result or heart rate (the trainers layer already reads heart rate monitors).
4. History of sessions on the device, per rider; with it, stickers for turning up and rest days for under 14s
   (cycle-trainer-xbox's rewards) and a nudge past two rowing sessions a week.
5. The river responds to power (Andy chose it): work blocks are rapids that need the target, rest blocks pools.
   Goes with 1.
