// src/config/db.js
// koneksi prisma client tunggal untuk seluruh aplikasi

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

module.exports = prisma;
