import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { COURSES, Course } from '../src/race/courses.js';
import { Heights } from '../src/scilly/heights.js';
import { MOORING, sternAt, VISITORS } from '../src/scenery/lifeboat.js';
import { BOATS, Shout } from '../src/scenery/shout.js';

const map = await Heights.load(async (name) => new Response(await readFile(new URL(`../public/scilly/${name}`, import.meta.url)))), heightAt = (x, z) => map.at(x, z);
const angle = (turn) => Math.PI / 2 - turn, arun = VISITORS.find((b) => b.name === 'arun');
const berths = {
  lifeboat: () => { const turn = (240 * Math.PI) / 180 - Math.PI / 2, s = sternAt(turn); return { x: s.x + Math.cos(turn) * 8.65, z: s.z + Math.sin(turn) * 8.65, h: angle(turn) }; },
  arun: () => ({ x: arun.x - Math.cos(arun.turn) * 7.9, z: arun.z - Math.sin(arun.turn) * 7.9, h: angle(arun.turn) }),
};
for (const b of VISITORS.filter((v) => ['guyclare', 'cunard', 'elsie'].includes(v.name))) berths[b.name] = () => ({ x: b.x - (Math.cos(b.turn) * b.long) / 2, z: b.z - (Math.sin(b.turn) * b.long) / 2, h: angle(b.turn) });
const seeded = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Rows a race of six gigs at 3 to 3.6 m/s down a course, with a shout in it. Returns what happened.
function row(name, def, { level = 0, always = true, seed = 3, end = BOATS[name].top < 5 ? 7000 : 3200 } = {}) {
  const course = new Course(def), her = new Shout(BOATS[name], { heightAt, berth: berths[name], always, luck: seeded(seed) }), dt = 0.2, seen = [];
  const gigs = Array.from({ length: 6 }, (_, i) => ({ s: -6, off: (i - 2.5) * 14, v: 3.1 + 0.1 * i, player: i === 2, x: 0, z: 0 })), r = { near: 1e9, mine: 1e9, fast: 0, shoal: -99, jump: 0, bend: 0, seen, her };
  for (let t = 0; t < end; t += dt) {
    for (const g of gigs) { g.s = Math.min(course.length + 30, g.s + g.v * dt); const c = course.at(g.s); Object.assign(g, { x: c.x + c.tz * g.off, z: c.z - c.tx * g.off, vx: c.tx * g.v, vz: c.tz * g.v, keep: 55 }); if (g.s > course.length + 29) g.vx = g.vz = 0; }
    const x = her.x, z = her.z; her.step(dt, { course, gigs, state: 'racing', time: t }, gigs, level);
    if (seen.at(-1) !== her.state) seen.push(her.state);
    if (her.state === 'moored') continue;
    if (her.state !== 'away') {
      for (const g of gigs) { const d = Math.hypot(g.x - her.x, g.z - her.z); if (d < r.near) r.near = d; if (g.player && d < r.mine && her.state === 'out') { r.mine = d; r.fast = her.speed; r.when = t; } }
      r.shoal = Math.max(r.shoal, heightAt(her.x, her.z)); if (seen.at(-2) !== 'away' || her.clock > dt) r.jump = Math.max(r.jump, Math.hypot(her.x - x, her.z - z) / dt); if (her.clock > dt) r.bend = Math.max(r.bend, Math.abs(her.yaw * her.speed));
    }
  }
  return r;
}

for (const name of ['lifeboat', 'arun', 'guyclare', 'cunard', 'elsie']) test(`${name}: on every course she goes out past the gigs, clear of them and of the ground, and comes home`, () => {
  for (const def of COURSES) {
    const r = row(name, def), { top, draught } = BOATS[name], say = `${def.id}: ${JSON.stringify({ ...r, her: undefined })}`;
    if (process.env.SAY) console.log(name, say);
    if (process.env.SAY) continue;
    assert.deepEqual(r.seen, ['moored', 'slipping', 'turning', 'out', 'away', 'home', 'picking up', 'moored'], say);
    assert.ok(r.mine > 70 && r.mine < 185 && r.fast > top * 0.9, say); assert.ok(r.near > 40, say); assert.ok(r.shoal < -draught - 1, say); assert.ok(r.jump < top + 0.5, say); assert.ok(r.bend < 2.5, say);
    const b = berths[name](); assert.ok(Math.hypot(r.her.x - b.x, r.her.z - b.z) < 0.5);
  }
});
