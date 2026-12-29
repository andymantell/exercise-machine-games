// Custom intervals: sessions the rower builds. Like the PM5's own interval workouts (fixed time, fixed distance,
// or variable: https://www.concept2.com/service/monitors/pm5/how-to-use/understanding-workout-types), a custom
// session is a list of rows, each "reps x work (a time or a distance) at an effort, then rest". Rows run in order;
// there is no rest after the session's last piece. They are kept in this browser's localStorage, shared by the
// riders, and a rider only sees the ones their age allows.
//
// The limits below are chosen, not sourced: enough room for any session in Concept2's lists, not so much that a
// typo builds a six-hour session.
import { EFFORTS, YOUNG_UNDER, isYoung } from './sessions.js';

const STORE = 'white-water.custom';
export const LIMITS = {
  rows: 8, reps: 30, blocks: 60,
  time: [10, 3600], dist: [100, 10000], rest: [0, 600],
  youngMinutes: 30, // under 14: steady rows up to 30 minutes in all (sessions.js, British Rowing level 1)
};
export const YOUNG_EFFORTS = ['easy', 'steady'];

const num = (v, d) => (Number.isFinite(+v) && v !== '' && v != null ? +v : d);
const clamp = (v, [lo, hi]) => Math.max(lo, Math.min(hi, v));

// "4", "4:30", "0:40", "90s" -> seconds; minutes when bare. null when unreadable.
export function parseTime(t) {
  t = String(t ?? '').trim().toLowerCase();
  let m;
  if ((m = t.match(/^(\d+):([0-5]?\d)$/))) return +m[1] * 60 + +m[2];
  if ((m = t.match(/^(\d+(?:\.\d+)?)\s*s(ec)?$/))) return Math.round(+m[1]);
  if ((m = t.match(/^(\d+(?:\.\d+)?)\s*(m(in)?)?$/))) return Math.round(+m[1] * 60);
  return null;
}
export const showTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function cleanRow(r = {}) {
  const by = r.by === 'dist' ? 'dist' : 'time';
  return {
    reps: Math.round(clamp(num(r.reps, 4), [1, LIMITS.reps])),
    by,
    amount: Math.round(clamp(num(r.amount, by === 'dist' ? 500 : 240), LIMITS[by])),
    effort: EFFORTS[r.effort] ? r.effort : 'hard',
    rest: Math.round(clamp(num(r.rest, 60), LIMITS.rest)),
  };
}

export function cleanCustom(c = {}) {
  const rows = (Array.isArray(c.rows) && c.rows.length ? c.rows : [{}]).slice(0, LIMITS.rows).map(cleanRow);
  return { id: c.id || `custom-${Math.random().toString(36).slice(2, 10)}`, rows };
}

// A custom session as a word for a web address, 'own:4x240s.hard.120_1x500m.easy.0', and its rows back again, or null.
export const customWord = (c) => `own:${c.rows.map((r) => `${r.reps}x${r.amount}${r.by === 'dist' ? 'm' : 's'}.${r.effort}.${r.rest}`).join('_')}`;
export function customFrom(word) {
  if (!word?.startsWith('own:')) return null;
  const rows = word.slice(4).split('_').map((p) => /^(\d+)x(\d+)([ms])\.(\w+)\.(\d+)$/.exec(p)).filter(Boolean);
  return rows.length ? rows.map(([, reps, amount, by, effort, rest]) => ({ reps: +reps, amount: +amount, by: by === 'm' ? 'dist' : 'time', effort, rest: +rest })) : null;
}

const amountText = (r) => (r.by === 'dist' ? `${r.amount} m` : r.amount % 60 ? `${showTime(r.amount)}` : `${r.amount / 60} min`);
const rowText = (r) => `${r.reps > 1 ? `${r.reps} × ` : ''}${amountText(r)} ${EFFORTS[r.effort].name}`;

export function customName(c) {
  return c.rows.map(rowText).join(', ');
}

// The blocks, in the engine's form (sessions.js). Rest is easy rowing, as in the ready-made sessions.
export function customBlocks(c) {
  const out = [];
  const all = c.rows.reduce((n, r) => n + r.reps, 0);
  let k = 0;
  for (const r of c.rows) {
    for (let i = 0; i < r.reps; i++) {
      k++;
      out.push({ kind: 'work', [r.by]: r.amount, effort: r.effort, label: `${amountText(r)} ${k}/${all}` });
      if (k < all && r.rest > 0) out.push({ kind: 'rest', time: r.rest, effort: null, label: 'Rest' });
    }
  }
  return out;
}

// Why this session cannot be rowed by a rider of this age, or null. Young riders: easy or steady only, timed
// pieces only (a distance has no fixed length of time), and at most LIMITS.youngMinutes in all.
export function customProblem(c, age) {
  const blocks = customBlocks(c);
  if (blocks.length > LIMITS.blocks) return `Too many pieces (${blocks.length}); at most ${LIMITS.blocks}.`;
  if (!isYoung(age)) return null;
  if (c.rows.some((r) => !YOUNG_EFFORTS.includes(r.effort))) return 'Under 14: easy or steady pieces only.';
  if (c.rows.some((r) => r.by === 'dist')) return 'Under 14: timed pieces only.';
  const secs = blocks.reduce((t, b) => t + (b.time ?? 0), 0);
  if (secs > LIMITS.youngMinutes * 60) return `Under 14: ${LIMITS.youngMinutes} minutes in all at most (this is ${Math.ceil(secs / 60)}).`;
  return null;
}

// A custom as a menu session.
export function customSession(c) {
  const blocks = customBlocks(c);
  const secs = blocks.reduce((t, b) => t + (b.time ?? 0), 0);
  const metres = blocks.reduce((t, b) => t + (b.dist ?? 0), 0);
  const total = [secs ? `${Math.round(secs / 60)} min` : '', metres ? `${metres.toLocaleString()} m` : ''].filter(Boolean).join(' + ');
  return {
    id: c.id, group: 'Custom', name: customName(c), custom: c, blocks,
    blurb: `${customName(c)}${c.rows.some((r) => r.rest) ? ', with rest between' : ''}. ${total} in all.`,
    young: customProblem(c, YOUNG_UNDER - 1) == null,
  };
}

export function loadCustoms(storage = globalThis.localStorage) {
  let d = [];
  try { d = JSON.parse(storage?.getItem(STORE) || '[]'); } catch { d = []; }
  return (Array.isArray(d) ? d : []).map(cleanCustom);
}

export function saveCustoms(list, storage = globalThis.localStorage) {
  try { storage?.setItem(STORE, JSON.stringify(list)); } catch { /* private mode */ }
}
