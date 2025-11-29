import rateLimit from 'express-rate-limit';

const TRACKER_RATE_LIMIT_WINDOW_MS = parseInt(process.env.TRACKER_RATE_WINDOW_MS || "60000", 10); // 1 min
const TRACKER_RATE_LIMIT_MAX = parseInt(process.env.TRACKER_RATE_MAX || "2000", 10);

const VIEWER_RATE_LIMIT_WINDOW_MS = parseInt(process.env.VIEWER_RATE_WINDOW_MS || "60000", 10);
const VIEWER_RATE_LIMIT_MAX = parseInt(process.env.VIEWER_RATE_MAX || "60", 10);

const GLOBAL_RATE_LIMIT_WINDOW_MS = parseInt(process.env.GLOBAL_RATE_WINDOW_MS || "900000", 10); // 15 min
const GLOBAL_RATE_LIMIT_MAX = parseInt(process.env.GLOBAL_RATE_MAX || "10000", 10);

export const trackLimiter = rateLimit({
  windowMs: TRACKER_RATE_LIMIT_WINDOW_MS,         // 1 min
  max: TRACKER_RATE_LIMIT_MAX,                   // Allow 2000 event per minute
  standardHeaders: true,       // RateLimit-* headers
  legacyHeaders: false,
  message: { error: "Too many tracking events" },
});

export const viewerLimiter = rateLimit({
  windowMs: VIEWER_RATE_LIMIT_WINDOW_MS,    // 1 min
  max: VIEWER_RATE_LIMIT_MAX,                // 60 requests per minute
  standardHeaders: true,  // RateLimit-* headers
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