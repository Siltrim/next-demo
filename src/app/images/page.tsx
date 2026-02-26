import Image from 'next/image';
import Link from 'next/link';

export default function ImagesPage() {
  return (
    <div className='card'>
      <h1>/images</h1>
      <p style={{ opacity: 0.8 }}>
        next/image делает resizing, lazy loading, оптимизацию и отдаёт через встроенный image optimizer.
      </p>

      <div style={{ display: 'grid', gap: 16 }}>
        {/* 1) Responsive image */}
        <div
          className='card'
          style={{ padding: 12 }}
        >
          <b>Responsive (fill)</b>
          <div style={{ position: 'relative', width: '100%', height: 220, marginTop: 8 }}>
            <Image
              src='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80'
              alt='demo'
              fill
              sizes='(max-width: 600px) 100vw, 600px'
              style={{ objectFit: 'cover', borderRadius: 12 }}
              priority={false}
            />
          </div>
        </div>

        {/* 2) Fixed size */}
        <div
          className='card'
          style={{ padding: 12 }}
        >
          <b>Fixed size</b>
          <div style={{ marginTop: 8 }}>
            <Image
              src='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80'
              alt='demo-fixed'
              width={420}
              height={280}
            />
          </div>
        </div>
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
