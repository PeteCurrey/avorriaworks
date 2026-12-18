import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Cards, Prose, Faq, FaqJsonLd, Cta } from '@/components/page/Parts';
import { WEBSITES } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'Websites for facilities management and service businesses',
  description:
    'A website that files the job rather than collecting an email. Built by Avorria, wired to your operations platform, so an enquiry arrives as a work order with the site already matched.',
  alternates: { canonical: '/websites' },
};

export default function WebsitesPage() {
  return (
    <>
      <FaqJsonLd />
      <Reveal>
        <Opener kicker={WEBSITES.kicker} heading={WEBSITES.heading} lead={WEBSITES.lead} media={WEBSITES.hero} />

        <section className="av-section" aria-labelledby="build">
          <div className="av-shell">
            <Head id="build" heading={WEBSITES.buildHeading} />
            <Cards items={WEBSITES.build} cols="four" />
          </div>
        </section>

        <section className="av-section" aria-labelledby="connect">
          <div className="av-shell">
            <Head id="connect" heading={WEBSITES.connectHeading} />
            <Prose>{WEBSITES.connect}</Prose>
          </div>
        </section>

        <section className="av-section" aria-labelledby="growth">
          <div className="av-shell">
            <Head id="growth" heading={WEBSITES.growthHeading} lead={WEBSITES.growthLead} />
            <Cards items={WEBSITES.growth} cols="three" />
          </div>
        </section>

        <Faq />
        <Cta />
      </Reveal>
    </>
  );
}
