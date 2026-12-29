// The photograph: the scene from build.js, path traced on the graphics card by three-gpu-pathtracer (WebGPU).
import * as THREE from 'three/webgpu';
import { attribute, exp, float, normalWorld, positionWorld, renderOutput, select, texture, transformNormalToView, uniform, uv, vec2, vec3, vec4 } from 'three/tsl';
import { WebGPUPathTracer } from 'three-gpu-pathtracer/webgpu';
import { sprays } from '../scenery/leaves.js';
import { FAR } from './build.js';
import { LIFT } from '../app/air.js';

// three-gpu-pathtracer 0.0.31 copies a picture into its atlas from a clone, and three.js's clone() counts as a change to the original. A picture
// read by a node material is then taken for a new one every frame, and the atlas grows until the graphics card is full. So a clone changes nothing here.
const steady = (t) => { t.clone = function () { const { version } = this.source, c = Object.getPrototypeOf(this).clone.call(this); this.source.version = version; return c; }; return t; };

export async function trace({ view, built, width, height, samples = 1500, onStage = () => {} }) {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) throw new Error('this browser offers no WebGPU');
  const most = {}; for (const k of ['maxStorageBufferBindingSize', 'maxBufferSize', 'maxStorageBuffersPerShaderStage', 'maxTextureDimension2D']) most[k] = adapter.limits[k];
  const renderer = new THREE.WebGPURenderer({ powerPreference: 'high-performance', trackTimestamp: true, requiredLimits: most }), junk = [];
  const own = (o) => { junk.push(o); return o; };
  renderer.setPixelRatio(1); renderer.setSize(width, height, false); renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the last step below does both
  await renderer.init();
  let lost = null; renderer.backend.device.lost.then((l) => { if (l.reason !== 'destroyed') lost = new Error(`the graphics card stopped: ${l.message}`); });
  renderer.backend.device.addEventListener('uncapturederror', (e) => { if (e.error instanceof GPUOutOfMemoryError) lost ??= new Error('the graphics card ran out of memory'); });

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(view.camera.fov, width / height, 0.3, FAR);
  cam.quaternion.fromArray(view.camera.turn); cam.updateMatrixWorld();
  const env = own(new THREE.DataTexture(built.sky, view.w, view.h * 2, THREE.RGBAFormat, THREE.HalfFloatType));
  Object.assign(env, { mapping: THREE.EquirectangularReflectionMapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, colorSpace: THREE.LinearSRGBColorSpace, needsUpdate: true });
  scene.environment = scene.background = env;

  // What the game's own shaders made of each point the eye sees, read by where the point falls in the picture; elsewhere, the corners' colours.
  const picture = (d, space = THREE.NoColorSpace) => steady(Object.assign(own(new THREE.DataTexture(d, view.W, view.H)), { colorSpace: space, needsUpdate: true }));
  const colour = picture(built.pictures.colour, THREE.SRGBColorSpace), facing = picture(built.pictures.facing), rest = picture(built.pictures.rest);
  const p = uniform(new THREE.Matrix4().fromArray(view.clip)).mul(vec4(positionWorld, 1)), at = p.xy.div(p.w).mul(0.5).add(0.5), far = positionWorld.length();
  const metres = (b) => b.mul(255).sub(1).div(254).mul(Math.log(FAR / 0.5)).exp().mul(0.5);
  const seen = p.w.greaterThan(0).and(at.x.greaterThan(0)).and(at.x.lessThan(1)).and(at.y.greaterThan(0)).and(at.y.lessThan(1)).and(metres(texture(rest, at).r).sub(far).abs().lessThan(far.mul(0.06)));

  const leaves = steady(own(sprays(512))); { // the leaf picture is brightness, yellowness and lean; the tracer wants colours
    const d = leaves.image.data, out = (v) => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055) + 0.5;
    for (let i = 0; i < d.length; i += 4) { const l = d[i] / 255, y = (d[i + 1] / 255) ** 2 * 0.7; for (let k = 0; k < 3; k++) d[i + k] = d[i + 3] ? out(Math.min(1, (0.35 + 2.1 * l * l) * (1 + ([1.45, 1.12, 0.62][k] - 1) * y) / 3.2)) : 137; }
    Object.assign(leaves, { colorSpace: THREE.SRGBColorSpace, generateMipmaps: false, minFilter: THREE.LinearFilter, needsUpdate: true });
  }
  // The two with nodes read the corners' colours themselves: vertexColors would multiply them in a second time.
  const both = { side: THREE.DoubleSide, vertexColors: true }, looks = {
    leaf: new THREE.MeshStandardMaterial({ ...both, map: leaves, alphaTest: 0.45, roughness: 0.6 }),
    grass: new THREE.MeshStandardMaterial({ ...both, roughness: 0.8 }),
    solid: new THREE.MeshPhysicalNodeMaterial({ side: THREE.DoubleSide, roughness: 0.85, specularIntensity: 0.5 }),
    water: new THREE.MeshPhysicalNodeMaterial({ side: THREE.DoubleSide, roughness: 0.07, ior: 1.333 }),
  };
  for (const k of ['solid', 'water']) {
    looks[k].colorNode = vec4(select(seen, texture(colour, at).rgb, attribute('color', 'vec4').rgb), 1);
    looks[k].normalNode = transformNormalToView(select(seen, texture(facing, at).rgb.mul(2).sub(1), normalWorld).normalize());
    if (k === 'solid') { const what = select(seen, texture(rest, at).b.mul(255 / 32), float(0)); looks[k].metalnessNode = what.sub(1).div(6).clamp(0, 1); looks[k].specularIntensityNode = select(what.greaterThan(0.5), float(1), float(0.5)); }
    looks[k].roughnessNode = select(seen, texture(rest, at).g, float(k === 'water' ? 0.2 : 0.85));
  }
  for (const k in looks) {
    own(looks[k]); const m = built.meshes[k]; if (!m.index.length) continue;
    const g = own(new THREE.BufferGeometry()); for (const [n, z] of [['position', 3], ['normal', 3], ['color', 3], ['uv', 2]]) g.setAttribute(n, new THREE.BufferAttribute(m[n], z));
    g.setIndex(new THREE.BufferAttribute(m.index, 1)); scene.add(new THREE.Mesh(g, looks[k]));
  }

  const pt = new WebGPUPathTracer(renderer);
  Object.assign(pt, { maxBounces: 5, maxTransparentBounces: 12, commonAttributes: ['normal'], targetFrameTime: 60, frameBudget: 60000, renderDelay: 0, fadeDuration: 0, dynamicLowRes: false, filterGlossyFactor: 0.5, clampIndirect: 6, renderToCanvas: false, maxSamples: samples });
  await pt.setScene(scene, cam);

  // The finish: the game's haze over the light, its tone curve, and a brightness of the viewer's own.
  const half = { type: THREE.HalfFloatType, depthBuffer: false }, light = own(new THREE.RenderTarget(width, height, half)), out = own(new THREE.RenderTarget(width, height, { depthBuffer: false }));
  const bright = uniform(1), look = own(new THREE.MeshBasicNodeMaterial()), quad = new THREE.QuadMesh(look), here = uv(), up = vec2(here.x, here.y.oneMinus()); // the pictures' first row is the lowest
  const far0 = texture(rest, up).r, clear = select(far0.greaterThan(0), exp(metres(far0).mul(-1.978 * view.fog)), float(1)), tan = Math.tan(view.camera.fov * Math.PI / 360);
  const way = uniform(new THREE.Matrix4().makeRotationFromQuaternion(cam.quaternion)).mul(vec4(up.x.mul(2).sub(1).mul(tan * width / height), up.y.mul(2).sub(1).mul(tan), -1, 0)).xyz.normalize();
  const air = vec4(...view.fogColor, 1).rgb.add(vec4(...view.fogGlow, 1).rgb.mul(float(0.0576).div(float(1.5776).sub(way.dot(vec4(...view.sunDir, 0).xyz).mul(1.52))).pow(1.5))); // app/air.js
  const seen = texture(light.texture, here).rgb.mul(clear).add(air.mul(clear.oneMinus())).mul(bright), opened = seen.mul(exp(seen.dot(vec3(0.2126, 0.7152, 0.0722)).mul(renderer.toneMappingExposure).div(-LIFT.over)).mul(LIFT.most).add(1)); // shade opened as in the game
  look.fragmentNode = renderOutput(vec4(opened, 1), THREE.ACESFilmicToneMapping, THREE.SRGBColorSpace);
  // Shown and saved from the same bytes, read back a few times a second: the tracer's own canvas is never put on the page.
  const shown = Object.assign(document.createElement('canvas'), { width, height }), paper = shown.getContext('2d'); let reading = false, stale = true, last = 0;
  const finish = async () => {
    reading = true; stale = false;
    try {
      pt.renderTo(light, { output: 'accumulated' }); renderer.setRenderTarget(out); quad.render(renderer); renderer.setRenderTarget(null);
      const d = await renderer.readRenderTargetPixelsAsync(out, 0, 0, width, height), row = d.length / height, flat = new Uint8ClampedArray(width * height * 4); // rows may come padded
      for (let y = 0; y < height; y++) flat.set(d.subarray(y * row, y * row + width * 4), y * width * 4);
      paper.putImageData(new ImageData(flat, width, height), 0, 0); last = performance.now();
    } finally { reading = false; }
  };

  let stopped = false, counts = { avg: 0, finished: 0 }, asking = false, waiting = 0, drawn = 0; const began = performance.now(); let first = 0, end = 0;
  const step = () => {
    if (stopped) return;
    if (lost) { onStage({ error: lost }); return; }
    requestAnimationFrame(step);
    if (counts.avg > 0 && !reading && (stale || (counts.avg !== drawn && performance.now() - last > 400))) { drawn = counts.avg; finish().catch(() => {}); }
    onStage({ compiling: pt.compiling, samples: counts.avg, done: counts.finished >= 1, seconds: ((end || performance.now()) - (first || began)) / 1000 });
    if (waiting > 1) return; // a slow card is not given more than it can finish
    if (counts.finished < 1) { pt.renderSample(); waiting++; renderer.backend.device.queue.onSubmittedWorkDone().then(() => { waiting--; }, () => {}); }
    if (!asking && !pt.compiling) { asking = true; pt.getSampleCountsAsync().then((c) => { counts = c; asking = false; if (c.avg > 0) first ||= performance.now(); if (c.finished >= 1) end ||= performance.now(); }, () => { asking = false; }); }
  };
  requestAnimationFrame(step);

  return {
    canvas: shown, get counts() { return counts; }, tracer: pt, renderer,
    set brightness(v) { bright.value = v * view.exposure; stale = true; },
    png: () => new Promise((ok) => { shown.toBlob(ok, 'image/png'); }),
    end() { stopped = true; pt.dispose(); for (const j of junk) j.dispose(); const { device } = renderer.backend; renderer.dispose(); device.destroy(); },
  };
}
