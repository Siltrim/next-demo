import { LogoutButton } from '@/features/logout/LogoutButton';
import Link from 'next/link';

const links = [
  { href: '/ssg', title: 'SSG', desc: 'Статика (генерируется как HTML)' },
  { href: '/isr', title: 'ISR', desc: 'Статика + пересборка раз в N секунд' },
  { href: '/ssr', title: 'SSR', desc: 'Рендер каждый запрос' },
  { href: '/client', title: 'Client + API', desc: 'Клиент дергает API route' },
  { href: '/posts', title: 'Dynamic routing', desc: 'Динамическая маршрутизация' },
  { href: '/private', title: 'Private', desc: 'Protected route (middleware auth)' },
  // { href: '/db-demo', title: 'DB Demo', desc: 'Prisma + SQLite (Server Component)' },
  { href: '/responsive', title: 'Responsive', desc: 'Server+Client adaptive rendering' },
  { href: '/images', title: 'Image', desc: 'image optimizer' },
  { href: '/client-cache', title: 'Client-cache', desc: 'swr' },
];

export default function HomePage() {
  return (
    <>
      <h1>Next.js Demo (App Router)</h1>
      <div style={{ textAlign: 'right' }}>
        <LogoutButton />
      </div>
      <p>Выбери страницу, чтобы увидеть режим рендера.</p>
      <div className='card'>
        {links.map((l) => (
          <div
            key={l.href}
            style={{ marginBottom: 12 }}
          >
            <Link
              className='btn'
              href={l.href}
            >
              {l.title}
            </Link>
            <div style={{ marginTop: 6, opacity: 0.8 }}>{l.desc}</div>
          </div>
        ))}
      </div>
    </>
  );
}
