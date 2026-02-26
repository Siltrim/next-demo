import { NextResponse } from 'next/server';

export async function POST() {
  const res = NextResponse.json({ ok: true });

  res.headers.set('Cache-Control', 'no-store');

  res.cookies.set({
    name: 'auth_token',
    value: 'demo-token',
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
  });

  return res;
}
