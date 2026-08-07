// src/routes/artist.routes.js
// definisi endpoint artist

const express = require("express");
const router = express.Router();
const controller = require("../controllers/artist.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get("/", controller.list);
router.get("/:id", controller.detail);
router.post("/", authenticate, authorize("ADMIN"), controller.create);
router.patch("/:id", authenticate, authorize("ADMIN"), controller.update);
router.delete("/:id", authenticate, authorize("ADMIN"), controller.remove);

module.exports = router;
