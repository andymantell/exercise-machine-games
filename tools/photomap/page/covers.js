// Which photos show a building, how clearly, and which of its sides nobody has. Worked out by covers.py for each lined-up photo and kept in the page's
// store: covers/<photo> { no, eye, things: { id: [north, east, south, west, roof] } }, tenths of a pixel to the metre. `f` of a thing is the sides it has.
export const WELL = 50, FAIR = 25; // windows can be read from the first, colours and roofs from the second
const SIDES = ['north', 'east', 'south', 'west'];
const wall = (row) => Math.max(...row.slice(0, 4));
const list = (words) => (words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : words[0] || '');

// By building: its photos, the clearest first. A photo lined up again since has to be worked out again, so it is left out until then.
export function gather(covers, photos) {
  const by = new Map();
  for (const [photo, c] of covers) {
    const eye = photos.get(photo)?.view?.eye;
    if (!eye || eye.some((v, i) => Math.abs(v - c.eye[i]) > 0.01)) continue;
    for (const [id, row] of Object.entries(c.things)) (by.get(id) || by.set(id, []).get(id)).push({ photo, row });
  }
  for (const all of by.values()) all.sort((a, b) => wall(b.row) - wall(a.row) || b.row[4] - a.row[4]);
  return by;
}
// 'clear': a wall clear enough for its windows. 'part': colours or roof only. '': nothing of use.
export const reach = (all) => (!all?.length ? '' : wall(all[0].row) >= WELL ? 'clear' : all.some((c) => Math.max(...c.row) >= FAIR) ? 'part' : '');
export function sidesOf(t, all = []) {
  const best = SIDES.map((_, i) => Math.max(0, ...all.map((c) => c.row[i]))), own = SIDES.map((_, i) => i).filter((i) => (t.f ?? 15) >> i & 1), pick = (test) => own.filter((i) => test(best[i])).map((i) => SIDES[i]);
  return { clear: pick((b) => b >= WELL), fair: pick((b) => b >= FAIR && b < WELL), none: pick((b) => b < FAIR) };
}
export function words(t, all, name) {
  const { clear, fair, none } = sidesOf(t, all), out = [], many = (l) => `${list(l)} side${l.length > 1 ? 's' : ''}`, in_ = (least, most) => all.filter((c) => wall(c.row) >= least && wall(c.row) < most).slice(0, 4).map((c) => name(c.photo));
  if (clear.length) out.push(`Clear in ${list(in_(WELL, Infinity))}: the ${many(clear)}.`);
  if (fair.length) out.push(`Colours and shape only: the ${many(fair)}${clear.length ? '' : `, in ${list(in_(FAIR, WELL))}`}.`);
  if (!clear.length && !fair.length && all?.length) out.push(`Only its roof, or a far view, in ${list(all.slice(0, 4).map((c) => name(c.photo)))}.`);
  if (none.length && (clear.length || fair.length)) out.push(`No photo shows the ${many(none)}.`);
  return out;
}
export const tally = (c) => { const rows = Object.values(c?.things || {}); return { all: rows.filter((r) => Math.max(...r) >= FAIR).length, clear: rows.filter((r) => wall(r) >= WELL).length }; };
