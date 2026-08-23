import serverApi from '@/lib/serverApi';
import VenueClient from '@/components/VenueClient';

export default async function VenuesPage() {
  const venues = await serverApi('/venues');
  return <VenueClient venues={venues} />;
}