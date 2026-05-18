"use strict";

const svc = require("../services/footballService");

/**
 * GET /api/matches/live
 */
async function getLiveMatches(req, res, next) {
  try {
    const data = await svc.getLiveFixtures();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/matches?date=YYYY-MM-DD
 */
async function getMatchesByDate(req, res, next) {
  try {
    const date = req.query.date ?? new Date().toISOString().split("T")[0];
    const data = await svc.getFixturesByDate(date);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/matches/:id
 */
async function getMatchById(req, res, next) {
  try {
    const { id } = req.params;
    const data   = await svc.getFixtureById(id);

    if (!data || (Array.isArray(data) && data.length === 0)) {
      return res.status(404).json({ success: false, message: "Match not found" });
    }

    res.json({ success: true, data: Array.isArray(data) ? data[0] : data });
  } catch (err) {
    next(err);
  }
}

module.exports = { getLiveMatches, getMatchesByDate, getMatchById };
