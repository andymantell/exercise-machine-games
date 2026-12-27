// One full-screen shader pass into a target (or the canvas), three's way.
import * as THREE from 'three';

const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const tri = new THREE.BufferGeometry();
tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));

export class Pass {
  constructor(fragmentShader, uniforms, extra = {}) {
    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms,
      vertexShader: 'out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; precision highp sampler2DArray;\n${fragmentShader}`,
      ...extra,
    });
    this.scene = new THREE.Scene();
    const mesh = new THREE.Mesh(tri, this.material);
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }
  get uniforms() { return this.material.uniforms; }
  render(renderer, target, layer = 0) {
    const old = renderer.getRenderTarget(), auto = renderer.autoClear, sh = renderer.shadowMap.autoUpdate;
    renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(target, layer);
    renderer.render(this.scene, camera);
    renderer.setRenderTarget(old);
    renderer.autoClear = auto; renderer.shadowMap.autoUpdate = sh;
  }
}
