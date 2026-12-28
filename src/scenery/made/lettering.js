// Painted letters for the few signs that can be read from the water: capitals on a grid of 5 by 7, each row's runs laid as flat strips.
import { LOOK } from '../parts.js';

const SHAPES = {
  A: '01110100011000111111100011000110001', B: '11110100011000111110100011000111110', C: '01111100001000010000100001000001111', D: '11110100011000110001100011000111110', E: '11111100001000011110100001000011111',
  H: '10001100011000111111100011000110001', I: '01110001000010000100001000010001110', L: '10000100001000010000100001000011111', M: '10001110111010110101100011000110001', N: '10001110011010110011100011000110001',
  O: '01110100011000110001100011000101110', R: '11110100011000111110101001001010001', S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100', U: '10001100011000110001100011000101110', '&': '01100100101010001000101011001001101',
};

// `text` centred on `mid` along a wall's frame, standing at o, its foot at y and `high` tall. Nothing is drawn far off, where it could not be read.
export function lettering(m, f, text, { mid, o, y, high, look = LOOK.white }) {
  if (m.level < 2) return;
  const p = high / 7, step = p * 6.2, from = mid - (text.length * step) / 2;
  [...text].forEach((c, i) => {
    const g = SHAPES[c]; if (!g) return;
    for (let r = 0; r < 7; r++) for (let k = 0; k < 5; k++) if (g[r * 5 + k] === '1' && (k === 0 || g[r * 5 + k - 1] !== '1')) {
      let e = k; while (e < 5 && g[r * 5 + e] === '1') e++;
      const a = from + i * step + k * p, b = from + i * step + e * p, t = y + high - r * p;
      m.flat(f, [[a, o, t - p], [b, o, t - p], [b, o, t], [a, o, t]], [0, 1, 0], look);
    }
  });
}
