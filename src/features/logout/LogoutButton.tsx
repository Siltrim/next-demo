'use client';

import { useTransition } from 'react';

import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });

    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <button
      className='btn'
      onClick={handleLogout}
      disabled={pending}
    >
      {pending ? '...' : 'Logout'}
    </button>
  );
}
