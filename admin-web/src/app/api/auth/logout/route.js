// src/app/api/auth/logout/route.js
// hapus cookie token saat logout

import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({
    status: "success",
    message: "logout berhasil",
    data: null,
  });
  res.cookies.delete("token");
  return res;
}
