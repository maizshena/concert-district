import serverApi from '@/lib/serverApi';
import OrderClient from '@/components/OrderClient';

export default async function OrdersPage({ searchParams }) {
  const status = searchParams?.status || '';
  const query = status ? `?status=${status}` : '';
  const data = await serverApi(`/orders${query}`);

  return <OrderClient orders={data.orders} currentStatus={status} />;
}