'use server';

import serverApi from '@/lib/serverApi';
import { revalidatePath } from 'next/cache';

async function createTicketCategory(formData) {
  const payload = {
    event_id: Number(formData.get('event_id')),
    category_name: formData.get('category_name'),
    price: Number(formData.get('price')),
    quota: Number(formData.get('quota')),
  };
  await serverApi('/ticket-categories', { method: 'POST', body: JSON.stringify(payload) });
  revalidatePath('/dashboard/ticket-categories');
}

async function updateTicketCategory(id, formData) {
  const payload = {
    category_name: formData.get('category_name'),
    price: Number(formData.get('price')),
    quota: Number(formData.get('quota')),
  };
  await serverApi(`/ticket-categories/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
  revalidatePath('/dashboard/ticket-categories');
}

async function deleteTicketCategory(id) {
  await serverApi(`/ticket-categories/${id}`, { method: 'DELETE' });
  revalidatePath('/dashboard/ticket-categories');
}

export { createTicketCategory, updateTicketCategory, deleteTicketCategory };