// Along the line below a ledge: mean speed downstream, roller, surface speed: node tools/hole.cjs "query" frames s0 s1
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [query = '', frames = '120', s0 = '276', s1 = '296'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  await p.goto('http://localhost:5173/?go&shot&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const r = await p.evaluate(([n, a, z]) => {
    const g = window.__game, sim = g.sim, c = g.course;
    for (let i = 0; i < n; i++) g.frame();
    const S = sim.readAll(), A = sim.readAllAux(), N = sim.n, out = [];
    for (let s = a; s <= z; s += 1) {
      const p = c.worldAt(s, c.lineAt(s)), t = c.centreAt(s);
      const i = Math.floor((p.x - sim.cornerX) / 0.25), k = Math.floor((p.z - sim.cornerZ) / 0.25);
      if (i < 0 || k < 0 || i >= N || k >= N) continue;
      const o = 4 * (k * N + i), h = S[o] - S[o + 3];
      const u = h > 0.03 ? (S[o + 1] * t.tx + S[o + 2] * t.tz) / h : 0;
      out.push([s, +h.toFixed(2), +u.toFixed(2), +A[o + 3].toFixed(2), +(u * Math.max(1 - A[o + 3] * 1.8, -2.5 / Math.max(Math.abs(u), 1e-6))).toFixed(2), +A[o].toFixed(2), +A[o + 2].toFixed(2)].join(' '));
    }
    return out;
  }, [+frames, +s0, +s1]);
  console.log('s h u_mean roller u_surface(mask) air churn\n' + r.join('\n'));
  await b.close();
})();
