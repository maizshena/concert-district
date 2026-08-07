// src/controllers/ticket.controller.js
// handler request validasi tiket

const ticketService = require("../services/ticket.service");
const { success, error } = require("../utils/response");

async function validate(req, res) {
  const { ticket_code } = req.body;
  if (!ticket_code) {
    return error(res, "kode tiket wajib diisi", 400);
  }

  try {
    const ticket = await ticketService.validateTicket(ticket_code);
    return success(res, "tiket valid, akses diterima", ticket);
  } catch (err) {
    return error(res, err.message, err.statusCode || 400, err.data || null);
  }
}

module.exports = { validate };
