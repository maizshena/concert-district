// src/utils/generateCode.js
// generator otp dan kode tiket unik

const crypto = require("crypto");

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function generateTicketCode() {
  const segment = () =>
    crypto.randomBytes(2).toString("hex").toUpperCase().slice(0, 4);
  return `${segment()}-${segment()}-${segment()}`;
}

function generateOrderNumber() {
  const date = new Date();
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `INV-${y}${m}${d}-${rand}`;
}

module.exports = { generateOtp, generateTicketCode, generateOrderNumber };
