// Marks on a photo, { x, y } for a point or { x, y, w, h } for a box, in fractions of the photo's width and height from the top left:
// where each falls in the 3D view of a lined-up photo, and how much round it to show.

// Where a point of the photo is in the 3D pane, in fractions of the pane. rect: where the photo lies on it. tilt: how far the camera leaned, in degrees.
export function twinOf([px, py], [l, t, r, b], [W, H], tilt = 0) {
  const a = -tilt * Math.PI / 180, x = (px - 0.5) * (r - l) * W, y = (py - 0.5) * (b - t) * H;
  return [0.5 + (x * Math.cos(a) - y * Math.sin(a)) / W, 0.5 + (x * Math.sin(a) + y * Math.cos(a)) / H];
}

// The part of the photo to show with a comment, 4 by 3, in its pixels: the mark and something round it, inside the photo where it fits.
export function crop(m, p) {
  const w = Math.min(Math.max(p.w * 0.22, (m.w || 0) * p.w * 1.5, (m.h || 0) * p.h * 2), Math.max(p.w, p.h * 4 / 3)), h = w * 0.75;
  const put = (mid, size, all) => (size >= all ? (all - size) / 2 : Math.min(all - size, Math.max(0, mid - size / 2)));
  return { x: put((m.x + (m.w || 0) / 2) * p.w, w, p.w), y: put((m.y + (m.h || 0) / 2) * p.h, h, p.h), w, h };
}

// Sets a canvas that is in the photo's pixels to draw a still of the 3D pane about its middle, level with the photo. scale: the still's pixels to one of the photo's.
export function turnBack(ctx, p, scale) { ctx.translate(p.w / 2, p.h / 2); ctx.rotate((p.view?.tilt || 0) * Math.PI / 180); ctx.scale(1 / scale, 1 / scale); }

// How large to show the photo in a pane so that a mark can be seen: no smaller than all of it, and no larger than three times that.
export function wantK(m, p, [W, H]) {
  const fit = Math.min(W / p.w, H / p.h), k = m.w ? Math.min(W * 0.5 / (m.w * p.w), H * 0.5 / (m.h * p.h)) : fit * 2;
  return Math.min(fit * 3, Math.max(fit, k));
}

// An arrow from one point of the screen to another, as two SVG paths: its line, and its head with the tip on the second point. The line stops inside the head, so that the tip stays sharp.
export function arrow([x, y], [u, v], size = 11) {
  const far = Math.hypot(u - x, v - y) || 1, s = Math.min(size, far), c = (u - x) / far, d = (v - y) / far, at = (back, across) => `${(u - c * back - d * across).toFixed(1)},${(v - d * back + c * across).toFixed(1)}`;
  return [`M${x.toFixed(1)},${y.toFixed(1)}L${at(s * 0.7, 0)}`, `M${at(0, 0)}L${at(s, s * 0.45)}L${at(s, -s * 0.45)}Z`];
}
