// When a sea light shows. The chart's shorthand, 'Q(6)+LFl 15s', becomes a period and the flashes in it.
// The rhythm (groups, periods, quick or very quick) is the chart's. How long each flash lasts is only known for
// Round Island, so the rest use common lengths.
const RHYTHM = /^(VQ|Q|Fl|Oc|F)(?:\((\d)\))?(\+LFl)?(?: ([\d.]+)s)?$/;

export function rhythm(text, flash) {
  const m = RHYTHM.exec(text);
  if (!m) throw new Error(`Not a light: ${text}`);
  const [, kind, group, long, seconds] = m, n = +(group ?? 1);
  if (kind === 'F') return { period: 1, flashes: [[0, 1]] };
  const every = kind === 'VQ' ? 0.5 : kind === 'Q' ? 1 : Math.min(2.5, +seconds / (n + 1.5)), period = +(seconds ?? every);
  if (kind === 'Oc') return { period, flashes: [[0, period - 2]] }; // dark for less than it is lit
  const on = flash ?? (kind === 'VQ' ? 0.2 : kind === 'Q' ? 0.3 : 0.5);
  const flashes = Array.from({ length: n }, (_, i) => [i * every, on]);
  if (long) flashes.push([n * every, 2]);
  return { period, flashes };
}

// 0 or 1, with a short fade: lamps do not switch in a frame.
export function shine({ period, flashes }, t) {
  if (period === 1 && flashes[0][1] === 1) return 1;
  const p = ((t % period) + period) % period;
  let s = 0;
  for (const [at, on] of flashes) s = Math.max(s, Math.min(1, Math.max(0, Math.min(p - at, at + on - p)) / 0.05));
  return s;
}
