// Stills of the scenery on its own LiDAR ground, with `npm run dev` running and rasters from tools/scenery/README.md:
//   GROUND=ground.bin node tools/scenery/look.cjs OUTPREFIX 'ex,ey,ez,tx,ty,tz,fov' ...   (QUERY=year=1971 for switches)
// ground.bin: int32 x0, z0, n then n*n int16 centimetres, rows running south (tools/scenery/crop.py writes it).
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const [out, ...views] = process.argv.slice(2), raw = fs.readFileSync(process.env.GROUND);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +(process.env.W || 1400), height: +(process.env.H || 700) } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message)); p.on('console', (m) => { if (!/GPU stall|INVALID_OP|GL_CLOSE/.test(m.text())) console.log(m.text().slice(0, 1500)); });
  await p.route('**/ground.bin', (r) => r.fulfill({ body: raw }));
  await p.addInitScript(() => { const x = new XMLHttpRequest(); x.open('GET', '/ground.bin', false); x.overrideMimeType('text/plain; charset=x-user-defined'); x.send();
    const u = Uint8Array.from(x.responseText, (c) => c.charCodeAt(0) & 255), i = new Int32Array(u.buffer, 0, 3); window.__ground = { x0: i[0], z0: i[1], n: i[2], h: new Int16Array(u.buffer, 12) }; });
  await p.goto(`${process.env.URL || 'http://localhost:5173/'}tools/scenery/look.html?${process.env.QUERY || ''}`);
  await p.waitForFunction(() => window.__ready, null, { timeout: 100000 });
  for (const [i, v] of views.entries()) { console.log(JSON.stringify(await p.evaluate((a) => window.__shoot(a), v.split(',').map(Number)))); await p.screenshot({ path: `${out}${i}.png` }); }
  await b.close();
})();
