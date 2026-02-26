import type { WorldTime } from './types';

const URL = 'https://timeapi.io/api/Time/current/zone?timeZone=Etc/UTC';

const assertOk = async (res: Response) => {
  if (res.ok) return;
  throw new Error(`Failed to fetch (${res.status} ${res.statusText})`);
};

export const fetchTimeSSG = async (): Promise<WorldTime> => {
  const res = await fetch(URL, { cache: 'force-cache' });
  await assertOk(res);
  return res.json();
};

export const fetchTimeISR = async (): Promise<WorldTime> => {
  const res = await fetch(URL, { next: { revalidate: 10 } });
  await assertOk(res);
  return res.json();
};

export const fetchTimeSSR = async (): Promise<WorldTime> => {
  const res = await fetch(URL, { cache: 'no-store' });
  await assertOk(res);
  return res.json();
};
