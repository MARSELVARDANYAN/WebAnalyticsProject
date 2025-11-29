export class EventBus {
  constructor(emit) {
    this.emit = emit;   // rrweb emit → bufferEvent
  }

  send(type, data) {
    this.emit({
      type,
      data,
      timestamp: Date.now(),
    });
  }
}
