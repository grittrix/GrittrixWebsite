'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Tilt } from '@/components/motion';
import { hostOf } from '@/components/BrowserFrame';
import { liveProducts } from '@/lib/products';
import { cn } from '@/lib/utils';

// Our live products on a laptop and a phone, using real captures of each site.
// It moves on by itself; tap a name to jump, hover or focus to pause.
const SECONDS = 5;
const short = (name: string) => name.replace(/^Grittrix /, '');

export function HeroShowcase() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the first product's screenshots load with the page; the rest follow.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1800);
    return () => clearTimeout(t);
  }, []);

  // `i` is the product asked for; `shown` switches over only once both of its
  // screenshots have loaded, so the frames never flash empty.
  const [shown, setShown] = useState(0);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({ [`d-${liveProducts[0].slug}`]: true, [`m-${liveProducts[0].slug}`]: true });
  const mark = (key: string) => setLoaded((l) => (l[key] ? l : { ...l, [key]: true }));

  useEffect(() => {
    const q = liveProducts[i];
    if (loaded[`d-${q.slug}`] && (!q.mobileImage || loaded[`m-${q.slug}`])) setShown(i);
  }, [i, loaded]);

  const next = () => setI((n) => (n + 1) % liveProducts.length);
  const p = liveProducts[shown];

  return (
    <div
      className="relative isolate"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 bg-[radial-gradient(closest-side,rgba(255,107,26,0.2),transparent)]"
      />

      <Tilt className="relative aspect-[5/4]">
        {/* Laptop / desktop browser */}
        <div className="absolute left-0 top-0 w-[86%] overflow-hidden rounded-xl border border-cream/10 bg-ink-800 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2 border-b border-cream/10 px-3 py-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" />
            <span className="ml-2 w-0 min-w-0 flex-1 truncate rounded-md bg-ink px-3 py-0.5 text-center font-mono text-[10px] text-cream/60 sm:text-[11px]">
              {hostOf(p.url)}
            </span>
            <span className="w-6 sm:w-10" />
          </div>
          <div className="relative aspect-[16/10] bg-ink">
            {liveProducts.map((q, k) =>
              k === 0 || ready || k === i ? (
                <Image
                  key={q.slug}
                  src={q.image}
                  alt={k === shown ? q.imageAlt : ''}
                  fill
                  loading={k === 0 ? 'eager' : 'lazy'}
                  sizes="(min-width: 1024px) 560px, 86vw"
                  onLoad={() => mark(`d-${q.slug}`)}
                  className={cn('object-cover transition-opacity duration-700', k === shown ? 'opacity-100' : 'opacity-0')}
                />
              ) : null
            )}
          </div>
        </div>

        {/* Phone */}
        <motion.div
          className="absolute bottom-0 right-0 w-[31%]"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="relative rounded-[1.4rem] border border-cream/15 bg-[#050505] p-[4px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.95)] sm:rounded-[1.9rem] sm:p-[6px]">
            <div className="overflow-hidden rounded-[1.15rem] bg-black sm:rounded-[1.5rem]">
              <div className="relative h-[14px] sm:h-[22px]" aria-hidden="true">
                <span className="absolute left-1/2 top-1/2 h-[6px] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-800 sm:h-[9px]" />
              </div>
              <div className="relative aspect-[390/844] bg-ink">
              {liveProducts.map((q, k) =>
                q.mobileImage && (k === 0 || ready || k === i) ? (
                  <Image
                    key={q.slug}
                    src={q.mobileImage}
                    alt={k === shown ? `${q.name} on a phone` : ''}
                    fill
                    loading={k === 0 ? 'eager' : 'lazy'}
                    sizes="(min-width: 1024px) 200px, 31vw"
                    onLoad={() => mark(`m-${q.slug}`)}
                    className={cn('object-cover transition-opacity duration-700', k === shown ? 'opacity-100' : 'opacity-0')}
                  />
                ) : null
              )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Live link */}
        <a
          href={p.url!}
          target="_blank"
          rel="noopener"
          className="absolute bottom-[7%] left-0 inline-flex max-w-[64%] items-center gap-2 rounded-full border border-cream/10 bg-ink-900/95 py-1.5 pl-2.5 pr-3 font-mono text-[11px] text-cream shadow-lg hover:border-orange/60 sm:left-[3%] sm:text-xs"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
          </span>
          <span className="text-live">Live</span>
          <span className="truncate text-cream/80">{hostOf(p.url)}</span>
          <span aria-hidden="true" className="text-orange">↗</span>
          <span className="sr-only">(opens {p.name} in a new tab)</span>
        </a>
      </Tilt>

      {/* Product switcher */}
      <div
        className="mt-8 grid grid-cols-4 gap-2 sm:gap-4"
        aria-label="Our live products"
        role="group"
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {liveProducts.map((q, k) => {
          const on = k === i;
          return (
            <button
              key={q.slug}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setReady(true);
                setI(k);
              }}
              className={cn('group py-2 text-left transition-colors', on ? 'text-cream' : 'text-cream/60 hover:text-cream')}
            >
              <span className="block h-[2px] overflow-hidden rounded-full bg-cream/15" aria-hidden="true">
                <span
                  key={on ? `run-${i}` : 'idle'}
                  className={cn('block h-full origin-left bg-orange', on && !reduce && 'animate-[hero-progress_linear_forwards]')}
                  style={{
                    transform: on ? (reduce ? 'scaleX(1)' : undefined) : 'scaleX(0)',
                    animationDuration: `${SECONDS}s`,
                    animationPlayState: paused || shown !== i ? 'paused' : 'running',
                  }}
                  onAnimationEnd={on && !reduce ? next : undefined}
                />
              </span>
              <span className="mt-3 block truncate text-[13px] font-semibold sm:text-sm">{short(q.name)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
