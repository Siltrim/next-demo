import { prisma } from '@/shared/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: { author: true },
    take: 20,
  });

  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as null | { title?: string; body?: string };

  if (!body?.title || !body?.body) {
    return NextResponse.json({ message: 'title and body required' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { email: 'demo@demo.com' } });
  if (!user) return NextResponse.json({ message: 'demo user missing' }, { status: 500 });

  const created = await prisma.post.create({
    data: { title: body.title, body: body.body, authorId: user.id },
    include: { author: true },
  });

  return NextResponse.json(created, { status: 201 });
}
