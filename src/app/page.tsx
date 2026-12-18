import type { Metadata } from 'next';
import { HeroFilm } from '@/components/home/HeroFilm';
import { Reveal } from '@/components/motion/Reveal';
import { Arrangement, Surfaces, Agents, Stages, Closing } from '@/components/home/Sections';
import { StackMap } from '@/components/home/StackMap';
import { Work } from '@/components/home/Work';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Avorria: the technology behind facilities management and service businesses',
  description:
    'One line, from the call to the certificate. Avorria builds and runs the website, client portal, engineer app, back office and AI for facilities management and service businesses, under your brand.',
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}#org`,
      name: 'Avorria',
      url: SITE.url,
      description:
        'Avorria builds and runs the whole technology stack for facilities management and service businesses.',
      areaServed: ['United Kingdom', 'United States'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}#site`,
      url: SITE.url,
      name: 'Avorria',
      publisher: { '@id': `${SITE.url}#org` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroFilm />
      <Reveal>
        <Arrangement />
        <Surfaces />
        <Agents />
        <StackMap />
        <Work />
        <Stages />
        <Closing />
      </Reveal>
    </>
  );
}
