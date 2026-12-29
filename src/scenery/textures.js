// The building stones, slates and boards, made at load: one tile of 4 m by 4 m a layer. Each texel holds
// brightness, how warm it is, and the surface's lean (a normal's x and y), so one read gives the lot.
import * as THREE from 'three';

export const LAYER = { rubble: 0, ashlar: 1, limewash: 2, render: 3, slate: 4, pantile: 5, sheet: 6, boards: 7, concrete: 8, glasshouse: 9, coursed: 10, squared: 11, dry: 12 };
const N = 512, M = 4, LAYERS = 13;

const hash = (i, j, k = 0) => { let h = (i * 374761393 + j * 668265263 + k * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const wrap = (i, n) => ((i % n) + n) % n;
const smooth = (t) => t * t * (3 - 2 * t);
function noise(x, y, n, k) { // tiles every n cells
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), h = (a, b) => hash(wrap(a, n), wrap(b, n), k);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}
const fbm = (x, y, n, k) => noise(x * n, y * n, n, k) * 0.5 + noise(x * n * 2, y * n * 2, n * 2, k + 1) * 0.3 + noise(x * n * 4, y * n * 4, n * 4, k + 2) * 0.2;
const step = (a, b, t) => smooth(Math.min(1, Math.max(0, (t - a) / (b - a))));

// Stones in rough courses: [height, brightness, warmth]
function stones(x, y, rows, across, jitter, joint, k) {
  let best = 9, second = 9, id = 0;
  const j0 = Math.floor(y * rows);
  for (let dj = -1; dj <= 1; dj++) {
    const j = wrap(j0 + dj, rows), off = hash(j, 7, k), i0 = Math.floor(x * across - off);
    for (let di = -1; di <= 1; di++) {
      const i = wrap(i0 + di, across);
      const cx = i0 + di + 0.5 + off + (hash(i, j, k + 1) - 0.5) * jitter, cy = j0 + dj + 0.5 + (hash(i, j, k + 2) - 0.5) * jitter * 0.8;
      const dx = (x * across - cx) / across * rows * 0.72, dy = y * rows - cy;
      const d = (Math.abs(dx) ** 3 + Math.abs(dy) ** 3) ** (1 / 3);
      if (d < best) { second = best; best = d; id = i + j * 97; } else if (d < second) second = d;
    }
  }
  const edge = step(0, joint, second - best);
  return [edge, 0.62 + 0.55 * hash(id, 3, k), hash(id, 5, k), edge];
}

// Stones of very different sizes packed together: [how far in from the joint, 0 to 1, which stone]. Each stone has its own reach and its own flatness.
function packed(x, y, rows, across, k) {
  let best = 9, second = 9, id = 0;
  const j0 = Math.floor(y * rows), a = (4 / across) / (4 / rows);
  for (let dj = -2; dj <= 2; dj++) {
    const j = wrap(j0 + dj, rows), off = hash(j, 7, k), i0 = Math.floor(x * across - off);
    for (let di = -1; di <= 1; di++) {
      const i = wrap(i0 + di, across), size = hash(i, j, k + 3), reach = 0.6 + 0.8 * size * size;
      const cx = i0 + di + 0.5 + off + (hash(i, j, k + 1) - 0.5) * 0.75, cy = j0 + dj + 0.5 + (hash(i, j, k + 2) - 0.5) * 0.45;
      const dx = (x * across - cx) * a * 0.62, dy = y * rows - cy, d = Math.sqrt(Math.sqrt(dx * dx * dx * dx + dy * dy * dy * dy)) / reach;
      if (d < best) { second = best; best = d; id = i + j * 97; } else if (d < second) second = d;
    }
  }
  return [step(0.0, 0.14, second - best), id];
}

// Rows of blocks: [how far in from the joint, 0 to 1, which block]. The rows and the blocks in them are cut once for the whole tile.
const cuts = (n, uneven, k) => { const w = Array.from({ length: n }, (_, i) => 1 + (hash(i, 11, k) - 0.5) * uneven), all = w.reduce((a, b) => a + b); let t = 0; return [0, ...w.map((v) => (t += v / all))]; };
const ROWS = cuts(15, 1.0, 121), LAID = ROWS.slice(1).map((_, j) => cuts(7 + Math.floor(hash(j, 2, 122) * 5), 1.35, 130 + j));
function blocks(x, y) {
  let j = 1; while (j < ROWS.length - 1 && y >= ROWS[j]) j++;
  let a = ROWS[j - 1], b = ROWS[j]; const line = LAID[j - 1], off = hash(j, 4, 123), u = (x + off) % 1;
  let i = 1; while (i < line.length - 1 && u >= line[i]) i++;
  let id = i + j * 41; if (hash(id, 6, 124) > 0.76) { const m = a + (b - a) * (0.4 + 0.25 * hash(id, 7, 124)); if (y < m) b = m; else { a = m; id += 700; } } // two thin ones
  const dx = Math.min(u - line[i - 1], line[i] - u), dy = Math.min(y - a, b - y), r = 0.013, d = dx < r && dy < r ? r - Math.hypot(r - dx, r - dy) : Math.min(dx, dy);
  return [step(0.0008, 0.0058, d), id];
}

const RULES = {
  rubble: (x, y) => {
    // Field stone of all sizes, the joints raked back: broad lumps with thin ones packed between. Its edges wander, its faces are rough and flecked.
    const wx = (noise(x * 24, y * 24, 24, 7) - 0.5) * 0.012, wy = (noise(x * 24, y * 24, 24, 8) - 0.5) * 0.009;
    const [e, id] = packed(x + wx, y + wy, 32, 13, 1), g = fbm(x, y, 40, 5), f = noise(x * 256, y * 256, 256, 6), lump = hash(id, 9, 1);
    return [Math.min(e * 1.3, 1) * (0.03 + 0.018 * lump) + g * 0.012 + f * 0.0016, (0.62 + 0.38 * e) * (0.68 + 0.45 * hash(id, 3, 1)) * (0.74 + 0.36 * g + 0.16 * f), 0.5 * (1 - e) + e * (0.75 * hash(id, 5, 1) + 0.5 * g - 0.12)];
  },
  dry: (x, y) => RULES.rubble(x, y), // the light material makes no difference between a hedge laid dry and a wall with mortar in it
  ashlar: (x, y) => { const [h, b, w, e] = stones(x, y, 12, 6, 0.1, 0.05, 11), g = fbm(x, y, 64, 15); return [h * 0.015 + g * 0.008, (0.75 + 0.25 * e) * (0.75 + 0.25 * b) * (0.8 + 0.4 * g), w * 0.6 + 0.2]; },
  coursed: (x, y) => { // stone laid in rows, long ones and short, with pale pointing: the newer walls of Hugh Town
    const wx = (noise(x * 30, y * 30, 30, 91) - 0.5) * 0.004, [e, b, w] = stones(x + wx, y + wx, 22, 9, 0.42, 0.13, 92), g = fbm(x, y, 48, 93);
    return [e * 0.022 + g * 0.008, e * (0.42 + 0.5 * b) * (0.72 + 0.5 * g) + (1 - e) * 0.98, e * (0.15 + 0.8 * w) + (1 - e) * 0.45]; },
  squared: (x, y) => { // granite blocks roughly squared and laid in rows of uneven height, a tall one here and there split in two, the joints flush and pale: the old walls of Hugh Town
    const wx = (noise(x * 26, y * 26, 26, 101) - 0.5) * 0.010 + (noise(x * 90, y * 90, 90, 107) - 0.5) * 0.003, wy = (noise(x * 13, y * 13, 13, 108) - 0.5) * 0.016 + (noise(x * 90, y * 90, 90, 109) - 0.5) * 0.003;
    const [e, id] = blocks(((x + wx) % 1 + 1) % 1, ((y + wy) % 1 + 1) % 1), g = fbm(x, y, 44, 104), f = noise(x * 256, y * 256, 256, 105), b = hash(id, 3, 103), broad = fbm(x, y, 3, 106), rough = fbm(x, y, 18, 110);
    return [Math.min(1, e * 1.15) * 0.016 + e * rough * 0.022 + f * 0.0014, e * (0.66 + 0.36 * b) * (0.76 + 0.34 * g + 0.14 * f) * (0.88 + 0.24 * broad) + (1 - e) * (0.66 + 0.22 * g), 0.42 + (0.62 * hash(id, 5, 103) - 0.26) * e + 0.3 * (g - 0.5)]; },
  limewash: (x, y) => { const [h] = stones(x, y, 16, 11, 0.7, 0.4, 1), g = fbm(x, y, 8, 25); return [h * 0.03, 0.9 + 0.08 * h - 0.14 * g * g, 0.5]; },
  render: (x, y) => { const g = fbm(x, y, 4, 35), f = fbm(x, y, 64, 36); return [f * 0.004, 0.94 - 0.12 * g * g + 0.05 * f, 0.5]; },
  slate: (x, y) => { // courses 0.18 m, a slate about 0.25 m wide
    const r = 22, j = Math.floor(y * r), fy = y * r - j, off = hash(wrap(j, r), 1, 41), n = 16, i = Math.floor(x * n + off), fx = x * n + off - i, id = hash(wrap(i, n), wrap(j, r), 42);
    const gap = Math.min(step(0, 0.05, fx), step(0, 0.05, 1 - fx)) * step(0, 0.1, fy);
    return [(1 - fy) * 0.012 + id * 0.004 + gap * 0.004, (0.55 + 0.45 * gap) * (0.75 + 0.4 * id) * (0.85 + 0.3 * fbm(x, y, 16, 43)), hash(i, j, 44)]; },
  pantile: (x, y) => {
    const r = 12, n = 18, j = Math.floor(y * r), fy = y * r - j, fx = x * n - Math.floor(x * n), id = hash(wrap(Math.floor(x * n), n), wrap(j, r), 51), s = Math.sin(fx * Math.PI);
    return [s * 0.045 + (1 - fy) * 0.02, (0.5 + 0.5 * s) * (0.7 + 0.45 * id) * step(0, 0.12, fy) * (0.8 + 0.4 * fbm(x, y, 8, 52)), id]; },
  sheet: (x, y) => { const s = Math.sin(x * 2 * Math.PI * 28); return [s * 0.012, 0.8 + 0.12 * s - 0.25 * fbm(x, y, 6, 61) ** 2, 0.5]; },
  boards: (x, y) => { const n = 28, i = Math.floor(y * n), f = y * n - i; return [f * 0.012, (0.55 + 0.45 * step(0, 0.12, f)) * (0.8 + 0.25 * hash(wrap(i, n), 1, 71)) * (0.85 + 0.3 * noise(x * 8, y * 160, 160, 72)), hash(wrap(i, n), 2, 71)]; },
  concrete: (x, y) => { const g = fbm(x, y, 6, 81), f = fbm(x, y, 64, 82); return [f * 0.004, 0.72 + 0.3 * g + 0.15 * f, 0.4]; },
  glasshouse: (x, y) => { const bar = Math.max(1 - step(0.03, 0.06, Math.abs(((x * 7) % 1) - 0.5)), 1 - step(0.02, 0.04, Math.abs(((y * 5) % 1) - 0.5))); return [bar * 0.02, 0.45 + 0.55 * bar, 0.4]; },
};

export function makeTextures(size = N) {
  const data = new Uint8Array(size * size * 4 * LAYERS), h = new Float32Array(size * size);
  for (const [name, at] of Object.entries(LAYER)) {
    const base = size * size * 4 * at, rule = RULES[name];
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const o = j * size + i, [height, bright, warm] = rule((i + 0.5) / size, (j + 0.5) / size);
      h[o] = height; data[base + o * 4] = Math.min(255, bright * 200); data[base + o * 4 + 1] = warm * 255;
    }
    const k = size / M / 2;
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const o = j * size + i, dx = (h[j * size + wrap(i + 1, size)] - h[j * size + wrap(i - 1, size)]) * k, dy = (h[wrap(j + 1, size) * size + i] - h[wrap(j - 1, size) * size + i]) * k;
      const l = Math.hypot(dx, dy, 1);
      data[base + o * 4 + 2] = 127.5 - (dx / l) * 127.5; data[base + o * 4 + 3] = 127.5 - (dy / l) * 127.5;
    }
  }
  const t = new THREE.DataArrayTexture(data, size, size, LAYERS);
  Object.assign(t, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  return t;
}
