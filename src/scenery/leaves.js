// Trees, bushes and hedges within a stone's throw: cards of leaves hung on lobes round a dark middle, with a trunk and limbs, in place of the
// lumps that plants.js draws farther off. The few hundred nearest are found again as the camera moves; the lumps still cast their shadows.
import * as THREE from 'three';
import { greenery, LEAFY } from '../app/air.js';
import { PLANT, WIND, windUniforms } from '../app/wind.js';

const NEAR = 90, HALF = 16, MOST = 5000; // metres out; how many times its own radius off a plant gets plainer; and the most there is room for
const WALL = 3, PALM = 3, BLOOM = 4; // BLOOM: escallonia, small dark shining leaves and clusters of red flowers. the place of hedges among the meshes here; the kind of plant that is not drawn here
// How far a crown is drawn in under its leaves, by kind, full and plain: so that a plant keeps its size when one version takes over from another (Andy, 2026-12-29: "the scale of the bushes changes as you zoom").
const SNUG = [[1, 0.98, 0.95], [0.88, 0.84, 0.87]];
const rand = (n) => { const s = Math.sin(n * 91.7 + 47.3) * 43758.5453; return s - Math.floor(s); };

// Four sprays in one picture: broad leaves, pine needles, small leaves, and long narrow ones. Red is how light a leaf is, green how yellow, blue its lean.
// bloom: instead of the last two, a spray of escallonia, and one with its flowers out; there blue is 1 on a petal.
export function sprays(size = 256, bloom = false) {
  const W = size * 2, d = new Uint8Array(W * W * 4);
  const leaf = (ox, oy, x, y, a, long, wide, tone, k, petal = false) => { // an oval with a point, its rib paler; later ones lie over earlier
    const c = Math.cos(a), s = Math.sin(a), r = Math.ceil(long * size) + 1, px = x * size, py = y * size, light = 0.55 + 0.45 * tone;
    for (let j = Math.max(0, Math.floor(py - r)); j < Math.min(size, py + r); j++) for (let i = Math.max(0, Math.floor(px - r)); i < Math.min(size, px + r); i++) {
      const dx = (i + 0.5 - px) / size, dy = (j + 0.5 - py) / size, u = (dx * c + dy * s) / long, v = (-dx * s + dy * c) / wide;
      if (u < 0 || u > 1) continue;
      const w = Math.sin(Math.PI * u ** 0.75) ** 0.9; if (Math.abs(v) > w) continue;
      const o = ((oy + j) * W + ox + i) * 4, rib = Math.abs(v) < 0.12 ? 1.14 : 1;
      d[o] = Math.min(255, 215 * light * rib * (0.82 + 0.18 * u) * (v > 0 ? 1 : 0.86)); d[o + 1] = 255 * rand(k + 3); d[o + 2] = petal ? 255 : (bloom ? 150 : 255) * rand(k + 5); d[o + 3] = 255;
    }
  };
  const kinds = [{ n: 74, long: 0.15, wide: 0.046 }, { n: 330, long: 0.15, wide: 0.0065 }, { n: 210, long: 0.075, wide: 0.022 }, { n: 80, long: 0.22, wide: 0.02 }];
  const shoots = (t, many, up, long, wide) => { // several shoots from the foot of the card, leaves close along each and gaps between them, so its edge is ragged from afar too
    for (let s = 0; s < many; s++) {
      const k = 2000 + t * 900 + s * 60, lean = ((s + 0.5) / many - 0.5) * 1.75 + 0.2 * (rand(k) - 0.5), tall = (0.62 + 0.3 * rand(k + 1)) * (1 - 0.32 * Math.abs(lean)), tone = 0.2 + 0.5 * rand(k + 2);
      for (let i = 0; i < up; i++) {
        const f = (i + 0.3) / up, x = 0.5 + Math.sin(lean * (0.55 + 0.45 * f)) * f * tall * 0.78, y = 0.03 + Math.cos(lean * 0.8) * f * tall, side = i % 2 ? 1 : -1;
        leaf((t % 2) * size, (t >> 1) * size, x, y, Math.PI / 2 - lean + side * (1.05 - 0.75 * f) + 0.5 * (rand(k + i * 3) - 0.5), long * (1.1 - 0.45 * f) * (0.8 + 0.4 * rand(k + i * 3 + 1)), wide, tone * 0.6 + 0.42 * f + 0.2 * rand(k + i * 3 + 2), k + i);
      }
    }
  };
  if (bloom) for (const t of [2, 3]) {
    shoots(t, 7, 13, 0.085, 0.036);
    if (t === 3) for (let i = 0; i < 4; i++) { // clusters near the ends of the shoots, each of small bells
      const x = 0.24 + 0.17 * i + 0.06 * rand(i + 61), y = 0.62 + 0.2 * rand(i + 71);
      for (let j = 0; j < 13; j++) { const a = j * 2.4 + i, f = 0.05 * Math.sqrt(j / 13); leaf(size, size, x + Math.cos(a) * f, y + Math.sin(a) * f, a + 0.5 * rand(j), 0.036, 0.013, 0.35 + 0.65 * rand(i * 20 + j), 7000 + i * 20 + j, true); }
    }
  } else kinds.forEach((q, t) => { // leaves lie every way but mostly outward from the foot of the card, thinning to its rim, the outer ones last
    if (t === 0) return shoots(0, 8, 17, 0.12, 0.034); if (t === 2) return shoots(2, 11, 22, 0.07, 0.019);
    for (let i = 0; i < q.n; i++) {
      const k = i + t * 400, up = i / q.n, w = rand(k + 11) * 2 - 1, x = 0.5 + w * Math.abs(w) ** 0.3 * 0.4 * Math.sin(Math.PI * (0.16 + 0.72 * up)), y = 0.06 + 0.76 * up + 0.1 * (rand(k + 12) - 0.5);
      leaf((t % 2) * size, (t >> 1) * size, x, Math.max(0.02, y), Math.atan2(y + 0.25, x - 0.5) + (rand(k + 13) - 0.5) * 2.2, q.long * (0.65 + 0.55 * rand(k + 14)), q.wide, 0.25 + 0.35 * up + 0.4 * rand(k + 15), k);
    }
  });
  for (let i = 0; i < d.length; i += 4) if (!d[i + 3]) { d[i] = 130; d[i + 1] = 128; d[i + 2] = 128; } // no dark fringe as it shrinks
  return Object.assign(new THREE.DataTexture(d, W, W), { magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
}

// A crown of 1 m radius, 1 m tall, as in plants.js. leaf: 1 on the cards of leaves, 0 on wood and the dark middle.
// plain: fewer and bigger cards, for the farther of them.
function crown(kind, seed, plain, bloom = false) {
  const p = [], n = [], c = [], uv = [], leaf = [], hang = [], put = (q, m, shade, t, card, off = [0, 0, 0]) => { p.push(...q); hang.push(...off); n.push(...m); c.push(shade, shade, shade); uv.push(...t); leaf.push(card); };
  const flat = kind === 1, tile = [(kind % 2) * 0.5, (kind >> 1) * 0.5], lobes = [];
  if (flat) for (let i = 0; i < 9; i++) { const a = i * 2.4 + seed, r = i ? 0.35 + 0.35 * rand(i * 3 + seed) : 0; lobes.push([Math.cos(a) * r, 0.74 + 0.16 * rand(i + seed) - r * 0.08, Math.sin(a) * r, 0.36 + 0.1 * rand(i + 7), 0.13]); }
  else {
  for (let i = 0; i < 15; i++) {
    const up = 1 - ((i + 0.5) / 15) * (kind === 2 ? 0.98 : 0.9), a = i * 2.4 + seed, e = Math.sqrt(1 - up * up), s = 0.29 + 0.15 * rand(i * 5 + seed);
    lobes.push([Math.cos(a) * e * 0.66, (kind === 2 ? 0.2 : 0.32) + up * (kind === 2 ? 0.5 : 0.42), Math.sin(a) * e * 0.66, s, s * 0.66]);
  }
  if (kind === 2) for (let i = 0; i < 7; i++) lobes.push([Math.cos(i * 0.9 + seed) * 0.62, 0.12, Math.sin(i * 0.9 + seed) * 0.62, 0.32, 0.2]); // a bush reaches the ground
  }
  const ball = (plain ? new THREE.OctahedronGeometry(1) : new THREE.IcosahedronGeometry(1)).attributes.position;
  lobes.forEach(([x, y, z, r, ry], i) => { // the dark inside each lobe, which stops one seeing through
    for (let j = 0; j < ball.count; j++) { const q = [ball.getX(j), ball.getY(j), ball.getZ(j)], l = Math.hypot(x + q[0] * r, q[1] + 0.3, z + q[2] * r) || 1; put([x + q[0] * r * 0.36, Math.max(0.01, y + q[1] * ry * 0.36), z + q[2] * r * 0.36], [(x + q[0] * r) / l, (q[1] + 0.3) / l, (z + q[2] * r) / l], 0.42 + 0.2 * y, [0, 0], 0); }
    const many = (flat ? 60 : 52) * (plain ? 0.34 : 1);
    for (let j = 0; j < many; j++) {
      const k = i * 50 + j + seed * 1000, v = 1 - ((j + 0.5) / many) * (flat ? 1.3 : 1.55), a = j * 2.39996 + i, e = Math.sqrt(Math.max(0, 1 - v * v)), o = [Math.cos(a) * e, v, Math.sin(a) * e], out = 0.5 + 0.4 * rand(k);
      const at = [x + o[0] * r * out, y + o[1] * ry * out, z + o[2] * r * out]; if (at[1] < 0.03) continue;
      const size = (plain ? 0.28 : 0.17) * (0.75 + 0.6 * rand(k + 2)), t = rand(k + 4) * 6.28, grow = unit([o[0] * (flat ? 1 : 0.7) + 0.7 * (rand(k + 5) - 0.5), o[1] * 0.8 + (flat ? 0.25 : 0.62) + 0.6 * (rand(k + 6) - 0.5), o[2] * (flat ? 1 : 0.7) + 0.7 * (rand(k + 7) - 0.5)]);
      let side = unit(cross(grow, [Math.cos(t), 0.4 * Math.sin(t * 2), Math.sin(t)])); side = side.map((q) => q * size * 0.62);
      const whole = [at[0], at[1] - (flat ? 0.7 : 0.25), at[2]], m = unit([whole[0] * 0.8 + o[0] * 0.5, Math.max(0.05, whole[1]) + o[1] * 0.55 + 0.15, whole[2] * 0.8 + o[2] * 0.5]), deep = Math.min(1, Math.hypot(at[0], (at[1] - 0.2) * 1.1, at[2]) / 0.95), shade = flat ? 0.75 + 0.75 * deep * deep * (0.45 + 0.55 * Math.min(1, at[1] * 1.2)) : 0.2 + 1.05 * deep * deep * (0.22 + 0.78 * Math.min(1, at[1] * 1.15)); // dark within and low down, as a clipped or wind-cut shrub is
      const P = (u, w) => [0, 1, 2].map((q) => side[q] * u + grow[q] * size * 1.25 * w), out3 = bloom && rand(k + 9) < 0.17 ? 0.5 : 0, T = (u, w) => [tile[0] + out3 + 0.01 + 0.48 * u, tile[1] + 0.01 + 0.48 * w];
      for (const [u, w] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) put(at, m, shade * (0.72 + 0.28 * w), T((u + 1) / 2, w), 1, P(u, w));
    }
  });
  const limb = (a, b, r0, r1) => { // wood
    const g = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), s = unit(cross(g, [0.3, 0.1, 1])), t = cross(g, s), R = (q, r, i) => { const w = (i / 5) * 6.2832, m = [0, 1, 2].map((k) => s[k] * Math.cos(w) + t[k] * Math.sin(w)); return [m.map((v, k) => q[k] + v * r), m]; };
    for (let i = 0; i < 5; i++) for (const [q, r, k] of [[a, r0, i], [b, r1, i + 1], [a, r0, i + 1], [a, r0, i], [b, r1, i], [b, r1, i + 1]]) { const [at, m] = R(q, r, k); put(at, m, 1, [0, 0], 2); }
  };
  const fork = flat ? 0.6 : 0.24;
  if (kind !== 2) { limb([0, -0.05, 0], [0.03, fork, 0.02], flat ? 0.05 : 0.055, 0.036); for (const [x, y, z] of lobes.slice(0, flat ? 6 : 8)) limb([0.03, fork, 0.02], [x * 0.85, y, z * 0.85], 0.03, 0.01); }
  const g = new THREE.BufferGeometry(), snug = SNUG[plain ? 1 : 0][kind]; for (let i = 0; i < p.length; i++) p[i] *= snug;
  for (const [k, a, w] of [['position', p, 3], ['normal', n, 3], ['color', c, 3], ['uv', uv, 2], ['leaf', leaf, 1], ['hang', hang, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, w));
  return g;
}

// A length of clipped hedge: 1 m along x, 1 m tall, 1 m out to each side in z. Leaves lie close on flat sides, dark low down, and shoot up along a lit top.
function wall(plain) {
  const p = [], n = [], c = [], uv = [], leaf = [], hang = [], put = (q, m, shade, t, card, off = [0, 0, 0]) => { p.push(...q); hang.push(...off); n.push(...m); c.push(shade, shade, shade); uv.push(...t); leaf.push(card); };
  const quad = (a, b, d, e, m, s) => { for (const q of [a, b, d, a, d, e]) put(q, m, s * (0.3 + 0.7 * q[1]), [0, 0], 0); };
  for (const s of [-1, 1]) quad([-0.5, 0, s * 0.76], [0.5, 0, s * 0.76], [0.5, 0.84, s * 0.68], [-0.5, 0.84, s * 0.68], [0, 0.2, s], 0.95); // the inside: other leaves behind, in shade
  quad([-0.5, 0.84, -0.68], [0.5, 0.84, -0.68], [0.5, 0.84, 0.68], [-0.5, 0.84, 0.68], [0, 1, 0], 0.95);
  const side = plain ? 110 : 330, top = plain ? 46 : 190;
  for (let i = 0; i < side * 2 + top; i++) {
    const k = i * 9 + 5000, up = i >= side * 2, s = i % 2 ? 1 : -1, j = up ? i - side * 2 : i >> 1, all = up ? top : side, x = ((j * 0.618034 + 0.3 * rand(k)) % 1) - 0.5, v = up ? (j + rand(k + 1)) / all : ((j + rand(k + 1)) / all) ** 1.25, tile = [0, 0.5];
    const at = up ? [x, 0.84 + 0.12 * rand(k + 2), (v * 2 - 1) * 0.86] : [x, v * 0.95, s * (0.8 + 0.08 * rand(k + 2) - 0.06 * v ** 6)], o = up ? [0, 1, at[2] * 0.4] : [0, 0.2 + 0.5 * v ** 5, s];
    const grow = unit(up ? [0.9 * (rand(k + 3) - 0.5), 1, 0.9 * (rand(k + 4) - 0.5) + at[2] * 0.4] : [1.1 * (rand(k + 3) - 0.5), 0.75, s * (0.12 + 0.3 * rand(k + 4))]), t = rand(k + 5) * 6.28, size = (plain ? 0.27 : 0.16) * (0.75 + 0.6 * rand(k + 6)) * (up ? 1.12 : 1);
    const wide = unit(up ? cross(grow, [Math.cos(t), 0, Math.sin(t)]) : cross(grow, [0.5 * Math.cos(t), 0.5 * Math.sin(t), s])).map((q) => q * size * 0.62), shade = up ? 0.95 + 0.3 * rand(k + 7) : (0.5 + 0.32 * v) * (0.75 + 0.5 * rand(k + 7)), m = unit(o);
    for (const [a, w] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) put(at, m, shade * (0.72 + 0.28 * w), [tile[0] + 0.01 + 0.24 * (a + 1), tile[1] + 0.01 + 0.48 * w], 1, [0, 1, 2].map((q) => wide[q] * a + grow[q] * size * 1.25 * w));
  }
  const g = new THREE.BufferGeometry();
  for (const [k, a, w] of [['position', p, 3], ['normal', n, 3], ['color', c, 3], ['uv', uv, 2], ['leaf', leaf, 1], ['hang', hang, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, w));
  return g;
}

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };

function material(env, bloom = false) {
  const m = greenery(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })), map = sprays(256, bloom);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uLeaves: { value: map }, ...windUniforms(env), uSunDir: env.uniforms.uSunDir, uSkyHorizon: env.uniforms.uSkyHorizon });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float leaf; attribute vec3 hang; varying float vLeaf; varying vec2 vSpray; varying vec3 vHere; uniform vec3 uSunDir; ${WIND}\n${PLANT}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 big = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); // a tall plant has more leaves up it, not longer ones
        transformed += hang * clamp(pow(big.x * big.y * big.z, 0.3333), 0.25, 2.5) / big; // and a small one shorter ones, or its leaves would stand out past the lump it is drawn as from farther off
        vLeaf = leaf; vSpray = uv; vHere = (instanceMatrix * vec4(transformed, 1.0)).xyz;
        vec3 root = instanceMatrix[3].xyz, to = leant(root, big.y, clamp(position.y, 0.0, 1.2)); // the whole of it leans with the wind (app/wind.js), and its leaves shake each to a beat of its own
        if (leaf > 0.5 && leaf < 1.5) { float stir = uWind.w * 1.3 + dot(root.xz, vec2(0.11, 0.07)) + dot(position, vec3(4.0, 5.0, 3.0)) * big.y; to += vec3(sin(stir), 0.6 * sin(stir * 1.7 + position.z * 9.0), cos(stir * 0.8)) * (0.006 + 0.05 * blowing(root)) * (0.3 + 0.7 * min(position.y, 1.0)); }
        transformed += (transpose(mat3(instanceMatrix)) * to) / (big * big);`)
      .replace('#include <shadowmap_vertex>', 'worldPosition.xyz += uSunDir * 0.7; // clear of the shadow of its own lump\n#include <shadowmap_vertex>');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLeaf; varying vec2 vSpray; varying vec3 vHere; uniform sampler2D uLeaves; uniform vec3 uSkyHorizon;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec4 spray = vec4(0.6, 0.5, 0.5, 1.0); vec2 across = vSpray * 512.0; float level = 0.5 * log2(max(dot(dFdx(across), dFdx(across)), dot(dFdy(across), dFdy(across))) + 1e-6);
        if (vLeaf < 0.5) { vec3 at = vHere * 0.9; vec4 s0 = texture2D(uLeaves, fract(at.xy + at.zz * 0.37) * 0.46 + vec2(0.01, 0.51)); if (s0.a < 0.35 && abs(dot(normalize(vNormal), normalize(vViewPosition))) < 0.55) discard; diffuseColor.rgb *= (0.35 + 1.5 * s0.r * s0.a) * ${LEAFY}; } // the dark middle: leaves too, and no clean edge to it
        else if (vLeaf > 1.5) diffuseColor.rgb = vec3(0.085, 0.07, 0.052);
        else if (vLeaf > 0.5) {
          spray = texture2D(uLeaves, vSpray); if (spray.a * (1.0 + max(0.0, level) * 0.3) < 0.45) discard; // leaves shrink away in the small pictures unless let count for more
          diffuseColor.rgb *= (0.35 + 2.4 * spray.r * spray.r) * vec3(1.22, 1.1, 0.72); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.45, 1.12, 0.62), spray.g * spray.g * 0.7); diffuseColor.rgb *= ${LEAFY};${bloom ? '\n          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.035, 0.10) * (0.35 + 0.9 * spray.r) * (0.4 + 0.6 * vColor.g / max(vColor.g, 0.03)), smoothstep(0.7, 0.9, spray.b));' : ''}
        }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = normalize(normalize(vNormal) + (vLeaf > 0.5 && vLeaf < 1.5 ? vec3(spray.b - 0.5, spray.g - 0.5, 0.0) * 0.9 : vec3(0.0)));`)
      .replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * uSkyHorizon * 0.32; if (vLeaf > 0.5 && vLeaf < 1.5) outgoingLight += uSkyHorizon * 0.035 * smoothstep(0.55, 0.95, spray.r) * vColor.g; // the shine of a waxy leaf
        #if NUM_DIR_LIGHTS > 0
          if (vLeaf > 0.5 && vLeaf < 1.5) outgoingLight += diffuseColor.rgb * vec3(1.1, 1.15, 0.45) * directionalLights[0].color * 0.22 * pow(max(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.0), 2.0) * vColor.g; // sun through the leaves
        #endif
        #include <opaque_fragment>`);
  };
  if (bloom) m.customProgramCacheKey = () => 'bloom';
  return m;
}

// How much wider and taller to hang the leaves of a tree of radius r so that it is as large as its lump in plants.js. Leaves keep their size as a tree grows, so
// a big crown fell a quarter short of its lump, and swelled as one drew away from it. Measured by tools/scenery/outlines.mjs.
export function fill(kind, r, plain) { // plain: its fewer, bigger leaves are drawn in more (SNUG)
  const grown = (at, by, most) => Math.min(most, 1 + Math.max(0, r - at) * by);
  if (kind > 1 || kind === 'wall' || kind === 'bloom') return [1, 1]; const [out, tall] = kind ? [grown(0, 0.06, 1.35), grown(0, 0.022, 1.12)] : [grown(2, 0.13, 1.45), grown(2, 0.033, 1.13)];
  return plain ? [out * (kind ? 1.1 : grown(2, 0.05, 1.2)), tall * (kind ? 1.12 : grown(1.2, 0.05, 1.09))] : [out, tall];
}

// The nearest plants, drawn leaf by leaf. reach: xyz where it was worked out from, w how far out, for the lumps to stand aside (plants.js).
export class CloseLeaves {
  constructor(env) {
    this.reach = { value: new THREE.Vector4(0, 0, 0, 0) }; this.group = new THREE.Group(); const stuff = material(env), flowers = material(env, true);
    this.meshes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => { const kind = k % 5, far = k > 4, m = kind === BLOOM ? new THREE.InstancedMesh(crown(2, 5, far, true), flowers, 600) : new THREE.InstancedMesh(kind === WALL ? wall(far) : crown(kind, 3 + kind, far), stuff, MOST); m.setColorAt(0, new THREE.Color()); m.frustumCulled = false; m.count = 0; this.group.add(m); return m; });
  }

  // blocks: { kind (0 to 3 as in plants.js, 'wall', a clipped hedge, or 'bloom', escallonia), at (a sphere), full: { instanceMatrix, instanceColor } of every plant in it }
  // finer: how much this machine can take (app/detail.js)
  update(eye, blocks, finer = 1) {
    const r = this.reach.value, far = NEAR * Math.min(2.2, Math.max(0.4, finer)), most = Math.round(Math.min(MOST, 1100 * finer));
    if (r.w && finer === this.finer && Math.hypot(eye.x - r.x, eye.y - r.y, eye.z - r.z) < 2) return;
    this.finer = finer; const found = [];
    for (const b of blocks) {
      if (b.kind === PALM || b.at.center.distanceTo(eye) - b.at.radius > far) continue;
      const m = b.full.instanceMatrix.array;
      for (let i = 0; i < m.length / 16; i++) { const d = Math.hypot(m[i * 16 + 12] - eye.x, m[i * 16 + 13] - eye.y, m[i * 16 + 14] - eye.z); if (d < far) found.push([d, b, i]); }
    }
    found.sort((a, b) => a[0] - b[0]); r.set(eye.x, eye.y, eye.z, found.length > most ? found[most][0] : far);
    for (const m of this.meshes) m.count = 0;
    for (const [d, b, i] of found.slice(0, most)) {
      const f = b.full.instanceMatrix.array, wide = Math.hypot(f[i * 16], f[i * 16 + 2]), plain = d > HALF * Math.min(2.4, Math.max(1, finer)) * wide, m = this.meshes[(b.kind === 'wall' ? WALL : b.kind === 'bloom' ? BLOOM : b.kind) + (plain ? 5 : 0)], [out, tall] = fill(b.kind, wide, plain), big = b.kind === 'wall' ? 0 : Math.cbrt(tall * f[i * 16 + 5] * out * out * (f[i * 16] ** 2 + f[i * 16 + 2] ** 2)), coats = big > 5.5 ? 4 : big > 4 ? 3 : big > 2.9 ? 2 : 1;
      for (let j = 0; j < coats && m.count < m.instanceMatrix.count; j++) { // a big crown wears several coats of leaves, each turned from the last: leaves do not grow with the tree
        const k = m.count++, a = m.instanceMatrix.array, c = Math.cos(j * 1.9), s = Math.sin(j * 1.9);
        a.set(f.subarray(i * 16, i * 16 + 16), k * 16); m.instanceColor.array.set(b.full.instanceColor.array.subarray(i * 3, i * 3 + 3), k * 3);
        if (j) for (let q = 0; q < 3; q++) { const x = f[i * 16 + q], z = f[i * 16 + 8 + q]; a[k * 16 + q] = x * c - z * s; a[k * 16 + 8 + q] = x * s + z * c; }
        if (out > 1 || tall > 1) for (let q = 0; q < 3; q++) { a[k * 16 + q] *= out; a[k * 16 + 4 + q] *= tall; a[k * 16 + 8 + q] *= out; }
      }
    }
    for (const m of this.meshes) { for (const a of [m.instanceMatrix, m.instanceColor]) { a.clearUpdateRanges(); a.addUpdateRange(0, m.count * a.itemSize); a.needsUpdate = true; } m.visible = m.count > 0; } // only as much as is used goes to the graphics card
  }
}
