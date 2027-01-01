import test from 'node:test';
import assert from 'node:assert/strict';
import { HIGH, LOW, Weather, clock, light, minutes } from '../src/explore/weather.js';
import { raceDay } from '../src/sea/when.js';
import { CONDITIONS } from '../src/sea/conditions.js';

const find = (id) => raceDay(CONDITIONS[id], { year: 2026, water: false }), tick = () => new Promise((r) => setTimeout(r, 0));
// A sea that takes its time, and says what was asked of it.
function rig() {
  const said = [], sea = { conditions: find('light'), tides: (o) => { said.push(['tides', o.near]); return { set: (y) => { sea.conditions = { ...sea.conditions, tide: { level: y } }; }, ready: () => false }; },
    setTime: (date, time) => { said.push(['time', time]); sea.conditions = { ...sea.conditions, date, time }; }, setConditions: async (c) => { said.push(['sea', c.name, c.time, +c.tide.level.toFixed(2)]); await tick(); sea.conditions = c; } };
  const air = new Weather({ sea, ships: (on) => { sea.berthed = on; }, find }); air.begin({ id: 'light', conditions: find('light') }); return { sea, air, said };
}

test('the light of a day in winter and in summer', () => {
  const w = light('2026-12-21'), s = light('2026-06-21');
  assert.ok(Math.abs(w.rise - minutes('08:20')) <= 15 && Math.abs(w.set - minutes('16:25')) <= 15, `${clock(w.rise)} ${clock(w.set)}`); // Scilly's almanac hours, roughly
  assert.ok(s.set - s.rise > 16 * 60 && s.first === 0 && s.last > 23 * 60 + 50); // and the slider runs on through the night
});

test('weather, tide and time change one at a time, and the others stay', async () => {
  const { sea, air, said } = rig(); assert.equal(said.length, 0); // nothing to work out to begin with
  air.setTide(1.5); air.update(false); assert.equal(sea.conditions.tide.level, 1.5); assert.deepEqual(said, [['tides', 1.5]]); assert.ok(air.working);
  air.setTime(minutes('10:00')); air.update(false); assert.equal(sea.conditions.time, '10:00'); assert.equal(sea.conditions.tide.level, 1.5);
  await air.setWeather('gale'); assert.equal(sea.conditions.name, 'Winter gale'); assert.equal(sea.conditions.time, '10:00'); assert.equal(sea.conditions.tide.level, 1.5); assert.ok(!air.working);
});

test('what is asked for while the sea is being worked out is not lost', async () => {
  const { sea, air } = rig(), job = air.setWeather('gale'); air.setTide(-3); air.setTime(minutes('12:00')); air.setWeather('fog'); await job;
  assert.equal(sea.conditions.name, 'Sea fog'); assert.equal(sea.conditions.tide.level, -3); assert.equal(sea.conditions.time, '12:00');
  air.update(false); assert.equal(sea.berthed, false); // too little water at the quay
});

test('an hour of the night stays through a change of weather, and leaving puts the sea back', async () => {
  const { sea, air } = rig(), was = sea.conditions; await air.setWeather('evening'); air.setTime(minutes('21:30')); await air.setWeather('gale');
  assert.equal(sea.conditions.time, '21:30'); assert.ok(LOW < HIGH);
  air.end(); await tick(); await tick(); assert.equal(sea.conditions, was); assert.equal(sea.berthed, true);
});

test('a day of the year stays through a change of weather, with its own hour by that day\'s light', async () => {
  const { sea, air } = rig(); air.setDay(15); air.update(false); assert.equal(sea.conditions.date, '2026-01-15'); assert.equal(air.yearDay, 15);
  await air.setWeather('evening'); assert.equal(sea.conditions.date, '2026-01-15'); const m = minutes(sea.conditions.time); assert.ok(m > air.light.rise && m <= air.light.set, sea.conditions.time);
  air.setTime(minutes('12:00')); await air.setWeather('gale'); assert.equal(sea.conditions.date, '2026-01-15'); assert.equal(sea.conditions.time, '12:00');
});
