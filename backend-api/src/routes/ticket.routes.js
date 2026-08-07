// src/routes/ticket.routes.js
// definisi endpoint validasi tiket gate

const express = require("express");
const router = express.Router();
const controller = require("../controllers/ticket.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.post("/validate", authenticate, authorize("ADMIN"), controller.validate);

module.exports = router;
