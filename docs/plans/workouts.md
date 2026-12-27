# The exercise layer: sessions

**The river is gone from main (2026-12-27).** The game is gig racing now and the rafting game is on the branch
`archive/white-water-rafting`. The sessions, targets, riders, the under-14 rules, the calls and custom intervals below
are all still in the game; anything here about rapids, the raft or the river growing is history.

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

## Built (third step): a river that fits the session

Andy, 2026-12-06: "Yep carry on from 2" (2: grow the river to fit the session; 3: the river responds to effort;
4: custom intervals).

- The river grows about 650 m ahead of the raft, a piece (200 to 350 m) at a time (`src/river/plan.js`). Each
  piece is as hard as the block the session will be in when the raft reaches it, at the raft's average speed
  over the last half minute and the rider's steady watts (`Workout.blockAfter`): 0 calm (warm-up, rest,
  cool-down, easy) pools and riffles; 1 steady, rapids at 2.4 to 3.2%; 2 hard, steep rapids, a gorge or a ledge
  with a tongue; 3 all out, the same with bigger drops. Chosen, not sourced.
- Just row stays the fixed run to the take-out. The laps back to the put-in are gone.
- The solvers read a 384 m square of baked bed round the raft, baked again ahead by a worker; the valley is made
  in 100 m stretches by the same worker. Nothing has to be built for the whole course any more.
- Known limit: with intervals as short as 40 s the river cannot line up with each block (a block is about
  150 m of river and the piece is chosen minutes ahead), so 10 x 40/20 reads as one hard stretch.

## Built (fourth step): the river responds to effort

The guide's paddle now bites only as the raft moves through the water: full grip at 1 m/s relative to the
surface current, a quarter of it at none (a stern paddle can still pry). Nothing is scripted: a rower who is
off target is slower, the guide holds the line worse, and the raft finds the rocks and the stoppers' sides.
The stoppers already hold a raft that stops rowing (measured: 0 W is held at the big ledge; 120 to 300 W get
out in 4 to 5.5 s).

Measured over the first rapid (s 150 to 230 m, Just row, guide steering, `node tools/line.cjs WATTS 150 230`):

| Power | Time | Mean off the line | Worst | Rock hits | Guide's grip |
|---|---|---|---|---|---|
| 0 W | did not get through in 80 s (stalls in the pool) | | | | |
| 40 W | 74.5 s | 2.9 m | 5.5 m | 1 | 57% |
| 180 W | 26.7 s | 1.6 m | 3.5 m | 0 | 70% |

`?nobite` puts the old steering back (full grip at any speed) for comparison. The 1 m/s and the quarter are
chosen, not sourced; Andy owns how it feels.

## Built (fifth step): custom intervals

"+ Build your own" under Custom on the session menu (`src/workout/custom.js`). A custom session is rows of
"reps x work (a time or a distance) at an effort, then rest", like the PM5's own fixed and variable interval
workouts; rows run in order and there is no rest after the last piece. Up to 8 rows, 30 reps a row and 60 pieces
in all (chosen). They are kept on the phone and shared by the riders. Under 14 the editor offers only easy and
steady, timed pieces, 30 minutes in all at most; a custom that breaks that shows why and cannot be put in.

## Next, proposed

1. Possibly holes (ledges with no tongue) in all-out pieces, if the hard rapids do not ask enough.
2. Real zones from a 2 km test result or heart rate (the trainers layer already reads heart rate monitors).
3. History of sessions on the device, per rider; with it, stickers for turning up and rest days for under 14s
   (cycle-trainer-xbox's rewards) and a nudge past two rowing sessions a week.
