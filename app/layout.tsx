import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './section-styles.css';
import './editorial-styles.css';
import './portrait-motion.css';

const syne = localFont({ src: './fonts/syne.woff2', variable: '--font-syne', weight: '400 800', display: 'swap' });
const inter = localFont({ src: './fonts/inter.woff2', variable: '--font-inter', weight: '100 900', display: 'swap' });

export const metadata: Metadata = {
  title: 'Ajay Kumar — Graphic Designer & Video Editor',
  description: 'Graphic design and video editing by Ajay Kumar. View selected concepts, watch the showreel, or send a project brief.',
  other: { 'page-type': 'service', 'site-kind': 'other' },
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  openGraph: { type: 'website', title: 'Ajay Kumar — Graphic Designer & Video Editor', description: 'Selected design and motion work.', images: ['/media/hero.webp'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-type="service" className={`${syne.variable} ${inter.variable}`}>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Birthstone&display=swap" />
    </head>
    <body>
    <a className="skip" href="#main">Skip to content</a>{children}
  </body></html>;
}
