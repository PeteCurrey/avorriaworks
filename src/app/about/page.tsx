import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Cards, Prose, Cta } from '@/components/page/Parts';
import { ABOUT } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'About Avorria',
  description:
    'Avorria is a software and technology partner for businesses that maintain, manage and service physical things. We own the platform, we build the surfaces around it, and we stay on to run them.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <Reveal>
      <Opener kicker={ABOUT.kicker} heading={ABOUT.heading} lead={ABOUT.lead} media={ABOUT.hero} />

      <section className="av-section" aria-labelledby="why">
        <div className="av-shell">
          <Head id="why" heading={ABOUT.whyHeading} />
          <Prose>{ABOUT.why}</Prose>
        </div>
      </section>

      <section className="av-section" aria-labelledby="how">
        <div className="av-shell">
          <Head id="how" heading={ABOUT.howHeading} />
          <Cards items={ABOUT.how} cols="four" />
        </div>
      </section>

      <section className="av-section" aria-labelledby="places">
        <div className="av-shell">
          <Head id="places" heading={ABOUT.placesHeading} />
          <Prose>{ABOUT.places}</Prose>
        </div>
      </section>

      <Cta />
    </Reveal>
  );
}
