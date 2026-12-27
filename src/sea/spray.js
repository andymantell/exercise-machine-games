// Water in the air: drops off the blades, sheets off a bow that comes down hard, and bursts where swell meets steep
// rock. Each is thrown with the speed the water had and then falls, slowed by the air and carried by the wind. It is
// for the eye only. How many drops there are, and their sizes, are chosen by eye.
import * as THREE from 'three';
import { GROUND_AREA } from './waves.js';

const MAX = 2400;

export class Spray {
  constructor(sea, env, surface) {
    this.sea = sea; this.n = 0; this.wind = [0, 0]; this.sites = []; this.turn = 0;
    this.p = new Float32Array(MAX * 3); this.v = new Float32Array(MAX * 3); this.m = new Float32Array(MAX * 4); // size, life left, whole life, kind
    this.next = 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', this.ap = new THREE.BufferAttribute(this.p, 3)); g.setAttribute('kind', this.am = new THREE.BufferAttribute(this.m, 4));
    this.ap.setUsage(THREE.DynamicDrawUsage); this.am.setUsage(THREE.DynamicDrawUsage);
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, transparent: true, depthWrite: false,
      uniforms: { ...env.uniforms, uSkyE: surface.uniforms.uSkyE, uRes: surface.uniforms.uRes },
      vertexShader: `in vec4 kind; uniform vec2 uRes; out float vA; out float vK; out float vD;
        void main() { vec4 q = viewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * q; float t = kind.y / max(kind.z, 0.01); vK = kind.w; vD = -q.z;
          float s = kind.x * mix(1.0, 1.0 + 2.2 * (1.0 - t), kind.w), px = s * projectionMatrix[1][1] * uRes.y / max(vD, 0.3);
          vA = kind.y <= 0.0 ? 0.0 : mix(0.85, 0.30 * smoothstep(0.0, 0.5, t), kind.w) * min(1.0, px / 1.5) * smoothstep(0.8, 3.0, vD);
          gl_PointSize = vA > 0.0 ? clamp(px, 1.2, 220.0) : 0.0; if (vA <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
      fragmentShader: `precision highp float; in float vA; in float vK; in float vD; out vec4 o; uniform vec3 uSunDir, uSunColor, uSkyE, uFogColor; uniform float uFogDensity;
        void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard;
          vec3 c = 0.8 * 0.31831 * (uSunColor * (0.55 + 0.25 * -q.y) + uSkyE); float f = vD * uFogDensity;
          o = vec4(mix(uFogColor, c, exp(-f * f)), vA * mix(1.0 - r * 0.5, (1.0 - r) * (1.0 - r), vK));
        #ifdef TONE_MAPPING
          o.rgb = toneMapping(o.rgb);
        #endif
          o = linearToOutputTexel(o); }`,
    }));
    this.points.frustumCulled = false;
  }

  emit(x, y, z, vx, vy, vz, size, life, kind) {
    const i = this.next; this.next = (i + 1) % MAX;
    this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.m.set([size, life, life, kind], i * 4);
  }
  // A blade going in or coming out: a few drops along the way it moves.
  splash({ x, z, vx = 0, vz = 0, strength = 0.5 }, y) {
    const n = Math.round(5 + 14 * strength), R = Math.random;
    for (let i = 0; i < n; i++) this.emit(x + (R() - 0.5) * 0.35, y + 0.02, z + (R() - 0.5) * 0.35, vx * 0.3 * R() + (R() - 0.5) * 1.3, 0.5 + R() * 1.9 * (0.4 + strength), vz * 0.3 * R() + (R() - 0.5) * 1.3, 0.007 + R() * 0.013, 1.2, 0);
    if (strength > 0.4) this.emit(x, y + 0.1, z, vx * 0.1, 0.5, vz * 0.1, 0.35, 0.5, 1);
  }

  // The rocks swell can burst on: steep ground at the water's edge with waves reaching it.
  setSea(waves, wind, heights) {
    const a = (wind.from * Math.PI) / 180, A = GROUND_AREA, c = A.size / (A.n - 1), out = [];
    this.wind = [-Math.sin(a) * wind.speed, Math.cos(a) * wind.speed];
    for (let j = 1; j < A.n - 1; j++) for (let i = 1; i < A.n - 1; i++) {
      const o = j * A.n + i, d = waves.level - heights[o];
      if (d < 0.2 || d > 5) continue;
      const e = heights[o + 1], w = heights[o - 1], n = heights[o - A.n], s = heights[o + A.n];
      if (Math.max(e, w, n, s) < waves.level + 0.3 || Math.hypot(e - w, s - n) / (2 * c) < 0.12) continue;
      out.push({ x: A.x0 + i * c, z: A.z0 + j * c, hs: 0, up: 0, last: 0, wait: 0 });
    }
    this.sites = out.filter((s) => (s.hs = waves.hs(s.x, s.z).all) > 0.35);
    this.near = []; this.look = 0;
  }

  update(dt, t, eye, hulls) {
    const R = Math.random, { p, v, m } = this, [wx, wz] = this.wind, s = {};
    for (const h of hulls) {
      const hit = h.plunge - 0.7;
      if (hit <= 0 || Math.hypot(h.position.x - eye.x, h.position.z - eye.z) > 250) continue;
      const fx = Math.sin(h.heading), fz = Math.cos(h.heading), k = h.length * 0.42, big = Math.min(3, h.beam / 1.5), n = Math.min(24, hit * 260 * dt * big + R());
      for (let i = 0; i < Math.floor(n); i++) {
        const side = R() < 0.5 ? -1 : 1, off = side * h.beam * 0.22, a = k - R() * h.length * 0.12, out = side * (0.6 + R() * 1.2) * (0.6 + hit);
        this.emit(h.position.x + fx * a + fz * off, h.position.y + 0.1 + h.pitch * a, h.position.z + fz * a - fx * off, h.velocity.x * 0.7 + fz * out, (0.6 + R() * 1.4) * (0.5 + hit), h.velocity.z * 0.7 - fx * out, (0.008 + R() * 0.018) * Math.sqrt(big), 1.6, 0);
        if (i % 6 === 0) this.emit(h.position.x + fx * a + fz * off, h.position.y + 0.15, h.position.z + fz * a - fx * off, h.velocity.x * 0.5 + fz * out, 0.6 * hit, h.velocity.z * 0.5 - fx * out, 0.4 * big, 0.8, 1);
      }
    }
    // Rocks within 900 m, looked at in turn; the list is sorted out again every couple of seconds.
    if ((this.look -= dt) <= 0) { this.look = 2; this.near = this.sites.filter((q) => Math.hypot(q.x - eye.x, q.z - eye.z) < 900).sort((a, b) => Math.hypot(a.x - eye.x, a.z - eye.z) - Math.hypot(b.x - eye.x, b.z - eye.z)).slice(0, 160); }
    for (let i = 0, n = Math.min(16, this.near.length); i < n; i++) {
      const q = this.near[(this.turn = (this.turn + 1) % this.near.length)], y = this.sea.sample(q.x, q.z, t, s).y - this.sea.waves.level;
      if (y > q.hs * 0.42 && q.last <= q.hs * 0.42 && t > q.wait) {
        q.wait = t + 3; const up = Math.min(9, 3.2 * Math.sqrt(q.hs) * (0.6 + y / q.hs));
        for (let j = 0; j < 34; j++) this.emit(q.x + (R() - 0.5) * 9, waves0(this) + y * 0.6 + R(), q.z + (R() - 0.5) * 9, s.vx * R() + (R() - 0.5) * 2, up * (0.35 + 0.65 * R()), s.vz * R() + (R() - 0.5) * 2, 0.9 + R() * 1.6 * Math.sqrt(q.hs), 1.6 + R() * 1.2, 1);
      }
      q.last = y;
    }
    for (let i = 0; i < MAX; i++) {
      if (m[i * 4 + 1] <= 0) continue;
      const o = i * 3, k = Math.min(1, dt * (m[i * 4 + 3] ? 1.4 : 0.5)); // mist is stopped by the air sooner than drops
      m[i * 4 + 1] -= dt; v[o] += (wx - v[o]) * k; v[o + 2] += (wz - v[o + 2]) * k; v[o + 1] -= (9.81 * (m[i * 4 + 3] ? 0.75 : 1) + v[o + 1] * k / Math.max(dt, 1e-4) * 0.5) * dt;
      p[o] += v[o] * dt; p[o + 1] += v[o + 1] * dt; p[o + 2] += v[o + 2] * dt;
    }
    this.ap.needsUpdate = this.am.needsUpdate = true;
  }
}
const waves0 = (s) => s.sea.waves.level;
