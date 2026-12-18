import type { Metadata, Viewport } from 'next';
import './fonts.css';
import './globals.css';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { SiteNav } from '@/components/site/SiteNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import { EnvironmentLayer } from '@/components/motion/EnvironmentLayer';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Avorria: the technology behind facilities management and service businesses',
    template: '%s | Avorria',
  },
  description:
    'Avorria builds and runs the whole technology stack for facilities management and service businesses. Website, client portal, engineer app, back office and the AI between them, under your brand.',
  openGraph: {
    type: 'website',
    siteName: 'Avorria',
    url: SITE.url,
    images: [{ url: '/media/hero-poster.v1.webp', width: 1280, height: 720 }],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230A1020'/%3E%3Cpath d='M6 23 L16 9 L26 23' stroke='%235B8CFF' stroke-width='2' fill='none'/%3E%3C/svg%3E",
        type: 'image/svg+xml',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#0A1020',
  colorScheme: 'dark',
};

/**
 * Runs before first paint. Sets the hero mode so there is no flash of the wrong
 * route, and marks the document as scripted. Reveal animations only hide their
 * content once data-js is set, so a failed bundle or a browser with scripting
 * off still shows the whole page.
 */
const heroModeScript = `(function(){try{var d=document.documentElement;
d.dataset.js='1';
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(min-width:1025px) and (pointer:fine)').matches;
d.dataset.heroMode=reduce?'still':(fine?'full':'touch');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* The one subset nearly every visitor needs, fetched with the page
            rather than after the stylesheet parses. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/work-sans-latin.woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: heroModeScript }} />
      </head>
      <body>
        <a className="av-skip" href="#main">Skip to content</a>
        <EnvironmentLayer />
        <SmoothScroll>
          <SiteNav />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
