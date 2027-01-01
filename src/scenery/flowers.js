// Flowers standing near the eye, on every machine: narcissi in the rows of the islands' fields, and cushions of thrift on turf and rock by the sea. Where they are is in the map of
// kinds (flowerland.js), when they show is season.js, and beyond them the ground's own picture (ground.js) goes on. Placed a square of land at a time as the eye comes near, as
// bracken.js does. Sizes and how thick they stand are judged, by the narcissus fields of P1503 and P1505 and the thrift of P235.
import * as THREE from 'three';
import { greenery } from '../app/air.js';
import { WIND, windUniforms } from '../app/wind.js';
import { offStands } from './close.js';
import { ROW, SEASON_GLSL, STRIDE, codes, fieldCode, salty, season, wayOf } from './flowerland.js';
import { COVER, groundTextures } from './ground.js';
import { offPath } from './paths.js';
import { NARCISSI } from './season.js';
import { lin } from './parts.js';

const SIDE = 24, REACH = { narcissus: 95, thrift: 48 }; // m: a square of land; and how far each goes, times the detail setting
const LEVELS = { narcissus: [9, 32, Infinity], thrift: [7, 20, Infinity] }; // m out to which each drawing of a clump serves
const rand = (n) => { const s = Math.sin(n * 57.3 + 23.7) * 43758.5453; return s - Math.floor(s); };
const chance = (x, z, k) => { let v = (Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(k, 1442695041)) | 0; v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
const GREEN = 0, PETAL = 1, CUP = 2; // what a corner is part of

// part: [what, how light, which flower of the clump, 0 to 1]; hub: the middle its flower folds to when it is not out.
class Shape {
  constructor() { this.at = []; this.way = []; this.part = []; this.hub = []; this.index = []; }
  face(points, n, what, light, luck = 0, hub = null) { const o = this.at.length / 3, l = Math.hypot(...n); points.forEach((p, i) => { this.at.push(...p); this.way.push(...n.map((v) => v / l)); this.part.push(what, light[i] ?? light[0], luck); this.hub.push(...(hub ?? p)); }); for (let i = 2; i < points.length; i++) this.index.push(o, o + i - 1, o + i); }
  done() { const g = new THREE.BufferGeometry(); for (const [k, a] of [['position', this.at], ['normal', this.way], ['part', this.part], ['hub', this.hub]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, 3)); return g.setIndex(this.index); }
}

// A clump of narcissi, 1 high to its flowers: strap leaves, and heads of a few flowers looking mostly one way. level 0 by the eye to 2 far off.
export function narcissus(level) {
  const s = new Shape(), leaves = [22, 8, 4][level], heads = [9, 6, 3][level];
  for (let i = 0; i < leaves; i++) {
    const a = i * 2.4 + rand(i), c = Math.cos(a), z = Math.sin(a), r = 0.27 * Math.sqrt(i / leaves), lean = 0.12 + 0.34 * rand(i + 9), h = 0.66 + 0.3 * rand(i + 19), w = [0.016, 0.034, 0.1][level], x0 = c * r, z0 = z * r;
    const L = [x0 - z * w, -0.04, z0 + c * w], R = [x0 + z * w, -0.04, z0 - c * w], m = h * 0.62, l = lean * 0.4, n = [c * 0.5, 0.9, z * 0.5];
    if (level) { s.face([L, R, [x0 + c * lean, h, z0 + z * lean]], n, GREEN, [0.35, 0.35, 1.15]); continue; }
    const P = [x0 + c * l - z * w, m, z0 + z * l + c * w], Q = [x0 + c * l + z * w, m, z0 + z * l - c * w]; s.face([L, R, Q, P], n, GREEN, [0.3, 0.3, 0.9, 0.9]); s.face([P, Q, [x0 + c * lean, h, z0 + z * lean]], n, GREEN, [0.9, 0.9, 1.2]);
  }
  for (let i = 0; i < heads; i++) {
    const a = i * 2.4 + 1, r = 0.08 + 0.34 * rand(i + 31), H = [Math.cos(a) * r, 0.86 + 0.24 * rand(i + 41), Math.sin(a) * r], luck = (i + 0.5) / heads; if (!level) s.face([[H[0] * 0.5 - 0.008, 0.2, H[2] * 0.5], [H[0] * 0.5 + 0.008, 0.2, H[2] * 0.5], H], [0.3, 0.9, 0.3], GREEN, [0.7, 0.7, 1.2]);
    for (let q = 0, many = level ? 1 : 3; q < many; q++) {
      const f = 0.4 + (rand(i * 5 + q + 51) - 0.5) * 2.6, tip = 0.25 + 0.5 * rand(i * 3 + q + 61), c = Math.cos(f), z = Math.sin(f), R = [0.056, 0.115, 0.2][level], v = q * 2.1, at = many > 1 ? [H[0] - z * Math.cos(v) * 0.06, H[1] + Math.sin(v) * 0.05, H[2] + c * Math.cos(v) * 0.06] : H, l = Math.hypot(1, tip), n = [c / l, tip / l, z / l], up = [-c * n[1], Math.hypot(n[0], n[2]), -z * n[1]];
      const P = (t, k, out) => [0, 1, 2].map((j) => at[j] + [-z, 0, c][j] * k * Math.cos(t) + up[j] * k * Math.sin(t) + n[j] * out), lit = [n[0], n[1] + 0.6, n[2]];
      if (level === 2) { s.face([0, 1, 2, 3].map((j) => P(0.78 - j * 1.571, R, 0)), lit, PETAL, [1], luck, at); continue; }
      for (const turn of level ? [0.52] : [0.52, 1.57]) s.face([0, 1, 2].map((j) => P(turn - j * 2.094, R, turn > 1 ? 0.004 : 0)), lit, PETAL, [turn > 1 ? 1.05 : 0.92], luck, at);
      s.face([0, 1, 2].map((j) => P(1.2 - j * 2.094, R * 0.5, 0.012)), lit, CUP, [1], luck, at);
    }
  }
  return s.done();
}

// A cushion of thrift 1 across: close green needles under round heads on bare stalks.
export function cushion(level) {
  const s = new Shape(), n = [9, 6, 4][level], top = [0, 0.13, 0], rim = (i) => { const a = (i / n) * 6.2832, k = 0.46 * (0.85 + 0.3 * rand(i % n + 3)); return [Math.cos(a) * k, -0.03, Math.sin(a) * k]; };
  for (let i = 0; i < n; i++) { const a = rim(i), b = rim(i + 1); s.face([b, a, top], [a[0] + b[0], 1.2, a[2] + b[2]], GREEN, [0.55, 0.55, 1]); }
  for (let i = 0, many = [22, 9, 4][level]; i < many; i++) {
    const a = i * 2.39996 + 1, r = 0.46 * Math.sqrt((i + 0.5) / many), c = Math.cos(a), z = Math.sin(a), h = 0.26 + 0.17 * rand(i + 7), H = [c * r * 1.1, h, z * r * 1.1], R = [0.042, 0.07, 0.13][level], luck = ((i * 7) % many + 0.5) / many;
    if (!level) s.face([[c * r - 0.006, 0.05, z * r], [c * r + 0.006, 0.05, z * r], H], [c * 0.3, 0.9, z * 0.3], GREEN, [0.8, 0.8, 1.1], luck);
    const K = level ? 3 : 5, ring = (j) => { const t = (j / K) * 6.2832 + i; return [H[0] + Math.cos(t) * R, h - R * 0.35, H[2] + Math.sin(t) * R]; };
    for (let j = 0; j < K; j++) { const p = ring(j), q = ring(j + 1); s.face([q, p, [H[0], h + R * 0.55, H[2]]], [p[0] + q[0] - 2 * H[0], R * 1.6, p[2] + q[2] - 2 * H[2]], PETAL, [0.8, 0.8, 1.15], luck, H); }
  }
  return s.done();
}

// What stands in the square whose corner is x0, z0: x, y, z, turn for each, then size, its own luck and its kind. In a mixed order, so that the first few are spread about.
export function plantFlowers(x0, z0, { codeAt, noise, paths, heightAt, stands = [], onRock = () => false }) {
  const out = { narcissus: [], thrift: [] }, data = noise.image.data, N = noise.image.width, { CELL, X0, Z0 } = COVER;
  const tile = (x, z, scale, k) => { const u = x * scale * N - 0.5, v = z * scale * N - 0.5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, q = (p, r) => data[((((r % N) + N) % N) * N + (((p % N) + N) % N)) * 4 + k] / 255; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  for (let cz = z0; cz < z0 + SIDE; cz += CELL) for (let cx = x0; cx < x0 + SIDE; cx += CELL) {
    const code = codeAt(cx + 1, cz + 1), a = Math.round((cx - X0) / CELL), b = Math.round((cz - Z0) / CELL);
    const fields = new Set(); for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const c = codeAt(cx + 1 + p * CELL, cz + 1 + q * CELL); if (codes(c)) fields.add(c); }
    for (const field of fields) { // every clump whose place falls in this cell: the rows run on from one to the next
      const bulbs = codes(field);
      const [c, s] = wayOf(bulbs.way), us = [], vs = []; for (const [p, q] of [[0, 0], [CELL, 0], [0, CELL], [CELL, CELL]]) { us.push((cx + p) * c + (cz + q) * s); vs.push(-(cx + p) * s + (cz + q) * c); }
      for (let r = Math.ceil(Math.min(...vs) / ROW); r * ROW < Math.max(...vs); r++) for (let i = Math.ceil(Math.min(...us) / STRIDE); i * STRIDE < Math.max(...us); i++) {
        const u = i * STRIDE, v = r * ROW; if (Math.floor((u * c - v * s - cx) / CELL) || Math.floor((u * s + v * c - cz) / CELL)) continue;
        if (chance(i, r, 4) < 0.06) continue; const U = u + (chance(i, r, 1) - 0.5) * 0.2, V = v + (chance(i, r, 2) - 0.5) * 0.22, x = U * c - V * s, z = U * s + V * c;
        if (fieldCode((i, j) => codeAt(X0 + (i + 0.5) * CELL, Z0 + (j + 0.5) * CELL), (x - X0) / CELL, (z - Z0) / CELL) !== field) continue;
        if (offPath(paths, x, z) < 0.5 || offStands(stands, x, z) < 0.4) continue;
        out.narcissus.push([chance(i, r, 3), x, heightAt(x, z), z, (chance(i, r, 5) - 0.5) * 1.6 + 0.6, 0.42 * (0.84 + 0.32 * chance(i, r, 6)), chance(i, r, 7), bulbs.kind]);
      }
    }
    if (salty(code) && !fields.size) for (let k = 0; k < 40; k++) { // the same drifts as the ground shows (thriftAt)
      const x = cx + chance(a, b, k * 3) * CELL, z = cz + chance(a, b, k * 3 + 1) * CELL, drift = tile(x, z, 0.031, 2) * 0.45 + tile(x, z, 0.17, 0) * 0.35 + tile(x, z, 0.0071, 0) * 0.2, luck = chance(a, b, k * 3 + 2); if (Math.min(1, Math.max(0, (drift - 0.49) / 0.09)) * (code === 36 ? 0.4 : 0.8) < luck) continue;
      const y = heightAt(x, z); if (y < 4 || y > 27 || Math.abs(heightAt(x + 0.6, z) - heightAt(x - 0.6, z)) + Math.abs(heightAt(x, z + 0.6) - heightAt(x, z - 0.6)) > 1.1 || onRock(x, z) || offPath(paths, x, z) < 0.35 || offStands(stands, x, z) < 0.4) continue;
      out.thrift.push([chance(a, b, k + 200), x, y, z, luck * 40, 0.2 + 0.26 * chance(a, b, k + 300), chance(a, b, k + 400), 0]);
    }
  }
  const pack = (list) => { list.sort((p, q) => p[0] - q[0]); return { place: new Float32Array(list.flatMap((p) => p.slice(1, 5))), look: new Float32Array(list.flatMap((p) => p.slice(5))) }; };
  return { narcissus: pack(out.narcissus), thrift: pack(out.thrift) };
}

const CUPS = new Float32Array(NARCISSI.flatMap((n) => lin(n.cup).map((v) => v / 255)));
function material(env, kind, reach) {
  const m = greenery(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide })), bulbs = kind === 'narcissus';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uReach: reach, uCup: { value: CUPS }, ...windUniforms(env), uSkyHorizon: env.uniforms.uSkyHorizon, ...season });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 place; attribute vec3 look; attribute vec3 part; attribute vec3 hub; uniform float uReach; uniform vec3 uCup[${NARCISSI.length}]; varying vec3 vBlade; ${WIND} ${SEASON_GLSL}`)
      .replace('#include <beginnormal_vertex>', `
        float far = distance(place.xyz, cameraPosition), cs = cos(place.w), sn = sin(place.w); mat2 spin = mat2(cs, sn, -sn, cs); int which = int(look.z + 0.5);
        vec3 objectNormal = normalize(vec3(spin * normal.xz, normal.y)); if (part.x < 0.5) objectNormal = normalize(objectNormal + vec3(0.0, 1.0, 0.0));`)
      .replace('#include <begin_vertex>', `
        float mine = fract(part.z + look.y), full = ${bulbs ? 'uPetal[which].a' : 'uSeason.z'}, open = smoothstep(mine - 0.06, mine + 0.06, full * 1.12 - 0.06);
        vec3 local = mix(hub, position, part.x > 0.5 ? open : 1.0); float size = look.x * (1.0 - smoothstep(0.84, 1.0, far / uReach))${bulbs ? ' * smoothstep(0.0, 0.9, uSeason2.z)' : ''}, wide = look.x * (1.0 + 0.5 * smoothstep(0.35, 1.0, far / uReach)), up = clamp(local.y, 0.0, 1.0);
        vec3 transformed = vec3(spin * local.xz, local.y).xzy * vec3(wide, size, wide);
        // Blown over as the grass is (grass.js), but on stiffer stalks.
        float push = gust(place.xz) * uWind.z, blow = 1.0 - exp(-pow(push / 15.0, 1.5)), over = ${bulbs ? '0.6' : '0.35'} * (1.25 * blow + (0.04 + 0.16 * blow) * sin(uWind.w * 0.8 + look.y * 40.0 + part.z * 9.0) * min(1.0, push * 0.25)), high = transformed.y;
        transformed.y = mix(high, high * cos(over), up); transformed.xz += uWind.xy * max(high, 0.0) * sin(over) * 0.95 * up;
        transformed += place.xyz;
        vec3 c = part.x < 0.5 ? ${bulbs ? 'mix(vec3(0.050, 0.088, 0.028), vec3(0.040, 0.082, 0.040), look.y)' : 'mix(vec3(0.060, 0.082, 0.028), vec3(0.085, 0.098, 0.040), look.y)'} : part.x < 1.5 ? ${bulbs ? 'uPetal[which].rgb * 0.92' : 'mix(vec3(0.66, 0.29, 0.47), vec3(0.78, 0.45, 0.60), fract(mine * 7.0))'} : uCup[which] * 0.95;
        vBlade = c * part.y * (0.85 + 0.3 * look.y);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBlade; uniform vec3 uSkyHorizon;')
      .replace('#include <color_fragment>', 'diffuseColor.rgb = vBlade;')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal), nonPerturbedNormal = normal; float faceDirection = 1.0;')
      .replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * uSkyHorizon * 0.22;
        #if NUM_DIR_LIGHTS > 0
          outgoingLight += diffuseColor.rgb * directionalLights[0].color * 0.14 * pow(max(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.0), 2.0); // sun through the petals
        #endif
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `flowers ${kind}`;
  return m;
}

export async function createFlowers(ctx, heightAt, stands, stones) {
  const pictures = await groundTextures(), group = new THREE.Group(), squares = new Map(), seen = new THREE.Vector3(Infinity), chosen = { finer: 0, p: new THREE.Vector3(), what: '' }; group.name = 'grass'; // the photo (photo/capture.js) takes it as grass
  const sorts = Object.fromEntries([['narcissus', narcissus], ['thrift', cushion]].map(([k, make]) => { const reach = { value: 0 }; return [k, { shapes: [0, 1, 2].map(make), reach, stuff: material(ctx.env, k, reach) }]; }));
  let was = 0, left = [], fresh = true;
  const any = (x, z) => { for (let j = 2; j < SIDE; j += COVER.CELL) for (let i = 2; i < SIDE; i += COVER.CELL) if (pictures.codeAt(x + i, z + j) > 31) return true; return false; };
  const make = (i, j) => {
    const x = i * SIDE, z = j * SIDE, none = { ground: heightAt(x + SIDE / 2, z + SIDE / 2), meshes: [] }; if (!any(x, z)) return none;
    for (const [kind, { place, look }] of Object.entries(plantFlowers(x, z, { ...pictures, heightAt, stands, onRock: (x, z) => stones?.on(x, z) }))) {
      const many = place.length / 4; if (!many) continue; let low = Infinity, high = -Infinity; for (let k = 1; k < place.length; k += 4) { low = Math.min(low, place[k]); high = Math.max(high, place[k]); }
      const a = new THREE.InstancedBufferAttribute(place, 4), b = new THREE.InstancedBufferAttribute(look, 3), ball = new THREE.Sphere(new THREE.Vector3(x + SIDE / 2, (low + high) / 2, z + SIDE / 2), Math.hypot(SIDE * 0.75, (high - low) / 2 + 1));
      sorts[kind].shapes.forEach((s, level) => {
        const g = new THREE.InstancedBufferGeometry(); g.setIndex(s.index); for (const k in s.attributes) g.setAttribute(k, s.attributes[k]); g.setAttribute('place', a); g.setAttribute('look', b); g.boundingSphere = ball; g.instanceCount = many;
        const mesh = new THREE.Mesh(g, sorts[kind].stuff); mesh.name = 'grass'; mesh.receiveShadow = true; mesh.visible = false; mesh.matrixAutoUpdate = false; mesh.userData = { kind, level, many, ball }; none.meshes.push(mesh);
      });
    }
    return none;
  };
  const drop = (key) => { for (const m of squares.get(key).meshes) { group.remove(m); m.geometry.dispose(); } squares.delete(key); fresh = true; };
  // now: what season.js says of the day. Nothing is made, drawn or kept while none of them is up.
  function update(camera, now, all = false) {
    const on = { narcissus: now.leaf > 0.02, thrift: now.thrift > 0.02 }, what = `${on.narcissus} ${on.thrift}`, finer = Math.min(2, ctx.detail?.finer ?? 1), p = camera.position; group.visible = on.narcissus || on.thrift;
    if (!group.visible) { if (squares.size) { for (const key of [...squares.keys()]) drop(key); was = 0; group.children = []; } return; }
    for (const k in sorts) sorts[k].reach.value = REACH[k] * finer; const far = Math.max(...Object.keys(sorts).filter((k) => on[k]).map((k) => REACH[k])) * finer;
    if (was !== far || seen.distanceTo(p) > 6 || all) {
      was = far; seen.copy(p); left = []; const n = Math.ceil(far / SIDE), I = Math.floor(p.x / SIDE), J = Math.floor(p.z / SIDE);
      for (const [key, s] of squares) { const [i, j] = key.split(',').map(Number), x = (i + 0.5) * SIDE, z = (j + 0.5) * SIDE; if (Math.hypot(x - p.x, z - p.z) > far + 3 * SIDE || (s.meshes.length && Math.abs(heightAt(x, z) - s.ground) > 0.02)) drop(key); } // the land comes in more finely as the eye nears it
      for (let j = J - n; j <= J + n; j++) for (let i = I - n; i <= I + n; i++) { const d = Math.hypot((i + 0.5) * SIDE - p.x, (j + 0.5) * SIDE - p.z); if (d < far + SIDE * 0.7 && !squares.has(`${i},${j}`)) left.push([d, i, j]); }
      left.sort((a, b) => b[0] - a[0]);
    }
    for (let k = all ? Infinity : 2; k > 0 && left.length;) { const [, i, j] = left.pop(), s = make(i, j); squares.set(`${i},${j}`, s); if (s.meshes.length) { k--; fresh = true; } }
    if (!fresh && chosen.finer === finer && chosen.what === what && chosen.p.distanceToSquared(p) < 1) return; fresh = false; Object.assign(chosen, { finer, what }); chosen.p.copy(p); const shown = [];
    for (const s of squares.values()) for (const m of s.meshes) {
      const { kind, level, many, ball } = m.userData, d = Math.max(0, ball.center.distanceTo(p) - ball.radius), end = REACH[kind] * finer, want = !on[kind] || d > end ? -1 : LEVELS[kind].findIndex((out) => d < out * finer);
      m.visible = level === want; if (m.visible) { m.geometry.instanceCount = Math.ceil(many * (1 - 0.5 * Math.min(1, Math.max(0, d / end - 0.3) / 0.7))); shown.push(m); }
    }
    group.children = shown; // only what shows, as three.js goes through them all several times a frame
  }
  return { group, update, settle: async (camera, now) => update(camera, now, true) };
}
