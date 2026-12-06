// The common data layer between an exercise machine and the game (handover: "one game engine, one driver per
// machine"). The game reads strokes, stroke rate and power from here and never asks which machine it is.
//
// For now the only drivers are the keyboard and the touch screen, standing in for the rower: each press is a
// stroke. The Concept2 PM5 driver (Web Bluetooth) will call stroke() with each stroke's power instead.
export class Machine {
  constructor() {
    this.driveTime = 0.75; // s of a drive
    this.driveStart = -10;
    this.strokeTimes = [];
    this.power = 0; // W, last stroke
    this.auto = false; // rows by itself at autoRate
    this.autoRate = 24;
    this.now = 0;
    // The power that counts as a full stroke on the river. Set from the rider's steady watts, so a child rowing
    // their own steady pace moves the raft as an adult rowing theirs does: the river is the same difficulty for
    // both. A stated game choice, not physics.
    this.reference = 180;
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

  // The oars' push on the raft now, in newtons.
  thrust(peak) {
    const since = this.now - this.driveStart;
    if (since > this.driveTime) return 0;
    // In proportion to the stroke's power (a reference stroke counts in full; capped at 3x one).
    return peak * Math.sin((Math.PI * since) / this.driveTime) * Math.min(3, this.power / this.reference);
  }
}

// Keyboard and touch. steer: -1 left .. +1 right.
export function bindControls(machine, el) {
  const keys = new Set();
  const state = { steer: 0, guide: true, camera: 0, reset: false };
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    keys.add(e.code);
    if (e.code === 'Space') { machine.stroke(); e.preventDefault(); }
    if (e.code === 'KeyA') machine.auto = !machine.auto;
    if (e.code === 'KeyG') state.guide = !state.guide;
    if (e.code === 'KeyC') state.camera = (state.camera + 1) % 3;
    if (e.code === 'KeyR') state.reset = true;
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  const touchSteer = { left: false, right: false };
  const hold = (id, on, off) => {
    const b = el.querySelector(id);
    if (!b) return;
    b.addEventListener('pointerdown', (e) => { on(); b.setPointerCapture(e.pointerId); e.preventDefault(); });
    b.addEventListener('pointerup', off);
    b.addEventListener('pointercancel', off);
  };
  hold('#btn-left', () => (touchSteer.left = true), () => (touchSteer.left = false));
  hold('#btn-right', () => (touchSteer.right = true), () => (touchSteer.right = false));
  hold('#btn-stroke', () => machine.stroke(), () => {});
  el.querySelector('#btn-auto')?.addEventListener('click', () => { machine.auto = !machine.auto; });
  el.querySelector('#btn-guide')?.addEventListener('click', () => { state.guide = !state.guide; });
  el.querySelector('#btn-cam')?.addEventListener('click', () => { state.camera = (state.camera + 1) % 3; });
  el.querySelector('#btn-reset')?.addEventListener('click', () => { state.reset = true; });
  state.update = () => {
    const l = keys.has('ArrowLeft') || touchSteer.left, r = keys.has('ArrowRight') || touchSteer.right;
    state.steer = (r ? 1 : 0) - (l ? 1 : 0);
  };
  return state;
}
