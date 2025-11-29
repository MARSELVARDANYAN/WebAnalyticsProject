export class NavigationTracker {
  constructor(bus) {
    this.bus = bus;

    this.patchHistory();
    this.sendInitialNavigation();

    window.addEventListener("popstate", this.onPop.bind(this));
    window.addEventListener("hashchange", this.onHash.bind(this));
  }

  destroy() {
    window.removeEventListener("popstate", this.onPop);
    window.removeEventListener("hashchange", this.onHash);
  }

  sendInitialNavigation() {
    this.bus.send("navigation", {
      type: "load",
      url: window.location.href,
    });
  }

  patchHistory() {
    const bus = this.bus;

    const wrap = (methodName) => {
      const original = history[methodName];

      history[methodName] = function (...args) {
        const result = original.apply(this, args);

        bus.send("navigation", {
          type: methodName,        // pushState or replaceState
          url: window.location.href,
          state: args[0] || null,
        });

        return result;
      };
    };

    wrap("pushState");
    wrap("replaceState");
  }

  onPop() {
    this.bus.send("navigation", {
      type: "popstate",
      url: window.location.href,
    });
  }

  onHash() {
    this.bus.send("navigation", {
      type: "hashchange",
      url: window.location.href,
      hash: location.hash,
    });
  }
}
