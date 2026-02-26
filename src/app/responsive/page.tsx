import { DesktopView } from '@/features/responsive/DesktopView';
import { MobileView } from '@/features/responsive/MobileView';
import { ViewToggle } from '@/features/responsive/ViewToggle';
import { getDeviceFromHeaders } from '@/shared/lib/device';
import Link from 'next/link';

export default async function ResponsivePage() {
  const device = await getDeviceFromHeaders();
  const renderedAt = new Date().toISOString();

  return (
    <div className='card'>
      <h1>/responsive</h1>

      <p style={{ opacity: 0.8 }}>
        Server detected device: <b>{device}</b>
      </p>

      <pre className='code'>{JSON.stringify({ renderedAt }, null, 2)}</pre>

      {/*/!* Client Component *!/*/}
      <ViewToggle initialDevice={device} />

      <div style={{ marginTop: 16 }}>
        {/* Server Component branching */}
        {device === 'mobile' ? <MobileView /> : <DesktopView />}
      </div>

      <div style={{ marginTop: 16 }}>
        <Link
          className='btn'
          href='/'
        >
          ← Home
        </Link>
      </div>
    </div>
  );
}
