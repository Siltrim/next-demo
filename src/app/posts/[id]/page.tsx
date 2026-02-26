import { fetchPostSSG } from '@/shared/api/jsonplaceholder';
import Link from 'next/link';

type PageProps = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;
export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }];
}

export default async function PostPage({ params }: PageProps) {
  const { id } = await params;
  console.log('id', id);
  const post = await fetchPostSSG(id);

  return (
    <div className='card'>
      <h1>Post #{id}</h1>

      <pre className='code'>{JSON.stringify(post, null, 2)}</pre>

      <Link
        className='btn'
        href='/posts'
      >
        ← Back to /posts
      </Link>
    </div>
  );
}
