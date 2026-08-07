// src/controllers/auth.controller.js
// handler request autentikasi

const authService = require("../services/auth.service");
const { success, error } = require("../utils/response");

async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return error(res, "nama, email, dan password wajib diisi", 400);
  }
  const data = await authService.registerUser({ name, email, password });
  return success(
    res,
    "registrasi berhasil, silakan cek email untuk otp",
    data,
    201,
  );
}

async function verifyOtpHandler(req, res) {
  const { email, code } = req.body;
  if (!email || !code) {
    return error(res, "email dan kode otp wajib diisi", 400);
  }
  await authService.verifyOtp({ email, code });
  return success(res, "verifikasi berhasil");
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return error(res, "email dan password wajib diisi", 400);
  }
  const data = await authService.loginUser({ email, password });
  return success(res, "login berhasil", data);
}

async function me(req, res) {
  const user = await authService.getMe(req.user.id);
  return success(res, "data pengguna berhasil diambil", user);
}

async function resendOtpHandler(req, res) {
  const { email } = req.body;
  if (!email) {
    return error(res, "email wajib diisi", 400);
  }
  await authService.resendOtp({ email });
  return success(res, "kode otp baru telah dikirim ke email");
}

module.exports = { register, verifyOtpHandler, login, me, resendOtpHandler };