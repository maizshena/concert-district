import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/session';
import LogoutButton from '@/components/LogoutButton';

export default function DashboardLayout({ children }) {
  const token = cookies().get('token')?.value;
  const payload = token ? verifyToken(token) : null;

  if (!payload || payload.role !== 'ADMIN') {
    redirect('/login');
  }

  const menu = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/dashboard/venues', label: 'Venue' },
    { href: '/dashboard/artists', label: 'Artist' },
    { href: '/dashboard/events', label: 'Event' },
    { href: '/dashboard/ticket-categories', label: 'Kategori Tiket' },
    { href: '/dashboard/orders', label: 'Pesanan' },
    { href: '/dashboard/gate', label: 'Validasi Gate' },
  ];

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-60 flex-col justify-between bg-gray-900 p-4 text-white">
        <div>
          <h2 className="mb-6 text-lg font-semibold">Concert District</h2>
          <nav className="flex flex-col gap-2 text-sm">
            {menu.map((item) => (
              <a key={item.href} href={item.href} className="rounded px-2 py-1 hover:bg-gray-800">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <LogoutButton />
      </aside>
      <main className="flex-1 bg-gray-50 p-6">{children}</main>
    </div>
  );
}