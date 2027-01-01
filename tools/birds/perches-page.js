// Runs in the game's page (perches.cjs): a map of the height of everything drawn round a place, seen from straight above, and the spots on it where a bird could stand.
import * as THREE from 'three';

const SIDE = 2048;
let kit = null;
function tools() {
  if (kit) return kit;
  const target = new THREE.WebGLRenderTarget(SIDE, SIDE, { depthTexture: new THREE.DepthTexture(SIDE, SIDE, THREE.FloatType) }), out = new THREE.WebGLRenderTarget(SIDE, SIDE, { type: THREE.FloatType });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { d: { value: target.depthTexture } }, vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }', fragmentShader: 'varying vec2 v; uniform sampler2D d; void main() { gl_FragColor = vec4( texture2D( d, v ).r ); }' })), stage = new THREE.Scene(); quad.frustumCulled = false; stage.add(quad);
  return (kit = { target, out, stage });
}
const TOP = 90, LOW = -6; // m
export async function heights(x, z, half) {
  const g = window.__game, { ctx } = g, { renderer: r, scene, camera: c } = ctx, { target, out, stage } = tools(), draw = g.sea.render; g.sea.render = () => {};
  c.position.set(x, Math.max(30, g.geography.heightAt(x, z) + 30), z); c.rotation.set(-1.5, 0, 0, 'YXZ'); g.fly.on = false; c.updateMatrixWorld();
  const look = () => { g.geography.update(c, 0.03, g.sea, g.time); g.scenery.update(c, 0.03, g.sea, g.time); };
  await g.geography.settle(c.position, 60); look(); await g.scenery.settle(c); look(); await g.geography.settle(c.position, 60); look();
  const hide = [...scene.children.filter((o) => !o.isLight && o !== g.scenery.group && o !== g.geography.group), ...g.scenery.group.children.filter((o) => /plants|grass|bracken|moored|lifeboat|lamps|kayak|water|birds/i.test(o.name))].filter((o) => o.visible); hide.forEach((o) => { o.visible = false; });
  const eye = new THREE.OrthographicCamera(-half, half, half, -half, 0, TOP - LOW); eye.position.set(x, TOP, z); eye.up.set(0, 0, -1); eye.lookAt(x, 0, z); eye.updateMatrixWorld(); const auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
  const quiet = new Set(); scene.traverse((o) => { for (const k of [o.material].flat()) if (k?.colorWrite) { k.colorWrite = false; quiet.add(k); } }); // only depth is wanted, and that is quick
  r.setRenderTarget(target); r.render(scene, eye); quiet.forEach((k) => { k.colorWrite = true; }); r.setRenderTarget(out); r.render(stage, eye); const px = new Float32Array(SIDE * SIDE * 4); r.readRenderTargetPixels(out, 0, 0, SIDE, SIDE, px); r.setRenderTarget(null); r.shadowMap.autoUpdate = auto; hide.forEach((o) => { o.visible = true; }); g.sea.render = draw;
  const h = new Float32Array(SIDE * SIDE); for (let i = 0; i < h.length; i++) h[i] = px[i * 4] >= 1 ? -99 : TOP - px[i * 4] * (TOP - LOW); return h; // rows go from south to north
}
const rand = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
// The best spots within `half` of x, z: tops of things, level enough for two feet, and apart from one another. kind: rocks, roof or quay. Each is [x, z, y, flat], flat 1 where a bird could walk about.
export async function perches([x, z, half], { kind, most, reach = half, names = false }) {
  const h = await heights(x, z, half), m = (half * 2) / SIDE, n = (d) => Math.max(1, Math.round(d / m)), at = (i, j) => (i < 0 || j < 0 || i >= SIDE || j >= SIDE ? -99 : h[j * SIDE + i]), found = [], a = n(0.16), b = n(0.9), far = n(3);
  if (names) console.log(window.__game.scenery.group.children.map((o) => `${o.name || o.type}`).join());
  const step = n(kind === 'quay' ? 0.3 : 0.4), least = kind === 'rocks' ? 0.3 : kind === 'quay' ? 2 : 5;
  for (let j = far; j < SIDE - far; j += step) for (let i = far; i < SIDE - far; i += step) {
    let y = at(i, j); if (y < least) continue; const X = x + (i + 0.5) * m - half, Z = z - (j + 0.5) * m + half; if (Math.hypot(X - x, Z - z) > reach) continue;
    let lo = y, hi = y; for (const [u, v] of [[a, 0], [-a, 0], [0, a], [0, -a]]) { const q = at(i + u, j + v); lo = Math.min(lo, q); hi = Math.max(hi, q); } if (hi - lo > (kind === 'rocks' ? 0.14 : 0.16)) continue;
    let round = 0, wide = 0, lw = 99, hw = -99; for (let k = 0; k < 8; k++) { const c = Math.cos(k * 0.785), s = Math.sin(k * 0.785), q = at(i + Math.round(c * b), j + Math.round(s * b)), w = at(i + Math.round(c * far), j + Math.round(s * far)); round += Math.min(3, y - q) / 8; wide += Math.min(4, y - w) / 8; lw = Math.min(lw, q); hw = Math.max(hw, q); }
    const flat = hw - lw < 0.22 && hw - y < 0.1 ? 1 : 0; if (hw - y > 1.2) continue; // no corners under walls
    const score = (kind === 'quay' ? (flat ? 0.55 : Math.min(1.1, round * 1.4)) : round * 1.2 + wide * 0.5) + 0.6 * rand(i * 1.3 + j * 7.7); found.push([X, Z, y, flat, score]);
  }
  found.sort((p, q) => q[4] - p[4]); const out = [], gap = kind === 'quay' ? 1.1 : kind === 'roof' ? 2.2 : 1.3; for (const p of found) { if (out.length >= most) break; if (out.every((o) => Math.hypot(o[0] - p[0], o[1] - p[1]) > gap)) out.push(p); }
  return { spots: out.map(([X, Z, y, flat]) => [Math.round(X * 20) / 20, Math.round(Z * 20) / 20, Math.round(y * 100) / 100, flat]), found: found.length };
}
