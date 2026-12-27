import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { COURSES, TRAINING, Course, courseById } from '../src/race/courses.js';
import { fromGrid } from '../src/app/grid.js';
import { LEVELS, PacedCrew, fieldWatts, matchUp, CLUB } from '../src/race/field.js';
import { Race } from '../src/race/race.js';
import { createHull } from '../src/sea/hull.js';
import { GIGS } from '../src/boats/gigs/index.js';
import { Heights } from '../src/scilly/heights.js';

const flat = { sample: (x, z, t, o = {}) => Object.assign(o, { y: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0, depth: 20 }) };

test('each course is as long as it is said to be', () => {
  for (const c of COURSES) {
    const nm = new Course(c).length / 1852;
    assert.ok(Math.abs(nm - c.nm) < 0.06, `${c.id}: ${nm.toFixed(2)} nm, said to be ${c.nm}`);
  }
});

test('every course has water under it at low water springs, right across', async () => {
  const map = await Heights.load(async (name) => new Response(await readFile(new URL(`../public/scilly/${name}`, import.meta.url))));
  const LOW = -2.5, NEEDS = 0.5; // m: mean low water springs, and a gig's draught with a little to spare
  for (const def of [...COURSES, TRAINING]) {
    const c = new Course(def);
    for (let s = 0; s <= c.length; s += 8) for (let lane = -0.85; lane <= 0.86; lane += 0.1) {
      const p = c.at(s, lane), h = map.at(p.x, p.z);
      assert.ok(h < LOW - NEEDS, `${def.id} at ${s} m, lane ${lane.toFixed(2)}: seabed at ${h.toFixed(1)} m`);
    }
  }
});

test("halfway down Nut Rock, St Martin's Daymark stands behind Crow Rock", () => {
  // A World Championships cox's own mark (docs/races.md): a check on where the course is laid.
  const c = new Course(courseById('nut-rock')), day = fromGrid(94184, 16098), crow = fromGrid(90982, 13074);
  let best = null;
  for (let s = 0; s < c.length; s += 5) {
    const p = c.at(s), off = Math.abs(Math.atan2(day.x - p.x, day.z - p.z) - Math.atan2(crow.x - p.x, crow.z - p.z));
    if (!best || off < best.off) best = { off, share: s / c.length };
  }
  assert.ok(best.share > 0.45 && best.share < 0.55, `at ${best.share.toFixed(2)}`);
});

test('a point laid on a course is found on it again', () => {
  for (const def of COURSES) {
    const c = new Course(def);
    for (let s = -20; s < c.length + 50; s += 173) {
      const p = c.at(s, 0.5), q = c.project(p.x, p.z, s);
      assert.ok(Math.abs(q.s - s) < 60 && q.off > 0, `${def.id} at ${s}: ${q.s}, ${q.off}`);
    }
  }
});

test('a crew that comes in after the player gets her real time', () => {
  const course = new Course(courseById('nut-rock')), crew = (w, i) => ({ boat: GIGS[0], machine: new PacedCrew(w, i), hull: createHull({ ...GIGS[0].dims, mass: 950 }) });
  const race = new Race({ course, sea: flat, entries: [{ ...crew(230, 1), player: true }, crew(215, 2)] });
  // The player's machine is the app's to run, so run it here.
  race.start();
  const p = race.player;
  for (let t = 0; t < 900 && race.boats.some((b) => b.finish === null); t += 1 / 30) {
    race.update(1 / 30); p.machine.update(1 / 30, course.length - p.s, course.length);
    race.step(1 / 60, t); race.step(1 / 60, t);
  }
  const [a, b] = race.results();
  assert.ok(a.player && !b.estimated && b.time > a.time + 2, `${a.time} then ${b.time}`);
});

test('a fair race gives any rider the boat speed of a club crew at their own race pace', () => {
  for (const steadyWatts of [60, 150, 280]) {
    const { handicap, field } = matchUp({ steadyWatts }, LEVELS[1]);
    assert.ok(Math.abs(steadyWatts * 1.2 * handicap - CLUB) < 1e-9);
    assert.equal(field, CLUB * LEVELS[1].strength);
  }
  assert.equal(matchUp({ steadyWatts: 90 }, LEVELS[0], true).handicap, 1);
});

function run(id, n = 8, level = CLUB) {
  const course = new Course(courseById(id));
  const w = fieldWatts(n, level, 3);
  const race = new Race({ course, sea: flat, entries: w.map((p, i) => ({ boat: { ...GIGS[0], name: `Gig ${i}` }, machine: new PacedCrew(p, i + 1), hull: createHull({ ...GIGS[0].dims, mass: 950 }) })) });
  const seen = [];
  race.start();
  let worst = 0, t = 0;
  for (; t < 1800 && race.boats.some((b) => b.finish === null); t += 1 / 30) {
    race.update(1 / 30);
    for (let k = 0; k < 2; k++) race.step(1 / 60, t);
    for (const b of race.boats) if (b.s > 0 && b.s < course.length) worst = Math.max(worst, Math.abs(b.off) - course.at(b.s).half);
    seen.push(...race.take());
  }
  return { race, seen, worst, w };
}

for (const { id } of COURSES) test(`${id}: eight crews race it, stay in clear water and all finish`, () => {
  const { race, seen, worst, w } = run(id);
  assert.deepEqual(seen.slice(0, 3).map((e) => e.type), ['line', 'set', 'go']);
  assert.ok(race.boats.every((b) => b.finish > 0), 'all home');
  assert.ok(worst < 14, `a gig went ${worst.toFixed(0)} m outside the clear water`);
  const knots = race.boats.map((b) => race.course.length / b.finish * 1.94384);
  assert.ok(Math.min(...knots) > 5 && Math.max(...knots) < 7.6, `speeds ${knots.map((k) => k.toFixed(1))}`);
  const r = race.results();
  assert.ok(r.every((x, i) => i === 0 || x.time >= r[i - 1].time));
  // The strongest crew should be near the front, but a race is a race.
  const best = race.boats[w.indexOf(Math.max(...w))].boat.name;
  assert.ok(r.findIndex((x) => x.name === best) < 3);
});
