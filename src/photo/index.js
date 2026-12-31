// The photo button: stills the game, takes its view out (capture.js), builds a scene of it off the main thread (build.js) and path
// traces that (trace.js), which only loads when it is wanted. For strong graphics cards. docs/debug-tools.md.
import { outOfDate } from '../app/newer.js';

const CSS = `#photo { position: fixed; inset: 0; z-index: 40; background: #000; }
#photo canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
#photo .bar { position: absolute; left: 50%; bottom: 20px; transform: translateX(-50%); display: flex; gap: 14px; align-items: center; white-space: nowrap; padding: 10px 16px; border-radius: 12px; background: rgba(12, 28, 42, 0.82); }
#photo .bar label { display: flex; gap: 8px; align-items: center; }
#photo.bare .bar { display: none; }`;

const mainScript = () => document.querySelector('script[type=module][src]')?.src ?? '';
const inWorker = (job, move) => new Promise((ok, no) => {
  const w = new Worker(new URL('./build-worker.js', import.meta.url), { type: 'module' });
  w.onmessage = ({ data }) => { w.terminate(); ok(data); };
  w.onerror = (e) => { w.terminate(); no(new Error(e.message || 'the worker stopped')); };
  w.postMessage(job, move);
});

/** game: { ctx, sea, scenery, geography }. scale: size of the picture against the screen. Settles when it is closed. */
// Fails only where a newer build has taken this one's files away; anything else is said in the box.
export async function photograph(game, { scale = 1, samples, name = 'scilly' } = {}) {
  const box = document.createElement('div'); box.id = 'photo';
  box.innerHTML = `<style>${CSS}</style><div class="bar"><span role="status">Getting ready…</span><label hidden>Brightness <input type="range" min="0.5" max="2.5" step="0.05" value="1.2"></label><button class="small" data-do="save" hidden>Save picture</button><button class="small" data-do="close">Close</button></div>`;
  document.body.append(box);
  const note = box.querySelector('[role=status]'), say = (t) => { note.textContent = t; }, slide = box.querySelector('input'), save = box.querySelector('[data-do=save]');
  let shown = null, over = false, gone = null, close; const closed = new Promise((r) => { close = r; });
  const keys = (e) => { e.stopImmediatePropagation(); if (e.code === 'Escape') close(); if (e.code === 'KeyH') box.classList.toggle('bare'); };
  box.querySelector('[data-do=close]').addEventListener('click', () => close());
  window.addEventListener('keydown', keys, true);
  const work = (async () => {
    // Loaded before anything is taken, so that a page with no net or no WebGPU stops here.
    const [{ capture }, { trace }] = await Promise.all([import('./capture.js'), import('./trace.js')]); if (over) return;
    const px = Math.min(1, 3840 / (innerWidth * devicePixelRatio)) * devicePixelRatio * scale, width = Math.round(innerWidth * px), height = Math.round(innerHeight * px), fine = Math.min(2, Math.max(1, 5120 / width));
    const began = performance.now(), took = {}, lap = (k, t0) => { took[k] = +((performance.now() - t0) / 1000).toFixed(1); };
    const view = await capture(game, { width: Math.round(width * fine), height: Math.round(height * fine), say }); lap('capture', began); if (over) return;
    let t = performance.now(); say('Sorting the shapes…');
    const { soups, albedo, normal, sky, ...light } = view, built = await inWorker(view, [...Object.values(soups).map((s) => s.buffer), albedo.buffer, normal.buffer, sky.buffer]); lap('sort', t); if (over) return;
    const count = Object.values(built.meshes).reduce((n, m) => n + m.index.length / 3, 0);
    t = performance.now(); say(`Building ${(count / 1e6).toFixed(1)} million triangles for the light to meet…`); await new Promise((r) => setTimeout(r, 50));
    let tracing = false;
    const at = await trace({ view: light, built, width, height, samples, onStage: (s) => {
      if (over) return;
      if (s.error) { say(`Stopped: ${s.error.message}`); return; }
      if (s.samples > 0 && !tracing) { tracing = true; lap('start', t); slide.parentNode.hidden = save.hidden = false; }
      say(s.compiling ? 'Preparing the graphics card…' : s.done ? `Done: ${Math.round(s.samples)} samples` : `${s.samples.toFixed(s.samples < 10 ? 1 : 0)} samples, ${Math.round(s.seconds)} s`);
      box.dataset.report = JSON.stringify({ width, height, triangles: count, ...took, samples: +s.samples.toFixed(1), seconds: +s.seconds.toFixed(1) });
    } });
    if (over) { at.end(); return; }
    shown = at; at.brightness = +slide.value; box.prepend(at.canvas); at.canvas.style.cssText = '';
    slide.addEventListener('input', () => { at.brightness = +slide.value; });
    save.addEventListener('click', async () => { const a = document.createElement('a'), blob = await at.png(); a.href = URL.createObjectURL(blob); a.download = `${name}-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
    window.__photo = at;
  })().catch(async (e) => { console.error(e); if (over) return; if (await outOfDate(mainScript())) { gone = e; close(); } else say(`Could not take it: ${e.message}`); });
  await closed; over = true; window.removeEventListener('keydown', keys, true); shown?.end(); delete window.__photo; box.remove(); await work; if (gone) throw gone;
}
