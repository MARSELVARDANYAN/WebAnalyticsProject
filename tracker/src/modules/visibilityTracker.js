export class VisibilityTracker {
  constructor(bus) {
    this.bus = bus;

    this.handle = this.handle.bind(this);
    document.addEventListener("visibilitychange", this.handle);
  }

  destroy() {
    document.removeEventListener("visibilitychange", this.handle);
  }

  handle() {
    this.bus.send("visibility", {
      state: document.visibilityState,
    });
  }
}
