require('dotenv').config();
const app = require('./app');
const startExpireOrdersJob = require('./jobs/expireOrders.job');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server berjalan di port ${PORT}`);
  startExpireOrdersJob();
});