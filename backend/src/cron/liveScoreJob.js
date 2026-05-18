"use strict";

const cron                   = require("node-cron");
const { broadcastLiveMatches } = require("../sockets/liveSocket");
const { delCache }           = require("../db/redis");

/**
 * Starts the live-score polling cron job.
 * Runs every 30 seconds, busts the live cache, then broadcasts to all clients.
 *
 * @param {import("socket.io").Server} io
 */
function startLiveScoreJob(io) {
  // "*/30 * * * * *" = every 30 seconds (6-part cron with seconds)
  cron.schedule("*/30 * * * * *", async () => {
    // Bust the cache so the next fetch hits the API
    await delCache("live:all");
    await broadcastLiveMatches(io);
    console.log(`[Cron] Live scores refreshed at ${new Date().toISOString()}`);
  });

  console.log("✅ Live score cron job started (every 30s)");
}

module.exports = { startLiveScoreJob };
