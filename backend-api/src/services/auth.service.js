// src/services/auth.service.js
// logika bisnis autentikasi dan otp

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../config/db");
const { generateOtp } = require("../utils/generateCode");
const { sendOtpEmail } = require("../config/mailer");

async function registerUser({ name, email, password }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const err = new Error("email sudah terdaftar");
    err.statusCode = 409;
    throw err;
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashed },
  });

  const code = generateOtp();
  const expires_at = new Date(Date.now() + 10 * 60 * 1000);
  await prisma.oTP.create({
    data: { user_id: user.id, code, expires_at },
  });

  await sendOtpEmail(email, code);

  return { id: user.id, email: user.email };
}

async function verifyOtp({ email, code }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const err = new Error("pengguna tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }

  const otp = await prisma.oTP.findFirst({
    where: { user_id: user.id, code },
    orderBy: { created_at: "desc" },
  });

  if (!otp) {
    const err = new Error("kode otp tidak valid");
    err.statusCode = 400;
    throw err;
  }

  if (otp.expires_at < new Date()) {
    const err = new Error("kode otp sudah kadaluarsa");
    err.statusCode = 400;
    throw err;
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { is_verified: true },
  });

  return true;
}

async function loginUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const err = new Error("email atau password salah");
    err.statusCode = 401;
    throw err;
  }

  if (!user.is_verified) {
    const err = new Error("akun belum diverifikasi");
    err.statusCode = 403;
    throw err;
  }

    async function getMe(userId) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          is_verified: true,
          created_at: true,
        },
      });
      if (!user) {
        const err = new Error("pengguna tidak ditemukan");
        err.statusCode = 404;
        throw err;
      }
      return user;
    }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    const err = new Error("email atau password salah");
    err.statusCode = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN },
  );

  return { token, user: { id: user.id, name: user.name, role: user.role } };
}

async function resendOtp({ email }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const err = new Error("pengguna tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }
  if (user.is_verified) {
    const err = new Error("akun sudah terverifikasi");
    err.statusCode = 400;
    throw err;
  }

  const lastOtp = await prisma.oTP.findFirst({
    where: { user_id: user.id },
    orderBy: { created_at: "desc" },
  });

  if (lastOtp && Date.now() - lastOtp.created_at.getTime() < 60 * 1000) {
    const err = new Error(
      "mohon tunggu sebentar sebelum meminta kode otp baru",
    );
    err.statusCode = 429;
    throw err;
  }

  const code = generateOtp();
  const expires_at = new Date(Date.now() + 10 * 60 * 1000);
  await prisma.oTP.create({ data: { user_id: user.id, code, expires_at } });
  await sendOtpEmail(email, code);

  return true;
}

module.exports = { registerUser, verifyOtp, loginUser, getMe, resendOtp };