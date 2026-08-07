// src/lib/session.js
// helper baca dan verifikasi jwt dari cookie server side

import jwt from "jsonwebtoken";

function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return null;
  }
}

export { verifyToken };
