// src/jobs/expireOrders.job.js
// cron job pembatalan otomatis pesanan kadaluarsa

const cron = require("node-cron");
const orderService = require("../services/order.service");

function startExpireOrdersJob() {
  cron.schedule("*/5 * * * *", async () => {
    const count = await orderService.expirePendingOrders();
    if (count > 0) {
      console.log(`${count} pesanan kadaluarsa dibatalkan otomatis`);
    }
  });
}

module.exports = startExpireOrdersJob;
