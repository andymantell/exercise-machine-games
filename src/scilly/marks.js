// Draws the sea marks: beacons on their rocks, buoys riding the sea, and every light with its own rhythm.
// The shapes are built here in metres, from photographs (docs/scilly-map.md, "Sea marks").
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { fromGrid } from '../app/grid.js';
import { rhythm, shine } from './lights.js';
import { BUOYS, BEACONS, LAMPS } from './marks-data.js';

const PAINT = { black: 0x17191a, yellow: 0xf2b705, red: 0xd9261c, green: 0x0b8f4a, white: 0xf1f1ec, concrete: 0x8d8778, cement: 0x9c927e, grey: 0x8a8f92, timber: 0xa39a88, rust: 0x5a4030 };
const LIT = { white: 0xfff4d8, red: 0xff3b2a, green: 0x35ff8a, yellow: 0xffc83a };
const UP = new THREE.Vector3(0, 1, 0);

// Shapes gathered into one mesh, each in its own flat colour.
class Parts {
  constructor() { this.list = []; }
  add(g, colour, x = 0, y = 0, z = 0) {
    g = g.index ? g.toNonIndexed() : g;
    g.deleteAttribute('uv');
    g.translate(x, y, z);
    const c = new THREE.Color(PAINT[colour] ?? colour), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(a, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    this.list.push(g);
    return this;
  }
  // A round body from y0 to y1, r0 at its foot and r1 at its head.
  tube(colour, r0, r1, y0, y1, sides = 16) { return this.add(new THREE.CylinderGeometry(r1, r0, y1 - y0, sides), colour, 0, (y0 + y1) / 2, 0); }
  ball(colour, r, y) { return this.add(new THREE.SphereGeometry(r, 16, 12), colour, 0, y, 0); }
  box(colour, l, h, w, x, y, z) { return this.add(new THREE.BoxGeometry(l, h, w), colour, x, y, z); }
  bar(colour, a, b, r) {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), g = new THREE.CylinderGeometry(r, r, d.length(), 6);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()));
    p.add(q).multiplyScalar(0.5);
    return this.add(g, colour, p.x, p.y, p.z);
  }
  plate(colour, outline, deep, y = 0) { // flat, facing +-z
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x, v]) => new THREE.Vector2(x, v))), { depth: deep, bevelEnabled: false });
    return this.add(g, colour, 0, y, -deep / 2);
  }
  // Two rails and rungs up one side of a column.
  ladder(colour, y0, y1, x) {
    for (const z of [-0.17, 0.17]) this.bar(colour, [x, y0, z], [x, y1, z], 0.025);
    for (let y = y0 + 0.15; y < y1; y += 0.3) this.bar(colour, [x, y, -0.17], [x, y, 0.17], 0.015);
    return this;
  }
  geometry() { return mergeGeometries(this.list); }
}

const poleTop = (ground = -9) => Math.max(4.6, ground + 3);

const cones = { north: [1, 1], south: [-1, -1], east: [1, -1], west: [-1, 1] }; // upper, lower: 1 points up
const CARDINAL = { north: ['black', 'yellow'], south: ['yellow', 'black'], east: ['black', 'yellow', 'black'], west: ['yellow', 'black', 'yellow'] }; // from the top
function topCones(p, kind, y, r = 0.38, h = 0.68, gap = 0.4) {
  cones[kind].forEach((up, i) => { const c = y + (1 - i) * (h + gap); p.tube('black', up > 0 ? r : 0.02, up > 0 ? 0.02 : r, c, c + h, 14); });
  return p.tube('black', 0.04, 0.04, y - 0.3, y + 2 * h + gap, 6);
}

// Buoys have the water at y = 0. The sizes are read off a photograph of the Hats buoy, taking its float as 3 m across.
const BUOY = {
  cardinal(kind) {
    const p = new Parts(), bands = CARDINAL[kind], tall = 2.45 / bands.length;
    p.tube('black', 1.42, 1.5, -0.6, 0.12, 28).tube('black', 1.5, 1.4, 0.12, 0.42, 28).tube(bands.at(-1), 0.47, 0.47, 0.42, 0.95);
    bands.forEach((c, i) => p.tube(c, 0.47, 0.47, 3.4 - (i + 1) * tall, 3.4 - i * tall));
    p.tube('black', 0.17, 0.17, 3.4, 3.62, 10).tube('white', 0.14, 0.12, 3.62, 3.86, 10);
    for (let i = 0; i < 4; i++) { const t = (i * Math.PI) / 2, x = Math.cos(t), z = Math.sin(t); p.bar(bands[0], [0.44 * x, 3.4, 0.44 * z], [0.44 * x, 3.85, 0.44 * z], 0.03).bar(bands[0], [0.44 * x, 3.85, 0.44 * z], [0.04 * x, 4.2, 0.04 * z], 0.03); }
    topCones(p, kind, 4.35);
    return { p, lamp: 3.75 };
  },
  // Estimated from the smaller of the two common sizes (2.3 m float, lamp 2.8 m up): no close photograph found.
  can: () => ({ p: new Parts().tube('red', 1.1, 1.15, -0.5, 0.35, 24).tube('red', 0.62, 0.62, 0.35, 2.35, 18).tube('grey', 0.12, 0.12, 2.35, 2.85, 8), lamp: 2.8 }),
  cone: () => ({ p: new Parts().tube('green', 1.1, 1.15, -0.5, 0.35, 24).tube('green', 0.85, 0.14, 0.35, 2.4, 18).tube('grey', 0.1, 0.1, 2.4, 2.85, 8), lamp: 2.8 }),
  waverider: () => ({ p: new Parts().ball('yellow', 0.45, 0.05).tube('black', 0.5, 0.5, -0.06, 0.06, 18).tube('white', 0.012, 0.008, 0.45, 2.2, 5), lamp: 0.75 }),
};

// The cast iron pattern Crow Rock and the Woolpack share: a ribbed cone with four legs, and a column with a ladder.
function castBase(p, colour, y, h) {
  p.tube(colour, 0.68, 0.36, y, y + h, 12);
  for (let i = 0; i < 4; i++) { const t = Math.PI / 4 + (i * Math.PI) / 2, x = Math.cos(t), z = Math.sin(t); p.bar(colour, [1.0 * x, y, 1.0 * z], [0.5 * x, y + h, 0.5 * z], 0.07); }
  return p.tube(colour, 0.55, 0.55, y + h, y + h + 0.5, 14);
}

// Beacons stand at their true height: y = 0 is mean sea level.
const BEACON = {
  crow() { // red and black, two balls: rises 8 m from its rock, scaled off the rock's surveyed width
    const y = 1.15, p = new Parts().tube('concrete', 1.1, 1.05, y - 3, y + 0.25, 20);
    castBase(p, 'black', y + 0.25, 2.55).tube('red', 0.4, 0.22, y + 3.3, y + 3.6, 14).tube('red', 0.2, 0.16, y + 3.6, y + 4.6, 12);
    p.tube('black', 0.15, 0.15, y + 4.6, y + 5.8, 10).tube('black', 0.36, 0.36, y + 5.8, y + 5.86, 12).ladder('black', y + 4.4, y + 5.8, 0.36).ladder('red', y + 3.3, y + 4.4, 0.42);
    p.tube('black', 0.05, 0.04, y + 5.86, y + 8.25, 8).ball('black', 0.36, y + 7.1).ball('black', 0.36, y + 8.0);
    p.bar('black', [0, y + 6.45, 0], [-0.45, y + 6.45, 0], 0.03).tube('white', 0.1, 0.1, y + 6.4, y + 6.7, 8);
    return p;
  },
  woolpack() {
    const y = -2.3, p = new Parts().tube('concrete', 1.1, 1.05, y - 2, y + 0.2, 20);
    castBase(p, 'green', y + 0.2, 2.7).tube('green', 0.17, 0.17, y + 3.3, y + 6.8, 12).ladder('green', y + 3.3, y + 6.3, 0.32);
    p.tube('green', 0.22, 0.22, y + 5, y + 5.1, 10).tube('green', 0.12, 0.12, y + 6.8, y + 7.1, 8);
    return p;
  },
  column: ({ colour, top }) => new Parts().tube('rust', 0.45, 0.45, -6, -0.6, 20).tube(colour, 0.45, 0.45, -0.6, top - 0.15, 20).tube(colour, 0.55, 0.55, top - 0.15, top, 20).tube('grey', 0.09, 0.09, top, top + 0.35, 8),
  // Their height is estimated: about 2 m clear of the highest tides, or 3 m out of the ground ashore.
  pile({ colour, topmark, light, ground = -9, post = colour }) {
    const p = new Parts(), top = poleTop(ground), r = 0.13;
    if (colour === 'east') { p.tube('black', r, r, -4, 1.6, 10).tube('yellow', r, r, 1.6, 3.1, 10).tube('black', r, r, 3.1, top, 10); topCones(p, 'east', top + 0.35, 0.25, 0.42, 0.12); } else p.tube(post, r, r, Math.max(-5, ground - 1), top, 10); // post: a pole that is not painted all down (P145, P134)
    if (topmark === 'cone') p.tube(colour, 0.32, 0.02, top, top + 0.6, 12);
    if (topmark === 'can') p.tube(colour, 0.26, 0.26, top, top + 0.55, 12);
    if (topmark === 'diamond') p.plate(colour, [[0, 0], [0.35, 0.35], [0, 0.7], [-0.35, 0.35]], 0.05, top);
    if (light) p.bar('grey', [0, top - 0.3, 0], [0.4, top - 0.3, 0], 0.03).add(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 8), 'white', 0.4, top - 0.15, 0);
    return p;
  },
  // A blade of concrete across the line to the old lighthouse, white with a black stripe to seaward. The survey gives
  // its length, its bearing and its head (16.3 m); photographs give the rest.
  walbert() {
    const p = new Parts(), y = 10.6, eave = 15.0, top = 16.3;
    p.box('cement', 5.9, 2.2, 1.7, 0, y - 1.1, 0).box('cement', 5.6, 0.5, 1.4, 0, y + 0.1, 0);
    p.plate('cement', [[-2.65, y], [2.65, y], [2.65, eave], [0, top], [-2.65, eave]], 1);
    for (const [a, b, c] of [[-2.65, -0.42, 'white'], [-0.42, 0.42, 'black'], [0.42, 2.65, 'white']]) {
      const e = (x) => top - (Math.abs(x) / 2.65) * (top - eave), line = [[a, y + 0.05], [b, y + 0.05], [b, e(b)], ...(c === 'black' ? [[0, top]] : []), [a, e(a)]];
      const g = new THREE.ShapeGeometry(new THREE.Shape(line.map(([x, v]) => new THREE.Vector2(x, v))));
      p.add(g, c, 0, 0, 0.51);
    }
    return p.turn(-55);
  },
  // The harbour's leading marks: a white triangle over a white board, and a dark cross on the skyline behind.
  triangle: () => new Parts().tube('white', 0.06, 0.06, 6, 12, 8).plate('white', [[-0.65, 10.8], [0.65, 10.8], [0, 12.2]], 0.06).plate('white', [[-0.8, 8.9], [0.25, 8.5], [0.8, 9.1], [0.1, 10], [-0.75, 9.7]], 0.06).turn(-82.7),
  cross() {
    const p = new Parts().tube('grey', 0.09, 0.09, 21, 29, 8);
    for (const s of [-1, 1]) p.bar('black', [-1.1 * s, 28.0, 0.06], [1.1 * s, 30.4, 0.06], 0.17);
    return p.turn(-82.7);
  },
};
// Turn what faces +z (south) to face a bearing: degrees clockwise from north.
Parts.prototype.turn = function turn(bearing) {
  for (const g of this.list) g.rotateY(((180 - bearing) * Math.PI) / 180);
  return this;
};

// Lamps are points that never shrink below a couple of pixels, so a light carries as far at sea as it should.
function lampMaterial(env) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uFogDensity: env.uniforms.uFogDensity, uDay: { value: 1 }, uPixel: { value: 1 } },
    vertexShader: `attribute vec3 color; attribute vec3 lamp; varying vec3 vC; uniform float uFogDensity, uDay, uPixel;
void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.0); float d = length(p.xyz);
  p.xyz *= max(0.0, d - lamp.y) / d; // out through the glass
  float air = exp(-0.6 * uFogDensity * d * uFogDensity * d);
  vC = color * lamp.x * air * mix(1.0, 0.3, uDay);
  gl_Position = projectionMatrix * p;
  gl_PointSize = lamp.x <= 0.0 ? 0.0 : uPixel * (clamp(500.0 / d, 0.0, 26.0) + mix(6.0, 2.5, uDay) * lamp.z);
}`,
    fragmentShader: `varying vec3 vC;
void main() { float r = 2.0 * length(gl_PointCoord - 0.5); if (r > 1.0) discard;
  float core = smoothstep(0.35, 0.0, r), halo = pow(1.0 - r, 3.0); gl_FragColor = vec4(vC * (core * 2.0 + halo * 0.7), 1.0); }`,
  });
}

const stands = (m, year) => year >= (m.from ?? 0) && year <= (m.to ?? Infinity);
const at = (m) => (m.e === undefined ? { x: m.x, z: m.z } : fromGrid(m.e, m.n));

export function createMarks({ year, env, renderer }) {
  const group = new THREE.Group(); group.name = 'sea marks';
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0, side: THREE.DoubleSide });
  const places = {}, lamps = [], afloat = [], fixed = [], s = {};
  const lamp = (m, y, x, z, more) => { if (m.light && year >= (m.litFrom ?? 0)) lamps.push({ x, z, y: m.light[2] ?? y, rhythm: rhythm(m.light[0], m.light[3]), colour: new THREE.Color(LIT[m.light[1]]), r: m.r ?? 0.35, power: m.power ?? 1, late: (m.id.length * 7.3 + x * 0.013) % 20, ...more }); };
  for (const m of [...BUOYS, ...BEACONS, ...LAMPS]) {
    if (!stands(m, year)) continue;
    const { x, z } = at(m);
    if (m.name) places[m.id] = { name: m.name, x, z };
    if (BUOYS.includes(m)) {
      const { p, lamp: y } = cones[m.kind] ? BUOY.cardinal(m.kind) : BUOY[m.kind](), mesh = new THREE.Mesh(p.geometry(), material);
      mesh.position.set(x, 0, z); mesh.rotation.y = (x * 0.7) % 6.28; mesh.castShadow = mesh.receiveShadow = true; mesh.name = m.name;
      group.add(mesh); afloat.push(mesh);
      lamp(m, y, x, z, { mesh, up: y });
    } else if (m.kind) {
      fixed.push(BEACON[m.kind](m).geometry().rotateY(m.turn ?? 0).translate(x, 0, z));
      lamp(m, poleTop(m.ground) - 0.05, x, z);
    } else lamp(m, 0, x, z);
  }
  if (fixed.length) { const mesh = new THREE.Mesh(mergeGeometries(fixed), material); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); }

  const n = lamps.length, g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), info = new Float32Array(n * 3), col = new Float32Array(n * 3);
  lamps.forEach((l, i) => { pos.set([l.x, l.y, l.z], i * 3); info.set([0, l.r, l.power], i * 3); l.colour.toArray(col, i * 3); });
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('lamp', new THREE.BufferAttribute(info, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const each = { spot: new THREE.InstancedBufferAttribute(pos, 3), lamp: new THREE.InstancedBufferAttribute(info, 3), color: new THREE.InstancedBufferAttribute(col, 3) }; (env.lights ??= {}).marks = { attributes: each, count: n }; // for their streaks on the sea (sea/streaks.js)
  const points = new THREE.Points(g, lampMaterial(env));
  points.frustumCulled = false; points.renderOrder = 6; points.name = 'lights'; group.add(points);

  const tip = new THREE.Vector3(), lean = new THREE.Quaternion(), normal = new THREE.Vector3(), turn = new THREE.Quaternion();
  return {
    group, places, lamps,
    dispose() { group.traverse((o) => o.geometry?.dispose()); material.dispose(); points.material.dispose(); },
    // sea and t may be missing (a tool with no sea): the buoys then sit at mean sea level.
    update(camera, sea, t = 0) {
      for (const b of afloat) {
        if (!sea || b.position.distanceToSquared(camera.position) > 3000 ** 2) { b.position.y = sea?.waves?.level ?? 0; continue; }
        const w = sea.sample(b.position.x, b.position.z, t, s);
        b.position.y = w.y;
        // A wide float leans with the water's slope, a little short of all of it.
        lean.setFromUnitVectors(UP, normal.set(w.nx * 0.7, 1, w.nz * 0.7).normalize());
        b.quaternion.copy(lean).multiply(turn.setFromAxisAngle(UP, (b.position.x * 0.7) % 6.28));
      }
      points.material.uniforms.uDay.value = env.uniforms.uNight ? 1 - env.uniforms.uNight.value : 1;
      points.material.uniforms.uPixel.value = renderer?.getPixelRatio() ?? 1;
      lamps.forEach((l, i) => {
        info[i * 3] = shine(l.rhythm, t + l.late);
        if (l.mesh) { tip.set(0, l.up, 0).applyQuaternion(l.mesh.quaternion).add(l.mesh.position).toArray(pos, i * 3); }
      });
      g.attributes.lamp.needsUpdate = g.attributes.position.needsUpdate = each.lamp.needsUpdate = each.spot.needsUpdate = true;
    },
  };
}
