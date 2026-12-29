// How long a frame takes with and without the scanned materials, on this machine's own graphics card. Node 22 and Chrome or Edge, nothing to install:
//   node tools/scenery/time.mjs [CHROME] [URL]
// Each place is drawn again and again, waiting for the card each time, at a detail just under and just over where the scans come in (index.js, SCANNED).
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const found = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/opt/pw-browsers/chromium'].find(existsSync);
const chrome = process.argv[2] || found, site = process.argv[3] || 'https://andymantell.github.io/exercise-machine-games/', port = 9333, dir = mkdtempSync(join(tmpdir(), 'scans-'));
const [W, H] = (process.env.SIZE || '1920x1080').split('x').map(Number);
const LEFT = +(process.env.LEFT ?? 45);
const child = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--force_high_performance_gpu', `--window-size=${W},${H}`, '--force-device-scale-factor=1', ...(process.env.FLAGS || '').split(' ').filter(Boolean), 'about:blank'], { stdio: 'ignore' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), seconds = +(process.env.HOLD || 2);
const inPage = async (seconds, W, H) => {
  while (!window.__ready && !window.__error) await new Promise((r) => setTimeout(r, 200));
  if (window.__error) return { error: String(window.__error) };
  window.requestAnimationFrame = () => 0;
  const g = window.__game, { camera: c, renderer, scene } = g.ctx, gl = renderer.getContext(), px = new Uint8Array(4), info = gl.getExtension('WEBGL_debug_renderer_info');
  renderer.setSize(W, H, false); c.aspect = W / H;
  const out = { card: info && gl.getParameter(info.UNMASKED_RENDERER_WEBGL), size: [gl.drawingBufferWidth, gl.drawingBufferHeight], places: {} };
  const PLACES = { 'Hugh Town': [330, 3, -612, 310, 3, -585, 50], 'New Grimsby': [-1215, 4.5, -5268, -1160, 5.5, -5305, 45] };
  for (const [name, [ex, ey, ez, tx, ty, tz, fov]] of Object.entries(PLACES)) {
    c.position.set(ex, ey, ez); c.fov = fov; c.updateProjectionMatrix(); c.lookAt(tx, ty, tz); c.updateMatrixWorld();
    await g.geography.settle(c.position); await g.scenery.settle(c);
    const draw = () => { g.sea.render(scene, c); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
    for (const end = performance.now() + 8000; performance.now() < end;) { g.scenery.update(c, 0.03, g.sea, g.time); g.sea.update(0.03, g.time, c); draw(); await new Promise((r) => setTimeout(r, 100)); if (out.scanned && performance.now() > end - 6000) break; let s = 0; scene.traverse((o) => { if (o.material?.isMeshStandardMaterial && /scenery|built|scan/i.test(o.material.customProgramCacheKey?.() ?? '')) s++; }); if (s) out.scanned = s; }
    const times = [];
    for (const end = performance.now() + seconds * 1000; performance.now() < end || times.length < 5;) { const t = performance.now(); draw(); times.push(performance.now() - t); if (times.length % 20 === 0) await new Promise((r) => setTimeout(r)); }
    times.sort((a, b) => a - b); const r = renderer.info; r.autoReset = false; r.reset(); g.sea.render(scene, c); r.autoReset = true;
    out.places[name] = { ms: +times[times.length >> 1].toFixed(2), worst5: +times[Math.floor(times.length * 0.95)].toFixed(2), frames: times.length, draws: r.render.calls, triangles: r.render.triangles };
  }
  return out;
};
try {
  let tab; for (let i = 0; i < 60 && !tab; i++) { await wait(250); tab = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null); }
  if (!tab) throw new Error('the browser did not open');
  const ws = new WebSocket(tab.webSocketDebuggerUrl), asked = new Map(); let n = 0; await new Promise((r) => { ws.onopen = r; });
  ws.onmessage = ({ data }) => { const m = JSON.parse(data); asked.get(m.id)?.(m); asked.delete(m.id); };
  const send = (method, params = {}) => new Promise((r) => { asked.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Page.enable');
  for (const detail of (process.env.DETAILS || '1.29,1.31,1.29,1.31').split(',').filter(Boolean)) { // twice each, turn about, so that a card warming up or slowing down shows
    await send('Page.navigate', { url: `${site}?go&shot&dpr=1&detail=${detail}` }); await wait(1500);
    const { result } = await send('Runtime.evaluate', { expression: `(${inPage})(${seconds}, ${W}, ${H})`, awaitPromise: true, returnByValue: true });
    console.log(detail, JSON.stringify(result?.result?.value ?? result));
  }
  // Left to itself, which detail does the game settle on here?
  if (LEFT) {
  await send('Page.navigate', { url: `${site}?go&fps` }); await wait(LEFT * 1000);
  const { result } = await send('Runtime.evaluate', { expression: 'JSON.stringify({ size: [innerWidth, innerHeight], finer: window.__game?.ctx.detail.finer, shown: [...document.querySelectorAll("body > *")].map((e) => e.innerText).filter((t) => /fps/i.test(t ?? "")).join(" | ").slice(0, 600) })' });
  console.log('left to itself', result?.result?.value);
  }
  await send('Browser.close');
} finally { child.kill(); await wait(500); try { rmSync(dir, { recursive: true, force: true }); } catch { /* the browser may still hold it */ } }
