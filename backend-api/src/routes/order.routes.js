// src/routes/order.routes.js
// definisi endpoint pemesanan

const express = require("express");
const router = express.Router();
const controller = require("../controllers/order.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get("/", authenticate, authorize("ADMIN"), controller.list);
router.get("/:id", authenticate, authorize("ADMIN"), controller.detail);
router.post("/", authenticate, controller.create);
router.patch("/:id/cancel", authenticate, controller.cancel);
router.post("/:id/pay", authenticate, controller.pay);

module.exports = router;
