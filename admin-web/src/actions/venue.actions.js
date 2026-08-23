'use server';

import serverApi from '@/lib/serverApi';
import { revalidatePath } from 'next/cache';

async function createVenue(formData) {
  const payload = {
    name: formData.get('name'),
    location: formData.get('location'),
    capacity: Number(formData.get('capacity')),
    rental_price_per_day: Number(formData.get('rental_price_per_day')),
    image_url: formData.get('image_url') || null,
  };
  await serverApi('/venues', { method: 'POST', body: JSON.stringify(payload) });
  revalidatePath('/dashboard/venues');
}

async function updateVenue(id, formData) {
  const payload = {
    name: formData.get('name'),
    location: formData.get('location'),
    capacity: Number(formData.get('capacity')),
    rental_price_per_day: Number(formData.get('rental_price_per_day')),
    image_url: formData.get('image_url') || null,
  };
  await serverApi(`/venues/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
  revalidatePath('/dashboard/venues');
}

async function deleteVenue(id) {
  await serverApi(`/venues/${id}`, { method: 'DELETE' });
  revalidatePath('/dashboard/venues');
}

export { createVenue, updateVenue, deleteVenue };