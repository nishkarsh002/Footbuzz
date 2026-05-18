"use strict";

const svc = require("../services/footballService");

/**
 * GET /api/players/:id?season=2024
 */
async function getPlayerById(req, res, next) {
  try {
    const { id } = req.params;
    const season = parseInt(
      req.query.season ?? String(new Date().getFullYear()),
      10
    );
    const data = await svc.getPlayerById(id, season);

    if (!data || (Array.isArray(data) && data.length === 0)) {
      return res.status(404).json({ success: false, message: "Player not found" });
    }

    // API-Football returns { player: {...}, statistics: [...] }
    const item = Array.isArray(data) ? data[0] : data;
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}

module.exports = { getPlayerById };
