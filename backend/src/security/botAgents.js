const BOT_USER_AGENTS = [
  "bot",
  "spider",
  "crawler",
  "curl",
  "wget",
  "headless",
  "phantom",
];


export function botDetectorMiddleware(req, res, next) {
  const ua = String(req.headers["user-agent"] || "").toLowerCase();

  for (const sub of BOT_USER_AGENTS) {
    if (ua.includes(sub)) {
      return res.status(429).json({ error: "Bot traffic blocked" });
    }
  }
  next();
}