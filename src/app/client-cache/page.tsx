'use client';

import Link from 'next/link';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function ClientCachePage() {
  const { data, error, isLoading, mutate, isValidating } = useSWR('/api/time', fetcher, {
    refreshInterval: 0, // авто интернавал
    revalidateOnFocus: true,
    dedupingInterval: 5000, // если несколько компонентов попросят одно и то же — SWR не будет спамить запросами
  });

  return (
    <div className='card'>
      <h1>/client-cache</h1>
      <p style={{ opacity: 0.8 }}>SWR кеширует ответ и умеет revalidate (обновлять) при фокусе/по кнопке.</p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button
          className='btn'
          onClick={() => mutate()}
          disabled={isLoading || isValidating}
        >
          {isValidating ? '...' : 'Refetch'}
        </button>

        <Link
          className='btn'
          href='/'
        >
          ← Home
        </Link>
      </div>

      <pre
        className='code'
        style={{ marginTop: 12 }}
      >
        {JSON.stringify({ isLoading, isValidating, error: error ? String(error) : null, data }, null, 2)}
      </pre>
    </div>
  );
}
