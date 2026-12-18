import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { FAQ } from '@/lib/pages';
import s from './page.module.css';

export function Opener({
  kicker, heading, lead, media,
}: {
  kicker: string; heading: string; lead: string;
  media?: { src: string; alt: string };
}) {
  return (
    <section className={`av-section ${s.opener}`} aria-labelledby="page-heading">
      {media && (
        <div className={s.openerMedia} aria-hidden="true">
          <Image src={media.src} alt="" width={1280} height={720} priority sizes="100vw" />
        </div>
      )}
      <div className="av-shell">
        <div className={s.openerInner}>
          <p className={`av-kicker ${s.kicker}`} data-reveal>{kicker}</p>
          <h1 className="av-display av-measure-tight" id="page-heading" data-reveal>{heading}</h1>
          <p className="av-lead av-measure" data-reveal>{lead}</p>
        </div>
      </div>
      {media && <span className="av-sr-only">{media.alt}</span>}
    </section>
  );
}

export function Head({ id, heading, lead }: { id: string; heading: string; lead?: string }) {
  return (
    <div className={s.head}>
      <h2 className="av-h2 av-measure-tight" id={id} data-reveal>{heading}</h2>
      {lead && <p className="av-lead av-measure" data-reveal>{lead}</p>}
    </div>
  );
}

export function Cards({ items, cols = 'three' }: {
  items: { title: string; body: string }[];
  cols?: 'two' | 'three' | 'four';
}) {
  return (
    <ul className={s[cols]}>
      {items.map((i) => (
        <li key={i.title} data-reveal>
          <div className="av-card">
            <h3 className={s.cardTitle}>{i.title}</h3>
            <p className={s.cardBody}>{i.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Detail({
  id, name, title, body, points, approval,
}: {
  id: string; name: string; title: string; body: string;
  points?: string[]; approval?: string;
}) {
  return (
    <div className={s.detail} id={id} data-reveal>
      <div>
        <p className={s.detailName}>{name}</p>
        <h3 className={s.detailTitle}>{title}</h3>
      </div>
      <div>
        <p className={s.detailBody}>{body}</p>
        {points && (
          <ul className={s.points}>
            {points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        )}
        {approval && <p className={s.approval}>{approval}</p>}
      </div>
    </div>
  );
}

export function Stages({ items }: { items: { when: string; title: string; body: string }[] }) {
  return (
    <ol className={s.stages}>
      {items.map((it) => (
        <li key={it.title} className={s.stageRow} data-reveal>
          <span className={s.stageWhen}>{it.when}</span>
          <h3 className={s.cardTitle} style={{ margin: 0 }}>{it.title}</h3>
          <p className={s.cardBody}>{it.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <p className={s.prose} data-reveal>{children}</p>;
}

export function Faq() {
  return (
    <section className="av-section" aria-labelledby="faq">
      <div className="av-shell">
        <Head id="faq" heading="The questions you were going to ask anyway." />
        <ul className={s.faq}>
          {FAQ.map((f) => (
            <li key={f.q} data-reveal>
              <h3 className={s.faqQ}>{f.q}</h3>
              <p className={s.faqA}>{f.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FaqJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }),
      }}
    />
  );
}

export function Cta({
  heading = 'See it running before you decide anything.',
  body = 'A demo is forty five minutes, with the person who would build it. If it is not right for you, we will say so.',
}: { heading?: string; body?: string }) {
  return (
    <section className="av-section" aria-labelledby="cta">
      <div className="av-shell">
        <div className={s.cta}>
          <h2 className={`av-h2 av-measure-tight ${s.ctaHeading}`} id="cta" data-reveal>{heading}</h2>
          <p className={s.ctaBody} data-reveal>{body}</p>
          <div data-reveal>
            <Link href={SITE.demoPath} className="av-btn av-btn-primary">Book a platform demo</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
