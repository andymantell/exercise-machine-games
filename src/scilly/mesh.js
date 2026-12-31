// Draws the land and seabed as square patches, 256 m a side near the eye and up to 1024 m far off, each at a level of
// detail set by its distance: near ground at 2 m, the far islands at 32 m in a few dozen draws. Rocky patches near the
// eye give way to the 1 m survey (close.js) once it is here.
import * as THREE from 'three';

const PATCH = 256, TOP = 1024; // m: the smallest patch and the largest
const CELLS = [2, 4, 8, 16, 32]; // m between points at each level
const REACH = [260, 650, 1700, 4500, Infinity]; // m from the eye to which each is used
const SPLIT = { 1024: REACH[3], 512: REACH[2] }; // m within which a patch gives way to its four quarters
const HOLD = 1.15; // a finer level is held this much past its reach, so patches do not flicker between two
const HIDDEN = -45; // m: a patch with nothing above this is too deep to see

export class LandMesh {
  constructor(heights, material) {
    this.heights = heights; this.material = material;
    this.group = new THREE.Group(); this.group.name = 'land'; this.group.updateMatrixWorld = () => {}; // each piece is put in its place once, below
    this.index = new Map();
    const { baseMap: a, nBase: n } = heights;
    this.maps = [a, coarser(a, n)]; // 8 m, 16 m, 32 m
    this.maps.push(coarser(this.maps[1], (n + 1) / 2));
    this.roots = [];
    for (let z = 0; z < heights.size; z += TOP) for (let x = 0; x < heights.size; x += TOP) {
      const p = this.patch(x, z, TOP);
      if (p) this.roots.push(p);
    }
    heights.onTile = (i, j) => {
      const x = heights.x0 + i * heights.tile, z = heights.z0 + j * heights.tile;
      for (const r of this.roots) if (r.x === x && r.z === z) each(r, (p) => { p.stale = true; });
    };
  }

  // null where the whole patch is too deep to see. x, z here from the map's corner.
  patch(x, z, size) {
    const { baseMap: a, nBase: n, base, step, x0, z0 } = this.heights;
    let lo = Infinity, hi = -Infinity;
    for (let v = z / base; v <= (z + size) / base; v++) for (let u = x / base; u <= (x + size) / base; u++) { const h = a[v * n + u] * step; if (h < lo) lo = h; if (h > hi) hi = h; }
    if (hi <= HIDDEN) return null;
    const half = size / 2;
    const kids = size > PATCH ? [[0, 0], [half, 0], [0, half], [half, half]].map(([i, j]) => this.patch(x + i, z + j, half)).filter(Boolean) : null;
    return { x: x0 + x, z: z0 + z, size, lo, hi, kids, split: false, level: -1, stale: false, mesh: null };
  }

  // Rebuilds the patches that need another level, nearest first, a few a frame. budget = Infinity does them all.
  update(eye, budget = 3, fov = 55, finer = 1) {
    const { close, heights: h } = this, k = Math.min(1.5, Math.max(0.6, finer)); // how much further each level reaches
    close?.begin(fov);
    const jobs = [], choose = (p) => {
      const d = Math.hypot(Math.max(p.x - eye.x, 0, eye.x - p.x - p.size), Math.max(p.z - eye.z, 0, eye.z - p.z - p.size));
      p.split = !!p.kids && d / k < SPLIT[p.size] * (p.split ? HOLD : 1);
      if (p.split) return p.kids.forEach(choose);
      let l = p.size === TOP ? 4 : p.size === TOP / 2 ? 3 : Math.min(2, REACH.findIndex((r) => d / k < r));
      if (p.level >= 0 && l > p.level && d / k < REACH[p.level] * HOLD) l = p.level;
      if (l < 2 && (p.hi < -14 || !this.fineOf(p))) l = 2;
      if (l !== p.level || (p.stale && l < 2)) jobs.push([d, p, l]);
      p.stale = false;
      if (close && p.size === PATCH) close.want(p, `${(p.x - h.x0) / PATCH}_${(p.z - h.z0) / PATCH}`, Math.hypot(d, Math.max(0, eye.y - p.hi)));
    };
    this.roots.forEach(choose);
    jobs.sort((a, b) => a[0] - b[0]);
    for (const [, p, l] of jobs.slice(0, budget)) this.build(p, l);
    close?.flush();
    this.roots.forEach((p) => this.show(p));
    return jobs.length;
  }

  // Every bit of ground is drawn once: quarters take over from their whole only when all of them are ready.
  show(p) {
    const own = p.mesh && !(p.split && p.kids.every(ready));
    const close = !!(own && p.close?.on && p.close.mesh);
    if (p.mesh) p.mesh.visible = !!own && !close;
    if (p.close?.mesh) { p.close.mesh.visible = close; this.close.stones?.show(p.close.name, close && !!p.close.rocks); }
    if (!p.kids) return;
    if (own) { for (const k of p.kids) each(k, (q) => { if (p.split) { if (q.mesh) q.mesh.visible = false; if (q.close?.mesh) { q.close.mesh.visible = false; this.close.stones?.show(q.close.name, false); } } else this.drop(q); }); } else p.kids.forEach((k) => this.show(k));
  }

  drop(p) {
    this.close?.drop(p);
    if (!p.mesh) return;
    this.group.remove(p.mesh); p.mesh.geometry.setIndex(null); p.mesh.geometry.dispose();
    p.mesh = null; p.level = -1;
  }

  fineOf(p) {
    const h = this.heights;
    return h.fineMaps[Math.floor((p.z - h.z0) / h.tile) * h.nTiles + Math.floor((p.x - h.x0) / h.tile)];
  }

  build(p, level) {
    const h = this.heights, c = CELLS[level], n = p.size / c, w = n + 1;
    let a, stride, i0, j0, k;
    if (level < 2) {
      a = this.fineOf(p); stride = h.nFine; k = c / h.fine;
      i0 = ((p.x - h.x0) % h.tile) / h.fine; j0 = ((p.z - h.z0) % h.tile) / h.fine;
    } else {
      a = this.maps[level - 2]; stride = h.size / c + 1; k = 1;
      i0 = (p.x - h.x0) / c; j0 = (p.z - h.z0) / c;
    }
    const rows = a.length / stride, nv = w * w + 4 * w;
    const pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4);
    const get = (i, j) => a[Math.min(rows - 1, Math.max(0, j)) * stride + Math.min(stride - 1, Math.max(0, i))] * h.step;
    for (let j = 0, v = 0; j < w; j++) for (let i = 0; i < w; i++, v++) {
      const ii = i0 + i * k, jj = j0 + j * k;
      pos[v * 3] = i * c; pos[v * 3 + 1] = this.carve ? this.carve(p.x + i * c, p.z + j * c, get(ii, jj), c) : get(ii, jj); pos[v * 3 + 2] = j * c;
      // Slopes from this level's own spacing; one-sided at the edge of a fine tile.
      const iw = Math.max(0, ii - k), ie = Math.min(stride - 1, ii + k), jn = Math.max(0, jj - k), js = Math.min(rows - 1, jj + k);
      const gx = (get(ie, jj) - get(iw, jj)) / ((ie - iw) * (c / k)), gz = (get(ii, js) - get(ii, jn)) / ((js - jn) * (c / k));
      const s = 127 / Math.hypot(gx, 1, gz);
      nor[v * 4] = -gx * s; nor[v * 4 + 1] = s; nor[v * 4 + 2] = -gz * s;
    }
    // Skirts hide the cracks between levels. They splay out under the neighbour: hung straight down, they still let
    // a line of pixels through where two patches meet edge on.
    const drop = 1.5 * c + 1, out = 0.25 * c;
    for (let e = 0, v = w * w; e < 4; e++) for (let i = 0; i < w; i++, v++) {
      const s = [i, n * w + i, i * w, i * w + n][e];
      pos[v * 3] = pos[s * 3] + [0, 0, -out, out][e]; pos[v * 3 + 1] = pos[s * 3 + 1] - drop; pos[v * 3 + 2] = pos[s * 3 + 2] + [-out, out, 0, 0][e];
      for (let q = 0; q < 3; q++) nor[v * 4 + q] = nor[s * 4 + q];
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    if (!this.index.has(n)) this.index.set(n, skirted(n));
    g.setIndex(this.index.get(n));
    if (level === 0 && this.carve?.any?.(p.x, p.z, p.size)) this.finer(g, p, n, c);
    g.boundingBox = new THREE.Box3(new THREE.Vector3(-out, p.lo - 60, -out), new THREE.Vector3(p.size + out, p.hi + 15, p.size + out));
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    if (p.mesh) { p.mesh.geometry.setIndex(null); p.mesh.geometry.dispose(); p.mesh.geometry = g; }
    else {
      p.mesh = new THREE.Mesh(g, this.material);
      p.mesh.position.set(p.x, 0, p.z); p.mesh.receiveShadow = p.mesh.castShadow = true;
      p.mesh.updateMatrixWorld(); p.mesh.matrixAutoUpdate = false;
      this.group.add(p.mesh);
    }
    p.level = level;
  }

  // The squares of a patch that a quay's wall goes through, cut in four each way. Along an edge shared with a square left whole the new points lie on that square's own edge.
  finer(g, p, n, c) {
    const PARTS = 4, w = n + 1, pos = g.attributes.position.array, nor = g.attributes.normal.array, cut = new Set(), P = [], N = [], index = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (this.carve.fine(p.x + i * c, p.z + j * c, c)) cut.add(j * w + i);
    if (!cut.size) return;
    const old = g.index.array; for (let q = 0; q < n * n; q++) if (!cut.has(Math.floor(q / n) * w + (q % n))) for (let k = 0; k < 6; k++) index.push(old[q * 6 + k]);
    for (let k = n * n * 6; k < old.length; k++) index.push(old[k]);
    const { heights: h } = this, first = pos.length / 3;
    for (const at of cut) {
      const i = at % w, j = Math.floor(at / w), four = [at, at + 1, at + w, at + w + 1], start = first + P.length / 3;
      const whole = [!(i > 0 && cut.has(at - 1)), !(i < n - 1 && cut.has(at + 1)), !(j > 0 && cut.has(at - w)), !(j < n - 1 && cut.has(at + w))];
      for (let v = 0; v <= PARTS; v++) for (let u = 0; u <= PARTS; u++) {
        const s = u / PARTS, t = v / PARTS, mix = (a, size, q) => (a[four[0] * size + q] * (1 - s) + a[four[1] * size + q] * s) * (1 - t) + (a[four[2] * size + q] * (1 - s) + a[four[3] * size + q] * s) * t;
        const x = (i + s) * c, z = (j + t) * c, edge = (u === 0 && whole[0]) || (u === PARTS && whole[1]) || (v === 0 && whole[2]) || (v === PARTS && whole[3]) || (u % PARTS === 0 && v % PARTS === 0);
        P.push(x, edge ? mix(pos, 3, 1) : this.carve(p.x + x, p.z + z, h.at(p.x + x, p.z + z), c), z); for (let q = 0; q < 4; q++) N.push(mix(nor, 4, q));
      }
      for (let v = 0; v < PARTS; v++) for (let u = 0; u < PARTS; u++) { const a = start + v * (PARTS + 1) + u, b = a + PARTS + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    const pos2 = new Float32Array(pos.length + P.length), nor2 = new Int8Array(nor.length + N.length); pos2.set(pos); pos2.set(P, pos.length); nor2.set(nor); nor2.set(N, nor.length);
    g.setAttribute('position', new THREE.BufferAttribute(pos2, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor2, 4, true)); g.setIndex(index);
  }

  // carve(x, z, y, cell) gives the height to draw at a point, so that built things (quays) can take the land's place.
  // It changes only what is drawn: the heights that boats meet stay as surveyed.
  setCarve(carve) { this.carve = carve; if (this.close) this.close.carve = carve; for (const r of this.roots) each(r, (p) => { p.level = -1; if (p.close && carve?.over?.(p.x, p.z, p.size)) this.close.drop(p); }); }

  // close: a CloseLand, or none.
  setClose(close) { this.close = close; close.material = this.material; }

  setMaterial(m) { this.material = m; if (this.close) this.close.material = m; for (const mesh of this.group.children) mesh.material = m; }
}

const ready = (p) => !!p.mesh || (!!p.kids && p.kids.every(ready));
const each = (p, f) => { f(p); p.kids?.forEach((k) => each(k, f)); };

// Half the points: each takes the mean of the nine round it, and on land leans towards the highest, as the base map does.
function coarser(a, n) {
  const m = (n + 1) / 2, out = new Int16Array(m * m);
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    let sum = 0, top = -32768, k = 0;
    for (let v = Math.max(0, 2 * j - 1); v <= Math.min(n - 1, 2 * j + 1); v++) for (let u = Math.max(0, 2 * i - 1); u <= Math.min(n - 1, 2 * i + 1); u++) {
      const h = a[v * n + u]; sum += h; k++; if (h > top) top = h;
    }
    const mean = sum / k;
    out[j * m + i] = top > -100 ? mean + 0.6 * (top - mean) : mean;
  }
  return out;
}

function skirted(n) {
  const w = n + 1, out = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * w + i; out.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
  for (let e = 0; e < 4; e++) for (let i = 0; i < n; i++) {
    const s = (q) => [q, n * w + q, q * w, q * w + n][e], a = s(i), b = s(i + 1), c = w * w + e * w + i, d = c + 1;
    out.push(a, b, c, b, d, c, a, c, b, b, c, d); // both sides: the eye can be either side of a crack
  }
  return new THREE.BufferAttribute(w * w + 4 * w > 65535 ? new Uint32Array(out) : new Uint16Array(out), 1);
}
