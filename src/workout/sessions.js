// The sessions on the menu. A session is a list of blocks; the engine (engine.js) runs them in order.
//
// The workout types follow the Concept2 PM5's (Just Row, Single Time, Single Distance, Intervals:
// https://www.concept2.com/service/monitors/pm5/how-to-use/understanding-workout-types). The ready-made interval
// sessions are Concept2's published ones (https://concept2.com/blog/concept2-erg-workouts-to-kickstart-2025: 10 x
// 40 s hard / 20 s easy, 4 x 4 min with 2 min rest) and the PM5's standard 500 m with 1 min rest, run 8 times.
// The pyramid is a common shape, chosen here (1-2-3-4-3-2-1 min, 1 min rest).
//
// A block: { kind: 'warm' | 'work' | 'rest' | 'cool' | 'free', time?: s, dist?: erg metres, effort?: 'easy' |
// 'steady' | 'hard' | 'max', label }. A block with neither time nor dist runs until the session is ended.

export const EFFORTS = {
  // Power bands as multiples of the rower's own steady watts. Chosen, not sourced: a placeholder until there is a
  // 2 km test or heart rate to set real training zones from.
  easy: { lo: 0.6, hi: 0.8, name: 'easy' },
  steady: { lo: 0.85, hi: 1.0, name: 'steady' },
  hard: { lo: 1.15, hi: 1.4, name: 'hard' },
  max: { lo: 1.5, hi: Infinity, name: 'all out' },
};

// Young rowers. British Rowing's "How much and how often?" puts rowers aged 11 and over at level 1: skill
// development only, at most 2 rowing sessions a week of 30 to 40 minutes
// (https://www.britishrowing.org/wp-content/uploads/2019/03/How-Much-How-Often-210219.pdf). It says nothing about
// rowing machines in particular; treating machine sessions the same is this game's reading. Level 2 starts at 13;
// the game keeps the under-14 line the cycle game uses, the stricter of the two. So under 14: only the sessions
// marked young (no target, or steady and at most 40 minutes with a warm-up), no tests or all-out intervals.
export const YOUNG_UNDER = 14;
export const isYoung = (age) => age > 0 && age < YOUNG_UNDER;
export const sessionsFor = (age) => (isYoung(age) ? SESSIONS.filter((s) => s.young) : SESSIONS);

// Intensity: every target power in a session, as a % of the recipe (the cycle game's range).
export const INTENSITY = { min: 70, max: 130, step: 5 };

const work = (o) => ({ kind: 'work', ...o });
const rest = (time) => ({ kind: 'rest', time, effort: null, label: 'Rest' });
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat();

export const SESSIONS = [
  { id: 'just-row', group: 'Just row', name: 'Just row', blurb: 'No target. Row for as long as you like.', blocks: [{ kind: 'free', effort: null, label: 'Row' }], warmable: false, young: true },
  ...[10, 20, 30, 45].map((m) => ({
    id: `steady-${m}`, group: 'Steady', name: `${m} min`, blurb: `${m} minutes at an easy, conversational effort.`,
    blocks: [work({ time: m * 60, effort: 'steady', label: 'Steady' })], young: m <= 30,
  })),
  { id: 'dist-2k', group: 'Distance', name: '2 km test', blurb: '2,000 m as fast as you can hold.', blocks: [work({ dist: 2000, effort: 'max', label: '2 km' })] },
  { id: 'dist-5k', group: 'Distance', name: '5 km', blurb: '5,000 m, steady.', blocks: [work({ dist: 5000, effort: 'steady', label: '5 km' })] },
  { id: 'dist-10k', group: 'Distance', name: '10 km', blurb: '10,000 m, steady.', blocks: [work({ dist: 10000, effort: 'steady', label: '10 km' })] },
  {
    id: 'int-quick', group: 'Intervals', name: '10 × 40/20', blurb: '10 rounds of 40 s hard, 20 s easy.',
    blocks: repeat(10, (i) => [work({ time: 40, effort: 'hard', label: `Hard ${i + 1}/10` }), { kind: 'rest', time: 20, effort: 'easy', label: 'Easy' }]),
  },
  {
    id: 'int-4x4', group: 'Intervals', name: '4 × 4 min', blurb: '4 minutes hard, 2 minutes rest, four times.',
    blocks: repeat(4, (i) => [work({ time: 240, effort: 'hard', label: `Hard ${i + 1}/4` }), ...(i < 3 ? [rest(120)] : [])]),
  },
  {
    id: 'int-8x500', group: 'Intervals', name: '8 × 500 m', blurb: '500 m hard, 1 minute rest, eight times.',
    blocks: repeat(8, (i) => [work({ dist: 500, effort: 'hard', label: `500 m ${i + 1}/8` }), ...(i < 7 ? [rest(60)] : [])]),
  },
  {
    id: 'int-pyramid', group: 'Intervals', name: 'Pyramid', blurb: '1, 2, 3, 4, 3, 2, 1 minutes hard, 1 minute rest between.',
    blocks: [1, 2, 3, 4, 3, 2, 1].flatMap((m, i, a) => [work({ time: m * 60, effort: 'hard', label: `${m} min` }), ...(i < a.length - 1 ? [rest(60)] : [])]),
  },
];

// The blocks to run: the session's own, with a 5 minute warm-up and cool-down when asked for.
export function planOf(session, { warmup = true } = {}) {
  const blocks = session.blocks.map((b) => ({ ...b }));
  if (!warmup || session.warmable === false) return blocks;
  return [
    { kind: 'warm', time: 300, effort: 'easy', label: 'Warm-up' },
    ...blocks,
    { kind: 'cool', time: 300, effort: 'easy', label: 'Cool-down' },
  ];
}
