import { fetchTimeSSG } from '@/shared/api/worldtime';
import Link from 'next/link';

export default async function SsgPage() {
  const pageRenderedAt = new Date().toISOString();
  const data = await fetchTimeSSG();

  return (
    <div className='card'>
      <h1>/ssg</h1>
      <p>SSG: страница и данные фиксируются (в проде не меняются при refresh).</p>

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
