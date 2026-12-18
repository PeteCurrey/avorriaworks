import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Cta } from '@/components/page/Parts';
import { WORK } from '@/lib/work';
import w from './work.module.css';

export const metadata: Metadata = {
  title: 'Selected work',
  description:
    'Platforms, portals and websites Avorria has built for facilities management, compliance and service businesses. Named only where the client has agreed.',
  alternates: { canonical: '/work' },
};

export default function WorkIndexPage() {
  return (
    <Reveal>
      <Opener
        kicker="Selected work"
        heading="Three builds, all of them real."
        lead="Each of these is an Avorria build that is live and that we still run. Clients are named here only where they have agreed to it, and we claim no results we cannot show you working in the demo."
      />

      <section className="av-section" aria-label="Case studies">
        <div className="av-shell">
          <ul className={w.grid}>
            {WORK.map((c) => (
              <li key={c.slug} data-reveal>
                <Link className={w.tile} href={`/work/${c.slug}`}>
                  <span className={w.frame}>
                    <Image
                      src={c.image}
                      alt={`${c.title}, an Avorria build`}
                      width={c.width}
                      height={c.height}
                      sizes="(min-width: 76rem) 33vw, (min-width: 52rem) 50vw, 100vw"
                    />
                  </span>
                  <span className={w.sector}>{c.sector}</span>
                  <h2 className={w.title}>{c.title}</h2>
                  <p className={w.summary}>{c.summary}</p>
                  <ul className={w.tags}>
                    {c.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </Reveal>
  );
}
