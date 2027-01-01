// The sounds themselves: fetched when first wanted, and played from places in the world to an ear that moves. docs/sound.md.
//   loop(name)               a sound that goes on: { set(gain, { pan, rate, bright }) }
//   shot(name, place, ...)   one of the sounds in a file, once, from a place
import { LOOPS, SHOTS } from './made.gen.js';

export const AIR = 340; // m/s, how fast sound goes
const base = import.meta.env?.BASE_URL ?? './', MOST = 26; // shots at once; the faintest gives way
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// What an ear makes of a sound `reach` m strong (how far off it is half as loud as close to) at a distance: how loud, and above what pitch the air has taken it, Hz.
export function heard(distance, reach) { return { gain: reach / (reach + distance), bright: 17000 / (1 + distance / 220) }; }
// How much faster or slower it comes: toward, m/s, the speed at which the two draw together.
export const doppler = (toward) => AIR / (AIR - clamp(toward, -150, 150));

export class Mixer {
  constructor(context) {
    this.context = context; this.kept = new Map(); this.loops = new Map(); this.shots = []; this.ear = { x: 0, y: 0, z: 0, rx: 1, rz: 0 };
    this.out = context.createGain(); this.out.gain.value = 0;
    const hold = context.createDynamicsCompressor(); Object.assign(hold.threshold, { value: -10 }); Object.assign(hold.ratio, { value: 8 }); Object.assign(hold.attack, { value: 0.004 }); Object.assign(hold.release, { value: 0.3 }); // a gale close to is loud without being broken up
    const down = context.createGain(); down.gain.value = 0.8; this.out.connect(hold).connect(down).connect(context.destination); // a browser's compressor makes up for what it takes off
  }

  // The sound of that name, or null while it is on its way.
  file(name) {
    let k = this.kept.get(name);
    if (!k) {
      this.kept.set(name, k = { sound: null });
      k.coming = fetch(`${base}sound/${name}.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => this.context.decodeAudioData(b)).then((s) => { k.sound = s; }, (e) => console.warn(`sound ${name}:`, e.message));
    }
    return k.sound;
  }

  // Hiss that never repeats within half a minute's hearing, lower notes stronger: the stuff of wind.
  hiss() {
    if (this.noise) return this.noise; const { context } = this, n = Math.round(context.sampleRate * 7), b = this.noise = context.createBuffer(2, n, context.sampleRate), over = Math.round(context.sampleRate * 0.5);
    for (let c = 0; c < 2; c++) { const d = new Float32Array(n + over), o = b.getChannelData(c); let p = 0, q = 0, r = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; p = 0.997 * p + 0.03 * w; q = 0.96 * q + 0.06 * w; r = 0.7 * r + 0.1 * w; d[i] = (p + q + r + w * 0.03) * 0.8; }
      for (let i = 0; i < n; i++) { const f = i / over; o[i] = i < over ? d[i] * Math.sqrt(f) + d[n + i] * Math.sqrt(1 - f) : d[i]; } } // the end runs over into the beginning
    return b;
  }

  chain(type = 'lowpass') {
    const c = this.context, filter = c.createBiquadFilter(), gain = c.createGain(), pan = c.createStereoPanner(); filter.type = type; filter.Q.value = type === 'lowpass' ? 0.3 : 0.7; gain.gain.value = 0;
    filter.connect(gain).connect(pan).connect(this.out); return { filter, gain, pan };
  }

  // key: a name of its own, for when one sound goes on in several places. name 'hiss' is the noise above.
  // Nothing is fetched or played until it is to be heard, and what has been silent for some seconds stops.
  loop(name, key = name, type = 'lowpass') {
    let l = this.loops.get(key); if (l) return l;
    l = { name, heard: 0, source: null, last: 0, set: (gain, { pan = 0, rate = 1, bright = 18000, slow = 0.25 } = {}) => {
      const now = this.context.currentTime; if (gain > 0.0008) l.last = now; else gain = 0;
      if (!l.source) {
        if (!gain) return; const sound = name === 'hiss' ? this.hiss() : this.file(name); if (!sound) return;
        const s = l.source = this.context.createBufferSource(); Object.assign(l, this.chain(type)); s.buffer = sound; s.loop = true; if (LOOPS[name]) { [s.loopStart] = LOOPS[name]; s.loopEnd = LOOPS[name][0] + LOOPS[name][1]; }
        s.playbackRate.value = rate; l.filter.frequency.value = bright; l.pan.pan.value = clamp(pan, -1, 1); s.connect(l.filter); s.start(now, s.loopStart + Math.random() * ((s.loopEnd || sound.duration) - s.loopStart));
      } else if (!gain && now - l.last > 4) { l.source.stop(); l.pan.disconnect(); l.source = null; l.heard = 0; return; }
      l.heard = gain; l.gain.gain.setTargetAtTime(gain, now, slow); l.pan.pan.setTargetAtTime(clamp(pan, -1, 1), now, 0.12); l.filter.frequency.setTargetAtTime(clamp(bright, 40, 20000), now, slow); l.source.playbackRate.setTargetAtTime(rate, now, 0.12);
    } };
    this.loops.set(key, l); return l;
  }

  // Where a place is from the ear: how far, and how far to the right, -1 to 1.
  from(x, y, z) { const { ear } = this, dx = x - ear.x, dy = y - ear.y, dz = z - ear.z, d = Math.hypot(dx, dy, dz); return { d, pan: ((dx * ear.rx + dz * ear.rz) / (d + 2.5)) * 0.85 }; }

  // place: { x, y, z }, which may move. gain: how loud close to. reach: m. after: s from now. most: how many of this name at once. late: whether it takes its time over the distance, as a thing far off is seen before it is heard.
  // skip: s of its beginning to leave out. which: one of the sounds in the file, or any. Returns the shot, or null where it is too faint or not here yet.
  shot(name, place, { gain = 1, reach = 20, rate = 1, after = 0, skip = 0, late = true, which = null, least = 0.004, most = MOST } = {}) {
    const { d, pan } = this.from(place.x, place.y, place.z), h = heard(d, reach), loud = gain * h.gain; if (loud < least) return null;
    const sound = this.file(name); if (!sound) return null;
    const own = this.shots.filter((s) => s.name === name && !s.going), full = own.length >= most ? own : this.shots.length >= MOST ? this.shots.filter((s) => !s.going) : null;
    if (full?.length) { const faint = full.reduce((a, b) => (b.loud < a.loud ? b : a)); if (faint.loud > loud) return null; this.stop(faint); }
    const cues = SHOTS[name], [from, whole] = cues[which ?? Math.floor(Math.random() * cues.length)], cut = Math.max(0, Math.min(whole - 0.5, skip)), at = from + cut, long = whole - cut, now = this.context.currentTime, start = now + Math.max(0, after) + (late ? d / AIR : 0);
    const s = this.context.createBufferSource(), c = this.chain(), shot = { name, place, source: s, ...c, full: gain, reach, loud, ends: start + long / rate + 0.1 };
    s.buffer = sound; s.playbackRate.value = rate; c.gain.gain.value = cut ? 0 : loud; if (cut) c.gain.gain.setTargetAtTime(loud, start, 0.04); c.filter.frequency.value = h.bright; c.pan.pan.value = pan; s.connect(c.filter); s.start(start, at, long); this.shots.push(shot); return shot;
  }

  stop(s) { const now = this.context.currentTime; s.going = true; s.gain.gain.setTargetAtTime(0, now, 0.05); s.source.stop(now + 0.3); s.ends = now + 0.3; }

  // ear: { x, y, z, rx, rz }, the last two the way its right side points.
  update(ear) {
    Object.assign(this.ear, ear); const now = this.context.currentTime;
    this.shots = this.shots.filter((s) => { if (now > s.ends) { s.pan.disconnect(); return false; } if (s.going) return true; const { d, pan } = this.from(s.place.x, s.place.y, s.place.z), h = heard(d, s.reach); s.loud = s.full * h.gain; s.gain.gain.setTargetAtTime(s.loud, now, 0.06); s.filter.frequency.setTargetAtTime(h.bright, now, 0.1); s.pan.pan.setTargetAtTime(pan, now, 0.06); return true; });
  }
}
