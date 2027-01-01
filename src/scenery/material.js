// The one material every built thing uses: stone, slate and boards from the texture array, and windows and doors drawn
// on the walls by rule, so a cottage costs its walls and roof and nothing more. Lit, shadowed and hazed by three.js.
// There are two of it. sceneryMaterial(env, textures) is light, for phones. Given scans as well (scans.js) it is physically based, for machines with
// power to spare: scanned colour, relief and roughness under the same looks, joints that sink in and shade each other, and the sky mirrored in glass.
import * as THREE from 'three';
import { CLOTH, PLANT, WIND, windUniforms } from '../app/wind.js';
import { mirror } from './close.js';
import { MOVES } from './cloth.js';
import { SIDE } from './scans.js';
import { LEAF_OPEN, SWAYS } from './sway.js';
import { LAYER } from './textures.js';

const VARY = `
varying vec2 vWall; varying vec2 vFace; varying vec4 vKind;`;

const FRAG = `
uniform mediump sampler2DArray uStone; uniform vec2 uTile[TILES]; uniform vec3 uSkyHorizon; uniform vec3 uSkyTop; uniform vec4 uLit;
// The same whole number gives the same share on every machine, and in windows.js, which must know where the windows are.
float pick(float n) { float m = mod(floor(n + 0.5), 251.0); return floor(mod(m * m * 13.0 + m * 71.0 + 17.0, 251.0) + 0.5) / 251.0; }
float gNo; // which windows are lit first, 0 to 1, for the one at this point (windows.js)
float hash1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
// 1 inside a box of half size h about 0, softened by a pixel.
float inBox(vec2 p, vec2 h, vec2 px) { vec2 d = smoothstep(-px, px, h - abs(p)); return d.x * d.y; }
// How age shows on a roof: lichen in patches, golden, and on some roofs more than others; on a flat one the marks of ponds that
// dried. at is metres across and up, seed the building's own, up how far it faces the sky. Judged against P24 (docs/photo-map.md).
vec3 weathered(vec3 c, vec2 at, float seed, float up) {
  vec2 q = at + vec2(seed * 0.37, seed * 0.91);
  float broad = texture(uStone, vec3(q * 0.043, 8.0)).r, mid = texture(uStone, vec3(q.yx * 0.21, 8.0)).r, fine = texture(uStone, vec3(q * 0.9, 8.0)).r;
  if (up > 0.985) return mix(c * vec3(0.62, 0.58, 0.52), c * 1.06, smoothstep(0.66, 0.76, broad * 0.5 + mid * 0.5)) * (0.7 + 0.4 * fine);
  float old = 0.25 + 0.75 * hash1(seed + 0.7), spread = broad * 0.5 + mid * 0.3 + fine * 0.2;
  c *= 0.80 + 0.36 * smoothstep(0.60, 0.88, mid * 0.6 + broad * 0.4);
  c = mix(c, vec3(0.20, 0.135, 0.045) * (0.6 + 0.6 * fine), smoothstep(0.80 - 0.10 * old, 0.92 - 0.06 * old, spread) * 0.62 * old);
  return mix(c, vec3(0.21, 0.21, 0.18), smoothstep(0.70, 0.86, 1.45 - spread - 0.1 * old) * 0.22);
}
// A wall that has stood in the weather: rain has run down it, salt and algae have dulled it in patches, and splashes and damp darken its foot.
// Painted ones show it most, some houses more than others; stone goes darker in broad patches, with lichen on it. Judged by eye, not measured.
vec3 stained(vec3 c, vec2 at, float seed, bool painted) {
  vec2 q = at + vec2(seed * 1.37, seed * 0.73);
  float run = texture(uStone, vec3(q * vec2(0.31, 0.022), 8.0)).r, streak = texture(uStone, vec3(q * vec2(0.83, 0.05), 8.0)).r, patchy = texture(uStone, vec3(q.yx * 0.047 + 0.3, 8.0)).r, fine = texture(uStone, vec3(q * 0.47, 8.0)).r;
  float worn = 0.35 + 0.65 * hash1(seed + 4.3);
  if (painted) {
    c *= mix(vec3(1.03), vec3(0.78, 0.77, 0.71), (1.0 - smoothstep(0.62, 0.86, run * 0.6 + patchy * 0.4)) * (0.6 + 0.4 * worn));
    c *= mix(vec3(1.0), vec3(0.74, 0.75, 0.68), (1.0 - smoothstep(0.58, 0.72, streak * 0.7 + patchy * 0.3)) * worn);
  } else {
    c *= 0.74 + 0.36 * smoothstep(0.6, 0.86, patchy * 0.55 + run * 0.45);
    c = mix(c, vec3(0.30, 0.27, 0.17), smoothstep(0.80, 0.92, fine * 0.6 + patchy * 0.4) * 0.35 * worn);
  }
  if (seed > 0.5) { // height is known above this building's own ground only for those made by rule
    float damp = 1.0 - smoothstep(0.1, 0.35 + 0.9 * (1.0 - fine) + 0.5 * worn, at.y);
    c *= mix(vec3(1.0), painted ? vec3(0.66, 0.68, 0.58) : vec3(0.72, 0.74, 0.66), damp * (0.5 + 0.5 * worn));
  }
  return c;
}
// Windows and doors: x glass, y frame, z door, w shade under the lintel. p is metres along and up the wall.
vec4 openings(vec2 p, vec2 face, float type, float seed, float door, vec2 px) {
  gNo = pick(seed * 7.0 + 3.0);
  if (type > 6.5) return vec4(1.0, 0.0, 0.0, smoothstep(face.y - 0.22, face.y, p.y) * 0.8); // bare glass: its frame is made (parts.js)
  if (type > 5.5) { // a window or door read off a photograph, filling its piece of wall: door says which (tools/scenery/place.py)
    float style = floor(door / 10.0 + 0.01), lights = max(1.0, door - style * 10.0); vec2 h = face * 0.5, c = p - h;
    if (style > 1.5 && style < 2.5) { // a door (farDoor in parts.js): of planks, or with glass above "low"; its frame white or as the leaf
      float kind = door - 20.0, own = step(3.5, kind), d = inBox(c + vec2(0.0, 0.03), h - vec2(0.07, 0.04), px); kind -= own * 4.0;
      float low = kind > 1.5 ? 0.3 : face.y * 0.5, tall = (face.y - 0.17 - low) * 0.5, pane = kind > 0.5 && tall > 0.0 ? d * inBox(vec2(c.x, p.y - low - tall), vec2(max(h.x - 0.17, h.x * 0.4), tall), px) : 0.0;
      return vec4(pane, (1.0 - d) * (1.0 - own), d - pane + (1.0 - d) * own, 0.0);
    }
    float edge = min(0.1, h.x * 0.25), pane = inBox(c, h - edge, px), x = p.x / face.x * lights, bar = abs(fract(x + 0.5) - 0.5) * face.x / lights;
    if (x > 0.5 && x < lights - 0.5) pane *= smoothstep(0.045 - px.x, 0.045 + px.x, bar);
    if (style > 2.5) pane *= smoothstep(0.02 - px.y, 0.02 + px.y, abs(fract(p.y / 0.42) - 0.5) * 0.42) * step(0.3, p.y); // glazed doors, small panes over a rail
    else if (style > 0.5) pane *= smoothstep(0.03 - px.y, 0.03 + px.y, abs(c.y)); // sashes meet half way up
    return vec4(pane, 1.0 - pane, 0.0, pane * smoothstep(h.y - 0.3, h.y, c.y));
  }
  if (type > 4.5) { // a dormer: all window
    vec2 h = face * 0.5 - vec2(0.2, 0.16), c = p - face * 0.5; if (h.x < 0.1 || h.y < 0.1) return vec4(0.0);
    float lights = max(1.0, floor(h.x / 0.42 + 0.5)), bar = abs(fract((c.x / h.x * 0.5 + 0.5) * lights - 0.5) - 0.5) * 2.0 * h.x / lights;
    float all = inBox(c, h, px), pane = inBox(c, h - 0.05, px) * mix(1.0, smoothstep(0.03, 0.03 + px.x, bar), step(1.5, lights) * step(px.x, 0.15));
    return vec4(pane, all - pane, 0.0, pane * smoothstep(h.y - 0.25, h.y, c.y));
  }
  float n = type > 3.5 ? 1.0 : clamp(floor((face.y + 0.5) / 2.5), 1.0, 5.0), storey = face.y / n;
  float want = type > 3.5 ? 3.2 : type > 2.5 ? 2.4 : 2.3 + pick(seed * 3.0 + 1.0) * 0.7;
  float bays = floor((face.x - 0.6) / want + 0.25);
  if (bays < 1.0 || p.y > face.y || p.y < 0.0) return vec4(0.0);
  float bw = face.x / bays, bay = floor(p.x / bw), floorN = floor(p.y / storey);
  gNo = pick(seed * 7.0 + bay * 37.0 + floorN * 101.0 + 3.0); if (type > 2.5) gNo = type > 3.5 ? 9.0 : min(1.0, 0.25 + gNo);
  vec2 q = vec2(p.x - (bay + 0.5) * bw, p.y - floorN * storey);
  if (type > 1.5 && type < 2.5) { // a shed: one wide plank door
    float d = bay == 0.0 && door > 0.5 ? inBox(q - vec2(0.0, 1.05), vec2(min(0.9, bw * 0.4), 1.05), px) : 0.0;
    return vec4(0.0, 0.0, d, 0.0);
  }
  if (door > 0.5 && bay == door - 1.0 && floorN == 0.0) {
    float d = inBox(q - vec2(0.0, 1.02), vec2(0.46, 1.02), px), f = inBox(q - vec2(0.0, 1.05), vec2(0.54, 1.09), px);
    return vec4(0.0, f - d, d, 0.0);
  }
  if (type < 1.5 && pick(seed + bay * 31.0 + floorN * 77.0 + 5.0) > (door < 0.5 ? 0.4 : door > 150.0 ? 0.8 : 0.97)) return vec4(0.0); // backs have fewer, gables fewer still
  vec2 h = type > 3.5 ? vec2(0.42, min(1.25, storey * 0.3)) : vec2(type > 2.5 ? 0.62 : 0.44 + 0.16 * step(0.6, pick(seed * 5.0 + 2.0)), min(0.62, storey * 0.27));
  vec2 c = q - vec2(0.0, type > 3.5 ? storey * 0.55 : min(1.5, storey * 0.58));
  float all = inBox(c, h, px), pane = inBox(c, h - 0.055, px);
  vec2 bar = abs(fract(vec2(c.x / h.x, c.y / h.y) * 1.0 + 0.5) - 0.5) * h; // a glazing bar each way
  float bars = 1.0 - smoothstep(vec2(0.018), vec2(0.018) + px, bar).x * smoothstep(vec2(0.018), vec2(0.018) + px, bar).y;
  pane *= 1.0 - bars * step(px.x, 0.12);
  return vec4(pane, all - pane, 0.0, pane * smoothstep(h.y - 0.3, h.y, c.y));
}`;

// Inside a lit room, seen through the glass: a box of a room behind it, its lamp hung near the middle.
const ROOM = `
vec3 room_(vec3 lamp, float seed) {
  vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); vec2 dx = dFdx(vWall), dy = dFdy(vWall); float det = dx.x * dy.y - dx.y * dy.x; if (abs(det) < 1e-9) return lamp * 0.5;
  vec3 T = normalize((dpx * dy.y - dpy * dx.y) * sign(det)), B = normalize((dpy * dx.x - dpx * dy.x) * sign(det)), V = normalize(-vViewPosition), N = cross(T, B);
  vec3 d = vec3(dot(V, T), dot(V, B), max(-dot(V, N), 0.05)), size = vec3(3.6, 2.4, 3.4); vec2 mid = vKind.y > 4.5 ? vFace * 0.5 : floor(vWall / 2.4 + 0.5) * 2.4;
  vec3 p = vec3(vWall.x - mid.x + (pick(seed + 90.0) - 0.5) * 1.6 + size.x * 0.5, clamp(vWall.y - mid.y + 1.35, 0.05, 2.35), 0.0); p.x = clamp(p.x, 0.05, size.x - 0.05);
  vec3 t = (mix(vec3(0.0), size, step(0.0, d)) - p) / (sign(d) * max(abs(d), 1e-4)); float k = min(t.x, min(t.y, t.z)); vec3 q = p + d * k, hang = vec3(size.x * 0.5, 1.9, 1.7);
  vec3 wall = k == t.y ? (d.y > 0.0 ? vec3(0.95) : vec3(0.32, 0.22, 0.15)) : mix(vec3(0.85, 0.80, 0.70), vec3(0.62, 0.66, 0.60), pick(seed + 30.0));
  if (k != t.y && q.y < 0.9 && pick(seed + floor(q.x * 1.1) * 13.0 + (k == t.z ? 0.0 : 40.0)) < 0.55) wall *= 0.35; // furniture along the walls, as shapes
  if (k == t.z && abs(q.x - 1.1 - pick(seed + 8.0)) < 0.4 && abs(q.y - 1.5) < 0.28) wall *= 0.45; // a picture
  vec3 l = hang - q; float e = 0.35 + 2.0 / (1.0 + dot(l, l)); vec3 c = lamp * wall * e * 0.62;
  vec3 w = hang - p; float along = dot(w, d), off = length(w - d * along); if (along < k) c = mix(c, mix(lamp, vec3(1.0), 0.4) * 2.6, 1.0 - smoothstep(0.12, 0.17, off)); // the shade itself
  return c;
}`;

// With scans: the surface at a point of a wall. A tile repeats every few metres, so a second one, slid along its courses, shows through in patches; which
// of the two is on top goes by height too, so the change falls in the joints. Where one is laid over all kinds of stone (loose), it slides up as well.
const SCAN = `
uniform mediump sampler2DArray uScanColour; uniform mediump sampler2DArray uScanShape; uniform vec3 uScanSize[LAYERS]; uniform vec3 uLevel[LAYERS]; uniform vec3 uSunDir;
struct Skin { vec3 colour; vec2 lean; float rough; float open; };
vec4 gAlong; // the pixel's reach in tiles, the way three.js counts it: taken once, as the look-ups slide
float relief(vec2 q, float layer) { return textureGrad(uScanColour, vec3(q, layer), gAlong.xy, gAlong.zw).a; }
Skin skin(vec2 q, vec2 slid, float two, float layer) {
  vec4 c = textureGrad(uScanColour, vec3(q, layer), gAlong.xy, gAlong.zw), s = textureGrad(uScanShape, vec3(q, layer), gAlong.xy, gAlong.zw);
  if (two > 0.0) {
    vec4 c2 = textureGrad(uScanColour, vec3(q + slid, layer), gAlong.xy, gAlong.zw), s2 = textureGrad(uScanShape, vec3(q + slid, layer), gAlong.xy, gAlong.zw);
    float k = smoothstep(0.4, 0.6, two + (c2.a - c.a) * 0.35); c = mix(c, c2, k); s = mix(s, s2, k);
  }
  return Skin(c.rgb * 2.0, s.xy * 2.0 - 1.0, s.z, s.w);
}`;

// The mean of what the light material makes of each layer, so that a look keeps the brightness it was judged by.
function levels(textures) {
  const { data, width, height, depth } = textures.image, out = [], n = width * height * 4;
  for (let l = 0; l < depth; l++) {
    const sum = [0, 0, 0]; let count = 0;
    for (let i = l * n; i < (l + 1) * n; i += 4 * 37) {
      const b = (data[i] / 255) * 1.275, g = data[i + 1] / 255, rust = l === LAYER.rubble || l === LAYER.dry ? [0.86 + 0.31 * g, 0.96 + 0.02 * g, 1.08 - 0.3 * g] : [1, 1, 1];
      [0.93 + 0.14 * g, 0.98 + 0.03 * g, 1.08 - 0.18 * g].forEach((t, k) => { sum[k] += b * t * rust[k]; }); count++;
    }
    out.push(new THREE.Vector3(...sum.map((v) => v / count)));
  }
  return out;
}

const AXES = `vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); vec2 dx = dFdx(vWall), dy = dFdy(vWall);
          float det = dx.x * dy.y - dx.y * dy.x; bool laid = abs(det) > 1e-9; float turn = sign(det);
          vec3 T = laid ? normalize((dpx * dy.y - dpy * dx.y) * turn) : vec3(1.0, 0.0, 0.0), B = laid ? normalize((dpy * dx.x - dpx * dy.x) * turn) : vec3(0.0, 1.0, 0.0);`;

// Glass is nearly a mirror, each pane leaning a hair its own way; frames and doors are painted.
const PANE = `
          rough = mix(rough, 0.45, clamp(o.y + o.z, 0.0, 1.0)); open = mix(open, 1.0, smoothed); lit = mix(lit, 1.0, smoothed);
          if (o.x > 0.0) { rough = mix(rough, 0.03, o.x); sheen = o.x; vec2 pane = vKind.y > 6.5 ? vec2(s, floor(vFace.x * 20.0 + 0.5)) : floor(vWall / vec2(0.62, 0.8)); tex.ba += (vec2(hash1(pane.x + pane.y * 7.1), hash1(pane.y + pane.x * 3.7 + 2.0)) - 0.5) * 0.02 * o.x; }`;

const STONE = `
        vec4 tex = texture(uStone, vec3(vWall / uTile[int(vKind.x + 0.5)], floor(vKind.x + 0.5)));
        vec3 stone = vColor.rgb * tex.r * 1.275 * mix(vec3(0.93, 0.98, 1.08), vec3(1.07, 1.01, 0.9), tex.g);
        if (vKind.x < 0.5 || vKind.x > 11.5) stone *= mix(vec3(0.86, 0.96, 1.08), vec3(1.17, 0.98, 0.78), tex.g); // field stone runs from grey through buff to rust`;

const SCANNED = `
        ${AXES}
        int layer = int(vKind.x + 0.5); vec3 size = uScanSize[layer]; vec2 at = vWall; vec4 tex = vec4(0.0, 0.0, 0.5, 0.5);
        float rough = 0.85, open = 1.0, lit = 1.0, sheen = 0.0; vec3 stone;
        if (size.x > 0.0) {
          vec2 q = vWall / size.xy; gAlong = vec4(dx / size.xy, dy / size.xy);
          float away = length(vViewPosition), wide = max(length(gAlong.xy), length(gAlong.zw)) * ${SIDE}.0;
          bool loose = layer == ${LAYER.dry} || layer == ${LAYER.limewash} || layer == ${LAYER.render} || layer == ${LAYER.concrete};
          float two = layer == ${LAYER.sheet} ? 0.0 : texture(uStone, vec3(vWall * vec2(0.083, 0.061) + 0.17, 8.0)).r; two = smoothstep(0.60, 0.84, two); // sheets are pressed all alike
          vec2 slid = vec2(0.437, loose ? 0.361 : 0.0);
          // Joints sink in: walk the line of sight down to the stone. Near by only, and only as far as pixels can show it.
          float sink = size.z * (1.0 - smoothstep(12.0, 30.0, away)) * (1.0 - smoothstep(1.0, 3.0, wide));
          sink *= 1.0 - two; if (laid && sink > 0.0005) {
            vec3 V = normalize(vViewPosition), N0 = normalize(vNormal); vec3 ray = vec3(dot(V, T), dot(V, B), max(dot(V, N0), 0.25));
            vec2 slope = -ray.xy / ray.z * sink / size.xy; float n = 14.0, d = 0.0, h = 1.0 - relief(q, vKind.x), d0 = 0.0, h0 = h;
            for (int i = 0; i < 14 && d < h; i++) { d0 = d; h0 = h; d += 1.0 / n; h = 1.0 - relief(q + slope * d, floor(vKind.x + 0.5)); }
            float back = (h0 - d0) / max((h0 - d0) + (d - h), 1e-4); d = mix(d0, d, clamp(back, 0.0, 1.0)); q += slope * d; at = q * size.xy;
            vec3 S = (viewMatrix * vec4(uSunDir, 0.0)).xyz; vec3 sun = vec3(dot(S, T), dot(S, B), dot(S, N0)); // and up again to the sun, for the shade stones throw on their joints
            if (sun.z > 0.02) {
              vec2 climb = sun.xy / max(sun.z, 0.15) * sink / size.xy; float deepest = 0.0;
              for (int i = 1; i <= 6; i++) { float t = float(i) / 6.0; deepest = max(deepest, (d - t * d) - (1.0 - relief(q + climb * d * t, floor(vKind.x + 0.5)))); }
              lit = 1.0 - 0.85 * smoothstep(0.02, 0.16, deepest) * (1.0 - smoothstep(12.0, 30.0, away));
            }
          }
          Skin k = skin(q, slid, two, floor(vKind.x + 0.5));
          stone = vColor.rgb * uLevel[layer] * k.colour; rough = mix(k.rough, max(k.rough, 0.82), smoothstep(1.0, 8.0, wide)); /* what is too fine to see still scatters */ open = k.open; tex.ba = k.lean * 0.5 + 0.5;
        } else {
          tex = texture(uStone, vec3(vWall * 0.25, floor(vKind.x + 0.5)));
          stone = vColor.rgb * tex.r * 1.275 * mix(vec3(0.93, 0.98, 1.08), vec3(1.07, 1.01, 0.9), tex.g); if (layer == ${LAYER.glasshouse}) rough = 0.2;
        }`;

// tiles: the metres across and up that each layer of the textures covers, where that is not 4 (scans.js, lighten).
export function sceneryMaterial(env, textures, scans = null, tiles = null) {
  const m = scans ? new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0 }) : new THREE.MeshLambertMaterial({ vertexColors: true });
  if (scans) mirror(m, env);
  const sky = scans ? m.onBeforeCompile : null; if (scans) m.customProgramCacheKey = () => 'scenery scanned';
  const known = scans ? levels(textures) : null;
  m.onBeforeCompile = (s) => {
    sky?.(s);
    Object.assign(s.uniforms, { uStone: { value: textures }, uTile: { value: tiles ?? Array.from({ length: textures.image.depth }, () => new THREE.Vector2(4, 4)) }, uSkyHorizon: env.uniforms.uSkyHorizon, uSkyTop: env.uniforms.uSkyTop, uLit: env.uniforms.uLit, ...windUniforms(env), ...(scans ? { ...scans, uLevel: { value: known }, uSunDir: env.uniforms.uSunDir } : {}) });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec2 face; attribute vec4 kind;${VARY}\n${WIND}\n${CLOTH}\n${MOVES}\n${PLANT}\n${SWAYS}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\nvec3 blown = vec3(0.0); bool leaf = kind.y > ${LEAF_OPEN - 1}.5; if (leaf) { blown = swayed(); objectNormal = normalize(objectNormal + blown * 0.8); } else if (kind.y > 8.5) { blown = moved(); objectNormal = clothLit; }`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += blown; vWall = uv; vFace = leaf ? vec2(0.0) : face; vKind = leaf ? vec4(kind.x, 0.0, 0.0, 0.0) : kind;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>${VARY}${FRAG.replace('TILES', textures.image.depth)}${scans ? ROOM : 'vec3 room_(vec3 lamp, float seed) { return lamp * 0.6; }'}${scans ? SCAN.replaceAll('LAYERS', known.length) : ''}`)
      .replace('#include <color_fragment>', `
${scans ? SCANNED : STONE}
        if (vKind.y < 0.5 && vKind.z > 0.5 && (abs(vKind.x - 4.0) < 0.5 || abs(vKind.x - 8.0) < 0.5)) {
          float up = inverseTransformDirection(normalize(vNormal), viewMatrix).y;
          if (up > 0.25) stone = weathered(stone, vWall, floor(vKind.z + 0.5), up);
        }
        if (vKind.y < 5.5 && (vKind.x < 3.5 || abs(vKind.x - 10.0) < 0.5 || vKind.x > 11.5)) stone = stained(stone, vWall, floor(vKind.z + 0.5), abs(vKind.x - 2.5) < 0.6);
        vec3 glow = vec3(0.0); vec2 px = max(fwidth(vWall), vec2(1e-4));
        float shine = 0.0;
        if (vKind.y > 0.5 && vKind.y < 7.5) {
          vec4 o = openings(vWall, vFace, floor(vKind.y + 0.5), floor(vKind.z + 0.5), floor(vKind.w + 0.5), px);
          float s = floor(vKind.z + 0.5), dc = hash1(s + 9.0);
          vec3 trim = vec3(0.82), wood = dc < 0.3 ? vec3(0.03, 0.09, 0.2) : dc < 0.55 ? vec3(0.03, 0.12, 0.08) : dc < 0.75 ? vec3(0.6) : vec3(0.16, 0.08, 0.04);
          if (vKind.y > 5.5 && vKind.y < 6.5) { wood = vColor.rgb * 0.94; if (vKind.w < 19.5 || vKind.w > 29.5) trim = wood; } // its own paint, at the mean of what smooth paint has below, so that it is the same from near and far
          stone = mix(stone, trim, o.y); stone = mix(stone, wood, o.z);
          vec3 room = vec3(0.015, 0.02, 0.025) * (1.0 - 0.6 * o.w);
          if (vKind.y > 6.5) { // curtains drawn back to each side, in most rooms
            float side = min(vWall.x, vFace.x - vWall.x), full = 0.12 + 0.2 * hash1(s + 2.0), fold = 0.75 + 0.25 * sin(vWall.x * 55.0);
            float cloth = step(0.3, hash1(s + 4.0)) * step(0.7, vFace.x) * (1.0 - smoothstep(full - 0.03, full + 0.03, side + 0.05 * sin(vWall.y * 2.0)));
            room = mix(room, vec3(0.3, 0.29, 0.26) * fold * (1.0 - 0.6 * o.w), cloth);
          }
          stone = mix(stone, room, o.x); shine = o.x * (1.0 - 0.7 * o.w);
          // A lit room (app/lamps.js): most behind drawn curtains, the rest open to see into. Further off than a pane can be drawn, points of light take over.
          if (uLit.y > 0.0 && o.x > 0.0 && gNo < uLit.x) {
            float no = pick(floor(gNo * 251.0 + 0.5) + 11.0), warm = pick(floor(gNo * 251.0 + 0.5) + 57.0); vec3 lamp = mix(vec3(1.0, 0.50, 0.17), vec3(1.0, 0.72, 0.42), warm * warm);
            vec2 a = vKind.y > 4.5 ? vWall / vFace : fract(vWall / 2.4 + 0.5); float fold = 0.86 + 0.14 * sin(vWall.x * 47.0 + 3.0 * sin(vWall.x * 9.0 + s));
            glow = no < 0.55 ? lamp * mix(vec3(0.62, 0.42, 0.30), vec3(0.72), warm) * fold * (0.62 + 0.38 * smoothstep(0.0, 0.7, a.y)) : room_(lamp, s);
            glow *= uLit.y * o.x * (1.0 - 0.35 * o.w) * (1.0 - smoothstep(0.30, 0.60, max(px.x, px.y)));
          }
          float smoothed = clamp(o.x + o.y, 0.0, 1.0); tex.ba = mix(tex.ba, vec2(0.5), smoothed);
${scans ? PANE : ''}        }
        if (vKind.y > 7.5) { // smooth paint or metal, as kit.js has it: the seed byte is free, the door byte how rough it is
          vec4 g = texture(uStone, vec3(vWall * vec2(0.9, 0.23), 8.0)); stone = vColor.rgb * mix(0.84, 1.04, smoothstep(0.25, 0.75, g.r)); tex.ba = vec2(0.5);
${scans ? '          rough = clamp(vKind.w / 255.0 + (g.g - 0.5) * 0.12, 0.05, 1.0); open = 1.0; lit = 1.0;' : ''}
        }
        diffuseColor.rgb = stone;`)
      .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replaceAll('receiveShadow', '( receiveShadow && vKind.y < 8.5 )')) // the shadow maps have cloth where it was made, and it would be striped by its own shadow
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rough;')
      .replace('#include <normal_fragment_maps>', scans ? `#include <normal_fragment_maps>
        if (laid) { vec2 lean = tex.ba * 2.0 - 1.0; normal = normalize(normal * sqrt(max(0.05, 1.0 - dot(lean, lean))) + T * lean.x + B * lean.y); }` : `#include <normal_fragment_maps>
        { // lean the normal by the texture's, on axes taken from how the wall's metres run across the screen
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); vec2 dx = dFdx(vWall), dy = dFdy(vWall);
          float det = dx.x * dy.y - dx.y * dy.x;
          if (abs(det) > 1e-9) {
            vec3 T = normalize((dpx * dy.y - dpy * dx.y) * sign(det)), B = normalize((dpy * dx.x - dpx * dy.x) * sign(det));
            vec2 lean = tex.ba * 2.0 - 1.0;
            normal = normalize(normal + (T * lean.x + B * lean.y) * 1.2);
          }
        }`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        material.specularColor = mix(material.specularColor, vec3(vKind.y > 6.5 ? 0.13 : 0.08), sheen);
        material.specularF90 = mix(1.0, 0.25, smoothstep(0.4, 0.75, rough) * (1.0 - sheen)); // seen along it, a rough face hides its own glare`)
      .replace('#include <aomap_fragment>', !scans ? '#include <aomap_fragment>' : `
        reflectedLight.directDiffuse *= lit; reflectedLight.directSpecular *= lit; reflectedLight.indirectDiffuse *= open; reflectedLight.indirectSpecular *= mix(open * open, 1.0, sheen);`)
      .replace('#include <opaque_fragment>', `
        ${scans ? 'shine = 0.0; float bounce = open;' : 'float bounce = 1.0;'}
        if (shine > 0.0) {
          vec3 V = normalize(vViewPosition), R = inverseTransformDirection(reflect(-V, normal), viewMatrix);
          float f0 = vKind.y > 6.5 ? 0.13 : 0.05, F = f0 + (1.0 - f0) * pow(1.0 - max(dot(normal, V), 0.0), 5.0);
          outgoingLight += mix(uSkyHorizon, uSkyTop, clamp(R.y, 0.0, 1.0)) * F * shine * (R.y > -0.05 ? 1.0 : 0.3);
        }
        outgoingLight += glow;
        // Light thrown back up by sand, granite and grass: warm, and what keeps a wall in shade from going blue.
        outgoingLight += diffuseColor.rgb * vec3(1.0, 0.88, 0.7) * dot(uSkyHorizon, vec3(0.333)) * 0.42 * bounce * (1.0 - 0.6 * abs(inverseTransformDirection(normal, viewMatrix).y));
        #include <opaque_fragment>`);
  };
  return m;
}
