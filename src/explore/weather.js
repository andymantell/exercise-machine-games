// The weather, the tide and the time of day on the fly-around menu (Andy, 2026-12-29). Each can be changed alone and the others stay as they were.
// The weather needs the sea worked out afresh, a few seconds, and the old one carries on meanwhile. The tide moves at once, as it is dragged, over the
// waves there are, and the waves for the new height follow (../sea/tides.js). The time of day and of the year only move the sun, and the plants go by the year (../scenery/season.js).
import { LOWEST } from '../sea/when.js';
import { hourAt } from '../sea/tides.js';
import { sunAt } from '../sea/sun.js';
import { dateOf, dayOf } from '../scenery/season.js';
import { HIGHEST_EVER, LOWEST_EVER } from './scenes.js';

export const LOW = LOWEST_EVER.level, HIGH = HIGHEST_EVER.level;
const EDGE = -0.83; // degrees: the sun's middle as its rim leaves the horizon
const two = (n) => String(n).padStart(2, '0');
export const clock = (m) => `${two(Math.floor(m / 60))}:${two(m % 60)}`, minutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

// What the slider runs over, in minutes from midnight: the whole of a day and its night; and when the sun rises and sets.
export function light(date) {
  const up = []; for (let m = 0; m < 1440; m += 5) if (sunAt(date, clock(m)).elevation >= EDGE) up.push(m);
  return { first: 0, last: 1435, rise: up[0], set: up.at(-1) };
}

export class Weather {
  // sea; ships(on); find(id): the conditions of a weather on its own day, by daylight
  constructor({ sea, ships, find }) { Object.assign(this, { sea, ships, find, on: false, busy: false, again: false, run: null, due: false, rest: 0 }); }

  // id: which weather, null for one that is on no list. height, time and date: put so to begin with, or left as they come.
  begin({ id, conditions, height = null, time = null, date = null }) {
    this.on = true; this.was = this.sea.conditions; this.id = id; this.base = conditions; this.run = null; this.due = false;
    this.height = height; this.time = time; this.date = date; this.day();
    if (height !== null || time !== null || (date && date !== this.was.date) || conditions.name !== this.was.name || Math.abs(conditions.tide.level - this.was.tide.level) > 0.3) this.settle();
  }
  end() { this.on = false; this.run = null; this.ships(true); if (this.sea.conditions !== this.was || this.busy) this.sea.setConditions(this.was).catch((e) => console.error('leaving the weather:', e)); }

  get level() { return this.height ?? this.base.tide.level; }
  get minute() { return minutes(this.want().time); }
  // The time asked for stays through a change of weather.
  day() { this.light = light(this.date ?? this.base.date); if (this.time) this.time = clock(Math.min(this.light.last, Math.max(this.light.first, minutes(this.time)))); }
  want() {
    const { base, height, date } = this;
    return { ...base, date: date ?? base.date, time: this.time ?? this.hour(), tide: height === null ? base.tide : { level: height, hour: hourAt(height, LOW, HIGH), range: HIGH - LOW } };
  }

  // The weather's own hour; on another day than its own, as far between sunrise and sunset as it was.
  hour() {
    const { base, date } = this; if (!date || date === base.date) return base.time;
    const a = light(base.date), b = this.light, t = (minutes(base.time) - a.rise) / (a.set - a.rise); return t < 0 || t > 1 ? base.time : clock(Math.round((b.rise + t * (b.set - b.rise)) / 5) * 5);
  }
  get yearDay() { return dayOf(this.date ?? this.base.date); }

  // The sea as wanted, worked out in full. What is asked for meanwhile is done after. Resolves when there is no more to do.
  settle() {
    if (this.busy) { this.again = true; return this.job; }
    this.busy = true; this.run = null;
    return (this.job = (async () => {
      try { do { this.again = this.due = false; await this.sea.setConditions(this.want()); } while (this.again && this.on); }
      catch (e) { console.error('changing the weather:', e); } finally { this.busy = false; }
    })());
  }
  setWeather(id) { this.id = id; this.base = this.find(id); this.day(); return this.settle(); }
  setTide(level) { this.height = level; if (this.busy) this.again = true; else this.run ??= this.sea.tides({ low: LOW, high: HIGH, near: level }); }
  setTime(m) { this.time = clock(m); if (this.busy) this.again = true; else this.due = true; }

  // n: 1 to 365. The day stays through a change of weather, as the hour does.
  setDay(n) { this.date = `${this.base.date.slice(0, 4)}-${dateOf(n)}`; this.day(); if (this.busy) this.again = true; else this.due = true; }

  // Every frame. held: a scene has the tide.
  update(held) {
    if (!held) { this.ships(this.level >= LOWEST); if (!this.busy) this.run?.set(this.level); } // lower than that there is too little water at the quay
    const now = performance.now();
    if (!this.due || this.busy || now < this.rest) return;
    this.due = false; const { date, time } = this.want(); this.sea.setTime(date, time);
    const t = performance.now(); this.rest = t + (t - now) * 2; // painting a sky can take a slow machine a while: it gets twice that to draw in between
  }
  get working() { return this.busy || (!!this.run && !this.run.ready(this.level)); }
}
