// The water you see. The solid world is drawn first (index.js); this reads its colour and depth to bend the light from
// the seabed through the surface, absorb it with depth, and reflect boats and islands. Light terms:
//   - reflection by Fresnel, averaged over the ripples too small to draw (Bruneton, Neyret and Holzschuch 2010);
//   - the sun's glitter from the slopes' own spread (Cox and Munk 1954);
//   - water colour from absorption and backscatter: no painted "sea blue". The balance of colours is what
//     Sentinel-2 measured off Scilly, at about four times the brightness: a choice by eye (docs/sea.md).
import { STREAKS_GLSL } from './streaks.js';
import * as THREE from 'three';
import { SKY_GLSL } from './sky.js';
import { LEVELS, RIPPLE } from './gpu.js';
import { GROUND_AREA } from './areas.js';
import { BEACH_GLSL } from './beach.js';

// r: lace of old foam (edges between bubbles' cells), g: fine bubbles, b: gusts (cat's paws).
function foamTexture(size = 256) {
  let s = 4242; const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const web = (per) => {
    const g = Float32Array.from({ length: per * per * 2 }, rnd);
    return (x, y) => {
      x *= per; y *= per; const i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9;
      for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) {
        const o = (((j + q + per) % per) * per + ((i + p + per) % per)) * 2, d = Math.hypot(i + p + g[o] - x, j + q + g[o + 1] - y);
        if (d < a) { b = a; a = d; } else if (d < b) b = d;
      }
      return b - a;
    };
  };
  const value = (per) => {
    const g = Float32Array.from({ length: per * per }, rnd), f = (t) => t * t * (3 - 2 * t);
    return (x, y) => { x *= per; y *= per; const i = x | 0, j = y | 0, a = f(x - i), b = f(y - j), I = (i + 1) % per, J = (j + 1) % per; return (g[j * per + i] * (1 - a) + g[j * per + I] * a) * (1 - b) + (g[J * per + i] * (1 - a) + g[J * per + I] * a) * b; };
  };
  const w1 = web(9), w2 = web(23), w3 = web(60), v1 = value(5), v2 = value(11), v3 = value(23), g1 = value(4), g2 = value(9), g3 = value(20);
  const d = new Uint8Array(size * size * 4);
  for (let j = 0, o = 0; j < size; j++) for (let i = 0; i < size; i++, o += 4) {
    let x = i / size, y = j / size;
    const wx = (v1(x, y) - 0.5) * 0.09, wy = (v2(x, y) - 0.5) * 0.09, X = (x + wx + 1) % 1, Y = (y + wy + 1) % 1;
    const lace = Math.max(1 - w1(X, Y) * 2.6, (1 - w2(X, Y) * 2.4) * 0.8, 0) * 0.7 + (v2(x, y) * 0.6 + v3(x, y) * 0.4) * 0.5;
    d[o] = 255 * Math.min(1, lace); d[o + 1] = 255 * Math.min(1, Math.max(0, 1 - w3(x, y) * 1.7));
    d[o + 2] = 255 * (g1(x, y) * 0.55 + g2(x, y) * 0.3 + g3(x, y) * 0.15); d[o + 3] = 255;
  }
  const t = new THREE.DataTexture(d, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

export const WINDOW_GLSL = /* glsl */ `
uniform sampler2DArray uShape; uniform sampler2DArray uSurf; uniform vec4 uWin[${LEVELS}];
// Which window covers p: 0 the finest, a fraction where one gives way to the next.
float reach(vec2 p) {
  vec2 a = abs(p - uWin[0].xy) * uWin[0].z; float m = max(a.x, a.y); if (m < 0.48) return smoothstep(0.36, 0.48, m);
  a = abs(p - uWin[1].xy) * uWin[1].z; m = max(a.x, a.y); if (m < 0.48) return 1.0 + smoothstep(0.36, 0.48, m);
  a = abs(p - uWin[2].xy) * uWin[2].z; m = max(a.x, a.y); if (m < 0.48) return 2.0 + smoothstep(0.36, 0.48, m);
  return 3.0;
}
vec4 win(sampler2DArray t, vec2 p, float lv) {
  lv = clamp(lv, 0.0, ${LEVELS - 1}.0); int l = int(lv); float f = lv - float(l); vec4 w = uWin[l];
  vec4 a = textureLod(t, vec3((p - w.xy) * w.z + 0.5, float(l)), 0.0);
  if (f > 0.001) { w = uWin[l + 1]; a = mix(a, textureLod(t, vec3((p - w.xy) * w.z + 0.5, float(l + 1)), 0.0), f); }
  return a;
}
#ifdef FINE
// The same through a cubic B-spline, by four reads: the straight blend between cells shows them as a lattice far off.
vec4 spline(sampler2DArray t, vec2 p, int l) {
  vec4 w = uWin[l]; float n = float(textureSize(t, 0).x); vec2 x = ((p - w.xy) * w.z + 0.5) * n - 0.5, i = floor(x), f = x - i, g = 1.0 - f;
  vec2 a = g * g * g / 6.0, b = 2.0 / 3.0 - 0.5 * f * f * (2.0 - f), d = f * f * f / 6.0, c = 1.0 - a - b - d, lo = a + b, hi = c + d;
  vec2 u = (i - 0.5 + b / lo) / n, v = (i + 1.5 + d / hi) / n; float k = float(l);
  return (textureLod(t, vec3(u, k), 0.0) * lo.x + textureLod(t, vec3(v.x, u.y, k), 0.0) * hi.x) * lo.y + (textureLod(t, vec3(u.x, v.y, k), 0.0) * lo.x + textureLod(t, vec3(v, k), 0.0) * hi.x) * hi.y;
}
vec4 smoothWin(sampler2DArray t, vec2 p, float lv) {
  lv = clamp(lv, 0.0, ${LEVELS - 1}.0); int l = int(lv); float f = lv - float(l); vec4 a = spline(t, p, l);
  return f > 0.001 ? mix(a, spline(t, p, l + 1), f) : a;
}
#endif
float unseen(float lv) { lv = clamp(lv, 0.0, ${LEVELS - 1}.0); int l = int(lv); return mix(uWin[l].w, uWin[min(l + 1, ${LEVELS - 1})].w, lv - float(l)); }
`;

const FRAG = /* glsl */ `
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
in vec3 vP; in vec2 vQ; out vec4 o;
uniform sampler2D uScene; uniform sampler2D uDepth; uniform sampler2D uRipple; uniform sampler2D uFoamTex;
uniform vec2 uRes, uDrift, uWind; uniform float uTide; uniform highp sampler2DShadow uShadeNear, uShadeFar; uniform mat4 uShadeNearAt, uShadeFarAt; uniform vec2 uShadeOn; uniform mat4 uProj, uProjInv, uView; uniform vec3 uSunDir, uSunColor, uFogColor, uSkyE, uAbsorb, uBack; uniform float uFogDensity, uTime, uMilk, uAllMss; uniform sampler2D uShore;
${SKY_GLSL}${WINDOW_GLSL}${BEACH_GLSL.replaceAll('WIDE_', `${GROUND_AREA.n}.0`)}
${STREAKS_GLSL}
float viewZ(vec2 uv) { float d = textureLod(uDepth, uv, 0.0).r * 2.0 - 1.0; return uProj[3][2] / (d + uProj[2][2]); } // metres ahead of the eye
// Whether the islands stand between here and the sun, from their two shadow maps (src/app/shade.js).
float shadeIn(highp sampler2DShadow m, vec3 c) {
  vec2 e = 1.2 / vec2(textureSize(m, 0)); c.z -= 0.0004;
  return 0.25 * (textureLod(m, c + vec3(e.x, e.y * 0.4, 0.0), 0.0) + textureLod(m, c + vec3(-e.x * 0.4, e.y, 0.0), 0.0) + textureLod(m, c + vec3(-e.x, -e.y * 0.4, 0.0), 0.0) + textureLod(m, c + vec3(e.x * 0.4, -e.y, 0.0), 0.0));
}
float inside(vec3 c) { vec2 r = 1.0 - abs(c.xy * 2.0 - 1.0); return c.z < 1.0 ? smoothstep(0.0, 0.12, min(r.x, r.y)) : 0.0; }
float sunAt(vec3 p) {
  vec3 a = (uShadeNearAt * vec4(p, 1.0)).xyz, b = (uShadeFarAt * vec4(p, 1.0)).xyz; float ka = inside(a) * uShadeOn.x, kb = inside(b) * uShadeOn.y, l = 1.0;
  if (ka < 1.0 && kb > 0.0) l = mix(1.0, shadeIn(uShadeFar, b), kb);
  return ka > 0.0 ? mix(l, shadeIn(uShadeNear, a), ka) : l;
}
// Foam close to. x: how high it stands of its full height, 0 where there is none; y: bright on the bubbles' rims, dark in their middles.
vec3 froth(vec2 f, float foam, float foot) {
  const mat2 M = mat2(0.819, 0.574, -0.574, 0.819); float l = log2(max(foot, 1e-3) * 256.0);
  float lace = textureLod(uFoamTex, f / 7.3, max(0.0, l - 2.87)).r * 0.55 + textureLod(uFoamTex, M * f / 2.3, max(0.0, l - 1.2)).r * 0.45, small = textureLod(uFoamTex, f / 1.6, max(0.0, l - 0.68)).g, tiny = textureLod(uFoamTex, M * f / 0.63, max(0.0, l + 0.67)).g;
  float bubbles = 1.0 - (0.6 * small + 0.4 * tiny), full = 1.10 - foam * (0.72 + 0.30 * smoothstep(0.85, 1.0, foam)), body = smoothstep(full - 0.05, full + 0.33, lace + 0.08 * (bubbles - 0.5)), heap = smoothstep(0.30, 0.72, textureLod(uFoamTex, f / 0.93, max(0.0, l + 0.1)).b); body = sqrt(body);
  return vec3(body * (0.40 + 0.48 * heap + 0.12 * bubbles), smoothstep(0.02, 0.50, 0.55 * small + 0.45 * tiny) * (0.6 + 0.4 * heap), lace);
}
void main() {
  vec3 toEye = cameraPosition - vP; float dist = length(toEye); vec3 V = toEye / dist;
  vec2 px = dFdx(vQ), py = dFdy(vQ); float foot = max(length(px), length(py));
  float lv = max(reach(vQ), log2(max(foot * 0.7, 0.25) * 4.0) * 0.5);
#ifdef FINE
  vec4 s = lv > 0.6 ? smoothWin(uSurf, vQ, lv) : win(uSurf, vQ, lv);
#else
  vec4 s = win(uSurf, vQ, lv);
#endif
  float sand = clamp(s.z, 0.0, 1.0);
  vec3 sun = uSunColor * sunAt(vP); float var = unseen(lv);
  // Beyond where even the coarsest window's waves are smaller than a pixel, let them go into the unseen roughness.
  float lost = smoothstep(5.0, 22.0, foot); s.xy *= 1.0 - lost; var = mix(var, uAllMss, lost);

  // Ripples: one patch at its own size and once more turned and larger, stirred by gusts moving down the wind.
  const mat2 M = mat2(0.819, 0.574, -0.574, 0.819); float fl = log2(max(foot, 1e-3) * 256.0);
  float gust = textureLod(uFoamTex, (vQ - uWind * uTime * 0.7) / 310.0, fl - 8.28).b * 0.45 + textureLod(uFoamTex, M * (vQ - uWind * uTime * 0.5) / 83.0, fl - 6.38).b * 0.25
    + textureLod(uFoamTex, transpose(M) * (vQ - uWind * uTime * 0.8) / 1730.0, fl - 10.76).b * 0.3; // the last so wide that the pattern never lines up in rows
  gust = smoothstep(0.25, 0.75, gust) * 1.3 + 0.35;
  vec2 q = vQ - uDrift;
  // The patch is only ${RIPPLE} m wide: from far off its repeats would show as a lattice, so bend them out of line, and there let half of it go unseen.
  vec4 bend1 = textureLod(uFoamTex, q / 263.0, 0.0), bend2 = textureLod(uFoamTex, M * q / 97.0, 0.0); vec2 q0 = q;
  float away_ = smoothstep(0.04, 0.35, min(length(px), length(py)));
  q += (vec2(bend1.b, bend2.b) - 0.5) * vec2(14.0, 9.0) + (vec2(bend2.b, bend1.b) - 0.5) * vec2(5.0, 9.0);
  vec4 r1 = textureGrad(uRipple, q / ${RIPPLE}.0, px / ${RIPPLE}.0, py / ${RIPPLE}.0);
  vec2 q2 = M * q / ${(RIPPLE * 2.37).toFixed(3)}; vec4 r2 = textureGrad(uRipple, q2, M * px / ${(RIPPLE * 2.37).toFixed(3)}, M * py / ${(RIPPLE * 2.37).toFixed(3)});
  r1.xy *= 1.0 - 0.6 * away_; r2.xy *= 1.0 - 0.6 * away_; // what goes from the slope here is added to the roughness below
  vec2 rs = (r1.xy + transpose(M) * r2.xy) * 0.72 * gust;
  var += 0.52 * gust * gust * max(r1.z - dot(r1.xy, r1.xy) + r2.z - dot(r2.xy, r2.xy), 0.0);
  vec2 slope = s.xy + rs;
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  float nv = dot(N, V); if (nv < 0.03) { N = normalize(N + V * (0.03 - nv)); nv = 0.03; }

  // Fresnel, averaged over the unseen ripples.
  float sg = sqrt(var), F = 0.02 + 0.98 * pow(1.0 - nv, 5.0 * exp(-2.69 * sg)) / (1.0 + 22.7 * pow(sg, 1.5));

  // What is under the surface, through it.
  vec2 uv = gl_FragCoord.xy / uRes; float here = dot(vP - cameraPosition, -vec3(uView[0][2], uView[1][2], uView[2][2]));
  float z0 = viewZ(uv);
#ifdef SMOOTH
  // On the edge of a boat the pixel's one depth may be hers, nearer than this water: what lies under it is seen from the pixel beside.
  // Only for what stands clear of the water: a beach's own edge must go on thinning out, or it gets a dark line.
  if ((here - z0) / here * (cameraPosition.y - vP.y) > 0.15 + here * 0.0005) {
    vec2 e = 1.0 / uRes, at = uv; float q;
    q = viewZ(uv + vec2(e.x, 0.0)); if (q > z0) { z0 = q; at = uv + vec2(e.x, 0.0); } q = viewZ(uv - vec2(e.x, 0.0)); if (q > z0) { z0 = q; at = uv - vec2(e.x, 0.0); }
    q = viewZ(uv + vec2(0.0, e.y)); if (q > z0) { z0 = q; at = uv + vec2(0.0, e.y); } q = viewZ(uv - vec2(0.0, e.y)); if (q > z0) { z0 = q; at = uv - vec2(0.0, e.y); }
    uv = at;
  }
#endif
  float under = max(z0 - here, 0.0);
  vec2 bend = (uView * vec4(N - vec3(0.0, 1.0, 0.0), 0.0)).xy * min(under, 2.5) * 0.28 / max(here, 0.5) * vec2(uProj[0][0], uProj[1][1]) * 0.5;
  vec2 uv2 = clamp(uv + bend, vec2(0.001), vec2(0.999)); float z1 = viewZ(uv2);
  if (z1 < here) { uv2 = uv; z1 = z0; }
  vec3 B = cameraPosition - toEye * (z1 / here); float down = max(vP.y - B.y, 0.0), film = down;
  bool deep = z1 > 30000.0; if (deep) down = 200.0;
  float cw = sqrt(1.0 - (1.0 - nv * nv) / 1.777), path = down / cw;
  // Near by, follow the bent ray itself. Light turns steeply down as it enters, never flatter than 41 degrees, so from
  // a boat's height a hull's underside is squeezed into a narrow strip: looking straight on would show five times too much.
  // From high up the straight look is as good, and it takes over smoothly: a hard change at 90 m drew a line across the sea.
  float bent = (1.0 - smoothstep(55.0, 90.0, here)) * (1.0 - smoothstep(8.0, 16.0, cameraPosition.y - uTide)); vec4 straight = vec4(uv2, down, path); vec3 B0 = B;
  if (bent > 0.0 && !deep) {
    vec3 L = refract(-V, normalize(vec3(-s.x - rs.x * 0.4, 1.0, -s.y - rs.y * 0.4)), 0.75);
    vec3 a = (uView * vec4(vP, 1.0)).xyz, d = (uView * vec4(L, 0.0)).xyz; float t = 0.15, last = 0.0, got = 0.0; vec2 h = uv, seen = uv; bool lost = false;
    for (int i = 0; i < 16; i++) {
      vec3 p = a + d * t; if (p.z > -0.2) { lost = true; break; }
      vec2 u = vec2(uProj[0][0] * p.x + uProj[2][0] * p.z, uProj[1][1] * p.y + uProj[2][1] * p.z) / -p.z * 0.5 + 0.5;
      if (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) { lost = true; break; }
      float g = -p.z - viewZ(u);
      if (g > 0.0) {
        if (g > (t - last) * 2.0 + 0.6) { lost = true; last = t; t *= 1.5; continue; } // something nearer stands in the way
        float lo = last, up = t;
        for (int k = 0; k < 4; k++) { float m = 0.5 * (lo + up); vec3 c = a + d * m; vec2 w = vec2(uProj[0][0] * c.x + uProj[2][0] * c.z, uProj[1][1] * c.y + uProj[2][1] * c.z) / -c.z * 0.5 + 0.5; if (-c.z > viewZ(w)) { up = m; u = w; } else lo = m; }
        // An edge it only slips behind is not a hit.
        if (abs(dot(d, vec3(0.0, 0.0, -1.0)) * up - a.z - viewZ(u)) > 0.25 + up * 0.04) { lost = true; last = t; t *= 1.5; continue; }
        h = u; t = up; got = 1.0; break; }
      last = t; seen = u; t *= 1.5;
    }
    if (got > 0.0) { uv2 = h; B = vP + L * t; down = max(vP.y - B.y, 0.0); path = t; }
    else if (lost) {
      // Out of the picture, or hidden, before it met anything. If looking straight on meets something well above the
      // seabed, that is a hull this ray passes under: go to the bed instead.
      float bedAt = win(uShape, vQ, lv).w;
      if (down < bedAt * 0.6) { uv2 = seen; down = bedAt; path = bedAt / cw; B = vP + L * (bedAt / max(-L.y, 0.3)); }
    } else { // it passes under the keel and meets nothing: into deep water, unless the survey says there is a bed
      float bedAt = win(uShape, vQ, lv).w;
      if (bedAt < 60.0) { uv2 = straight.xy; down = straight.z; path = straight.w; B = B0; } else { deep = bent > 0.5; down = path = 200.0; }
    }
    down = mix(straight.z, down, bent); path = mix(straight.w, path, bent); B = mix(B0, B, bent);
  }
  vec3 bed = textureLod(uScene, uv2, 0.0).rgb; if (bent < 1.0) bed = mix(textureLod(uScene, straight.xy, 0.0).rgb, bed, bent);
  vec3 Kd = (uAbsorb + uBack) * 1.15, T = exp(-(uAbsorb + uBack) * path - Kd * down);
  // Sunlight on the bed, gathered and spread by the ripples above it.
  float shine = 1.0;
  if (down < 12.0 && uSunDir.y > 0.05) {
    vec2 c = B.xz + uSunDir.xz / max(uSunDir.y, 0.3) * down * 0.75 - uDrift; float ld = log2(1.0 + down * 3.0 + foot * 12.0);
    float l = textureLod(uRipple, c / ${RIPPLE}.0, ld).w + textureLod(uRipple, M * c / ${(RIPPLE * 1.7).toFixed(2)}, ld).w * 0.6;
    float g = clamp(1.0 + l * 0.33 * min(down, 2.5), 0.12, 3.5); shine = mix(1.0, pow(1.0 / g, 1.4), 0.75 * smoothstep(0.02, 0.5, down) * exp(-down * 0.12) * exp(-foot * 1.5));
  }
  float sunShare = dot(uSunColor, vec3(0.33)) * max(uSunDir.y, 0.0); sunShare /= sunShare + dot(uSkyE, vec3(0.33)) + 1e-4;
  bed *= mix(1.0, clamp(shine, 0.35, 2.6), sunShare);

  float foam = clamp(s.w, 0.0, 1.0);
  // The swash: white water against whatever rock or sand the sea meets, found from the depth under this very pixel, so it
  // fits every boulder. It runs up as a crest comes in and drains back to a thin line.
  vec2 band = textureLod(uShore, ((vQ - vec2(${GROUND_AREA.x0}.0, ${GROUND_AREA.z0}.0)) / ${GROUND_AREA.size}.0 * ${GROUND_AREA.n - 1}.0 + 0.5) / ${GROUND_AREA.n}.0, 0.0).rg; float edge = band.x;
  if (edge > 0.01 && !deep && sand < 0.99) {
    float run = 0.12 + edge * (0.55 + 0.9 * smoothstep(-0.3, 0.6, vP.y - uTide)) ; run *= 0.25 + 1.5 * smoothstep(0.25, 0.75, textureLod(uFoamTex, vQ / 37.0 + uTime * 0.013, 1.0).b);
    foam = max(foam, (1.0 - sand) * smoothstep(0.0, 0.25, edge) * (0.55 + 0.45 * edge) * (1.0 - smoothstep(run * 0.35, run, film)));
  }
  // Further out, in quiet weather, the foam gathers into long thin lines where the water draws together, and they go off with the drift.
  if (band.y > 0.015) {
    vec2 down = normalize(uWind + 1e-5), t = vec2(dot(q0, down) / 420.0, dot(q0, vec2(-down.y, down.x)) / 190.0) + (vec2(bend2.b, bend1.b) - 0.5) * 0.18; float n = textureLod(uFoamTex, t, 0.0).b, fine = textureLod(uFoamTex, q0 / 31.0, max(0.0, fl - 4.95)).b;
    float wide = 0.012 + 0.045 * fine * fine + min(foot * 0.004, 0.02), line = 1.0 - smoothstep(wide * 0.35, wide, abs(n - 0.5 + (fine - 0.5) * 0.05));
    float here_ = smoothstep(0.42, 0.62, textureLod(uFoamTex, M * q0 / 390.0, 0.0).b + band.y * 0.35); // broken off for long stretches
    foam = max(foam, (1.0 - smoothstep(3.5, 6.5, length(uWind))) * line * here_ * smoothstep(0.015, 0.2, band.y) * (0.3 + 0.4 * fine));
  }
  // In a strong wind old foam is drawn out into streaks along it (Beaufort 7 and up).
  float blow = smoothstep(6.5, 12.0, length(uWind));
  if (blow > 0.0) {
    vec2 down = normalize(uWind), t = vec2(dot(q0, down) / 230.0, dot(q0, vec2(-down.y, down.x)) / 21.0) + (vec2(bend1.b, bend2.b) - 0.5) * vec2(0.3, 0.4);
    float l = max(0.0, fl - 4.4), n = textureLod(uFoamTex, t, l).b * 0.65 + textureLod(uFoamTex, t * vec2(2.3, 2.9) + 0.4, l + 1.3).b * 0.35;
    foam = max(foam, blow * 0.5 * smoothstep(0.55, 0.74, n));
  }
  vec3 E = sun * max(uSunDir.y, 0.0) * 0.96 + uSkyE * 0.93; // light entering the water
  vec3 bb = uBack + vec3(0.02, 0.028, 0.03) * (uMilk + foam * foam * 0.8); // bubbles under old foam scatter
  vec3 Rw = 0.33 * bb / (uAbsorb + bb), body = Rw * E * 0.171887 * (1.0 - T); // 0.54 / pi of it comes back out
  // Light through the thin top of a wave between the eye and the sun.
  float back = pow(max(dot(-V, normalize(uSunDir + vec3(slope.x, 0.0, slope.y) * 0.8)), 0.0), 4.0);
  body += sun * vec3(0.004, 0.045, 0.040) * back * clamp(length(s.xy) * 1.6, 0.0, 1.0) * clamp(vP.y * 0.7 + 0.35, 0.0, 1.0);
  vec3 col = (body + bed * T * 0.95) * (1.0 - F);

  // Reflection: the sky, or what stands on the water if the ray meets it on screen.
  vec3 R = reflect(-V, N); R.y = abs(R.y) + sg * mix(1.7, 0.55, smoothstep(0.1, 0.35, uSunDir.y)) * (1.0 - nv); R = normalize(R);
  float rl = log2(1.0 + (sg * 260.0 + length(fwidth(slope)) * 160.0));
  vec3 refl = skyLod(R, min(rl, 6.5));
  if (sg < 0.32) {
    // Off the waves' own slope with a little of the ripples': the rest would only scatter single pixels.
    float near_ = 0.35 * (1.0 - smoothstep(8.0, 60.0, dist)); vec3 Ns = normalize(vec3(-s.x - rs.x * near_, 1.0, -s.y - rs.y * near_)); R = reflect(-V, Ns); R.y = abs(R.y) + 0.002;
    vec3 a = (uView * vec4(vP, 1.0)).xyz, d = (uView * vec4(R, 0.0)).xyz; float gone = 0.0, st = max(0.10, dist * 0.016) * (GROW - 1.0) / 0.28, t = st, hit = 0.0; vec2 h = vec2(0.0);
    for (int i = 0; i < REFLECT; i++) {
      vec3 p = a + d * t; if (p.z > -0.3) break;
      vec2 u = vec2(uProj[0][0] * p.x + uProj[2][0] * p.z, uProj[1][1] * p.y + uProj[2][1] * p.z) / -p.z * 0.5 + 0.5;
      if (u.x < 0.0 || u.x > 1.0 || u.y > 1.0 || u.y < 0.0) break;
      float z = viewZ(u), g = -p.z - z;
      if (g > 0.0 && g < st * 2.5 + t * 0.12 && z < 30000.0) {
        // Close in on where the ray met it.
        float lo = t - st / GROW, up = t;
        for (int k = 0; k < 4; k++) { float m = 0.5 * (lo + up); vec3 c = a + d * m; vec2 w = vec2(uProj[0][0] * c.x + uProj[2][0] * c.z, uProj[1][1] * c.y + uProj[2][1] * c.z) / -c.z * 0.5 + 0.5; if (-c.z > viewZ(w)) { up = m; u = w; } else lo = m; }
        h = u; hit = 1.0; gone = up; break; }
      t += st; st *= GROW;
    }
    if (hit > 0.0) {
      // Only what stands above the water: the seabed is on screen behind the surface too.
      float z = viewZ(h); vec4 c = uProjInv * vec4(h * 2.0 - 1.0, 0.0, 1.0); vec3 vp = c.xyz / c.w; vp *= z / -vp.z;
      float y = dot(vec3(uView[1][0], uView[1][1], uView[1][2]), vp - (uView * vec4(0.0, 0.0, 0.0, 1.0)).xyz);
      vec2 ed = min(h, 1.0 - h); float k = smoothstep(0.0, 0.06, min(ed.x, ed.y)) * smoothstep(vP.y - 0.1, vP.y + 0.15, y) * (1.0 - smoothstep(0.18, 0.32, sg));
      // Ripples too small to see spread the picture, the more the further off the thing stands. Read sharp, it would glitter.
      // A ray that slipped past behind a thin thing, such as an oar, did not meet it; and broken water shows no picture at all.
      k *= (1.0 - smoothstep(0.10, 0.35, -d.z * gone - a.z - z - gone * 0.01)) * (1.0 - smoothstep(0.05, 0.14, sg));
      float wide = sg * 0.9 * gone / (gone + here) * uRes.y * uProj[1][1] * 0.5;
      refl = mix(refl, textureLod(uScene, h, clamp(log2(max(wide, 1.0)), 0.0, 5.0)).rgb, k);
    }
  }
  col += refl * F;

  if (uStreakOn > 0.0) col += streaks(V, slope, uv);

  // The sun's glitter.
  vec3 H = normalize(uSunDir + V); float hy = max(H.y, 0.05), m2 = max(var * 1.0, 0.00035);
  vec2 hs = -H.xz / hy - slope; float D = exp(-dot(hs, hs) / m2) / (3.14159 * m2 * hy * hy * hy * hy);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  float glint = Fh * D / (4.0 * max(nv, 0.12)); // near the horizon the path would be a flat white block: it is eased off so that it keeps its gold and its ripples
  col += sun * mix(glint / (1.0 + glint / 4.5), min(glint, 60.0), smoothstep(0.05, 0.3, uSunDir.y)) * smoothstep(-0.01, 0.03, uSunDir.y);

  // Foam: thick where it is fresh, a lace of holes as it ages.
  float lobes = 1.0;
  if (foam > 0.01) {
    vec2 f = q0 + s.xy * 0.4 * (1.0 - sand); if (sand > 0.01) f = mix(f, vQ - ride(vQ), sand); // on a beach it goes up and down with the sheet it floats on
    float lace = texture(uFoamTex, f / 7.3).r * 0.62 + texture(uFoamTex, M * f / 2.9).r * 0.38, fine = texture(uFoamTex, f / 1.1).g;
    // Broad patches as well as fine holes: big rafts of foam are never evenly white.
    float broad = clamp(foam * (0.45 + 1.1 * textureLod(uFoamTex, f / 41.0, max(1.0, fl - 5.36)).r), 0.0, 1.0), edge = 0.90 - broad * 0.73;
    // Close by, the holes themselves; too far off to see them, the share of the water they leave white.
    float torn = textureLod(uFoamTex, M * f / 19.0, max(0.0, fl - 4.25)).r * 0.6 + textureLod(uFoamTex, f / 9.1, max(0.0, fl - 3.2)).b * 0.4; // thick foam is still marbled with water, and heaped
    edge += 0.42 * (1.0 - smoothstep(0.30, 0.62, torn)) * (1.0 - mix(0.5, 0.92, sand) * smoothstep(0.8, 1.0, foam));
    float k = mix(smoothstep(edge - 0.10, edge + 0.22, lace + fine * 0.12) * smoothstep(0.02, 0.2, foam), smoothstep(0.15, 1.0, broad) * 0.9, clamp(foot * 0.6 - 0.1, 0.0, 1.0)); k *= mix(1.0, 0.55 + 0.6 * smoothstep(0.2, 0.55, torn), clamp(foot * 0.6 - 0.1, 0.0, 1.0));
    vec2 lump = vec2(0.0); float fp = sqrt(length(px) * length(py)), shade = 0.0, pit = 0.5, close_ = 1.0 - smoothstep(0.012, 0.045, fp);
    if (close_ > 0.0) {
      // Close to, the foam is a layer lying on the water, some centimetres thick: the look goes in through its top and meets
      // its side, it has a shadow beside it, and it is made of bubbles.
      float deep_ = mix(0.006, 0.034, smoothstep(0.45, 1.0, foam)) * mix(0.6, 1.0, sand), up = 1.0; vec2 f1 = f, in_ = -V.xz / max(V.y, 0.22) * deep_; vec3 h = froth(f - in_, foam, fp);
      vec2 f0 = f - in_;
      for (int i = 0; i < FROTH; i++) { if (h.x >= up) break; float over_ = up - h.x; up -= 1.0 / float(FROTH); f1 = f0 + in_ * (1.0 - up); h = froth(f1, foam, fp); if (h.x >= up) { up += (h.x - up) / (h.x - up + over_) / float(FROTH); f1 = f0 + in_ * (1.0 - up); h = froth(f1, foam, fp); break; } }
      float a = smoothstep(0.02, 0.30, h.x); vec2 e = vec2(max(0.004, fp * 1.2), 0.0);
      lump = vec2(froth(f1 + e.xy, foam, fp).x - h.x, froth(f1 + e.yx, foam, fp).x - h.x) * deep_ / e.x; lump *= min(1.0, 1.0 / max(length(lump), 1e-3)) * close_;
      shade = close_ * smoothstep(0.05, 0.6, froth(f + uSunDir.xz / max(uSunDir.y, 0.25) * deep_ * 0.8, foam, fp).x) * (1.0 - a); pit = mix(0.5, h.y, close_); a *= mix(0.42, 1.0, smoothstep(0.30, 0.80, h.x)) * mix(0.62, 1.0, smoothstep(0.10, 0.55, h.y)); k = mix(k, a, close_ * mix(0.6, 1.0, sand)); // thin foam, and the middles of its bubbles, let the water show through
      // Its very front goes forward in lobes.
      if (!deep) lobes = 1.0 - (1.0 - smoothstep(-0.08, 0.10, h.x - 0.80 * (1.0 - smoothstep(0.0, 0.055, film)))) * close_ * sand * smoothstep(0.6, 0.9, foam); }
    col *= 1.0 - 0.45 * shade;
    vec2 lie = slope * 1.2; lie *= mix(1.0, min(1.0, 0.45 / max(length(lie), 1e-3)), sand); vec3 fn = normalize(vec3(-lie.x - lump.x, 1.0, -lie.y - lump.y)); // a beach's froth is lit through as well as from outside
    vec3 white = vec3(0.78, 0.80, 0.80) * (sun * max(mix(dot(fn, uSunDir), 0.6 * dot(fn, uSunDir) + 0.4 * uSunDir.y, sand), 0.0) + uSkyE) * 0.31831 * (0.80 + 0.25 * mix(fine, pit, close_)) * mix(0.74 + 0.36 * torn, 0.60 + 0.62 * pit, close_);
    col = mix(col, white, min(k, 1.0) * 0.94);
  }
  // Haze: toward the horizon's own colour in that direction.
  float fd = dist * uFogDensity; vec3 away = normalize(vec3(-V.x, 0.035, -V.z));
  col = mix(skyLod(away, 5.0), col, exp(-1.978 * fd));
  // The very edge, where the film of water is thinner than a hand: let it thin out to the wet ground.
  o = vec4(col, 1.0);
  float thin = deep ? 1.0 : smoothstep(0.0, mix(0.05, 0.012, clamp(sand, 0.0, 1.0)), film) * lobes; o.rgb = mix(textureLod(uScene, uv, 0.0).rgb * 0.8, o.rgb, thin);
#ifdef TONE_MAPPING
  o.rgb = toneMapping(o.rgb);
#endif
  o = linearToOutputTexel(o);
}`;

export class Surface {
  constructor(env, sky, gpu, { radial = 320, around = 288, fine = false, smooth = false } = {}) {
    // A fan in front of the eye, its rings growing with distance, turned to face where the camera looks.
    const pos = new Float32Array((radial + 1) * (around + 1) * 3), idx = new Uint32Array(radial * around * 6);
    let o = 0;
    for (let i = 0; i <= radial; i++) for (let j = 0; j <= around; j++) { pos[o++] = (j / around) * 2 - 1; pos[o++] = i / radial; pos[o++] = 0; }
    o = 0;
    for (let i = 0; i < radial; i++) for (let j = 0; j < around; j++) { const a = i * (around + 1) + j, b = a + around + 1; idx[o++] = a; idx[o++] = b; idx[o++] = a + 1; idx[o++] = a + 1; idx[o++] = b; idx[o++] = b + 1; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
    this.uniforms = {
      ...env.uniforms, ...sky.uniforms, ...gpu.uniforms, ...gpu.beach.uniforms,
      uScene: { value: null }, uDepth: { value: null }, uFoamTex: { value: foamTexture() }, uRes: { value: new THREE.Vector2() },
      uDrift: { value: new THREE.Vector2() }, uWind: { value: new THREE.Vector2() }, uSkyE: { value: new THREE.Vector3() }, uMilk: { value: 0 },
      uProj: { value: new THREE.Matrix4() }, uProjInv: { value: new THREE.Matrix4() }, uView: { value: new THREE.Matrix4() },
      uAbsorb: { value: new THREE.Vector3(0.30, 0.060, 0.046) }, uBack: { value: new THREE.Vector3(0.0085, 0.0145, 0.0185) },
      uStreaks: { value: null }, uStreakOn: { value: 0 }, uShore: { value: null }, uShadeNear: { value: null }, uShadeFar: { value: null }, uShadeNearAt: { value: new THREE.Matrix4() }, uShadeFarAt: { value: new THREE.Matrix4() }, uShadeOn: { value: new THREE.Vector2() }, uFan: { value: new THREE.Vector4() }, uEye: { value: new THREE.Vector2() },
    };
    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: this.uniforms, defines: { PLAIN_TONE: '', ...(fine ? { FINE: '', REFLECT: 48, GROW: 1.135, FROTH: 12 } : { REFLECT: 24, GROW: 1.28, FROTH: 4 }), ...(smooth && { SMOOTH: '' }) }, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        precision highp sampler2DArray;
        uniform vec4 uFan; uniform vec2 uEye; uniform float uTide; ${WINDOW_GLSL}
        out vec3 vP; out vec2 vQ;
        void main() {
          float a = uFan.x + position.x * uFan.y, r = uFan.z * (exp(position.y * uFan.w) - 1.0);
          vec2 p = uEye + vec2(sin(a), cos(a)) * r;
          float lv = max(reach(p), log2(max((r + uFan.z) * uFan.w / ${radial}.0 * 0.6, 0.25) * 4.0) * 0.5);
          vec4 d = win(uShape, p, lv); float far = 1.0 - smoothstep(1500.0, 2000.0, r);
          vQ = p; vP = vec3(p.x + d.x * far, uTide + d.y * far, p.y + d.z * far);
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
        }`,
      fragmentShader: FRAG,
    });
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.mesh);
    this.dir = new THREE.Vector3();
  }

  // The islands' shadow maps, once they have been drawn.
  shade(lights = []) {
    const u = this.uniforms;
    ['Near', 'Far'].forEach((k, i) => {
      const s = lights[i]?.shadow, t = s?.map?.depthTexture ?? null;
      u[`uShade${k}`].value = t; u.uShadeOn.value.setComponent(i, t ? 1 : 0); if (t) u[`uShade${k}At`].value.copy(s.matrix);
    });
  }

  aim(camera) {
    const u = this.uniforms, d = camera.getWorldDirection(this.dir), h = Math.max(0.5, camera.position.y - u.uTide.value);
    const v = (camera.fov * Math.PI) / 360, half = Math.atan(Math.tan(v) * camera.aspect), pitch = Math.asin(Math.max(-1, Math.min(1, d.y)));
    const steep = Math.abs(pitch) + v > 1.2;
    u.uEye.value.set(camera.position.x, camera.position.z);
    const near = Math.max(1.5, h * 0.8);
    // Widen for the look down: near the eye's feet the view takes in more bearings.
    const wide = steep ? Math.PI : Math.min(Math.PI, Math.atan(Math.tan(half) / Math.max(0.05, Math.cos(Math.abs(pitch) + v))) + 0.12);
    u.uFan.value.set(Math.atan2(d.x, d.z), wide, near, Math.log(34000 / near + 1));
    u.uProj.value.copy(camera.projectionMatrix); u.uProjInv.value.copy(camera.projectionMatrixInverse); u.uView.value.copy(camera.matrixWorldInverse);
  }
}
