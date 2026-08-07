// src/controllers/order.controller.js
// handler request pemesanan

const orderService = require("../services/order.service");
const { success, error } = require("../utils/response");

async function create(req, res) {
  const { items } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) {
    return error(res, "item pesanan wajib diisi", 400);
  }
  const order = await orderService.createOrder({ userId: req.user.id, items });
  return success(res, "pesanan berhasil dibuat", order, 201);
}

async function cancel(req, res) {
  const orderId = Number(req.params.id);
  const order = await orderService.cancelOrder({
    orderId,
    userId: req.user.id,
  });
  return success(res, "pesanan dibatalkan", order);
}

async function pay(req, res) {
  const orderId = Number(req.params.id);
  const order = await orderService.payOrder({ orderId, userId: req.user.id });
  return success(
    res,
    "pembayaran berhasil, tiket telah dikirim ke email",
    order,
  );
}

async function list(req, res) {
  const { status, page, limit } = req.query;
  const data = await orderService.listOrders({ status, page, limit });
  return success(res, "daftar pesanan berhasil diambil", data);
}

async function detail(req, res) {
  const order = await orderService.getOrderDetail(Number(req.params.id));
  return success(res, "detail pesanan berhasil diambil", order);
}

module.exports = { create, cancel, pay, list, detail };