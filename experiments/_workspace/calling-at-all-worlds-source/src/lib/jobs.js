// Time-sliced background work. Each job is a generator; `yield` marks a safe place to pause.
export class Jobs {
  constructor() { this.list = []; }
  add(gen, priority = 0) {
    const job = { gen, priority, done: false, cancelled: false };
    this.list.push(job);
    this.list.sort((a, b) => b.priority - a.priority);
    return job;
  }
  run(budgetMs) {
    const end = performance.now() + budgetMs;
    while (this.list.length && performance.now() < end) this.step();
  }
  step() {
    const job = this.list[0];
    if (!job) return;
    if (job.cancelled || job.gen.next().done) { job.done = true; this.list.shift(); }
  }
  finish(job) {
    if (!job || job.done) return;
    while (!job.cancelled && !job.gen.next().done);
    job.done = true;
    const i = this.list.indexOf(job); if (i >= 0) this.list.splice(i, 1);
  }
  flush() { while (this.list.length) this.step(); }
  get busy() { return this.list.length > 0; }
}
