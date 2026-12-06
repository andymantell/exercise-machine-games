// The session menu (on the intro card), the panel for the block being rowed, and the summary at the end.
import { SESSIONS } from './sessions.js';

const fmtTime = (s) => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`;
};
const fmtPace = (s) => (s == null ? '–' : fmtTime(s));
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export { fmtTime };

const STORE = 'white-water.session';

// Builds the menu into `el`. Returns { choice() } giving { session, warmup, steadyWatts }.
export function sessionMenu(el) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { saved = {}; }
  let picked = SESSIONS.find((s) => s.id === saved.id) ?? SESSIONS[0];
  const groups = [...new Set(SESSIONS.map((s) => s.group))];
  el.innerHTML = groups.map((g) => `<h2>${esc(g)}</h2><div class="chips">${SESSIONS.filter((s) => s.group === g)
    .map((s) => `<button type="button" data-id="${s.id}">${esc(s.name)}</button>`).join('')}</div>`).join('') +
    `<p class="blurb"></p>
     <div class="opts">
       <label><input type="checkbox" id="opt-warm"> 5 min warm-up and cool-down</label>
       <label>Your steady watts <input type="number" id="opt-watts" min="40" max="600" step="5"></label>
     </div>`;
  const warm = el.querySelector('#opt-warm'), watts = el.querySelector('#opt-watts'), blurb = el.querySelector('.blurb');
  warm.checked = saved.warmup ?? true;
  watts.value = saved.steadyWatts ?? 150;
  const show = () => {
    for (const b of el.querySelectorAll('.chips button')) b.setAttribute('aria-pressed', String(b.dataset.id === picked.id));
    blurb.textContent = picked.blurb;
    warm.disabled = picked.warmable === false;
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.chips button');
    if (!b) return;
    picked = SESSIONS.find((s) => s.id === b.dataset.id);
    show();
  });
  show();
  return {
    choice() {
      const c = { session: picked, warmup: warm.checked, steadyWatts: Math.max(40, Math.min(600, +watts.value || 150)) };
      try { localStorage.setItem(STORE, JSON.stringify({ id: picked.id, warmup: c.warmup, steadyWatts: c.steadyWatts })); } catch { /* private mode */ }
      return c;
    },
  };
}

// The panel for the block being rowed: what it is, what is left, the target and the next block.
export function sessionPanel(el, onSkip) {
  el.innerHTML = '<div class="lbl"></div><div class="big num"></div><div class="tgt"></div><div class="next"></div><button type="button" class="skip">Skip</button>';
  const [lbl, big, tgt, next, skip] = el.children;
  skip.addEventListener('click', onSkip);
  return {
    update(w, watts) {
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
export function summaryHtml(w, title) {
  const rows = w.summary();
  const work = rows.filter((r) => r.kind === 'work' || r.kind === 'free');
  const tot = rows.reduce((a, r) => ({ time: a.time + r.time, metres: a.metres + r.metres }), { time: 0, metres: 0 });
  const wt = work.reduce((a, r) => ({ time: a.time + r.time, j: a.j + r.watts * r.time, m: a.m + r.metres }), { time: 0, j: 0, m: 0 });
  return `<p>${esc(title)}</p>
    <div class="tot">${fmtTime(tot.time)} · ${Math.round(tot.metres).toLocaleString()} m</div>
    ${wt.time > 0 ? `<p>Work: ${Math.round(wt.j / wt.time)} W average, ${fmtPace(wt.m > 0 ? (500 * wt.time) / wt.m : null)} /500 m</p>` : ''}
    <table><tr><th></th><th>time</th><th>m</th><th>W</th><th>/500 m</th><th>spm</th></tr>
    ${rows.map((r) => `<tr><td>${esc(r.label)}</td><td>${fmtTime(r.time)}</td><td>${Math.round(r.metres)}</td><td>${Math.round(r.watts)}</td><td>${fmtPace(r.pace)}</td><td>${Math.round(r.spm)}</td></tr>`).join('')}
    </table>`;
}
