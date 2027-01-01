// Hedges, trees and bushes, each where the LiDAR found it and as tall (tools/scenery/plants.py). Hedges are lumpy walls of
// leaves; trees and bushes are instances of a few clumps. Near ones are drawn full, far ones from a plainer clump.
import * as THREE from 'three';
import { greenery, LEAFY } from '../app/air.js';
import { PLANT, WIND, windUniforms } from '../app/wind.js';
import { groundTextures } from './ground.js';
import { CloseLeaves } from './leaves.js';
import planted from './made/gardens.gen.js';
import own from './made/own.gen.js';

const CELL = 320;
const rand = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// What a plant's own shape and shade are picked by: where it stands, never its place in the file, or every garden after it would change when one is planted elsewhere.
export const seedAt = (x, z) => Math.floor(rand(x * 2.37 + z * 11.93) * 1e6);

// Leaves for every plant: dark in the hollows, lit at the tips, with a ragged edge where the surface turns away.
// reach: within it leaves.js draws the plant and the lump here folds away, or for a hedge draws in behind the leaves.
function leafMaterial(env, noise, instanced, reach) {
  const m = greenery(new THREE.MeshLambertMaterial({ vertexColors: true }));
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uNoise: { value: noise }, ...windUniforms(env), uSkyHorizon: env.uniforms.uSkyHorizon, ...(reach && { uReach: reach }) });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWorld; varying vec3 vOut; varying float vCard; attribute float card; uniform vec4 uReach; ${WIND}\n${PLANT}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${instanced ? 'vec4 w0 = modelMatrix * instanceMatrix * vec4(position, 1.0); vOut = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);' : 'vec4 w0 = modelMatrix * vec4(position, 1.0); vOut = normal;'}
        vWorld = w0.xyz; vCard = card;${instanced ? reach ? ' if (distance(instanceMatrix[3].xyz, uReach.xyz) < uReach.w) transformed = vec3(0.0);' : '' : ' if (distance(position, uReach.xyz) < uReach.w) transformed -= normal * 0.5;'}${instanced ? `
        float away = distance(instanceMatrix[3].xyz, cameraPosition); if (away < 400.0 && transformed != vec3(0.0)) { // the wind, as leaves.js has it nearer to; farther off it could not be seen
          vec3 big = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)), root = instanceMatrix[3].xyz, to;
          ${reach ? 'to = leant(root, big.y, clamp(position.y, 0.0, 1.2));' : 'vec3 off = mat3(instanceMatrix) * (position - vec3(0.0, 0.7, 0.0)); to = length(position.xz) > 0.1 ? bent(root + vec3(0.0, 0.7 * big.y, 0.0), off, 0.9 / big.x) : vec3(0.0);'} // a palm: its head of leaves, each from the top of the trunk
          transformed += (transpose(mat3(instanceMatrix)) * to) / (big * big) * (1.0 - smoothstep(250.0, 400.0, away)); }` : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWorld; varying vec3 vOut; varying float vCard; uniform sampler2D uNoise; uniform vec3 uSkyHorizon;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 n0 = abs(vOut); vec2 q = n0.y > max(n0.x, n0.z) ? vWorld.xz : n0.x > n0.z ? vWorld.zy : vWorld.xy;
        vec4 a = texture2D(uNoise, q * 0.23), b = texture2D(uNoise, q * 0.71 + 0.3);
        float leaf = a.b * 0.55 + b.b * 0.45, dist = length(vWorld - cameraPosition);
        if (vCard < 0.5 && dist < 500.0 && abs(dot(normalize(vOut), normalize(cameraPosition - vWorld))) < (leaf < 0.55 ? 0.34 : 0.1) * (1.0 - dist / 500.0)) discard;
        diffuseColor.rgb *= (0.3 + 1.35 * smoothstep(0.25, 0.85, leaf)) * vec3(1.22, 1.1, 0.72); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.15, 0.6), a.r * 0.5); diffuseColor.rgb *= ${LEAFY};
        float bump = leaf * 0.8;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1);
          normal = normalize(abs(det) * normal - sign(det) * (dFdx(bump) * R1 + dFdy(bump) * R2) * exp(-dist * 0.01)); }`)
      .replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * uSkyHorizon * 0.32; // light through and between the leaves, so a wood against the sun is dark but not black
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `plants ${instanced} ${!!reach}`; // or three.js takes them for one program, and whichever is drawn first (a palm, say) keeps every lump from folding away
  return m;
}

// What shrubs and small trees are coloured like: silver-leaved ones (Olearia), dark waxy ones, and yellow-green ones, a few of a kind together. By eye from the
// photograph off Cruthers Hill (P226); which grows where is not known.
// Bramble and bracken grown through each other in one low dark cover, a little rust in it: the banks round St Martin's campsite (P817, P987). x and z from, x and z to.
const SCRUB = [[1740, -6070, 1897, -6004], [1897, -6075, 1969, -6052], [1986, -6074, 2018, -6019]];
// Grey willow and bramble that stands brown all winter, a little olive in it: the thicket behind the white house at Porthloo (P948, P133, P125, P930). x and z from, x and z to.
const CARR = [[936, -1158, 1004, -1088]];
export function shrub(x, z, n) {
  if (CARR.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1)) { const k = 0.5 * rand(Math.floor(x / 8) * 2.3 + Math.floor(z / 8) * 5.1) + 0.5 * rand(n); return k < 0.6 ? [0.108, 0.088, 0.062] : k < 0.85 ? [0.084, 0.074, 0.047] : [0.056, 0.068, 0.036]; }
  if (grown(x, z)) return scrubby(x, z, n);
  if (SCRUB.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1)) { const k = rand(Math.floor(x / 7) * 2.3 + Math.floor(z / 7) * 5.1) * 0.7 + rand(n) * 0.3; return k < 0.62 ? [0.036, 0.054, 0.021] : k < 0.84 ? [0.047, 0.064, 0.024] : [0.066, 0.056, 0.026]; }
  const t = 0.6 * rand(Math.floor(x / 9) * 3.1 + Math.floor(z / 9) * 7.7) + 0.4 * rand(n);
  return t < 0.45 ? [0.092, 0.125, 0.076] : t < 0.7 ? [0.042, 0.072, 0.028] : [0.055, 0.092, 0.027];
}

// Hedges of escallonia, dark and let grow, with small red flowers, where photographs show it: x and z from, x and z to, how much taller than the laser survey's.
const BLOOM = [[1916, -6152, 1926, -6109, 1.15]];
const flowering = (x, z) => BLOOM.find(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1);

// How far east that hedge may reach, by z: cut back where the old tractor and her trailers stand (DEAD in close.js), so that no leaves grow through them.
const TRIM = [[-6131, 1922.3], [-6123, 1922.35], [-6121.5, 1922.6], [-6118, 1922.65], [-6116, 1924.3], [-6114, 1923.7], [-6109, 1923.5]];
function trim(x, z) {
  const i = flowering(x, z) ? TRIM.findIndex(([at]) => at > z) : 0; if (i < 1) return Infinity;
  const [[z0, a], [z1, b]] = [TRIM[i - 1], TRIM[i]]; return a + ((b - a) * (z - z0)) / (z1 - z0);
}

// Hedges nobody clips, silver-leaved bushes and dark ones grown together into a ragged bank, where photographs show it: x and z from, x and z to.
const RAGGED = [[3006, -5352, 3042, -5298]]; // behind the boats and the pavilion on the cricket field by Par Beach (P807, P808)
const mixed = (x, z, k) => { const t = 0.5 * rand(Math.floor(x / 5) * 3.1 + Math.floor(z / 5) * 7.7) + 0.5 * rand(k); return t < 0.62 ? [0.062, 0.083, 0.051] : t < 0.85 ? [0.031, 0.049, 0.022] : [0.044, 0.066, 0.023]; };
// Field hedges let grow into scrub, dark and brown, no length of them level: the hillside above Porthloo's boat shed (P133, P930, P125). And the fields behind the boatyard, whose elm and willow stand bare and brown until May. x and z from, x and z to, how much of it is brown, and how much taller all of it stands (along the shore the tops keep close to the survey's). Cheaper than RAGGED: one bush after another, not three abreast.
const GROWN = [[985, -1415, 1136, -1180, 0.35], [1000, -1345, 1330, -1090, 0.68], [822, -1184, 934, -1100, 0.5, 0.35]];
const grown = (x, z) => GROWN.find(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
const scrubby = (x, z, k) => { const t = 0.55 * rand(Math.floor(x / 7) * 3.1 + Math.floor(z / 7) * 7.7) + 0.45 * rand(k), brown = grown(x, z)?.[4] ?? 0; return t < brown ? (t < brown * 0.5 ? [0.08, 0.066, 0.045] : [0.064, 0.056, 0.033]) : t < brown + (1 - brown) * 0.6 ? [0.036, 0.05, 0.024] : [0.05, 0.068, 0.037]; };
const ragged = (x, z) => RAGGED.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1);

// Runs of hedge as one mesh a cell, that follows the ground and the measured height: clipped square for most of its length, and here and there let go, round and bulged.
export function hedgeCells(data) {
  const cells = new Map(), round = [[-0.5, 0], [-0.56, 0.45], [-0.42, 0.85], [0, 1], [0.42, 0.85], [0.56, 0.45], [0.5, 0]], square = [[-0.5, 0], [-0.52, 0.5], [-0.46, 0.94], [0, 1], [0.46, 0.94], [0.52, 0.5], [0.5, 0]];
  for (let o = 0; o < data.length;) {
    const count = data[o++], pts = [];
    for (let i = 0; i < count; i++, o += 5) pts.push([data[o] / 2, data[o + 1] / 2, (data[o + 3] / 10) * (flowering(data[o] / 2, data[o + 1] / 2)?.[4] ?? 1), data[o + 4] / 10, data[o + 2] / 10]);
    const run = seedAt(pts[0][0], pts[0][1]); let hung = 0; // hung: bushes on this hedge so far
    if (pts.some(([x, z]) => ragged(x, z))) for (let i = pts.length - 1; i > 0; i--) { // a point every metre and a half, no two as high or as wide, or from afar it looks clipped
      const a = pts[i - 1], b = pts[i], many = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5)), more = [];
      for (let k = 0; k < many; k++) { const t = k / many, p = a.map((v, q) => v + (b[q] - v) * t); if (ragged(p[0], p[1])) { p[2] *= 0.7 + 0.28 * rand(run + i * 9 + k * 4); p[3] *= 0.78 + 0.3 * rand(run + i * 5 + k * 7); } more.push(p); }
      pts.splice(i - 1, 1, ...more);
    }
    else if (pts.some(([x, z]) => grown(x, z))) for (let i = pts.length - 1; i > 0; i--) { // every three metres or so higher or lower, wider or narrower
      const a = pts[i - 1], b = pts[i], many = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.6)), more = [];
      for (let k = 0; k < many; k++) { const t = k / many, p = a.map((v, q) => v + (b[q] - v) * t), r = rand(run + i * 9 + k * 4); p[2] *= 0.5 + 0.62 * r + (grown(p[0], p[1])?.[5] ?? 0) * (1 - 0.7 * r); p[3] *= 0.6 + 0.6 * rand(run + i * 5 + k * 7); more.push(p); }
      pts.splice(i - 1, 1, ...more);
    }
    const key = `${Math.floor(pts[0][0] / CELL)},${Math.floor(pts[0][1] / CELL)}`;
    if (!cells.has(key)) cells.set(key, { p: [], n: [], c: [], i: [], bush: [], tint: [], wall: [], shade: [], bloom: [], dark: [] });
    const m = cells.get(key), at = m.p.length / 3; let gone = 0; const tone = rand(run), [hx, hz] = pts[0], n = pts.length, agnes = hz > 0, martins = hx > 300 && hz < -5500, grey = tone > (agnes ? 0.5 : martins ? 0.72 : 0.93), bank = hx < -1600 && hz < -2800 && pts[0][2] < 1.3; // greyer on St Agnes, some silver on St Martin's, low brown banks on Bryher
    const loose = (x, z) => bank || !!grown(x, z) || !!flowering(x, z) || ragged(x, z) || rand(Math.floor(x / 11) * 5.3 + Math.floor(z / 11) * 2.9 + 17) < (agnes ? 0.7 : 0.28), hue = (x, z, k) => (flowering(x, z) ? [0.03, 0.05, 0.026] : ragged(x, z) ? mixed(x, z, k) : grown(x, z) ? scrubby(x, z, k) : bank ? [0.13, 0.12, 0.06] : grey && !martins ? [0.095, 0.125, 0.07] : shrub(...(loose(x, z) ? [x, z] : [hx, hz]), k)); // a clipped hedge was planted as one kind, end to end
    for (let i = 0; i < n; i++) {
      const [x, z, h, w, y] = pts[i], free = loose(x, z), ring = free ? round : square, a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, end = i === 0 || i === n - 1 ? 0.55 : 1;
      ring.forEach(([u, v], k) => {
        const j = free ? 0.8 + 0.4 * rand(run + i * 7 + k * 3) : 0.95 + 0.1 * rand(run + i * 7 + k * 3), s = u * w * j * end, t = v * h * (v > 0.5 ? (free ? 0.88 + 0.24 * rand(run + i * 5 + k) : 0.96 + 0.08 * rand(run + i * 5 + k)) : 1) * (0.75 + 0.25 * end);
        m.p.push(Math.min(x + nx * s, trim(x, z) - 0.2), y - 0.8 + t * (1 + 0.8 / h), z + nz * s);
        const l = Math.hypot(u * 2, v * 0.9); m.n.push((nx * u * 2) / l, (v * 0.9) / l, (nz * u * 2) / l);
        const d = free ? 0.45 + 0.55 * v : 0.35 + 0.65 * v ** 3, q = hue(x, z, run); m.c.push(q[0] * d, q[1] * d, q[2] * d);
      });
      if (i) for (let k = 0; k < 6; k++) { const e = at + (i - 1) * 7 + k; m.i.push(e, e + 1, e + 7, e + 1, e + 8, e + 7); }
      // what leaves.js hangs on it close to: lengths of clipped wall, one across each end of the run, or where it is let go a bush every so often
      const stand = (px, py, pz, ax, ay, az, H, half, v) => { const l = Math.hypot(ax, az), q = hue(px, pz, run); m.wall.push(ax, ay, az, 0, 0, H, 0, 0, (-az / l) * half, 0, (ax / l) * half, 0, px, py - 0.3, pz, 1); m.shade.push(q[0] * v, q[1] * v, q[2] * v); };
      if (!free && (i === 0 || i === n - 1)) stand(x + ((b[0] - a[0]) / L) * (i ? -0.3 : 0.3), y, z + ((b[1] - a[1]) / L) * (i ? -0.3 : 0.3), nx * w * 0.96, 0, nz * w * 0.96, h * 0.99 + 0.3, 0.38, 1);
      if (i < n - 1 && !free) {
        const dx = b[0] - x, dz = b[1] - z, parts = Math.max(1, Math.round(Math.hypot(dx, dz) / 1.4));
        for (let j = 0; j < parts; j++) { const t = (j + 0.5) / parts, r = rand(run + i * 13 + j), way = rand(run + i * 3 + j * 5) < 0.5 ? 1.08 : -1.08; stand(x + dx * t, y + (b[4] - y) * t, z + dz * t, (dx / parts) * way, ((b[4] - y) / parts) * way, (dz / parts) * way, (h + (b[2] - h) * t) * (0.97 + 0.07 * r) + 0.3, (w + (b[3] - w) * t) * 0.56, 0.88 + 0.26 * rand(run + i * 7 + j)); }
        continue;
      }
      for (const long = Math.hypot(b[0] - x, b[1] - z), step = Math.max(0.5, w * (ragged(x, z) ? 0.3 : 0.5)); i < n - 1; gone += step, hung += 3) {
        if (gone >= long) { gone -= long; break; }
        const t = gone / long, k = run + hung, X = x + (b[0] - x) * t, Z = z + (b[1] - z) * t, wide = w * (0.66 + 0.12 * rand(k)), over = Math.max(0, X + wide - trim(X, Z)) / 2, r = wide - over, H = (h + (b[2] - h) * t) * (0.98 + 0.2 * rand(k + 1)) + 0.4, turn = rand(k + 2) * 6.28, c = Math.cos(turn), s = Math.sin(turn), q = hue(X, Z, k), v = 0.85 + 0.35 * rand(k + 3);
        if (ragged(X, Z)) { // three smaller ones abreast, the outer ones lower, so that its face and its top are broken
          for (const [e, side] of [-1, 0, 1].entries()) { const R = w * (0.3 + 0.14 * rand(k + e + 6)), out = side * w * (0.3 + 0.1 * rand(k + e + 9)), up = H * (side ? 0.5 + 0.4 * rand(k + e + 12) : 0.76 + 0.24 * rand(k + 1)), g = hue(X + nx * out, Z + nz * out, k + e * 5 + 1), V = v * (0.8 + 0.4 * rand(k + e + 15)); m.bush.push(R * c, 0, -R * s, 0, 0, up, 0, 0, R * s, 0, R * c, 0, X + nx * out, y + (b[4] - y) * t - 0.4, Z + nz * out, 1); m.tint.push(g[0] * V, g[1] * V, g[2] * V); }
          continue;
        }
        const red = flowering(x, z) && rand(k + 5) > 0.12; if (flowering(x, z) && !red) q.splice(0, 3, 0.085, 0.105, 0.075); // a silver one here and there among them
        (red ? m.bloom : m.bush).push(r * c, 0, -r * s, 0, 0, H, 0, 0, r * s, 0, r * c, 0, X - over, y + (b[4] - y) * t - 0.4, Z, 1); (red ? m.dark : m.tint).push(q[0] * v, q[1] * v, q[2] * v);
      }
    }
  }
  return cells;
}

// A crown of 1 m radius standing on y = 0, 1 m tall: a few lobes, or a layered spread for the wind-cut pines.
// detail 1 close to, 0 for a few hundred metres, -1 a single lump for the far shore.
function crown(kind, seed, detail) {
  const p = [], n = [], c = [], cards = [], add = (g, cx, cy, cz, r, ry) => {
    const a = g.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = 0.82 + 0.36 * rand(Math.round(x * 50) * 3 + Math.round(y * 50) * 7 + Math.round(z * 50) * 13 + seed);
      const py = Math.max(kind === 2 ? -0.6 : 0.02, cy + y * ry * k); p.push(cx + x * r * k, py, cz + z * r * k);
      const w = kind === 2 ? Math.max(0, y) + 0.7 : y / 0.8 + 0.25, l = Math.hypot(x, w, z) || 1; n.push(x / l, w / l, z / l); const d = kind === 2 ? 0.8 + 0.2 * Math.max(0, py) : 0.4 + 0.6 * Math.min(1, py); c.push(d, d, d);
    }
  };
  const ball = new THREE.IcosahedronGeometry(1, Math.max(0, detail));
  if (kind === 3) { // a palm or cordyline: a bare stem, and a head of blades that arch over
    const blades = detail > 0 ? 22 : detail ? 7 : 11, tri = (q, s) => { for (const [x, y, z] of q) { cards[p.length / 3] = 1; p.push(x, y, z); n.push(x * 0.7, 0.7, z * 0.7); c.push(s, s, s); } };
    for (let i = 0; i < blades; i++) {
      const a = i * 2.4 + seed, up = rand(i + seed) * 0.9 - 0.15, x = Math.cos(a), z = Math.sin(a), w = detail < 0 ? 0.3 : 0.13, m = [x * 0.5, 0.72 + up * 0.3, z * 0.5], s = 0.75 + 0.5 * rand(i);
      const l = [m[0] - z * w, m[1], m[2] + x * w], r = [m[0] + z * w, m[1], m[2] - x * w], o = [0, 0.7, 0], e = [x * 0.95, 0.62 + up * 0.32, z * 0.95];
      tri([o, l, r], s * 0.7); tri([l, e, r], s); tri([o, r, l], s * 0.7); tri([l, r, e], s);
    }
    for (let i = 0; i < 4; i++) { const t = (k) => [Math.cos((k * Math.PI) / 2) * 0.07, Math.sin((k * Math.PI) / 2) * 0.07], [x0, z0] = t(i), [x1, z1] = t(i + 1); tri([[x1, 0, z1], [x0, 0, z0], [x0, 0.7, z0]], 0.8); tri([[x1, 0, z1], [x0, 0.7, z0], [x1, 0.7, z1]], 0.8); }
  } else if (detail < 0) add(ball, 0, kind === 2 ? 0.1 : kind === 1 ? 0.68 : 0.5, 0, 0.95, kind === 2 ? 0.9 : kind === 1 ? 0.34 : 0.52);
  else if (kind === 2) for (let i = 0; i < (detail ? 4 : 2); i++) add(ball, i ? Math.cos(i * 2.2 + seed) * 0.55 : 0, 0.1, i ? Math.sin(i * 2.2 + seed) * 0.55 : 0, i ? 0.62 : 0.8, i ? 0.6 + 0.2 * rand(i) : 0.9);
  else {
    const lobes = kind === 1 ? (detail ? 6 : 3) : detail ? 13 : 6;
    if (kind === 0) {
      add(ball, 0, 0.42, 0, 0.6, 0.34);
      for (let i = 0; i < lobes; i++) { // lumps of many sizes over a dome, none of them its middle
        const up = 1 - ((i + 0.5) / lobes) * 0.92, a = i * 2.4 + seed, e = Math.sqrt(1 - up * up), s = (detail ? 0.3 : 0.4) + 0.16 * rand(i * 5 + seed);
        add(ball, Math.cos(a) * e * 0.66, 0.36 + up * 0.36, Math.sin(a) * e * 0.66, s, s * 0.62);
      }
    } else for (let i = 0; i < lobes; i++) {
      const a = i * 2.4 + seed, r = i ? (kind === 1 ? 0.6 : 0.3 + 0.35 * rand(i * 3 + seed)) : 0, s = kind === 1 ? 0.5 - 0.02 * i : 0.6 - 0.045 * i; // a pine's head is flat, on a bare trunk
      add(ball, Math.cos(a) * r, kind === 1 ? 0.78 + 0.14 * rand(i + seed) : 0.4 + 0.36 * rand(i + seed) - (i ? 0.05 : -0.05), Math.sin(a) * r, s, kind === 1 ? 0.17 : 0.3 - 0.02 * i);
    }
    for (let i = 0, many = detail ? 230 : 46; i < many; i++) { // sprays of leaves standing out of it, which break its outline
      const flat = kind === 1, up = 1 - ((i + 0.5) / many) * (flat ? 0.75 : 1.02), a = i * 2.39996 + seed, e = Math.sqrt(Math.max(0, 1 - up * up)), j = 0.9 + 0.16 * rand(i + seed), w = (detail ? 0.08 : 0.15) * (0.7 + 0.7 * rand(i * 3 + seed));
      const q = [Math.cos(a) * e * j * 0.98, (flat ? 0.8 + up * 0.24 * j : 0.38 + up * 0.62 * j), Math.sin(a) * e * j * 0.98], t = rand(i * 7 + seed) * 6.28, s = [Math.cos(t) * w, 0.4 * w * Math.sin(t * 3), Math.sin(t) * w], v = [q[0] * w - s[2] * 0.9, (rand(i * 11 + seed) - 0.35) * 0.7 * w, q[2] * w + s[0] * 0.9], k = 0.45 + 0.6 * up * j;
      const A = [q[0] - s[0], q[1] - s[1], q[2] - s[2]], B = [q[0] + s[0], q[1] + s[1], q[2] + s[2]], D = [q[0] + v[0] * 1.4, q[1] + v[1] * 1.4, q[2] + v[2] * 1.4], l = Math.hypot(q[0], up + 0.4, q[2]);
      for (const f of [[A, B, D], [B, A, D]]) for (const o of f) { cards[p.length / 3] = 1; p.push(...o); n.push(q[0] / l, (up + 0.4) / l, q[2] / l); c.push(k, k, k); }
    }
    if (detail || kind === 1) {
      const trunk = new THREE.CylinderGeometry(0.04, kind === 1 ? 0.06 : 0.08, kind === 1 ? 0.84 : 0.7, 5, 1, true).toNonIndexed(), t = trunk.attributes;
      for (let i = 0; i < t.position.count; i++) { p.push(t.position.getX(i), t.position.getY(i) + (kind === 1 ? 0.42 : 0.33), t.position.getZ(i)); n.push(t.normal.getX(i), 0, t.normal.getZ(i)); c.push(1.1, 0.75, 0.9); }
    }
  }
  const size = kind === 3 || detail > 0 ? 1 : kind === 2 ? 1.09 : detail ? 1.1 : 1.04; for (let i = 0; i < p.length; i++) p[i] *= i % 3 !== 1 ? size : kind || detail > 0 ? 1 : detail ? 1.12 : 1.07; // as wide, and a tree as tall, as the full one, or a plant would shrink as one moves off
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('card', new THREE.Float32BufferAttribute(Array.from({ length: p.length / 3 }, (_, i) => cards[i] ?? 0), 1));
  return g;
}

export async function createPlants(ctx, load) {
  const [{ noise }, hedges, trees] = await Promise.all([groundTextures(), load('hedges.bin').then((r) => r.arrayBuffer()), load('trees.bin').then((r) => r.arrayBuffer())]);
  const group = new THREE.Group(), close = new CloseLeaves(ctx.env), solid = leafMaterial(ctx.env, noise, false, close.reach), many = leafMaterial(ctx.env, noise, true, close.reach), palm = leafMaterial(ctx.env, noise, true);
  group.add(close.group);
  const runs = hedgeCells(new Int16Array(hedges));
  for (const m of runs.values()) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(m.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(m.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(m.c, 3)); g.setIndex(m.i);
    group.add(new THREE.Mesh(g, solid));
    m.at = (g.computeBoundingSphere(), g.boundingSphere);
  }
  const d = new Int16Array(trees), cells = new Map();
  for (let i = 0; i < d.length; i += 6) {
    const key = `${Math.floor(d[i] / 2 / CELL)},${Math.floor(d[i + 1] / 2 / CELL)},${d[i + 5]}`;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(i);
  }
  const near = [0, 1, 2, 3].map((k) => crown(k, 3 + k, 1)), mid = [0, 1, 2, 3].map((k) => crown(k, 5 + k, 0)), far = [0, 1, 2, 3].map((k) => crown(k, 5 + k, -1));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color(), up = new THREE.Vector3(0, 1, 0), blocks = [];
  for (const [key, list] of cells) {
    const kind = +key.split(',')[2], levels = [near, mid, far].map((g) => new THREE.InstancedMesh(g[kind], kind === 3 ? palm : many, list.length)), [full] = levels;
    let k = 0;
    for (const i of list) {
      const x = d[i] / 2, z = d[i + 1] / 2, h = d[i + 3] / 10, r = d[i + 4] / 10, n = seedAt(x, z);
      P.set(x, d[i + 2] / 10 - 0.5, z); Q.setFromAxisAngle(up, rand(n) * 6.28); const wide = kind === 3 ? 1.5 / r : 0.85 + 0.35 * rand(n + 3); S.set(r * 1.25 * wide, h * 1.02 + 0.5, r * 1.25 * (kind === 3 ? wide : 2.05 - wide)); M.compose(P, Q, S);
      const v = 0.75 + 0.5 * rand(n + 9); const q = x > 1895.4 && x < 1898 && z > -6049 && z < -6019 ? [0.10, 0.060, 0.027] : shrub(x, z, n); /* rust-brown behind the lower field's wall at St Martin's campsite (P960) */ kind === 1 ? C.setRGB(0.043 * v, 0.066 * v, 0.033 * v) : kind === 2 || (kind === 0 && h < 6) ? C.setRGB(q[0] * v, q[1] * v, q[2] * v) : kind === 3 ? C.setRGB(0.13 * v, 0.18 * v, 0.08 * v) : C.setRGB(0.047 * v, 0.076 * v, 0.031 * v);
      full.setMatrixAt(k, M); full.setColorAt(k, C); k++;
    }
    full.computeBoundingSphere();
    for (const l of levels) { l.instanceColor = full.instanceColor; l.instanceMatrix = full.instanceMatrix; l.boundingSphere = full.boundingSphere; group.add(l); }
    blocks.push({ levels, full, kind, at: full.boundingSphere, wide: key.split(',').map((v, i) => (i < 2 ? Math.floor(v / 5) : v)).join() });
  }
  // The bushes of the gardens made by hand (garden.js), which draws only a small dark middle for each close to: a block a garden. The Karma hotel's came with it in 1989.
  const beds = Object.entries({ ...planted, ...own.gardens }).map(([name, rows]) => [name, Array.isArray(rows[0]) ? rows.filter((r) => r[0] === 'bush') : []]).filter(([, rows]) => rows.length).map(([name, rows]) => ({
    name, kind: 2, at: new THREE.Box3().setFromPoints(rows.map((r) => new THREE.Vector3(r[1], r[3], r[2]))).getBoundingSphere(new THREE.Sphere()), full: {
      instanceMatrix: { array: new Float32Array(rows.flatMap(([, x, z, y, size, turn, lift]) => { const r = size * 0.78, c = Math.cos(turn), s = Math.sin(turn); return [r * c, 0, -r * s, 0, 0, size * 0.86, 0, 0, r * s, 0, r * c, 0, x, y + (lift ?? 0) - 0.12, z, 1]; })) },
      instanceColor: { array: new Float32Array(rows.flatMap((r) => { const v = 0.8 + 0.5 * rand(r[1]); return rand(r[2]) < 0.3 ? [0.095 * v, 0.125 * v, 0.05 * v] : [0.05 * v, 0.085 * v, 0.032 * v]; })) } } }));
  const leafy = [...blocks, ...[...runs.values()].flatMap((m) => [[2, m.bush, m.tint], ['bloom', m.bloom, m.dark], ['wall', m.wall, m.shade]].map(([kind, place, tint]) => ({ kind, at: m.at, full: { instanceMatrix: { array: new Float32Array(place) }, instanceColor: { array: new Float32Array(tint) } } }))), ...beds];
  const early = leafy.filter((b) => b.name !== 'karma');
  // Past the leaves' reach each has a lump as big as its coat of leaves was: without one only the dark middle was left, half the size, till the garden's own far version took over.
  for (const b of beds) {
    const { instanceMatrix: at, instanceColor: tint } = b.full; b.lump = new THREE.InstancedMesh(mid[2], many, at.array.length / 16);
    b.lump.instanceMatrix = new THREE.InstancedBufferAttribute(at.array, 16); b.lump.instanceColor = new THREE.InstancedBufferAttribute(tint.array, 3); b.lump.computeBoundingSphere(); group.add(b.lump);
  }
  // Far off, five blocks by five are drawn as one, to save draw calls, and farther still some of them are left out:
  // they are put in a mixed order, so that those left are spread about.
  const wide = new Map();
  for (const b of blocks) { if (!wide.has(b.wide)) wide.set(b.wide, []); wide.get(b.wide).push(b); }
  const groups = [...wide.values()].map((parts) => {
    const kind = parts[0].kind, all = new THREE.InstancedMesh(far[kind], many, parts.reduce((s, b) => s + b.levels[0].count, 0)), join = (get) => { const a = new Float32Array(parts.reduce((s, b) => s + get(b).length, 0)); let o = 0; for (const b of parts) { a.set(get(b), o); o += get(b).length; } return a; };
    all.instanceMatrix = new THREE.InstancedBufferAttribute(join((b) => b.levels[0].instanceMatrix.array), 16); all.instanceColor = new THREE.InstancedBufferAttribute(join((b) => b.levels[0].instanceColor.array), 3);
    const m = all.instanceMatrix.array, c = all.instanceColor.array, swap = (a, w, i, j) => { for (let k = 0; k < w; k++) { const t = a[i * w + k]; a[i * w + k] = a[j * w + k]; a[j * w + k] = t; } };
    for (let i = all.count - 1; i > 0; i--) { const j = Math.floor(rand(i) * (i + 1)); swap(m, 16, i, j); swap(c, 3, i, j); }
    all.computeBoundingSphere(); group.add(all);
    return { parts, kind, all, count: all.count, at: all.boundingSphere };
  });
  let others = null, settled = null; // others: what is not chosen here; settled: where from, and how coarsely, update last chose
  return {
    group, close: close.group,
    update(camera) {
      close.update(camera.position, ctx.year < 1989 ? early : leafy, ctx.detail?.finer);
      const less = Math.min(1, ctx.detail?.finer ?? 1); // a slower machine has the coarser crowns nearer
      if (settled && settled.less === less && settled.p.distanceToSquared(camera.position) < 1) return; settled = { less, p: camera.position.clone() };
      for (const b of beds) b.lump.visible = b.at.center.distanceTo(camera.position) - b.at.radius < 450 && !(ctx.year < 1989 && b.name === 'karma');
      others ??= group.children.filter((o) => !groups.some((g) => g.all === o || g.parts.some((b) => b.levels.includes(o)))); const on = [...others];
      for (const g of groups) {
        const off = Math.max(0, g.at.center.distanceTo(camera.position) - g.at.radius), whole = off > 450;
        g.all.visible = whole && !(g.kind === 2 && off > 1100);
        g.all.count = Math.ceil(g.count * Math.min(1, Math.max(0.3, 1.35 - off / 2400)));
        for (const b of g.parts) {
          const gap = Math.max(0, b.at.center.distanceTo(camera.position) - b.at.radius), want = whole ? -1 : gap < 90 * less ? 0 : gap < 450 * less ? 1 : b.kind === 2 && gap > 1100 ? -1 : 2;
          b.levels.forEach((l, i) => { l.visible = i === want; if (l.visible) on.push(l); });
        }
        if (g.all.visible) on.push(g.all);
      }
      group.children = on; // only what shows, as three.js goes through them all several times a frame
    },
  };
}
