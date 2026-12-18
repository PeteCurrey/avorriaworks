import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Cards, Cta } from '@/components/page/Parts';
import { SECTOR_FM } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'CAFM and operations software for facilities management',
  description:
    'For FM providers and maintenance contractors running many clients, sites, assets and SLAs. One system for planned and reactive work, compliance, engineers and the client portal, white labelled as yours.',
  alternates: { canonical: '/sectors/facilities-management' },
};

export default function FmPage() {
  return (
    <Reveal>
      <Opener kicker={SECTOR_FM.kicker} heading={SECTOR_FM.heading} lead={SECTOR_FM.lead} media={SECTOR_FM.hero} />

      <section className="av-section" aria-labelledby="runs-on">
        <div className="av-shell">
          <Head id="runs-on" heading={SECTOR_FM.runsOnHeading} lead={SECTOR_FM.runsOnLead} />
          <Cards items={SECTOR_FM.runsOn} cols="four" />
        </div>
      </section>

      <section className="av-section" aria-labelledby="changes">
        <div className="av-shell">
          <Head id="changes" heading={SECTOR_FM.changesHeading} />
          <Cards items={SECTOR_FM.changes} cols="three" />
        </div>
      </section>

      <Cta />
    </Reveal>
  );
}
