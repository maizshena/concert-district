// src/controllers/artist.controller.js
// handler request crud artist

const artistService = require("../services/artist.service");
const { success, error } = require("../utils/response");

async function create(req, res) {
  const { name, bio, photo_url } = req.body;
  if (!name) {
    return error(res, "name wajib diisi", 400);
  }
  const artist = await artistService.createArtist({ name, bio, photo_url });
  return success(res, "artist berhasil dibuat", artist, 201);
}

async function list(req, res) {
  const artists = await artistService.getArtists();
  return success(res, "daftar artist berhasil diambil", artists);
}

async function detail(req, res) {
  const artist = await artistService.getArtistById(Number(req.params.id));
  return success(res, "detail artist berhasil diambil", artist);
}

async function update(req, res) {
  const artist = await artistService.updateArtist(
    Number(req.params.id),
    req.body,
  );
  return success(res, "artist berhasil diperbarui", artist);
}

async function remove(req, res) {
  await artistService.deleteArtist(Number(req.params.id));
  return success(res, "artist berhasil dihapus");
}

module.exports = { create, list, detail, update, remove };
