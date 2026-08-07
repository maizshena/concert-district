// src/routes/index.js
// gabungan seluruh router

const express = require("express");
const router = express.Router();

router.use("/auth", require("./auth.routes"));
router.use("/venues", require("./venue.routes"));
router.use("/artists", require("./artist.routes"));
router.use("/events", require("./event.routes"));
router.use("/ticket-categories", require("./ticketCategory.routes"));
router.use("/orders", require("./order.routes"));
router.use("/tickets", require("./ticket.routes"));
router.use("/uploads", require("./upload.routes"));

module.exports = router;
