// src/controllers/upload.controller.js
// handler request upload media

const { success, error } = require("../utils/response");

async function uploadImage(req, res) {
  if (!req.file) {
    return error(res, "file gambar wajib diunggah", 400);
  }
  return success(res, "unggah berhasil", { url: req.file.path });
}

module.exports = { uploadImage };
