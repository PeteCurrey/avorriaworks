'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { NAV } from '@/lib/site';
import s from './SiteNav.module.css';

export function SiteNav() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      ScrollTrigger.create({
        start: 80,
        end: 'max',
        onToggle: (self) => {
          if (ref.current) ref.current.dataset.stuck = self.isActive ? '1' : '0';
        },
      });
    },
    { scope: ref },
  );

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useGSAP(() => {
    if (!open) return;
    gsap.from(`.${s.overlay} a`, {
      y: 28,
      opacity: 0,
      duration: 0.7,
      ease: 'expo.out',
      stagger: 0.06,
      clearProps: 'all',
    });
  }, [open]);

  return (
    <>
      <nav ref={ref} className={s.nav} data-stuck="0" aria-label="Main">
        <div className={`av-shell ${s.inner}`}>
          <Link className={s.mark} href="/" onClick={() => setOpen(false)}>
            Avorria
          </Link>
          <ul className={s.links}>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
          <div className={s.right}>
            <Link className={`av-btn av-btn-primary ${s.desktopCta}`} href="/demo">
              Book a demo
            </Link>
            <button
              className={s.toggle}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className={s.overlay} id="mobile-menu">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <div className={s.overlayCta}>
            <Link className="av-btn av-btn-primary" href="/demo" onClick={() => setOpen(false)}>
              Book a platform demo
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
