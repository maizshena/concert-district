// src/app/dashboard/layout.jsx
// layout dashboard dengan pengecekan sesi server side

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/session";

export default function DashboardLayout({ children }) {
  const token = cookies().get("token")?.value;
  const payload = token ? verifyToken(token) : null;

  if (!payload || payload.role !== "ADMIN") {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-60 bg-gray-900 p-4 text-white">
        <h2 className="mb-6 text-lg font-semibold">Concert District</h2>
        <nav className="flex flex-col gap-2 text-sm">
          <a href="/dashboard" className="rounded px-2 py-1 hover:bg-gray-800">
            dashboard
          </a>
          <a
            href="/dashboard/venues"
            className="rounded px-2 py-1 hover:bg-gray-800"
          >
            venue
          </a>
          <a
            href="/dashboard/events"
            className="rounded px-2 py-1 hover:bg-gray-800"
          >
            event
          </a>
          <a
            href="/dashboard/artists"
            className="rounded px-2 py-1 hover:bg-gray-800"
          >
            artist
          </a>
          <a
            href="/dashboard/orders"
            className="rounded px-2 py-1 hover:bg-gray-800"
          >
            pesanan
          </a>
          <a
            href="/dashboard/gate"
            className="rounded px-2 py-1 hover:bg-gray-800"
          >
            validasi gate
          </a>
        </nav>
      </aside>
      <main className="flex-1 bg-gray-50 p-6">{children}</main>
    </div>
  );
}
