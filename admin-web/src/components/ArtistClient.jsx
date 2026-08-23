'use client';

import { useState } from 'react';
import { createArtist, updateArtist, deleteArtist } from '@/actions/artist.actions';

export default function ArtistClient({ artists }) {
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(formData) {
    setErrorMsg('');
    try {
      if (editing) {
        await updateArtist(editing.id, formData);
      } else {
        await createArtist(formData);
      }
      setShowForm(false);
      setEditing(null);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('yakin hapus artist ini?')) return;
    try {
      await deleteArtist(id);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Artist</h1>
        <button onClick={() => { setEditing(null); setShowForm(true); }}
          className="rounded bg-gray-900 px-4 py-2 text-sm text-white">
          + Tambah Artist
        </button>
      </div>

      {showForm && (
        <form action={handleSubmit} className="mb-6 grid grid-cols-2 gap-4 rounded-lg bg-white p-6 shadow">
          {errorMsg && <p className="col-span-2 text-sm text-red-600">{errorMsg}</p>}
          <input name="name" placeholder="Nama artist" defaultValue={editing?.name}
            required className="rounded border px-3 py-2 text-sm" />
          <input name="photo_url" placeholder="URL foto (opsional)" defaultValue={editing?.photo_url}
            className="rounded border px-3 py-2 text-sm" />
          <textarea name="bio" placeholder="Bio" defaultValue={editing?.bio}
            className="col-span-2 rounded border px-3 py-2 text-sm" rows={3} />
          <div className="col-span-2 flex gap-2">
            <button type="submit" className="rounded bg-gray-900 px-4 py-2 text-sm text-white">Simpan</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded border px-4 py-2 text-sm">Batal</button>
          </div>
        </form>
      )}

      <table className="w-full rounded-lg bg-white shadow">
        <thead>
          <tr className="border-b text-left text-sm text-gray-500">
            <th className="p-3">Nama</th>
            <th className="p-3">Bio</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {artists.map((a) => (
            <tr key={a.id} className="border-b text-sm">
              <td className="p-3">{a.name}</td>
              <td className="p-3 text-gray-500">{a.bio || '-'}</td>
              <td className="p-3">
                <button onClick={() => { setEditing(a); setShowForm(true); }} className="mr-2 text-blue-600">Ubah</button>
                <button onClick={() => handleDelete(a.id)} className="text-red-600">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}