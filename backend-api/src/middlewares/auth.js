// src/middlewares/auth.js
// verifikasi jwt dan pembatasan role

const jwt = require("jsonwebtoken");
const { error } = require("../utils/response");

function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return error(res, "token tidak ditemukan", 401);
  }

  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return error(res, "token tidak valid atau kadaluarsa", 401);
  }
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return error(res, "akses ditolak untuk role ini", 403);
    }
    next();
  };
}

module.exports = { authenticate, authorize };
