import { getDeviceInfo, getScreenResolution } from './utils/sessionInfo.js';
import { updateLastActivity } from './session.js';

const BATCH_SIZE = 10;
const TIME_WINDOW = 5000;
const MAX_RETRIES = 3;

const API_URL = "http://localhost:5000/api/sessions/track";

let retryCount = 0;

export function bufferEvent(event) {
  window.__TRACKER_BATCH__ = window.__TRACKER_BATCH__ || [];
  window.__TRACKER_BATCH__.push(event);
  updateLastActivity();
}

export function sendBatch() {
  const queue = window.__TRACKER_BATCH__;

  if (!queue || queue.length === 0) return;

  const batch = queue.splice(0, BATCH_SIZE);

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sessionId: window.__TRACKER_SESSION__,
      events: batch,
      device_info: getDeviceInfo(),
      screen_resolution: getScreenResolution(),
    }),
  })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      retryCount = 0;
    })
    .catch((err) => {
      console.error("Sending batch failed:", err);

      window.__TRACKER_BATCH__ = batch.concat(window.__TRACKER_BATCH__ || []);

      if (retryCount < MAX_RETRIES) {
        retryCount++;
        setTimeout(sendBatch, retryCount * 1000);
      } else {
        console.warn("Max retries reached, dropping batch");
        retryCount = 0;
      }
    });
}

setInterval(sendBatch, TIME_WINDOW);

