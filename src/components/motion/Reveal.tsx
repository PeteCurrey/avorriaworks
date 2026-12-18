'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/** One batched entrance for everything marked [data-reveal] inside. */
export function Reveal({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 85%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'expo.out',
              stagger: 0.08,
              // retire the stagger delays so hovers never lag behind
              onComplete: () => gsap.set(els, { clearProps: 'transitionDelay,willChange' }),
            }),
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-reveal]', { opacity: 1, y: 0 });
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
