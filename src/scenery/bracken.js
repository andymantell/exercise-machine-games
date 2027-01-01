// Bracken standing on the hillsides, and marram on the dunes: clumps of real fronds wherever the cover map has bracken, with tussocks of rank grass
// through them, tussocks all over a dune, and a few of both in rough grass. The ground's own
// picture of it (ground.js) goes on beyond them. Placed here, a square of land at a time as the eye comes near, and drawn on the graphics card.
// Only on a machine with power to spare (app/detail.js): elsewhere grass.js draws broad blades near the eye, as before.
// Sizes are those of the plant (Pteridium aquilinum) at midsummer: a bare stalk, then a triangular blade that arches over, waist high. Judged by eye.
import * as THREE from 'three';
import { greenery, LEAFY } from '../app/air.js';
import { PLANT, WIND, windUniforms } from '../app/wind.js';
import { COVER, groundTextures } from './ground.js';
import { SEASON_GLSL, season } from './flowerland.js';
import { offPath } from './paths.js';
import { offStands } from './close.js';

export const FINE = 1.3; // the detail setting from which it is drawn
const SIDE = 24, STEP = 0.85, REACH = 130; // m: a square of land; between clumps; and how far they go, times the detail setting
const LEVELS = [[40, 0], [115, 1], [Infinity, 2]]; // m out to which each drawing of a clump serves
const rand = (n) => { const s = Math.sin(n * 71.3 + 19.1) * 43758.5453; return s - Math.floor(s); };
const chance = (x, z, k) => { let v = (Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(k, 1442695041)) | 0; v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };

// A clump of fronds 1 m tall or so. pinnae: pairs of leaflets up each blade. leaf: how far along the leaflet, how far off its rib, how light, which frond.
export function clump(fronds, pinnae) {
  const at = [], way = [], leaf = [], index = [];
  for (let f = 0; f < fronds; f++) {
    const a = f * 2.4 + rand(f), root = 0.42 * Math.sqrt((f + 0.3) / fronds), turn = a + (rand(f + 9) - 0.5) * 1.8, c = Math.cos(turn), s = Math.sin(turn), stalk = 0.34 + 0.3 * rand(f + 20), long = 0.62 + 0.3 * rand(f + 30), first = 0.9 + 0.25 * rand(f + 40), wide = 0.46 * long * (1 + (5 - fronds) * 0.08);
    const ox = Math.cos(a) * root, oz = Math.sin(a) * root, tilt = (rand(f + 50) - 0.5) * 0.5;
    // Where the middle rib is, t of the way along the blade, and how steeply it climbs there.
    const rib = (t) => { let r = 0.1, y = stalk; const n = 6; for (let i = 0; i < n; i++) { const e = first - ((i + 0.5) / n) * t * 1.5; r += Math.cos(e) * long * t / n; y += Math.sin(e) * long * t / n; } return [r, y, first - t * 1.5]; };
    const put = (r, side, y, e, u, v, light) => { // r out from the root, side across
      at.push(ox + c * r - s * side, y, oz + s * r + c * side); const up = Math.cos(e), out = -Math.sin(e), q = tilt + side * 0.9; way.push(c * out - s * q, up, s * out + c * q); leaf.push(u, v, light, rand(f + 60)); return at.length / 3 - 1;
    };
    if (pinnae > 1) { const w = pinnae > 6 ? 0.006 : 0.009, m = rib(0), h = rib(0.55), foot = [put(0, -w, -0.1, 0, 0, 0, 0.25), put(0, w, -0.1, 0, 0, 0, 0.25)], top = [put(m[0], -w, m[1], m[2], 0, 0, 0.6), put(m[0], w, m[1], m[2], 0, 0, 0.6)], tip = put(h[0], 0, h[1], h[2], 0, 0, 0.8); index.push(foot[0], foot[1], top[0], foot[1], top[1], top[0], top[0], top[1], tip); }
    if (pinnae < 2) { // far off: the blade's two halves
      const m = rib(0.12), h = rib(0.5), e = rib(1), o = put(m[0], 0, m[1], m[2], 0, 0, 0.7), k = put(h[0], 0, h[1] + 0.03, h[2], 0, 0, 1), t = put(e[0], 0, e[1], e[2], 0, 0, 0.95);
      for (const side of [-1, 1]) { const p = put(m[0] + long * 0.2, side * wide * 0.8, rib(0.3)[1] - 0.1, m[2] * 0.5, 0, 0, 0.85); index.push(o, k, p, k, t, p); }
      continue;
    }
    for (let i = 0; i < pinnae; i++) {
      const t = 1 - (1 - i / pinnae) ** 0.92, [r, y, e] = rib(t), len = wide * (1 - t) ** 0.85 * (i ? 1 : 0.88) + 0.02, thick = (long / pinnae) * 0.62, on = 0.3 + 0.35 * t, light = 0.72 + 0.3 * t;
      for (const side of [-1, 1]) {
        const p = (u, v) => { const go = len * u * Math.sin(on) + v * thick * Math.cos(on), over = side * (len * u * Math.cos(on) - v * thick * Math.sin(on)); return [r + go * Math.cos(e), over, y + go * Math.sin(e) - 0.16 * len * u * u - 0.03 * u * Math.abs(rand(i * 7 + f + side)), e]; };
        const v = [put(...p(0, 0), 0, 0, light * 0.8), put(...p(0.32, -1), 0.32, -1, light), put(...p(0.32, 1), 0.32, 1, light), put(...p(1, 0), 1, 0, light * 1.12)]; index.push(v[0], v[1], v[2], v[1], v[3], v[2]);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [k, a, n] of [['position', at, 3], ['normal', way, 3], ['leaf', leaf, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n));
  return g.setIndex(index);
}

// A tussock of marram or rank grass, 1 m tall or so: long narrow blades that rise from one root and arch over on every side. bends: pieces up each blade.
// It is drawn with the bracken's own material; a leaf less than nothing along (leaf.x) says it is a blade: -1 at its foot to -2 at its tip.
export function tussock(blades, bends, wide) {
  const at = [], way = [], leaf = [], index = [];
  for (let b = 0; b < blades; b++) {
    const a = b * 2.4 + rand(b + 5), root = 0.3 * Math.sqrt((b + 0.3) / blades), turn = a + (rand(b + 11) - 0.5) * 1.2, c = Math.cos(turn), s = Math.sin(turn), out = root / 0.3, long = 0.75 + 0.45 * rand(b + 23), lean = 0.1 + 0.4 * out * rand(b + 37), over = 0.5 + 1.3 * rand(b + 41) * (0.4 + out), pale = rand(b + 53);
    let r = 0, y = -0.05, last = null;
    for (let i = 0; i <= bends; i++) {
      const t = i / bends, e = lean + over * t * t, w = wide * (0.55 + 0.45 * Math.min(1, t * 4)) * (1 - 0.85 * t ** 3), tip = i === bends && bends > 1, put = (side) => { at.push(Math.cos(a) * root + c * r - s * side, y, Math.sin(a) * root + s * r + c * side); way.push(c * 0.55 + Math.cos(a) * 0.3, 0.8, s * 0.55 + Math.sin(a) * 0.3); leaf.push(-1 - t, 0, 0.8 + 0.4 * rand(b + 71), pale); return at.length / 3 - 1; };
      const row = tip ? [put(0)] : [put(-w), put(w)];
      if (last) index.push(last[0], last[1], row[0]), row.length > 1 && index.push(last[1], row[1], row[0]);
      last = row; r += Math.sin(e) * long / bends; y += Math.cos(e) * long / bends;
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [k, v, n] of [['position', at, 3], ['normal', way, 3], ['leaf', leaf, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
  return g.setIndex(index);
}

// Which of the two stands on a kind of ground: bracken with rank grass and bramble through it, marram all over a dune. mid, broad: the noise there; luck: 0 to 1.
export function grows(kind, mid, broad, luck) {
  if (kind === 13) return luck < 0.24 + 0.5 * Math.max(0, mid - 0.55) ? 'tussock' : 'bracken';
  if (kind === 14) return 'tussock';
  if (kind === 5 && mid + broad * 0.5 > 0.86 && luck < 0.6) return luck < 0.25 ? 'tussock' : 'bracken';
  return null;
}

// Where the clumps stand in the square whose corner is x0, z0: x, y, z, turn for each, and size, how light. In a mixed order, so the first few are spread about.
export function plant(x0, z0, { kindAt, noise, paths, heightAt, stands = [], onRock = () => false }) {
  const n = Math.round(SIDE / STEP), out = { bracken: [], tussock: [] }, data = noise.image.data, N = noise.image.width;
  const tile = (x, z, scale, k) => { const u = x * scale * N - 0.5, v = z * scale * N - 0.5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, q = (p, r) => data[((((r % N) + N) % N) * N + (((p % N) + N) % N)) * 4 + k] / 255; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const a = Math.round(x0 / SIDE) * n + i, b = Math.round(z0 / SIDE) * n + j, x = x0 + (i + chance(a, b, 1)) * (SIDE / n), z = z0 + (j + chance(a, b, 2)) * (SIDE / n);
    // the kind of ground there, its edges moved by noise just as ground.js moves them
    const broad = tile(x, z, 0.0071, 0), mid = tile(x, z, 0.031, 0), cr = tile(x, z, 0.17, 0), cb = tile(x, z, 0.17, 2), kind = kindAt(x + (mid - 0.5) * 9 + (cr - 0.5) * 3, z + (broad - 0.5) * 9 + (cb - 0.5) * 3);
    const plant = grows(kind, mid, broad, chance(a, b, 3)); if (!plant || (kind === 14 && cb < 0.3)) continue; // bare sand shows between the tussocks, as in the ground's own picture
    const y = heightAt(x, z); if (y < 3.6 || Math.abs(heightAt(x + 0.8, z) - heightAt(x - 0.8, z)) + Math.abs(heightAt(x, z + 0.8) - heightAt(x, z - 0.8)) > 1.7) continue;
    if (offPath(paths, x, z) < 0.45 || offStands(stands, x, z) < 0.5 || onRock(x, z)) continue;
    const drift = tile(x, z, 0.031, 2), size = (0.72 + 0.4 * chance(a, b, 5)) * (0.78 + 0.45 * drift) * (kind === 5 ? 0.75 : 1) * (plant === 'tussock' ? 0.95 : 1);
    out[plant].push([chance(a, b, 6), x, y, z, chance(a, b, 7) * 6.2832, size * (kind === 14 ? 1.25 : 1), chance(a, b, 8)]);
  }
  const pack = (list) => { list.sort((p, q) => p[0] - q[0]); return { place: new Float32Array(list.flatMap((p) => p.slice(1, 5))), look: new Float32Array(list.flatMap((p) => p.slice(5))) }; };
  return { bracken: pack(out.bracken), tussock: pack(out.tussock) };
}

function material(env, { colour, noise }, reach) {
  const m = greenery(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }));
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uGround: { value: colour }, uNoise: { value: noise }, uReach: reach, ...windUniforms(env), uSkyHorizon: env.uniforms.uSkyHorizon, ...season });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 place; attribute vec2 look; attribute vec4 leaf; uniform sampler2D uGround, uNoise; uniform float uReach; ${WIND}
      ${PLANT}
       varying vec3 vBlade; varying vec3 vPinna; ${SEASON_GLSL}`)
      .replace('#include <beginnormal_vertex>', `
        float far = distance(place.xyz, cameraPosition), cs = cos(place.w), sn = sin(place.w); mat2 spin = mat2(cs, sn, -sn, cs);
        vec3 objectNormal = normalize(vec3(spin * normal.xz, normal.y * 1.15)); // a stand of it is lit as one soft surface, a little by each frond's own lie`)
      .replace('#include <begin_vertex>', `
        float size = look.x * (1.0 + 0.55 * smoothstep(90.0, 260.0, far)), up = clamp(position.y, 0.0, 1.0); // farther off there are fewer, and bigger
        float spread = leaf.x < 0.0 ? 1.45 : 1.0; vec3 transformed = vec3(spin * position.xz, position.y).xzy * vec3(size * spread, look.x * (1.0 - smoothstep(0.82, 1.0, far / uReach)), size * spread);
        if (leaf.x >= 0.0) { float gone = turned(fract(leaf.w * 0.7 + look.y)), sunk = mix(1.0, uSeason.y, 0.55 + 0.45 * gone); transformed.y *= sunk; transformed.xz *= 1.0 + 0.3 * (1.0 - sunk); } // dead fronds sink together, and new ones come up short
        vec3 off = transformed; transformed += place.xyz; if (far < 200.0) transformed += bent(place.xyz + leaf.w, off, leaf.x < 0.0 ? 0.95 : 0.55) * (1.0 - smoothstep(120.0, 200.0, far)); // the wind (app/wind.js); marram gives more than bracken
        vec2 xz = place.xz; float mid = textureLod(uNoise, xz * 0.031, 0.0).b, wide = textureLod(uNoise, xz * 0.0071, 0.0).r;
        vec3 c = textureLod(uGround, (xz - vec2(${COVER.X0}.0, ${COVER.Z0}.0)) / ${COVER.SIZE}.0, 0.0).rgb; c = min(c, vec3(0.16, 0.18, 0.10)); c = mix(c, vec3(0.092, 0.145, 0.034), 0.65); // the satellite's colour, and the plant's own
        c *= (0.75 + 0.5 * leaf.w) * (0.8 + 0.4 * look.y); c = mix(c, c * vec3(1.35, 1.12, 0.7), smoothstep(0.45, 0.7, mid) * 0.45); c = mix(c, vec3(0.17, 0.105, 0.045), step(0.965, fract(leaf.w * 7.0 + look.y * 13.0)) * 0.8); // here and there a frond has turned
        if (uSeason.x > 0.0) c = mix(c, deadFern(leaf.w) * (0.75 + 0.5 * look.y), turned(fract(leaf.w * 0.7 + look.y))); // and in autumn one after another
        if (leaf.x < 0.0) { // a blade of grass: fresh green, blue-green or straw, dark at its foot; on wet green ground greener
          c = mix(vec3(0.105, 0.128, 0.034), vec3(0.075, 0.105, 0.045), look.y); c = mix(c, vec3(0.30, 0.235, 0.10), step(0.66, leaf.w + 0.25 * (mid - 0.5)) * (0.45 + 0.55 * look.y)); c = lushly(c); c *= (0.8 + 0.4 * wide) * mix(0.3, 1.0, smoothstep(-1.0, -1.45, leaf.x)); }
        vBlade = c * ${LEAFY} * leaf.z * (leaf.x < 0.0 ? 1.0 : mix(0.22, 1.45, smoothstep(0.1, 0.95, position.y))); vPinna = vec3(leaf.xy, far);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBlade; varying vec3 vPinna; uniform vec3 uSkyHorizon;')
      .replace('#include <color_fragment>', `diffuseColor.rgb = vBlade;
        if (vPinna.z < 14.0 && vPinna.x > 0.0) { // each leaflet is cut into its own row of small ones
          float off = vPinna.y / max(vPinna.x < 0.32 ? vPinna.x / 0.32 : (1.0 - vPinna.x) / 0.68, 0.02), tooth = fract(vPinna.x * 17.0 - abs(off) * 0.55 + step(0.0, off) * 0.5);
          if (abs(off) > 0.16 && abs(tooth - 0.5) * 2.0 > 1.02 - 0.55 * off * off) discard;
          diffuseColor.rgb *= 1.06 - 0.25 * smoothstep(0.5, 1.0, abs(tooth - 0.5) * 2.0);
        }`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal), nonPerturbedNormal = normal; float faceDirection = 1.0;')
      .replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * uSkyHorizon * 0.2;
        #if NUM_DIR_LIGHTS > 0
          outgoingLight += diffuseColor.rgb * vec3(1.05, 1.2, 0.5) * directionalLights[0].color * 0.17 * pow(max(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.0), 2.0); // sun through the fronds
        #endif
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'bracken';
  return m;
}

// On the deck of a quay: the cover map is too coarse to tell one from the dune beside it.
export const onDeck = (quays, x, z) => quays.some(({ ring }) => ring.reduce((is, [a, b], i) => { const [c, d] = ring.at(i - 1); return (b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a ? !is : is; }, false));

export async function createBracken(ctx, heightAt, stands, stones, quays = []) {
  const pictures = await groundTextures(), shapes = { bracken: [clump(5, 11), clump(5, 5), clump(4, 1)], tussock: [tussock(46, 4, 0.006), tussock(26, 2, 0.016), tussock(12, 2, 0.045)] }, reach = { value: 0 }, stuff = material(ctx.env, pictures, reach);
  const group = new THREE.Group(), squares = new Map(), seen = new THREE.Vector3(Infinity); let was = 0, left = []; group.name = 'grass'; // the photo (photo/capture.js) takes it as grass
  const make = (i, j) => {
    const x = i * SIDE, z = j * SIDE, stand = plant(x, z, { ...pictures, heightAt, stands, onRock: (x, z) => stones?.on(x, z) || onDeck(quays, x, z) }), n = (stand.bracken.place.length + stand.tussock.place.length) / 4; if (!n) return { n };
    let low = Infinity, high = -Infinity; for (const { place } of Object.values(stand)) for (let k = 1; k < place.length; k += 4) { low = Math.min(low, place[k]); high = Math.max(high, place[k]); }
    const ball = new THREE.Sphere(new THREE.Vector3(x + SIDE / 2, (low + high) / 2 + 0.5, z + SIDE / 2), Math.hypot(SIDE * 0.75, (high - low) / 2 + 1)), meshes = [];
    for (const [kind, { place, look }] of Object.entries(stand)) {
      const many = place.length / 4; if (!many) continue; const a = new THREE.InstancedBufferAttribute(place, 4), b = new THREE.InstancedBufferAttribute(look, 2);
      shapes[kind].forEach((s, level) => {
        const g = new THREE.InstancedBufferGeometry(); g.setIndex(s.index); for (const k in s.attributes) g.setAttribute(k, s.attributes[k]); g.setAttribute('place', a); g.setAttribute('look', b); g.boundingSphere = ball; g.instanceCount = many;
        const mesh = new THREE.Mesh(g, stuff); mesh.name = 'grass'; mesh.receiveShadow = true; mesh.visible = false; mesh.matrixAutoUpdate = false; mesh.userData = { level, many }; group.add(mesh); meshes.push(mesh);
      });
    }
    return { n, meshes, ball, ground: heightAt(x + SIDE / 2, z + SIDE / 2) };
  };
  const drop = (key) => { const s = squares.get(key); for (const m of s.meshes ?? []) { group.remove(m); m.geometry.dispose(); } squares.delete(key); fresh = true; };
  let fresh = true; const chosen = { finer: 0, p: new THREE.Vector3() }; // whether squares have come or gone, and where from the levels were last chosen
  function update(camera, all = false) {
    const finer = ctx.detail?.finer ?? 1, p = camera.position; group.visible = finer >= FINE; if (!group.visible) return;
    const far = reach.value = REACH * finer;
    for (const [x, z] of stones?.fresh.splice(0) ?? []) { seen.set(Infinity, 0, 0); for (const key of [...squares.keys()]) { const [i, j] = key.split(',').map((v) => v * SIDE); if (i < x + 256 && i + SIDE > x && j < z + 256 && j + SIDE > z) drop(key); } } // rock has come in there
    if (was !== finer || seen.distanceTo(p) > 6 || all) {
      was = finer; seen.copy(p); left = []; const n = Math.ceil(far / SIDE), I = Math.floor(p.x / SIDE), J = Math.floor(p.z / SIDE);
      for (const [key, s] of squares) { const [i, j] = key.split(',').map(Number), x = (i + 0.5) * SIDE, z = (j + 0.5) * SIDE; if (Math.hypot(x - p.x, z - p.z) > far + 3 * SIDE || (s.n && Math.abs(heightAt(x, z) - s.ground) > 0.02)) drop(key); } // the land comes in more finely as the eye nears it
      for (let j = J - n; j <= J + n; j++) for (let i = I - n; i <= I + n; i++) { const d = Math.hypot((i + 0.5) * SIDE - p.x, (j + 0.5) * SIDE - p.z); if (d < far + SIDE * 0.7 && !squares.has(`${i},${j}`)) left.push([d, i, j]); }
      left.sort((a, b) => b[0] - a[0]);
    }
    for (let k = all ? Infinity : 3; k > 0 && left.length; k--) { const [, i, j] = left.pop(); squares.set(`${i},${j}`, make(i, j)); fresh = true; }
    if (!fresh && chosen.finer === finer && chosen.p.distanceToSquared(p) < 1) return; fresh = false; chosen.finer = finer; chosen.p.copy(p); const on = [];
    for (const s of squares.values()) {
      if (!s.n) continue;
      const d = Math.max(0, s.ball.center.distanceTo(p) - s.ball.radius), want = d > far ? -1 : LEVELS.find(([out]) => d < out * Math.min(1.2, finer / 2))[1], share = 1 - 0.55 * Math.min(1, Math.max(0, (d - 90) / 170));
      for (const m of s.meshes) { m.visible = m.userData.level === want; if (m.visible) { m.geometry.instanceCount = Math.ceil(m.userData.many * share); on.push(m); } }
    }
    group.children = on; // only what shows, as three.js goes through them all several times a frame
  }
  return { group, update, settle: async (camera) => update(camera, true) };
}
