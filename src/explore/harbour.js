// The boats that lie about, on the menu: which Scillonian is on the run, which lifeboats are in the Pool, and whose year's launches are moored.
import { SCILLONIANS } from '../boats/scillonians/index.js';
import { inService } from '../boats/catalogue.js';

const FIRST = 1963, THIS_YEAR = new Date().getFullYear(); // as on the race menu

export class Harbour {
  // el: a <details>. year, lifeboats ('all' or 'today') and ship (a Scillonian's id or 'today'): to begin with. change(picked, what): called with all three as one of them, what, is changed.
  constructor(el, { year, lifeboats, ship, change }) {
    this.picked = { year, lifeboats: lifeboats === 'all' ? 'all' : 'today', ship };
    const present = SCILLONIANS.find((b) => inService(b, THIS_YEAR));
    el.innerHTML = `<summary>Boats in the harbour</summary><label>Scillonian<select name="ship"></select></label><label>Lifeboats<select name="lifeboats"></select></label>
      <label>Launches of the year<output></output><input type="range" name="year" min="${FIRST}" max="${THIS_YEAR}"></label>`;
    const [ships, boats, range] = ['ship', 'lifeboats', 'year'].map((n) => el.querySelector(`[name=${n}]`)), out = el.querySelector('output');
    ships.append(...SCILLONIANS.map((b) => (b === present ? new Option(`${b.name}, today’s`, 'today') : new Option(b.name, b.id))));
    boats.append(new Option('All that St Mary’s has had', 'all'), new Option('Today’s', 'today'));
    ships.value = ship === present?.id ? 'today' : ship; boats.value = this.picked.lifeboats; range.value = year; out.textContent = year;
    range.addEventListener('input', () => { out.textContent = range.value; });
    range.addEventListener('pointerup', () => range.blur());
    for (const e of [ships, boats, range]) e.addEventListener('change', () => { if (e !== range) e.blur(); this.picked = { ...this.picked, [e.name]: e === range ? +e.value : e.value }; change(this.picked, e.name); });
  }

  // As switches for the address: only what differs from a first visit.
  stand() {
    const { year, lifeboats, ship } = this.picked;
    return { ...(year !== THIS_YEAR && { year }), ...(lifeboats !== 'all' && { lifeboats }), ...(ship !== 'today' && { ship }) };
  }
}
