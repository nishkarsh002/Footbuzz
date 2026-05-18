"use strict";

const { Router } = require("express");
const ctrl       = require("../controllers/playerController");

const router = Router();

router.get("/:id", ctrl.getPlayerById); // GET /api/players/:id?season=2024

module.exports = router;
