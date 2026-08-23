'use client';

import { useState } from 'react';
import { createEvent, updateEvent, deleteEvent } from '@/actions/event.actions';

function toDatetimeLocal(value) {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 16);
}

export default function EventClient({ events, venues, artists }) {
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const editingArtistIds = editing?.eventArtists?.map((ea) => ea.artist.id) || [];

  async function handleSubmit(formData) {
    setErrorMsg('');
    try {
      if (editing) {
        await updateEvent(editing.id, formData);
      } else {
        await createEvent(formData);
      }
      setShowForm(false);
      setEditing(null);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('yakin hapus event ini?')) return;
    try {
      await deleteEvent(id);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Event</h1>
        <button onClick={() => { setEditing(null); setShowForm(true); }}
          className="rounded bg-gray-900 px-4 py-2 text-sm text-white">
          + Tambah Event
        </button>
      </div>

      {showForm && (
        <form action={handleSubmit} className="mb-6 grid grid-cols-2 gap-4 rounded-lg bg-white p-6 shadow">
          {errorMsg && <p className="col-span-2 text-sm text-red-600">{errorMsg}</p>}

          <input name="title" placeholder="Judul event" defaultValue={editing?.title}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="slug" placeholder="Slug (misal pespor-2026)" defaultValue={editing?.slug}
            required className="rounded border px-3 py-2 text-sm" />

          <select name="venue_id" defaultValue={editing?.venue_id || ''} required
            className="rounded border px-3 py-2 text-sm">
            <option value="" disabled>Pilih Venue</option>
            {venues.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>
          <input name="banner_url" placeholder="URL banner (opsional)" defaultValue={editing?.banner_url}
            className="rounded border px-3 py-2 text-sm" />

          <label className="text-xs text-gray-500">Tanggal Mulai</label>
          <label className="text-xs text-gray-500">Tanggal Selesai</label>
          <input name="start_date" type="datetime-local" defaultValue={toDatetimeLocal(editing?.start_date)}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="end_date" type="datetime-local" defaultValue={toDatetimeLocal(editing?.end_date)}
            required className="rounded border px-3 py-2 text-sm" />

          <textarea name="description" placeholder="Deskripsi" defaultValue={editing?.description}
            className="col-span-2 rounded border px-3 py-2 text-sm" rows={3} />

          <div className="col-span-2">
            <p className="mb-2 text-sm text-gray-600">Artist yang tampil</p>
            <div className="flex flex-wrap gap-3">
              {artists.map((a) => (
                <label key={a.id} className="flex items-center gap-1 text-sm">
                  <input type="checkbox" name="artist_ids" value={a.id}
                    defaultChecked={editingArtistIds.includes(a.id)} />
                  {a.name}
                </label>
              ))}
            </div>
          </div>

          <div className="col-span-2 flex gap-2">
            <button type="submit" className="rounded bg-gray-900 px-4 py-2 text-sm text-white">Simpan</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded border px-4 py-2 text-sm">Batal</button>
          </div>
        </form>
      )}

      <table className="w-full rounded-lg bg-white shadow">
        <thead>
          <tr className="border-b text-left text-sm text-gray-500">
            <th className="p-3">Judul</th>
            <th className="p-3">Venue</th>
            <th className="p-3">Tanggal</th>
            <th className="p-3">Artist</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.id} className="border-b text-sm">
              <td className="p-3">{e.title}</td>
              <td className="p-3">{e.venue?.name}</td>
              <td className="p-3">{new Date(e.start_date).toLocaleDateString('id-ID')}</td>
              <td className="p-3">{e.eventArtists.map((ea) => ea.artist.name).join(', ') || '-'}</td>
              <td className="p-3">
                <button onClick={() => { setEditing(e); setShowForm(true); }} className="mr-2 text-blue-600">Ubah</button>
                <button onClick={() => handleDelete(e.id)} className="text-red-600">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}