// The weather, the tide and the time of day on the fly-around menu (Andy, 2026-12-29). Each can be changed alone and the others stay as they were.
// The weather needs the sea worked out afresh, a few seconds, and the old one carries on meanwhile. The tide moves at once, as it is dragged, over the
// waves there are, and the waves for the new height follow (../sea/tides.js). The time of day only moves the sun.
import { LOWEST } from '../race/when.js';
import { hourAt } from '../sea/tides.js';
import { sunAt } from '../sea/sun.js';
import { HIGHEST_EVER, LOWEST_EVER } from './scenes.js';

export const LOW = LOWEST_EVER.level, HIGH = HIGHEST_EVER.level;
const EDGE = -0.83, DUSK = -2.5; // degrees: the sun's middle as its rim leaves the horizon; and as low as it goes here, as there are no stars, moon or lit windows yet
const two = (n) => String(n).padStart(2, '0');
export const clock = (m) => `${two(Math.floor(m / 60))}:${two(m % 60)}`, minutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

// The day's light in minutes from midnight: first and last, a little before the sun is up and after it is down, and rise and set.
export function light(date) {
  const over = (el) => { const up = []; for (let m = 0; m < 1440; m += 5) if (sunAt(date, clock(m)).elevation >= el) up.push(m); return [up[0], up.at(-1)]; };
  const [first, last] = over(DUSK), [rise, set] = over(EDGE); return { first, last, rise, set };
}

export class Weather {
  // sea; ships(on); find(id): the conditions of a weather on its own day, by daylight
  constructor({ sea, ships, find }) { Object.assign(this, { sea, ships, find, on: false, busy: false, again: false, run: null, due: false, rest: 0 }); }

  // id: which weather, null for one that is on no list. height and time: put so to begin with, or left as they come.
  begin({ id, conditions, height = null, time = null }) {
    this.on = true; this.was = this.sea.conditions; this.id = id; this.base = conditions; this.run = null; this.due = false;
    this.height = height; this.time = time; this.day();
    if (height !== null || time !== null || conditions.name !== this.was.name || Math.abs(conditions.tide.level - this.was.tide.level) > 0.3) this.settle();
  }
  end() { this.on = false; this.run = null; this.ships(true); if (this.sea.conditions !== this.was || this.busy) this.sea.setConditions(this.was).catch((e) => console.error('leaving the weather:', e)); }

  get level() { return this.height ?? this.base.tide.level; }
  get minute() { return minutes(this.want().time); }
  // The time asked for stays through a change of weather, as near as that day's light allows.
  day() { this.light = light(this.base.date); if (this.time) this.time = clock(Math.min(this.light.last, Math.max(this.light.first, minutes(this.time)))); }
  want() {
    const { base, height } = this;
    return { ...base, time: this.time ?? base.time, tide: height === null ? base.tide : { level: height, hour: hourAt(height, LOW, HIGH), range: HIGH - LOW } };
  }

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
