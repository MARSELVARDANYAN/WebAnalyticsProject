import { record } from "rrweb";
import { EventType } from "rrweb";
import { EventBus } from "./eventBus.js";

import { ScrollTracker } from "../modules/scrollTracker.js";
import { ClickTracker } from "../modules/clickTracker.js";
import { InputTracker } from "../modules/inputTracker.js";
import { VisibilityTracker } from "../modules/visibilityTracker.js";
import { NavigationTracker } from "../modules/navigationTracker.js";
// import { NetworkTracker } from "../modules/networkTracker.js";
import { ErrorTracker } from "../modules/errorTracker.js";

import { bufferEvent } from "../transport.js";


//  MAIN RECORDER
export function startRecorder() {
  // 1) EventBus → Custom events (scroll, input, etc.)
  const bus = new EventBus((custom) => {
    bufferEvent({
      type: EventType.Custom,
      name: custom.type,
      data: custom.data,
      timestamp: custom.timestamp,
    });
  });

  // 2) Start RRWEB recorder
  const stopRR = record({
    emit(event) {
      bufferEvent(event);
    },

    collectShadowDom: false,
    ignoreClass: "rr-ignore",
    slimDOMOptions: { script: true, comment: true },
    checkoutEveryNms: 0,
    checkoutEveryNEvent: 0,
  });

  // 3) Start custom trackers
  const scroll = new ScrollTracker(bus);
  const clicks = new ClickTracker(bus);
  const inputs = new InputTracker(bus);
  const visibility = new VisibilityTracker(bus);
  const navigation = new NavigationTracker(bus);
  // const network = new NetworkTracker(bus);
  const errors = new ErrorTracker(bus);

  return () => {
    stopRR();
    scroll.destroy();
    clicks.destroy();
    inputs.destroy();
    visibility.destroy();
    navigation.destroy();
    // network.destroy();
    errors.destroy();
  };
}
