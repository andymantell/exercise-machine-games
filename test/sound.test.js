// What is heard from where: src/sound. docs/sound.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { LOOPS, SHOTS } from '../src/sound/made.gen.js';
import { WAYS, edge, hash1, nextWave, pick, shoreNoise, soft2, voiceOf } from '../src/sound/shore.js';
import { doppler, heard } from '../src/sound/mix.js';

const isle = (x, z) => 10 - 0.1 * Math.hypot(x, z); // a cone: its shore is 100 m from the middle, 1 in 10
const round = (x, z, hs = 1) => Array.from({ length: WAYS }, (_, i) => { const e = edge(x, z, i, isle, 0); return e && { ...e, hs }; });

test('the shore is found from the land and from the water', () => {
  for (const e of round(0, 0)) { assert.ok(Math.abs(e.d - 100) < 1); assert.ok(Math.abs(e.steep - 0.1) < 0.01); assert.ok(e.nx * e.x + e.nz * e.z > 99); } // and faces out to sea
  const off = round(160, 0).filter(Boolean); assert.ok(off.length > 3 && off.length < WAYS / 2); assert.ok(Math.abs(Math.min(...off.map((e) => e.d)) - 60) < 1); for (const e of off) assert.ok(e.nx > 0);
  assert.equal(round(5000, 0).filter(Boolean).length, 0);
});

test('the sea is louder nearer, lower down and in bigger waves, and comes from its own side', () => {
  const at = (x, hs = 1, high = 2) => { const n = shoreNoise(round(x, 0, hs), x, 0, high); return { ...n, all: Math.hypot(n.near, n.far) }; };
  assert.ok(at(110).all > at(200).all && at(200).all > at(600).all); assert.ok(at(110, 2).all > 1.6 * at(110).all); assert.ok(at(110, 1, 150).all < 0.6 * at(110).all);
  assert.ok(at(130).x < -0.5); assert.ok(Math.hypot(at(0).x, at(0).z) < 0.05); assert.ok(at(600).far > at(600).near && at(105).near > at(105).far);
  const none = shoreNoise(round(5000, 0), 5000, 0, 2); assert.equal(none.near + none.far + none.x, 0);
});

test('each shore has its own voice', () => {
  assert.equal(voiceOf({ steep: 0.08, kind: 'sand', hs: 0.1 }), 'lap'); assert.equal(voiceOf({ steep: 0.08, kind: 'sand', hs: 0.8 }), 'sand'); assert.equal(voiceOf({ steep: 0.1, kind: 'shingle', hs: 0.8 }), 'shingle');
  assert.equal(voiceOf({ steep: 1, kind: 'none', hs: 0.1 }), 'slap'); assert.equal(voiceOf({ steep: 0.1, kind: 'rock', hs: 2 }), 'rock');
});

test('the numbers the waves are drawn by', () => {
  // The same with whole numbers of any size, cut to 32 bits as a graphics card does.
  const slow = (n) => { const M = 2n ** 32n, u = (v) => ((v % M) + M) % M; let q = u(BigInt(Math.trunc(n)) * 1597334677n); q = u((q ^ (q >> 15n)) * 3812015801n); return Number(q >> 8n) / 16777216; };
  for (const n of [0, 1, 7, 58, -1, -4321, 123456, 4e6, 12.7]) assert.equal(hash1(n), slow(n));
  for (let i = 0; i < 50; i++) { const v = soft2(i * 1.37 - 20, i * 0.71); assert.ok(v >= 0 && v <= 1); }
});

test('the waves on a beach come once in a period, and are told beforehand', () => {
  const P = 7, seen = new Map(); let last = null;
  for (let t = 1000; t < 1100; t += 0.1) { const q = nextWave(50, 80, 0.1, 0.1, P, t); assert.ok(q.in > 0 && q.in <= P && q.size > 0.3 && q.size < 1.65); if (last?.n === q.n) assert.ok(Math.abs(last.in - q.in - 0.1) < 1e-6); seen.set(q.n, t + q.in); last = { ...q }; }
  const times = [...seen.values()]; for (let i = 1; i < times.length; i++) assert.ok(Math.abs(times[i] - times[i - 1] - P) < 1e-6);
});

test('the waves heard one by one are near and spread out', () => {
  const near = pick(round(95, 0), 95, 0, 5, 140); assert.ok(near.length > 1 && near.length <= 5); assert.ok(Math.abs(near[0].d - 5) < 1);
  for (const a of near) for (const b of near) if (a !== b) assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > 8);
});

test('distance and passing', () => {
  assert.equal(heard(0, 20).gain, 1); assert.equal(heard(20, 20).gain, 0.5); assert.ok(heard(1000, 20).bright < 4000);
  assert.ok(doppler(30) > 1.05 && doppler(-30) < 0.95 && doppler(0) === 1 && Number.isFinite(doppler(1e9)));
});

test('every sound in the list is there, and no other', () => {
  const names = [...Object.keys(SHOTS), ...Object.keys(LOOPS)]; for (const n of names) assert.ok(existsSync(`public/sound/${n}.mp3`), n); assert.deepEqual(readdirSync('public/sound').sort(), names.map((n) => `${n}.mp3`).sort());
});
