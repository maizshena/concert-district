'use client';

import { useState } from 'react';

export default function GateClient() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/gate/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticket_code: code }),
      });
      const json = await res.json();
      setResult({ ok: json.status === 'success', message: json.message, data: json.data });
    } catch (err) {
      setResult({ ok: false, message: 'terjadi kesalahan, coba lagi' });
    } finally {
      setLoading(false);
      setCode('');
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">Validasi Gate</h1>

      <form onSubmit={handleSubmit} className="mb-6 max-w-md rounded-lg bg-white p-6 shadow">
        <label className="mb-1 block text-sm text-gray-600">Kode Tiket</label>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="XXXX-XXXX-XXXX"
          required autoFocus className="mb-4 w-full rounded border px-3 py-2 text-sm" />
        <button type="submit" disabled={loading}
          className="w-full rounded bg-gray-900 py-2 text-sm text-white disabled:opacity-50">
          {loading ? 'memvalidasi...' : 'Validasi'}
        </button>
      </form>

      {result && (
        <div className={`max-w-md rounded-lg p-4 text-sm ${result.ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          <p className="font-medium">{result.ok ? '✓ Tiket Valid' : '✗ Tiket Ditolak'}</p>
          <p className="mt-1">{result.message}</p>
          {result.data?.used_at && (
            <p className="mt-1 text-xs">Sudah dipakai pada: {new Date(result.data.used_at).toLocaleString('id-ID')}</p>
          )}
        </div>
      )}
    </div>
  );
}