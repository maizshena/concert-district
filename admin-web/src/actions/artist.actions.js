'use server';

import serverApi from '@/lib/serverApi';
import { revalidatePath } from 'next/cache';

async function createArtist(formData) {
  const payload = {
    name: formData.get('name'),
    bio: formData.get('bio') || null,
    photo_url: formData.get('photo_url') || null,
  };
  await serverApi('/artists', { method: 'POST', body: JSON.stringify(payload) });
  revalidatePath('/dashboard/artists');
}

async function updateArtist(id, formData) {
  const payload = {
    name: formData.get('name'),
    bio: formData.get('bio') || null,
    photo_url: formData.get('photo_url') || null,
  };
  await serverApi(`/artists/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
  revalidatePath('/dashboard/artists');
}

async function deleteArtist(id) {
  await serverApi(`/artists/${id}`, { method: 'DELETE' });
  revalidatePath('/dashboard/artists');
}

export { createArtist, updateArtist, deleteArtist };