export class ClickTracker {
  constructor(bus) {
    this.bus = bus;

    this.handle = this.handle.bind(this);
    document.addEventListener("click", this.handle);
  }

  destroy() {
    document.removeEventListener("click", this.handle);
  }

  handle(e) {
    const t = e.target;
    const meta = {
      tag: t.tagName,
      id: t.id || null,
      classes: t.classList ? [...t.classList] : [],
      text: (t.innerText || "").slice(0, 120),
      x: e.clientX,
      y: e.clientY,
    };

    this.bus.send("click", meta);
  }
}
