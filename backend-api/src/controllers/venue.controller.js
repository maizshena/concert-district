// src/controllers/venue.controller.js
// handler request crud venue

const venueService = require("../services/venue.service");
const { success, error } = require("../utils/response");

async function create(req, res) {
  const { name, location, capacity, rental_price_per_day, image_url } =
    req.body;
  if (!name || !location || !capacity || !rental_price_per_day) {
    return error(
      res,
      "name, location, capacity, dan rental_price_per_day wajib diisi",
      400,
    );
  }
  const venue = await venueService.createVenue({
    name,
    location,
    capacity: Number(capacity),
    rental_price_per_day: Number(rental_price_per_day),
    image_url,
  });
  return success(res, "venue berhasil dibuat", venue, 201);
}

async function list(req, res) {
  const venues = await venueService.getVenues();
  return success(res, "daftar venue berhasil diambil", venues);
}

async function detail(req, res) {
  const venue = await venueService.getVenueById(Number(req.params.id));
  return success(res, "detail venue berhasil diambil", venue);
}

async function update(req, res) {
  const venue = await venueService.updateVenue(Number(req.params.id), req.body);
  return success(res, "venue berhasil diperbarui", venue);
}

async function remove(req, res) {
  await venueService.deleteVenue(Number(req.params.id));
  return success(res, "venue berhasil dihapus");
}

module.exports = { create, list, detail, update, remove };
