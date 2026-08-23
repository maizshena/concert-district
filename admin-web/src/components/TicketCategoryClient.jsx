'use client';

import { useState } from 'react';
import { createTicketCategory, updateTicketCategory, deleteTicketCategory } from '@/actions/ticketCategory.actions';

export default function TicketCategoryClient({ categories, events }) {
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  function eventTitle(eventId) {
    return events.find((e) => e.id === eventId)?.title || '-';
  }

  async function handleSubmit(formData) {
    setErrorMsg('');
    try {
      if (editing) {
        await updateTicketCategory(editing.id, formData);
      } else {
        await createTicketCategory(formData);
      }
      setShowForm(false);
      setEditing(null);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('yakin hapus kategori tiket ini?')) return;
    try {
      await deleteTicketCategory(id);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Kategori Tiket</h1>
        <button onClick={() => { setEditing(null); setShowForm(true); }}
          className="rounded bg-gray-900 px-4 py-2 text-sm text-white">
          + Tambah Kategori
        </button>
      </div>

      {showForm && (
        <form action={handleSubmit} className="mb-6 grid grid-cols-2 gap-4 rounded-lg bg-white p-6 shadow">
          {errorMsg && <p className="col-span-2 text-sm text-red-600">{errorMsg}</p>}

          <select name="event_id" defaultValue={editing?.event_id || ''} required disabled={!!editing}
            className="col-span-2 rounded border px-3 py-2 text-sm disabled:bg-gray-100">
            <option value="" disabled>Pilih Event</option>
            {events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
          </select>

          <input name="category_name" placeholder="Nama kategori (misal VIP)" defaultValue={editing?.category_name}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="price" type="number" placeholder="Harga" defaultValue={editing?.price}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="quota" type="number" placeholder="Kuota" defaultValue={editing?.quota}
            required className="rounded border px-3 py-2 text-sm" />

          <div className="col-span-2 flex gap-2">
            <button type="submit" className="rounded bg-gray-900 px-4 py-2 text-sm text-white">Simpan</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded border px-4 py-2 text-sm">Batal</button>
          </div>
        </form>
      )}

      <table className="w-full rounded-lg bg-white shadow">
        <thead>
          <tr className="border-b text-left text-sm text-gray-500">
            <th className="p-3">Event</th>
            <th className="p-3">Kategori</th>
            <th className="p-3">Harga</th>
            <th className="p-3">Kuota</th>
            <th className="p-3">Terjual</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id} className="border-b text-sm">
              <td className="p-3">{eventTitle(c.event_id)}</td>
              <td className="p-3">{c.category_name}</td>
              <td className="p-3">Rp {Number(c.price).toLocaleString('id-ID')}</td>
              <td className="p-3">{c.quota}</td>
              <td className="p-3">{c.sold}</td>
              <td className="p-3">
                <button onClick={() => { setEditing(c); setShowForm(true); }} className="mr-2 text-blue-600">Ubah</button>
                <button onClick={() => handleDelete(c.id)} className="text-red-600">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}