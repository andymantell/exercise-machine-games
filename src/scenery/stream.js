// Which built things are drawn, and how closely made: squares of 1 km far off, of 250 m near the eye, built in a worker
// as they are wanted and let go when far behind. docs/plans/scenery-detail.md.
import * as THREE from 'three';
import { FAR, NEAR, PLAIN, Squares, WIDE } from './squares.js';

const WALLS_SEEN = 2200; // m: a field wall is less than a pixel high beyond this
const SMALLEST = 1; // m: what the far level leaves out or guesses is about this big, so it takes over where that is a pixel
const LEAST = 700, MOST = 6000; // m: and never nearer or further than these
const HOLD = 1.15, LET_GO = 1.6; // a square is kept this much past its reach, on show and then in memory
const AT_ONCE = 2; // squares asked of the worker at a time, so that a nearer one can still go first

// Where one job is done: ask({ keys } | { job }) resolves to the answer.
function maker(files) {
  let here = null; const waiting = new Map(); let next = 0;
  const self = ({ keys, job }) => { here ??= new Squares(files); return keys !== undefined ? here.keys(keys) : here.build(job); };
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
  const mesh = Object.assign(new THREE.Mesh(g, material), { name, visible: false });
  mesh.position.fromArray(a.middle); mesh.scale.setScalar(a.scale);
  mesh.updateMatrixWorld(); mesh.matrixAutoUpdate = false;
  return mesh;
}

const gap = (s, p) => Math.hypot(p.y, Math.max(s.x - p.x, 0, p.x - s.x - s.side), Math.max(s.z - p.z, 0, p.z - s.z - s.side));

export class BuiltStream {
  // group: what the meshes go in, as its direct children. tall(): the picture's height in pixels.
  constructor({ files, material, group, tall }) {
    Object.assign(this, { material, group, tall });
    this.ask = maker(files); this.busy = 0; this.now = null; this.next = null;
  }

  // All of a year's squares at the far level, then in place of the last year's together.
  begin(year) {
    if (this.next?.year === year || (!this.next && this.now?.year === year)) return this.ready;
    const set = { year, wide: [], fields: [] };
    this.next = set;
    this.ready = (async () => {
      const { built, field } = await this.ask({ keys: year });
      const square = (kind, side, level) => (key) => { const [i, j] = key.split(',').map(Number); return { kind, key, side, level, year, x: i * side, z: j * side, mesh: null, asked: false, on: false }; };
      set.wide = built[WIDE].map(square('built', WIDE, FAR)); set.fields = field.map(square('field', WIDE, FAR));
      const near = built[NEAR].map(square('built', NEAR, PLAIN));
      for (const w of set.wide) w.kids = near.filter((s) => s.x >= w.x && s.x < w.x + WIDE && s.z >= w.z && s.z < w.z + WIDE);
      await Promise.all(set.wide.map((s) => this.fetch(s, set)));
      if (this.next !== set) { this.empty(set); return; } // another year was picked meanwhile
      if (this.now) this.empty(this.now);
      this.now = set; this.next = null;
    })();
    return this.ready;
  }

  async fetch(s, set) {
    s.asked = true;
    const a = await this.ask({ job: { kind: s.kind, key: s.key, side: s.side, level: s.level, year: s.year } });
    s.asked = false;
    if (set.gone) return;
    s.mesh = toMesh(a, this.material, s.kind === 'field' ? 'field wall' : 'built');
    this.group.add(s.mesh);
  }

  drop(s) { if (s.mesh) { this.group.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh = null; } }
  empty(set) { set.gone = true; for (const w of set.wide) { this.drop(w); w.kids?.forEach((k) => this.drop(k)); } set.fields.forEach((s) => this.drop(s)); }

  // How far off something `size` metres big is a pixel tall.
  pixel(size, camera) { return (size * this.tall()) / (2 * Math.tan((camera.fov * Math.PI) / 360)); }

  // Shows what is there and asks for what is not, nearest first. Returns how many squares are still to come.
  update(camera, most = AT_ONCE) {
    const set = this.now, p = camera.position;
    if (!set) return 1;
    const reach = Math.min(MOST, Math.max(LEAST, this.pixel(SMALLEST, camera))), wanted = [];
    const near = (s, far) => { const d = gap(s, p); s.on = d < far * (s.on ? HOLD : 1); return d; };
    for (const w of set.wide) {
      const d = near(w, reach);
      for (const k of w.kids) if (w.on && !k.mesh) wanted.push([gap(k, p), k]); else if (d > reach * LET_GO) this.drop(k);
      // Every building is drawn once: the wide square gives way when all its quarters are here.
      const split = w.on && w.kids.every((k) => k.mesh);
      w.mesh.visible = !split; for (const k of w.kids) if (k.mesh) k.mesh.visible = split;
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
