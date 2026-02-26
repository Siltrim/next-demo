import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const AUTH_COOKIE = 'auth_token';

// Публичные страницы (доступны без логина)
const PUBLIC_PATHS = new Set<string>([
  '/',
  '/login',
  '/ssg',
  '/isr',
  '/ssr',
  '/client',
  '/posts',
  '/db-demo',
  '/responsive',
  '/images',
  '/client-cache',
  '/streaming',
]);
// Публичные префиксы (например: /posts/1)
const PUBLIC_PREFIXES = ['/posts/'];

// Файлы/эндпоинты, которые нельзя трогать middleware’ом
const IGNORE_PREFIXES = ['/api', '/_next', '/favicon.ico', '/robots.txt', '/sitemap.xml'];

const isPublicPath = (pathname: string) => {
  if (PUBLIC_PATHS.has(pathname)) return true;
  return PUBLIC_PREFIXES.some((p) => pathname.startsWith(p));
};

const shouldIgnore = (pathname: string) => IGNORE_PREFIXES.some((p) => pathname.startsWith(p));

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // 1) Пропускаем системные пути и API
  if (shouldIgnore(pathname)) {
    return NextResponse.next();
  }

  // 2) Проверяем “авторизацию”
  const token = req.cookies.get(AUTH_COOKIE)?.value;
  const isAuthed = Boolean(token);

  // 3) Если маршрут публичный — пускаем
  if (isPublicPath(pathname)) {
    // Если уже авторизован и идёт на /login — отправим на next или /
    if (pathname === '/login' && isAuthed) {
      const next = req.nextUrl.searchParams.get('next') || '/';
      return NextResponse.redirect(new URL(next, req.url));
    }

    return NextResponse.next();
  }

  // 4) Маршрут НЕ публичный → требуем логин
  if (!isAuthed) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('next', pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Чтобы middleware не запускался вообще на лишнем — матчим только "страницы"
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
