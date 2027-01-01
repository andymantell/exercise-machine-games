// What the islands sound like: the sea on each bit of shore as it is drawn there, wind, rigging, engines, and the calls of birds and beasts. How it works and what is judged: docs/sound.md.
//   createSound({ env, query }) -> ctx.sound
//   call(name, x, y, z, loudness = 1)             a bird or beast gives voice there, once. Names: CALLS below
//   engine(id, kind, x, y, z, effort)             an engine is running there. Say so every frame: it fades out when nobody does. Kinds: ENGINES below. effort: 0 ticking over to 1 flat out
//   add(key)                                      a place for a part of the game to put a sound of its own: null until there is sound, then { context, out }
//   begin({ sea, geography, scenery, hulls })     once all that stands. hulls(): the boats with engines, [id, kind, hull]
//   update(dt, camera, time)                      once a frame
// A browser lets nothing sound until the page is touched, so it starts with the first tap or key; the button turns it off and on, which is remembered.
import { groundTextures, KINDS } from '../scenery/ground.js';
import { Mixer, doppler, heard } from './mix.js';
import { SHOTS } from './made.gen.js';
import { WAYS, edge, nextWave, pick, shoreNoise, voiceOf } from './shore.js';

const STORE = 'scilly.sound', R = Math.random, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const WAVES = 6, CLOSE = 140; // pieces of shore whose waves are heard one by one, and within how many metres
const MASTS = { sloop: 11, ketch: 13, daysailer: 7 }; // m up that their halyards knock, about
const GUGH = { x: -1100, z: 1500, reach: 260 }; // the gulls' nests there; the recording is of them

// reach: m at which it is half as loud as close to. gain: close to. wide: how much its pitch differs from one to the next.
export const CALLS = {
  herring: { reach: 45, gain: 0.5, wide: 0.07 }, lesser: { reach: 40, gain: 0.5, wide: 0.06 }, blackback: { reach: 55, gain: 0.55, wide: 0.05 }, oystercatcher: { reach: 45, gain: 0.42, wide: 0.05 }, turnstone: { reach: 18, gain: 0.35, wide: 0.05 },
  cow: { reach: 50, gain: 0.5, wide: 0.1 }, horse: { reach: 45, gain: 0.45, wide: 0.06 }, seal: { reach: 40, gain: 0.5, wide: 0.1 },
};
CALLS.gull = { ...CALLS.herring, file: 'herring' };
// rate: how fast the recording is played ticking over and flat out.
export const ENGINES = {
  launch: { reach: 16, gain: 0.55, rate: [0.9, 1.75] }, fishing: { reach: 18, gain: 0.55, rate: [0.8, 1.35] }, outboard: { reach: 20, gain: 0.45, rate: [0.7, 1.5] }, ship: { reach: 45, gain: 0.6, rate: [0.72, 1] },
  islander: { reach: 110, gain: 0.75, rate: [0.6, 1.1] }, twinotter: { reach: 120, gain: 0.8, rate: [0.65, 1.1] }, helicopter: { reach: 130, gain: 0.8, rate: [0.92, 1.02] },
};
const silent = { call() {}, engine() {}, add: () => null, begin() {}, update() {} };

export function createSound({ env, query }) {
  if (query?.has('shot') || query?.has('bench') || !(globalThis.AudioContext ?? globalThis.webkitAudioContext)) return silent; // pictures and timings have no ears
  return new Sound(env);
}

export class Sound {
  constructor(env) {
    this.env = env; this.mixer = null; this.world = null; this.found = new Array(WAYS).fill(null); this.turn = 0; this.waves = []; this.engines = new Map(); this.noise = {}; this.owed = 0; this.taps = new Map(); this.kindAt = null; this.was = null;
    try { this.on = localStorage.getItem(STORE) !== 'off'; } catch { this.on = true; }
    this.button(); const wake = () => this.wake(); this.wakes = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
    for (const t of this.wakes) window.addEventListener(t, this.woken = wake, { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => this.sleep());
  }

  button() {
    const b = this.b = document.body.appendChild(Object.assign(document.createElement('button'), { id: 'btn-sound', type: 'button' }));
    b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5v5h4l5 4.5V5L7 9.5z" fill="currentColor"/><g class="yes"><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18.3 6.2a8.2 8.2 0 0 1 0 11.6"/></g><path class="no" d="m16 9.5 5 5m0-5-5 5"/></svg>';
    b.addEventListener('click', (e) => { this.turnOn(!this.on); if (e.detail) b.blur(); }); this.mark(); // or Space would work the button and not the flying
  }
  mark() { const t = this.on ? 'Sound is on. Turn it off' : 'Sound is off. Turn it on'; this.b.title = t; this.b.setAttribute('aria-label', 'Sound'); this.b.setAttribute('aria-pressed', this.on); }
  turnOn(on) { this.on = on; try { localStorage.setItem(STORE, on ? 'on' : 'off'); } catch { /* private mode */ } this.mark(); this.wake(); this.sleep(); }

  // From a tap or a key, as nothing may sound before one.
  wake() {
    if (!this.on) return;
    if (!this.mixer) this.use(new (globalThis.AudioContext ?? globalThis.webkitAudioContext)({ latencyHint: 'playback' }));
    const c = this.mixer.context; if (c.state === 'running') return;
    c.resume().then(() => { if (c.state === 'running') for (const t of this.wakes) window.removeEventListener(t, this.woken, { capture: true }); this.sleep(); }, () => {});
  }
  // Silent, and no work done, while it is off or the page is out of sight.
  sleep() {
    const m = this.mixer; if (!m) return; const on = this.on && !document.hidden, c = m.context; clearTimeout(this.later);
    m.out.gain.setTargetAtTime(on ? 1 : 0, c.currentTime, on ? 0.4 : 0.05);
    if (on) { if (c.state !== 'running') c.resume().catch(() => {}); } else this.later = setTimeout(() => c.suspend().catch(() => {}), 300);
  }
  // context: one of the browser's, or a tool's that writes down what would be heard, which stands still while it is asked (always; tools/sound/listen.cjs).
  use(context, always = false) { this.always = always; this.mixer = new Mixer(context); this.mixer.out.gain.setTargetAtTime(1, context.currentTime, 0.5); for (const n of ['lap', 'sand', 'rock', 'slap', 'surf', 'roar']) this.mixer.file(n); }

  add() { return this.mixer && { context: this.mixer.context, out: this.mixer.out }; }
  get going() { return !!this.mixer && this.on && (this.always || this.mixer.context.state !== 'suspended'); }

  begin(world) {
    this.world = world; groundTextures().then((g) => { this.kindAt = g.kindAt; }, () => {});
    world.sea.spray.heard = (q, high) => this.burst(q, high); // a sea bursting on a rock (../sea/spray.js)
  }

  call(name, x, y, z, loudness = 1) {
    const c = CALLS[name]; if (!c || !this.going) return; const file = c.file ?? name;
    this.mixer.shot(file, { x, y, z }, { most: 4, reach: c.reach, gain: c.gain * clamp(loudness, 0, 2), rate: 1 + (R() - 0.5) * 2 * c.wide });
  }

  engine(id, kind, x, y, z, effort = 0.5) {
    if (!ENGINES[kind] || !this.going) return; let e = this.engines.get(id); if (!e || e.kind !== kind) this.engines.set(id, e = { kind, d: NaN, toward: 0, effort: NaN });
    Object.assign(e, { x, y, z, want: clamp(effort, 0, 1), said: true });
  }

  burst(q, high) {
    if (!this.going) return; const big = clamp(high / 14, 0.08, 1.6), which = Math.floor(R() * SHOTS.rock.length);
    this.mixer.shot('rock', { x: q.x, y: 1, z: q.z }, { gain: 0.4 + 0.9 * big, reach: 22 + 45 * big, rate: 1.1 - 0.3 * Math.min(1, big) + (R() - 0.5) * 0.14, skip: SHOTS.rock[which][2] - 0.3, least: 0.03, most: 5, which }); // it is seen when it is loudest
  }

  update(dt, camera, time) {
    if (!this.world || !this.going) return;
    const { sea, hulls } = this.world, p = camera.position, e = camera.matrixWorld.elements, l = Math.hypot(e[0], e[2]) || 1;
    for (const [id, kind, hull] of hulls()) { const v = Math.hypot(hull.velocity.x, hull.velocity.z); if (v > 0.25) this.engine(id, kind, hull.position.x, hull.position.y + 1, hull.position.z, v / (kind === 'ship' ? 7.5 : 8)); }
    this.owed += dt; if ((this.owed < 0.045 && this.was) || !(dt > 0)) return; const since = this.owed; this.owed = 0; // some twenty times a second is enough
    const m = this.mixer; m.update({ x: p.x, y: p.y, z: p.z, rx: e[0] / l, rz: e[2] / l });
    const jump = !this.was || Math.hypot(p.x - this.was.x, p.z - this.was.z) > 60; this.was = { x: p.x, z: p.z };
    const level = sea.conditions.tide.level, high = Math.max(0.5, p.y - level);
    this.shore(p, level, high, jump); this.single(since, p, level, time); this.wind(p, level, high); this.rigging(since, p); this.motors(since); if (!this.world.scenery.birds) this.gulls(since, p);
    const talk = globalThis.speechSynthesis?.speaking ? 0.45 : 1; if (talk !== this.talk) { this.talk = talk; m.out.gain.setTargetAtTime(talk, m.context.currentTime, 0.2); } // the cox is to be heard
  }

  // The shore all round: a few ways are looked along each time, all of them after a jump. The sound of it all together, and far off.
  shore(p, level, high, jump) {
    const { sea, geography } = this.world, { found, mixer: m } = this;
    for (let k = jump ? WAYS : 3; k-- > 0;) {
      const i = this.turn = (this.turn + 1) % WAYS, e = found[i] = edge(p.x, p.z, i, geography.heightAt, level); if (!e) continue;
      // How high the waves stand just off it, where they have not broken yet.
      e.hs = Math.max(sea.waves.hs(e.x + e.nx * 15, e.z + e.nz * 15).all, sea.waves.hs(e.x + e.nx * 45, e.z + e.nz * 45).all * 0.7);
      e.kind = KINDS[this.kindAt?.(e.x - e.nx * 2, e.z - e.nz * 2) ?? 0]; e.voice = voiceOf(e);
    }
    const n = shoreNoise(found, p.x, p.z, high, this.noise), rx = m.ear.rx, rz = m.ear.rz, pan = (n.x * rx + n.z * rz) * 0.7;
    m.loop('surf').set(Math.min(1.3, n.near * 0.5 + n.far * 0.42), { pan, bright: 1200 + 9000 * (n.near / (n.near + n.far + 1e-6)), slow: 0.5 });
    // The low roar of big seas a long way off, which carries where the hiss does not.
    m.loop('roar').set(Math.min(1.1, n.far * 1.25 * smooth(0.02, 0.4, n.far)), { pan: pan * 0.8, bright: 900, slow: 1 });
    // Water moving by itself, close over it.
    const wet = geography.heightAt(p.x, p.z) < level - 0.2, chop = wet ? Math.min(1, sea.waves.hs(p.x, p.z).all * 0.9 + 0.12) : 0;
    m.loop('ripple').set(chop * 0.75 * Math.exp(-high / 9), { slow: 0.5 });
    const month = +String(sea.conditions.date ?? '').slice(5, 7), nests = month >= 4 && month <= 7 && !(this.env.uniforms.uDark.value > 0.5), g = m.from(GUGH.x, 15, GUGH.z);
    m.loop('colony').set(nests ? 0.5 * Math.max(0, heard(Math.max(0, g.d - GUGH.reach), 120).gain - 0.15) : 0, { pan: g.pan * smooth(60, 300, g.d), slow: 0.6 });
  }

  // Waves one by one, on the nearest pieces of shore. On a beach each is the one that is drawn there, so it is told beforehand when it will break; on rock and against a wall they come as the crests of the sea do.
  single(dt, p, level, time) {
    const { sea } = this.world, m = this.mixer, beach = sea.gpu.beach, b = beach.uniforms.uBeach.value, now = pick(this.found, p.x, p.z, WAVES, CLOSE), w = {};
    // A place already being listened to is kept while it will still do.
    this.waves = this.waves.filter((o) => now.some((e) => Math.hypot(e.x - o.x, e.z - o.z) < 9 && e.voice === o.voice) && Math.hypot(o.x - p.x, o.z - p.z) < CLOSE);
    for (const e of now) if (this.waves.length < WAVES && !this.waves.some((o) => Math.hypot(e.x - o.x, e.z - o.z) < 9)) this.waves.push({ ...e, y: level, n: null, last: 0, before: 0, wait: R() * 1.5, which: 0 });
    for (const o of this.waves) {
      const cues = SHOTS[o.voice], choose = () => { let k = Math.floor(R() * (cues.length - 1)); if (k >= o.which) k++; return (o.which = k); }; // never the same one twice running
      if (o.steep < 0.3 && o.voice !== 'slap' && o.voice !== 'rock') {
        const H = clamp(0.8 * beach.wave(o.x, o.z), 0.05, 1.8), q = nextWave(o.x, o.z, 0.3 * H, o.steep, b.x, time % (b.x * 4096), w); o.next ??= Math.floor(R() * cues.length);
        const rate = clamp(1.12 - 0.28 * H * q.size, 0.72, 1.15); if (q.in > cues[o.next][2] / rate || q.n === o.n) continue;
        o.n = q.n; m.shot(o.voice, o, { gain: Math.min(1.25, (0.62 + 0.55 * H) * q.size), reach: 14 + 20 * H, rate, after: q.in - cues[o.next][2] / rate, late: false, which: o.next }); o.which = o.next; o.next = choose();
      } else {
        if ((o.wait -= dt) > 0) continue; const y = sea.height(o.x + o.nx * 4, o.z + o.nz * 4, time) - level, top = o.last > y && o.last >= o.before && o.last > 0.18 * o.hs; o.before = o.last; const crest = o.last; o.last = y;
        if (!top) continue; const s = clamp(crest / (0.55 * o.hs + 0.02), 0.3, 1.5), loud = (o.voice === 'slap' ? 0.4 + 1.1 * o.hs : 0.35 + 0.4 * o.hs) * s; o.wait = 1.6 + R() * 2.2; o.before = 0;
        m.shot(o.voice, o, { gain: Math.min(1.4, loud * 1.25), reach: 11 + 15 * o.hs, rate: clamp(1.15 - 0.14 * o.hs + (R() - 0.5) * 0.12, 0.75, 1.2), which: choose() });
      }
    }
  }

  // Wind in the ears, rising with the same gusts that bend the grass, and in the grass itself.
  wind(p, level, high) {
    const { geography } = this.world, m = this.mixer, air = this.env.wind, up = clamp(0.62 + 0.13 * Math.log(1 + high / 2), 0.6, 1.1), v = air.speed * up * (0.4 + 0.6 * air.gust(p.x, p.z)); // less of it low down, and gusts softened: judged
    const loud = Math.min(1, (v / 19) ** 1.7);
    m.loop('hiss', 'wind').set(loud * 0.8, { bright: 130 + 26 * v, slow: 0.35 });
    m.loop('hiss', 'whistle', 'bandpass').set(Math.max(0, loud - 0.05) * 0.5, { bright: 420 + 34 * v, slow: 0.3 });
    const land = geography.heightAt(p.x, p.z), kind = land > level + 1 ? KINDS[this.kindAt?.(p.x, p.z) ?? 0] : '', blades = { grass: 0.5, field: 0.6, rough: 1, dune: 1, heath: 0.7, bracken: 0.9, marsh: 1, garden: 0.5, wood: 1 }[kind] ?? 0;
    m.loop('grass').set(blades * 0.5 * Math.min(1.2, (v / 9) ** 1.3) * Math.exp(-Math.max(0, p.y - land) / 9), { slow: 0.5 });
  }

  // Halyards on the yachts at their moorings: each knocks at a time of its own, in bursts as the gusts come over (half the boats have theirs tied back: a guess), and in a hard blow the wind sings in the rigging.
  rigging(dt, p) {
    const m = this.mixer, air = this.env.wind, boats = (this.world.scenery.moored?.boats ?? []).filter((b) => MASTS[b.kind] && b.matrix && b.shown && !b.out); let sing = 0, side = 0;
    for (const b of boats) {
      const e = b.matrix.elements, x = e[12], z = e[14], d = Math.hypot(x - p.x, z - p.z); if (d > 200) continue;
      const v = air.speed * air.gust(x, z), at = m.from(x, e[13] + MASTS[b.kind], z), s = heard(at.d, 14).gain; sing += s * s; side += s * s * at.pan;
      let t = this.taps.get(b); if (!t) this.taps.set(b, t = { tied: R() < 0.5, wait: R() * 2, beat: 0.45 + R() * 0.75, pitch: 0.82 + R() * 0.4, which: Math.floor(R() * SHOTS.halyard.length) });
      if (t.tied || (t.wait -= dt) > 0) continue; const often = smooth(3.5, 11, v); t.wait = t.beat * (0.75 + R() * 0.5) / (0.6 + 0.6 * often);
      if (R() < often * 0.8) m.shot('halyard', { x, y: e[13] + MASTS[b.kind] * 0.5, z }, { most: 7, gain: 0.4 * (0.35 + 0.65 * R()) * (0.5 + 0.5 * often), reach: 24, least: 0.02, rate: t.pitch * (0.98 + R() * 0.04), which: R() < 0.7 ? t.which : null });
    }
    m.loop('rigging').set(0.55 * Math.min(1, Math.sqrt(sing)) * smooth(9, 18, air.speed * air.gust(p.x, p.z)), { pan: sing ? side / sing : 0, slow: 0.5 });
  }

  // A gull now and then somewhere along the shore, until there are birds to be seen that call for themselves (scenery.birds).
  gulls(dt, p) {
    if ((this.quiet = (this.quiet ?? 4) - dt) > 0) return; const night = this.env.uniforms.uDark.value > 0.5; this.quiet = (night ? 90 : 9) * (0.4 + R() * 1.6);
    const e = this.found.filter((o) => o && o.d < 420)[Math.floor(R() * 8)]; if (e) this.call(R() < 0.75 ? 'herring' : 'lesser', e.x, 8 + R() * 25, e.z, 0.5 + R() * 0.5);
  }

  motors(dt) {
    for (const [id, e] of this.engines) {
      const k = ENGINES[e.kind], l = this.mixer.loop(e.kind, `engine ${id}`); if (!e.said) { l.set(0); if (!l.source) { this.engines.delete(id); this.mixer.loops.delete(`engine ${id}`); } continue; } e.said = false;
      e.effort = Number.isNaN(e.effort) ? e.want : e.effort + (e.want - e.effort) * Math.min(1, dt * 1.5);
      const { d, pan } = this.mixer.from(e.x, e.y, e.z), h = heard(d, k.reach), v = (e.d - d) / dt; if (Math.abs(v) < 200) e.toward += (v - e.toward) * Math.min(1, dt * 4); e.d = d; // a jump is no speed
      const far = 1 - smooth(k.reach * 25, k.reach * 45, d); l.set(k.gain * (0.45 + 0.55 * e.effort) * h.gain * far, { pan, bright: h.bright * 0.7, rate: (k.rate[0] + (k.rate[1] - k.rate[0]) * e.effort) * doppler(e.toward), slow: 0.15 });
    }
  }
}
