'use client';

import { useTransition } from 'react';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get('next') || '/';
  const [pending, startTransition] = useTransition();

  const onLogin = async () => {
    await fetch('/api/auth/login', { method: 'POST' });

    startTransition(() => {
      router.replace(next);
      router.refresh(); // 👈 важно в prod
    });
  };

  const onLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    startTransition(() => {
      router.replace('/');
      router.refresh(); // 👈 важно в prod
    });
  };

  return (
    <div className='card'>
      <h1>/login</h1>
      <p>Демо логин: ставим cookie auth_token.</p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button
          className='btn'
          onClick={onLogin}
          disabled={pending}
        >
          {pending ? '...' : 'Login'}
        </button>

        <button
          className='btn'
          onClick={onLogout}
          disabled={pending}
        >
          {pending ? '...' : 'Logout'}
        </button>

        <Link
          className='btn'
          href='/'
        >
          ← Home
        </Link>
      </div>

      <p style={{ marginTop: 12, opacity: 0.8 }}>После Login попробуй открыть /private.</p>
    </div>
  );
}
