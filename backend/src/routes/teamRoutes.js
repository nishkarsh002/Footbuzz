"use strict";

const { Router } = require("express");
const ctrl       = require("../controllers/teamController");

const router = Router();

router.get("/:id/fixtures", ctrl.getTeamFixtures); // GET /api/teams/:id/fixtures
router.get("/:id",          ctrl.getTeamById);     // GET /api/teams/:id

module.exports = router;
