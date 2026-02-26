import { fetchTimeSSR } from '@/shared/api/worldtime';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function SsrPage() {
  const pageRenderedAt = new Date().toISOString();
  const data = await fetchTimeSSR();

  return (
    <div className='card'>
      <h1>/ssr</h1>
      <p>SSR: каждый refresh → новое время.</p>

      <pre className='code'>{JSON.stringify({ pageRenderedAt, dataFetchedAt: data.dateTime }, null, 2)}</pre>
      <Link
        className='btn'
        href='/'
      >
        ← Home
      </Link>
    </div>
  );
}
