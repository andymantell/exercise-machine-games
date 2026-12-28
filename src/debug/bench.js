// How hard the machine is working: ?fps shows it, ?bench stands at five places and glides past a sixth and gives a table to send to Claude
// (docs/debug-tools.md). Frames a second stop at the screen's own rate, so the times are what tell machines apart.
import * as THREE from 'three';
import { where } from './fly.js';

// Eye and target in game metres. The busiest views from the water, one far off, and one from the air.
export const PLACES = [
  ['Hugh Town, near', [420, 2, -680], [300, 8, -520]],
  ['Hugh Town, 400 m', [700, 2, -900], [300, 8, -500]],
  ['St Mary\'s Road', [-900, 2, -2200], [400, 8, -500]],
  ['New Grimsby', [-2350, 2, -4700], [-2050, 8, -4800]],
  ['Hugh Town, from the air', [900, 300, -1400], [300, 0, -400]],
  ['Gliding past Hugh Town', [900, 2, -1000], [300, 8, -500], [-25, 0, 0]], // m/s: what has to be fetched and drawn again on the way, shadows too
];
const SETTLE = 6, LOOK = 6; // s at each: while the land comes in, and while measuring

export const middle = (list, part = 0.5) => (list.length ? list.slice().sort((a, b) => a - b)[Math.min(list.length - 1, Math.floor(list.length * part))] : null);
const ms = (v) => (v === null ? '–' : v.toFixed(1));

// One line for some frames: { gap, cpu, gpu } in ms, { calls, triangles } a frame.
export function tell(f) {
  const gap = middle(f.gap);
  return `${gap ? Math.round(1000 / gap) : '–'} fps (slow frames ${ms(middle(f.gap, 0.95))}, worst ${ms(middle(f.gap, 1))} ms) · script ${ms(middle(f.cpu))} ms · graphics ${f.gpu.length ? `${ms(middle(f.gpu))}, worst ${ms(middle(f.gpu, 1))} ms` : 'time not given'} · ${middle(f.calls) ?? 0} draws · ${((middle(f.triangles) ?? 0) / 1e6).toFixed(2)} M triangles`;
}

const none = () => ({ gap: [], cpu: [], gpu: [], calls: [], triangles: [] });

// keep: whether to store each frame, for take(). note(kind, ms, now) hears each time as it is known (app/detail.js).
export class Meter {
  constructor(renderer, { keep = true, note = () => {} } = {}) {
    this.keep = keep; this.note = note;
    this.info = renderer.info; if (keep) this.info.autoReset = false; // a frame is many renders
    this.gl = renderer.getContext(); this.timer = this.gl.getExtension('EXT_disjoint_timer_query_webgl2');
    this.asked = []; this.frames = none(); this.last = null;
  }

  begin() {
    const now = performance.now(), { gl, timer, frames: f } = this;
    if (this.last !== null) this.add(f, 'gap', now - this.last);
    this.last = now; if (this.keep) this.info.reset();
    if (!timer) return;
    if (gl.getParameter(timer.GPU_DISJOINT_EXT)) { this.asked.forEach((q) => gl.deleteQuery(q.query)); this.asked = []; } // the clock was upset: none of these can be trusted
    while (this.asked.length && gl.getQueryParameter(this.asked[0].query, gl.QUERY_RESULT_AVAILABLE)) {
      const { query, into } = this.asked.shift();
      this.add(into, 'gpu', gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(query);
    }
    if (this.asked.length > 8) return;
    this.query = gl.createQuery(); gl.beginQuery(timer.TIME_ELAPSED_EXT, this.query);
  }

  end() {
    const f = this.frames, { calls, triangles } = this.info.render;
    if (this.query) { this.gl.endQuery(this.timer.TIME_ELAPSED_EXT); this.asked.push({ query: this.query, into: f }); this.query = null; }
    this.add(f, 'cpu', performance.now() - this.last);
    if (this.keep) { f.calls.push(calls); f.triangles.push(triangles); }
  }

  add(into, kind, ms) { if (this.keep) into[kind].push(ms); this.note(kind, ms, this.last); }

  // What was measured since the last take.
  take() { const f = this.frames; this.frames = none(); return f; }
}

// As Fly.begin takes it: x, y, z, yaw, pitch.
export const facing = ([x, y, z], [a, b, c]) => [x, y, z, Math.atan2(x - a, z - c), Math.atan2(b - y, Math.hypot(a - x, c - z))];

// look(place) stands the eye somewhere, as Fly.begin takes it.
export function createBench({ renderer, meter, detail, gpuName, camera, look, tour }) {
  const box = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'fps' }));
  const line = box.appendChild(document.createElement('div')), size = renderer.domElement, rows = [];
  let at = tour ? 0 : -1, since = null, shown = performance.now(), measuring = false;
  const heading = () => `${gpuName || 'graphics card not named'}, ${size.width} x ${size.height}`;
  const done = () => {
    at = -1; meter.take();
    const text = [heading(), navigator.userAgent, `Memory: ${performance.memory ? `${Math.round(performance.memory.usedJSHeapSize / 1e6)} MB of script` : 'not given'}`, ...rows].join('\n');
    const words = box.insertBefore(Object.assign(document.createElement('pre'), { textContent: text }), line);
    const copy = box.insertBefore(Object.assign(document.createElement('button'), { type: 'button', textContent: 'Copy for Claude' }), line);
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; }
      catch { getSelection().selectAllChildren(words); copy.textContent = 'Could not copy: it is selected, copy it by hand'; }
    });
    window.__bench = text;
  };
  // A phone that sleeps part way, or a hidden tab, stops the frames: do that place again.
  document.addEventListener('visibilitychange', () => { since = null; measuring = false; meter.last = null; });
  const step = (now) => {
    if (since === null) { look(facing(PLACES[at][1], PLACES[at][2])); since = now; line.textContent = `Measuring, ${at + 1} of ${PLACES.length}: ${PLACES[at][0]}`; }
    const glide = PLACES[at][3];
    if (glide) camera.position.fromArray(PLACES[at][1]).addScaledVector(new THREE.Vector3(...glide), (now - since) / 1000);
    if (!measuring && now - since > SETTLE * 1000) { measuring = true; meter.take(); }
    if (measuring && now - since > (SETTLE + LOOK) * 1000) {
      rows.push(`${PLACES[at][0]}: ${tell(meter.take())} · detail ${detail.finer}`);
      measuring = false; since = null; if (++at === PLACES.length) done();
    }
  };
  return {
    // Once a frame, after the meter's own end.
    end() {
      const now = performance.now();
      if (at >= 0) step(now);
      else if (now - shown > 1000) { line.textContent = `${tell(meter.take())} · detail ${detail.finer} · ${gpuName} · ${where(camera).slice(0, 3).map(Math.round).join(', ')}`; shown = now; }
    },
  };
}
