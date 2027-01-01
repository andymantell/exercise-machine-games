// The words on signs (tools/scenery/lettering.py makes their shapes from open typefaces, each picked to match its sign's photograph).
import { LOOK } from '../parts.js';
import LETTERS from '../made/letters.gen.js';

// The sign called `name`, centred on `mid` along a wall's frame, standing at o, its foot at y, its capitals `high` tall and the whole `wide` across
// (as the typeface has it if not given); lean: how far out it comes for each metre up, on a board that leans. Nothing is drawn far off, where it could not be read.
export function lettering(m, f, name, { mid, o, y, high, wide, look = LOOK.white, lean = 0 }) {
  if (m.level < 2) return;
  const [w, t] = LETTERS[name], sy = high / 1000, sx = wide ? wide / w : sy, u = mid - (w * sx) / 2;
  for (let i = 0; i < t.length; i += 6) m.flat(f, [0, 2, 4].map((k) => [u + t[i + k] * sx, o + t[i + k + 1] * sy * lean, y + t[i + k + 1] * sy]), [0, 1, -lean], look);
}
