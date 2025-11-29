
import { updateLastActivity } from '../session.js';
export function sendEvent(event) {
  window.__TRACKER_BATCH__ = window.__TRACKER_BATCH__ || [];
  updateLastActivity();
  window.__TRACKER_BATCH__.push(event);
}



