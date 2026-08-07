// src/config/mailer.js
// transporter nodemailer untuk kirim otp dan tiket

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendOtpEmail(to, code) {
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject: "Kode Verifikasi Concert District",
    html: `<p>Kode OTP anda adalah <b>${code}</b>. Berlaku 10 menit.</p>`,
  });
}

async function sendTicketEmail(to, order, qrBufferList) {
  const attachments = qrBufferList.map((item, idx) => ({
    filename: `ticket-${idx + 1}.png`,
    content: item.buffer,
    cid: `qr${idx}`,
  }));

  const ticketHtml = qrBufferList
    .map(
      (item, idx) =>
        `<p>Kode Tiket: ${item.code}</p><img src="cid:qr${idx}" />`,
    )
    .join("<hr/>");

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject: `Tiket Anda - ${order.order_number}`,
    html: `<p>Pembayaran berhasil untuk pesanan ${order.order_number}</p>${ticketHtml}`,
    attachments,
  });
}

module.exports = { sendOtpEmail, sendTicketEmail };
