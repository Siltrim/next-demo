import { fetchTimeISR } from '@/shared/api/worldtime';
import Link from 'next/link';

export default async function IsrPage() {
  const pageRenderedAt = new Date().toISOString();
  const data = await fetchTimeISR();

  return (
    <div className='card'>
      <h1>/isr</h1>
      <p>ISR: обновится не чаще, чем раз в 10 секунд.</p>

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
