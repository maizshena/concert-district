import { cookies } from 'next/headers';

async function serverApi(path, options = {}) {
  const token = cookies().get('token')?.value;

  const res = await fetch(`${process.env.BACKEND_API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
      ...options.headers,
    },
    cache: 'no-store',
  });

  const json = await res.json();

  if (!res.ok) {
    const err = new Error(json.message || 'terjadi kesalahan pada server');
    err.statusCode = res.status;
    throw err;
  }

  return json.data;
}

export default serverApi;