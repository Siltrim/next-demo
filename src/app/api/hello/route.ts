import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') ?? 'world';

  return NextResponse.json(
    {
      message: `Hello, ${name}!`,
      nowIso: new Date().toISOString(),
      random: Math.floor(Math.random() * 1000),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
