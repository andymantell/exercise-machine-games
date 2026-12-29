// The body parts a crew is drawn from (crew.js poses them). Made in code: lengths in metres, an adult of about 1.78 m.
// Each part's own colour is white, tinted per person; vertex colours darken brows, eyes and lips within the head.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const bump = (d, w) => Math.exp(-(d * d) / (w * w));
const step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function tint(geo, r, g = r, b = r) {
  const n = geo.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.set([r, g, b], i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  geo.deleteAttribute('uv');
  return geo;
}
export const ball = (rx, ry, rz, x, y, z, w = 10, h = 8) => new THREE.SphereGeometry(1, w, h).scale(rx, ry, rz).translate(x, y, z);

// A point of the skull for a direction n from its middle. Faces +z.
function skull(n, out) {
  const { x: nx, y: ny, z: nz } = n;
  let x = nx * 0.077, y = ny * 0.118, z = nz * 0.097;
  if (ny < 0) { const j = (-ny) ** 1.6; x *= 1 - 0.3 * j; z = z * (1 - 0.22 * j) + 0.018 * j; } // the jaw narrows forward
  if (nz < 0) z *= 1.04;
  if (nz > 0) {
    const f = step(0.1, 0.6, nz);
    z += f * (0.019 * bump(x, 0.0125) * step(0.034, -0.012, y) * step(-0.034, -0.016, y)); // nose
    z -= f * 0.009 * (bump(x - 0.031, 0.017) + bump(x + 0.031, 0.017)) * bump(y - 0.016, 0.014); // eye sockets
    z += f * 0.004 * bump(y - 0.037, 0.012) + f * 0.004 * bump(y + 0.05, 0.012) * bump(x, 0.03); // brow, lips
    z += f * 0.008 * bump(y + 0.092, 0.02) * bump(x, 0.028); // chin
    x += Math.sign(nx) * f * 0.003 * bump(y + 0.004, 0.02); // cheekbones
  }
  return out.set(x, y, z);
}

function head() {
  const g = new THREE.SphereGeometry(1, 36, 28), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { skull(v.fromBufferAttribute(p, i), v); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  const bits = [tint(g, 1)];
  for (const s of [-1, 1]) {
    bits.push(tint(ball(0.0125, 0.0085, 0.009, s * 0.031, 0.015, 0.0765), 1.25, 1.4, 1.6)); // the white, against the skin's tint
    bits.push(tint(ball(0.0055, 0.006, 0.004, s * 0.031, 0.015, 0.0835, 8, 6), 0.09));
    bits.push(tint(ball(0.0145, 0.005, 0.009, s * 0.031, 0.0245, 0.0755), 0.86, 0.8, 0.78)); // upper lid
    bits.push(tint(ball(0.016, 0.0032, 0.006, s * 0.032, 0.037, 0.0835).rotateZ(-s * 0.06), 0.3, 0.24, 0.2)); // brow
    bits.push(tint(ball(0.008, 0.026, 0.016, s * 0.079, 0.006, -0.006).rotateZ(-s * 0.08), 0.97, 0.88, 0.85)); // ear
  }
  bits.push(tint(ball(0.021, 0.0042, 0.006, 0, -0.0475, 0.0855), 0.78, 0.5, 0.48));
  bits.push(tint(ball(0.016, 0.0045, 0.006, 0, -0.0545, 0.0845), 0.86, 0.6, 0.57));
  return mergeGeometries(bits).translate(0, 0.115, 0);
}

// Hair grown on the same skull: raised where there is hair, sunk out of sight where there is not.
function hair(long) {
  const g = new THREE.SphereGeometry(1, 40, 32), p = g.attributes.position, n = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    n.fromBufferAttribute(p, i);
    skull(n, v);
    const front = Math.max(0, n.z), a = Math.atan2(n.x, n.z);
    const line = front > 0.05 ? 0.12 + 0.5 * step(0.15, 0.75, front) + 0.05 * Math.sin(a * 5 + 1) : long ? -0.72 : -0.42 + 0.3 * step(-0.6, 0.05, n.z);
    const grown = step(line - 0.07, line + 0.09, n.y);
    const lock = 0.0035 * Math.sin(a * 13 + n.y * 5) + 0.002 * Math.sin(a * 29 - n.y * 9);
    const lift = -0.007 + grown * (0.018 + lock * step(1, 0.75, n.y) + 0.006 * Math.max(0, n.y) + (long ? 0.006 : 0));
    v.addScaledVector(n, lift);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  const bits = [tint(g, 1)];
  if (long) bits.push(tint(ball(0.026, 0.028, 0.026, 0, 0.02, -0.122), 0.95), tint(ball(0.022, 0.085, 0.024, 0, -0.06, -0.13), 0.9)); // tied back
  return mergeGeometries(bits).translate(0, 0.115, 0);
}

// Rings of an oval (half width, half depth, y, forward) joined into a closed tube.
export function rings(list, n = 22, square = 2.5) {
  const pos = [], idx = [];
  for (const [w, d, y, f = 0] of list) for (let j = 0; j < n; j++) {
    const a = (j / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** square + Math.abs(s) ** square) ** (-1 / square);
    pos.push(c * k * w, y, s * k * d + f);
  }
  for (let i = 0; i < list.length - 1; i++) for (let j = 0; j < n; j++) {
    const a = i * n + j, b = i * n + ((j + 1) % n);
    idx.push(a, a + n, b, b, a + n, b + n);
  }
  for (const [ring, y, flip] of [[0, list[0], 1], [list.length - 1, list.at(-1), 0]]) {
    const c = pos.length / 3;
    pos.push(0, y[2], y[3] ?? 0);
    for (let j = 0; j < n; j++) { const a = ring * n + j, b = ring * n + ((j + 1) % n); idx.push(...(flip ? [c, a, b] : [c, b, a])); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return tint(g, 1);
}

// Limbs run from the origin along +Y, one unit long, and are stretched to fit. [radius, y]
const limb = (list, n = 12) => rings(list.map(([r, y]) => [r, r, y]), n, 2);

// A closed hand round a bar along x: four fingers, a thumb and the back of the hand, which points along -y (the wrist).
function fist() {
  const bits = [ball(0.043, 0.026, 0.02, 0, -0.03, 0.014)];
  for (let i = 0; i < 4; i++) bits.push(new THREE.TorusGeometry(0.031, 0.0115, 6, 10, 4.3).rotateZ(-2.2).rotateY(Math.PI / 2).translate(-0.031 + i * 0.0205, 0, 0));
  bits.push(new THREE.TorusGeometry(0.031, 0.012, 6, 8, 2.4).rotateZ(-1.2).rotateY(-Math.PI / 2).translate(0.046, 0, 0));
  return tint(mergeVertices(mergeGeometries(bits.map((b) => { b.deleteAttribute('uv'); return b; }))), 1);
}

export const BODY = { upperArm: 0.3, foreArm: 0.27, thigh: 0.44, shin: 0.44, back: 0.49, shoulder: 0.168 };

export function figureParts() {
  return {
    torso: rings([[0.15, 0.115, -0.09], [0.166, 0.122, -0.03], [0.158, 0.112, 0.08], [0.153, 0.106, 0.18], [0.168, 0.115, 0.3, 0.006], [0.186, 0.12, 0.39, 0.008], [0.196, 0.108, 0.455, 0.002], [0.176, 0.084, 0.5, -0.006], [0.12, 0.068, 0.53, -0.01], [0.072, 0.06, 0.545, -0.006], [0.062, 0.056, 0.54, -0.004]]),
    neck: rings([[0.056, 0.058, -0.02, -0.006], [0.05, 0.053, 0.05], [0.052, 0.056, 0.11, 0.004]], 14, 2),
    head: head(), hairShort: hair(false), hairLong: hair(true),
    upperArm: limb([[0.02, -0.04], [0.047, 0], [0.05, 0.2], [0.048, 0.5], [0.041, 0.8], [0.039, 1], [0.02, 1.04]]),
    sleeve: limb([[0.02, -0.14], [0.048, -0.09], [0.06, 0.06], [0.062, 0.35], [0.064, 0.58], [0.056, 0.58], [0.05, 0.5]]),
    foreArm: limb([[0.02, -0.04], [0.039, 0], [0.045, 0.2], [0.041, 0.45], [0.03, 0.8], [0.026, 0.98], [0.02, 1.02]]),
    hand: fist(),
    thigh: limb([[0.03, -0.03], [0.078, 0], [0.08, 0.3], [0.07, 0.7], [0.056, 0.95], [0.052, 1], [0.03, 1.05]]),
    shorts: limb([[0.05, -0.1], [0.096, -0.04], [0.099, 0.2], [0.094, 0.5], [0.09, 0.68], [0.08, 0.68], [0.075, 0.6]], 14),
    shin: limb([[0.03, -0.04], [0.051, 0], [0.056, 0.22], [0.05, 0.5], [0.036, 0.85], [0.034, 1], [0.02, 1.03]]),
    foot: rings([[0.036, 0.05, -0.035, -0.03], [0.047, 0.135, -0.03, 0.055], [0.047, 0.135, 0, 0.055], [0.04, 0.105, 0.03, 0.03], [0.036, 0.05, 0.062, -0.03]], 16),
  };
}
