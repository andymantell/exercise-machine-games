// What river comes next, from what the session will ask of the rower when the raft gets there: pools and riffles
// for warming up, resting and easy rowing; rapids for steady work; steep rapids, gorges and ledges for hard and
// all-out blocks. The river is grown a piece at a time ahead of the raft (course.js extend), so an hour's session
// is an hour of new river. The mapping from effort to river is chosen, not sourced.
import { rng } from './course.js';

export const START = [{ kind: 'pool', len: 70, name: 'Put-in pool' }, { kind: 'rapid', len: 70, slope: 0.012, boulders: 0.015, name: 'First riffle' }, { kind: 'pool', len: 50 }];

const NAMES = {
  riffle: ['Gravel run', 'The shallows', 'Shingle bar', 'Alder riffle', 'Stony run'],
  rapid: ['Boulder garden', 'The staircase', 'Rock dodge', 'The chicane', 'Long rapid', 'The washboard'],
  gorge: ['The gorge', 'The slot', 'Narrows', 'The canyon'],
  ledge: ['The step', 'Ledge drop', 'The sill', 'Weir rocks'],
  big: ['The big drop', 'The cauldron', 'Thunder hole', 'The maker'],
  pool: ['Still water', 'Long pool', 'Heron pool', 'Deep pool', 'Mill pool'],
};

// How hard a stretch of river a block asks for: 0 calm, 1 steady, 2 hard, 3 all out.
export function intensityOf(block) {
  if (!block) return 0;
  if (block.kind === 'warm' || block.kind === 'cool' || block.kind === 'rest' || block.kind === 'free') return 0;
  return { easy: 0, steady: 1, hard: 2, max: 3 }[block.effort] ?? 0;
}

// The next piece of river (about 200 to 350 m) for a stretch of the given intensity. `n` is how many pieces
// came before it, which seeds it and picks the names.
export function piece(level, n, seed = 7) {
  const rand = rng((seed * 31337 + n * 7919) >>> 0);
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const between = (a, b) => a + rand() * (b - a);
  const pool = (a, b, named = 0.3) => ({ kind: 'pool', len: between(a, b), ...(rand() < named ? { name: pick(NAMES.pool) } : {}) });
  if (level <= 0)
    return [pool(90, 150, 0.5), { kind: 'rapid', len: between(50, 90), slope: between(0.01, 0.016), boulders: 0.012, name: pick(NAMES.riffle) }, pool(50, 80, 0)];
  if (level === 1)
    return [{ kind: 'rapid', len: between(110, 170), slope: between(0.024, 0.032), boulders: between(0.025, 0.04), name: pick(NAMES.rapid) }, pool(50, 70, 0), { kind: 'rapid', len: between(60, 90), slope: 0.016, boulders: 0.02 }, pool(40, 60, 0)];
  const r = rand();
  const hard = level >= 3;
  if (r < 0.4)
    return [{ kind: 'rapid', len: between(130, 180), slope: between(0.04, hard ? 0.05 : 0.045), boulders: between(0.045, 0.06), name: pick(NAMES.rapid) }, pool(45, 60, 0)];
  if (r < 0.7)
    return [{ kind: 'gorge', len: between(110, 140), slope: between(0.045, 0.05), boulders: 0.03, width: 10, name: pick(NAMES.gorge) }, pool(50, 65, 0)];
  // A ledge with a tongue to take; on an all-out block, a bigger one. (A ledge with no tongue is a river-wide
  // stopper, kept for the fixed run's end, where Andy asked for one to hold.)
  return [{ kind: 'rapid', len: between(60, 90), slope: 0.035, boulders: 0.045 }, pool(35, 45, 0),
    { kind: 'ledge', len: 30, drop: hard ? between(2.0, 2.4) : between(1.3, 1.8), tongue: true, name: pick(hard ? NAMES.big : NAMES.ledge) }, pool(45, 60, 0)];
}
