// The sea, the sky and what the water does to a hull. The contract is in docs/conventions.md "The sea"; how it works,
// and where its numbers come from, is in docs/sea.md.
import * as THREE from 'three';
import { CONDITIONS } from './conditions.js';
import { planWaves, makeWaves, solveSwell, rasterLookup, GROUND_AREA } from './waves.js';
import { burstSites, coastMap, shoreField, underfoot } from './field.js';
import { solveStream } from './stream.js';
import { SeaGpu } from './gpu.js';
import { Sky } from './sky.js';
import { Streaks } from './streaks.js';
import { Surface } from './surface.js';
import { Pass } from './pass.js';
import { Wakes } from './wake.js';
import { NearWater } from './near.js';
import { Spray } from './spray.js';
import { fromHigh } from './high.js';
import { Tides } from './tides.js';

export { CONDITIONS, seaFrom, seaWord } from './conditions.js';
export { liveConditions, describe, inShort } from './live.js';
export { createHull } from './hull.js';

// How the sea meets what stands in it. Smooth: the water is drawn into the same picture as the solid world, every sample of a pixel
// against its own depth, and the whole goes to the canvas once done; so a gunwale or a rope against the sea is as smooth as one against the sky.
// Plain, for phones: the solid world goes to the canvas first and the water over it, whole pixels at a time, as the picture there is
// kept in the graphics chip's own small memory, and going back to it costs dear. ?edges=plain or smooth overrides the guess.
// main.js asks before the canvas is made: only the plain way needs a canvas that smooths edges itself.
export const smoothEdges = (query, phone = globalThis.matchMedia?.('(pointer: coarse)').matches) => { const e = query?.get('edges'); return e ? e !== 'plain' : !phone; };

// The finished picture onto the canvas, with its depth for the spray.
const SHOW = `in vec2 vUv; out vec4 o; uniform sampler2D uScene; uniform sampler2D uDepth;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy); o = vec4(texelFetch(uScene, c, 0).rgb, 1.0); gl_FragDepth = texelFetch(uDepth, c, 0).r;
#ifdef TONE_MAPPING
  o.rgb = toneMapping(o.rgb);
#endif
  o = linearToOutputTexel(o); }`;

// Plain: the solid world onto the canvas, with its depth. Where a boat's edge is smoothed against the seabed behind her, the
// seabed's share would show as a bright rim round the hull once the water covers the rest: there the hull's own colour
// is taken from the next pixel in.
const COPY = `in vec2 vUv; out vec4 o; uniform sampler2D uScene; uniform sampler2D uDepth; uniform mat4 uProj; uniform float uEyeY, uTide; uniform vec3 uUp;
float far(ivec2 c) { return uProj[3][2] / (texelFetch(uDepth, clamp(c, ivec2(0), textureSize(uDepth, 0) - 1), 0).r * 2.0 - 1.0 + uProj[2][2]); }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy), n = c; float z = far(c), lo = z, hi = z, q;
  q = far(c + ivec2(1, 0)); if (q < lo) { lo = q; n = c + ivec2(1, 0); } hi = max(hi, q);
  q = far(c - ivec2(1, 0)); if (q < lo) { lo = q; n = c - ivec2(1, 0); } hi = max(hi, q);
  q = far(c + ivec2(0, 1)); if (q < lo) { lo = q; n = c + ivec2(0, 1); } hi = max(hi, q);
  q = far(c - ivec2(0, 1)); if (q < lo) { lo = q; n = c - ivec2(0, 1); } hi = max(hi, q);
  o = vec4(texelFetch(uScene, c, 0).rgb, 1.0);
  if (hi > lo * 1.15 && hi < 30000.0) {
    vec2 s = (vUv * 2.0 - 1.0) / vec2(uProj[0][0], uProj[1][1]);
    if (uEyeY + hi * dot(uUp, vec3(s, -1.0)) < uTide) { vec4 p = texelFetch(uScene, clamp(n, ivec2(0), textureSize(uScene, 0) - 1), 0);
      if (z < lo * 1.15) { // this pixel is the hull's own rim: step in, away from the far side
        ivec2 g = ivec2(sign(far(c - ivec2(1, 0)) - far(c + ivec2(1, 0))), sign(far(c - ivec2(0, 1)) - far(c + ivec2(0, 1)))); p = texelFetch(uScene, clamp(c + g, ivec2(0), textureSize(uScene, 0) - 1), 0); }
      o.rgb = p.rgb; }
  }
  gl_FragDepth = texelFetch(uDepth, c, 0).r;
#ifdef TONE_MAPPING
  o.rgb = toneMapping(o.rgb);
#endif
  o = linearToOutputTexel(o); }`;

// How finely the water is drawn: `cells` across each window of waves, the rings and spokes of its mesh, `fine` for smooth
// slopes and longer reflections, the sky's picture, and how much spray there can be and how far off. ?water=low, mid or high overrides the guess.
const DETAIL = {
  low: { cells: 256, radial: 224, around: 192, fine: false, sky: 2048, puffs: 2500, far: 700 },
  mid: { cells: 256, radial: 320, around: 288, fine: true, sky: 3072, puffs: 6000, far: 1200, burst: 4000 },
  high: { cells: 512, radial: 640, around: 576, fine: true, sky: 3072, clouds: { steps: 80, shaft: 24, scale: 0.5 }, puffs: 14000, far: 2200, burst: 12000 },
};
export function machine(gpu, phone = globalThis.matchMedia?.('(pointer: coarse)').matches) {
  if (phone || /swiftshader|llvmpipe|software/i.test(gpu)) return 'low';
  return /RTX|RX [5-9]\d{3}|Arc\(?.* A7|Arc.* B[57]|Apple M\d+ (Pro|Max|Ultra)/i.test(gpu) ? 'high' : 'mid';
}

// depth: geography.depthTexture, for tides(); left out, the tide can only stand still.
export async function createSea({ renderer, scene, env, bathymetry = () => -20, depth = null, conditions = CONDITIONS.light, query }) {
  // The ground's heights once, on a 15 m grid: for the swell's solve and for the waves in shallow water.
  const A = GROUND_AREA, heights = new Float32Array(A.n * A.n), step = A.size / (A.n - 1);
  for (let j = 0, o = 0; j < A.n; j++) for (let i = 0; i < A.n; i++) heights[o++] = bathymetry(A.x0 + i * step, A.z0 + j * step);
  const ground = rasterLookup(heights, A), low = underfoot(heights, A.n), felt = rasterLookup(low, A);

  // Software rendering (tests, screenshots in the cloud) gets a small sky: painting it is most of the load time there.
  const gl = renderer.getContext(), gpuExt = gl.getExtension('WEBGL_debug_renderer_info');
  const soft = /swiftshader|llvmpipe|software/i.test(gpuExt ? gl.getParameter(gpuExt.UNMASKED_RENDERER_WEBGL) : '');
  const d = DETAIL[query?.get('water')] ?? DETAIL[machine(gpuExt ? gl.getParameter(gpuExt.UNMASKED_RENDERER_WEBGL) : '')];
  const sky = new Sky(renderer, env, { width: +(query?.get('sky') ?? 0) || (soft ? 1024 : d.sky), noise: d === DETAIL.low ? 64 : 128, clouds: query?.get('clouds') === 'map' ? null : d.clouds });
  env.sky = sky.uniforms; // for what mirrors it (scenery/close.js)
  const gpu = new SeaGpu(renderer, bathymetry, { n: d.cells });
  gpu.setGround(heights, low);
  // Solved water round the eye, on trial: made when first asked for, by ?near or solve(). ?near=512,1 for 512 cells across of 1 m.
  let near = null;
  const [across, cell] = (query?.get('near') ?? '').split(',').map(Number);
  const begin = () => (near ??= gl.getExtension('EXT_color_buffer_float') ? new NearWater(renderer, gpu, bathymetry, { n: across > 1 ? across : 1024, cell: cell || 0.5 }) : null);
  if (query?.has('near')) begin();
  const smooth = !gl.getContextAttributes().antialias, surface = new Surface(env, sky, gpu, { ...d, smooth });
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, generateMipmaps: d.fine, minFilter: d.fine ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const onto = { depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth };
  const copy = smooth ? new Pass(SHOW, { uScene: { value: target.texture }, uDepth: { value: target.depthTexture } }, onto) : new Pass(COPY, { uScene: { value: target.texture }, uDepth: { value: target.depthTexture }, uProj: { value: new THREE.Matrix4() }, uEyeY: { value: 0 }, uTide: { value: 0 }, uUp: { value: new THREE.Vector3() } }, onto);
  surface.uniforms.uScene.value = target.texture; surface.uniforms.uDepth.value = target.depthTexture;
  const streaks = new Streaks(env, surface.uniforms);
  const over = new THREE.Scene(); // drawn after the water, with its own tone mapping: spray and the like
  const dry = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }); // keeps the sea out of open boats: drawn before it, in one go with it
  const size = new THREE.Vector2(), wakes = new Wakes(renderer, gpu), s0 = {};
  let spray = null;
  const wet = new THREE.Scene(), shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; }; wet.matrixWorldAutoUpdate = false; surface.mesh.layers.enable(7);
  let masks = [], frame = 0, job = 0, owed = 0, now = 0, tides = null, solving = false; // solving: whether to go back to the solved water after the tide has run

  const sea = {
    conditions: null, waves: null, ground: bathymetry, sky, gpu, surface, over, wakes, get near() { return near; },
    // Solved water on or off; says which it is now, or null if this machine cannot.
    solve(on = !near?.on) {
      if (tides) return false; // it is solved for one height of the tide
      if (near) near.show(on); else if (on && begin()) near.setSea(heights, sea.conditions.tide.level);
      sea.waves.near = near; return near && near.on;
    },
    get ready() { return wakes.uniforms.uReady.value === 1; }, // wakes have their shape a few seconds after the start
    // Resolves when the new sea is ready; the old one carries on until then.
    async setConditions(c) {
      const id = ++job, plan = planWaves(c), [envs, stream] = await Promise.all([swell(heights, ground, plan, c.tide.level), tide(heights, c.tide)]);
      if (id !== job) return;
      if (tides) { tides.end(); tides = null; if (solving) near.show(true); }
      sea.conditions = c;
      sea.waves = makeWaves({ conditions: c, plan, field: { envs }, ground, felt, stream });
      sea.waves.near = near;
      gpu.setWaves(sea.waves, c.wind); gpu.beach.setSea(c, (x, z) => sea.waves.hs(x, z).all); spray.big?.crests.setSea(c);
      const shore = shoreField({ heights, level: c.tide.level, area: A, hs: (x, z) => sea.waves.hs(x, z).all, fine: bathymetry, coast: coastMap({ heights, level: c.tide.level, area: A }) });
      gpu.setShore(shore); near?.setSea(heights, c.tide.level);
      spray.setSea(sea.waves, c.wind, burstSites({ waves: sea.waves, wind: c.wind, heights, shore, area: A }));
      sky.set(c);
      if (sky.dome.parent !== scene) scene.add(sky.dome);
      const u = surface.uniforms, a = (c.wind.from * Math.PI) / 180;
      u.uTide.value = c.tide.level; u.uShore.value = gpu.pSurf.uniforms.uShore.value; u.uWind.value.set(-Math.sin(a), Math.cos(a)).multiplyScalar(Math.max(1, c.wind.speed) * 0.6);
      u.uSkyE.value.fromArray(sky.skyE);
      // Big waves stir up the bed, and the light no longer comes back off it: a gale's sea is dark and green. How far, by eye.
      const stirred = Math.min(1, Math.max(0, (Math.max(sea.waves.plan.swellHs ?? 0, sea.waves.plan.windHs ?? 0) - 1.5) / 3.5)); u.uAbsorb.value.set(0.30 + 0.08 * stirred, 0.060 + 0.11 * stirred, 0.046 + 0.14 * stirred);
      u.uMilk.value = Math.min(0.25, (c.wind.speed / 15) ** 3 * 0.12); // fine bubbles mixed down by a hard blow: estimated
    },
    // The same sea at another time of day: only the sun moves, and the sky with it. The tide stays where it is.
    setTime(date, time) { sea.conditions = { ...sea.conditions, date, time }; sky.set(sea.conditions, true); surface.uniforms.uSkyE.value.fromArray(sky.skyE); },
    // The tide on the move between two heights (tides.js), until the next setConditions. The weather stays as it is.
    tides({ low, high, near: first = low }) {
      if (tides) tides.end(); else solving = !!near?.on;
      job++; near?.show(false); let last = null; // job: a sea still being worked out is not wanted now
      const { width: n } = depth.texture.image, plan = sea.waves.plan, c = sea.conditions;
      return (tides = new Tides({ low, high, near: first, heights, conditions: c, plan, count: d === DETAIL.low && !soft ? 5 : 8, depth: { data: depth.texture.image.data, x0: depth.minx, z0: depth.minz, size: (n - 1) * depth.cell, n }, use(tide, from, to, mix) {
        sea.conditions = { ...sea.conditions, tide }; sea.waves.setTide(tide.level, from, to, mix); gpu.setTide(tide.level, from, to, mix);
        surface.uniforms.uTide.value = spray.level = tide.level; surface.uniforms.uShore.value = gpu.pSurf.uniforms.uShore.value;
        const s = mix > 0.5 ? to : from; if (s && s !== last) { last = s; spray.setSites(s.sites); }
      } }));
    },
    sample: (x, z, t, out) => sea.waves.sample(x, z, t, out),
    height: (x, z, t) => sea.waves.height(x, z, t), // the y of sample, for less work
    // The graphics card's work waits for render, so tools can step the game quickly without drawing.
    update(dt, t, camera) { owed += dt; now = t; gpu.advance(dt, camera.position.x, camera.position.z); wakes.update(dt); spray.update(dt, t, camera.position, wakes.boats.keys(), camera); },
    render(world, camera) {
      const { x, y, z } = camera.position, down = fromHigh(camera, env, world.fog, y - Math.max(bathymetry(x, z), sea.conditions.tide.level));
      const since = owed; sky.update(owed);
      gpu.move(now, camera.position.x, camera.position.z);
      wakes.render();
      near?.update(owed, camera.position.x, camera.position.z);
      gpu.draw(owed, wakes.target.texture);
      env.uniforms.uSurge.value = gpu.surge[gpu.flip].texture; gpu.surgeAt(env.uniforms.uSurgeAt.value);
      surface.uniforms.uDrift.value.set(gpu.drift[0], gpu.drift[1]);
      owed = 0;
      renderer.getDrawingBufferSize(size);
      if (target.width !== size.x || target.height !== size.y) { target.setSize(size.x, size.y); surface.uniforms.uRes.value.copy(size); }
      if (frame++ % 60 === 0) { masks = []; world.traverse((o) => { if (o.isMesh && /^water_?mask/i.test(o.name)) { o.layers.set(7); o.material = dry; o.renderOrder = -1; masks.push(o); } }); }
      camera.updateMatrixWorld();
      sky.meter(camera, since); sky.view(camera, size.x, size.y);
      renderer.setRenderTarget(target); renderer.render(world, camera); renderer.setRenderTarget(null); sky.done();
      if (!smooth) {
        const k = copy.uniforms, v = camera.matrixWorldInverse.elements;
        k.uProj.value.copy(camera.projectionMatrix); k.uEyeY.value = camera.position.y; k.uTide.value = surface.uniforms.uTide.value; k.uUp.value.set(v[4], v[5], v[6]);
        copy.render(renderer, null);
      }
      const auto = renderer.autoClear, shadows = renderer.shadowMap.autoUpdate, layers = camera.layers.mask, mips = target.texture.generateMipmaps;
      renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
      surface.aim(camera); surface.shade(env.shade?.lights); streaks.render(renderer, camera, size.x, size.y);
      // In a scene of their own: going through the whole world again takes long, and a look that sees no lights has three.js work out every material's program again.
      wet.children = [...masks.filter(shown), surface.mesh]; camera.layers.set(7);
      if (smooth) {
        // The water reads the picture as it was before it, which three.js has just gathered into the texture, and draws into the many-sampled one behind that.
        target.texture.generateMipmaps = false; renderer.setRenderTarget(target); renderer.render(wet, camera); renderer.setRenderTarget(null); target.texture.generateMipmaps = mips;
        copy.render(renderer, null);
      } else renderer.render(wet, camera);
      camera.layers.mask = layers;
      spray.big?.render(renderer, camera);
      renderer.render(over, camera);
      renderer.autoClear = auto; renderer.shadowMap.autoUpdate = shadows; down();
    },
    get spray() { return spray; },
    addWake(hull) { wakes.add(hull); },
    removeWake(hull) { wakes.remove(hull); }, // or stop stepping her: her wake goes after a few seconds
    splash(p) { wakes.splash(p); spray.splash(p, sea.sample(p.x, p.z, now, s0).y); },
  };
  spray = new Spray(sea, env, surface, d, bathymetry); over.add(spray.points);
  await sea.setConditions(conditions);
  return sea;
}

// The stream's solve, off the main thread; still water if the conditions name no hour of the tide.
async function tide(heights, { level, hour, range }) {
  if (hour === undefined) return null;
  const job = { heights, level, hour, range };
  try {
    return await new Promise((ok, no) => {
      const w = new Worker(new URL('./stream-worker.js', import.meta.url), { type: 'module' });
      w.onmessage = ({ data }) => { w.terminate(); ok(data); };
      w.onerror = (e) => { w.terminate(); no(e); };
      w.postMessage(job);
    });
  } catch (e) {
    console.warn('stream: worker failed, solving here', e);
    return solveStream(job).at(hour);
  }
}

// The swell's envelopes, shared between workers (one core is left for the game); on this thread if workers fail.
async function swell(heights, ground, plan, level) {
  const comps = plan.swell, n = Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 4) - 1, comps.length));
  try {
    const parts = Array.from({ length: n }, (_, i) => comps.slice(Math.floor((i * comps.length) / n), Math.floor(((i + 1) * comps.length) / n)));
    const done = await Promise.all(parts.map((part, id) => new Promise((ok, no) => {
      const w = new Worker(new URL('./field-worker.js', import.meta.url), { type: 'module' });
      w.onmessage = ({ data }) => { w.terminate(); ok(data.envs); };
      w.onerror = (e) => { w.terminate(); no(e); };
      w.postMessage({ id, ground: heights, plan: { swell: [], swellHs: plan.swellHs }, level, comps: part });
    })));
    return done.flat();
  } catch (e) {
    console.warn('swell: workers failed, solving here', e);
    return solveSwell(ground, plan, level, plan.swell, coastMap({ heights, level, area: GROUND_AREA })).envs;
  }
}
