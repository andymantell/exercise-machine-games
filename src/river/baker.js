// The page's side of the growing river's worker (worker.js): the same calls go to both copies of the course,
// and the slow jobs come back as promises. Where there is no Worker (tests under Node), it runs them in place.
import { handler } from './worker.js';

export class Baker {
  constructor(seed, reaches) {
    this.next = 1;
    this.waiting = new Map();
    try {
      if (typeof Worker === 'undefined') throw new Error('no workers');
      this.worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
      this.worker.onmessage = (e) => {
        const w = this.waiting.get(e.data.id);
        if (!w) return;
        this.waiting.delete(e.data.id);
        if (e.data.error) w.reject(new Error(e.data.error)); else w.resolve(e.data);
      };
      this.worker.onerror = (e) => { for (const w of this.waiting.values()) w.reject(new Error(e.message || 'river worker failed')); this.waiting.clear(); };
    } catch {
      this.local = handler();
    }
    this.send({ op: 'init', seed, reaches });
  }

  send(m) {
    if (this.worker) this.worker.postMessage(m);
    else this.local(m);
  }

  ask(m) {
    const id = this.next++;
    if (!this.worker) return Promise.resolve().then(() => this.local({ ...m, id }).msg);
    return new Promise((resolve, reject) => { this.waiting.set(id, { resolve, reject }); this.worker.postMessage({ ...m, id }); });
  }

  extend(reaches) { this.send({ op: 'extend', reaches }); }
  close() { this.send({ op: 'close' }); }
  region(minx, minz, size) { return this.ask({ op: 'region', minx, minz, size }).then((r) => r.world); }
  chunk(s0, s1) { return this.ask({ op: 'chunk', s0, s1 }); }
}
