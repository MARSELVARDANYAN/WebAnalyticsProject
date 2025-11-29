export class ScrollTracker {
  constructor(bus) {
    this.bus = bus;
    this.lastY = window.scrollY;
    this.lastRun = 0;

    this.handle = this.handle.bind(this);
    window.addEventListener("scroll", this.handle, { passive: true });
  }

  destroy() {
    window.removeEventListener("scroll", this.handle);
  }

  handle() {
    const now = Date.now();
    if (now - this.lastRun < 200) return;
    this.lastRun = now;

    const y = window.scrollY;
    const full = document.documentElement.scrollHeight - window.innerHeight;

    this.bus.send("scroll", {
      y,
      percent: full > 0 ? Math.round((y / full) * 100) : 0,
      direction: y > this.lastY ? "down" : "up",
    });

    this.lastY = y;
  }
}
