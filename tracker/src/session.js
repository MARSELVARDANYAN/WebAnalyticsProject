import { sendBatch } from './transport.js';
import Tracker from './index.js';

const SESSION_KEY = "__tracker_session_id";
const LAST_ACTIVITY_KEY = "__tracker_last_activity";
const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes

function generateUniqueId() {
  return "sess_" + Date.now() + "_" + Math.random().toString(36).slice(2);
}

export function initSession() {
  let sessionId = localStorage.getItem(SESSION_KEY);
  let lastActivity = parseInt(localStorage.getItem(LAST_ACTIVITY_KEY) || 0);
  const now = Date.now();

  if (!sessionId || now - lastActivity > INACTIVITY_TIMEOUT) {
    sessionId = generateUniqueId();
    console.log("New session created:", sessionId);
    localStorage.setItem(SESSION_KEY, sessionId);
  }

  window.__TRACKER_SESSION__ = sessionId;

  updateLastActivity();
  attachUserActivityListeners();
  startInactivityMonitor();
}

export function updateLastActivity() {
  localStorage.setItem(LAST_ACTIVITY_KEY, Date.now());
}

function attachUserActivityListeners() {
  const activityEvents = ["mousemove", "mousedown", "keydown", "scroll", "touchstart"];

  activityEvents.forEach(ev => {
    window.addEventListener(ev, updateLastActivity, { passive: true });
  });
}

function startInactivityMonitor() {
  setInterval(() => {
    const last = parseInt(localStorage.getItem(LAST_ACTIVITY_KEY) || 0);

    if (Date.now() - last > INACTIVITY_TIMEOUT) {
      console.warn("User inactive → New session");

      sendBatch();

      const newId = generateUniqueId();
      window.__TRACKER_SESSION__ = newId;
      localStorage.setItem(SESSION_KEY, newId);
      console.log("New session started automatically:", newId);

      Tracker.endRecordingSession("inactivity");
      Tracker.startRecording();
    }
  }, 10000); // check every 10 sec
}

export function getSessionId() {
  return window.__TRACKER_SESSION__;
}
