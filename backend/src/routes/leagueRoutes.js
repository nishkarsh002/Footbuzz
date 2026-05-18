"use strict";

const { Router } = require("express");
const ctrl       = require("../controllers/leagueController");

const router = Router();

router.get("/:id/standings", ctrl.getStandings);  // GET /api/leagues/:id/standings
router.get("/:id",           ctrl.getLeagueById); // GET /api/leagues/:id

module.exports = router;
