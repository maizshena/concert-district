import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request) {
  const { ticket_code } = await request.json();
  const token = cookies().get('token')?.value;

  const res = await fetch(`${process.env.BACKEND_API_URL}/tickets/validate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ ticket_code }),
  });

  const json = await res.json();
  return NextResponse.json(json, { status: res.status });
}