import Link from 'next/link';

export default function PrivatePage() {
  return (
    <div className='card'>
      <h1>/private</h1>
      <p>Эта страница должна открываться только при наличии cookie auth_token.</p>

      <Link
        className='btn'
        href='/'
      >
        ← Home
      </Link>
    </div>
  );
}
