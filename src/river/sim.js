// The river near the raft, solved on the GPU as shallow water.
//
// A port of skate-game's river solver (native/src/river_swe.cpp and include/skate/river.h, with the GPU split of
// native/view/shaders/river_*.hlsl) to WebGL2 fragment shaders:
//   - the central-upwind flux of Kurganov, Noelle and Petrova with the hydrostatic reconstruction of Audusse et al.
//     (second order, generalised minmod limiter, theta 1.3), well balanced and positive, wet and dry;
//   - desingularised velocities (Kurganov and Petrova 2007 eq. 2.17), Manning's friction taken semi-implicitly;
//   - two-stage SSP Runge-Kutta;
//   - air under the surface and foam on it, made where fast water converges hard (a jump's toe, water piling onto
//     a rock), rising out into foam, as river.h's Settings::air.
// The solver runs in a window of N x N cells of DX metres that scrolls with the raft (skate-game's plan step 6,
// "scrolling along every river"). Cells beyond the window are the drawn river (world.js's guess), so the window's
// edges are fed and drained by the river as drawn.
//
// Stated approximations, beyond river.h's own:
//   - the time step is fixed from a speed bound (no GPU max-reduction); speeds are clamped to MAX_SPEED so the
//     bound holds;
//   - air and foam are carried semi-Lagrangian by the velocity, not by the step's mass fluxes, and once a frame;
//   - the bed is sampled at cell centres (river_swe.cpp averages the cell's corners).
import * as THREE from 'three';
import { BED_DX, GUESS_DX } from './world.js';

export const DX = BED_DX; // m per solver cell: one bed texel a cell (the fine window)
export const PARENT_SCALE = 4; // the coarse window ahead: 4 bed texels (1 m) a cell
export const MAX_SPEED = 9; // m/s
// Where the roller mask is 1, the surface runs back upstream at this share of the mean speed (see the AIR pass).
export const ROLLER_BACK = 0.8;
// The surface water's velocity: the depth average, turned back where a stopper's roller is.
// The backflow is capped at ROLLER_BACK_MAX m/s (about 0.4 of this river's fastest inflows, ~6 m/s), so a toe
// cell where the mask is full but the water is still fast does not run back faster than measured rollers do.
export const ROLLER_BACK_MAX = 2.5;
export function surfaceVelocity(u, v, roller) {
  const sp = Math.hypot(u, v);
  const k = Math.max(1 - roller * (1 + ROLLER_BACK), -ROLLER_BACK_MAX / Math.max(sp, 1e-6));
  return [u * k, v * k];
}
// The same rule in GLSL, for the drawing and the particles.
export const SURFACE_GLSL = `
vec2 surfaceVel(vec2 u, float r) {
  float k = max(1. - r * ${(1 + ROLLER_BACK).toFixed(4)}, -${ROLLER_BACK_MAX.toFixed(3)} / max(length(u), 1e-6));
  return u * k;
}`;
const G = 9.81;
const MAX_DEPTH = 4; // m, for the time step's bound
export const DT = (0.25 * DX) / (MAX_SPEED + Math.sqrt(G * MAX_DEPTH));
const dtFor = (dx) => (0.25 * dx) / (MAX_SPEED + Math.sqrt(G * MAX_DEPTH));

const common = (scale) => /* glsl */ `
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uWorldBed;   // R: bed, BED_DX texels
uniform sampler2D uGuess;      // RGBA: surface, u, v, depth at GUESS_DX
uniform ivec2 uOrigin;         // window's cell (0,0) in world bed texels
uniform ivec2 uBedSize;
uniform ivec2 uGuessSize;
uniform int uN;
// Outside the window: a coarser solver running further ahead (the parent), or else the drawn river.
uniform sampler2D uParent;
uniform ivec2 uParentOrigin;  // the parent window's cell (0,0) in world bed texels
uniform int uParentN;
uniform float uHasParent;
const int SCALE = ${scale};    // bed texels a cell
const int PSCALE = ${PARENT_SCALE};
const float DX = ${(DX * scale).toFixed(6)};
const float GDX = ${GUESS_DX.toFixed(6)};
const float G = 9.81;
const float DRY = 0.01;
const float ROLLER_BACK = ${ROLLER_BACK.toFixed(4)};
const float EPS = 1e-8; // DRY^4

${SURFACE_GLSL}
float bedT(ivec2 t) { return texelFetch(uWorldBed, clamp(t, ivec2(0), uBedSize - 1), 0).r; }
// The bed of a cell (wc in cells): one texel, or for a coarse cell the mean of four inside it.
float bedW(ivec2 wc) {
  if (SCALE == 1) return bedT(wc);
  ivec2 t = wc * SCALE; int a = SCALE / 4, b = (3 * SCALE) / 4;
  return 0.25 * (bedT(t + ivec2(a, a)) + bedT(t + ivec2(b, a)) + bedT(t + ivec2(a, b)) + bedT(t + ivec2(b, b)));
}

vec4 guessRaw(vec2 p) { // p in guess texels, bilinear by hand (float textures need not filter on phones)
  vec2 f = p - 0.5; ivec2 i = ivec2(floor(f)); vec2 t = f - vec2(i);
  ivec2 m = uGuessSize - 1;
  vec4 a = texelFetch(uGuess, clamp(i, ivec2(0), m), 0);
  vec4 b = texelFetch(uGuess, clamp(i + ivec2(1, 0), ivec2(0), m), 0);
  vec4 c = texelFetch(uGuess, clamp(i + ivec2(0, 1), ivec2(0), m), 0);
  vec4 d = texelFetch(uGuess, clamp(i + ivec2(1, 1), ivec2(0), m), 0);
  // A dry or missing corner (-1000) must not drag the surface down: take the wet corners' mean surface.
  vec4 wa = vec4(a.x > -500., b.x > -500., c.x > -500., d.x > -500.);
  vec4 wt = vec4((1. - t.x) * (1. - t.y), t.x * (1. - t.y), (1. - t.x) * t.y, t.x * t.y) * wa;
  float sw = wt.x + wt.y + wt.z + wt.w;
  if (sw < 1e-4) return vec4(-1000., 0., 0., 0.);
  return (a * wt.x + b * wt.y + c * wt.z + d * wt.w) / sw;
}

// The parent's (surface, u, v) at a point in parent cells, bilinear over its wet cells; x < -500 if none.
vec4 parentRaw(vec2 p) {
  vec2 f = p - 0.5; ivec2 i = ivec2(floor(f)); vec2 t = f - vec2(i);
  if (i.x < 1 || i.y < 1 || i.x >= uParentN - 2 || i.y >= uParentN - 2) return vec4(-1000.);
  // Written out corner by corner, with no arrays or loops: some phone GPU compilers mishandle local arrays.
  vec4 a = texelFetch(uParent, i, 0), b = texelFetch(uParent, i + ivec2(1, 0), 0);
  vec4 c = texelFetch(uParent, i + ivec2(0, 1), 0), d = texelFetch(uParent, i + ivec2(1, 1), 0);
  float ha = a.x - a.w, hb = b.x - b.w, hc = c.x - c.w, hd = d.x - d.w;
  float wa = (1. - t.x) * (1. - t.y) * step(0.05, ha), wb = t.x * (1. - t.y) * step(0.05, hb);
  float wc = (1. - t.x) * t.y * step(0.05, hc), wd = t.x * t.y * step(0.05, hd);
  float sw = wa + wb + wc + wd;
  if (sw < 1e-4) return vec4(-1000.);
  vec4 acc = wa * vec4(a.x, a.yz / max(ha, 0.05), 0.) + wb * vec4(b.x, b.yz / max(hb, 0.05), 0.)
           + wc * vec4(c.x, c.yz / max(hc, 0.05), 0.) + wd * vec4(d.x, d.yz / max(hd, 0.05), 0.);
  return acc / sw;
}

// Outside the window at a world cell: (w, hu, hv, B), from the parent where it reaches, else the drawn river.
vec4 guessAt(ivec2 wc) {
  float B = bedW(wc);
  vec4 g = vec4(-1000.);
  if (uHasParent > 0.5) g = parentRaw(((vec2(wc) + 0.5) * float(SCALE) - vec2(uParentOrigin * PSCALE)) / float(PSCALE));
  if (g.x < -500.) g = guessRaw((vec2(wc) + 0.5) * DX / GDX);
  float w = max(g.x, B);
  float h = w - B;
  return vec4(w, h * g.y, h * g.z, B);
}
`;

const RATES = /* glsl */ `
uniform sampler2D uState;   // (w, hu, hv, B) the stage's input
uniform sampler2D uBase;    // the step's start, for stage 2
uniform float uStage;       // 0: U + dt R(U);  1: (base + U + dt R(U)) / 2, friction
uniform float uDt;
uniform float uManning;
out vec4 outState;

vec4 cell(ivec2 c) {
  if (c.x < 0 || c.y < 0 || c.x >= uN || c.y >= uN) return guessAt(uOrigin + c);
  return texelFetch(uState, c, 0);
}

float minmod3(float a, float b, float c) {
  if (a > 0. && b > 0. && c > 0.) return min(a, min(b, c));
  if (a < 0. && b < 0. && c < 0.) return max(a, max(b, c));
  return 0.;
}
const float TH = 1.3;
float slope(float l, float c, float r) { return 0.5 * minmod3(TH * (c - l), 0.5 * (r - l), TH * (r - c)); }

float vel(float h, float q) {
  float h4 = h * h * h * h;
  float d = sqrt(h4 + max(h4, EPS));
  return d > 0. ? 1.41421356 * h * q / d : 0.;
}

// Reconstructed values at a cell's two faces along one axis: h, w, qn, qt at the minus and plus face.
// n selects the normal discharge: 1 for x (hu), 2 for z (hv).
struct Side { float h; float w; float qn; float qt; };
void recon(vec4 l, vec4 c, vec4 r, bool xdir, out Side mi, out Side pl) {
  float h = c.x - c.w, hl = l.x - l.w, hr = r.x - r.w;
  float gh = slope(hl, h, hr);
  float gw = slope(l.x, c.x, r.x);
  float qn = xdir ? c.y : c.z, qt = xdir ? c.z : c.y;
  float gn = xdir ? slope(l.y, c.y, r.y) : slope(l.z, c.z, r.z);
  float gt = xdir ? slope(l.z, c.z, r.z) : slope(l.y, c.y, r.y);
  mi = Side(h - gh, c.x - gw, qn - gn, qt - gt);
  pl = Side(h + gh, c.x + gw, qn + gn, qt + gt);
}

// A face between L (minus side) and R: the hydrostatic reconstruction against the higher bed, the
// central-upwind flux, and the pressure each side loses to the step (pL, pR). f = (h, normal, along).
vec3 face(Side L, Side R, out float pL, out float pR) {
  float bL = L.w - L.h, bR = R.w - R.h, b = max(bL, bR);
  float uL = vel(L.h, L.qn), tL = vel(L.h, L.qt), uR = vel(R.h, R.qn), tR = vel(R.h, R.qt);
  float sL = max(0., L.w - b), sR = max(0., R.w - b);
  pL = 0.5 * G * (L.h * L.h - sL * sL);
  pR = 0.5 * G * (R.h * R.h - sR * sR);
  float cL = sqrt(G * sL), cR = sqrt(G * sR);
  float ap = max(max(uL + cL, uR + cR), 0.), am = min(min(uL - cL, uR - cR), 0.);
  if (ap - am < 1e-9) return vec3(0.);
  vec3 FL = vec3(sL * uL, sL * uL * uL + 0.5 * G * sL * sL, sL * uL * tL);
  vec3 FR = vec3(sR * uR, sR * uR * uR + 0.5 * G * sR * sR, sR * uR * tR);
  vec3 UL = vec3(sL, sL * uL, sL * tL), UR = vec3(sR, sR * uR, sR * tR);
  float inv = 1. / (ap - am);
  return (ap * FL - am * FR) * inv + ap * am * inv * (UR - UL);
}

void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 U = texelFetch(uState, c, 0);
  vec4 xm2 = cell(c + ivec2(-2, 0)), xm1 = cell(c + ivec2(-1, 0)), xp1 = cell(c + ivec2(1, 0)), xp2 = cell(c + ivec2(2, 0));
  vec4 zm2 = cell(c + ivec2(0, -2)), zm1 = cell(c + ivec2(0, -1)), zp1 = cell(c + ivec2(0, 1)), zp2 = cell(c + ivec2(0, 2));

  Side aM, aP, cWm, cEp, bM, bP; // x: left neighbour, this cell, right neighbour
  recon(xm2, xm1, U, true, aM, aP);
  recon(xm1, U, xp1, true, cWm, cEp);
  recon(U, xp1, xp2, true, bM, bP);
  float pLw, pRw, pLe, pRe;
  vec3 fW = face(aP, cWm, pLw, pRw);
  vec3 fE = face(cEp, bM, pLe, pRe);

  Side dM, dP, cNm, cSp, eM, eP; // z
  recon(zm2, zm1, U, false, dM, dP);
  recon(zm1, U, zp1, false, cNm, cSp);
  recon(U, zp1, zp2, false, eM, eP);
  float pLn, pRn, pLs, pRs;
  vec3 fN = face(dP, cNm, pLn, pRn);
  vec3 fS = face(cSp, eM, pLs, pRs);

  float inv = 1. / DX;
  float srcU = -0.5 * G * (cWm.h + cEp.h) * ((cEp.w - cEp.h) - (cWm.w - cWm.h)) * inv;
  float srcV = -0.5 * G * (cNm.h + cSp.h) * ((cSp.w - cSp.h) - (cNm.w - cNm.h)) * inv;
  // fX = (h, hu, hv) for x faces; for z faces f = (h, hv, hu).
  float rw = -(fE.x - fW.x) * inv - (fS.x - fN.x) * inv;
  float rhu = -((fE.y + pLe) - (fW.y + pRw)) * inv - (fS.z - fN.z) * inv + srcU;
  float rhv = -(fE.z - fW.z) * inv - ((fS.y + pLs) - (fN.y + pRn)) * inv + srcV;

  float B = U.w;
  vec3 next = U.xyz + uDt * vec3(rw, rhu, rhv);
  if (uStage > 0.5) {
    vec4 base = texelFetch(uBase, c, 0);
    next = 0.5 * base.xyz + 0.5 * next;
  }
  float w = max(B, next.x);
  float h = w - B;
  float uu = vel(h, next.y), vv = vel(h, next.z);
  if (uStage > 0.5 && h > 0.) {
    float sp = sqrt(uu * uu + vv * vv);
    float f = 1. / (1. + uDt * G * uManning * uManning * sp / pow(max(h, 1e-3), 4. / 3.));
    uu *= f; vv *= f;
  }
  float sp = sqrt(uu * uu + vv * vv);
  if (sp > ${MAX_SPEED.toFixed(1)}) { uu *= ${MAX_SPEED.toFixed(1)} / sp; vv *= ${MAX_SPEED.toFixed(1)} / sp; }
  outState = vec4(w, h * uu, h * vv, B);
}
`;

// Air (share of the water) and foam, once a frame.
const AIR = /* glsl */ `
uniform sampler2D uState;
uniform sampler2D uAux;   // x: air share, y: foam (m of air a square metre), z: churn (0..1, for drawing),
                          // w: the roller, 0..1 (the surface runs back upstream where it is 1)
uniform float uDt;
out vec4 outAux;
const float ENTRAIN = 4.0, CONV0 = 1.5, CONV1 = 8.0, EN0 = 1.5, EN1 = 8.0, FR0 = 1.4, FR1 = 2.6, MOST = 0.6;
const float ROLLER_LIFE = 2.5;
const float RISE = 0.6, FOAM_LIFE = 5.0, FOAM_YIELD = 0.08;
float ramp(float x, float a, float b) { return clamp((x - a) / (b - a), 0., 1.); }
vec4 st(ivec2 c) { c = clamp(c, ivec2(0), ivec2(uN - 1)); return texelFetch(uState, c, 0); }
vec2 velAt(vec4 s) { float h = s.x - s.w; return h > DRY ? s.yz / h : vec2(0.); }
vec4 auxBil(vec2 p) {
  vec2 f = p - 0.5; ivec2 i = ivec2(floor(f)); vec2 t = f - vec2(i);
  ivec2 m = ivec2(uN - 1);
  vec4 a = texelFetch(uAux, clamp(i, ivec2(0), m), 0), b = texelFetch(uAux, clamp(i + ivec2(1, 0), ivec2(0), m), 0);
  vec4 c = texelFetch(uAux, clamp(i + ivec2(0, 1), ivec2(0), m), 0), d = texelFetch(uAux, clamp(i + ivec2(1, 1), ivec2(0), m), 0);
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = st(c);
  float h = s.x - s.w;
  vec2 v = velAt(s);
  if (h <= DRY) { vec4 o = texelFetch(uAux, c, 0); outAux = vec4(0., o.y * exp(-uDt / FOAM_LIFE), 0., 0.); return; }
  vec4 prev = auxBil(gl_FragCoord.xy - v * uDt / DX);
  // Foam and churn sit on the surface, so they ride the surface velocity: the mean less the roller, which in
  // a stopper runs back upstream to the toe.
  float sp0 = length(v);
  vec2 vs = surfaceVel(v, texelFetch(uAux, c, 0).w);
  vec4 prevS = auxBil(gl_FragCoord.xy - vs * uDt / DX);
  prev.yz = prevS.yz;
  vec2 vE = velAt(st(c + ivec2(1, 0))), vW = velAt(st(c - ivec2(1, 0))), vS = velAt(st(c + ivec2(0, 1))), vN = velAt(st(c - ivec2(0, 1)));
  float div = (vE.x - vW.x + vS.y - vN.y) / (2. * DX);
  float curl = (vE.y - vW.y - vS.x + vN.x) / (2. * DX);
  float e = 0.5 * dot(v, v);
  float fr = 0., vfast = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec4 q = st(c + ivec2(i, j)); float hh = q.x - q.w;
    if (hh > DRY) { float sp = length(q.yz / hh); fr = max(fr, sp / sqrt(G * hh)); vfast = max(vfast, sp); }
  }
  float gate = ramp(-div, CONV0, CONV1) * ramp(e, EN0, EN1) * ramp(fr, FR0, FR1);
  // Plunging: fast water pouring down a steep surface (over a ledge's lip, off a rock) is torn white.
  vec4 sE = st(c + ivec2(1, 0)), sW = st(c - ivec2(1, 0)), sS = st(c + ivec2(0, 1)), sN = st(c - ivec2(0, 1));
  float gx = (sE.x - sE.w > DRY && sW.x - sW.w > DRY) ? (sE.x - sW.x) / (2. * DX) : 0.;
  float gz = (sS.x - sS.w > DRY && sN.x - sN.w > DRY) ? (sS.x - sN.x) / (2. * DX) : 0.;
  float plunge = ramp(length(vec2(gx, gz)), 0.35, 1.2) * ramp(e, 3.0, 10.0);
  float jump = gate;
  gate = max(gate, plunge);
  float a = clamp(prev.x, 0., MOST);
  a += uDt * ENTRAIN * gate * (1. - a / MOST);
  float out_ = a * (1. - exp(-uDt * RISE / h));
  a = min(MOST, a - out_);
  float foam = max(0., prev.y + FOAM_YIELD * out_ * h + uDt * 0.01 * gate) * exp(-uDt / FOAM_LIFE);
  // Churn: how broken the surface looks, from speed, shear and the bed's roughness; carried, for drawing only.
  float churn = max(prev.z * exp(-uDt / 1.0), clamp(abs(curl) * 0.05 + gate + ramp(fr, 1.2, 2.5) * 0.3, 0., 1.));
  // The roller: below a hydraulic jump the surface water turns back upstream toward the toe, over the faster
  // flow under it. A depth-averaged solver cannot have it (one velocity a column), so it is carried here as a
  // mask, 1 at the toe, carried down with the mean flow and dying over ROLLER_LIFE, so it reaches a few metres
  // below the toe. Where it is 1 the surface runs back upstream at ROLLER_BACK of the mean speed: in measured
  // jumps the surface recirculates at about 0.4 of the inflow's speed (Chanson 2011, "Hydraulic jumps:
  // turbulence and air bubble entrainment": V_recirc / V1 about -0.4), and below this river's ledges the mean
  // just under the toe is about half the inflow's, so 0.4 / 0.5 = 0.8 (measured with tools/hole.cjs: 2.7 m/s
  // under a 5.4 m/s inflow). The life is chosen (stated approximation; skate-game's river-sim.md, stage R4).
  // surfaceVelocity() in sim.js and the drawing use the same rule.
  float rb = max(prev.w * exp(-uDt / ROLLER_LIFE), ramp(jump, 0., 0.25));
  rb *= ramp(h, 0.25, 0.6);
  outAux = vec4(a, foam, churn, rb);
}
`;

// Shift the window by uShift cells; new cells from the drawn river.
const SHIFT = /* glsl */ `
uniform sampler2D uSrc;
uniform ivec2 uShift;
uniform float uAuxMode; // 1: shifting the air/foam texture (new cells are clear water)
out vec4 outV;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec2 p = c + uShift;
  bool inside = p.x >= 0 && p.y >= 0 && p.x < uN && p.y < uN;
  if (uAuxMode > 0.5) { outV = inside ? texelFetch(uSrc, p, 0) : vec4(0.); return; }
  outV = inside ? texelFetch(uSrc, p, 0) : guessAt(uOrigin + c);
}
`;

const VERT = /* glsl */ `
in vec3 position;
void main() { gl_Position = vec4(position.xy, 0., 1.); }
`;

export class RiverSim {
  // scale: bed texels a cell (1 for the fine window, PARENT_SCALE for the coarse one). parent: a coarser RiverSim
  // whose solution fills this window's edges and new cells, so water arrives already settled.
  constructor(renderer, world, { n = 256, manning = 0.045, scale = 1, parent = null } = {}) {
    this.renderer = renderer;
    this.world = world;
    this.n = n;
    this.scale = scale;
    this.dx = DX * scale;
    this.dt = dtFor(this.dx);
    this.parent = parent;
    if (parent && parent.scale !== PARENT_SCALE) throw new Error('a parent window must have scale PARENT_SCALE');
    const gl = renderer.getContext();
    if (!renderer.capabilities.isWebGL2 && !(gl instanceof WebGL2RenderingContext)) throw new Error('WebGL2 is needed');
    if (!renderer.extensions.has('EXT_color_buffer_float')) throw new Error('This browser cannot render to float textures (EXT_color_buffer_float)');

    const rt = () =>
      new THREE.WebGLRenderTarget(n, n, {
        type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
        depthBuffer: false, stencilBuffer: false, generateMipmaps: false,
      });
    this.state = [rt(), rt(), rt()]; // current, stage 1, scratch
    this.aux = [rt(), rt()];

    if (parent) { this.bedTex = parent.bedTex; this.guessTex = parent.guessTex; }
    else {
      this.bedTex = new THREE.DataTexture(world.bed, world.bw, world.bh, THREE.RedFormat, THREE.FloatType);
      this.bedTex.minFilter = this.bedTex.magFilter = THREE.NearestFilter;
      this.bedTex.needsUpdate = true;
      this.guessTex = new THREE.DataTexture(world.guess, world.gw, world.gh, THREE.RGBAFormat, THREE.FloatType);
      this.guessTex.minFilter = this.guessTex.magFilter = THREE.NearestFilter;
      this.guessTex.needsUpdate = true;
    }

    this.origin = new THREE.Vector2(0, 0); // integer bed texels
    const shared = {
      uWorldBed: { value: this.bedTex }, uGuess: { value: this.guessTex },
      uOrigin: { value: this.origin }, uBedSize: { value: new THREE.Vector2(world.bw, world.bh) },
      uGuessSize: { value: new THREE.Vector2(world.gw, world.gh) }, uN: { value: n },
      uParent: { value: null }, uParentOrigin: { value: parent ? parent.origin : new THREE.Vector2() },
      uParentN: { value: parent ? parent.n : 0 }, uHasParent: { value: parent ? 1 : 0 },
    };
    this.shared = shared;
    const mat = (frag, extra) =>
      new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: common(scale) + frag,
        uniforms: { ...shared, ...extra }, depthTest: false, depthWrite: false,
      });
    this.rates = mat(RATES, {
      uState: { value: null }, uBase: { value: null }, uStage: { value: 0 }, uDt: { value: this.dt }, uManning: { value: manning },
    });
    this.air = mat(AIR, { uState: { value: null }, uAux: { value: null }, uDt: { value: 0 } });
    this.shift = mat(SHIFT, { uSrc: { value: null }, uShift: { value: new THREE.Vector2() }, uAuxMode: { value: 0 } });
    // Integer uniforms: three sends Vector2 as vec2; the shaders want ivec2, which three maps from the shader's
    // active uniform type, so Vector2 works for ivec2 too.

    this.scene = new THREE.Scene();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.quad = new THREE.Mesh(geo, this.rates);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    this.camera = new THREE.Camera();
    this.time = 0;
    this.readBuf = null;
  }

  pass(material, target) {
    if (this.parent) this.shared.uParent.value = this.parent.state[0].texture;
    this.quad.material = material;
    const r = this.renderer;
    const prev = r.getRenderTarget();
    r.setRenderTarget(target);
    r.render(this.scene, this.camera);
    r.setRenderTarget(prev);
  }

  // World position of the window's corner (x, z), metres.
  get cornerX() { return this.world.minx + this.origin.x * this.dx; }
  get cornerZ() { return this.world.minz + this.origin.y * this.dx; }

  // Centre the window on a world point, filling it from the drawn river.
  reset(x, z) {
    this.origin.set(Math.round((x - this.world.minx) / this.dx - this.n / 2), Math.round((z - this.world.minz) / this.dx - this.n / 2));
    this.shift.uniforms.uShift.value.set(1 << 20, 0);
    this.shift.uniforms.uSrc.value = this.state[1].texture;
    this.shift.uniforms.uAuxMode.value = 0;
    this.pass(this.shift, this.state[0]);
    this.shift.uniforms.uSrc.value = this.aux[1].texture;
    this.shift.uniforms.uAuxMode.value = 1;
    this.pass(this.shift, this.aux[0]);
  }

  // Keep the window's centre near (x, z): shift by whole cells when it is more than `slack` m off.
  follow(x, z, slack = 6) {
    const cx = this.cornerX + (this.n * this.dx) / 2, cz = this.cornerZ + (this.n * this.dx) / 2;
    const dx = x - cx, dz = z - cz;
    if (Math.abs(dx) < slack && Math.abs(dz) < slack) return false;
    const si = Math.round(dx / this.dx), sk = Math.round(dz / this.dx);
    this.origin.x += si; this.origin.y += sk;
    this.shift.uniforms.uShift.value.set(si, sk);
    this.shift.uniforms.uSrc.value = this.state[0].texture;
    this.shift.uniforms.uAuxMode.value = 0;
    this.pass(this.shift, this.state[2]);
    [this.state[0], this.state[2]] = [this.state[2], this.state[0]];
    this.shift.uniforms.uSrc.value = this.aux[0].texture;
    this.shift.uniforms.uAuxMode.value = 1;
    this.pass(this.shift, this.aux[1]);
    [this.aux[0], this.aux[1]] = [this.aux[1], this.aux[0]];
    return true;
  }

  step() {
    const u = this.rates.uniforms;
    u.uDt.value = this.dt;
    u.uState.value = this.state[0].texture; u.uStage.value = 0;
    this.pass(this.rates, this.state[1]);
    u.uState.value = this.state[1].texture; u.uBase.value = this.state[0].texture; u.uStage.value = 1;
    this.pass(this.rates, this.state[2]);
    [this.state[0], this.state[2]] = [this.state[2], this.state[0]];
    this.time += this.dt;
  }

  // Advance by `seconds` of river (at most maxSteps steps), then carry the air and foam once.
  advance(seconds, maxSteps = 8, { air = true } = {}) {
    const dt = this.dt;
    this.debt = (this.debt ?? 0) + seconds;
    let steps = 0, t = 0;
    while (this.debt >= dt && steps < maxSteps) { this.step(); this.debt -= dt; t += dt; steps++; }
    if (steps === maxSteps) this.debt = Math.min(this.debt, dt); // fall behind rather than spiral
    if (t > 0 && air) {
      const a = this.air.uniforms;
      a.uState.value = this.state[0].texture; a.uAux.value = this.aux[0].texture; a.uDt.value = t;
      this.pass(this.air, this.aux[1]);
      [this.aux[0], this.aux[1]] = [this.aux[1], this.aux[0]];
    }
    return steps;
  }

  // Read a square of cells round a world point: returns a sampler of (surface, u, v, bed) there.
  readAround(x, z, half = 14) {
    const ci = Math.round((x - this.cornerX) / this.dx), ck = Math.round((z - this.cornerZ) / this.dx);
    const size = half * 2;
    const i0 = Math.max(0, Math.min(this.n - size, ci - half)), k0 = Math.max(0, Math.min(this.n - size, ck - half));
    if (!this.readBuf || this.readBuf.length !== size * size * 4) this.readBuf = new Float32Array(size * size * 4);
    this.renderer.readRenderTargetPixels(this.state[0], i0, k0, size, size, this.readBuf);
    if (!this.readAux || this.readAux.length !== this.readBuf.length) this.readAux = new Float32Array(this.readBuf.length);
    this.renderer.readRenderTargetPixels(this.aux[0], i0, k0, size, size, this.readAux);
    return { i0, k0, size, data: this.readBuf, aux: this.readAux, cornerX: this.cornerX, cornerZ: this.cornerZ };
  }

  // Whole-window read (tests and debugging).
  readAll() {
    const buf = new Float32Array(this.n * this.n * 4);
    this.renderer.readRenderTargetPixels(this.state[0], 0, 0, this.n, this.n, buf);
    return buf;
  }
  readAllAux() {
    const buf = new Float32Array(this.n * this.n * 4);
    this.renderer.readRenderTargetPixels(this.aux[0], 0, 0, this.n, this.n, buf);
    return buf;
  }
}

// Bilinear sample of a readAround block at a world point: { w, u, v, B, h } or null outside it.
export function sampleBlock(block, x, z) {
  const fi = (x - block.cornerX) / DX - 0.5 - block.i0, fk = (z - block.cornerZ) / DX - 0.5 - block.k0;
  const i = Math.floor(fi), k = Math.floor(fk);
  if (i < 0 || k < 0 || i >= block.size - 1 || k >= block.size - 1) return null;
  const tx = fi - i, tz = fk - k, d = block.data, S = block.size;
  const res = { w: 0, u: 0, v: 0, B: 0, h: 0, roller: 0, air: 0 };
  const corners = [[i, k, (1 - tx) * (1 - tz)], [i + 1, k, tx * (1 - tz)], [i, k + 1, (1 - tx) * tz], [i + 1, k + 1, tx * tz]];
  for (const [a, b, wt] of corners) {
    const o = (b * S + a) * 4;
    const h = Math.max(0, d[o] - d[o + 3]);
    res.w += d[o] * wt; res.B += d[o + 3] * wt; res.h += h * wt;
    if (h > 0.02) { res.u += (d[o + 1] / h) * wt; res.v += (d[o + 2] / h) * wt; }
    if (block.aux) { res.roller += block.aux[o + 3] * wt; res.air += block.aux[o] * wt; }
  }
  return res;
}
