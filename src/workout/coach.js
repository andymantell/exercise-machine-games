// The guide's calls during a session: what each block is as it starts, the last ten seconds, and "dig in" or
// "ease off" when the rower has been off the target band for a while. It only talks; nothing it says changes the
// river. say(text, tone) is the game's (on screen, and spoken where the browser can).
//
// For a young rower (sessions.js isYoung) it never tells them to push or ease off: it says what each block is and
// praises time spent in the band, and that's all.
//
// Watts are smoothed over a few seconds first: a rower's power comes a stroke at a time, so one weak stroke is not
// a reason to call. The timings are chosen, not sourced.
const SMOOTH = 3; // s, time constant of the smoothed watts
const GRACE = 8; // s after a block starts before it calls on the target (time to change pace)
const OFF_FOR = 4; // s off the band before a call
const QUIET = 15; // s between calls about the target

const DIG = ['Dig in!', 'Come on, more power!', 'Push, push!'];
const EASE = ['Ease off a little.', 'Steady, save some for later.'];
const GOOD = ['That’s it!', 'Nice, hold that.'];
const PRAISE = ['Great rowing!', 'Lovely and smooth.', 'You’re flying!', 'Brilliant, keep it up.'];
const PRAISE_AFTER = 30; // s in band before a young rower hears praise, and at least this between

export class Coach {
  constructor(say, { young = false } = {}) {
    this.say = say;
    this.young = young;
    this.inBand = 0;
    this.block = null;
    this.smooth = 0;
    this.off = 0;
    this.sinceCall = Infinity;
    this.called = null; // 'low' | 'high' after a call, until back in band
    this.n = 0;
  }

  pick(list) { return list[this.n++ % list.length]; }

  update(dt, w, watts) {
    const b = w.block;
    if (!b || w.done) return;
    this.smooth += (watts - this.smooth) * Math.min(1, dt / SMOOTH);
    this.sinceCall += dt;
    if (b !== this.block) {
      this.block = b;
      this.off = 0; this.called = null; this.warned = false;
      const t = w.target(b);
      const what = b.kind === 'rest' && !t ? 'Rest. Well rowed.'
        : t ? `${b.label}${b.label.toLowerCase() === t.name ? '' : `, ${t.name}`}: ${t.hi ? `${t.lo} to ${t.hi}` : `over ${t.lo}`} watts.` : `${b.label}.`;
      this.say(what, b.kind === 'work' ? 'go' : 'info');
      return;
    }
    const left = w.left();
    if (left?.time != null && b.time >= 30 && left.time <= 10 && !this.warned) {
      this.warned = true;
      this.say(b.kind === 'work' ? 'Ten seconds, finish strong!' : 'Ten seconds.', 'info');
    }
    const t = w.target();
    if (!t || b.elapsed < GRACE) return;
    const state = this.smooth < t.lo ? 'low' : t.hi && this.smooth > t.hi ? 'high' : 'ok';
    if (this.young) {
      this.inBand = state === 'ok' ? this.inBand + dt : 0;
      if (this.inBand >= PRAISE_AFTER && this.sinceCall >= PRAISE_AFTER) { this.say(this.pick(PRAISE), 'good'); this.sinceCall = 0; this.inBand = 0; }
      return;
    }
    if (state === 'ok') {
      this.off = 0;
      if (this.called && this.sinceCall > 3) { this.say(this.pick(GOOD), 'good'); this.called = null; }
      return;
    }
    this.off += dt;
    if (this.off >= OFF_FOR && this.sinceCall >= QUIET) {
      this.say(this.pick(state === 'low' ? DIG : EASE), state);
      this.sinceCall = 0;
      this.called = state;
    }
  }
}
