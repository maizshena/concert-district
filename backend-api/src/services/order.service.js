// src/services/order.service.js
// logika bisnis pemesanan tiket dan pembayaran

const prisma = require('../config/db');
const QRCode = require('qrcode');
const { generateTicketCode, generateOrderNumber } = require('../utils/generateCode');
const { sendTicketEmail } = require('../config/mailer');

async function createOrder({ userId, items }) {
  return prisma.$transaction(async (tx) => {
    let total = 0;
    const categoryChecks = [];

    for (const item of items) {
      const category = await tx.ticketCategory.findUnique({
        where: { id: item.ticket_category_id },
      });
      if (!category) {
        const err = new Error('kategori tiket tidak ditemukan');
        err.statusCode = 404;
        throw err;
      }
      const available = category.quota - category.sold;
      if (available < item.quantity) {
        const err = new Error(`kuota tidak cukup untuk ${category.category_name}`);
        err.statusCode = 400;
        throw err;
      }
      total += Number(category.price) * item.quantity;
      categoryChecks.push({ category, quantity: item.quantity });
    }

    const order = await tx.order.create({
      data: {
        order_number: generateOrderNumber(),
        user_id: userId,
        total_amount: total,
        status: 'PENDING',
        expires_at: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    for (const check of categoryChecks) {
      await tx.ticketCategory.update({
        where: { id: check.category.id },
        data: { sold: { increment: check.quantity } },
      });

      for (let i = 0; i < check.quantity; i += 1) {
        await tx.ticket.create({
          data: {
            order_id: order.id,
            ticket_category_id: check.category.id,
            ticket_code: `PENDING-${order.id}-${check.category.id}-${i}`,
          },
        });
      }
    }

    return order;
  });
}

async function cancelOrder({ orderId, userId }) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.user_id !== userId) {
    const err = new Error('pesanan tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }
  if (order.status !== 'PENDING') {
    const err = new Error('pesanan tidak dapat dibatalkan');
    err.statusCode = 400;
    throw err;
  }

  return prisma.order.update({
    where: { id: orderId },
    data: { status: 'CANCELLED' },
  });
}

async function payOrder({ orderId, userId }) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { user: true },
  });

  if (!order || order.user_id !== userId) {
    const err = new Error('pesanan tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }
  if (order.status !== 'PENDING') {
    const err = new Error('pesanan tidak dapat dibayar');
    err.statusCode = 400;
    throw err;
  }
  if (order.expires_at < new Date()) {
    await prisma.order.update({ where: { id: orderId }, data: { status: 'CANCELLED' } });
    const err = new Error('pesanan sudah kadaluarsa');
    err.statusCode = 400;
    throw err;
  }

  const ticketsData = await prisma.ticket.findMany({ where: { order_id: orderId } });

  const qrList = [];
  for (const ticket of ticketsData) {
    const code = generateTicketCode();
    await prisma.ticket.update({ where: { id: ticket.id }, data: { ticket_code: code } });
    const buffer = await QRCode.toBuffer(code);
    qrList.push({ code, buffer });
  }

  const updated = await prisma.order.update({
    where: { id: orderId },
    data: { status: 'PAID' },
  });

  await sendTicketEmail(order.user.email, order, qrList);

  return updated;
}

async function listOrders({ status, page = 1, limit = 20 }) {
  const where = {};
  if (status) where.status = status;

  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        tickets: true,
      },
      orderBy: { created_at: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.order.count({ where }),
  ]);

  return { orders, total, page: Number(page), limit: Number(limit) };
}

async function getOrderDetail(orderId) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      user: { select: { id: true, name: true, email: true } },
      tickets: { include: { ticketCategory: true } },
    },
  });
  if (!order) {
    const err = new Error('pesanan tidak ditemukan');
    err.statusCode = 404;
    throw err;
  }
  return order;
}

async function expirePendingOrders() {
  const expiredOrders = await prisma.order.findMany({
    where: { status: 'PENDING', expires_at: { lt: new Date() } },
    include: { tickets: true },
  });

  for (const order of expiredOrders) {
    await prisma.$transaction(async (tx) => {
      for (const ticket of order.tickets) {
        await tx.ticketCategory.update({
          where: { id: ticket.ticket_category_id },
          data: { sold: { decrement: 1 } },
        });
      }
      await tx.order.update({
        where: { id: order.id },
        data: { status: 'CANCELLED' },
      });
    });
  }

  return expiredOrders.length;
}

module.exports = {
  createOrder,
  cancelOrder,
  payOrder,
  expirePendingOrders,
  listOrders,
  getOrderDetail,
};