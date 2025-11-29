export class ErrorTracker {
  constructor(bus) {
    this.bus = bus;

    this.onError = this.onError.bind(this);
    this.onRejection = this.onRejection.bind(this);

    window.addEventListener("error", this.onError);
    window.addEventListener("unhandledrejection", this.onRejection);
  }

  destroy() {
    window.removeEventListener("error", this.onError);
    window.removeEventListener("unhandledrejection", this.onRejection);
  }

  onError(e) {
    this.bus.send("error", {
      type: "js-error",
      message: e.message,
      file: e.filename,
      line: e.lineno,
      column: e.colno,
      stack: e.error?.stack || null,
    });
  }

  onRejection(e) {
    this.bus.send("error", {
      type: "unhandled-rejection",
      reason: e.reason?.message || e.reason || "unknown",
      stack: e.reason?.stack || null,
    });
  }
}
