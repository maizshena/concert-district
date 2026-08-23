'use server';

import serverApi from '@/lib/serverApi';
import { revalidatePath } from 'next/cache';

function buildPayload(formData) {
  const artistIds = formData.getAll('artist_ids').map(Number);
  return {
    venue_id: Number(formData.get('venue_id')),
    title: formData.get('title'),
    slug: formData.get('slug'),
    description: formData.get('description') || null,
    start_date: formData.get('start_date'),
    end_date: formData.get('end_date'),
    banner_url: formData.get('banner_url') || null,
    artist_ids: artistIds,
  };
}

async function createEvent(formData) {
  await serverApi('/events', { method: 'POST', body: JSON.stringify(buildPayload(formData)) });
  revalidatePath('/dashboard/events');
}

async function updateEvent(id, formData) {
  await serverApi(`/events/${id}`, { method: 'PATCH', body: JSON.stringify(buildPayload(formData)) });
  revalidatePath('/dashboard/events');
}

async function deleteEvent(id) {
  await serverApi(`/events/${id}`, { method: 'DELETE' });
  revalidatePath('/dashboard/events');
}

export { createEvent, updateEvent, deleteEvent };