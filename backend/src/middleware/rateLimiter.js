"use strict";

/**
 * Simple in-memory rate limiter.
 * Limits each IP to `maxRequests` per `windowMs`.
 */
function createRateLimiter({ windowMs = 60_000, maxRequests = 100 } = {}) {
  const hits = new Map();

  // Clean up old entries every window
  setInterval(() => hits.clear(), windowMs).unref();

  return function rateLimiter(req, res, next) {
    const ip    = req.ip ?? "unknown";
    const count = (hits.get(ip) ?? 0) + 1;
    hits.set(ip, count);

    if (count > maxRequests) {
      return res
        .status(429)
        .json({ success: false, message: "Too many requests. Slow down." });
    }
    next();
  };
}

module.exports = createRateLimiter;
