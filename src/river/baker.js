// The page's side of the growing river's worker (worker.js): the same calls go to both copies of the course,
// and the slow jobs come back as promises. Where there is no Worker (tests under Node), or the worker cannot
// start (a host that forbids them), it runs the jobs in place, on the frame, which is slower but works.
import { handler } from './worker.js';

export class Baker {
  constructor(seed, reaches) {
    this.next = 1;
    this.waiting = new Map(); // id -> { m, resolve, reject }
    this.log = []; // every call that changes the course, to replay if the worker is lost
    try {
      if (typeof Worker === 'undefined') throw new Error('no workers');
      this.worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
      this.worker.onmessage = (e) => {
        const w = this.waiting.get(e.data.id);
        if (!w) return;
        this.waiting.delete(e.data.id);
        if (e.data.error) w.reject(new Error(e.data.error)); else w.resolve(e.data);
      };
      this.worker.onerror = (e) => { e.preventDefault?.(); this.inPlace(e.message); };
    } catch {
      this.local = handler();
    }
    this.send({ op: 'init', seed, reaches });
  }

  // Give up on the worker: replay the course's calls here and run what was waiting.
  inPlace(why) {
    if (this.local) return;
    console.warn('River worker unavailable, baking on the page instead:', why);
    this.worker?.terminate();
    this.worker = null;
    this.local = handler();
    for (const m of this.log) this.local(m);
    const waiting = [...this.waiting.values()];
    this.waiting.clear();
    for (const w of waiting) Promise.resolve().then(() => this.local(w.m).msg).then(w.resolve, w.reject);
  }

  send(m) {
    this.log.push(m);
    if (this.worker) this.worker.postMessage(m);
    else this.local(m);
  }

  ask(m0) {
    const m = { ...m0, id: this.next++ };
    if (!this.worker) return Promise.resolve().then(() => this.local(m).msg);
    return new Promise((resolve, reject) => { this.waiting.set(m.id, { m, resolve, reject }); this.worker.postMessage(m); });
  }

  extend(reaches) { this.send({ op: 'extend', reaches }); }
  close() { this.send({ op: 'close' }); }
  region(minx, minz, size) { return this.ask({ op: 'region', minx, minz, size }).then((r) => r.world); }
  chunk(s0, s1) { return this.ask({ op: 'chunk', s0, s1 }); }
}
