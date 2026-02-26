import type { Post } from './types';

const POST_URL = 'https://jsonplaceholder.typicode.com/posts';

const assertOk = async (res: Response) => {
  if (res.ok) return;

  const text = await res.text().catch(() => '');
  throw new Error(`Failed to fetch (${res.status} ${res.statusText}) ${text ? `— ${text}` : ''}`);
};

export const fetchPostSSG = async (id: string): Promise<Post> => {
  const res = await fetch(`${POST_URL}/${id}`, { cache: 'force-cache' });
  await assertOk(res);
  return res.json() as Promise<Post>;
};

export const fetchPostSSR = async (id: string): Promise<Post> => {
  const res = await fetch(`${POST_URL}/${id}`, { cache: 'no-store' });
  await assertOk(res);
  return res.json() as Promise<Post>;
};

export const fetchPostISR = async (): Promise<Post> => {
  const res = await fetch(POST_URL, { next: { revalidate: 10 } });
  await assertOk(res);
  return res.json() as Promise<Post>;
};
