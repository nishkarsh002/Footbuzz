"use strict";

const svc = require("../services/footballService");

/**
 * GET /api/teams/:id
 */
async function getTeamById(req, res, next) {
  try {
    const { id } = req.params;
    const data   = await svc.getTeamById(id);

    if (!data || (Array.isArray(data) && data.length === 0)) {
      return res.status(404).json({ success: false, message: "Team not found" });
    }

    // API-Football returns { team: {...}, venue: {...} }
    const item = Array.isArray(data) ? data[0] : data;
    res.json({
      success: true,
      data: {
        ...item.team,
        venue: item.venue,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/teams/:id/fixtures?next=10
 */
async function getTeamFixtures(req, res, next) {
  try {
    const { id } = req.params;
    const next   = parseInt(req.query.next ?? "10", 10);
    const data   = await svc.getTeamFixtures(id, next);
    res.json({ success: true, data: data ?? [] });
  } catch (err) {
    next(err);
  }
}

module.exports = { getTeamById, getTeamFixtures };
