import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/motion/Reveal';
import { Opener, Head, Prose, Cta } from '@/components/page/Parts';
import { WORK } from '@/lib/work';
import w from '../work.module.css';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WORK.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = WORK.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.title}, ${c.sector.toLowerCase()}`,
    description: c.summary,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { images: [{ url: c.image, width: c.width, height: c.height }] },
  };
}

export default async function CasePage({ params }: Params) {
  const { slug } = await params;
  const c = WORK.find((x) => x.slug === slug);
  if (!c) notFound();

  const i = WORK.findIndex((x) => x.slug === slug);
  const next = WORK[(i + 1) % WORK.length];

  return (
    <Reveal>
      <Opener kicker={c.sector} heading={c.title} lead={c.summary} />

      <section className="av-section" aria-label={`${c.title}, the build`}>
        <div className="av-shell">
          <div className={w.detailMedia} data-reveal>
            <Image
              src={c.image}
              alt={`${c.title}, an Avorria build`}
              width={c.width}
              height={c.height}
              sizes="(min-width: 80rem) 72rem, 100vw"
              priority
            />
          </div>

          <Head id="situation" heading="The situation." />
          <Prose>{c.situation}</Prose>
        </div>
      </section>

      <section className="av-section" aria-labelledby="built">
        <div className="av-shell">
          <Head id="built" heading="What we built." />
          <ul className={w.built}>
            {c.built.map((b) => <li key={b} data-reveal>{b}</li>)}
          </ul>
        </div>
      </section>

      <section className="av-section" aria-labelledby="now">
        <div className="av-shell">
          <Head id="now" heading="What it does now." />
          <Prose>{c.now}</Prose>

          <div className={w.next} data-reveal>
            <span className={w.nextLabel}>Next</span>
            <Link className={w.nextLink} href={`/work/${next.slug}`}>{next.title}</Link>
          </div>
        </div>
      </section>

      <Cta />
    </Reveal>
  );
}
