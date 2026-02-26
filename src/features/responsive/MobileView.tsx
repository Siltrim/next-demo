import { prisma } from '@/shared/lib/prisma';

export async function MobileView() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' }, take: 5 });

  return (
    <div
      className='card'
      style={{ padding: 12 }}
    >
      <h2 style={{ marginBottom: 8 }}>Mobile layout</h2>
      <p style={{ opacity: 0.8, marginTop: 0 }}>Сервер отдал компактный список.</p>

      <div style={{ display: 'grid', gap: 10 }}>
        {posts.map((p) => (
          <div
            key={p.id}
            className='card'
            style={{ padding: 10 }}
          >
            <b>{p.title}</b>
            <div style={{ opacity: 0.8, marginTop: 6 }}>{p.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
