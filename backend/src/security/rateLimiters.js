import rateLimit from "express-rate-limit";
import { parsePositiveIntEnv } from "../utils/safeHelper.js";
// TRACKER
const TRACKER_RATE_LIMIT_WINDOW_MS = parsePositiveIntEnv(
  "TRACKER_RATE_WINDOW_MS",
  60 * 1000 // 1 min
);

const TRACKER_RATE_LIMIT_MAX = parsePositiveIntEnv("TRACKER_RATE_MAX", 2000);

// VIEWER
const VIEWER_RATE_LIMIT_WINDOW_MS = parsePositiveIntEnv(
  "VIEWER_RATE_WINDOW_MS",
  60 * 1000 // 1 min
);

const VIEWER_RATE_LIMIT_MAX = parsePositiveIntEnv("VIEWER_RATE_MAX", 60);

// GLOBAL
const GLOBAL_RATE_LIMIT_WINDOW_MS = parsePositiveIntEnv(
  "GLOBAL_RATE_WINDOW_MS",
  15 * 60 * 1000 // 15 min
);

const GLOBAL_RATE_LIMIT_MAX = parsePositiveIntEnv("GLOBAL_RATE_MAX", 10_000);

export const trackLimiter = rateLimit({
  windowMs: TRACKER_RATE_LIMIT_WINDOW_MS, // 1 min
  max: TRACKER_RATE_LIMIT_MAX, // Allow 2000 event per minute
  standardHeaders: true, // RateLimit-* headers
  legacyHeaders: false,
  message: { error: "Too many tracking events" },
});

export const viewerLimiter = rateLimit({
  windowMs: VIEWER_RATE_LIMIT_WINDOW_MS, // 1 min
  max: VIEWER_RATE_LIMIT_MAX, // 60 requests per minute
  standardHeaders: true, // RateLimit-* headers
  legacyHeaders: false,
  message: { error: "Too many requests" },
});

export const globalRateLimiter = rateLimit({
  windowMs: GLOBAL_RATE_LIMIT_WINDOW_MS,
  max: GLOBAL_RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests (global). Please try later." },
});
