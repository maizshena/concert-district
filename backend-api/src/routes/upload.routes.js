// src/routes/upload.routes.js
// definisi endpoint upload media cloudinary

const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const controller = require("../controllers/upload.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  upload.single("image"),
  controller.uploadImage,
);

module.exports = router;
