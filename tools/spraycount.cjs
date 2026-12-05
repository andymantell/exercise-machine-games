// Count live spray, foam and bubble particles after some frames: node tools/spraycount.cjs "query" [frames]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [query = '', frames = '60'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 640, height: 360 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('console:', m.text().slice(0, 2000)); });
  await p.goto('http://localhost:5173/?go&shot&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const r = await p.evaluate((n) => {
    const g = window.__game;
    for (let i = 0; i < n; i++) g.frame();
    const s = g.spray, size = s.size, rt = s.rt[0];
    const pos = new Float32Array(size * size * 4), vel = new Float32Array(size * size * 4);
    g.renderer.readRenderTargetPixels(rt, 0, 0, size, size, pos, undefined, 0);
    g.renderer.readRenderTargetPixels(rt, 0, 0, size, size, vel, undefined, 1);
    const c = [0, 0, 0, 0]; let up = 0, sp = 0;
    for (let i = 0; i < size * size; i++) if (pos[i * 4 + 3] > 0) { const k = Math.round(vel[i * 4 + 3]); c[k]++; if (k === 0) { up += vel[i * 4 + 1]; sp += Math.hypot(vel[i * 4], vel[i * 4 + 2]); } }
    return { spray: c[0], foam: c[1], bubbles: c[2], lumps: c[3], meanUp: up / Math.max(1, c[0]), meanFwd: sp / Math.max(1, c[0]) };
  }, +frames);
  console.log(JSON.stringify(r));
  await b.close();
})();
