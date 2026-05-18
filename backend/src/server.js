"use strict";

const express      = require("express");
const http         = require("http");
const cors         = require("cors");
const { Server }   = require("socket.io");

const env              = require("./config/env");
const { connectDB }    = require("./db/mysql");
const { connectRedis } = require("./db/redis");
const errorHandler     = require("./middleware/errorHandler");
const createRateLimiter = require("./middleware/rateLimiter");

const matchRoutes  = require("./routes/matchRoutes");
const leagueRoutes = require("./routes/leagueRoutes");
const teamRoutes   = require("./routes/teamRoutes");
const playerRoutes = require("./routes/playerRoutes");

const { initSocket }       = require("./sockets/liveSocket");
const { startLiveScoreJob } = require("./cron/liveScoreJob");

// ─── App setup ────────────────────────────────────────────────────────────────

const app    = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin:  "*",
    methods: ["GET", "POST"],
  },
});

// ─── Global middleware ────────────────────────────────────────────────────────

app.use(cors());
app.use(express.json());
app.use(createRateLimiter({ windowMs: 60_000, maxRequests: 200 }));

// ─── Routes ───────────────────────────────────────────────────────────────────

app.get("/", (_req, res) => res.json({ message: "⚽ FootBuzz API running" }));

app.use("/api/matches", matchRoutes);
app.use("/api/leagues", leagueRoutes);
app.use("/api/teams",   teamRoutes);
app.use("/api/players", playerRoutes);

// ─── 404 handler ─────────────────────────────────────────────────────────────

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ─── Error handler ────────────────────────────────────────────────────────────

app.use(errorHandler);

// ─── Socket.IO ────────────────────────────────────────────────────────────────

initSocket(io);

// ─── Start ────────────────────────────────────────────────────────────────────

async function start() {
  await connectDB();
  await connectRedis();

  server.listen(env.port, () => {
    console.log(`🚀 Server running on http://localhost:${env.port}`);
    console.log(`   Environment: ${env.nodeEnv}`);
  });

  startLiveScoreJob(io);
}

start().catch((err) => {
  console.error("Fatal startup error:", err);
  process.exit(1);
});
