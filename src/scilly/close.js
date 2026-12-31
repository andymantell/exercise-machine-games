// The rocky ground at the survey's full 1 m, near the camera: cliffs, ledges and carns (docs/scilly-map.md). Each square
// stands in for one 256 m patch of the land's mesh (mesh.js) while it is near enough for the difference to show.
import * as THREE from 'three';

const OFF = [0.08, 0.2, 0.5]; // m from the survey at each level
const LEAST = 90; // m: the finest is always used this near
const ROCKS = 520, FAREST = 1300; // m, times the detail: how far off bare rock is drawn block by block (blocks.js), and never farther than
const HOLD = 1.15, LET_GO = 1.4; // a level is held this much past its reach, and the square then dropped
const AT_ONCE = 2, AGAIN = 5000; // squares asked of the worker at a time; ms before one that failed is asked for again

function worker() {
  let w = null, next = 0; const waiting = new Map();
  const stop = (e) => { console.warn('close ground: the worker failed, so the plain land stays', e?.message ?? e); w?.terminate(); w = null; for (const { no } of waiting.values()) no(new Error('no worker')); waiting.clear(); };
  try {
    w = new Worker(new URL('./close-worker.js', import.meta.url), { type: 'module' });
    w.onmessage = ({ data: { id, done, failed } }) => { const { ok, no } = waiting.get(id); waiting.delete(id); if (done) ok(done); else no(new Error(failed)); };
    w.onerror = stop;
  } catch (e) { stop(e); }
  return { ask: (what) => new Promise((ok, no) => { const id = ++next; waiting.set(id, { ok, no }); w.postMessage({ id, ...what }); }), get works() { return !!w; } };
}

// Several of them at once, for tools that wait for all of the ground and have no game to keep smooth (?shot).
export function workers(n, make = worker) {
  const all = Array.from({ length: n }, () => make()); let turn = 0;
  return { n, ask: (what) => all[turn++ % n].ask(what), get works() { return all.every((w) => w.works); } };
}

export class CloseLand {
  // list: close.json. dir: where the files are. tall(): the picture's height in pixels.
  constructor({ list, dir, tall, group, finer = () => 1, maker = worker() }) {
    Object.assign(this, { list, dir, tall, group, finer, maker }); this.carve = null; /* carve.js, once the quays are known */ this.stones = null; // scenery/stones.js, once it is there to draw them
    this.has = new Set(list.patches.map(([i, j]) => `${i}_${j}`));
    this.busy = 0; this.wanted = [];
  }

  // Called for each patch the land draws, before flush. d: metres from the eye.
  want(p, name, d) {
    if (!this.maker.works || !this.has.has(name)) return;
    const c = p.close ??= { name, mesh: null, level: -1, asked: false, after: 0 };
    const span = Math.min(FAREST, ROCKS * this.finer()), rocks = !!this.stones && d < span * (c.rocks ? HOLD : 1);
    let l = OFF.findIndex((off, i) => d < Math.max(this.reach(off), i ? 0 : LEAST));
    if (c.level >= 0 && (l < 0 || l > c.level) && d < Math.max(this.reach(OFF[c.level]), LEAST) * HOLD) l = c.level;
    if (l < 0 && rocks) l = OFF.length - 1;
    if (l < 0) { if (d > this.reach(OFF.at(-1)) * LET_GO) this.drop(p); c.on = false; return; }
    c.on = true;
    if ((l !== c.level || rocks !== !!c.rocks) && c.after < performance.now()) this.wanted.push([d, p, l, rocks]);
  }

  // How far off `off` metres is a pixel tall.
  reach(off) { return off * this.perMetre; }

  begin(fov) { this.perMetre = this.tall() / (2 * Math.tan((fov * Math.PI) / 360)); this.wanted = []; }

  // Asks for what is missing, nearest first. Returns how many are still to come.
  flush(most = AT_ONCE * (this.maker.n ?? 1)) {
    this.wanted.sort((a, b) => a[0] - b[0]);
    for (const [, p, l, rocks] of this.wanted) {
      if (this.busy >= most) break;
      if (!p.close.asked) this.fetch(p, l, rocks);
    }
    return this.wanted.length;
  }

  async fetch(p, level, rocks) {
    const c = p.close;
    this.busy++; c.asked = true;
    try {
      const [i, j] = c.name.split('_').map(Number), file = (n) => (!this.has.has(n) ? null : this.list.pack ? { url: `${this.dir}close.bin`, part: this.list.pack[n] } : { url: `${this.dir}close/${n}.bin` });
      const near = rocks ? [-1, 0, 1].flatMap((v) => [-1, 0, 1].map((u) => (u || v ? file(`${i + u}_${j + v}`) : null))) : null; // rock runs on over the line
      const fresh = rocks && !this.stones.has(c.name);
      const a = await this.maker.ask({ ...file(c.name), near, step: this.list.step, off: OFF[level], blocks: fresh ? [p.x, p.z] : null, beds: fresh ? this.stones.beds?.(p.x, p.z) : null, loose: fresh ? this.stones.loose?.(c.name) : null, quays: this.carve?.over(p.x, p.z, p.size) ? { x: p.x, z: p.z, rings: this.carve.rings } : null });
      if (p.close !== c) return;
      if (a.blocks) this.stones.put(c.name, p.x, p.z, a.blocks);
      c.rocks = rocks; this.put(p, a, level);
    } catch (e) { console.warn(e.message); c.after = performance.now() + AGAIN; } finally { this.busy--; c.asked = false; }
  }

  put(p, a, level) {
    const g = new THREE.BufferGeometry(), c = p.close, seen = !!c.mesh?.visible;
    g.setAttribute('position', new THREE.BufferAttribute(a.position, 4)); g.setAttribute('normal', new THREE.BufferAttribute(a.normal, 4, true));
    if (a.under) g.setAttribute('under', new THREE.BufferAttribute(a.under, 4, true));
    g.setIndex(new THREE.BufferAttribute(a.index, 1));
    const side = p.size / a.unit, out = 1 / a.unit;
    g.boundingBox = new THREE.Box3(new THREE.Vector3(-out, a.lo / a.unit, -out), new THREE.Vector3(side + out, a.hi / a.unit, side + out));
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    if (c.mesh) { c.mesh.geometry.dispose(); c.mesh.geometry = g; } else {
      c.mesh = Object.assign(new THREE.Mesh(g, this.material), { name: 'close', visible: seen, receiveShadow: true, castShadow: true });
      c.mesh.position.set(p.x, 0, p.z); c.mesh.scale.setScalar(a.unit); c.mesh.updateMatrixWorld(); c.mesh.matrixAutoUpdate = false;
      this.group.add(c.mesh);
    }
    c.level = level;
  }

  drop(p) {
    if (p.close?.mesh) { this.group.remove(p.close.mesh); p.close.mesh.geometry.dispose(); this.stones?.drop(p.close.name); }
    p.close = null;
  }
}
