// Which built things are drawn, and how closely made: squares of 1 km far off, of 250 m nearer, and of 62.5 m round the eye,
// each of those in detail or plain by its own distance. Built in a worker as they are wanted and let go when far behind. docs/plans/scenery-detail.md.
import * as THREE from 'three';
import { CLOSE, DETAIL, FAR, FINE, LEAST as NARROW, LIGHT, NEAR, PLAIN, Squares, WIDE } from './squares.js';

const WALLS_SEEN = 2200; // m: a field wall is less than a pixel high beyond this
const SMALLEST = 1; // m: what the far level leaves out or guesses is about this big, so it takes over where that is a pixel
const LEAST = 350, MOST = 6000; // m: and never nearer or further than these
const DEPTH = 0.1, DETAIL_LEAST = 60, DETAIL_MOST = 1500; // m: how far a window is set back, and the same limits for drawing it so
const PLAIN_LEAST = 150, PLAIN_MOST = 2500; // m: the squares of 250 m leave out what is narrower than 25 cm beyond where that is a pixel, within these
const JOINT = 0.035, FINE_LEAST = 14, FINE_MOST = 90; // m: a window's bar, and the same for the kit's own joints (kit.js)
const HOLD = 1.15, LET_GO = 1.6; // a square is kept this much past its reach, on show and then in memory
const AT_ONCE = 2; // squares asked of the worker at a time, so that a nearer one can still go first

// Where one job is done: ask({ keys } | { windows } | { job }) resolves to the answer.
function maker(files) {
  let here = null; const waiting = new Map(); let next = 0;
  const self = ({ keys, windows, job }) => { here ??= new Squares(files); return windows !== undefined ? here.windows(windows) : keys !== undefined ? here.keys(keys) : here.build(job); };
  let w = null;
  const fail = (e) => {
    if (!w) return;
    console.warn('scenery: the worker failed, building here', e?.message ?? e);
    w.terminate(); w = null;
    for (const { what, ok } of waiting.values()) ok(self(what));
    waiting.clear();
  };
  try {
    w = new Worker(new URL('./squares-worker.js', import.meta.url), { type: 'module' });
    w.onmessage = ({ data: { id, done } }) => { waiting.get(id)?.ok(done); waiting.delete(id); };
    w.onerror = fail;
    w.postMessage({ files });
  } catch (e) { fail(e); w = null; }
  return (what) => new Promise((ok) => {
    if (!w) { ok(self(what)); return; }
    waiting.set(++next, { what, ok }); w.postMessage({ id: next, ...what });
  });
}

function toMesh(a, material, name) {
  const g = new THREE.BufferGeometry(), at = (n, array, size, normalized) => g.setAttribute(n, new THREE.BufferAttribute(array, size, normalized));
  at('position', a.position, 4, true); at('normal', a.normal, 4, true); at('color', a.color, 4, true); at('uv', a.uv, 2); at('kind', a.kind, 4);
  g.setAttribute('face', new THREE.Float16BufferAttribute(a.face, 2));
  g.setIndex(new THREE.BufferAttribute(a.index, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), a.radius / a.scale);
  const mesh = Object.assign(new THREE.Mesh(g, material), { name, visible: false, castShadow: true, receiveShadow: true });
  mesh.position.fromArray(a.middle); mesh.scale.setScalar(a.scale);
  mesh.updateMatrixWorld(); mesh.matrixAutoUpdate = false;
  return mesh;
}

// How far a place is from a square: along the ground, and up or down to what stands in it, so that on a hill things are as fine as by the shore. Until a square is built, the larger one it is in says how high that is.
export const gap = (s, p) => Math.hypot(rise(s, p.y), Math.max(s.x - p.x, 0, p.x - s.x - s.side), Math.max(s.z - p.z, 0, p.z - s.z - s.side));

function rise(s, y) { const b = s.tops ?? s.up?.tops; return b ? Math.max(0, y - b[1], b[0] - y) : y; }

// Several of them at once, for tools that wait for everything and have no game to keep smooth (?shot).
export function makers(files, n) { const all = Array.from({ length: n }, () => maker(files)); let turn = 0; return (what) => all[turn++ % n](what); }

export class BuiltStream {
  // group: what the meshes go in, as its direct children. tall(): the picture's height in pixels. many: workers.
  constructor({ files, material, group, tall, many = 1 }) {
    Object.assign(this, { material, group, tall });
    this.ask = makers(files, many); this.busy = 0; this.now = null; this.next = null;
  }

  // All of a year's squares at the far level, then in place of the last year's together.
  begin(year) {
    if (this.next?.year === year || (!this.next && this.now?.year === year)) return this.ready;
    const set = { year, wide: [], fields: [] };
    this.next = set;
    this.ready = (async () => {
      const { built, field } = await this.ask({ keys: year });
      const square = (kind, side, level) => (key) => { const [i, j] = key.split(',').map(Number); return { kind, key, side, level, made: -1, year, x: i * side, z: j * side, mesh: null, asked: false, on: false }; };
      set.wide = built[WIDE].map(square('built', WIDE, FAR)); set.fields = field.map(square('field', WIDE, FAR));
      const near = built[NEAR].map(square('built', NEAR, LIGHT));
      const close = built[CLOSE].map(square('built', CLOSE, PLAIN)), inside = (list, w) => list.filter((s) => s.x >= w.x && s.x < w.x + w.side && s.z >= w.z && s.z < w.z + w.side);
      for (const w of set.wide) { w.kids = inside(near, w); for (const k of w.kids) k.up = w; }
      for (const n of near) { n.kids = inside(close, n); for (const k of n.kids) k.up = n; }
      await Promise.all(set.wide.map((s) => this.fetch(s, set)));
      if (this.next !== set) { this.empty(set); return; } // another year was picked meanwhile
      if (this.now) this.empty(this.now);
      this.now = set; this.next = null;
    })();
    return this.ready;
  }

  async fetch(s, set) {
    const { kind, key, side, level, year } = s;
    s.asked = true;
    const a = await this.ask({ job: { kind, key, side, level, year } });
    s.asked = false;
    if (set.gone) return;
    const shown = s.mesh?.visible;
    this.lose(s); // the same square at another level
    s.made = level; s.tops = a.tops;
    s.mesh = toMesh(a, this.material, s.kind === 'field' ? 'field wall' : 'built');
    s.mesh.visible = !!shown;
    this.group.add(s.mesh);
  }

  lose(s) { if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh = null; s.made = -1; } }
  drop(s) { this.lose(s); s.kids?.forEach((k) => this.drop(k)); }
  empty(set) { set.gone = true; for (const s of [...set.wide, ...set.fields]) this.drop(s); }

  // How far off something `size` metres big is a pixel tall.
  pixel(size, camera) { return (size * this.tall()) / (2 * Math.tan((camera.fov * Math.PI) / 360)); }

  // Shows what is there and asks for what is not, nearest first. Returns how many squares are still to come.
  update(camera, most = AT_ONCE) {
    const set = this.now, p = camera.position;
    if (!set) return 1;
    const reach = Math.min(MOST, Math.max(LEAST, this.pixel(SMALLEST, camera))), wanted = [];
    const near = (s, far) => { const d = gap(s, p); s.on = d < far * (s.on ? HOLD : 1); return d; };
    const fine = Math.min(DETAIL_MOST, Math.max(DETAIL_LEAST, this.pixel(DEPTH, camera)));
    const narrow = Math.min(PLAIN_MOST, Math.max(PLAIN_LEAST, this.pixel(NARROW[LIGHT], camera)));
    const joints = Math.min(FINE_MOST, Math.max(FINE_LEAST, this.pixel(JOINT, camera)));
    const hide = (s) => { if (s.mesh) s.mesh.visible = false; s.kids?.forEach(hide); };
    // Every building is drawn once: a square gives way to its quarters when all of them are here.
    const show = (s, far) => {
      const d = near(s, far);
      if (s.on) for (const k of s.kids) if (!k.mesh) wanted.push([gap(k, p), k]);
      if (d > far * LET_GO) s.kids.forEach((k) => this.drop(k));
      const split = s.on && s.kids.every((k) => k.mesh);
      if (s.mesh) s.mesh.visible = !split;
      return split;
    };
    for (const w of set.wide) {
      for (const n of w.kids) { const d = gap(n, p); n.level = d < narrow * (n.level === PLAIN ? HOLD : 1) ? PLAIN : LIGHT; if (w.on && n.mesh && n.made !== n.level) wanted.push([d, n]); }
      if (!show(w, reach)) { w.kids.forEach(hide); continue; }
      for (const n of w.kids) {
        for (const c of n.kids) { const d = near(c, fine); c.fine = d < joints * (c.fine ? HOLD : 1); c.level = c.fine ? FINE : c.on ? DETAIL : PLAIN; if (c.mesh && c.made !== c.level) wanted.push([d, c]); }
        const split = show(n, fine);
        for (const c of n.kids) if (c.mesh) c.mesh.visible = split;
      }
    }
    for (const f of set.fields) {
      const d = near(f, WALLS_SEEN);
      if (f.on && !f.mesh) wanted.push([d, f]); else if (d > WALLS_SEEN * LET_GO) this.drop(f);
      if (f.mesh) f.mesh.visible = f.on;
    }
    wanted.sort((a, b) => a[0] - b[0]);
    for (const [, s] of wanted) {
      if (this.busy >= most) break;
      if (s.asked) continue;
      this.busy++; this.fetch(s, set).finally(() => { this.busy--; });
    }
    return wanted.length;
  }

  // For stills: everything the camera wants, there.
  async settle(camera) {
    await this.ready;
    while (this.update(camera, Infinity)) await new Promise((r) => { setTimeout(r, 4); });
  }
}
