import serverApi from '@/lib/serverApi';
import EventClient from '@/components/EventClient';

export default async function EventsPage() {
  const [eventData, venues, artists] = await Promise.all([
    serverApi('/events'),
    serverApi('/venues'),
    serverApi('/artists'),
  ]);

  return <EventClient events={eventData.events} venues={venues} artists={artists} />;
}