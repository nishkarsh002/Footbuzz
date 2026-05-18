"use strict";

const { Router } = require("express");
const ctrl       = require("../controllers/matchController");

const router = Router();

router.get("/live",  ctrl.getLiveMatches);   // GET /api/matches/live
router.get("/",      ctrl.getMatchesByDate); // GET /api/matches?date=YYYY-MM-DD
router.get("/:id",   ctrl.getMatchById);     // GET /api/matches/:id

module.exports = router;
