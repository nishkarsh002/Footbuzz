"use strict";

const svc = require("../services/footballService");

/**
 * GET /api/leagues/:id
 */
async function getLeagueById(req, res, next) {
  try {
    const { id } = req.params;
    const data   = await svc.getLeagueById(id);

    if (!data || (Array.isArray(data) && data.length === 0)) {
      return res.status(404).json({ success: false, message: "League not found" });
    }

    res.json({ success: true, data: Array.isArray(data) ? data[0] : data });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/leagues/:id/standings?season=2024
 */
async function getStandings(req, res, next) {
  try {
    const { id }   = req.params;
    const season   = parseInt(req.query.season ?? String(new Date().getFullYear()), 10);
    const data     = await svc.getStandings(id, season);

    // API-Football nests standings: response[0].league.standings[0]
    const standings =
      data?.[0]?.league?.standings?.[0] ?? data ?? [];

    res.json({ success: true, data: standings });
  } catch (err) {
    next(err);
  }
}

module.exports = { getLeagueById, getStandings };
