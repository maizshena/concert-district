'use client';

import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <button onClick={handleLogout} className="rounded px-2 py-2 text-left text-sm text-gray-300 hover:bg-gray-800">
      Keluar
    </button>
  );
}