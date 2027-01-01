// In the game's page, for surface.cjs: how high what is drawn of the rocks and the ground stands at a place, looked at from straight above. Float32, `n` numbers each way, north-west corner first.
import * as THREE from 'three';
export async function surface(g, x, z, r, n) {
  const { renderer, camera, scene } = g.ctx, { scenery, geography } = g; window.__eye = [x, 45, z]; window.__look = [x, 0, z - 1]; g.frame(); await geography.settle(new THREE.Vector3(x, 45, z), 60); g.frame(); await scenery.settle(camera); g.frame(); g.frame();
  const eye = new THREE.OrthographicCamera(-r, r, r, -r, 1, 120), target = new THREE.WebGLRenderTarget(n, n, { depthTexture: new THREE.DepthTexture(n, n, THREE.UnsignedIntType) }), out = new THREE.WebGLRenderTarget(n, n, { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  eye.position.set(x, 90, z); eye.up.set(0, 0, -1); eye.lookAt(x, 0, z); eye.updateMatrixWorld(); const hid = [], hide = (o) => { if (o.visible) { o.visible = false; hid.push(o); } };
  for (const o of scene.children) if (o.isGroup && o !== scenery.group && o !== geography.group) hide(o); else if (o.isMesh) hide(o);
  for (const o of scenery.group.children) if (o.name !== 'rocks' && o.name !== 'slabs') hide(o); for (const o of geography.group.children) if (o.name !== 'land') hide(o);
  scenery.group.traverse((o) => { if (o.isMesh && (o.name === 'weed' || o.name === 'beds')) hide(o); });
  const shade = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, eye);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { d: { value: target.depthTexture } }, vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'uniform highp sampler2D d; varying vec2 v; void main() { gl_FragColor = vec4(90.0 - 1.0 - 119.0 * texture2D(d, v).r, 0.0, 0.0, 1.0); }', depthTest: false })), two = new THREE.Scene(); two.add(quad); quad.frustumCulled = false;
  renderer.setRenderTarget(out); renderer.render(two, eye); const px = new Float32Array(n * n * 4); renderer.readRenderTargetPixels(out, 0, 0, n, n, px); renderer.setRenderTarget(null); renderer.shadowMap.enabled = shade; hid.forEach((o) => { o.visible = true; });
  const h = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) h[j * n + i] = px[((n - 1 - j) * n + i) * 4]; target.dispose(); out.dispose(); return h;
}
