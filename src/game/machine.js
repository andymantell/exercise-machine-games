// The common data layer between an exercise machine and the game (handover: "one game engine, one driver per
// machine"). The game reads strokes, stroke rate and power from here and never asks which machine it is.
//
// A connected machine calls stroke() with each stroke's power (src/trainers/). The keyboard and the touch screen
// stand in for one: each press is a stroke.
export class Machine {
  constructor() {
    this.driveTime = 0.75; // s of a drive
    this.driveStart = -10;
    this.strokeTimes = [];
    this.power = 0; // W, last stroke
    this.auto = false; // rows by itself at autoRate
    this.autoRate = 24;
    this.now = 0;
    // What the rider's watts are worth in the boat: effort = power x handicap. 1 is true watts. The race sets it so
    // a child rowing their own steady pace can race adults rowing theirs. A stated game choice, not physics.
    this.handicap = 1;
  }

  // A stroke starts, with its power in watts (a firm stroke on a rower is about 150 to 250 W).
  stroke(watts = 180) {
    if (this.now - this.driveStart < this.driveTime * 0.8) return;
    this.driveStart = this.now;
    this.power = watts;
    this.strokeTimes.push(this.now);
    while (this.strokeTimes.length > 6) this.strokeTimes.shift();
  }

  update(dt) {
    this.now += dt;
    if (this.auto && this.now - this.driveStart >= 60 / this.autoRate) this.stroke(this.autoWatts ?? 180);
  }

  get strokeRate() {
    const t = this.strokeTimes;
    if (t.length < 2 || this.now - t[t.length - 1] > 6) return 0;
    return Math.round(60 / ((t[t.length - 1] - t[0]) / (t.length - 1)));
  }

  // Where in the stroke cycle we are: 0..0.4 the drive, then the recovery; rowing false when idle.
  get phase() {
    const since = this.now - this.driveStart;
    const cycle = this.strokeRate ? 60 / this.strokeRate : 2.5;
    if (since > cycle * 1.3) return { phase: 0, rowing: false };
    if (since < this.driveTime) return { phase: (since / this.driveTime) * 0.4, rowing: true };
    return { phase: Math.min(0.999, 0.4 + ((since - this.driveTime) / Math.max(0.5, cycle - this.driveTime)) * 0.6), rowing: true };
  }

  // The last stroke's power as the boat feels it, in watts.
  get effort() { return this.power * this.handicap; }
}

// Keyboard and touch. The cox steers; the arrow keys override (steer: -1 port .. +1 starboard), for testing.
export function bindControls(machine, el) {
  const keys = new Set();
  const state = { steer: 0, camera: 0, off: () => false }; // off(): the keys are something else's (src/debug/)
  const typing = (e) => e.target.matches?.('textarea, select, input:not([type=range], [type=checkbox])');
  window.addEventListener('keydown', (e) => {
    if (e.repeat || typing(e) || state.off()) return;
    keys.add(e.code);
    if (e.code === 'Space') { machine.stroke(); e.preventDefault(); }
    if (e.code === 'KeyA') machine.auto = !machine.auto;
    if (e.code === 'KeyV') state.camera++;
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  el.querySelector('#btn-stroke')?.addEventListener('pointerdown', (e) => { machine.stroke(); e.preventDefault(); });
  el.querySelector('#btn-auto')?.addEventListener('click', () => { machine.auto = !machine.auto; });
  el.querySelector('#btn-cam')?.addEventListener('click', () => { state.camera++; });
  state.update = () => {
    state.steer = (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0);
  };
  return state;
}
