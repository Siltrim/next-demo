import Link from 'next/link';

const ids = ['1', '2', '3'];

export default function PostsIndexPage() {
  return (
    <div className='card'>
      <h1>/posts</h1>
      <p>
        Демо динамического маршрута <code>/posts/[id]</code> + generateStaticParams.
      </p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {ids.map((id) => (
          <Link
            key={id}
            className='btn'
            href={`/posts/${id}`}
          >
            Post {id}
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <Link
          className='btn'
          href='/'
        >
          ← Home
        </Link>
      </div>
    </div>
  );
}
