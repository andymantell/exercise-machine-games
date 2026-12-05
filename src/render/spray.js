// Spray, foam and bubbles as GPU particles ("diffuse material"), emitted only where the solved water breaks.
//
// The method follows two papers (read 2026-12-05):
//   - Ihmsen, Akinci, Akinci and Teschner 2012, "Unified spray, foam and bubbles for particle-based fluids"
//     (cg.informatik.uni-freiburg.de/publications/2012_CGI_sprayFoamBubbles.pdf): emission from potentials
//     clamped by Phi(I, min, max): trapped air (water converging fast) and wave crests, both gated by
//     kinetic energy, n = I_k (k_ta I_ta + k_wc I_wc) dt. New particles start with the water's own velocity
//     plus a small spread across it, so spray fans out of the flow instead of squirting up. Each is spray,
//     foam or a bubble by where it is: spray in the air flies ballistically, foam rides the surface with the
//     flow and ages, bubbles under it rise and are dragged by the flow.
//   - Chentanez and Mueller 2010, "Real-time simulation of large bodies of water with small scale details"
//     (matthias-research.github.io/pages/publications/hfFluid.pdf), a heightfield solver like ours: a
//     breaking crest emits where the surface is steep, rising and convex (|grad eta|, d eta/dt and
//     laplacian eta past thresholds), with a vertical speed of 0.1 x the rise rate and the wave's horizontal
//     speed; a waterfall face (the bed falling steeply under moving water) emits with the flow's own
//     velocity, so it pours off the lip as a curtain; spray is drawn stretched along its velocity, foam as
//     flat disks on the surface.
// Their thresholds are for their scales; the ones here are chosen for this river and say so.
// Stated: the particles take no water from the solver and give none back (C&M exchange mass). Look only.
import * as THREE from 'three';
import { DX, DT, SURFACE_GLSL } from '../river/sim.js';

const UPDATE = /* glsl */ `
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uPos;    // xyz world, w life (s; <= 0 dead)
uniform sampler2D uVel;    // xyz velocity, w kind: 0 spray, 1 foam, 2 bubble
uniform sampler2D uState;  // the solver now: (w, hu, hv, B)
uniform sampler2D uAux;    // (air, foam, churn, roller)
uniform sampler2D uPrev;   // the solver one step before, in the same window
uniform float uHasPrev;    // 0 when this frame took no step (then uPrev is not the step before)
uniform vec2 uCorner;
uniform int uN;
uniform float uDt;
uniform float uTime;
uniform float uRate;       // tries a second for each dead slot, at full potential
uniform float uRateW;      // the same for the churning white water (kind 3)
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oVel;
const float DX = ${DX.toFixed(6)};
const float SDT = ${DT.toFixed(6)};
const float G = 9.81;

float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
vec4 st(ivec2 c) { return texelFetch(uState, clamp(c, ivec2(0), ivec2(uN - 1)), 0); }
float Phi(float I, float a, float b) { return (min(I, b) - min(I, a)) / (b - a); } // Ihmsen's clamp, 0..1
ivec2 cellOf(vec2 xz) { return ivec2(floor((xz - uCorner) / DX)); }
bool inside(ivec2 c) { return c.x >= 3 && c.y >= 3 && c.x < uN - 3 && c.y < uN - 3; }
vec2 velOf(vec4 s) { float h = s.x - s.w; return h > 0.03 ? s.yz / h : vec2(0.); }
// The surface's velocity, turned back upstream in a stopper's roller (sim.js surfaceVelocity).
${SURFACE_GLSL}
vec2 surfVel(ivec2 c, vec4 s) { return surfaceVel(velOf(s), texelFetch(uAux, c, 0).w); }

void dead() { oPos = vec4(0., -1e4, 0., 0.); oVel = vec4(0.); }

void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  vec4 p = texelFetch(uPos, id, 0);
  vec4 v = texelFetch(uVel, id, 0);
  vec2 seed = vec2(id) + fract(uTime * vec2(0.6180339, 0.4142136)) * 997.;

  if (p.w <= 0.) {
    ivec2 c = ivec2(hash(seed) * float(uN), hash(seed + 3.1) * float(uN));
    if (!inside(c)) { dead(); return; }
    vec4 s = st(c);
    float h = s.x - s.w;
    if (h < 0.08) { dead(); return; }
    vec2 u = velOf(s);
    vec4 sE = st(c + ivec2(1, 0)), sW = st(c - ivec2(1, 0)), sS = st(c + ivec2(0, 1)), sN = st(c - ivec2(0, 1));
    // Trapped air: the flow converging hard (a depth-averaged stand-in for Ihmsen's approach speed).
    float conv = -((velOf(sE).x - velOf(sW).x) + (velOf(sS).y - velOf(sN).y)) / (2. * DX);
    float Ita = Phi(conv, 2., 10.);                                   // 1/s, chosen
    // Wave crest (C&M): steep, rising and convex, all three at once.
    vec2 grad = vec2(sE.x - sW.x, sS.x - sN.x) / (2. * DX);
    float lap = (sE.x + sW.x + sS.x + sN.x - 4. * s.x) / (DX * DX);
    float rise = uHasPrev * (s.x - texelFetch(uPrev, c, 0).x) / SDT;  // m/s
    float Iwc = Phi(length(grad), 0.2, 0.8) * Phi(rise, 0.03, 0.5) * Phi(-lap, 0.5, 5.);
    // Pour-over (C&M's waterfall face): the bed falls away steeply ahead of moving water.
    float sp = length(u);
    vec2 dir = sp > 0.3 ? u / sp : vec2(0.);
    float bedDrop = (s.w - st(c + ivec2(round(dir * 3.))).w) / (3. * DX);
    float Iwf = Phi(bedDrop, 0.5, 1.5) * Phi(sp, 1., 3.);
    // Kinetic energy gate (Ihmsen): calm water makes nothing, however it is shaped.
    float Ik = Phi(0.5 * sp * sp, 1.5, 12.);                          // J/kg, chosen
    // White water: where the solver says the water is full of air (aerated, in a roller, or torn), it is drawn
    // as a churning mass of soft lumps in the top of the water, not as paint on the surface. Kind 3.
    vec4 ax = texelFetch(uAux, c, 0);
    float Iw = smoothstep(0.06, 0.4, ax.x) + 0.6 * ax.w + 0.25 * smoothstep(0.5, 1., ax.z);
    if (hash(seed + 12.3) < Iw * uRateW * uDt) {
      vec2 jw = vec2(hash(seed + 1.7), hash(seed + 2.3)) - 0.5;
      float lift = min(0.25, 0.5 * h * ax.x / (1. - ax.x));           // the air's bulk, as water.js draws it
      vec3 pw = vec3(uCorner.x + (float(c.x) + 0.5 + jw.x) * DX, s.x + lift, uCorner.y + (float(c.y) + 0.5 + jw.y) * DX);
      vec2 us = surfVel(c, s);
      oPos = vec4(pw, 0.5 + 1.0 * hash(seed + 3.7));
      oVel = vec4(us.x, 0., us.y, 3.);                                // y holds the lump's age
      return;
    }
    float n = Ik * (1.0 * Ita + 1.5 * Iwc) + 1.2 * Iwf;
    if (hash(seed + 7.7) > n * uRate * uDt) { dead(); return; }

    // Where and how fast: from the water's own motion, with a little spread across it (Ihmsen's cylinder).
    vec2 jit = vec2(hash(seed + 1.3), hash(seed + 2.9)) - 0.5;
    vec3 pos = vec3(uCorner.x + (float(c.x) + 0.5 + jit.x) * DX, s.x, uCorner.y + (float(c.y) + 0.5 + jit.y) * DX);
    vec2 side = vec2(-dir.y, dir.x);
    float spread = hash(seed + 4.4) * 2. - 1.;
    float r = hash(seed + 5.5);
    vec3 vel;
    float kind;
    if (Iwf > 0.3 && r < 0.7) {
      // Off a lip: the flow's own velocity and a little scatter; gravity bends it into a curtain.
      vel = vec3(u.x, 0.2 * hash(seed + 6.1), u.y) + vec3(side.x, 0., side.y) * spread * 0.08 * sp;
      kind = 0.;
    } else if (r < 0.75) {
      // Spray off a crest or a jump's face: mostly forward with the water, rising only as hard as it tears.
      float up = (0.1 * max(rise, 0.) / 0.05 * 0.5 + 0.8 * Ita + 0.3) * (0.4 + hash(seed + 6.6));
      vel = vec3(u.x * 0.9, min(up, 2.5), u.y * 0.9) + vec3(side.x, 0., side.y) * spread * (0.15 + 0.1 * sp);
      kind = 0.;
    } else if (r < 0.9) {
      vec2 us = surfVel(c, s);
      vel = vec3(us.x, 0., us.y);                                     // foam, born on the torn surface
      kind = 1.;
    } else {
      pos.y = s.x - h * (0.15 + 0.5 * hash(seed + 8.8));             // bubbles, carried under
      vel = vec3(u.x, 0., u.y);
      kind = 2.;
    }
    oPos = vec4(pos, kind == 1. ? 1.5 + 2.5 * hash(seed + 9.9) : 3.);
    oVel = vec4(vel, kind);
    return;
  }

  ivec2 c = cellOf(p.xz);
  if (!inside(c)) { dead(); return; }
  vec4 s = st(c);
  float h = s.x - s.w;
  vec2 wu = surfVel(c, s);
  vec2 wm = velOf(s);
  float life = p.w - uDt;
  vec2 s2 = seed + 13.7;
  if (v.w < 0.5) {
    // Spray: ballistic, with a little air drag.
    v.y -= G * uDt;
    v.xyz *= exp(-uDt * 0.4);
    p.xyz += v.xyz * uDt;
    if (p.y < s.x && v.y < 0.) {
      if (h < 0.03) { dead(); return; }
      // Landing: some becomes foam, more of it the harder it lands; some is driven under as bubbles.
      float r = hash(s2), k = clamp(-v.y / 4., 0.2, 1.);
      if (r < 0.25 * k) { v = vec4(wu.x, 0., wu.y, 1.); p.y = s.x; life = 1. + 2. * hash(s2 + 1.); }
      else if (r < 0.4 * k) { v = vec4(wu.x, -0.3, wu.y, 2.); p.y = s.x - 0.1; life = 1.5; }
      else { dead(); return; }
    }
  } else if (v.w < 1.5) {
    // Foam rides the surface with the flow (Ihmsen: carried by the fluid, held at the surface).
    if (h < 0.03) { dead(); return; }
    v = vec4(wu.x, 0., wu.y, 1.);
    p.xz += wu * uDt;
    p.y = s.x;
  } else if (v.w > 2.5) {
    // A lump of white water: carried by the surface's flow, kicked about at random (the churn), riding up and
    // down through the top of the water with the air's bulk.
    if (h < 0.05) { dead(); return; }
    vec4 ax = texelFetch(uAux, c, 0);
    vec2 kick = vec2(hash(s2 + 2.1), hash(s2 + 3.3)) - 0.5;
    v.xz += (wu - v.xz) * min(1., uDt * 3.) + kick * 14. * uDt;
    p.xz += v.xz * uDt;
    v.y += uDt;
    float lift = min(0.25, 0.5 * h * ax.x / (1. - ax.x));
    float ph = hash(vec2(id)) * 6.2831;
    p.y = s.x + lift + 0.12 * sin(v.y * 7. + ph) - 0.05;
  } else {
    // Bubbles: buoyancy and drag toward the flow; at the surface they turn to foam.
    v.y = min(v.y + 3. * uDt, 0.35);
    v.xz += (wm - v.xz) * min(1., uDt * 4.);
    p.xyz += v.xyz * uDt;
    if (p.y >= s.x) { v = vec4(wu.x, 0., wu.y, 1.); p.y = s.x; life = max(life, 1. + 2. * hash(s2)); }
  }
  if (life <= 0.) { dead(); return; }
  oPos = vec4(p.xyz, life);
  oVel = v;
}
`;

export class Spray {
  constructor(renderer, sim, { size = 256, rate = 150, rateW = 14 } = {}) {
    this.renderer = renderer;
    this.sim = sim;
    this.size = size;
    const mk = () =>
      new THREE.WebGLRenderTarget(size, size, {
        count: 2, type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter, depthBuffer: false, generateMipmaps: false,
      });
    this.rt = [mk(), mk()];
    const init = new THREE.DataTexture(new Float32Array(size * size * 4), size, size, THREE.RGBAFormat, THREE.FloatType);
    init.needsUpdate = true;
    this.update = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: 'in vec3 position; void main() { gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: UPDATE,
      uniforms: {
        uPos: { value: init }, uVel: { value: init }, uState: { value: null }, uPrev: { value: null }, uAux: { value: null },
        uHasPrev: { value: 0 }, uCorner: { value: new THREE.Vector2() }, uN: { value: sim.n }, uDt: { value: 0 },
        uTime: { value: 0 }, uRate: { value: rate }, uRateW: { value: rateW },
      },
      depthTest: false, depthWrite: false,
    });
    this.scene = new THREE.Scene();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const quad = new THREE.Mesh(g, this.update);
    quad.frustumCulled = false;
    this.scene.add(quad);
    this.camera = new THREE.Camera();

    // Drawing: one quad a particle. Spray is a droplet streaked along its motion over a frame (C&M draw
    // spray stretched along velocity); foam is a flat fleck lying on the water; bubbles are small and dimmed
    // by the water above them.
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    const ids = new Float32Array(size * size * 2);
    for (let i = 0; i < size * size; i++) { ids[i * 2] = i % size; ids[i * 2 + 1] = Math.floor(i / size); }
    geo.setAttribute('pid', new THREE.InstancedBufferAttribute(ids, 2));
    geo.instanceCount = size * size;
    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      transparent: true, depthWrite: false,
      uniforms: {
        uPos: { value: null }, uVel: { value: null }, uState: { value: null }, uCorner: { value: new THREE.Vector2() },
        uN: { value: sim.n }, uDX: { value: DX }, uAspect: { value: 1 }, uStreak: { value: 1 / 30 },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color(1, 1, 1) },
        uFogColor: { value: new THREE.Color() }, uFogDensity: { value: 0 },
      },
      vertexShader: /* glsl */ `
        precision highp sampler2D;
        in vec2 pid;
        uniform sampler2D uPos; uniform sampler2D uVel; uniform sampler2D uState;
        uniform vec2 uCorner; uniform int uN; uniform float uDX; uniform float uAspect; uniform float uStreak;
        out vec2 vUv; out float vAlpha; out float vKind; out float vDist;
        float rnd(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          ivec2 id = ivec2(pid);
          vec4 p = texelFetch(uPos, id, 0);
          vec4 v = texelFetch(uVel, id, 0);
          vKind = v.w; vUv = position.xy;
          if (p.w <= 0.) { gl_Position = vec4(2., 2., 2., 1.); vAlpha = 0.; vDist = 0.; return; }
          float r = rnd(pid);
          vec3 world = p.xyz;
          vec4 clip;
          if (v.w < 0.5) {
            // A drop streaked over one frame of its motion, measured on screen (aspect-corrected).
            float w = 0.025 + 0.05 * r * r;
            vec4 c0 = projectionMatrix * viewMatrix * vec4(world, 1.);
            vec4 c1 = projectionMatrix * viewMatrix * vec4(world + v.xyz * uStreak, 1.);
            vec2 a = vec2(uAspect, 1.);
            vec2 d = (c1.xy / max(c1.w, 0.05) - c0.xy / c0.w) * a;
            float len = length(d);
            vec2 along = len > 1e-5 ? d / len : vec2(1., 0.);
            vec2 across = vec2(-along.y, along.x);
            float pw = w * projectionMatrix[1][1] / max(c0.w, 0.3);
            vec2 off = (along * (position.x * (0.5 * len + pw) + 0.5 * len) + across * position.y * pw) / a;
            clip = c0 + vec4(off * c0.w, 0., 0.);
            // A long streak spreads the same water thinner.
            vAlpha = 0.9 * clamp(p.w * 2., 0., 1.) * clamp(2. * pw / (0.5 * len + pw), 0.3, 1.);
          } else if (v.w < 1.5) {
            // A fleck lying flat on the water, turned at random.
            float ang = r * 6.2831;
            vec2 e1 = vec2(cos(ang), sin(ang)), e2 = vec2(-e1.y, e1.x);
            float size = 0.05 + 0.1 * fract(r * 7.3);
            world.xz += (e1 * position.x * 1.4 + e2 * position.y) * size;
            world.y += 0.02;
            clip = projectionMatrix * viewMatrix * vec4(world, 1.);
            vAlpha = 0.75 * clamp(p.w * 0.7, 0., 1.);
          } else if (v.w > 2.5) {
            // A soft lump of white water, facing the camera, swelling a little as it ages.
            float age = v.y;
            vec4 mv = viewMatrix * vec4(world, 1.);
            float size = (0.1 + 0.16 * r * r) * (0.7 + 0.3 * smoothstep(0., 0.4, age));
            mv.xy += position.xy * size;
            clip = projectionMatrix * mv;
            vAlpha = 0.45 * smoothstep(0., 0.12, age) * smoothstep(0., 0.3, p.w);
          } else {
            vec4 mv = viewMatrix * vec4(world, 1.);
            mv.xy += position.xy * (0.012 + 0.015 * r);
            clip = projectionMatrix * mv;
            ivec2 c = ivec2(floor((world.xz - uCorner) / uDX));
            float surf = texelFetch(uState, clamp(c, ivec2(0), ivec2(uN - 1)), 0).x;
            vAlpha = 0.7 * exp(-max(0., surf - world.y) * 3.);
          }
          vDist = clip.w;
          gl_Position = clip;
        }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uFogColor; uniform float uFogDensity;
        in vec2 vUv; in float vAlpha; in float vKind; in float vDist;
        out vec4 outColor;
        void main() {
          float r2 = dot(vUv, vUv);
          if (r2 > 1.) discard;
          float a = vAlpha * (1. - r2) * (1. - r2);
          vec3 col = vec3(0.93, 0.96, 0.97) * (uSunColor * 0.45 + 0.6);
          if (vKind > 2.5) {
            // Lit as a ball of foam: bright on the sun's side, grey-green underneath, so the mass has depth.
            vec3 nn = vec3(vUv.x, vUv.y, sqrt(1. - r2));
            float lit = 0.5 + 0.5 * clamp(nn.y * 0.8 + 0.4, 0., 1.);
            col = mix(vec3(0.55, 0.66, 0.66), vec3(0.97, 0.98, 0.99), lit) * (uSunColor * 0.4 + 0.65);
            a = vAlpha * smoothstep(1., 0.35, sqrt(r2));
          }
          if (vKind > 1.5 && vKind < 2.5) col *= vec3(0.7, 0.88, 0.88);
          float fog = 1. - exp(-pow(uFogDensity * vDist, 2.));
          outColor = vec4(mix(col, uFogColor, fog), a);
        }`,
    });
    this.points = new THREE.Mesh(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    this.time = 0;
  }

  // steps: how many solver steps this frame took (the rise rate needs the state from one step before).
  step(dt, steps = 1) {
    if (dt <= 0) return;
    this.time += dt;
    const u = this.update.uniforms, sim = this.sim;
    const src = this.rt[0], dst = this.rt[1];
    if (this.started) { u.uPos.value = src.textures[0]; u.uVel.value = src.textures[1]; }
    this.started = true;
    u.uState.value = sim.state[0].texture;
    u.uAux.value = sim.aux[0].texture;
    u.uPrev.value = sim.state[2].texture; // sim.step() leaves the state before it here
    u.uHasPrev.value = steps > 0 ? 1 : 0;
    u.uCorner.value.set(sim.cornerX, sim.cornerZ);
    u.uDt.value = dt;
    u.uTime.value = this.time;
    const r = this.renderer, prev = r.getRenderTarget();
    r.setRenderTarget(dst);
    r.render(this.scene, this.camera);
    r.setRenderTarget(prev);
    this.rt = [dst, src];
    const m = this.material.uniforms;
    m.uPos.value = dst.textures[0];
    m.uVel.value = dst.textures[1];
    m.uState.value = sim.state[0].texture;
    m.uCorner.value.set(sim.cornerX, sim.cornerZ);
  }
}
