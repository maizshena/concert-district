'use client';

import { useRouter } from 'next/navigation';

const statusColor = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  PAID: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

export default function OrderClient({ orders, currentStatus }) {
  const router = useRouter();

  function handleFilter(status) {
    router.push(status ? `/dashboard/orders?status=${status}` : '/dashboard/orders');
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Pesanan</h1>
        <select value={currentStatus} onChange={(e) => handleFilter(e.target.value)}
          className="rounded border px-3 py-2 text-sm">
          <option value="">Semua Status</option>
          <option value="PENDING">Pending</option>
          <option value="PAID">Paid</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <table className="w-full rounded-lg bg-white shadow">
        <thead>
          <tr className="border-b text-left text-sm text-gray-500">
            <th className="p-3">No. Order</th>
            <th className="p-3">Pemesan</th>
            <th className="p-3">Total</th>
            <th className="p-3">Status</th>
            <th className="p-3">Jumlah Tiket</th>
            <th className="p-3">Tanggal</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b text-sm">
              <td className="p-3">{o.order_number}</td>
              <td className="p-3">{o.user?.name} <span className="text-gray-400">({o.user?.email})</span></td>
              <td className="p-3">Rp {Number(o.total_amount).toLocaleString('id-ID')}</td>
              <td className="p-3">
                <span className={`rounded px-2 py-1 text-xs font-medium ${statusColor[o.status]}`}>{o.status}</span>
              </td>
              <td className="p-3">{o.tickets.length}</td>
              <td className="p-3">{new Date(o.created_at).toLocaleString('id-ID')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}