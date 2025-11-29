export class NetworkTracker {
  constructor(bus) {
    this.bus = bus;

    this.originalFetch = window.fetch;
    this.originalXhrOpen = XMLHttpRequest.prototype.open;
    this.originalXhrSend = XMLHttpRequest.prototype.send;

    this.patchFetch();
    this.patchXHR();
  }

  destroy() {
    window.fetch = this.originalFetch;
    XMLHttpRequest.prototype.open = this.originalXhrOpen;
    XMLHttpRequest.prototype.send = this.originalXhrSend;
  }

  patchFetch() {
    const bus = this.bus;
    const original = this.originalFetch;

    window.fetch = async function (url, options = {}) {
      const startTs = performance.now();
      const method = (options.method || "GET").toUpperCase();

      bus.send("network", {
        stage: "start",
        kind: "fetch",
        url,
        method,
        timestamp: Date.now(),
      });

      try {
        const response = await original(url, options);
        const duration = performance.now() - startTs;

        bus.send("network", {
          stage: "end",
          kind: "fetch",
          url,
          method,
          status: response.status,
          ok: response.ok,
          duration,
          timestamp: Date.now(),
        });

        return response;
      } catch (err) {
        bus.send("network", {
          stage: "error",
          kind: "fetch",
          url,
          method,
          error: err.message,
          timestamp: Date.now(),
        });
        throw err;
      }
    };
  }

  patchXHR() {
    const bus = this.bus;

    const originalOpen = this.originalXhrOpen;
    const originalSend = this.originalXhrSend;

    XMLHttpRequest.prototype.open = function (method, url) {
      this.__track_data = { method, url };
      originalOpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function (body) {
      const track = this.__track_data;
      const startTs = performance.now();

      bus.send("network", {
        stage: "start",
        kind: "xhr",
        url: track.url,
        method: track.method,
        timestamp: Date.now(),
      });

      this.addEventListener("loadend", () => {
        const duration = performance.now() - startTs;

        bus.send("network", {
          stage: "end",
          kind: "xhr",
          url: track.url,
          method: track.method,
          status: this.status,
          duration,
          timestamp: Date.now(),
        });
      });

      originalSend.apply(this, arguments);
    };
  }
}
