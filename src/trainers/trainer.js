// The trainer-agnostic layer. Every exercise machine is a Trainer: the game listens to it and never asks which
// machine it is. An adapter (one small file in adapters/) turns a machine's own messages into two things:
//
//   'sample'  the machine's latest numbers, normalised (fields below), at whatever rate the machine sends them.
//             Each sample is the whole picture so far: a field the machine reported earlier stays until it changes.
//   'stroke'  { t, power, strokeCount, driveTime? } when a stroke (or, on a cross trainer, a stride) starts.
//
// and 'state' ('connecting' | 'connected' | 'disconnected') as the link comes and goes.
//
// Normalised sample fields. Units are fixed here so no game needs to know a machine's units; a field the machine
// does not report is undefined, never 0.
//   kind          'rower' | 'cross-trainer' | 'bike' | 'ski' | 'heart-rate'
//   t             s, this page's clock (performance.now() / 1000) when the sample arrived
//   power         W, instantaneous (on a rower, the last stroke's average power)
//   avgPower      W, since the session started
//   cadence       per minute, as the machine counts: strokes (rower), steps (cross trainer), revolutions (bike)
//   strokeRate    cycles per minute, the same on every machine: strokes (rower), strides (cross trainer, one
//                 stride is two steps), revolutions (bike). This is what a game shows as "strokes/min".
//   strokeCount   strokes or strides since the session started
//   distance      m since the session started
//   speed         m/s
//   pace          s per 500 m
//   heartRate     beats per minute
//   calories      kcal since the session started
//   elapsed       s since the session started, by the machine's clock
//   resistance    the machine's own resistance level (unitless, machine's scale)
//   strokePhase   'drive' | 'recovery' | 'idle', where the machine can tell
//   driveTime     s, the last drive; recoveryTime s, the last recovery; driveLength m, the last drive's length
//   dragFactor    Concept2's drag factor: the fan's damper setting as the monitor measures it from how fast the
//                 flywheel slows. Air machines from other makers report a fan or resistance level in `resistance`.
//
// Where a machine's power comes from, as the class's static powerSource (read it as trainer.powerSource):
//   'measured'    the machine works power out from the flywheel itself, so the fan or damper setting is already in
//                 it (Concept2's monitors).
//   'machine'     the machine reports power, but how it gets it is not known: some measure, some look it up from
//                 the level and the stroke rate. The default, and what FTMS machines are until one is known.
//   'simulated'   no machine; a test or a stand-in.
// A machine that reports no power at all is told apart by its samples (power undefined): the game estimates.
//
// Bluetooth adapters also emit 'raw' { characteristic, bytes } for every message, for working out a new machine.
import { Emitter } from './emitter.js';

export const now = () => (globalThis.performance ? performance.now() : Date.now()) / 1000;

export class Trainer extends Emitter {
  // Override in each adapter.
  static id = 'trainer';
  static label = 'Trainer';
  static kind = undefined;
  static powerSource = 'machine';

  constructor({ clock = now } = {}) {
    super();
    this.clock = clock;
    this.state = 'idle';
    this.latest = { kind: this.constructor.kind };
    this.name = this.constructor.label;
    this._lastCount = undefined;
  }

  get kind() { return this.latest.kind; }
  get powerSource() { return this.constructor.powerSource; }

  async connect() { throw new Error(`${this.constructor.name} does not implement connect()`); }
  async disconnect() { this.setState('disconnected'); }

  setState(state) {
    if (state === this.state) return;
    this.state = state;
    this.emit('state', state);
  }

  // Merge new fields into the latest sample and emit it. Undefined fields are left as they were.
  publish(fields) {
    for (const [k, v] of Object.entries(fields)) if (v !== undefined) this.latest[k] = v;
    this.latest.t = this.clock();
    this.emit('sample', { ...this.latest });
  }

  // A stroke starts. power defaults to the latest power the machine reported.
  strokeStarted(extra = {}) {
    const s = { t: this.clock(), power: this.latest.power, strokeCount: this.latest.strokeCount, ...extra };
    this.emit('stroke', s);
    return s;
  }

  // For machines that report a running stroke (or stride) count but not the moment a stroke starts: emits one
  // stroke per new count. The first count seen is the baseline (a session may already be under way).
  // `already` is how many of the new strokes were already announced by a faster signal.
  countStrokes(count, already = 0) {
    if (count === undefined) return 0;
    if (this._lastCount === undefined || count < this._lastCount) { this._lastCount = count; return 0; }
    const n = count - this._lastCount - already;
    this._lastCount = count;
    for (let i = 0; i < n; i++) this.strokeStarted({ strokeCount: count - n + 1 + i });
    return Math.max(0, n);
  }
}

// Strokes from a rate alone (a machine that reports steps per minute and nothing per stride): a phase that runs
// at strokeRate / 60 turns a second, one stroke each time it wraps. advance(t) is called from a timer.
export class CadenceStrokes {
  constructor(trainer, rate = (s) => s.strokeRate) {
    this.trainer = trainer;
    this.rate = rate;
    this.phase = 0;
    this.running = false;
    this.lastT = undefined;
  }
  advance(t = this.trainer.clock()) {
    const c = this.rate(this.trainer.latest);
    if (this.lastT === undefined || !(c > 0)) { this.lastT = t; this.phase = 0; this.running = false; return; }
    this.phase += ((t - this.lastT) * c) / 60;
    this.lastT = t;
    // The first stroke fires as the cadence appears, not one period later.
    if (!this.running) { this.running = true; this.phase = 0; this.trainer.strokeStarted(); }
    while (this.phase >= 1) { this.phase -= 1; this.trainer.strokeStarted(); }
  }
}
