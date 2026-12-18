'use client';
import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import 'lenis/dist/lenis.css';

/**
 * Drives Lenis from GSAP's ticker so scrolling and animation share one frame.
 *
 * This sits in a CHILD of ReactLenis deliberately. lenis/react keeps the
 * instance in its own React state, so it does not exist on the first pass:
 * reading it through a ref in the parent's effect gives undefined, the effect
 * returns early, and because autoRaf is off nothing ever calls lenis.raf().
 * Lenis still swallows the wheel event, so the page stops responding to the
 * mouse wheel entirely while programmatic scrolling carries on working.
 * Taking the instance from context instead means this effect runs the moment
 * the instance appears, whatever order the effects fire in.
 */
function LenisGsapBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    // late fonts shift layout and break trigger positions
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(raf);
      lenis.off('scroll', ScrollTrigger.update);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // Pause every loop on a hidden tab
  useEffect(() => {
    const onVis = () => {
      const hidden = document.visibilityState === 'hidden';
      document.body.classList.toggle('paused', hidden);
      if (hidden) gsap.globalTimeline.pause();
      else gsap.globalTimeline.resume();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Reduced motion gets the browser's own scrolling, untouched.
  if (reduced) return <>{children}</>;

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.085, smoothWheel: true }}>
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
