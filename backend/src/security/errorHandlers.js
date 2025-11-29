export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  console.error("Server Error:", err && err.stack ? err.stack : err);

  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Internal Server Error",
  });
}