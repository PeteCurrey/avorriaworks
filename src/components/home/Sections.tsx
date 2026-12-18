import Image from 'next/image';
import Link from 'next/link';
import { ARRANGEMENT, SURFACES, AGENTS, STAGES, CLOSING } from '@/lib/home';
import s from './sections.module.css';

function Head({ kicker, heading, lead }: { kicker: string; heading: string; lead?: string }) {
  return (
    <div className={s.head}>
      <p className={`av-kicker ${s.kicker}`} data-reveal>{kicker}</p>
      <h2 className="av-h2 av-measure-tight" data-reveal>{heading}</h2>
      {lead && <p className="av-lead av-measure" data-reveal>{lead}</p>}
    </div>
  );
}

export function Arrangement() {
  return (
    <section className="av-section" aria-labelledby="arrangement">
      <div className="av-shell">
        <Head kicker={ARRANGEMENT.kicker} heading={ARRANGEMENT.heading} lead={ARRANGEMENT.lead} />
        <ul className={s.four}>
          {ARRANGEMENT.items.map((it) => (
            <li key={it.title} data-reveal>
              <div className="av-card">
                <h3 className={s.cardTitle}>{it.title}</h3>
                <p className={s.cardBody}>{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={s.close} data-reveal id="arrangement">{ARRANGEMENT.close}</p>
      </div>
    </section>
  );
}

export function Surfaces() {
  return (
    <section className={`av-section ${s.alt}`} aria-labelledby="surfaces">
      <div className="av-shell">
        <Head kicker={SURFACES.kicker} heading={SURFACES.heading} lead={SURFACES.lead} />
        <ul className={s.four}>
          {SURFACES.items.map((it) => (
            <li key={it.name} data-reveal>
              <div className="av-card" style={{ background: 'var(--av-raised)' }}>
                <p className={s.cardName}>{it.name}</p>
                <h3 className={s.cardTitle}>{it.title}</h3>
                <p className={s.cardBody}>{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={s.close} data-reveal id="surfaces">{SURFACES.close}</p>
        <p style={{ marginTop: '2rem' }} data-reveal>
          <Link className="av-btn av-btn-secondary" href="/platform">
            See the platform <span className="av-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </p>
      </div>
    </section>
  );
}

export function Agents() {
  return (
    <section className="av-section" aria-labelledby="agents">
      <div className="av-shell">
        <Head kicker={AGENTS.kicker} heading={AGENTS.heading} lead={AGENTS.lead} />
        <div className={s.split} style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <div className={s.media} data-reveal>
            <Image src="/media/ai-city.v1.webp" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <p className="av-lead" data-reveal>{AGENTS.honesty}</p>
        </div>
        <ul className={s.three} id="agents">
          {AGENTS.items.map((it) => (
            <li key={it.name} data-reveal>
              <div className="av-card">
                <h3 className={s.cardTitle}>{it.name}</h3>
                <p className={s.cardBody}>{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: '2.5rem' }} data-reveal>
          <Link className="av-btn av-btn-secondary" href="/ai">
            See the agents <span className="av-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </p>
      </div>
    </section>
  );
}

export function Stages() {
  return (
    <section className={`av-section ${s.alt}`} aria-labelledby="stages">
      <div className="av-shell">
        <Head kicker={STAGES.kicker} heading={STAGES.heading} />
        <div id="stages">
          {STAGES.items.map((it) => (
            <div className={s.stageRow} key={it.when} data-reveal>
              <p className={s.stageWhen}>{it.when}</p>
              <div>
                <h3 className="av-h3" style={{ marginBottom: '0.6rem' }}>{it.title}</h3>
                <p className="av-body av-measure">{it.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="av-section" style={{ position: 'relative', overflow: 'clip' }}>
      <Image
        src="/media/hero-poster.v1.webp"
        alt=""
        fill
        sizes="100vw"
        style={{ objectFit: 'cover', opacity: 0.35 }}
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 90% 80% at 30% 50%, rgba(6,10,20,.82) 0%, rgba(6,10,20,.6) 50%, rgba(6,10,20,.3) 100%)',
        }}
      />
      <div className="av-shell" style={{ position: 'relative' }}>
        <h2 className="av-h2 av-measure-tight" data-reveal style={{ textShadow: 'var(--av-tshadow)' }}>
          {CLOSING.heading}
        </h2>
        <p className="av-lead av-measure" data-reveal style={{ marginTop: '1.5rem', textShadow: 'var(--av-tshadow)' }}>
          {CLOSING.body}
        </p>
        <p style={{ marginTop: '2.5rem' }} data-reveal>
          <Link className="av-btn av-btn-primary" href="/demo">
            {CLOSING.cta} <span className="av-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
