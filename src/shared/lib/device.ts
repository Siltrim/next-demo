import { headers } from 'next/headers';

export type Device = 'mobile' | 'desktop';

export async function getDeviceFromHeaders(): Promise<Device> {
  const h = await headers();
  const ua = h.get('user-agent')?.toLowerCase() ?? '';

  const isMobile = ua.includes('iphone') || ua.includes('android') || ua.includes('ipad') || ua.includes('mobile');

  return isMobile ? 'mobile' : 'desktop';
}
