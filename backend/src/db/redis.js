"use strict";

const { createClient } = require("redis");
const env = require("../config/env");

const redisClient = createClient({
  socket: {
    host: env.redis.host,
    port: env.redis.port,
  },
  ...(env.redis.password ? { password: env.redis.password } : {}),
});

redisClient.on("error", (err) =>
  console.error("❌ Redis error:", err.message)
);

async function connectRedis() {
  try {
    await redisClient.connect();
    console.log("✅ Redis connected");
  } catch (err) {
    console.error("❌ Redis connection failed:", err.message);
    // Non-fatal — app falls back to direct API calls
  }
}

/**
 * Get a cached value. Returns null on miss or error.
 * @param {string} key
 * @returns {Promise<any|null>}
 */
async function getCache(key) {
  try {
    const raw = await redisClient.get(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Set a cached value with a TTL in seconds.
 * @param {string} key
 * @param {any} value
 * @param {number} ttl  seconds
 */
async function setCache(key, value, ttl) {
  try {
    await redisClient.setEx(key, ttl, JSON.stringify(value));
  } catch {
    // Silently ignore cache write failures
  }
}

/**
 * Delete a cached key.
 * @param {string} key
 */
async function delCache(key) {
  try {
    await redisClient.del(key);
  } catch {
    // Silently ignore
  }
}

module.exports = { redisClient, connectRedis, getCache, setCache, delCache };
