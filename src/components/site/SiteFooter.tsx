import Link from 'next/link';
import s from './SiteFooter.module.css';

const COLS = [
  {
    heading: 'Platform',
    links: [
      { href: '/platform', label: 'Avorria Works' },
      { href: '/platform#field', label: 'The engineer app' },
      { href: '/platform#client-view', label: 'The client view' },
    ],
  },
  {
    heading: 'AI',
    links: [
      { href: '/ai', label: 'The agents' },
      { href: '/ai#reception', label: 'AI Reception' },
      { href: '/ai#field-intelligence', label: 'Field Intelligence' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/websites', label: 'Websites' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/work', label: 'Work' },
      { href: '/about', label: 'About' },
      { href: '/demo', label: 'Book a demo' },
    ],
  },
  {
    heading: 'Sectors',
    links: [
      { href: '/sectors/facilities-management', label: 'Facilities management' },
      { href: '/sectors/service-and-trades', label: 'Service and trades' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className="av-shell">
        <p className={s.closing}>Built to run, not to hand over.</p>
        <Link className="av-btn av-btn-primary" href="/demo">
          Book a platform demo <span className="av-arrow" aria-hidden="true">&rarr;</span>
        </Link>

        <div className={s.cols}>
          {COLS.map((c) => (
            <div className={s.col} key={c.heading}>
              <h2>{c.heading}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="av-rule" />
        <div className={s.legal} style={{ paddingTop: '1.5rem' }}>
          <span>Avorria. London and Chicago.</span>
          <span>
            <Link href="/privacy">Privacy</Link> &nbsp; <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
