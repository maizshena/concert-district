'use client';

import { useState } from 'react';
import { createVenue, updateVenue, deleteVenue } from '@/actions/venues.actions';

export default function VenueClient({ venues }) {
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(formData) {
    setErrorMsg('');
    try {
      if (editing) {
        await updateVenue(editing.id, formData);
      } else {
        await createVenue(formData);
      }
      setShowForm(false);
      setEditing(null);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('yakin hapus venue ini?')) return;
    try {
      await deleteVenue(id);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Venue</h1>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="rounded bg-gray-900 px-4 py-2 text-sm text-white"
        >
          + Tambah Venue
        </button>
      </div>

      {showForm && (
        <form
          action={handleSubmit}
          className="mb-6 grid grid-cols-2 gap-4 rounded-lg bg-white p-6 shadow"
        >
          {errorMsg && <p className="col-span-2 text-sm text-red-600">{errorMsg}</p>}

          <input name="name" placeholder="Nama venue" defaultValue={editing?.name}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="location" placeholder="Lokasi" defaultValue={editing?.location}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="capacity" type="number" placeholder="Kapasitas" defaultValue={editing?.capacity}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="rental_price_per_day" type="number" placeholder="Harga sewa/hari"
            defaultValue={editing?.rental_price_per_day} required className="rounded border px-3 py-2 text-sm" />
          <input name="image_url" placeholder="URL gambar (opsional, dari /uploads)"
            defaultValue={editing?.image_url} className="col-span-2 rounded border px-3 py-2 text-sm" />

          <div className="col-span-2 flex gap-2">
            <button type="submit" className="rounded bg-gray-900 px-4 py-2 text-sm text-white">
              Simpan
            </button>
            <button type="button" onClick={() => setShowForm(false)}
              className="rounded border px-4 py-2 text-sm">
              Batal
            </button>
          </div>
        </form>
      )}

      <table className="w-full rounded-lg bg-white shadow">
        <thead>
          <tr className="border-b text-left text-sm text-gray-500">
            <th className="p-3">Nama</th>
            <th className="p-3">Lokasi</th>
            <th className="p-3">Kapasitas</th>
            <th className="p-3">Harga Sewa</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {venues.map((v) => (
            <tr key={v.id} className="border-b text-sm">
              <td className="p-3">{v.name}</td>
              <td className="p-3">{v.location}</td>
              <td className="p-3">{v.capacity.toLocaleString('id-ID')}</td>
              <td className="p-3">Rp {Number(v.rental_price_per_day).toLocaleString('id-ID')}</td>
              <td className="p-3">
                <button onClick={() => { setEditing(v); setShowForm(true); }}
                  className="mr-2 text-blue-600">Ubah</button>
                <button onClick={() => handleDelete(v.id)} className="text-red-600">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}