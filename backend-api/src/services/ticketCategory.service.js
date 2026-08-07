// src/services/ticketCategory.service.js
// logika bisnis crud kategori tiket

const prisma = require("../config/db");

async function createTicketCategory({ event_id, category_name, price, quota }) {
  const event = await prisma.event.findUnique({ where: { id: event_id } });
  if (!event) {
    const err = new Error("event tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }

  return prisma.ticketCategory.create({
    data: { event_id, category_name, price, quota },
  });
}

async function getTicketCategories({ event_id }) {
  const where = {};
  if (event_id) where.event_id = Number(event_id);
  return prisma.ticketCategory.findMany({ where, orderBy: { id: "asc" } });
}

async function getTicketCategoryById(id) {
  const category = await prisma.ticketCategory.findUnique({ where: { id } });
  if (!category) {
    const err = new Error("kategori tiket tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }
  return category;
}

async function updateTicketCategory(id, data) {
  const category = await getTicketCategoryById(id);
  if (data.quota !== undefined && Number(data.quota) < category.sold) {
    const err = new Error(
      "kuota tidak boleh kurang dari jumlah tiket yang sudah terjual",
    );
    err.statusCode = 400;
    throw err;
  }
  return prisma.ticketCategory.update({ where: { id }, data });
}

async function deleteTicketCategory(id) {
  const category = await getTicketCategoryById(id);
  if (category.sold > 0) {
    const err = new Error(
      "kategori tiket tidak bisa dihapus karena sudah ada yang terjual",
    );
    err.statusCode = 400;
    throw err;
  }
  return prisma.ticketCategory.delete({ where: { id } });
}

module.exports = {
  createTicketCategory,
  getTicketCategories,
  getTicketCategoryById,
  updateTicketCategory,
  deleteTicketCategory,
};
