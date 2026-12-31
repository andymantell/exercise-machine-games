import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { between, heightsFor, hourAt } from '../src/sea/tides.js';
import { packSwell } from '../src/sea/pack.js';
import { FETCH_AREA, GROUND_AREA, SWELL_AREA } from '../src/sea/areas.js';
import { makeWaves, planWaves } from '../src/sea/waves.js';
import { solveStream, streamLookup } from '../src/sea/stream.js';
import { CONDITIONS } from '../src/sea/conditions.js';
import { Heights } from '../src/scilly/heights.js';
import { HIGHEST_EVER, LOWEST_EVER, levelAt, tideWords } from '../src/explore/scenes.js';
import { lead } from '../src/scenery/risers.js';

test('the tide scene runs from the lowest to the highest on record, and only up', () => {
  assert.ok(Math.abs(levelAt(0) + 3.31) < 1e-9 && Math.abs(levelAt(1) - 3.25) < 1e-9);
  for (let u = 0.01; u <= 1; u += 0.01) assert.ok(levelAt(u) > levelAt(u - 0.01));
  assert.match(tideWords(levelAt(0)).small, /lowest.*20 March 2007/); assert.match(tideWords(levelAt(1)).small, /highest.*30 March 2006/);
  assert.equal(tideWords(1.234).big, '1.23 m above mean sea level'); assert.equal(tideWords(-0.001).big, 'Mean sea level');
});

test('a level lies between the two heights solved either side of it', () => {
  const levels = heightsFor(-3.31, 3.25, 8);
  for (const y of [-3.31, -1.2, 0, 3.1, 3.25]) { const [i, j, k] = between(levels, y); assert.equal(j, i + 1); assert.ok(k >= 0 && k <= 1 + 1e-9 && Math.abs(levels[i] + (levels[j] - levels[i]) * k - y) < 1e-9); }
  assert.ok(Math.abs(hourAt(-3.31, -3.31, 3.25) + 6.2103) < 1e-3 && Math.abs(hourAt(3.25, -3.31, 3.25)) < 1e-6);
});

test('the sea read from packed maps is the one they were packed from, and goes smoothly from one to the next', () => {
  const c = CONDITIONS.light, plan = planWaves(c), ground = () => -30, S = SWELL_AREA.n ** 2;
  const envs = (k) => plan.swell.map((q) => { const e = new Float32Array(S * 2); for (let i = 0; i < e.length; i += 2) e[i] = q.amp * k; return e; });
  const waves = makeWaves({ conditions: { ...c, tide: { level: 0 } }, plan, ground, field: { envs: envs(1) } }), set = (k, u) => ({ packed: packSwell(envs(k)), fetch: waves.fetch, gain: waves.gain, streamAt: () => [u, 0] });
  const at = () => waves.height(120, -340, 7) - waves.level, was = at(), hs = waves.hs(120, -340), a = set(1, 0), b = set(0.5, 1);
  waves.setTide(2, a, b, 0); assert.equal(waves.level, 2); assert.ok(Math.abs(at() - was) < 1e-3);
  waves.setTide(2.5, a, b, 0.5); assert.ok(Math.abs(waves.hs(120, -340).swell / hs.swell - 0.75) < 1e-3); assert.ok(Math.abs(waves.hs(120, -340).wind - hs.wind) < 1e-9); assert.deepEqual(waves.streamAt(0, 0), [0.5, 0]);
  assert.ok(FETCH_AREA.n > 0);
});

test('the stream stays believable at the lowest and highest water on record', async () => {
  const land = await Heights.load(async (f) => new Response(readFileSync(new URL(`../public/scilly/${f}`, import.meta.url)))), A = GROUND_AREA, c = A.size / (A.n - 1), heights = new Float32Array(A.n * A.n);
  for (let j = 0, o = 0; j < A.n; j++) for (let i = 0; i < A.n; i++) heights[o++] = land.at(A.x0 + i * c, A.z0 + j * c);
  for (const { level } of [LOWEST_EVER, HIGHEST_EVER]) {
    const s = solveStream({ heights, level, range: 6.56 }).at(hourAt(level * 0.98, -3.31, 3.25)); let most = 0;
    for (let i = 0; i < s.u.length; i++) { const v = Math.hypot(s.u[i], s.v[i]); assert.ok(Number.isFinite(v)); most = Math.max(most, v); }
    assert.ok(most < 5, `${most} m/s at ${level}`); assert.ok(Math.hypot(...streamLookup(s)(-9000, -9000)) < 3);
  }
});

test('a mooring laid at low water still reaches at the highest', () => {
  const bed = () => -5, { foot, rope } = lead(0, 0, 1, 0, -3.31, bed);
  assert.ok(Math.hypot(foot.x, 3.25 - foot.y) < rope * 1.05);
});
