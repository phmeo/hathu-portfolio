import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif } from 'next/font/google';
import './globals.css';
import SvgDefs from '@/components/SvgDefs';
import SmoothScroll from '@/components/SmoothScroll';
import ShaderBackground from '@/components/ShaderBackground';
import Cursor from '@/components/Cursor';
import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import Rail from '@/components/Rail';
import { InkProvider } from '@/components/InkTransition';
import { site } from '@/data/site';

const sans = Inter_Tight({ subsets: ['latin', 'latin-ext', 'vietnamese'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin', 'latin-ext'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: { default: `${site.name} — Portfolio`, template: `%s — ${site.name}` },
  description: `Portfolio of ${site.name} — selected projects, story and contact.`,
  openGraph: { title: `${site.name} — Portfolio`, description: `Selected projects by ${site.name}.`, type: 'website' },
};

export const viewport: Viewport = { themeColor: '#FFF8EE', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SvgDefs />
        <ShaderBackground />
        <div className="grain" aria-hidden="true" />
        <SmoothScroll />
        <InkProvider>
          <Loader />
          <Cursor />
          <Nav />
          <Rail />
          {children}
        </InkProvider>
      </body>
    </html>
  );
}
