// A drop-in panel any game can show to connect a machine. It owns the whole conversation with the player,
// including the cases that go wrong: a browser with no Bluetooth, a machine that isn't in the list, a machine
// no adapter knows (the player is told so, can keep playing without it, and can copy a description of the machine
// for whoever adds its adapter), and a machine that connects but doesn't send something the game uses.
//
//   const panel = new ConnectPanel({ onTrainer: (t) => driveMachine(t, machine), onPlayWithout: () => {} });
//   connectButton.onclick = () => panel.open();
import { connectBluetooth, UnknownDeviceError } from './registry.js';

const REPO = 'https://github.com/andymantell/exercise-machine-games';
const DOCS = `${REPO}/blob/main/docs/trainers.md`;
// GitHub opens a new issue prefilled from the URL: an issue form (.github/ISSUE_TEMPLATE/machine-support.yml, which
// also adds its label) with its fields filled by id. No API and no token: the player signs in to GitHub and submits.
// A labels= parameter is not used: GitHub answers 404 to anyone without permission to label.
// The URL is kept under MAX_URL; the full report is always available through Copy details.
export const MAX_URL = 8000;

const CSS = `
.tp-back { position: fixed; inset: 0; display: grid; place-items: center; padding: 16px; background: rgba(4, 14, 14, 0.78); z-index: 1000; font: 16px/1.45 system-ui, sans-serif; }
.tp-card { width: 100%; max-width: 440px; max-height: 90vh; overflow: auto; background: #f4f7f6; color: #0b1d1d; border-radius: 18px; padding: 22px; box-shadow: 0 20px 60px rgba(0,0,0,.5); }
.tp-card h2 { margin: 0 0 8px; font-size: 24px; line-height: 1.15; }
.tp-card p { margin: 6px 0 10px; }
.tp-card .tp-fine { font-size: 14px; opacity: 0.75; }
.tp-card ul { margin: 6px 0 10px; padding-left: 20px; }
.tp-card pre { font: 12px/1.35 ui-monospace, monospace; background: #e3e9e7; padding: 8px; border-radius: 8px; white-space: pre-wrap; max-height: 160px; overflow: auto; }
.tp-btns { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; }
.tp-btns button { font: 600 17px system-ui, sans-serif; min-height: 50px; border-radius: 12px; border: 2px solid #0d2a2a; background: transparent; color: #0d2a2a; cursor: pointer; }
.tp-btns button.tp-main { background: #e8501f; border-color: #e8501f; color: #fff; }
.tp-card a { color: #b8370c; }
`;

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// A plain-text description of an unknown device, for an issue or an adapter author.
export function reportText(r) {
  const lines = [`Machine: ${r.name ?? '(no name)'}`];
  if (r.manufacturer) lines.push(`Maker: ${r.manufacturer}`);
  if (r.model) lines.push(`Model: ${r.model}`);
  if (r.firmware) lines.push(`Firmware: ${r.firmware}`);
  if (r.browser) lines.push(`Browser: ${r.browser}`);
  lines.push('Services we could read:');
  if (!r.services.length) lines.push('  (none: it may only use its own services)');
  for (const s of r.services) {
    lines.push(`  ${s.uuid}`);
    for (const c of s.characteristics) lines.push(`    ${c.uuid} ${c.properties.join(' ')}`);
  }
  const samples = Object.entries(r.samples ?? {}).filter(([, v]) => v.length);
  if (samples.length) {
    lines.push('What it sent while moving (hex):');
    for (const [c, list] of samples) { lines.push(`  ${c}`); for (const h of list) lines.push(`    ${h}`); }
  }
  return lines.join('\n');
}

// A link that opens a prefilled "support this machine" issue. Raw messages are dropped from the end until it fits.
export function issueUrl(r) {
  const who = [r.manufacturer, r.model].filter(Boolean).join(' ') || r.name || 'unknown machine';
  const build = (rep, cut) => {
    const q = new URLSearchParams({ template: 'machine-support.yml', title: `Support for ${who}`, machine: who, details: reportText(rep) + (cut ? '\n(More raw messages: use Copy details in the game.)' : '') });
    return `${REPO}/issues/new?${q}`;
  };
  let rep = { ...r, samples: Object.fromEntries(Object.entries(r.samples ?? {}).map(([k, v]) => [k, [...v]])) };
  let url = build(rep, false);
  while (url.length > MAX_URL) {
    const lists = Object.values(rep.samples).filter((v) => v.length);
    if (lists.length) lists.sort((a, b) => b.length - a.length)[0].pop();
    else rep = { ...rep, services: rep.services.slice(0, -1) };
    url = build(rep, true);
    if (!lists.length && !rep.services.length) break;
  }
  return url;
}

export class ConnectPanel {
  constructor({ onTrainer = () => {}, onPlayWithout = () => {}, withoutText = 'the ROW button rows for you', bluetooth, parent = document.body, connect = connectBluetooth } = {}) {
    Object.assign(this, { onTrainer, onPlayWithout, withoutText, parent, connect });
    this.bluetooth = bluetooth ?? globalThis.navigator?.bluetooth;
    if (!document.getElementById('tp-style')) {
      const st = document.createElement('style');
      st.id = 'tp-style';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
  }

  open() {
    this.close();
    this.root = document.createElement('div');
    this.root.className = 'tp-back';
    this.root.setAttribute('role', 'dialog');
    this.root.setAttribute('aria-modal', 'true');
    this.parent.appendChild(this.root);
    if (!this.bluetooth) this.show('noBluetooth');
    else this.show('start');
  }

  close() {
    this.root?.remove();
    this.root = null;
    clearTimeout(this.checkTimer);
  }

  // Draw one step. buttons: [label, action, main?]
  render(title, body, buttons) {
    this.root.innerHTML = `<div class="tp-card"><h2>${esc(title)}</h2>${body}<div class="tp-btns"></div></div>`;
    const box = this.root.querySelector('.tp-btns');
    for (const [label, action, main] of buttons) {
      const b = document.createElement('button');
      b.textContent = label;
      if (main) b.className = 'tp-main';
      b.onclick = action;
      box.appendChild(b);
    }
    box.querySelector('button')?.focus();
  }

  playWithout = () => { this.close(); this.onPlayWithout(); };

  show(step, data) {
    const without = ['Play without a machine', this.playWithout];
    switch (step) {
      case 'start':
        return this.render('Connect your machine',
          '<p>Wake your rower, cross trainer or bike so its Bluetooth is on, then pick it from the list.</p>',
          [['Connect', () => this.tryConnect(false), true], without]);
      case 'noBluetooth':
        return this.render("This browser can't reach your machine",
          `<p>Machines connect over Bluetooth, which needs Chrome (on Android or a computer) and a secure page (https).</p><p>You can still play: ${esc(this.withoutText)}.</p>`,
          [without]);
      case 'connecting':
        return this.render('Connecting…', '<p>Pick your machine in the list Chrome shows.</p>', []);
      case 'describing':
        return this.render("Finding out what it sends…", "<p>We don't know this machine yet. Keep moving on it for a few seconds while we listen.</p>", []);
      case 'notListed':
        return this.render("Didn't see your machine?",
          "<p>The list only shows machines the game knows how to read. Yours may use a protocol we don't support yet.</p><p>Look for every Bluetooth device nearby and we'll tell you what we find.</p>",
          [['Look for every device', () => this.tryConnect(true), true], ['Try again', () => this.tryConnect(false)], without]);
      case 'unknown': {
        const r = { ...data, browser: globalThis.navigator?.userAgent };
        const who = [r.manufacturer, r.model].filter(Boolean).join(' ') || r.name || 'this machine';
        return this.render(`We don't know ${who} yet`,
          `<p>Your machine connected, but the game doesn't know how to read it yet, so it can't move you.</p>
           <p>You can still play: ${esc(this.withoutText)}.</p>
           <p>Ask for it to be added: the button opens a GitHub issue already filled in with what we found (you'll need a GitHub account). Or write an adapter yourself (<a href="${DOCS}" target="_blank" rel="noopener">how</a>).</p>
           <pre>${esc(reportText(r))}</pre>`,
          [['Request support for this machine', () => window.open(issueUrl(r), '_blank', 'noopener'), true], ['Copy details', (e) => this.copy(reportText(r), e.target)], ['Try another machine', () => this.tryConnect(false)], without]);
      }
      case 'error':
        return this.render("That didn't connect", `<p>${esc(data)}</p><p class="tp-fine">Machines usually only take one connection: close other fitness apps that might be using it.</p>`,
          [['Try again', () => this.tryConnect(false), true], without]);
      case 'connected':
        return this.connected(data);
    }
  }

  async tryConnect(all) {
    this.show('connecting');
    try {
      const trainer = await this.connect({ all, bluetooth: this.bluetooth, onStatus: (st) => this.root && this.show(st) });
      this.show('connected', trainer);
    } catch (e) {
      if (e instanceof UnknownDeviceError) this.show('unknown', e.report);
      // Chrome rejects with NotFoundError when the chooser is closed without a pick.
      else if (e?.name === 'NotFoundError') this.show(all ? 'start' : 'notListed');
      else this.show('error', e?.message ?? String(e));
    }
  }

  // Connected: hand the trainer to the game, then watch a few seconds of data and say what's missing.
  connected(trainer) {
    this.onTrainer(trainer);
    const head = `<p>${esc(trainer.name)} (${esc(trainer.constructor.label)}) is connected.</p>`;
    const draw = (note) => this.render('Connected', `${head}${note}`, [['Go', () => this.close(), true]]);
    draw('<p class="tp-fine">Give it a few strokes so we can check what it sends.</p>');
    let strokes = 0;
    const off = trainer.on('stroke', () => { strokes++; if (strokes === 3) check(); });
    const check = () => {
      off();
      clearTimeout(this.checkTimer);
      if (!this.root) return;
      draw(this.notes(trainer.latest, strokes));
    };
    this.checkTimer = setTimeout(check, 15000);
  }

  notes(s, strokes) {
    const out = [];
    if (!strokes) out.push("We haven't seen a stroke yet. If you're moving, the machine may not be sending to us: try reconnecting.");
    else {
      if (!(s.power > 0)) out.push("It doesn't report power, so the game uses your stroke rate and a standard stroke instead.");
      if (s.heartRate === undefined) out.push("No heart rate: pair a strap in a fitness app's place if you'd like one shown.");
    }
    return out.length ? `<ul>${out.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '<p>Everything the game uses is coming through.</p>';
  }

  async copy(text, button) {
    try { await navigator.clipboard.writeText(text); button.textContent = 'Copied'; }
    catch { button.textContent = 'Select the text above to copy it'; }
  }
}
