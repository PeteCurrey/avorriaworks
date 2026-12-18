import Image from 'next/image';
import Link from 'next/link';
import { WORK } from '@/lib/work';
import s from './sections.module.css';
import w from './Work.module.css';

export function Work() {
  return (
    <section className="av-section" aria-labelledby="work-heading">
      <div className="av-shell">
        <div className={s.head}>
          <p className="av-kicker" data-reveal>Selected work</p>
          <h2 className="av-h2 av-measure-tight" id="work-heading" data-reveal>
            Three builds, all of them real.
          </h2>
          <p className="av-lead av-measure" data-reveal>
            Each of these is an Avorria build. Named clients appear here only where the client has
            agreed. No results are claimed that we cannot show you in the demo.
          </p>
        </div>

        <ul className={s.three}>
          {WORK.map((c) => (
            <li key={c.slug} data-reveal>
              <Link className={w.tile} href={`/work/${c.slug}`}>
                <span className={w.frame}>
                  <Image
                    src={c.image}
                    alt={`${c.title}, an Avorria build`}
                    width={c.width}
                    height={c.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </span>
                <span className={w.meta}>
                  <span className={w.sector}>{c.sector}</span>
                  <span className={w.title}>{c.title}</span>
                  <span className={w.summary}>{c.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p style={{ marginTop: '2.5rem' }} data-reveal>
          <Link className="av-btn av-btn-secondary" href="/work">
            All work <span className="av-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
