// If this device's GPU rejects a shader, say so on screen with the GPU's name and the compiler's words, so a
// screenshot is enough to find it (Andy's phone once rejected one that every desktop took).
export function problemBox(renderer) {
  const gl = renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName = gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
  const problem = (title, detail) => {
    let box = document.getElementById('problem');
    if (!box) {
      box = Object.assign(document.createElement('pre'), { id: 'problem' });
      box.addEventListener('click', () => box.remove());
      document.body.append(box);
    }
    box.textContent += `${title} (GPU: ${gpuName})\n${detail}\n\n`;
  };
  renderer.debug.onShaderError = (g, program, vs, fs) => {
    problem('A shader failed on this device', [g.getProgramInfoLog(program), g.getShaderInfoLog(vs), g.getShaderInfoLog(fs)].filter(Boolean).join('\n').slice(0, 1500));
  };
  return { gpuName, problem };
}
