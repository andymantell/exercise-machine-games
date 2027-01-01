// The built things of one square of the map, as packed arrays ready for the graphics card. No three.js objects and no page,
// so it runs in squares-worker.js, in the page if workers fail, and in Node.
import { DataUtils } from 'three/src/extras/DataUtils.js';
import { addBuilding, unpack } from './buildings.js';
import { addLandmarks, addNearLandmarks } from './landmarks.js';
import { Mesh } from './mesh.js';
import { addQuays, quaysOf } from './quays.js';
import { setGarden } from './season.js';
import { addWall } from './walls.js';
import { windowsOf } from './windows.js';

export const CLOSE = 62.5, NEAR = 250, WIDE = 1000; // m: a side of the squares things are built in: beside the eye, near it, and far off
export const FAR = 0, LIGHT = 0.5, PLAIN = 1, DETAIL = 2, FINE = 3; // levels of detail (addBuilding)
export const LEAST = { [LIGHT]: 0.25, [PLAIN]: 0.1 }; // m: a level leaves out every face narrower than this, so it is for where this is a pixel or less (stream.js)

const keyOf = (x, z, side) => `${Math.floor(x / side)},${Math.floor(z / side)}`;
const sort = (list, side, at) => { const m = new Map(); for (const o of list) { const k = keyOf(...at(o), side); if (!m.has(k)) m.set(k, []); m.get(k).push(o); } return m; };
const stands = (row, year) => !((row[1] && year < row[1]) || (row[2] && year >= row[2]));

export class Squares {
  // The files buildings.json, quays.json and walls.json, read. broken(what, error): told of a building with a mistake in it, which then stands as the map alone has it. Without it the mistake is thrown.
  constructor({ buildings, quays, walls }, broken = null) {
    this.broken = broken; this.quays = quays; this.rows = {}; this.all = buildings.buildings;
    const corner = (r) => [(r[3] + r[11][0]) / 10, (r[4] + r[11][1]) / 10], post = (w) => [w[1] / 10, w[2] / 10];
    this.faced = walls.walls.filter((w) => w[0] >= 1);
    for (const side of [CLOSE, NEAR, WIDE]) this.rows[side] = sort(buildings.buildings, side, corner);
    this.fields = sort(walls.walls.filter((w) => w[0] === 0), WIDE, post);
    this.set = {};
  }

  // Landmarks, quays and faced walls: few, and the same at every level but for the landmarks made by hand (addNearLandmarks).
  special(side, year, season = '') {
    const old = this.set[side];
    if (old?.year === year && old.season === season) return old.cells;
    const cells = new Map(), into = { at: (x, z) => { const k = keyOf(x, z, side); if (!cells.has(k)) cells.set(k, new Mesh()); return cells.get(k); } };
    addLandmarks(into, year); addQuays(into, quaysOf(this.quays, year), year);
    for (const w of this.faced) addWall(into.at(w[1] / 10, w[2] / 10), w);
    this.set[side] = { year, season, cells };
    return cells;
  }

  // Which squares have anything in them in a year: { built: { side: [key] }, field: [key] }
  keys(year, season = '') {
    setGarden(season);
    const on = (side) => [...new Set([...this.special(side, year, season).keys(), ...[...this.rows[side]].filter(([, rows]) => rows.some((r) => stands(r, year))).map(([k]) => k)])];
    return { built: { [CLOSE]: on(CLOSE), [NEAR]: on(NEAR), [WIDE]: on(WIDE) }, field: [...this.fields.keys()] };
  }

  // Every window of a year (windows.js), for the light out of them.
  windows(year) { return windowsOf(this.all, year); }

  // kind 'built' or 'field'
  // season: what flowers in the gardens (season.js, gardenState), '' as modelled.
  build({ kind, key, side, level, year, season = '' }) {
    setGarden(season);
    const m = new Mesh(LEAST[level]); m.bare = true; // the washing is hung out elsewhere, on washing days (washing.js)
    if (kind === 'field') for (const w of this.fields.get(key) ?? []) addWall(m, w);
    else {
      append(m, this.special(side, year, season).get(key)); addNearLandmarks(m, year, level, (x, z) => keyOf(x, z, side) === key, (...a) => this.sound(...a));
      for (const r of this.rows[side].get(key) ?? []) if (stands(r, year)) this.sound(m, `building ${r[0]}`, () => addBuilding(m, unpack(r), level, year), () => addBuilding(m, unpack(r), FAR, year));
    }
    return pack(m);
  }

  // One thing of many in a square: a mistake in it must not take the rest with it, nor keep whoever waits for the square waiting for ever.
  sound(m, what, make, plainly) {
    const from = PARTS.map((k) => m[k].length);
    try { make(); } catch (e) {
      if (!this.broken) throw e;
      PARTS.forEach((k, i) => { m[k].length = from[i]; }); this.broken(what, e); plainly();
    }
  }
}

const PARTS = ['position', 'normal', 'color', 'uv', 'face', 'kind', 'index']; // of a Mesh

export const tell = (what, e) => console.error(`scenery: ${what} could not be built: ${e?.stack ?? e}`); // photo-tools' still.cjs stops at these words

function append(m, other) {
  if (!other) return;
  const at = m.vertices;
  for (const k of ['position', 'normal', 'color', 'uv', 'face', 'kind']) for (const v of other[k]) m[k].push(v);
  for (const i of other.index) m.index.push(at + i);
}

// 28 bytes a point in place of 47. Places are 16 bits either side of the middle, `scale` metres to 1.
export function pack(m) {
  const n = m.vertices, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity], p = m.position;
  for (let i = 0; i < p.length; i++) { const k = i % 3; if (p[i] < lo[k]) lo[k] = p[i]; if (p[i] > hi[k]) hi[k] = p[i]; }
  const middle = lo.map((v, i) => (v + hi[i]) / 2), scale = Math.max(...hi.map((v, i) => (v - lo[i]) / 2), 1);
  const position = new Int16Array(n * 4), normal = new Int8Array(n * 4), color = new Uint8Array(n * 4), face = new Uint16Array(n * 2);
  let radius = 0;
  for (let i = 0; i < n; i++) {
    let d = 0;
    for (let k = 0; k < 3; k++) {
      const v = p[i * 3 + k] - middle[k]; d += v * v;
      position[i * 4 + k] = Math.round((v / scale) * 32767); normal[i * 4 + k] = Math.round(m.normal[i * 3 + k] * 127); color[i * 4 + k] = m.color[i * 3 + k];
    }
    radius = Math.max(radius, d);
    for (let k = 0; k < 2; k++) face[i * 2 + k] = DataUtils.toHalfFloat(m.face[i * 2 + k]);
  }
  return { middle, scale, tops: n ? [lo[1], hi[1]] : null, radius: Math.sqrt(radius), position, normal, color, face, uv: new Float32Array(m.uv), kind: new Uint8Array(m.kind), index: n > 65535 ? new Uint32Array(m.index) : new Uint16Array(m.index) };
}
export const buffers = (a) => ['position', 'normal', 'color', 'face', 'uv', 'kind', 'index'].map((k) => a[k].buffer);
