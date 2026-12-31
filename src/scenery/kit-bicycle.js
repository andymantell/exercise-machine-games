// A bicycle or a tandem to lean on a wall or stand at a kerb, tube by tube: wheels with spokes, frame, mudguards, chain, saddles, bars and pedals (P192). All sizes are metres; no three.js.
import { PAINTS, block } from './kit.js';
import { lin } from './looks.js';

const TYRE = { ...PAINTS.black, color: lin(0x1c1c1d) }, STEEL = { ...PAINTS.grey, color: lin(0xb4b7ba) }, SEAT = { ...PAINTS.black, color: lin(0x232021) };

// u: the middle of its length, o and y: where its wheels stand. way: 1 heads along +u, -1 back. lean: how far its top tips towards the wall, as a slope. paint: the frame's look. tandem: two riders;
// low: a frame to step through; rack, basket: over the back wheel or on the bars; turn: how far the front wheel is turned, radians.
export function bicycle(m, f, u, o, y, { way = 1, lean = 0.12, paint = PAINTS.blue, tandem = false, low = false, rack = false, basket = null, turn = 0.25 } = {}) {
  if (m.level < 2) return;
  const near = m.level > 2, R = 0.335, half = tandem ? 0.86 : 0.53, sides = near ? 7 : 4;
  const at = ([s, h, d = 0]) => f.at(u + way * s, o - lean * h + d, y + h), bar = (a, b, r, look, n = sides) => m.mesh.bar(at(a), at(b), r, look, n);
  const front = [half, R], back = [-half, R], bend = (p) => { const s = p[0] - half; return [half + s * Math.cos(turn), p[1], (p[2] ?? 0) + s * Math.sin(turn)]; };
  for (const [c, to] of [[back, (p) => p], [front, bend]]) { // a wheel: tyre, rim, hub and spokes
    const N = near ? 24 : 12, p = (i, r, d = 0) => { const t = (i / N) * Math.PI * 2; return to([c[0] + Math.cos(t) * r, c[1] + Math.sin(t) * r, d]); };
    for (let i = 0; i < N; i++) { bar(p(i, R - 0.02), p(i + 1, R - 0.02), 0.02, TYRE, near ? 6 : 4); if (near) bar(p(i, R - 0.047), p(i + 1, R - 0.047), 0.009, STEEL, 4); }
    bar(to([...c, -0.045]), to([...c, 0.045]), 0.022, STEEL); if (near) for (let i = 0; i < N; i++) bar(to([c[0], c[1], i % 2 ? 0.026 : -0.026]), p(i, R - 0.05), 0.0014, STEEL, 3);
    if (near) for (let i = 1; i < 10; i++) bar(p(i, R + 0.018), p(i + 1, R + 0.018), 0.012, paint, 4); // the mudguard
  }
  const crank = (s) => [s, 0.28], seats = tandem ? [-0.42, 0.24] : [-0.1], cranks = tandem ? [-0.36, 0.32] : [0], head = [half - 0.2, 0.82], neck = [half - 0.15, 0.62], tube = 0.017;
  for (const d of [-0.05, 0.05]) { bar(bend([front[0], front[1], d]), [neck[0], neck[1], d * 0.6], 0.011, paint); bar([back[0], back[1], d], [cranks[0], 0.28, d * 0.6], 0.009, paint); bar([back[0], back[1], d], [seats[0], 0.72, d * 0.3], 0.008, paint); }
  bar(neck, head, 0.021, paint); seats.forEach((s, i) => { bar(crank(cranks[i]), [s, 0.8], tube, paint); bar([s, 0.8], [s - 0.03, 0.93], 0.012, STEEL); block(m, f, u + way * (s - 0.03) - 0.12, u + way * (s - 0.03) + 0.12, o - lean * 0.95 - 0.065, o - lean * 0.95 + 0.065, y + 0.93, y + 0.985, SEAT, { c: 0.025, back: true }); });
  if (low) { bar(neck, crank(0), 0.022, paint); bar([head[0], 0.76], [-0.03, 0.44], tube, paint); } else if (tandem) { bar(head, [seats[0], 0.7], tube, paint); bar(neck, crank(cranks[1]), 0.02, paint); bar(crank(cranks[0]), crank(cranks[1]), 0.021, paint); bar([seats[1], 0.74], crank(cranks[0]), tube, paint); bar([seats[1] - 0.03, 0.86], [seats[1] - 0.2, 0.98], 0.011, STEEL); bar([seats[1] - 0.2, 0.98, -0.25], [seats[1] - 0.2, 0.98, 0.25], 0.011, STEEL); } else { bar(head, [seats[0], 0.76], tube, paint); bar(neck, crank(0), 0.02, paint); }
  const grip = [head[0] - 0.02, 0.98], w = 0.27; bar(head, grip, 0.012, STEEL); bar([grip[0], grip[1], -w], [grip[0], grip[1], w], 0.011, STEEL); for (const d of [-w, w]) { bar([grip[0], grip[1], d], [grip[0] - 0.12, grip[1] - 0.01, d], 0.015, SEAT); if (near) bar([grip[0] + 0.03, grip[1] - 0.01, d * 0.8], [grip[0] - 0.06, grip[1] - 0.045, d], 0.005, STEEL, 3); }
  for (const c of cranks) { bar([c, 0.28, 0.045], [c + 0.0001, 0.28, 0.055], 0.09, STEEL, near ? 16 : 8); for (const [h, d] of [[-0.17, 0.07], [0.17, -0.07]]) { bar([c, 0.28, d], [c + 0.03, 0.28 + h, d], 0.009, STEEL); block(m, f, u + way * (c + 0.03) - 0.045, u + way * (c + 0.03) + 0.045, o + d + (d > 0 ? 0 : -0.09), o + d + (d > 0 ? 0.09 : 0), y + 0.27 + h, y + 0.29 + h, SEAT, { back: true }); } }
  if (near) for (const h of [0.085, -0.04]) bar([cranks[0], 0.28 + h * 0.95, 0.05], [back[0], R + h * 0.5, 0.05], 0.004, SEAT, 3);
  if (near && low) for (const [a, b] of [[[-0.02, 0.24, 0.03], [-0.1, 0.01, 0.16]]]) bar(a, b, 0.008, STEEL, 4); // its stand
  const wire = (s0, s1, h0, h1, wide, look) => { for (const h of [h0, (h0 + h1) / 2, h1]) for (const [a, b] of [[[s0, h, -wide], [s1, h, -wide]], [[s1, h, -wide], [s1, h, wide]], [[s1, h, wide], [s0, h, wide]], [[s0, h, wide], [s0, h, -wide]]]) bar(a, b, 0.004, look, 3); if (near) for (let i = 0; i <= 6; i++) for (const d of [-wide, wide]) { const s = s0 + ((s1 - s0) * i) / 6; bar([s, h0, d], [s, h1, d], 0.0025, look, 3); } };
  if (rack || basket === 'back') { bar([-half - 0.15, 0.73, -0.06], [seats[0] - 0.05, 0.73, -0.06], 0.006, STEEL, 4); bar([-half - 0.15, 0.73, 0.06], [seats[0] - 0.05, 0.73, 0.06], 0.006, STEEL, 4); for (const d of [-0.06, 0.06]) bar([-half, R, d], [-half - 0.08, 0.73, d], 0.005, STEEL, 4); }
  if (basket === 'back') wire(-half - 0.2, -half + 0.2, 0.75, 0.97, 0.15, STEEL); if (basket === 'front') wire(head[0] + 0.04, head[0] + 0.32, 0.78, 1.0, 0.17, STEEL);
}
