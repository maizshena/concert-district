// src/routes/auth.routes.js
// definisi endpoint autentikasi

const express = require("express");
const router = express.Router();
const controller = require("../controllers/auth.controller");
const { authenticate } = require("../middlewares/auth");
const { authLimiter } = require("../middlewares/rateLimiter");

router.post("/register", authLimiter, controller.register);
router.post("/verify-otp", authLimiter, controller.verifyOtpHandler);
router.post("/resend-otp", authLimiter, controller.resendOtpHandler);
router.post("/login", authLimiter, controller.login);
router.get("/me", authenticate, controller.me);

module.exports = router;
