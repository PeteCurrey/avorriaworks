'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  buildStackMap,
  JOB_SYSTEMS,
  WEB_BUILT,
  TEAM_SIZES,
  type StackAnswers,
  type FieldApp,
  type YesNo,
} from '@/lib/stack-map';
import s from './StackMap.module.css';
import sec from './sections.module.css';

const VB = { w: 100, h: 56 };

function pos(n: { x: number; y: number }) {
  return { cx: (n.x / 100) * VB.w, cy: (n.y / 100) * VB.h };
}

export function StackMap() {
  const [a, setA] = useState<StackAnswers>({
    jobSystem: 'spreadsheets',
    webBuilt: 'agency',
    clientLogin: 'no',
    fieldApp: 'paper',
    teamSize: '6-20',
  });
  const [view, setView] = useState<'now' | 'line'>('now');

  const result = useMemo(() => buildStackMap(a), [a]);
  const byId = useMemo(
    () => Object.fromEntries(result.nodes.map((n) => [n.id, n])),
    [result.nodes],
  );

  const lineOrder = ['enquiry', 'office', 'field', 'client', 'reporting'];

  return (
    <section className="av-section" id="stack-map" aria-labelledby="stack-map-heading">
      <div className="av-shell">
        <div className={sec.head}>
          <p className="av-kicker" data-reveal>Free, no sign up</p>
          <h2 className="av-h2 av-measure-tight" id="stack-map-heading" data-reveal>
            Draw what you run today.
          </h2>
          <p className="av-lead av-measure" data-reveal>
            Pick the systems you use. We will draw your estate as it is, then draw it as one line.
            It takes about thirty seconds and we do not ask for your email to show you the result.
          </p>
        </div>

        <div className={s.wrap}>
          <form className={s.form} onSubmit={(e) => e.preventDefault()} data-reveal>
            <div className={s.field}>
              <label htmlFor="sm-job">What holds your jobs today?</label>
              <select
                id="sm-job"
                value={a.jobSystem}
                onChange={(e) => setA({ ...a, jobSystem: e.target.value as StackAnswers['jobSystem'] })}
              >
                {JOB_SYSTEMS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className={s.field}>
              <label htmlFor="sm-web">Who built your website?</label>
              <select
                id="sm-web"
                value={a.webBuilt}
                onChange={(e) => setA({ ...a, webBuilt: e.target.value as StackAnswers['webBuilt'] })}
              >
                {WEB_BUILT.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className={s.field}>
              <span id="sm-client-l" style={{ fontSize: '0.8125rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--av-graphite)' }}>
                Can your clients log in?
              </span>
              <div className={s.toggles} role="group" aria-labelledby="sm-client-l">
                {(['yes', 'no'] as YesNo[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={s.toggle}
                    aria-pressed={a.clientLogin === v}
                    onClick={() => setA({ ...a, clientLogin: v })}
                  >
                    {v === 'yes' ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
            </div>

            <div className={s.field}>
              <span id="sm-field-l" style={{ fontSize: '0.8125rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--av-graphite)' }}>
                Do engineers use an app?
              </span>
              <div className={s.toggles} role="group" aria-labelledby="sm-field-l">
                {([
                  { v: 'yes', l: 'Yes' },
                  { v: 'no', l: 'No' },
                  { v: 'paper', l: 'Paper' },
                ] as { v: FieldApp; l: string }[]).map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    className={s.toggle}
                    aria-pressed={a.fieldApp === o.v}
                    onClick={() => setA({ ...a, fieldApp: o.v })}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            <div className={s.field}>
              <label htmlFor="sm-size">How many engineers?</label>
              <select
                id="sm-size"
                value={a.teamSize}
                onChange={(e) => setA({ ...a, teamSize: e.target.value as StackAnswers['teamSize'] })}
              >
                {TEAM_SIZES.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </form>

          <div className={s.viz} data-reveal>
            <div className={s.vizHead}>
              <p className="av-body" style={{ margin: 0 }}>
                {result.unmappable ? (
                  'There is not enough running yet to draw a map. That is not a problem, it is a clean start.'
                ) : (
                  <>
                    <span className={s.count}>{result.breaks.length}</span> place
                    {result.breaks.length === 1 ? '' : 's'} where the line breaks.
                  </>
                )}
              </p>
              <div className={s.switch} role="group" aria-label="Map view">
                <button type="button" aria-pressed={view === 'now'} onClick={() => setView('now')}>
                  As it is
                </button>
                <button type="button" aria-pressed={view === 'line'} onClick={() => setView('line')}>
                  On one line
                </button>
              </div>
            </div>

            <div className={s.canvas}>
              <svg
                className={s.svg}
                viewBox={`0 0 ${VB.w} ${VB.h}`}
                role="img"
                aria-label={
                  view === 'now'
                    ? `Your systems today, with ${result.breaks.length} breaks between them`
                    : 'The same systems joined on one line'
                }
              >
                {view === 'now' ? (
                  <>
                    {result.joined.map((l) => {
                      const f = pos(byId[l.from]);
                      const t = pos(byId[l.to]);
                      return (
                        <path
                          key={`j-${l.from}-${l.to}`}
                          className={s.linkJoined}
                          d={`M ${f.cx} ${f.cy} L ${t.cx} ${t.cy}`}
                        />
                      );
                    })}
                    {result.breaks.map((l) => {
                      const f = pos(byId[l.from]);
                      const t = pos(byId[l.to]);
                      return (
                        <path
                          key={`b-${l.from}-${l.to}`}
                          className={s.linkBroken}
                          d={`M ${f.cx} ${f.cy} L ${t.cx} ${t.cy}`}
                        />
                      );
                    })}
                    {result.nodes.map((n) => {
                      const p = pos(n);
                      return (
                        <g className={s.node} key={n.id}>
                          <circle cx={p.cx} cy={p.cy} r="3.4" />
                          <text x={p.cx} y={p.cy + 7.4} textAnchor="middle">{n.label}</text>
                        </g>
                      );
                    })}
                  </>
                ) : (
                  <>
                    <path className={s.spine} d={`M 8 ${VB.h / 2} L 92 ${VB.h / 2}`} />
                    {lineOrder.map((id, i) => {
                      const cx = 8 + (i * 84) / (lineOrder.length - 1);
                      const cy = VB.h / 2;
                      return (
                        <g className={s.node} key={id}>
                          <circle cx={cx} cy={cy} r="3.4" />
                          <text x={cx} y={cy + 7.4} textAnchor="middle">{byId[id].label}</text>
                        </g>
                      );
                    })}
                  </>
                )}
              </svg>
            </div>

            {view === 'now' ? (
              <ul className={s.breaks}>
                {result.breaks.map((b) => (
                  <li className={s.breakItem} key={`${b.from}-${b.to}`}>
                    <span className={s.breakDot} aria-hidden="true" />
                    <span>{b.note}</span>
                  </li>
                ))}
                {result.breaks.length === 0 && (
                  <li className={s.joinedNote}>
                    Nothing here is broken. That is rare, and worth keeping.
                  </li>
                )}
              </ul>
            ) : (
              <p className={s.joinedNote}>
                Same five parts, one spine underneath. The enquiry becomes the job, the job reaches
                the engineer, the engineer signs it off, and the client sees it without ringing anyone.
                That is what we build.
              </p>
            )}

            <p>
              <Link className="av-btn av-btn-primary" href="/demo">
                Book a platform demo <span className="av-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
