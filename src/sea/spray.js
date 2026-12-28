// Water in the air: drops off the blades, sheets off a bow that comes down hard, seas bursting on the rocks, and spindrift
// blown off breaking crests. Each drop or puff is thrown once and then falls by itself, slowed by the air and carried by
// the wind; the graphics card works out where it is from when it was thrown, so thousands cost the processor nothing.
// It is for the eye only. A rock's bursts come when a crest of the sea (waves.js) reaches it and go as high as that crest
// was, times how the rock there throws it: that, the number of puffs and their sizes are by eye.
import * as THREE from 'three';
import { GROUND_AREA } from './waves.js';

export const DROP = 0, MIST = 1, SHEET = 2; // sheet: heavy white water still holding together
const DRAG = [0.5, 1.5, 0.45]; // per second: mist is stopped by the air sooner

// r: soft lumps, g: finer ones, to eat the puffs' edges away with.
function lumps(size = 128) {
  let s = 77; const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }, f = (t) => t * t * (3 - 2 * t);
  const value = (per) => { const g = Float32Array.from({ length: per * per }, rnd); return (x, y) => { x *= per; y *= per; const i = x | 0, j = y | 0, a = f(x - i), b = f(y - j), I = (i + 1) % per, J = (j + 1) % per; return (g[j * per + i] * (1 - a) + g[j * per + I] * a) * (1 - b) + (g[J * per + i] * (1 - a) + g[J * per + I] * a) * b; }; };
  const a = [5, 11, 23].map(value), b = [17, 37, 64].map(value), mix = (v, x, y) => v[0](x, y) * 0.5 + v[1](x, y) * 0.3 + v[2](x, y) * 0.2, d = new Uint8Array(size * size * 4);
  for (let j = 0, o = 0; j < size; j++) for (let i = 0; i < size; i++, o += 4) { d[o] = 255 * mix(a, i / size, j / size); d[o + 1] = 255 * mix(b, i / size, j / size); d[o + 3] = 255; }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

const VERT = /* glsl */ `in vec4 from, thrown, look; uniform vec2 uRes; uniform vec3 uBlow; uniform float uNow;
out vec2 vQ; out vec2 vN; out float vA; out float vK; out float vD; out float vAge;
void main() {
  float t = uNow - from.w, life = thrown.w, age = t / max(life, 0.01), kind = look.y; vK = kind; vAge = age; vQ = position.xy; vN = look.zw;
  if (t < 0.0 || age >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; vD = 0.0; return; }
  float k = kind < 0.5 ? ${DRAG[0].toFixed(2)} : kind < 1.5 ? ${DRAG[1].toFixed(2)} : ${DRAG[2].toFixed(2)}, e = exp(-k * t);
  vec3 end = uBlow - vec3(0.0, (kind > 0.5 && kind < 1.5 ? 6.5 : 9.81) / k, 0.0), v = end + (thrown.xyz - end) * e; // the speed it tends to, and has
  vec3 p = from.xyz + end * t + (thrown.xyz - end) * (1.0 - e) / k;
  vec4 q = viewMatrix * vec4(p, 1.0); vD = -q.z; float pix = projectionMatrix[1][1] * uRes.y * 0.5 / max(vD, 0.3); // pixels a metre
  float size = look.x * (kind < 0.5 ? 1.0 : 0.55 + (kind < 1.5 ? 2.3 : 1.2) * sqrt(age));
  float px = size * pix; vA = (kind < 0.5 ? 0.85 : kind < 1.5 ? 0.50 * (1.0 - smoothstep(0.25, 1.0, age)) : 0.95 * (1.0 - smoothstep(0.5, 1.0, age))) * min(1.0, px / 0.8) * smoothstep(0.8, 3.0, vD); size = max(size, 0.7 / pix);
  vec2 way = (viewMatrix * vec4(v, 0.0)).xy; float speed = length(way); way = kind > 1.5 && speed > 0.5 ? way / speed : vec2(cos(look.z * 6.3), sin(look.z * 6.3));
  float longer = kind > 1.5 ? 1.0 + min(speed * 0.07, 1.2) : 1.0;
  q.xy += (way * position.y * longer + vec2(way.y, -way.x) * position.x) * size;
  gl_Position = projectionMatrix * q; }`;
const FRAG = /* glsl */ `precision highp float; in vec2 vQ; in vec2 vN; in float vA; in float vK; in float vD; in float vAge; out vec4 o;
uniform vec3 uSunDir, uSunColor, uSkyE, uFogColor; uniform float uFogDensity; uniform vec2 uRes; uniform sampler2D uLumps; uniform sampler2D uDepth; uniform mat4 projectionMatrix;
void main() {
  float r = dot(vQ, vQ); if (r > 1.0) discard; float a = vA, thick = 1.0;
  if (vK > 0.5) {
    float n = texture(uLumps, vQ * (vK > 1.5 ? vec2(0.42, 0.20) : vec2(0.24)) + vN + vAge * 0.05).r * 0.65 + texture(uLumps, vQ * (vK > 1.5 ? vec2(0.9, 0.35) : vec2(0.5)) + vN.yx).g * 0.35;
    thick = 1.0 - sqrt(r) + (n - 0.5) * (vK > 1.5 ? 2.3 : 1.7); a *= smoothstep(vAge * 0.35, 0.5 + vAge * 0.5, thick);
    float solid = projectionMatrix[3][2] / (texelFetch(uDepth, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0 + projectionMatrix[2][2]); a *= smoothstep(0.0, 1.5, solid - vD); // sinks softly into the rock behind it
  } else a *= 1.0 - r * 0.5;
  if (a < 0.004) discard;
  // Lit from the sun's side and through; darker underneath, where the rest of the burst stands in the light.
  vec3 V = normalize(vec3((gl_FragCoord.xy / uRes * 2.0 - 1.0) / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -1.0)), S = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
  float lit = 0.62 + 0.28 * dot(vQ, normalize(S.xy + 1e-4)) + 0.10 * clamp(thick, 0.0, 1.0), through = pow(max(dot(V, S), 0.0), 5.0) * 0.8;
  vec3 c = 0.86 * 0.31831 * (uSunColor * (lit + through) + uSkyE * (0.88 + 0.12 * vQ.y)); float f = vD * uFogDensity;
  o = vec4(mix(uFogColor, c, exp(-1.978 * f)), a);
#ifdef TONE_MAPPING
  o.rgb = toneMapping(o.rgb);
#endif
  o = linearToOutputTexel(o); }`;

export class Spray {
  constructor(sea, env, surface, { puffs = 6000, far = 1200 } = {}) {
    this.sea = sea; this.wind = [0, 0]; this.sites = []; this.near = []; this.bursts = []; this.turn = 0; this.next = 0; this.n = puffs; this.far = far; this.rich = Math.min(1, puffs / 12000);
    const g = new THREE.InstancedBufferGeometry(); g.instanceCount = puffs;
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.at = ['from', 'thrown', 'look'].map((k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(puffs * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; });
    this.dirty = [];
    this.uniforms = { ...env.uniforms, uSkyE: surface.uniforms.uSkyE, uRes: surface.uniforms.uRes, uDepth: surface.uniforms.uDepth, uLumps: { value: lumps() }, uBlow: { value: new THREE.Vector3() }, uNow: { value: 0 } };
    this.points = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.uniforms, vertexShader: VERT, fragmentShader: FRAG }));
    this.points.frustumCulled = false; this.now = 0;
  }

  // ago: s since it was thrown.
  emit(x, y, z, vx, vy, vz, size, life, kind, ago = 0) {
    const i = this.next, o = i * 4, [a, b, c] = this.at.map((q) => q.array); this.next = (i + 1) % this.n;
    a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = this.now - ago; b[o] = vx; b[o + 1] = vy; b[o + 2] = vz; b[o + 3] = life;
    c[o] = size; c[o + 1] = kind; c[o + 2] = Math.random(); c[o + 3] = Math.random();
    const d = this.dirty.at(-1); if (d && d[0] + d[1] === i) d[1]++; else this.dirty.push([i, 1]);
  }
  // A blade going in or coming out: a few drops along the way it moves.
  splash({ x, z, vx = 0, vz = 0, strength = 0.5 }, y) {
    const n = Math.round(5 + 14 * strength), R = Math.random;
    for (let i = 0; i < n; i++) this.emit(x + (R() - 0.5) * 0.35, y + 0.02, z + (R() - 0.5) * 0.35, vx * 0.3 * R() + (R() - 0.5) * 1.3, 0.5 + R() * 1.9 * (0.4 + strength), vz * 0.3 * R() + (R() - 0.5) * 1.3, 0.004 + R() * 0.007, 1.2, DROP);
    if (strength > 0.4) this.emit(x, y + 0.1, z, vx * 0.1, 0.5, vz * 0.1, 0.2, 0.5, MIST);
  }

  // The rocks a sea can burst on: steep ground at the water's edge with waves reaching it. shore: field.js shoreField's,
  // for the way to open water.
  // How high: Hunt's (1959) rule for run-up, the shore's steepness times the root of the wave's height times its deep-water
  // length, so a long swell goes far higher than a wind sea of the same height.
  setSea(waves, wind, heights, shore) {
    const long = Math.max(...waves.plan.swell.map((w) => (2 * Math.PI * 9.81) / w.w ** 2 * 0.7), 1), short = 0.55 * (2 * Math.PI * wind.speed ** 2) / 9.81 + 3;
    const a = (wind.from * Math.PI) / 180, A = GROUND_AREA, c = A.size / (A.n - 1), out = [], n = A.n;
    this.wind = [-Math.sin(a) * wind.speed, Math.cos(a) * wind.speed]; this.blow = wind.speed; this.level = waves.level;
    this.uniforms.uBlow.value.set(this.wind[0] * 0.7, 0, this.wind[1] * 0.7); // the wind is less this near the sea than at its measured 10 m
    for (let j = 2; j < n - 2; j++) for (let i = 2; i < n - 2; i++) {
      const o = j * n + i, d = waves.level - heights[o]; if (d < 0.1 || d > 9) continue;
      const e = heights[o + 1], w = heights[o - 1], q = heights[o - n], s = heights[o + n], top = Math.max(e, w, q, s);
      if (top < waves.level + 0.2 || Math.hypot(e - w, s - q) / (2 * c) < 0.12) continue;
      const nx = shore ? shore[o * 4 + 2] / 127.5 - 1 : 0, nz = shore ? shore[o * 4 + 3] / 127.5 - 1 : 0, wild = Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1;
      // Some rocks throw the sea much higher than others: a gully, an overhang, a ledge at the right height.
      out.push({ x: A.x0 + i * c, z: A.z0 + j * c, nx, nz, hs: 0, /* rock is steeper than 15 m cells can show: twice what they do */ steep: Math.min(1, Math.hypot(e - w, s - q) / c), throws: 0.45 + 1.5 * wild * wild, last: 0, wait: 0 });
    }
    this.sites = out.filter((s) => {
      const h = waves.hs(s.x + s.nx * 10, s.z + s.nz * 10); s.hs = h.all; if (h.all < 0.4) return false;
      s.up = 1.1 * (0.35 + 0.65 * s.steep) * Math.sqrt(h.all * (long * h.swell ** 2 + short * h.wind ** 2) / h.all ** 2); return true;
    });
    this.near = []; this.look = 0; this.bursts = [];
  }

  burst(q, crest, t, far) {
    const R = Math.random, high = Math.min(38, q.up * q.throws * Math.min(1.4, crest / q.hs) * (0.4 + 0.9 * R())); if (high < 0.8) return;
    const width = 5 + Math.min(16, high * 0.9) * (0.5 + R()), big = Math.sqrt(high);
    this.bursts.push({ q, high, width, big, t, lasts: 0.35 + 0.12 * big, left: Math.round(Math.min(260, (22 + 10 * high) * (0.3 + 0.7 * this.rich) * (far > 600 ? 0.5 : 1))), far, y: this.level + crest * 0.6 });
  }
  pour(dt) {
    const R = Math.random;
    this.bursts = this.bursts.filter((b) => {
      const { q, high } = b, n = Math.min(b.left, Math.ceil((b.many ??= b.left) * dt / b.lasts)), fat = b.far > 600 ? 1.4 : 1; b.left -= n;
      for (let i = 0; i < n; i++) {
        const u = (R() + R() - 1), side = u * b.width, v = Math.sqrt(2 * 9.81 * high) * (0.35 + 0.65 * R()) * (1 - 0.55 * Math.abs(u)), away = (R() - 0.25) * 0.22 * v, along = u * 0.35 * v + (R() - 0.5) * 1.5;
        const x = q.x - q.nz * side - q.nx * (3 - R() * 8), z = q.z + q.nx * side - q.nz * (3 - R() * 8), heavy = R() < 0.5;
        const vx = q.nx * away - q.nz * along, vz = q.nz * away + q.nx * along, flight = (2 * v) / 9.81;
        this.emit(x, b.y + R() * 0.8, z, vx, v * (heavy ? 1 : 1.25), vz, (0.35 + 0.33 * b.big * (0.4 + R())) * fat, heavy ? Math.min(4.5, 0.6 + flight * 0.95) : Math.min(7, 1.2 + flight * 1.4), heavy ? SHEET : MIST, R() * dt);
        if (heavy && b.far < 160) for (let k = 0; k < 2; k++) this.emit(x, b.y, z, vx * 1.3 + (R() - 0.5) * 3, v * (0.8 + 0.4 * R()), vz * 1.3 + (R() - 0.5) * 3, 0.02 + R() * 0.03, 1 + flight, DROP);
      }
      return b.left > 0;
    });
  }

  update(dt, t, eye, hulls) {
    const R = Math.random, s = {}, { sea } = this; this.now = t; this.uniforms.uNow.value = t;
    for (const h of hulls) {
      const hit = h.plunge - 0.7;
      if (hit <= 0 || Math.hypot(h.position.x - eye.x, h.position.z - eye.z) > 250) continue;
      const fx = Math.sin(h.heading), fz = Math.cos(h.heading), k = h.length * 0.42, big = Math.min(3, h.beam / 1.5), n = Math.min(24, hit * 260 * dt * big + R());
      for (let i = 0; i < Math.floor(n); i++) {
        const side = R() < 0.5 ? -1 : 1, off = side * h.beam * 0.22, a = k - R() * h.length * 0.12, out = side * (0.6 + R() * 1.2) * (0.6 + hit);
        this.emit(h.position.x + fx * a + fz * off, h.position.y + 0.1 + h.pitch * a, h.position.z + fz * a - fx * off, h.velocity.x * 0.7 + fz * out, (0.6 + R() * 1.4) * (0.5 + hit), h.velocity.z * 0.7 - fx * out, (0.005 + R() * 0.010) * Math.sqrt(big), 1.6, DROP);
        if (i % 6 === 0) this.emit(h.position.x + fx * a + fz * off, h.position.y + 0.15, h.position.z + fz * a - fx * off, h.velocity.x * 0.5 + fz * out, 0.6 * hit, h.velocity.z * 0.5 - fx * out, 0.22 * big, 0.8, MIST);
      }
    }
    // Rocks near enough to see, looked at in turn; the list is sorted out again every couple of seconds.
    if ((this.look -= dt) <= 0) {
      this.look = 2; const away = (q) => Math.hypot(q.x - eye.x, q.z - eye.z);
      this.near = this.sites.filter((q) => (q.away = away(q)) < this.far).sort((a, b) => a.away - b.away).slice(0, 400);
    }
    // Every site a few times a second, however long the frames are.
    for (let i = 0, n = Math.min(this.near.length, Math.ceil(this.near.length * dt * 4)); i < n; i++) {
      const q = this.near[(this.turn = (this.turn + 1) % this.near.length)], x = q.x + q.nx * 8, z = q.z + q.nz * 8, y = sea.height(x, z, t) - this.level, on = 0.32 * q.hs;
      if (y > on && q.last <= on && t > q.wait) {
        const crest = Math.max(y, sea.height(x, z, t + 0.7) - this.level, sea.height(x, z, t + 1.5) - this.level);
        q.wait = t + 2.5; if (R() < 0.75) this.burst(q, crest, t, q.away);
      }
      q.last = y;
    }
    // Spindrift: in a strong wind the tops of the breaking crests near the eye are blown off.
    if (this.blow > 9) for (let i = 0, n = Math.min(10, 260 * dt * this.rich); i < n; i++) {
      const a = R() * 6.283, d = 12 + 170 * R() * R(), x = eye.x + Math.sin(a) * d, z = eye.z + Math.cos(a) * d; sea.sample(x, z, t, s);
      const steep = 1 - s.ny; if (steep < 0.045 || s.depth < 1 || s.vx * s.nx + s.vz * s.nz < 0) continue; // the front of a crest, or nothing
      for (let k = 0, m = 2 + (this.blow - 9) * 0.5; k < m; k++) this.emit(x + (R() - 0.5) * 2, s.y + 0.1 + R() * 0.3, z + (R() - 0.5) * 2, this.wind[0] * (0.4 + 0.4 * R()), 0.6 + 1.6 * R(), this.wind[1] * (0.4 + 0.4 * R()), 0.18 + R() * 0.4, 0.8 + R() * 1.2, MIST);
    }
    if (this.bursts.length) this.pour(dt);
    if (this.dirty.length) {
      // three forgets the ranges once it has sent them, which may be several updates from now.
      for (const a of this.at) { if (a.updateRanges.length > 12) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); } else for (const [i, n] of this.dirty) a.addUpdateRange(i * 4, n * 4); a.needsUpdate = true; }
      this.dirty = [];
    }
  }
}
