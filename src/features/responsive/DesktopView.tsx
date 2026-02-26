import { prisma } from '@/shared/lib/prisma';

export async function DesktopView() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' }, take: 10 });

  return (
    <div
      className='card'
      style={{ padding: 16 }}
    >
      <h2 style={{ marginBottom: 8 }}>Desktop layout</h2>
      <p style={{ opacity: 0.8, marginTop: 0 }}>Сервер отдал “широкий” вид.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {posts.map((p) => (
          <div
            key={p.id}
            className='card'
            style={{ padding: 12 }}
          >
            <b>{p.title}</b>
            <div style={{ opacity: 0.8, marginTop: 6 }}>{p.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
