import { initSession, getSessionId } from "./session.js";
import { sendBatch } from "./transport.js";
import { startRecorder } from "./recorder/startRecorder.js";

const MAX_DURATION_MS = 30 * 60 * 1000;

let stopAll = null;
let maxDurationTimeoutId = null;

function endRecordingSession(reason) {
  console.log("Recording ended:", reason);

  if (stopAll) stopAll();
  stopAll = null;

  if (maxDurationTimeoutId) clearTimeout(maxDurationTimeoutId);
  maxDurationTimeoutId = null;

  sendBatch();
  window.__RRWEB_RECORDING_ACTIVE__ = false;
}

function startRecording() {
  if (stopAll) return;

  stopAll = startRecorder();

  maxDurationTimeoutId = setTimeout(() => {
    endRecordingSession("Max duration reached");
  }, MAX_DURATION_MS);

  window.__RRWEB_RECORDING_ACTIVE__ = true;
  console.log("Recording started");
}

const Tracker = {
  init() {
    initSession();

    if (document.readyState === "complete" || document.readyState === "interactive") {
      startRecording();
    } else {
      window.addEventListener("load", startRecording);
    }
  },
  startRecording,
  endRecordingSession,
  getSessionId,
};

export default Tracker;
