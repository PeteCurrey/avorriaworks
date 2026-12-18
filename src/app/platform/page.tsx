import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Cards, Detail, Stages, Prose, Faq, FaqJsonLd, Cta } from '@/components/page/Parts';
import { PLATFORM } from '@/lib/pages';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Avorria Works, the platform',
  description:
    'Avorria Works is a multi tenant CAFM and operations platform for facilities management and service businesses. Four surfaces on one spine, white labelled as yours.',
  alternates: { canonical: '/platform' },
};

export default function PlatformPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: SITE.platform,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web, iOS, Android',
            url: `${SITE.url}/platform`,
            publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
          }),
        }}
      />
      <FaqJsonLd />
      <Reveal>
        <Opener kicker={PLATFORM.kicker} heading={PLATFORM.heading} lead={PLATFORM.lead} media={PLATFORM.hero} />

        <section className="av-section" aria-labelledby="surfaces">
          <div className="av-shell">
            <Head id="surfaces" heading={PLATFORM.surfacesHeading} lead={PLATFORM.surfacesLead} />
            {PLATFORM.surfaces.map((x) => (
              <Detail key={x.id} id={x.id} name={x.name} title={x.title} body={x.body} points={x.points} />
            ))}
          </div>
        </section>

        <section className="av-section" aria-labelledby="underneath">
          <div className="av-shell">
            <Head id="underneath" heading={PLATFORM.underneathHeading} lead={PLATFORM.underneathLead} />
            <Cards items={PLATFORM.underneath} cols="four" />
          </div>
        </section>

        <section className="av-section" aria-labelledby="white-label">
          <div className="av-shell">
            <Head id="white-label" heading={PLATFORM.whiteLabelHeading} />
            <Prose>{PLATFORM.whiteLabel}</Prose>
          </div>
        </section>

        <section className="av-section" aria-labelledby="migration">
          <div className="av-shell">
            <Head id="migration" heading={PLATFORM.migrationHeading} lead={PLATFORM.migrationLead} />
            <Stages items={PLATFORM.migration} />
          </div>
        </section>

        <Faq />
        <Cta />
      </Reveal>
    </>
  );
}
