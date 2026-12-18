import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Cards, Detail, Faq, FaqJsonLd, Cta } from '@/components/page/Parts';
import { AI_PAGE } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'AI agents for facilities management and service businesses',
  description:
    'Six AI agents that run inside your operations platform, not beside it. AI reception, dispatch, compliance, talk to quote, chasing and estate monitoring. Every one proposes, a person approves.',
  alternates: { canonical: '/ai' },
};

export default function AiPage() {
  return (
    <>
      <FaqJsonLd />
      <Reveal>
        <Opener kicker={AI_PAGE.kicker} heading={AI_PAGE.heading} lead={AI_PAGE.lead} media={AI_PAGE.hero} />

        <section className="av-section" aria-labelledby="agents">
          <div className="av-shell">
            <Head id="agents" heading={AI_PAGE.agentsHeading} lead={AI_PAGE.agentsLead} />
            {AI_PAGE.agents.map((a) => (
              <Detail key={a.id} id={a.id} name={a.name} title={a.title} body={a.body} approval={a.approval} />
            ))}
          </div>
        </section>

        <section className="av-section" aria-labelledby="governance">
          <div className="av-shell">
            <Head id="governance" heading={AI_PAGE.governanceHeading} lead={AI_PAGE.governanceLead} />
            <Cards items={AI_PAGE.governance} cols="three" />
          </div>
        </section>

        <Faq />
        <Cta />
      </Reveal>
    </>
  );
}
