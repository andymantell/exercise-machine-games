// The session menu (on the intro card), the panel for the block being rowed, and the summary at the end.
import { EFFORTS, INTENSITY, YOUNG_UNDER, isYoung, sessionsFor } from './sessions.js';
import { cleanRider } from './riders.js';
import { LIMITS, YOUNG_EFFORTS, cleanCustom, cleanRow, customProblem, customFrom, customSession, customWord, loadCustoms, parseTime, saveCustoms, showTime } from './custom.js';

const fmtTime = (s) => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`;
};
const fmtPace = (s) => (s == null ? '–' : fmtTime(s));
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export { fmtTime };

const STORE = 'white-water.session';

// Builds the menu into `el`: who is rowing, then the session. Returns { choice() } giving
// { session, warmup, rider, young }, and saves the riders. riders: from loadRiders(); save(riders) keeps them.
// startable(ok): told whether the session picked can be rowed (a custom one may break the rider's limits).
// given: { session, warmup } from the address, in place of what was picked last.
export function sessionMenu(el, riders, save, startable = () => {}, given = null) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { saved = {}; }
  let rider = riders.list.find((r) => r.id === riders.last) ?? riders.list[0];
  let picked = null;
  const customs = loadCustoms();
  if (given) {
    saved = { ...saved, id: given.session, warmup: given.warmup };
    const rows = customFrom(given.session);
    if (rows) { let c = customs.find((x) => customWord(x) === given.session); if (!c) customs.push(c = cleanCustom({ rows })); saved.id = c.id; }
  }
  el.innerHTML = `<h2>Who's rowing</h2><div class="chips riders"></div>
    <div class="opts rider">
      <label>Name <input type="text" id="opt-name" maxlength="24"></label>
      <label>Age <input type="number" id="opt-age" min="0" max="120" placeholder="adult"></label>
      <label>Steady watts <input type="number" id="opt-watts" min="20" max="600" step="5"></label>
      <label>Intensity <input type="range" id="opt-int" min="${INTENSITY.min}" max="${INTENSITY.max}" step="${INTENSITY.step}"> <b id="opt-int-v"></b></label>
    </div>
    <p class="hint"></p>
    <div class="sessions"></div>
    <p class="blurb"></p>
    <div class="custom-edit" hidden></div>
    <div class="opts">
      <label><input type="checkbox" id="opt-warm"> 5 min warm-up and cool-down</label>
      <label><input type="checkbox" id="opt-voice"> Cox speaks</label>
    </div>`;
  const $ = (q) => el.querySelector(q);
  const name = $('#opt-name'), age = $('#opt-age'), watts = $('#opt-watts'), int = $('#opt-int'), intV = $('#opt-int-v');
  const edit = $('.custom-edit');
  const warm = $('#opt-warm'), voice = $('#opt-voice'), blurb = $('.blurb'), hint = $('.hint'), sess = $('.sessions'), chips = $('.riders');
  warm.checked = saved.warmup ?? true;
  voice.checked = saved.voice ?? true;

  const drawRiders = () => {
    chips.innerHTML = riders.list.map((r) => `<button type="button" data-rider="${r.id}" aria-pressed="${r.id === rider.id}">${esc(r.name)}</button>`).join('') +
      '<button type="button" data-rider="+">+ Add</button>' +
      (riders.list.length > 1 ? '<button type="button" data-rider="-" class="del">Remove</button>' : '');
  };
  // The sessions this rider can pick: the ready-made ones, then the customs their age allows.
  const listFor = () => [...sessionsFor(rider.age), ...customs.map(customSession).filter((x) => !isYoung(rider.age) || x.young || x.id === picked?.id)];
  const drawSessions = () => {
    const list = listFor();
    const want = picked?.id ?? saved.id;
    picked = list.find((x) => x.id === want) ?? list[0];
    const groups = [...new Set([...list.map((x) => x.group), 'Custom'])];
    sess.innerHTML = groups.map((g) => `<h2>${esc(g)}</h2><div class="chips">${list.filter((x) => x.group === g)
      .map((x) => `<button type="button" data-id="${x.id}" aria-pressed="${x.id === picked.id}">${esc(x.name)}</button>`).join('')}${
      g === 'Custom' ? '<button type="button" data-id="+custom">+ Build your own</button>' : ''}</div>`).join('');
    blurb.textContent = picked.blurb;
    drawEditor();
    warm.disabled = picked.warmable === false;
    hint.textContent = isYoung(rider.age)
      ? `Under ${YOUNG_UNDER}: rowing for fun and skill. Free rows and steady rows up to 30 minutes, no tests or all-out intervals, and no more than two rowing sessions a week (British Rowing's advice from age 11).`
      : 'Not sure of your steady watts? Row 10 minutes at a pace you could chat at and use the average. Steady rows raise it for you when you beat it.';
  };
  const drawRider = () => {
    name.value = rider.name; age.value = rider.age || ''; watts.value = rider.steadyWatts; int.value = rider.intensity;
    intV.textContent = `${rider.intensity}%`;
    editing = null;
    drawRiders(); drawSessions();
  };
  const commit = () => {
    const i = riders.list.indexOf(rider);
    rider = riders.list[i] = cleanRider({ ...rider, name: name.value, age: age.value, steadyWatts: watts.value, intensity: int.value });
    riders.last = rider.id;
    intV.textContent = `${rider.intensity}%`;
    save(riders);
    editing = null; // the age may change what the editor offers
    drawRiders(); drawSessions();
  };
  for (const f of [name, age, watts]) f.addEventListener('change', commit);
  int.addEventListener('input', commit);
  el.addEventListener('click', (e) => {
    const r = e.target.closest('[data-rider]');
    if (r) {
      if (r.dataset.rider === '+') { rider = cleanRider({ name: `Rower ${riders.list.length + 1}` }); riders.list.push(rider); }
      else if (r.dataset.rider === '-') { riders.list = riders.list.filter((x) => x !== rider); rider = riders.list[0]; }
      else rider = riders.list.find((x) => x.id === r.dataset.rider);
      riders.last = rider.id; save(riders); drawRider();
      return;
    }
    const b = e.target.closest('.sessions button');
    if (!b) return;
    if (b.dataset.id === '+custom') {
      // A new custom starts as Concept2's 4 x 4 min, or a steady 3 x 8 min for a young rider.
      const c = cleanCustom(isYoung(rider.age) ? { rows: [{ reps: 3, amount: 480, effort: 'steady', rest: 60 }] } : { rows: [{ reps: 4, amount: 240, effort: 'hard', rest: 120 }] });
      customs.push(c); saveCustoms(customs);
      picked = { id: c.id };
      editing = c.id;
    } else picked = listFor().find((x) => x.id === b.dataset.id);
    drawSessions();
  });

  // The editor for the custom session picked: one line per row of reps.
  let editing = null; // the custom whose editor is drawn, so typing does not redraw it
  const efforts = () => (isYoung(rider.age) ? YOUNG_EFFORTS : Object.keys(EFFORTS));
  function drawEditor() {
    const c = picked.custom;
    edit.hidden = !c;
    if (!c) { editing = null; startable(true); return; }
    const problem = customProblem(c, rider.age);
    startable(!problem);
    if (editing === c.id && edit.querySelector('.rows')) { edit.querySelector('.problem').textContent = problem ?? ''; return; }
    editing = c.id;
    const young = isYoung(rider.age);
    edit.innerHTML = `<div class="rows">${c.rows.map((r, i) => `<div class="row" data-row="${i}">
        <label><input type="number" data-f="reps" min="1" max="${LIMITS.reps}" value="${r.reps}"> ×</label>
        <input type="text" data-f="amount" inputmode="decimal" value="${r.by === 'dist' ? r.amount : showTime(r.amount)}">
        <select data-f="by">${(young && r.by === 'time' ? ['time'] : ['time', 'dist']).map((b) => `<option value="${b}"${r.by === b ? ' selected' : ''}>${b === 'time' ? 'min' : 'm'}</option>`).join('')}</select>
        <select data-f="effort">${Object.keys(EFFORTS).filter((k) => efforts().includes(k) || k === r.effort).map((k) => `<option value="${k}"${r.effort === k ? ' selected' : ''}>${EFFORTS[k].name}</option>`).join('')}</select>
        <label>rest <input type="text" data-f="rest" inputmode="decimal" value="${showTime(r.rest)}"></label>
        ${c.rows.length > 1 ? '<button type="button" data-act="del-row" class="del">×</button>' : ''}
      </div>`).join('')}</div>
      <p class="problem"></p>
      <div class="chips">${c.rows.length < LIMITS.rows ? '<button type="button" data-act="add-row">+ Row</button>' : ''}<button type="button" data-act="del" class="del">Delete this session</button></div>
      <p class="hint">Times as minutes or m:ss (4, 4:30, 0:40). Rest is easy rowing between pieces.</p>`;
    edit.querySelector('.problem').textContent = problem ?? '';
  }
  const custom = () => customs.find((c) => c.id === picked.custom?.id);
  edit.addEventListener('change', (e) => {
    const c = custom(), row = e.target.closest('[data-row]');
    if (!c || !row) return;
    const r = { ...c.rows[+row.dataset.row] }, f = e.target.dataset.f, v = e.target.value;
    if (f === 'amount') r.amount = r.by === 'dist' ? +v : parseTime(v) ?? r.amount;
    else if (f === 'rest') r.rest = parseTime(v) ?? r.rest;
    else if (f === 'by') { r.by = v; r.amount = v === 'dist' ? 500 : 240; }
    else r[f] = v;
    c.rows[+row.dataset.row] = cleanRow(r);
    saveCustoms(customs);
    if (f === 'by' || f === 'amount' || f === 'rest') editing = null; // show the cleaned value
    drawSessions();
  });
  edit.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act, c = custom();
    if (!act || !c) return;
    if (act === 'add-row') c.rows.push(cleanRow({ ...c.rows.at(-1) }));
    if (act === 'del-row') c.rows.splice(+e.target.closest('[data-row]').dataset.row, 1);
    if (act === 'del') { customs.splice(customs.indexOf(c), 1); picked = null; }
    saveCustoms(customs);
    editing = null;
    drawSessions();
  });
  drawRider();
  return {
    // The session picked, as switches for the address. Who is rowing stays on their own machine.
    address: () => ({ session: picked.custom ? customWord(picked.custom) : picked.id, ...(warm.checked ? {} : { nowarm: 1 }) }),
    choice() {
      commit();
      if (picked.custom && customProblem(picked.custom, rider.age)) picked = sessionsFor(rider.age)[0];
      const c = { session: picked, warmup: warm.checked, voice: voice.checked, rider, young: isYoung(rider.age) };
      try { localStorage.setItem(STORE, JSON.stringify({ id: picked.id, warmup: c.warmup, voice: c.voice })); } catch { /* private mode */ }
      return c;
    },
  };
}

// The panel for the block being rowed: what it is, what is left, the target and the next block.
export function sessionPanel(el, onSkip) {
  el.innerHTML = '<div class="lbl"></div><div class="big num"></div><div class="tgt"></div><div class="next"></div><div class="mach"></div><button type="button" class="skip">Skip</button>';
  const [lbl, big, tgt, next, mach, skip] = el.children;
  skip.addEventListener('click', onSkip);
  return {
    // setting: the machine's fan or resistance setting now, as text ('' when it reports none).
    update(w, watts, setting = '') {
      mach.textContent = setting;
      const b = w.block;
      el.hidden = !b;
      if (!b) return;
      el.classList.toggle('rest', b.kind === 'rest');
      const n = w.blocks.length;
      lbl.textContent = n > 1 ? `${b.label} · ${w.index + 1} of ${n}` : b.label;
      const left = w.left();
      big.textContent = left == null ? fmtTime(b.elapsed) : left.time != null ? fmtTime(left.time) : `${Math.ceil(left.dist)} m`;
      const t = w.target();
      if (t) {
        const band = t.hi ? `${t.lo}–${t.hi} W` : `${t.lo}+ W`;
        const state = watts < t.lo ? 'low' : t.hi && watts > t.hi ? 'high' : 'ok';
        tgt.className = `tgt ${state}`;
        tgt.innerHTML = `${esc(t.name)} ${band} <b>${Math.round(watts)}</b>`;
      } else {
        tgt.className = 'tgt';
        tgt.textContent = b.kind === 'rest' ? 'Ease off' : '';
      }
      const nx = w.next;
      next.textContent = nx ? `Next: ${nx.label}${nx.time ? ` ${fmtTime(nx.time)}` : nx.dist ? ` ${nx.dist} m` : ''}` : '';
      skip.hidden = !(b.kind === 'warm' || b.kind === 'cool');
    },
  };
}

// The summary card's table.
// machine: MachineLog.describe(), what it was rowed on and where its watts came from.
// extra: lines to add under the title (a learned steady watts, say).
export function summaryHtml(w, title, machine = null, extra = []) {
  const rows = w.summary();
  const work = rows.filter((r) => r.kind === 'work' || r.kind === 'free');
  const tot = rows.reduce((a, r) => ({ time: a.time + r.time, metres: a.metres + r.metres }), { time: 0, metres: 0 });
  const wt = work.reduce((a, r) => ({ time: a.time + r.time, j: a.j + r.watts * r.time, m: a.m + r.metres }), { time: 0, j: 0, m: 0 });
  return `<p>${esc(title)}</p>${extra.map((x) => `<p class="note">${esc(x)}</p>`).join('')}
    <div class="tot">${fmtTime(tot.time)} · ${Math.round(tot.metres).toLocaleString()} m</div>
    ${wt.time > 0 ? `<p>Work: ${Math.round(wt.j / wt.time)} W average, ${fmtPace(wt.m > 0 ? (500 * wt.time) / wt.m : null)} /500 m</p>` : ''}
    <table><tr><th></th><th>time</th><th>m</th><th>W</th><th>/500 m</th><th>spm</th><th>in band</th></tr>
    ${rows.map((r) => `<tr><td>${esc(r.label)}</td><td>${fmtTime(r.time)}</td><td>${Math.round(r.metres)}</td><td>${Math.round(r.watts)}</td><td>${fmtPace(r.pace)}</td><td>${Math.round(r.spm)}</td><td>${r.band == null ? '–' : `${Math.round(r.band * 100)}%`}</td></tr>`).join('')}
    </table>
    ${machine ? `<p class="mach">${esc(`${machine.machine ? `${machine.machine}. ` : ''}${machine.setting ? `${machine.setting} ` : ''}${machine.power}`)}</p>` : ''}`;
}
