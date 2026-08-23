import serverApi from '@/lib/serverApi';
import TicketCategoryClient from '@/components/TicketCategoryClient';

export default async function TicketCategoriesPage() {
  const [categories, eventData] = await Promise.all([
    serverApi('/ticket-categories'),
    serverApi('/events'),
  ]);

  return <TicketCategoryClient categories={categories} events={eventData.events} />;
}