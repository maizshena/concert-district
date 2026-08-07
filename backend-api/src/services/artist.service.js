// src/services/artist.service.js
// logika bisnis crud artist

const prisma = require("../config/db");

async function createArtist(data) {
  return prisma.artist.create({ data });
}

async function getArtists() {
  return prisma.artist.findMany({ orderBy: { id: "desc" } });
}

async function getArtistById(id) {
  const artist = await prisma.artist.findUnique({ where: { id } });
  if (!artist) {
    const err = new Error("artist tidak ditemukan");
    err.statusCode = 404;
    throw err;
  }
  return artist;
}

async function updateArtist(id, data) {
  await getArtistById(id);
  return prisma.artist.update({ where: { id }, data });
}

async function deleteArtist(id) {
  await getArtistById(id);
  const linkedCount = await prisma.eventArtist.count({
    where: { artist_id: id },
  });
  if (linkedCount > 0) {
    const err = new Error(
      "artist tidak bisa dihapus karena masih terhubung ke event",
    );
    err.statusCode = 400;
    throw err;
  }
  return prisma.artist.delete({ where: { id } });
}

module.exports = {
  createArtist,
  getArtists,
  getArtistById,
  updateArtist,
  deleteArtist,
};
