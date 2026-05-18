"use strict";

const mysql = require("mysql2/promise");
const env   = require("../config/env");

const pool = mysql.createPool({
  host:               env.db.host,
  port:               env.db.port,
  user:               env.db.user,
  password:           env.db.password,
  database:           env.db.name,
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  timezone:           "Z",
});

/**
 * Test the connection on startup and log the result.
 */
async function connectDB() {
  try {
    const conn = await pool.getConnection();
    console.log("✅ MySQL connected");
    conn.release();
  } catch (err) {
    console.error("❌ MySQL connection failed:", err.message);
    // Non-fatal — app can still serve cached/API data
  }
}

module.exports = { pool, connectDB };
