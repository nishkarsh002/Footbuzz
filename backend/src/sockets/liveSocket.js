"use strict";

const { getLiveFixtures } = require("../services/footballService");

/**
 * Attaches Socket.IO event handlers to the server.
 * @param {import("socket.io").Server} io
 */
function initSocket(io) {
  io.on("connection", (socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`);

    // Send current live matches immediately on connect
    getLiveFixtures()
      .then((data) => socket.emit("liveMatches", data))
      .catch((err) => console.error("[Socket] Initial emit failed:", err.message));

    socket.on("disconnect", () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
    });
  });
}

/**
 * Broadcast updated live matches to all connected clients.
 * Called by the cron job.
 * @param {import("socket.io").Server} io
 */
async function broadcastLiveMatches(io) {
  try {
    const data = await getLiveFixtures();
    io.emit("liveMatches", data);
  } catch (err) {
    console.error("[Socket] Broadcast failed:", err.message);
  }
}

module.exports = { initSocket, broadcastLiveMatches };
