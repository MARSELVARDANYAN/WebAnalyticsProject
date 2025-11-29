export class InputTracker {
  constructor(bus) {
    this.bus = bus;

    this.handle = this.handle.bind(this);
    document.addEventListener("input", this.handle, { passive: true });
  }

  destroy() {
    document.removeEventListener("input", this.handle);
  }

  handle(e) {
    if (!e.target) return;

    this.bus.send("input", {
      tag: e.target.tagName,
      id: e.target.id || null,
      value: e.target.value?.slice(0, 100),
    });
  }
}
