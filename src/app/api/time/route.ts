import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    now: new Date().toISOString(),
    rnd: Math.floor(Math.random() * 100000),
  });
}
