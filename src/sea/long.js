// Which waves the solved water near the eye carries (near.js): all those longer than about 60 m, none under 40 m. By their
// wavenumber, the same for the graphics card and the processor.
export const LONG_GLSL = 'float longWave(float k) { return 1.0 - smoothstep(0.10, 0.16, k); }';
export const longWave = (k) => { const t = Math.min(1, Math.max(0, (k - 0.10) / 0.06)); return 1 - t * t * (3 - 2 * t); };
