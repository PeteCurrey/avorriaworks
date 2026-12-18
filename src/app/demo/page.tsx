import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Cards, Prose } from '@/components/page/Parts';
import { DEMO } from '@/lib/pages';
import DemoForm from './DemoForm';

export const metadata: Metadata = {
  title: 'Book a platform demo',
  description:
    'Forty five minutes with the person who would build it. The job board, the engineer app on a real phone, the client view under your brand, and an honest answer on cost and timeline.',
  alternates: { canonical: '/demo' },
};

export default function DemoPage() {
  return (
    <Reveal>
      <Opener kicker={DEMO.kicker} heading={DEMO.heading} lead={DEMO.lead} />

      <section className="av-section" aria-labelledby="covers">
        <div className="av-shell">
          <Head id="covers" heading="What the demo covers." />
          <Cards items={DEMO.covers} cols="four" />
        </div>
      </section>

      <section className="av-section" aria-labelledby="form">
        <div className="av-shell">
          <Head id="form" heading="Tell us enough to set it up properly." />
          <DemoForm />
        </div>
      </section>

      <section className="av-section" aria-labelledby="next">
        <div className="av-shell">
          <Head id="next" heading={DEMO.nextHeading} />
          <Prose>{DEMO.next}</Prose>
        </div>
      </section>
    </Reveal>
  );
}
