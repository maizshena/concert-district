// src/app/api/auth/login/route.js
// proxy login ke backend lalu set httponly cookie

import { NextResponse } from "next/server";
import api from "@/lib/api";

export async function POST(request) {
  const body = await request.json();

  try {
    const response = await api.post("/auth/login", body);
    const { token, user } = response.data.data;

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { status: "error", message: "akun ini bukan admin", data: null },
        { status: 403 },
      );
    }

    const res = NextResponse.json({
      status: "success",
      message: "login berhasil",
      data: { user },
    });

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    const message = err.response?.data?.message || "login gagal";
    const code = err.response?.status || 500;
    return NextResponse.json(
      { status: "error", message, data: null },
      { status: code },
    );
  }
}
