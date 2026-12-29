// The people aboard the ferries: spectators on the benches, some on their feet, and someone at the wheel. They are a
// piece of their own, not part of the boats (docs/conventions.md): board() returns an Object3D to add to a boat that
// loadBoat() gave you, and it then goes where she goes. Two draw calls a boat.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { liveryFor } from '../schema.js';
import { SEATS } from './seats.js';

// What people wear on the water, by the first year it applies. From race-day photographs (docs/ferries.md): yellow
// oilskins among navy and brown in 1983, purple, teal and red waterproofs in the 1990s, paler clothes in 2008. The
// 1960s are estimated.
const COATS = [
  [1960, ['#3d4148', '#6b5c47', '#8a7c63', '#2b3752', '#c9bfa8', '#7a3b34', '#56604c', '#e6e0d2', '#4a4038']],
  [1975, ['#e0b12c', '#e0b12c', '#1f2c4c', '#6a4a35', '#b0402f', '#3c5d86', '#d9d2c2', '#556048', '#2f3338']],
  [1988, ['#5b3c8c', '#1d7f86', '#c22f35', '#24407c', '#1f2430', '#e3b92f', '#c9508a', '#2f6fb5', '#e9e7e2', '#3b6b45']],
  [2003, ['#e9e7e2', '#d98a9a', '#2b4f9b', '#1f2430', '#8fb6cf', '#c22f35', '#7f8c94', '#4f7a5b', '#e0762f', '#b7aecb']],
];
const LEGS = ['#2c3440', '#39414c', '#5d5a4e', '#1e2126', '#7a705c', '#334a6b'];
const SKIN = ['#e2b08f', '#d9a07c', '#eac0a2', '#c98f6b', '#e6b596', '#8d5a3c'];
const HAIR = ['#3a2a1e', '#1f1a17', '#6b4a2c', '#a5803f', '#9a948b', '#cfc9bf', '#4b3424'];
const last = (list, year) => (list.filter(([from]) => from <= year).at(-1) ?? list[0])[1];

// --- The figures ---------------------------------------------------------------------------------------------------
const COAT = 0, LEG = 1, FLESH = 2, TOP = 3; // `part`: which of a person's four colours a corner takes
const SHOULDER = 0.46, HIP = 0.09;

// g, coloured as `part`; `move`: 1 and 2 swing with the port and starboard arm, 3 turns with the head.
function piece(g, part, move = 0) {
  g = g.index ? g.toNonIndexed() : g;
  g.deleteAttribute('uv');
  const n = g.attributes.position.count, a = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { a[2 * i] = part; a[2 * i + 1] = move; }
  g.setAttribute('part', new THREE.BufferAttribute(a, 2));
  return g;
}
function limb(a, b, r0, r1) {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length();
  const g = new THREE.CylinderGeometry(r1, r0, l, 6, 1).translate(0, l / 2, 0);
  return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(...a);
}
const lathe = (p, n) => new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), n);

// Origin at the seat, or at the feet of someone standing; facing +Z.
function figure(standing) {
  const h = standing ? 0.88 : HIP, out = [];
  out.push(piece(lathe([[0.001, -0.07], [0.16, -0.05], [0.17, 0.12], [0.19, 0.36], [0.17, 0.47], [0.075, 0.53], [0.06, 0.58]], 9).scale(1.12, 1, 0.74).translate(0, h, 0), COAT));
  out.push(piece(new THREE.SphereGeometry(0.1, 9, 7).scale(0.88, 1.18, 1).translate(0, h + 0.68, 0.015), FLESH, 3));
  out.push(piece(new THREE.SphereGeometry(0.114, 10, 4, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(0.94, 1.16, 1.06).rotateX(-0.5).translate(0, h + 0.692, 0.004), TOP, 3));
  for (const s of [1, -1]) {
    const elbow = [s * 0.235, h + SHOULDER - 0.27, -0.03], hand = standing ? [s * 0.2, h + 0.0, 0.16] : [s * 0.1, h + 0.1, 0.27];
    out.push(piece(limb([s * 0.19, h + SHOULDER, 0], elbow, 0.06, 0.05), COAT, s > 0 ? 1 : 2));
    out.push(piece(limb(elbow, hand, 0.05, 0.038), COAT, s > 0 ? 1 : 2));
    out.push(piece(new THREE.SphereGeometry(0.045, 6, 4).translate(...hand), FLESH, s > 0 ? 1 : 2));
    if (standing) {
      out.push(piece(limb([s * 0.09, 0.05, 0], [s * 0.09, h, 0], 0.055, 0.085), LEG));
    } else {
      const knee = [s * 0.12, 0.08, 0.43];
      out.push(piece(limb([s * 0.09, HIP, 0], knee, 0.088, 0.065), LEG));
      out.push(piece(limb([s * 0.12, -0.36, 0.4], knee, 0.05, 0.062), LEG));
    }
    out.push(piece(new THREE.BoxGeometry(0.1, 0.08, 0.26).translate(s * (standing ? 0.09 : 0.12), standing ? 0.04 : -0.39, standing ? 0.05 : 0.46), LEG));
  }
  const g = mergeGeometries(out);
  g.userData.hip = h;
  return g;
}

// Each person's colours and pose are read from their own attributes. pose: port arm, starboard arm (radians up from
// hanging), head turn, and when in the rhythm they move.
const time = { value: 0 };
let shared;
function material() {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.85 });
  m.name = 'people';
  m.onBeforeCompile = (s) => {
    s.uniforms.uPeople = time;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec2 part; attribute vec3 coat, legs, skin, hair; attribute vec4 pose; attribute float hip;
      uniform float uPeople; varying vec3 vPerson;
      vec3 stir(vec3 p, bool point) {
        float t = uPeople + pose.w * 40.0;
        if (part.y > 2.5) { float a = pose.z + 0.18 * sin(t * 0.7), c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
        if (part.y > 0.5) {
          float up = part.y < 1.5 ? pose.x : pose.y;
          float a = -up * (0.86 + 0.14 * sin(t * (up > 1.8 ? 7.0 : 1.1))), c = cos(a), s = sin(a);
          vec3 o = point ? vec3(0.0, hip + ${SHOULDER.toFixed(2)}, 0.0) : vec3(0.0);
          p -= o; p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z) + o;
        }
        return p;
      }`)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = stir(normal, false);')
      .replace('#include <begin_vertex>', `vec3 transformed = stir(position, true);
      vPerson = part.x < 0.5 ? coat : part.x < 1.5 ? legs : part.x < 2.5 ? skin : hair;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPerson;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb *= vPerson;');
  };
  return m;
}
const parts = () => (shared ??= { sit: figure(false), stand: figure(true), mat: material() });

const rng = (seed) => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const modelKey = (b, year) => (liveryFor(b, year)?.url ?? b.model?.url ?? '').split('/').pop().replace('.glb', '');

// Where everyone is: [{ x, y, z, yaw, stand, crew }]. full: how many of the seats are taken, 0 to 1. towards: which
// side the race is on, +1 to port (+X), -1 to starboard, 0 for neither.
export function places(b, year, { seed = 1, full = 0.8, towards = 0 } = {}) {
  const at = liveryFor(b, year)?.seats ?? b.seats ?? SEATS[modelKey(b, year)], rnd = rng(seed + 1), out = [];
  if (!at) return out;
  for (const [x, y, z, yaw, up] of at.seats) {
    if (rnd() > full) continue;
    if (up) { out.push({ x, y, z, yaw: towards ? towards * (Math.PI / 2) + (rnd() - 0.5) * 1.3 : yaw, stand: true }); continue; } // a place to stand
    // In the photographs about a third are on their feet, in the open well. Nobody stands in a saloon or on a roof.
    const stand = y < 1.2 && rnd() < 0.34;
    if (!stand) { out.push({ x, y, z, yaw: yaw + (rnd() - 0.5) * 0.4, stand }); continue; }
    const face = towards ? towards * (Math.PI / 2) + (rnd() - 0.5) * 1.3 : yaw + (rnd() - 0.5);
    out.push({ x: x + Math.sin(yaw) * 0.42, y: y - 0.43, z: z + Math.cos(yaw) * 0.42, yaw: face, stand });
  }
  if (at.helm) { const [x, y, z, yaw] = at.helm; out.push({ x, y, z, yaw, stand: true, crew: true }); }
  return out;
}

// The people for boat b in a year, to be added to the object loadBoat(b, year) returned. cheer: how many of them have
// an arm in the air, 0 to 1. wear: { coat, legs, hair }, one colour each for everyone aboard, for a crew in uniform. Null for a boat with no seats on record.
export function board(b, year, options = {}) {
  const list = places(b, year, options);
  if (!list.length) return null;
  const { seed = 1, towards = 0, cheer = 0.12, wear = {} } = options, rnd = rng(seed + 77), pick = (a) => a[Math.floor(rnd() * a.length)];
  const coats = last(COATS, year), P = parts(), group = new THREE.Group();
  group.name = 'passengers';
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  for (const stand of [false, true]) {
    const some = list.filter((p) => p.stand === stand), n = some.length;
    if (!n) continue;
    const src = stand ? P.stand : P.sit, g = new THREE.BufferGeometry();
    for (const k of ['position', 'normal', 'part']) g.setAttribute(k, src.attributes[k]);
    const own = Object.fromEntries([['coat', 3], ['legs', 3], ['skin', 3], ['hair', 3], ['pose', 4], ['hip', 1]].map(([k, w]) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(n * w), w); g.setAttribute(k, a); return [k, a];
    }));
    const mesh = new THREE.InstancedMesh(g, P.mat, n);
    some.forEach((p, i) => {
      const child = !p.crew && rnd() < 0.12, k = child ? 0.68 + 0.14 * rnd() : 0.94 + 0.12 * rnd();
      mesh.setMatrixAt(i, m.compose(new THREE.Vector3(p.x, p.y, p.z), q.setFromAxisAngle(up, p.yaw), new THREE.Vector3(k, k, k)));
      const coat = p.crew ? '#1f2c4c' : pick(coats);
      const worn = 0.82 + 0.18 * rnd(); // salt and sun
      for (const [name, hex] of [['coat', coat], ['legs', pick(LEGS)], ['skin', pick(SKIN)], ['hair', rnd() < 0.22 ? pick(coats) : pick(HAIR)]]) { // a fifth have a hat or a hood up
        c.set(wear[name] ?? hex);
        if (name !== 'skin') { const l = 0.3 * c.r + 0.59 * c.g + 0.11 * c.b, f = 0.72; c.setRGB((l + (c.r - l) * f) * worn, (l + (c.g - l) * f) * worn, (l + (c.b - l) * f) * worn); }
        own[name].setXYZ(i, c.r, c.g, c.b);
      }
      // Heads turn towards the race as far as necks go.
      let turn = (rnd() - 0.5) * 0.9;
      if (towards && !p.crew) { const d = towards * (Math.PI / 2) - p.yaw; turn = Math.max(-1.1, Math.min(1.1, Math.atan2(Math.sin(d), Math.cos(d)) + (rnd() - 0.5) * 0.7)); }
      const r = rnd(), wave = !p.crew && r < cheer, camera = !p.crew && !wave && r < cheer + 0.1;
      own.pose.setXYZW(i, p.crew ? 0.75 : camera ? 1.25 : wave ? 2.6 : 0.08, p.crew ? 0.75 : camera ? 1.25 : wave && r < cheer * 0.4 ? 2.5 : 0.08, turn, rnd());
      own.hip.setX(i, src.userData.hip);
    });
    mesh.castShadow = true;
    mesh.onBeforeRender = () => { time.value = performance.now() / 1000; };
    group.add(mesh);
  }
  return group;
}
