// src/services/ticket.service.js
// logika validasi tiket di gate

const prisma = require("../config/db");

async function validateTicket(ticketCode) {
  const ticket = await prisma.ticket.findUnique({
    where: { ticket_code: ticketCode },
  });

  if (!ticket) {
    const err = new Error("kode tiket tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }

  if (ticket.is_used) {
    const err = new Error("tiket sudah pernah digunakan");
    err.statusCode = 400;
    err.data = { used_at: ticket.used_at };
    throw err;
  }

  const updated = await prisma.ticket.update({
    where: { id: ticket.id },
    data: { is_used: true, used_at: new Date() },
  });

  return updated;
}

module.exports = { validateTicket };
