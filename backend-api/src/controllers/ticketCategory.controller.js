// src/controllers/ticketCategory.controller.js
// handler request crud kategori tiket

const ticketCategoryService = require("../services/ticketCategory.service");
const { success, error } = require("../utils/response");

async function create(req, res) {
  const { event_id, category_name, price, quota } = req.body;
  if (
    !event_id ||
    !category_name ||
    price === undefined ||
    quota === undefined
  ) {
    return error(
      res,
      "event_id, category_name, price, dan quota wajib diisi",
      400,
    );
  }
  const category = await ticketCategoryService.createTicketCategory({
    event_id: Number(event_id),
    category_name,
    price: Number(price),
    quota: Number(quota),
  });
  return success(res, "kategori tiket berhasil dibuat", category, 201);
}

async function list(req, res) {
  const { event_id } = req.query;
  const categories = await ticketCategoryService.getTicketCategories({
    event_id,
  });
  return success(res, "daftar kategori tiket berhasil diambil", categories);
}

async function detail(req, res) {
  const category = await ticketCategoryService.getTicketCategoryById(
    Number(req.params.id),
  );
  return success(res, "detail kategori tiket berhasil diambil", category);
}

async function update(req, res) {
  const category = await ticketCategoryService.updateTicketCategory(
    Number(req.params.id),
    req.body,
  );
  return success(res, "kategori tiket berhasil diperbarui", category);
}

async function remove(req, res) {
  await ticketCategoryService.deleteTicketCategory(Number(req.params.id));
  return success(res, "kategori tiket berhasil dihapus");
}

module.exports = { create, list, detail, update, remove };
