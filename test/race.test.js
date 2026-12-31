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
import { fleetIn, resolve, trainingIn } from '../src/race/ui.js';
import { LOWEST, conditionsFor, raceDay } from '../src/race/when.js';
import { CONDITIONS } from '../src/sea/conditions.js';
import { sunAt } from '../src/sea/sun.js';

const flat = { sample: (x, z, t, o = {}) => Object.assign(o, { y: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0, depth: 20 }) };

test('each course is as long as it is said to be', () => {
  for (const c of COURSES) {
    const nm = new Course(c).length / 1852;
    assert.ok(Math.abs(nm - c.nm) < 0.06, `${c.id}: ${nm.toFixed(2)} nm, said to be ${c.nm}`);
  }
});

test('every course has water under it at the lowest tide raced on, right across', async () => {
  const map = await Heights.load(async (name) => new Response(await readFile(new URL(`../public/scilly/${name}`, import.meta.url))));
  const NEEDS = 0.5; // m: a gig's draught with a little to spare
  for (const def of [...COURSES, TRAINING]) {
    const c = new Course(def), once = def === TRAINING ? c.length / 6 : c.length;
    for (let from = 0; from <= once; from += 300) {
      const mid = c.at(from + 150);
      for (let k = 0; k < 4; k++) await map.want(mid.x, mid.z, 450); // the 2 m map: the 8 m one can miss a rock
      for (let s = from; s < Math.min(once, from + 300); s += 4) for (let lane = -0.85; lane <= 0.86; lane += 0.05) {
        const p = c.at(s, lane), h = map.at(p.x, p.z);
        assert.ok(h <= LOWEST - NEEDS, `${def.id} at ${s} m, lane ${lane.toFixed(2)}: seabed at ${h.toFixed(2)} m`);
      }
    }
  }
});

test('a race is set by its day and hour, in daylight and with water enough', () => {
  const evening = raceDay(CONDITIONS.evening, { year: 1983 });
  assert.equal(evening.date, '1983-06-17'); // a Friday, as in 2026
  assert.notEqual(evening.tide.level, CONDITIONS.evening.tide.level);
  const ask = (date, time) => raceDay(CONDITIONS.light, { year: 2026, date, time });
  assert.equal(ask('05-02', '16:00').waited, null);
  // 21 March 2026: low water 0.5 m above chart datum at 12:29.
  const low = ask('03-21', '12:30');
  assert.ok(low.tide.level >= LOWEST && low.waited.asked === '12:30' && !low.waited.dark && low.time > '12:30');
  assert.ok(ask('03-21', '03:00').waited.dark);
  assert.ok(ask('12-21', '23:50').time < '16:30');
  assert.equal(raceDay(CONDITIONS.light, { year: 2025, date: '02-29' }).date, '2025-02-28');
  assert.equal(raceDay(CONDITIONS.champs2024sun, { year: 1970, date: '01-01', time: '10:00' }), CONDITIONS.champs2024sun);
  for (const c of Object.values(CONDITIONS)) assert.ok(c.tide.level >= LOWEST, c.name);
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= 28; d += 3) for (const t of ['06:00', '11:00', '14:00', '21:00']) {
    const r = ask(`${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, t);
    assert.ok(r.tide.level >= LOWEST && sunAt(r.date, r.time).elevation >= 3, `${r.date} ${r.time}`);
  }
});

test("the tide is St Mary's own as you play, unless one is forced", () => {
  const go = (tide, now, sea = CONDITIONS.light) => conditionsFor(sea, { year: 1983, tide, now: now && new Date(now) });
  // tidetimes.org.uk: high water 14:43 BST on 4 May 2024 (test/marks.test.js has the table).
  const top = go('now', '2024-05-04T13:43:00Z'), ebb = go('now', '2024-05-04T16:43:00Z');
  assert.ok(top.tide.level > 1.3 && Math.abs(top.tide.hour) < 0.3 && ebb.tide.level < top.tide.level - 1.5 && ebb.tide.hour > 2.7);
  assert.equal(top.date, '1983-04-30'); // the sun and weather keep the race's day
  // 21 March 2026, 0.5 m over chart datum at 12:29: too low to race, so held.
  assert.equal(go('now', '2026-03-21T12:29:00Z').tide.level, LOWEST);
  const [low, mid, high] = ['low', 'mid', 'high'].map((t) => go(t).tide.level);
  assert.ok(low < mid && mid < high && low === LOWEST);
  assert.equal(go('high', null, CONDITIONS.champs2024sat).tide.level, high);
  assert.equal(go('day', null, CONDITIONS.champs2024sat).tide.level, CONDITIONS.champs2024sat.tide.level);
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

test('the race year changes the gigs, and neither the day, the tide nor the sun', () => {
  const at = (year, more) => resolve({ course: 'nut-rock', year, gig: 'dolphin', level: 'fair', others: 5, sea: 'light', tide: 'day', ...more }), old = at(1970), now = at(2020);
  assert.notDeepEqual(old.fleet.map((b) => b.id), now.fleet.map((b) => b.id));
  assert.deepEqual(old.sea, now.sea); assert.equal(old.sea.date.slice(0, 4), `${new Date().getFullYear()}`);
  assert.equal(at(2020, { date: '1983-08-05' }).sea.date, '1983-08-05');
  assert.equal(at(1970, { date: '08-05' }).sea.date, `${new Date().getFullYear()}-08-05`);
});

test('the menu can put out any Scillonian, and else today\'s', () => {
  assert.equal(resolve({ course: 'nut-rock', year: 1970, sea: 'light' }).ship, 'today');
  assert.equal(resolve({ course: 'nut-rock', year: 2020, sea: 'light', ship: 'scillonian-i' }).ship, 'scillonian-i');
});

test('training gigs are yours to choose but never race against you', () => {
  const names = trainingIn(2026).map((b) => b.name); assert.deepEqual(names, ['Tearaway', 'Trenya']);
  for (const b of trainingIn(2026)) { assert.equal(b.island, "St Mary's"); assert.ok(!fleetIn(2026).includes(b)); }
});
