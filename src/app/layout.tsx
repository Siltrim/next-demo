import './globals.css';

export const metadata = {
  title: 'Next Demo',
  description: 'SSR / SSG / ISR / API demo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='ru'>
      <body>
        <div className='container'>{children}</div>
      </body>
    </html>
  );
}
