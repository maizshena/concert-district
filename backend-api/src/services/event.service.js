// src/services/event.service.js
// logika bisnis crud event beserta relasi artist

const prisma = require("../config/db");

async function createEvent({
  venue_id,
  title,
  slug,
  description,
  start_date,
  end_date,
  banner_url,
  artist_ids,
}) {
  const venue = await prisma.venue.findUnique({ where: { id: venue_id } });
  if (!venue) {
    const err = new Error("venue tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }

  const existingSlug = await prisma.event.findUnique({ where: { slug } });
  if (existingSlug) {
    const err = new Error("slug sudah dipakai event lain");
    err.statusCode = 409;
    throw err;
  }

  return prisma.$transaction(async (tx) => {
    const event = await tx.event.create({
      data: {
        venue_id,
        title,
        slug,
        description,
        start_date,
        end_date,
        banner_url,
      },
    });

    if (artist_ids && artist_ids.length > 0) {
      await tx.eventArtist.createMany({
        data: artist_ids.map((artist_id) => ({
          event_id: event.id,
          artist_id,
        })),
      });
    }

    return event;
  });
}

async function getEvents({ is_closed, page = 1, limit = 20 }) {
  const where = {};
  if (is_closed !== undefined) where.is_closed = is_closed === "true";

  const skip = (Number(page) - 1) * Number(limit);

  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where,
      include: {
        venue: true,
        eventArtists: { include: { artist: true } },
        ticketCategories: true,
      },
      orderBy: { start_date: "asc" },
      skip,
      take: Number(limit),
    }),
    prisma.event.count({ where }),
  ]);

  return { events, total, page: Number(page), limit: Number(limit) };
}

async function getEventById(id) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      venue: true,
      eventArtists: { include: { artist: true } },
      ticketCategories: true,
    },
  });
  if (!event) {
    const err = new Error("event tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }
  return event;
}

async function updateEvent(id, data) {
  const { artist_ids, ...rest } = data;
  await getEventById(id);

  return prisma.$transaction(async (tx) => {
    const updated = await tx.event.update({ where: { id }, data: rest });

    if (artist_ids) {
      await tx.eventArtist.deleteMany({ where: { event_id: id } });
      if (artist_ids.length > 0) {
        await tx.eventArtist.createMany({
          data: artist_ids.map((artist_id) => ({ event_id: id, artist_id })),
        });
      }
    }

    return updated;
  });
}

async function deleteEvent(id) {
  await getEventById(id);
  return prisma.event.delete({ where: { id } });
}

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
