// src/middlewares/rateLimiter.js
// pembatas jumlah request untuk endpoint sensitif

const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: {
    status: "error",
    message: "terlalu banyak percobaan, coba lagi nanti",
    data: null,
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { authLimiter };
