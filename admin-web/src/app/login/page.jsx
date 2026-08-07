// src/app/login/page.jsx
// halaman form login admin

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (json.status !== "success") {
        setErrorMsg(json.message);
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setErrorMsg("terjadi kesalahan, coba lagi");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg bg-white p-8 shadow-md"
      >
        <h1 className="mb-6 text-xl font-semibold text-gray-800">
          Concert District Admin
        </h1>

        {errorMsg && (
          <p className="mb-4 rounded bg-red-50 p-2 text-sm text-red-600">
            {errorMsg}
          </p>
        )}

        <label className="mb-1 block text-sm text-gray-600">Email</label>
        <input
          type="email"
          required
          className="mb-4 w-full rounded border px-3 py-2 text-sm"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label className="mb-1 block text-sm text-gray-600">Password</label>
        <input
          type="password"
          required
          className="mb-6 w-full rounded border px-3 py-2 text-sm"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-gray-900 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {loading ? "memproses..." : "masuk"}
        </button>
      </form>
    </div>
  );
}
