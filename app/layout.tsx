import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Olukoju BestChoice – Social Media Strategist',
  description: 'I turn scrolls into sales. Olukoju BestChoice | Social Media Strategist | Mass-Comm BSc | 9 Brands, 1 Calendar',
  keywords: 'social media strategist, social media management, content strategy, brand messaging, paid social campaigns',
  authors: [{ name: 'Olukoju BestChoice' }],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Olukoju BestChoice – Social Media Strategist',
    description: 'I turn scrolls into sales. Professional social media management and strategy services.',
    type: 'website',
    url: 'https://olukojubestchoice.com',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Olukoju BestChoice - Social Media Strategist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Olukoju BestChoice – Social Media Strategist',
    description: 'I turn scrolls into sales. Professional social media management and strategy services.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}