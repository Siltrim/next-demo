import { Suspense } from 'react';

import './globals.css';

export const metadata = {
  title: 'Next Demo',
  description: 'SSR / SSG / ISR / API demo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='ru'>
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <div className='container'>{children}</div>
        </Suspense>
      </body>
    </html>
  );
}
