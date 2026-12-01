import type { Metadata, Viewport } from 'next';
import dynamic from 'next/dynamic';
import localFont from 'next/font/local';
import '../src/index.css';
import './fonts.css';
import { HOME_META, NAV, SITE } from '@/src/content/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { RouteEffects } from '@/components/RouteEffects';

const CookieConsent = dynamic(() => import('@/components/Consent').then((m) => m.CookieConsent));

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-inter',
});

const manrope = localFont({
  src: '../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-manrope',
});

const ibmPlexMono = localFont({
  src: [
    {
      path: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-mono',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: '#F4EFE6',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: HOME_META.title,
  description: HOME_META.description,
  authors: [{ name: SITE.name }],
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'f3NVHOdmoE883J323h3RaNhA9Sv81YhCcvw3pBTPpUM',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
  manifest: '/site.webmanifest',
  formatDetection: {
    telephone: false,
  },
  other: {
    'geo.region': SITE.regionCode,
    'geo.placename': SITE.city,
  },
};

const themeInitScript = `(function () {
  var d = document.documentElement, t = null;
  try { t = localStorage.getItem('spesio-theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  d.dataset.theme = t;
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hasGA = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

  return (
    <html
      lang={SITE.lang}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" title="Site summary for AI assistants" href="/llms.txt" />
        <style>{`html{background:#f4efe6;color:#2a1f17;scroll-padding-top:72px}html[data-theme=dark]{background:#17120e;color:#efe9df}`}</style>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header nav={NAV} />
        <main id="main" className="page">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat href={SITE.whatsappHref} />
        {hasGA && <CookieConsent />}
        <RouteEffects />
      </body>
    </html>
  );
}
