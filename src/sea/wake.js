// Wakes, puddles and rings, drawn from above into the sea's own windows (gpu.js) so they add to its shape and foam.
// A hull's wake is laid along the track she has made: kelvin.js's pattern at her speed, on a ribbon that bends when she
// turns, with the bubbles her stern and quarters leave. An oar's puddle is a patch of bubbles and a small ring of waves.
import { waveMaking } from './hull.js';
import * as THREE from 'three';
import { FROUDE, WAKE, kelvinMaps } from './kelvin.js';

const G = 9.81, RHO = 1026, POINTS = 72, PUDDLES = 160;

const RIBBON_V = /* glsl */ `
in vec4 pose; in vec4 more; // pose: place, direction across; more: metres behind the stem, side (-1, 1), height scale, wavelength
in vec4 body; // beam, length, speed, froude
uniform vec4 uWindow; out vec2 vU; out vec4 vM; flat out vec4 vB;
void main() {
  float half_ = more.w * ${WAKE.half.toFixed(2)}; vec2 p = pose.xy + pose.zw * more.y * half_;
  vU = vec2(more.x / more.w, more.y * ${WAKE.half.toFixed(2)}); vM = vec4(more.x, more.y * half_, more.z, more.w); vB = body;
  gl_Position = vec4((p - uWindow.xy) * uWindow.z * 2.0, 0.0, 1.0);
}`;
const RIBBON_F = /* glsl */ `
precision highp float; precision highp sampler2DArray; uniform sampler2DArray uKelvin; uniform vec4 uWindow; uniform float uReady;
in vec2 vU; in vec4 vM; flat in vec4 vB; out vec4 o;
void main() {
  float q = clamp((vB.w - ${FROUDE.min}) / ${(FROUDE.max - FROUDE.min).toFixed(3)}, 0.0, 1.0) * ${FROUDE.n - 1}.0, l = floor(q);
  vec2 uv = vec2((vU.x + ${WAKE.ahead}) / ${(WAKE.length + WAKE.ahead).toFixed(2)}, abs(vU.y) / ${WAKE.half.toFixed(2)});
  float z = mix(texture(uKelvin, vec3(uv, l)).r, texture(uKelvin, vec3(uv, min(l + 1.0, ${FROUDE.n - 1}.0))).r, q - l) * uReady;
  // Windows too coarse for this wake leave it out.
  z *= 1.0 - smoothstep(0.12, 0.35, uWindow.w / vM.w);
  // (A boat at speed leaves a longer, whiter one: by eye.)
  // Bubbles: a band the hull's width from the stern, spreading and fading, and a thin line off each bow.
  float s = vM.x - vB.y * 0.92, y = abs(vM.y), b = vB.x * 0.42 + max(s, 0.0) * 0.045, go = smoothstep(0.8, 5.0, vB.z);
  float stern = s > 0.0 ? go * exp(-s / (vB.z * (3.0 + 0.7 * max(vB.z - 6.0, 0.0)) + vB.x * 3.0)) * exp(-pow(y / b, 4.0)) : 0.0;
  float line = max(vM.x, 0.0) * 0.20 + vB.x * 0.1, bow = vM.x > 0.0 ? go * exp(-vM.x / (vB.x * 2.2)) * exp(-pow((y - line) / (vB.x * 0.13 + vM.x * 0.03), 2.0)) : 0.0;
  o = vec4(z * vM.z, max(stern * (0.5 + 0.45 * smoothstep(6.0, 12.0, vB.z)), bow * smoothstep(1.5, 5.0, vB.z) * 0.8), 0.0, 0.0);
}`;
const PUDDLE_V = /* glsl */ `
in vec4 puddle; in vec2 grown; uniform vec4 uWindow; out vec2 vQ; flat out vec2 vG; // puddle: place, reach, spin; grown: age, strength
void main() { vQ = position.xy * puddle.z; vG = grown; gl_Position = vec4((puddle.xy + vQ - uWindow.xy) * uWindow.z * 2.0, 0.0, 1.0); }`;
const PUDDLE_F = /* glsl */ `
precision highp float; in vec2 vQ; flat in vec2 vG; out vec4 o; uniform vec4 uWindow;
void main() {
  float r = length(vQ), t = vG.x, a = vG.y, core = 0.32 + 0.10 * t;
  // A ring of waves from a push on still water (Cauchy and Poisson): crests at g t^2 / 4r, dying as they spread.
  float ph = min(9.81 * t * t / (4.0 * max(r, 0.15)), 40.0), front = (1.0 - smoothstep(0.9 * t + 0.1, 1.2 * t + 0.6, r));
  float ring = cos(ph) * front * exp(-t * 0.9) * (1.0 - smoothstep(5.0, 12.0, ph)) * 0.045 / (0.6 + r);
  float dimple = -0.05 * exp(-r * r / (core * core * 0.35)) * exp(-t * 0.55);
  float fine = 1.0 - smoothstep(0.3, 1.2, uWindow.w);
  o = vec4((ring + dimple) * a * fine, a * 0.8 * exp(-t * 0.5) * exp(-r * r / (core * core)), 0.0, 0.0);
}`;

export class Wakes {
  constructor(renderer, gpu) {
    this.renderer = renderer; this.gpu = gpu; this.boats = new Map();
    this.target = new THREE.WebGLArrayRenderTarget(gpu.n, gpu.n, 3, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    const blank = new THREE.DataArrayTexture(new Uint16Array(FROUDE.n), 1, 1, FROUDE.n);
    Object.assign(blank, { format: THREE.RedFormat, type: THREE.HalfFloatType, needsUpdate: true });
    this.uniforms = { uWindow: { value: new THREE.Vector4() }, uKelvin: { value: blank }, uReady: { value: 0 } };
    this.scene = new THREE.Scene(); this.camera = new THREE.Camera();
    const add = { glslVersion: THREE.GLSL3, uniforms: this.uniforms, depthTest: false, depthWrite: false, side: THREE.DoubleSide, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation };
    this.material = new THREE.ShaderMaterial({ ...add, vertexShader: RIBBON_V, fragmentShader: RIBBON_F });
    // Puddles: one instanced square each, the oldest used again first.
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); geo.setIndex([0, 1, 2, 0, 2, 3]);
    this.puddle = new THREE.InstancedBufferAttribute(new Float32Array(PUDDLES * 4), 4); this.grown = new THREE.InstancedBufferAttribute(new Float32Array(PUDDLES * 2), 2);
    geo.setAttribute('puddle', this.puddle); geo.setAttribute('grown', this.grown);
    this.list = Array.from({ length: PUDDLES }, () => ({ x: 0, z: 0, age: 99, a: 0 })); this.next = 0;
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ ...add, vertexShader: PUDDLE_V, fragmentShader: PUDDLE_F }));
    m.frustumCulled = false; this.scene.add(m); this.puddles = geo;
    const done = (d) => {
      const h = new Uint16Array(d.length), f = THREE.DataUtils.toHalfFloat; for (let i = 0; i < d.length; i++) h[i] = f(d[i]);
      const t = new THREE.DataArrayTexture(h, WAKE.w, WAKE.h, FROUDE.n);
      Object.assign(t, { format: THREE.RedFormat, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, needsUpdate: true });
      this.uniforms.uKelvin.value = t; this.uniforms.uReady.value = 1; blank.dispose();
    };
    try {
      const w = new Worker(new URL('./kelvin-worker.js', import.meta.url), { type: 'module' });
      w.onmessage = ({ data }) => { w.terminate(); done(data); };
      w.onerror = () => { w.terminate(); done(kelvinMaps()); };
    } catch { done(kelvinMaps()); }
  }

  add(hull) {
    if (this.boats.has(hull)) return;
    const n = POINTS * 2, geo = new THREE.BufferGeometry(), at = (k) => { const a = new THREE.BufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(k, a); return a; };
    const pose = at('pose'), more = at('more'), body = at('body'), idx = [];
    for (let i = 0; i < POINTS - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const mesh = new THREE.Mesh(geo, this.material); mesh.frustumCulled = false; this.scene.add(mesh);
    this.boats.set(hull, { mesh, pose, more, body, track: [], U: 0, steps: -1, idle: 0, off: [0, 0] });
  }
  remove(hull) { const b = this.boats.get(hull); if (!b) return; this.scene.remove(b.mesh); b.mesh.geometry.dispose(); this.boats.delete(hull); }

  splash({ x, z, strength = 0.5 }) {
    const d = this.gpu.drift; Object.assign(this.list[this.next], { x: x - d[0], z: z - d[1], age: 0, a: Math.min(1, strength) });
    this.next = (this.next + 1) % PUDDLES;
  }

  update(dt) {
    for (const [h, b] of this.boats) {
      // A hull nobody steps any more (the race is over) takes her wake with her.
      // (A ship on rails keeps no count of steps, and keeps her place.)
      if (h.steps !== undefined && h.steps === b.steps) { b.idle += dt; if (b.idle > 8) { this.remove(h); continue; } } else b.idle = 0;
      b.steps = h.steps;
      // Tracks are kept in the water, which the stream carries.
      const cur = this.gpu.waves.streamAt(h.position.x, h.position.z), ox = (b.off[0] += cur[0] * dt), oz = (b.off[1] += cur[1] * dt);
      const f = [Math.sin(h.heading), Math.cos(h.heading)], x = h.position.x + (f[0] * h.length) / 2 - ox, z = h.position.z + (f[1] * h.length) / 2 - oz;
      b.U += (Math.max(0, h.speed) - b.U) * (1 - Math.exp(-dt / 1.5)); // the pattern follows her mean speed, not each stroke
      const lam = Math.max(1.5, (2 * Math.PI * Math.max(b.U, 1) ** 2) / G), step = ((WAKE.length + WAKE.ahead) * lam) / (POINTS - 3), tr = b.track;
      if (!tr.length || Math.hypot(x - tr[0].x, z - tr[0].z) > 60) { tr.length = 0; tr.push({ x, z }); }
      if (Math.hypot(x - tr[0].x, z - tr[0].z) > Math.max(0.4, step * 0.5)) { const wave = waveMaking(h, b.U); tr.unshift({ x, z, a: b.U > 0.8 ? Math.sqrt(wave / (RHO * b.U * b.U)) : 0 }); if (tr.length > 400) tr.pop(); }
      // Walk back along the track, a point every step; past its end, straight on.
      const Fr = b.U / Math.sqrt(G * h.length);
      let i = 0, px = x, pz = z, dx = -f[0], dz = -f[1], a = tr[0].a ?? 0, along = 0;
      const put = (n, X, Z, DX, DZ, s, A) => { for (let k = 0; k < 2; k++) { const o = n * 2 + k; b.pose.setXYZW(o, X + ox, Z + oz, DZ, -DX); b.more.setXYZW(o, s, k ? 1 : -1, A, lam); b.body.setXYZW(o, h.beam, h.length, b.U, Fr); } };
      put(0, x + f[0] * WAKE.ahead * lam, z + f[1] * WAKE.ahead * lam, dx, dz, -WAKE.ahead * lam, a); put(1, x, z, dx, dz, 0, a);
      let mx = dx, mz = dz;
      for (let n = 2; n < POINTS; n++) {
        let left = step; along += step;
        while (left > 0 && i < tr.length) {
          const q = tr[i], d = Math.hypot(q.x - px, q.z - pz);
          if (d > left) { px += ((q.x - px) / d) * left; pz += ((q.z - pz) / d) * left; dx = (q.x - px) / (d - left || 1); dz = (q.z - pz) / (d - left || 1); left = 0; }
          else { left -= d; if (d > 0.01) { dx = (q.x - px) / d; dz = (q.z - pz) / d; } px = q.x; pz = q.z; a = q.a ?? 0; i++; }
        }
        if (left > 0) { px += dx * left; pz += dz * left; a = 0; }
        mx += (dx - mx) * 0.35; mz += (dz - mz) * 0.35; const l = Math.hypot(mx, mz) || 1; // ease the bends
        put(n, px, pz, mx / l, mz / l, along, a);
      }
      b.pose.needsUpdate = b.more.needsUpdate = b.body.needsUpdate = true;
    }
    const [ox, oz] = this.gpu.drift;
    this.list.forEach((p, i) => { p.age += dt; const on = p.age < 7; this.puddle.setXYZW(i, p.x + ox, p.z + oz, on ? 1.2 + p.age * 1.1 : 0, 0); this.grown.setXY(i, p.age, on ? p.a : 0); });
    this.puddle.needsUpdate = this.grown.needsUpdate = true;
  }

  render() {
    const r = this.renderer, old = r.getRenderTarget(), auto = r.autoClear, colour = this.clear ??= new THREE.Color(), alpha = r.getClearAlpha();
    r.getClearColor(colour); r.setClearColor(0x000000, 0); r.autoClear = true;
    for (let l = 0; l < 3; l++) { this.uniforms.uWindow.value.copy(this.gpu.uniforms.uWin.value[l]).setW(1 / (this.gpu.uniforms.uWin.value[l].z * this.gpu.n)); r.setRenderTarget(this.target, l); r.render(this.scene, this.camera); }
    r.setRenderTarget(old); r.setClearColor(colour, alpha); r.autoClear = auto;
  }
}
