'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, smoothstep } from '@/lib/gsap';
import { HERO_BANDS, HERO_SETTLE } from '@/lib/home';
import s from './HeroFilm.module.css';

const DESKTOP_SRC = '/media/hero-scrub.v1.mp4';
const MOBILE_SRC = '/media/hero-scrub-mobile.v1.mp4';
const DESKTOP_BYTES = 6_300_000;
const MOBILE_BYTES = 2_200_000;

/** Streams the film as a Blob behind an honest progress ring. */
async function loadBlob(
  url: string,
  knownBytes: number,
  onProgress: (f: number) => void,
  signal: AbortSignal,
) {
  const res = await fetch(url, { priority: 'low', signal } as RequestInit);
  if (!res.ok || !res.body) throw new Error('film unavailable');
  const total = Number(res.headers.get('Content-Length')) || knownBytes;
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let got = 0;
  let last = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    got += value.length;
    const now = performance.now();
    if (now - last > 100) {
      last = now;
      onProgress(Math.min(1, got / total));
    }
  }
  onProgress(1);
  return URL.createObjectURL(new Blob(chunks as BlobPart[], { type: 'video/mp4' }));
}

export function HeroFilm() {
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(0);
  const [streaming, setStreaming] = useState(false);
  const [failed, setFailed] = useState(false);

  useGSAP(
    () => {
      const film = root.current;
      if (!film) return;

      /* ---- one writer for every band value ---- */
      const bandEls = Array.from(film.querySelectorAll<HTMLElement>('[data-band]'));

      /**
       * The gap between two authored beats IS the handover, so none of it is
       * dead air: the departing beat leaves upward behind its mask while the
       * arriving one rises into it. Every band shares one grid cell, so the
       * two windows overlap only slightly. Any more and both beats are legible
       * at once and the lines interleave; any less and the screen goes empty,
       * which is what this replaced.
       */
      const HANDOVER_OVERLAP = 0.2;
      const plan = bandEls.map((el, i) => {
        const a = Number(el.dataset.a);
        const b = Number(el.dataset.b);
        const prevEnd = i > 0 ? Number(bandEls[i - 1].dataset.b) : null;
        const nextStart =
          i < bandEls.length - 1 ? Number(bandEls[i + 1].dataset.a) : null;
        const half = 0.5 + HANDOVER_OVERLAP / 2;
        return {
          el,
          isFirst: el.dataset.first === '1',
          isLast: el.dataset.last === '1',
          // Arrive across the back of the gap behind this beat.
          inFrom: prevEnd === null ? a : a - (a - prevEnd) * half,
          inTo: a,
          // Leave across the front of the gap ahead of it.
          outFrom: b,
          outTo: nextStart === null ? b : b + (nextStart - b) * half,
          ramp: Number(el.dataset.ramp || Math.min(0.025, (b - a) * 0.35)),
        };
      });

      const cache = new Map<HTMLElement, { o: number; k: number; x: number }>();
      let shown = 0;
      /** Band one opens assembled: k = max(scrollK, loadK). */
      let loadK = 0;

      /** Land exactly on the endpoints: the delta gate alone leaves a residue. */
      const snap = (v: number) => (v < 0.004 ? 0 : v > 0.996 ? 1 : v);
      const changed = (prev: number | undefined, next: number) =>
        prev === undefined ||
        Math.abs(prev - next) > 0.008 ||
        ((next === 0 || next === 1) && prev !== next);

      function setBands(p: number) {
        plan.forEach((d) => {
          const el = d.el;
          const fadeIn = d.isFirst ? loadK : smoothstep(p, d.inFrom, d.inTo);
          const exit = d.isLast ? 0 : smoothstep(p, d.outFrom, d.outTo);
          const o = snap(fadeIn * (1 - exit));
          const x = snap(exit);

          const scrollK = gsap.utils.clamp(0, 1, (p - d.inFrom) / d.ramp);
          const k = snap(d.isFirst ? Math.max(scrollK, loadK) : scrollK);

          const prev = cache.get(el);
          if (changed(prev?.o, o)) el.style.setProperty('--o', o.toFixed(3));
          if (changed(prev?.x, x)) el.style.setProperty('--xk', x.toFixed(3));
          if (changed(prev?.k, k)) {
            el.style.setProperty('--k', k.toFixed(3));
            el.style.setProperty('--lk', k.toFixed(3));
            if (d.isLast) {
              el.style.setProperty('--ks', gsap.utils.clamp(0, 1, (k - 0.25) / 0.45).toFixed(3));
              el.style.setProperty('--kb', gsap.utils.clamp(0, 1, (k - 0.5) / 0.45).toFixed(3));
            }
            const words = el.querySelectorAll<HTMLElement>('[data-w]');
            words.forEach((w, i) => {
              const th = (i / Math.max(1, words.length)) * 0.6;
              w.style.setProperty('--wk', gsap.utils.clamp(0, 1, (k - th) * 2.6).toFixed(3));
            });
          }
          cache.set(el, { o, k, x });
        });
      }

      const FULL = '(prefers-reduced-motion: no-preference) and (min-width: 1025px) and (pointer: fine)';
      const TOUCH =
        '(prefers-reduced-motion: no-preference) and (max-width: 1024px), (prefers-reduced-motion: no-preference) and (pointer: coarse)';
      const STILL = '(prefers-reduced-motion: reduce)';

      const mm = gsap.matchMedia();

      mm.add({ full: FULL, touch: TOUCH, still: STILL }, (ctx) => {
        const { full, touch } = ctx.conditions as Record<string, boolean>;
        const mode = full ? 'full' : touch ? 'touch' : 'still';
        document.documentElement.dataset.heroMode = mode;

        if (mode === 'still') {
          // Composed final states. No media request at all.
          loadK = 1;
          setBands(1);
          return;
        }

        const video = videoRef.current!;
        const controller = new AbortController();
        let objectUrl: string | null = null;
        let disposed = false;

        /* ---- seek gating: never write currentTime while a seek is in flight ---- */
        let seekBusy = false;
        let pending: number | null = null;
        const requestSeek = (t: number) => {
          if (!video.duration) return;
          if (seekBusy) {
            pending = t;
            return;
          }
          seekBusy = true;
          video.currentTime = t;
        };
        const onSeeked = () => {
          seekBusy = false;
          if (pending !== null) {
            const t = pending;
            pending = null;
            requestSeek(t);
          }
        };
        const onError = () => {
          seekBusy = false;
          pending = null;
          setFailed(true);
          setStreaming(false);
        };
        video.addEventListener('seeked', onSeeked);
        video.addEventListener('error', onError);

        /* ---- the drive loop, resting when converged ---- */
        let target = 0;
        let running = false;
        let onScreen = false;
        const K = 0.2;

        const tick = (_t: number, deltaTime: number) => {
          const dt = Math.min(100, deltaTime);
          shown += (target - shown) * (1 - Math.pow(1 - K, dt / 16.667));
          if (Math.abs(target - shown) < 0.0005) {
            shown = target;
            stop();
          }
          if (video.duration) requestSeek(shown * video.duration);
          setBands(shown);
        };
        const wake = () => {
          if (!running && onScreen) {
            running = true;
            gsap.ticker.add(tick);
          }
        };
        const stop = () => {
          if (running) {
            running = false;
            gsap.ticker.remove(tick);
          }
        };

        // The load ramp shares the single writer, so nothing can desynchronise.
        const ramp = { v: 0 };
        const rampTween = gsap.to(ramp, {
          v: 1,
          duration: 1.2,
          ease: 'expo.out',
          delay: 0.15,
          onUpdate: () => {
            loadK = ramp.v;
            setBands(shown);
          },
        });

        const st = ScrollTrigger.create({
          trigger: film,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            target = self.progress;
            wake();
          },
          onToggle: (self) => {
            onScreen = self.isActive;
            if (onScreen) wake();
            else stop();
          },
        });

        /* ---- stream the film once the poster has painted ---- */
        const src = mode === 'full' ? DESKTOP_SRC : MOBILE_SRC;
        const bytes = mode === 'full' ? DESKTOP_BYTES : MOBILE_BYTES;

        let watchdog: number | undefined;
        const armWatchdog = () => {
          window.clearTimeout(watchdog);
          watchdog = window.setTimeout(() => controller.abort(), 20_000);
        };

        const start = window.setTimeout(async () => {
          if (disposed) return;
          setStreaming(true);
          armWatchdog();
          try {
            objectUrl = await loadBlob(
              src,
              bytes,
              (f) => {
                setLoad(f);
                armWatchdog();
              },
              controller.signal,
            );
            if (disposed) return;
            window.clearTimeout(watchdog);
            video.src = objectUrl;
            video.addEventListener(
              'canplay',
              () => {
                if (disposed) return;
                requestSeek(shown * (video.duration || 0));
                video.dataset.ready = '1';
                setStreaming(false);
              },
              { once: true },
            );
            video.load();
          } catch {
            if (!disposed) {
              setFailed(true);
              setStreaming(false);
            }
          }
        }, 600);

        return () => {
          disposed = true;
          window.clearTimeout(start);
          window.clearTimeout(watchdog);
          controller.abort();
          rampTween.kill();
          st.kill();
          stop();
          cache.clear();
          video.removeEventListener('seeked', onSeeked);
          video.removeEventListener('error', onError);
          video.removeAttribute('src');
          delete video.dataset.ready;
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
      });
    },
    { scope: root },
  );

  const ringR = 15;
  const ringC = 2 * Math.PI * ringR;

  return (
    <section ref={root} className={s.film} aria-label="Avorria">
      <div className={s.stage}>
        <div className={s.media}>
          <Image
            className={s.poster}
            src="/media/hero-poster.v1.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            aria-hidden="true"
          />
          <video
            ref={videoRef}
            className={s.video}
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
          <div className={s.baseScrim} aria-hidden="true" />
        </div>

        <div className={s.bands}>
          <div className={s.bandsInner}>
            {HERO_BANDS.map((band, i) => (
              <div
                key={band.id}
                className={`${s.band} ${s.beatBand}`}
                data-band
                data-a={band.a}
                data-b={band.b}
                data-first={i === 0 ? '1' : undefined}
              >
                <p className={s.beat}>
                  {band.lines.map((line, li) => (
                    <span className={s.line} key={li}>
                      <span>
                        {band.snap
                          ? line.split(' ').map((w, wi) => (
                              <span className={s.snapWord} data-w key={wi}>
                                {w}
                                {wi < line.split(' ').length - 1 ? ' ' : ''}
                              </span>
                            ))
                          : line}
                      </span>
                    </span>
                  ))}
                </p>
              </div>
            ))}

            <div
              className={`${s.band} ${s.bandSettle}`}
              data-band
              data-a={HERO_SETTLE.a}
              data-b={HERO_SETTLE.b}
              data-last="1"
              data-ramp="0.14"
            >
              <h1 className="av-display">
                {HERO_SETTLE.headline.map((line, li) => (
                  <span className={s.line} key={li}>
                    <span>{line}</span>
                  </span>
                ))}
              </h1>
              <p className={`av-lead av-measure ${s.settleLead}`}>{HERO_SETTLE.lead}</p>
              <div className={s.settleCtas}>
                <Link className="av-btn av-btn-primary" href="/demo">
                  Book a platform demo <span className="av-arrow" aria-hidden="true">&rarr;</span>
                </Link>
                <a className="av-btn av-btn-secondary" href="#stack-map">
                  See what you run today
                </a>
              </div>
            </div>
          </div>
        </div>

        {streaming && !failed && (
          <svg className={s.ring} width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <circle className={s.ringTrack} cx="18" cy="18" r={ringR} />
            <circle
              className={s.ringFill}
              cx="18"
              cy="18"
              r={ringR}
              strokeDasharray={ringC}
              strokeDashoffset={ringC * (1 - load)}
            />
          </svg>
        )}
        {(failed || (!streaming && load === 0)) && <p className={s.cue}>Scroll</p>}
      </div>
    </section>
  );
}
