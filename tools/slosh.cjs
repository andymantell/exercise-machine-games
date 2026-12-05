// How unsettled the water round the raft is as it runs down: mean |dw/dt| (m/s) over wet cells within R m of the
// raft, sampled every `every` frames, with the raft rowing. node tools/slosh.cjs "query" frames every
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [query = '', frames = '900', every = '30'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  await p.goto('http://localhost:5173/?go&shot&dpr=1&' + query);
  await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 900000 });
  const out = [];
  let prev = null;
  for (let f = 0; f < +frames; f += +every) {
    const r = await p.evaluate(([n, prevJ]) => {
      const g = window.__game, sim = g.sim;
      for (let i = 0; i < n; i++) g.frame();
      const S = sim.readAll(), N = sim.n, dx = sim.dx, R = 12, raft = g.raft;
      const ox = Math.round((sim.cornerX - g.world.minx) / dx), oz = Math.round((sim.cornerZ - g.world.minz) / dx);
      const cur = {};
      let sum = 0, cnt = 0;
      const ci = Math.floor((raft.x - sim.cornerX) / dx), ck = Math.floor((raft.z - sim.cornerZ) / dx), rc = Math.round(R / dx);
      for (let k = Math.max(0, ck - rc); k < Math.min(N, ck + rc); k += 2) for (let i = Math.max(0, ci - rc); i < Math.min(N, ci + rc); i += 2) {
        const o = 4 * (k * N + i); if (S[o] - S[o + 3] < 0.1) continue;
        const key = (ox + i) + ',' + (oz + k); cur[key] = S[o];
        if (prevJ && prevJ[key] !== undefined) { sum += Math.abs(S[o] - prevJ[key]); cnt++; }
      }
      const pr = g.course.project(raft.x, raft.z, 4);
      return { cur, s: pr ? pr.s : -1, d: cnt ? sum / cnt : null };
    }, [+every, prev]);
    prev = r.cur;
    if (r.d !== null) out.push(`${r.s.toFixed(0)}:${(r.d / (+every / 60)).toFixed(3)}`);
  }
  console.log(out.join(' '));
  await b.close();
})();
