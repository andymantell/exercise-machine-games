// Run the game headless at a place and print the white water's numbers: node tools/stats.cjs "query" frames
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [query = '', frames = '30'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 200 } });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto('http://localhost:5173/?go&shot&dpr=1&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const r = await p.evaluate((n) => {
    for (let i = 0; i < n; i++) window.__game.frame();
    const s = window.__game.sim.readAll(), a = window.__game.sim.readAllAux();
    const air = [], foam = [], churn = [], spd = [], fr = [];
    for (let i = 0; i < s.length; i += 4) {
      const h = s[i] - s[i + 3];
      if (h < 0.05) continue;
      air.push(a[i]); foam.push(a[i + 1]); churn.push(a[i + 2]);
      const v = Math.hypot(s[i + 1], s[i + 2]) / h; spd.push(v); fr.push(v / Math.sqrt(9.81 * h));
    }
    const pc = (arr) => { arr.sort((x, y) => x - y); return [0.5, 0.9, 0.99, 1].map((q) => +arr[Math.min(arr.length - 1, Math.floor(q * arr.length))].toFixed(3)); };
    return { wet: air.length, air: pc(air), foam: pc(foam), churn: pc(churn), speed: pc(spd), froude: pc(fr) };
  }, +frames);
  console.log(JSON.stringify(r));
  await b.close();
})();
