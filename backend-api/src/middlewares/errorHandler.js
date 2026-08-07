// src/middlewares/errorHandler.js
// penangkap error global express

const { error } = require("../utils/response");

function errorHandler(err, req, res, next) {
  console.error(err);
  const code = err.statusCode || 500;
  return error(res, err.message || "terjadi kesalahan pada server", code);
}

module.exports = errorHandler;
