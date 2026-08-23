import serverApi from '@/lib/serverApi';
import ArtistClient from './ArtistClient';

export default async function ArtistsPage() {
  const artists = await serverApi('/artists');
  return <ArtistClient artists={artists} />;
}