// Grass, bracken and heather in blades round the eye: tufts on a fixed grid of the world, so they stay put as the camera moves. The card finds each one's place, its
// kind of ground and its colour from the same pictures the ground is drawn with (ground.js), and the height it stands at from a small picture
// of the land as it is drawn at that moment, seen from above. Blades, heights and thickness are judged by eye; where they grow is the cover map.
import * as THREE from 'three';
import { GREENED, LAWN } from '../app/air.js';
import { WIND, windUniforms } from '../app/wind.js';
import { COVER, groundTextures } from './ground.js';
import { FINE } from './bracken.js';
import { SEASON_GLSL, season } from './flowerland.js';
import { pathShader } from './paths.js';

const LAYERS = [{ cell: 0.21, out: 34 }, { cell: 0.085, out: 9 }], BLADES = 7; // m between tufts and m out to the last, and more of them close to; blades in each
const SLICES = 16; // the round of grass is cut into these, like a cake, so that only what the eye faces and what lies over grassy ground is drawn
const ACROSS = 80, DOTS = 320, MOVED = 2.5, AGAIN = 40; // the picture of heights: m, dots; how far the eye goes, or how many frames pass, before another
const rand = (n) => { const s = Math.sin(n * 63.7 + 11.9) * 43758.5453; return s - Math.floor(s); };

// One tuft: x, z where a blade stands, its lean and how far along it; and a number of its own.
function tuft() {
  const at = [], how = [], index = [];
  for (let b = 0; b < BLADES; b++) {
    const a = b * 2.4 + rand(b), r = 0.13 * Math.sqrt((b + 0.3) / BLADES), turn = rand(b + 20) * 6.28, o = at.length / 3;
    for (const [side, up] of [[-1, 0], [1, 0], [-0.8, 0.5], [0.8, 0.5], [0, 1]]) { at.push(Math.cos(a) * r, up, Math.sin(a) * r); how.push(side, turn, 0.6 + 0.6 * rand(b + 40), rand(b + 60)); }
    index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4);
  }
  return { at, how, index };
}

// A square of ground round each thing that stands there, painted into the picture of heights.
const ROUND = 1.6;
function keptOff(stands, heights) {
  const at = [], how = [], index = [];
  for (const { x, z, u, a, b } of stands) {
    const A = a + ROUND, B = b + ROUND, o = at.length / 3; index.push(o, o + 1, o + 2, o, o + 2, o + 3);
    for (const [p, q] of [[-A, -B], [A, -B], [A, B], [-A, B]]) { at.push(x + u[0] * p - u[1] * q, 0, z + u[1] * p + u[0] * q); how.push(p, q, a, b); }
  }
  const g = new THREE.BufferGeometry().setIndex(index).setAttribute('position', new THREE.Float32BufferAttribute(at, 3)).setAttribute('how', new THREE.Float32BufferAttribute(how, 4)), mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquationAlpha: THREE.AddEquation, uniforms: { uPlace: heights.place },
    vertexShader: `attribute vec4 how; uniform vec3 uPlace; varying vec4 vHow; void main() { vHow = how; gl_Position = vec4((position.xz - uPlace.xz) / ${ACROSS / 2}.0, 0.0, 1.0); }`,
    fragmentShader: `varying vec4 vHow; void main() { gl_FragColor = vec4(-1000.0, 1.0 - length(max(abs(vHow.xy) - vHow.zw, 0.0)) / ${ROUND.toFixed(1)}, 0.0, 0.0); }` }));
  mesh.frustumCulled = false; return mesh;
}

// The land from above: how high it stands over `uFrom`, highest first; and in green, 1 where something stands on it, bare rock too (stones.js), less just round it, where feet go.
class Heights {
  constructor(land, stands) {
    this.target = new THREE.WebGLRenderTarget(DOTS, DOTS, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.place = { value: new THREE.Vector3() }; this.scene = new THREE.Scene(); this.scene.children = [land];
    this.scene.overrideMaterial = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uPlace: this.place },
      vertexShader: `uniform vec3 uPlace; attribute vec4 under; varying float vY, vRock; void main() { vRock = under.x; vec3 w = (modelMatrix * vec4(position, 1.0)).xyz; vY = w.y - uPlace.y; gl_Position = vec4((w.xz - uPlace.xz) / ${ACROSS / 2}.0, -vY / 400.0, 1.0); }`,
      fragmentShader: 'varying float vY, vRock; void main() { gl_FragColor = vec4(vY, step(0.45, vRock), 0.0, 1.0); }' });
    this.kept = new THREE.Scene(); this.kept.matrixWorldAutoUpdate = false; if (stands.length) this.kept.add(keptOff(stands, this));
    const h = ACROSS / 2; this.camera = new THREE.OrthographicCamera(-h, h, h, -h, 0, 2000); this.camera.rotation.x = -Math.PI / 2; this.left = 0; this.clear = new THREE.Color();
  }

  update(renderer, eye) {
    const p = this.place.value;
    if (Math.hypot(eye.x - p.x, eye.z - p.z) < MOVED && Math.abs(eye.y - p.y) < 20 && this.left-- > 0) return;
    this.left = AGAIN; p.copy(eye); this.camera.position.set(eye.x, eye.y + 1000, eye.z); this.camera.updateMatrixWorld();
    const old = renderer.getRenderTarget(), auto = renderer.autoClear, alpha = renderer.getClearAlpha(); renderer.getClearColor(this.clear);
    renderer.setRenderTarget(this.target); renderer.setClearColor(0x000000, 0); renderer.autoClear = true; renderer.render(this.scene, this.camera); renderer.autoClear = false; renderer.render(this.kept, this.camera);
    renderer.setRenderTarget(old); renderer.setClearColor(this.clear, alpha); renderer.autoClear = auto;
  }
}

function layer(ctx, { colour, kinds, noise, paths }, heights, { cell, out }) {
  const { at, how, index } = tuft(), g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(at.map((_, i) => +(i % 3 === 1)), 3)); g.setAttribute('how', new THREE.Float32BufferAttribute(how, 4)); g.setIndex(index);
  const cells = [], n = Math.ceil(out / cell); // nearest first, so that a slower machine draws fewer of them
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) if (i * i + j * j <= n * n) cells.push([i, j]);
  cells.sort((a, b) => a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2);
  const reach = { value: out }, fern = { value: 0 }, uniforms = { uGround: { value: colour }, uKinds: { value: kinds }, uNoise: { value: noise }, uTop: { value: heights.target.texture }, uPlace: heights.place, uReach: reach, uFern: fern, ...windUniforms(ctx.env), uSkyHorizon: ctx.env.uniforms.uSkyHorizon, uPathCells: { value: paths.cells }, uPaths: { value: paths.pieces }, ...season };
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 how; attribute vec2 cell; uniform sampler2D uGround, uKinds, uNoise, uTop; uniform vec3 uPlace; uniform float uReach, uFern; varying vec3 vBlade; ${WIND}
      const vec4 GRID = vec4(${COVER.X0}.0, ${COVER.Z0}.0, ${COVER.SIZE}.0, ${COVER.CELL}.0);
      float chance(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      float top(vec2 p) { return textureLod(uTop, (p - uPlace.xz) / ${ACROSS}.0 + 0.5, 0.0).r; }${pathShader(paths.most)}${GREENED}${LAWN}${SEASON_GLSL}`)
      .replace('#include <beginnormal_vertex>', `
        vec2 mine = floor(cameraPosition.xz / ${cell}) + cell, seed = mod(mine, 4096.0); vec4 luck = vec4(chance(seed), chance(seed + 17.0), chance(seed + 41.0), chance(seed + 83.0));
        vec2 xz = (mine + luck.xy) * ${cell}; float y = top(xz), kept = textureLod(uTop, (xz - uPlace.xz) / ${ACROSS}.0 + 0.5, 0.0).g, far = length(vec3(xz.x, y + uPlace.y, xz.y) - cameraPosition), tall = 0.0, wide = 0.0038, thick = 1.0;
        // The kind of ground and its colour, as ground.js finds them.
        vec4 broad = textureLod(uNoise, xz * 0.0071, 0.0), mid = textureLod(uNoise, xz * 0.031, 0.0), close = textureLod(uNoise, xz * 0.17, 0.0);
        vec2 at = xz + (vec2(mid.r, broad.r) - 0.5) * 9.0 + (vec2(close.r, close.b) - 0.5) * 3.0; float kind = kindOf(floor(textureLod(uKinds, (at - GRID.xy) / GRID.z, 0.0).r * 255.0 + 0.5)); bool bulbs = uSeason2.z > 0.0 && fieldAt(uKinds, (xz - GRID.xy) / GRID.w) > 0.0; // flowers.js has the narcissi
        vec3 c = textureLod(uGround, (mix(xz, at, 0.6) - GRID.xy) / GRID.z, 0.0).rgb;
        if (kind == 5.0 || kind == 11.0) { tall = 0.13 + 0.27 * close.b * close.b + 0.09 * mid.b; c *= 0.6 + 0.8 * close.b; c = mix(c, c * vec3(1.35, 1.1, 0.7), smoothstep(0.45, 0.65, mid.r) * 0.35) * (luck.z * 0.7 + mid.g * 0.5 > 0.86 ? vec3(1.3, 1.18, 0.85) : vec3(0.76, 0.98, 0.72)); } // green, with last year's straw standing in it
        else if (kind == 6.0) { tall = 0.045 + 0.03 * close.b; wide = 0.0034; c = lawn(c, xz, broad, mid, close, far); }
        else if (kind == 16.0) { float t = tufted(broad, mid, close); tall = 0.03 + 0.09 * t * close.b; thick = 0.35 + 0.65 * t; c = worn(broad, mid, close) * (0.8 + 0.4 * luck.x); }
        else if (kind == 7.0 || kind == 10.0) { tall = (kind == 7.0 ? 0.10 : 0.07) + 0.07 * close.b; c *= 0.82 + 0.36 * close.b * (0.6 + 0.8 * close.a); }
        else if (kind == 14.0) { tall = 0.45 + 0.55 * close.b; thick = 0.35 + 0.65 * smoothstep(0.3, 0.6, close.b); c = mix(c * 1.1, luck.y > 0.82 ? vec3(0.15, 0.118, 0.04) : vec3(0.052, 0.068, 0.013), 0.93) * (0.55 + 0.9 * close.b); } // green blades with last year's straw among them, up to a metre tall (photographs of the dunes by St Martin's campsite)
        else if (kind == 8.0) { tall = 0.22 * close.b; thick = 0.4; c *= 0.6 + 0.5 * close.b; }
        else if (kind == 13.0) { float tip = smoothstep(0.25, 0.8, close.b * 0.7 + close.a * 0.3); tall = 0.35 + 0.35 * tip; wide = 0.022; thick = 0.55; if (uSeason.x > 0.0) c = mix(c, deadFern(luck.x), turned(luck.z)); tall *= uSeason.y; c *= (0.6 + 0.8 * tip) * (0.85 + 0.35 * mid.r); c = mix(c, c * vec3(1.45, 1.15, 0.8), smoothstep(0.45, 0.7, mid.b) * 0.5); if (uFern > 0.5) { tall *= 0.4; wide = 0.006; c *= 0.6; } } // bracken, as broad arching blades, or what grows under the fronds of bracken.js
        else if (kind == 4.0) { tall = 0.12 + 0.16 * close.b; wide = 0.005; c *= 0.55 + 0.9 * close.b; c = mix(c, vec3(0.10, 0.045, 0.05) * (0.5 + close.b), smoothstep(0.5, 0.62, mid.b) * step(0.45, luck.x)); c = mix(c, vec3(0.155, 0.068, 0.130) * (0.5 + close.b), uSeason.w * step(luck.z, 0.6) * smoothstep(0.36, 0.6, mid.b * 0.6 + close.r * 0.4)); } // heather
        if (uSeason2.y > 0.0 && ((kind > 4.5 && kind < 7.5) || kind == 10.0 || kind == 11.0 || kind == 16.0)) c = lushly(c); if (bulbs) tall *= 1.0 - smoothstep(0.0, 0.5, uSeason2.z);
        if (c.b > 0.16 && kind != 14.0) tall = 0.0; c = greened(min(c, vec3(0.32, 0.31, 0.15)), kind); // the picture is 4 m a dot, so sand beside the grass gets into it
        vec3 lie = vec3(top(xz - vec2(0.35, 0.0)) - top(xz + vec2(0.35, 0.0)), 0.7, top(xz - vec2(0.0, 0.35)) - top(xz + vec2(0.0, 0.35))); lie = normalize(lie);
        if (tall > 0.0 && (lie.y < 0.72 || y + uPlace.y + (mid.r - 0.5) * 0.9 < 3.3)) tall = 0.0;
        if (tall > 0.0) { vec3 path = pathAt(xz, (close.r - 0.5) * 1.2 + (close.b - 0.5) * 0.7 + (mid.b - 0.5) * 0.8, 0.05); if (path.y == 4.0 || path.y == 7.0) path.x *= smoothstep(0.2, 0.42, path.z); else if (path.y > 4.2 && path.y < 4.45) path.x *= smoothstep(0.3, 0.6, path.z); if (path.x > 0.3) tall = path.x > 0.6 && !(path.y == 0.0 && luck.z > 0.6) ? 0.0 : tall * 0.4; }
        if (tall > 0.16) { vec3 by = pathAt(xz, 0.0, 4.0); if (by.y == 6.0 || by.y > 7.5) tall = mix(tall, 0.05 + 0.08 * luck.y, smoothstep(0.0, 0.2, by.x)); } // a made lane's verge is kept short for a stride or so
        float gone = far / uReach; if (luck.w > thick || luck.z < gone * 1.6 - 0.85) tall = 0.0; // thins out to its edge, with the last ones low
        if (kept > 0.92 - 0.12 * luck.z) tall = 0.0; tall *= 1.0 - 0.7 * smoothstep(0.0, 0.85, kept); // none under a boat, and worn short round it
        tall *= (0.7 + 0.6 * luck.y) * how.z * (1.0 - smoothstep(0.6, 1.0, gone)); wide *= 1.0 + far * 0.24; // never much under a pixel across
        vec3 objectNormal = normalize(lie + vec3(cos(how.y), 0.0, sin(how.y)) * 0.25);`)
      .replace('#include <begin_vertex>', `
        float up = position.y, spin = luck.x * 6.2832, cs = cos(spin), sn = sin(spin); vec2 foot = mat2(cs, -sn, sn, cs) * position.xz, along = vec2(cos(how.y + spin), sin(how.y + spin));
        // Blown over: hardly in a breeze, most of the way down in a gale, and further in each gust, which runs through it as a wave. Short turf stands stiffer. Each blade trembles on its own as well.
        float push = gust(xz) * uWind.z, blow = 1.0 - exp(-pow(push / 15.0, 1.5)), give = mix(0.35, 1.0, smoothstep(0.04, 0.22, tall)), over = give * (1.25 * blow + (0.04 + 0.16 * blow) * sin(uWind.w * 0.8 + luck.x * 40.0 + how.w * 9.0) * min(1.0, push * 0.25));
        vec2 bend = along * tall * (0.15 + 0.5 * how.w) * (1.0 - 0.6 * blow * give) + uWind.xy * tall * sin(over) * 0.95;
        vec3 transformed = vec3(xz.x + foot.x, y + uPlace.y - 0.02 + tall * up * (1.0 - 0.18 * up) * mix(1.0, cos(over), up), xz.y + foot.y); transformed.xz += bend * up * up; transformed.y -= dot(lie.xz, foot) / lie.y;
        transformed.xz += vec2(-along.y, along.x) * how.x * wide * (tall > 0.0 ? 1.0 : 0.0);
        if (tall <= 0.0) transformed = vec3(0.0, -1e4, 0.0);
        vBlade = c * mix(0.45 + 0.9 * up, 1.04, smoothstep(6.0, 28.0, far)) * (0.82 + 0.36 * how.w) * mix(vec3(1.0), vec3(1.25, 1.12, 0.75), step(0.8, how.w) * up);
        vBlade *= 1.0 + give * smoothstep(0.03, 0.15, tall) * 0.9 * (blow - (1.0 - exp(-pow(uWind.z / 15.0, 1.5)))); // laid over, it shows its paler side: what makes the waves seen
`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBlade; uniform vec3 uSkyHorizon;')
      .replace('#include <color_fragment>', 'diffuseColor.rgb = vBlade;')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal), nonPerturbedNormal = normal; float faceDirection = 1.0;')
      .replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * vec3(1.0, 0.9, 0.76) * dot(uSkyHorizon, vec3(0.333)) * 0.25;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => `grass ${cell}`;
  const meshes = Array.from({ length: SLICES }, (_, k) => {
    const mine = cells.filter(([i, j]) => sliceOf(i, j) === k), s = new THREE.InstancedBufferGeometry(); s.setIndex(g.index); for (const a in g.attributes) s.setAttribute(a, g.attributes[a]);
    s.setAttribute('cell', new THREE.InstancedBufferAttribute(new Int16Array(mine.flat()), 2)); s.userData.all = mine.length;
    const mesh = new THREE.Mesh(s, m); mesh.name = 'grass'; mesh.frustumCulled = false; mesh.receiveShadow = true; return mesh;
  });
  return { meshes, set(finer, fronds) { fern.value = fronds ? 1 : 0; reach.value = out * Math.sqrt(finer); for (const { geometry: s } of meshes) s.instanceCount = Math.round(s.userData.all * finer); } };
}

// Which slice a tuft i, j cells from the eye is in.
export const sliceOf = (i, j) => Math.floor(((Math.atan2(j, i) / (2 * Math.PI) + 1) % 1) * SLICES) % SLICES;

// Whether slice k of the round of grass, out m across, may be in the picture. low, high: m, what heights the ground has there.
const corner = new THREE.Vector3();
export function facing(frustum, eye, k, out, low, high) {
  const r = out / Math.cos(Math.PI / SLICES);
  for (const plane of frustum.planes) {
    let inside = false;
    for (const y of [low - 1, high + 1]) {
      if (plane.distanceToPoint(corner.set(eye.x, y, eye.z)) > 0.05) inside = true;
      for (const e of [k, k + 1]) { const a = (e / SLICES) * 2 * Math.PI; if (plane.distanceToPoint(corner.set(eye.x + Math.cos(a) * r, y, eye.z + Math.sin(a) * r)) > -0.6) inside = true; }
    }
    if (!inside) return false;
  }
  return true;
}

export async function createGrass(ctx, { land, heightAt }, stands = []) {
  const pictures = await groundTextures(), heights = new Heights(land, stands), layers = LAYERS.map((l) => layer(ctx, pictures, heights, l)), group = new THREE.Group();
  group.add(...layers.flatMap((l) => l.meshes)); group.name = 'grass';
  const frustum = new THREE.Frustum(), view = new THREE.Matrix4(), seen = new THREE.Vector3(Infinity), ground = Array.from({ length: SLICES }, () => [0, 0]);
  return {
    group,
    update(camera) {
      const p = camera.position, far = LAYERS[0].out;
      if (Math.hypot(p.x - seen.x, p.z - seen.z) > MOVED) { // how low and high the ground lies in each slice
        seen.copy(p);
        ground.forEach((g, k) => {
          g[0] = Infinity; g[1] = -Infinity;
          for (let r = 2; r <= far + MOVED; r += 3.8) for (let i = 0; i <= 3; i++) { const a = ((k + i / 3) / SLICES) * 2 * Math.PI, h = heightAt(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r); g[0] = Math.min(g[0], h); g[1] = Math.max(g[1], h); }
        });
      }
      // Over the sea, or well above the ground, there is none to draw.
      camera.updateMatrixWorld(); frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); group.visible = false;
      ground.forEach(([low, high], k) => { for (const [i, l] of layers.entries()) if ((l.meshes[k].visible = high > 2.2 && p.y - high < far && facing(frustum, p, k, LAYERS[i].out, low, high))) group.visible = true; });
      if (!group.visible) return;
      for (const l of layers) l.set(Math.min(1, ctx.detail?.finer ?? 1), (ctx.detail?.finer ?? 1) >= FINE);
      heights.update(ctx.renderer, p);
    },
  };
}
