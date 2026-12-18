import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { SITE } from '@/lib/site';
import {
  PRICING_INTRO, PACKAGES, AGENT_PRICING, ONE_OFF,
  WORKED_EXAMPLE, PRICING_TERMS,
} from '@/lib/pricing';
import s from './pricing.module.css';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'What Avorria Works costs, stated before you talk to anyone. Platform, engineer seats, client portal, website and AI agents, priced one at a time.',
  alternates: { canonical: '/pricing' },
};

export default function PricingPage() {
  return (
    <Reveal>
      <section className="av-section" aria-labelledby="pricing-heading">
        <div className="av-shell">
          <div className={s.head}>
            <p className={`av-kicker ${s.kicker}`} data-reveal>{PRICING_INTRO.kicker}</p>
            <h1 className="av-display av-measure-tight" id="pricing-heading" data-reveal>
              {PRICING_INTRO.heading}
            </h1>
            <p className="av-lead av-measure" data-reveal>{PRICING_INTRO.lead}</p>
          </div>

          <ul className={s.packages}>
            {PACKAGES.map((p) => (
              <li key={p.slug} data-reveal>
                <div className={s.pack} data-featured={p.featured ? '1' : undefined}>
                  <h2 className={s.packName}>{p.name}</h2>
                  <p className={s.packSummary}>{p.summary}</p>
                  <ul className={s.lines}>
                    {p.lines.map((l) => (
                      <li key={l.label}>
                        <span className={s.price}>{l.price}</span>
                        <span className={s.unit}>{l.unit}</span>
                        <span className={s.lineLabel}>{l.label}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className={s.includes}>
                    {p.includes.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                  <Link href={SITE.demoPath} className="av-btn">Book a platform demo</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="av-section" aria-labelledby="worked-example">
        <div className="av-shell">
          <div className={s.head}>
            <h2 className="av-h2 av-measure-tight" id="worked-example" data-reveal>
              {WORKED_EXAMPLE.heading}
            </h2>
            <p className="av-lead av-measure" data-reveal>{WORKED_EXAMPLE.lead}</p>
          </div>
          <div className={s.scroll} data-reveal>
            <table className={s.table}>
              <tbody>
                {WORKED_EXAMPLE.rows.map((r) => (
                  <tr key={r.label}>
                    <td>{r.label}</td>
                    <td className={s.num}>{r.price}</td>
                  </tr>
                ))}
                <tr className={s.exampleTotal}>
                  <td>{WORKED_EXAMPLE.total.label}</td>
                  <td className={s.num}>{WORKED_EXAMPLE.total.price}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={s.note} data-reveal>{WORKED_EXAMPLE.footnote}</p>
        </div>
      </section>

      <section className="av-section" aria-labelledby="agent-pricing">
        <div className="av-shell">
          <div className={s.head}>
            <h2 className="av-h2 av-measure-tight" id="agent-pricing" data-reveal>
              {AGENT_PRICING.heading}
            </h2>
            <p className="av-lead av-measure" data-reveal>{AGENT_PRICING.lead}</p>
          </div>
          <div className={s.scroll} data-reveal>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">Agent</th>
                  <th scope="col">Per month</th>
                  <th scope="col">To set up</th>
                  <th scope="col">What it does</th>
                </tr>
              </thead>
              <tbody>
                {AGENT_PRICING.items.map((a) => (
                  <tr key={a.name}>
                    <td>{a.name}</td>
                    <td className={s.num}>{a.monthly}</td>
                    <td className={s.num}>{a.setup}</td>
                    <td>{a.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.honesty} data-reveal>{AGENT_PRICING.honesty}</p>
        </div>
      </section>

      <section className="av-section" aria-labelledby="one-off">
        <div className="av-shell">
          <div className={s.head}>
            <h2 className="av-h2 av-measure-tight" id="one-off" data-reveal>{ONE_OFF.heading}</h2>
            <p className="av-lead av-measure" data-reveal>{ONE_OFF.lead}</p>
          </div>
          <div className={s.scroll} data-reveal>
            <table className={s.table}>
              <tbody>
                {ONE_OFF.items.map((o) => (
                  <tr key={o.label}>
                    <td>{o.label}</td>
                    <td className={s.num}>{o.price}</td>
                    <td>{o.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="av-section" aria-labelledby="pricing-terms">
        <div className="av-shell">
          <div className={s.head}>
            <h2 className="av-h2 av-measure-tight" id="pricing-terms" data-reveal>
              The things you were going to ask anyway.
            </h2>
          </div>
          <ul className={s.terms}>
            {PRICING_TERMS.map((t) => (
              <li key={t.q} data-reveal>
                <h3 className={s.termQ}>{t.q}</h3>
                <p className={s.termA}>{t.a}</p>
              </li>
            ))}
          </ul>
          <div className={s.cta} data-reveal>
            <Link href={SITE.demoPath} className="av-btn">Book a platform demo</Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
