// src/controllers/event.controller.js
// handler request crud event

const eventService = require("../services/event.service");
const { success, error } = require("../utils/response");

async function create(req, res) {
  const {
    venue_id,
    title,
    slug,
    description,
    start_date,
    end_date,
    banner_url,
    artist_ids,
  } = req.body;
  if (!venue_id || !title || !slug || !start_date || !end_date) {
    return error(
      res,
      "venue_id, title, slug, start_date, dan end_date wajib diisi",
      400,
    );
  }
  const event = await eventService.createEvent({
    venue_id: Number(venue_id),
    title,
    slug,
    description,
    start_date: new Date(start_date),
    end_date: new Date(end_date),
    banner_url,
    artist_ids,
  });
  return success(res, "event berhasil dibuat", event, 201);
}

async function list(req, res) {
  const { is_closed, page, limit } = req.query;
  const data = await eventService.getEvents({ is_closed, page, limit });
  return success(res, "daftar event berhasil diambil", data);
}

async function detail(req, res) {
  const event = await eventService.getEventById(Number(req.params.id));
  return success(res, "detail event berhasil diambil", event);
}

async function update(req, res) {
  const body = { ...req.body };
  if (body.start_date) body.start_date = new Date(body.start_date);
  if (body.end_date) body.end_date = new Date(body.end_date);
  const event = await eventService.updateEvent(Number(req.params.id), body);
  return success(res, "event berhasil diperbarui", event);
}

async function remove(req, res) {
  await eventService.deleteEvent(Number(req.params.id));
  return success(res, "event berhasil dihapus");
}

module.exports = { create, list, detail, update, remove };
