// One aircraft as it is drawn: her body, what goes round, her wheels where they fold, her registration and her lights. Built by tools/air; where she is comes from day.js.
// Her own axes: +Z ahead, +X to port, +Y up, from the ground under her main wheels.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mirror } from '../scenery/close.js';
import LETTERS from './letters.gen.js';
import REGS from './regs.gen.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const base = import.meta.env?.BASE_URL ?? './', files = new Map();
const fetchPart = (name) => { if (!files.has(name)) files.set(name, loader.loadAsync(`${base}models/air/${name}.glb`).then((g) => { let mesh = null; g.scene.updateMatrixWorld(true); g.scene.traverse((o) => { if (o.isMesh) mesh = o; }); return { geometry: mesh.geometry, material: mesh.material, matrix: mesh.matrixWorld.clone() }; }, (e) => { files.delete(name); throw e; })); return files.get(name); };
const REACH = 130, FINE = 1.3; // m at detail 1 within which the full model is drawn, and the least detail that gets it at all (as boats/load.js)

// turns: [part, where its middle is, its rim's radius, the hub's, turns a second at full power and standing by, which way it faces]
const PROP = (part, x, y, z, r, hub, rate, way) => ({ part, at: [x, y, z], r, hub, rate, idle: rate * 0.55, way });
export const KINDS = {
  twinotter: { body: 'twinotter', regs: 'twinotter', ink: '#1d3f86', turns: [PROP('prop3', 2.79, 2.8, 2.71, 1.295, 0.29, 31, 1), PROP('prop3', -2.79, 2.8, 2.71, 1.295, 0.29, 31, 1)], tips: [9.9, 3.25, -0.5], tail: [0, 5.5, -9.6], beacon: [0, 5.93, -8.2], lamp: [[2.79, 2.35, 2.2], [-2.79, 2.35, 2.2]] },
  islander: { body: 'islander', regs: 'islander', ink: '#1d3f86', turns: [PROP('prop2', 1.805, 1.56, 1.68, 1.02, 0.21, 40, 1), PROP('prop2', -1.805, 1.56, 1.68, 1.02, 0.21, 40, 1)], tips: [7.45, 1.95, -0.9], tail: [0, 1.9, -6.5], beacon: [0, 4.37, -5.6], lamp: [] },
  helicopter: { body: 's76', regs: 's76', ink: '#16181c', gear: 's76gear', turns: [{ part: 's76rotor', at: [0, 3.2, 1.37], r: 6.705, hub: 0, rate: 4.9, idle: 4.2, way: 1, flat: true }, { part: 's76tail', at: [0.47, 3.16, -6.67], r: 1.22, hub: 0.16, rate: 26, idle: 22, way: 1, side: true }], tips: [1.53, 1.66, -5.6], tail: [0, 3.2, -7.3], beacon: [0, 3.68, -6.7], lamp: [[0, 0.75, 5.2]] },
};
const RED_TAILS = ['G-BIHO', 'G-BUBN']; // their bands are red in photographs where the others' are orange

// The disc that blades make when they are too quick to see: dark and thin, a little denser towards the hub.
const discs = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uHow: { value: 1 } }, vertexShader: 'varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'varying vec2 p; uniform float uHow; void main() { float r = length(p); if (r > 1.0) discard; gl_FragColor = vec4(vec3(0.05), uHow * mix(0.26, 0.1, r) * smoothstep(1.0, 0.97, r)); }' });
const disc = new THREE.CircleGeometry(1, 48);

// A registration as a picture: dark letters on nothing. The letters are narrowed until the word is as wide as where it goes.
function lettered(word, ink, shape) {
  const H = 128, W = Math.round(H * shape), c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d'); g.fillStyle = g.strokeStyle = ink;
  const long = [...word].reduce((s, l) => s + LETTERS[l][0], 0), k = (H - 12) / 1000, across = Math.min(k, (W - 10) / long); g.translate((W - long * across) / 2, 6); g.scale(across, k); g.lineWidth = 55; g.lineJoin = 'miter';
  for (const l of word) { const p = new Path2D(LETTERS[l][1]); g.fill(p); g.stroke(p); g.translate(LETTERS[l][0], 0); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function plate(grid) { // the grid of regs.gen.js as a sheet
  const g = new THREE.BufferGeometry(), uv = [], index = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) { uv.push(i / 10, j / 3); if (i < 10 && j < 3) { const a = j * 11 + i; index.push(a, a + 1, a + 12, a, a + 12, a + 11); } }
  g.setAttribute('position', new THREE.Float32BufferAttribute(grid, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals(); return g;
}
const glow = (() => { let t = null; return () => { if (t) return t; const n = 64, d = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const r = Math.hypot(i - n / 2 + 0.5, j - n / 2 + 0.5) / (n / 2), a = Math.max(0, 1 - r); d.fill(255, (j * n + i) * 4, (j * n + i) * 4 + 3); d[(j * n + i) * 4 + 3] = Math.round(255 * Math.min(1, a ** 3 + (r < 0.16 ? 1 : 0))); } t = new THREE.DataTexture(d, n, n); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }; })();

export class Craft {
  constructor(kind, { env, detail }) {
    const K = KINDS[kind]; Object.assign(this, { kind, K, env, detail, reg: null, spin: 0, wheels: 1, red: { value: 0 } });
    this.group = new THREE.Group(); this.group.rotation.order = 'YXZ'; this.group.name = kind; this.group.visible = false; this.body = new THREE.Group(); this.group.add(this.body);
    this.levels = { lite: this.made('-lite'), full: null };
    this.turners = K.turns.map((t) => { const g = new THREE.Group(); g.position.set(...t.at); if (t.flat) g.rotation.x = -Math.PI / 2; if (t.side) g.rotation.y = Math.PI / 2; const d = new THREE.Mesh(disc, discs.clone()); d.scale.setScalar(t.r); d.renderOrder = 2; d.visible = false; g.add(d); this.group.add(g); return { ...t, g, d, parts: [], fast: { value: 0 } }; });
    this.signs = Object.values(REGS[K.regs]).map((grid) => { const m = new THREE.Mesh(plate(grid), mirror(new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }), env)); m.receiveShadow = true; m.renderOrder = 1; this.group.add(m); return m; });
    const [x, y, z] = K.tips, light = (at, colour, size, when) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(), color: colour, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s.position.set(...at); s.userData = { size, when }; this.group.add(s); return s; };
    this.lights = [light([x, y, z], 0xff2010, 0.5, 'on'), light([-x, y, z], 0x20ff60, 0.5, 'on'), light(K.tail, 0xffffff, 0.4, 'on'), light(K.beacon, 0xff2814, 0.9, 'beat'), ...K.lamp.map((at) => light(at, 0xfff4dc, 1.6, 'land'))];
  }

  // Her parts at one level, filled in as they come.
  made(level) {
    const set = { body: new THREE.Group(), gear: new THREE.Group(), ready: false }; set.body.add(set.gear); this.body.add(set.body);
    const part = async (name, into, turner = null) => { const { geometry, material, matrix } = await fetchPart(name + level), m = new THREE.Mesh(geometry, this.look(material.clone(), turner)); m.applyMatrix4(matrix); m.castShadow = m.receiveShadow = true; if (turner) { m.userData.level = level; m.visible = level === '-lite'; turner.g.add(m); turner.parts.push(m); } else into.add(m); };
    set.loading = Promise.all([part(this.K.body, set.body), this.K.gear && part(this.K.gear, set.gear), ...this.K.turns.map((t, i) => Promise.resolve().then(() => part(t.part, null, this.turners[i])))]).then(() => { set.ready = true; }); set.loading.catch((e) => console.error(`${this.kind}${level} did not load`, e));
    return set;
  }
  look(m, turner) {
    mirror(m, this.env); for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) t.anisotropy = 8;
    const sky = m.onBeforeCompile, red = this.red; m.customProgramCacheKey = () => `aircraft ${turner ? 'turning' : 'body'}`;
    m.onBeforeCompile = (s) => {
      sky.call(m, s);
      if (!turner) { s.uniforms.uRed = red; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uRed;').replace('#include <map_fragment>', `#include <map_fragment>
        { vec3 c = diffuseColor.rgb; float o = smoothstep(0.25, 0.5, c.r - c.b) * smoothstep(0.02, 0.12, c.g - c.b); diffuseColor.rgb = mix(c, vec3(c.r * 0.82, c.g * 0.16, c.b + 0.02), o * uRed); }`); return; }
      Object.assign(s.uniforms, { uFast: turner.fast, uHub: { value: turner.hub }, uRim: { value: turner.r } });
      // blades too quick to see leave only their hub, and the long soft blades of a main rotor hang when it stands and lift when it carries
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uFast, uRim; varying float vOut;').replace('#include <begin_vertex>', `#include <begin_vertex>\n vOut = length(position.xy); ${turner.flat ? 'transformed.z += pow(vOut / uRim, 2.0) * mix(-0.42, 0.3, uFast);' : ''}`);
      if (turner.hub) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uFast, uHub; varying float vOut;').replace('#include <map_fragment>', '#include <map_fragment>\n if (uFast > 0.5 && vOut > uHub) discard;');
    };
    return m;
  }

  wear(reg) {
    if (reg === this.reg) return; this.reg = reg; this.red.value = RED_TAILS.includes(reg) ? 1 : 0;
    const g = Object.values(REGS[this.K.regs])[0], long = Math.hypot(g[30] - g[0], g[32] - g[2]), high = Math.hypot(g[99] - g[0], g[100] - g[1]), map = lettered(reg, this.K.ink, long / high);
    for (const s of this.signs) { s.material.map?.dispose(); s.material.map = map; s.material.needsUpdate = true; }
  }

  // pose: from day.js. dt: seconds since the last frame; eye: the camera's place; night: 0 to 1, dark: how much lights show by day.
  put(pose, dt, eye, night, time) {
    const { group, K } = this; group.visible = true; group.position.set(pose.x, pose.y, pose.z); group.rotation.set(-pose.pitch, pose.h, -pose.bank);
    const far = group.position.distanceTo(eye), finer = this.detail?.finer ?? 1, want = finer >= FINE && far < REACH * finer; if (want && !this.levels.full) this.levels.full = this.made('');
    const full = want && this.levels.full?.ready; this.levels.lite.body.visible = !full; if (this.levels.full) this.levels.full.body.visible = full;
    // engines take some seconds to run up and down; a helicopter's rotor keeps near one speed from start to stop
    const to = pose.effort > 0.01 ? Math.min(1, 0.55 + pose.effort) : 0; this.spin += Math.max(-dt * 0.09, Math.min(dt * 0.14, to - this.spin)); if (this.fresh) { this.spin = to; this.fresh = false; }
    for (const t of this.turners) {
      const rate = this.spin * (t.flat || t.side ? t.rate : t.idle + (t.rate - t.idle) * pose.effort), fast = t.flat ? this.spin : rate > 6 ? 1 : 0; t.turn = ((t.turn ?? 0.4) + rate * dt) % 1; t.fast.value = fast; t.d.visible = rate > 2.5; t.d.material.uniforms.uHow.value = t.flat ? 0.55 * this.spin : Math.min(1, rate / 12);
      for (const p of t.parts) { p.rotation.z = t.turn * Math.PI * 2 * t.way; p.visible = (p.userData.level === '') === !!full; }
    }
    if (K.gear) { const down = pose.air < 0.5 || pose.y < 60 || (pose.v < 50 && pose.pitch > -0.05); this.wheels += Math.max(-dt / 6, Math.min(dt / 6, (down ? 1 : 0) - this.wheels)); for (const l of Object.values(this.levels)) if (l) { l.gear.visible = this.wheels > 0.02; l.gear.position.y = (1 - this.wheels) * 0.75; } } // they fold up into her; the way they swing is not modelled
    const live = this.spin > 0.05, size = 1 + Math.min(6, far / 260); for (const s of this.lights) { const { when, size: z } = s.userData, on = when === 'on' ? 0.9 : when === 'beat' ? ((time * 0.85) % 1 < 0.12 ? 1 : 0) : pose.air > 0.02 && pose.y < 420 && pose.v > 3 ? 1 : 0; s.visible = live && on > 0; s.scale.setScalar(z * size * (0.45 + 0.55 * night)); s.material.opacity = on * (when === 'on' ? 0.25 + 0.75 * night : 0.6 + 0.4 * night); }
  }
  settle() { return Promise.allSettled(Object.values(this.levels).filter(Boolean).map((l) => l.loading)); } // for a tool that wants her whole
  hide() { this.group.visible = false; this.fresh = true; }
}
