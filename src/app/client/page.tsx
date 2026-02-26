'use client';

import { useMemo, useState } from 'react';

import Link from 'next/link';

type HelloResponse = {
  message: string;
  nowIso: string;
  random: number;
};

export default function ClientPage() {
  const [name, setName] = useState('');
  const [data, setData] = useState<HelloResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const url = useMemo(() => `/api/hello?name=${encodeURIComponent(name)}`, [name]);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch(url);
      const json = (await res.json()) as HelloResponse;
      setData(json);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>/client</h1>
      <p>Клиентский компонент дергает API route.</p>

      <div className='card'>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 10, borderRadius: 10, border: '1px solid #ccc' }}
        />
        <button
          className='btn'
          onClick={load}
          style={{ marginLeft: 10 }}
          disabled={loading}
        >
          GET /api/hello
        </button>

        <pre className='code'>{loading ? 'Loading...' : data ? JSON.stringify(data, null, 2) : 'Нажми кнопку'}</pre>

        <div style={{ marginTop: 12 }}>
          <Link
            className='btn'
            href='/'
          >
            ← Home
          </Link>
        </div>
      </div>
    </>
  );
}
