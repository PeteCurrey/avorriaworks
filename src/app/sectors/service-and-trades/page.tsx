import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Cards, Prose, Cta } from '@/components/page/Parts';
import { SECTOR_TRADES } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'Software and AI for service and trades businesses',
  description:
    'For mechanical, electrical, plumbing, HVAC, fire, security and lift businesses. Start with the agent that answers the phone and quotes the job, add the platform when it has earned its place.',
  alternates: { canonical: '/sectors/service-and-trades' },
};

export default function TradesPage() {
  return (
    <Reveal>
      <Opener kicker={SECTOR_TRADES.kicker} heading={SECTOR_TRADES.heading} lead={SECTOR_TRADES.lead} media={SECTOR_TRADES.hero} />

      <section className="av-section" aria-labelledby="the-case">
        <div className="av-shell">
          <Head id="the-case" heading={SECTOR_TRADES.caseHeading} />
          <Prose>{SECTOR_TRADES.case}</Prose>
        </div>
      </section>

      <section className="av-section" aria-labelledby="ai-first">
        <div className="av-shell">
          <Head id="ai-first" heading={SECTOR_TRADES.aiFirstHeading} lead={SECTOR_TRADES.aiFirstLead} />
          <Cards items={SECTOR_TRADES.aiFirst} cols="four" />
        </div>
      </section>

      <section className="av-section" aria-labelledby="changes">
        <div className="av-shell">
          <Head id="changes" heading={SECTOR_TRADES.changesHeading} />
          <Cards items={SECTOR_TRADES.changes} cols="four" />
        </div>
      </section>

      <Cta />
    </Reveal>
  );
}
