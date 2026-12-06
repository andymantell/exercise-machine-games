// What the session was rowed on: the machine, its fan or resistance setting, and where its watts came from.
//
// The session's targets are watts, so they hold whatever the damper is set to. On a Concept2 the monitor measures
// the flywheel's slowing every stroke (the drag factor) and works power out from it, so the damper is already in
// the watts: it changes how a stroke feels, not how much work the watts say was done
// (https://concept2.co.uk/node/108). Other machines may only look watts up from their level and the stroke rate,
// so the log says which kind of watts a session was rowed on. Setting numbers are only comparable on the same
// machine.

const range = () => ({ sum: 0, n: 0, min: Infinity, max: -Infinity });
const add = (r, v) => { r.sum += v; r.n++; r.min = Math.min(r.min, v); r.max = Math.max(r.max, v); };
const mean = (r) => (r.n ? r.sum / r.n : undefined);

const POWER = {
  measured: 'Watts measured by the monitor from the flywheel, so the damper setting is already in them.',
  machine: 'Watts as the machine reports them. Whether it measures them or looks them up from its level is not known.',
  estimated: 'This machine reports no power, so watts are the game’s estimate from your stroke rate.',
  simulated: 'Watts from a simulated rower.',
  none: 'No machine connected: watts are the game’s own.',
};

export class MachineLog {
  constructor() { this.use(null); }

  // The machine now driving the game (a Trainer), or null for none.
  use(trainer) {
    this.name = trainer?.name ?? null;
    this.source = trainer ? trainer.powerSource ?? 'machine' : 'none';
    this.drag = range();
    this.level = range();
    this.sawPower = false;
    this.latest = {};
  }

  // A trainer sample (normalised fields, src/trainers/trainer.js).
  sample(s) {
    this.latest = s;
    if (s.power > 0) this.sawPower = true;
    if (s.dragFactor > 0) add(this.drag, s.dragFactor);
    if (s.resistance !== undefined) add(this.level, s.resistance);
  }

  // Where the watts came from: a key of POWER.
  get power() {
    if (this.source === 'none' || this.source === 'simulated') return this.source;
    return this.sawPower ? this.source : 'estimated';
  }

  // Short text for the session panel: the setting right now, or ''.
  now() {
    const { dragFactor, resistance } = this.latest;
    if (dragFactor > 0) return `Drag factor ${dragFactor}`;
    if (resistance !== undefined) return `Level ${+resistance.toFixed(1)}`;
    return '';
  }

  // For the summary: { machine, setting, power } as sentences, setting '' when the machine reported none.
  describe() {
    const span = (r, f) => {
      const lo = f(r.min), hi = f(r.max), m = f(mean(r));
      return lo === hi ? `${m}` : `${m} (${lo}–${hi})`;
    };
    const setting = this.drag.n ? `Drag factor ${span(this.drag, Math.round)}.`
      : this.level.n ? `Level ${span(this.level, (v) => +v.toFixed(1))}.` : '';
    return { machine: this.name ?? '', setting, power: POWER[this.power] };
  }
}
