'use client';

import * as React from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { liveProducts } from '@/lib/products';
import { hostOf } from '@/components/BrowserFrame';
import { cn } from '@/lib/utils';

// For each live product: a line of code types out, "deploys", and the browser
// switches to that product's real, live screenshot. Then the next one.
const SNIPPETS: Record<string, string[]> = {
  stockdesk: ['sale.record(items)', 'pay.with("MTN MoMo")', 'receipt.send("WhatsApp")'],
  travel: ['trip.plan({ to: "Zanzibar" })', 'visa.assist(traveller)', 'flights.book(best)'],
  movies: ['catalog.load("trending")', 'player.stream(title)', 'signUp = false'],
  nestly: ['campus.verify(student)', 'market.list(item)', 'chat.offer(price)'],
};

type Phase = 'typing' | 'deploying' | 'live';

export function HeroPanel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [chars, setChars] = React.useState(0);
  const [phase, setPhase] = React.useState<Phase>('typing');

  const product = liveProducts[index];
  const lines = SNIPPETS[product.slug] ?? [];
  const total = lines.reduce((n, l) => n + l.length, 0);

  React.useEffect(() => {
    if (reduce) {
      setChars(total);
      setPhase('live');
      return;
    }
    let t: ReturnType<typeof setTimeout>;
    if (phase === 'typing') {
      t = chars < total ? setTimeout(() => setChars((c) => c + 1), 38) : setTimeout(() => setPhase('deploying'), 250);
    } else if (phase === 'deploying') {
      t = setTimeout(() => setPhase('live'), 700);
    } else {
      t = setTimeout(() => {
        setIndex((i) => (i + 1) % liveProducts.length);
        setChars(0);
        setPhase('typing');
      }, 3600);
    }
    return () => clearTimeout(t);
  }, [chars, phase, reduce, total]);

  let left = chars;

  return (
    <div className="relative" aria-hidden="true">
      {/* Browser showing the real product */}
      <div className="overflow-hidden rounded-xl border border-cream/15 bg-ink-800 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-3 border-b border-cream/10 px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </span>
          <span className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-ink px-3 py-1 font-mono text-[11px] text-cream/70">
            <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full transition-colors', phase === 'live' ? 'bg-live' : 'bg-cream/30')} />
            <span className="truncate">{hostOf(product.url)}</span>
          </span>
          <span className="w-[42px]" />
        </div>
        <div className="relative aspect-[16/10] bg-ink">
          {liveProducts.map((p, i) => (
            <Image
              key={p.slug}
              src={p.image}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 560px, 92vw"
              className={cn('object-contain transition-opacity duration-700', i === index && phase === 'live' ? 'opacity-100' : 'opacity-0')}
            />
          ))}
          <div
            className={cn(
              'absolute inset-0 grid place-items-center font-mono text-xs text-cream/40 transition-opacity duration-300',
              phase === 'live' ? 'opacity-0' : 'opacity-100'
            )}
          >
            {phase === 'deploying' ? 'deploying…' : 'building…'}
          </div>
        </div>
      </div>

      {/* Editor, overlapping the browser */}
      <div className="relative -mt-10 ml-4 w-[88%] overflow-hidden rounded-xl border border-cream/15 bg-[#111] shadow-2xl sm:-mt-16 sm:ml-[-1.5rem] sm:w-[78%]">
        <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2 font-mono text-[11px] text-muted-ink">
          <span>{product.slug}.ts</span>
          <span className={cn('transition-colors', phase === 'typing' ? 'text-muted-ink' : 'text-live')}>
            {phase === 'typing' ? '● editing' : '✓ deployed'}
          </span>
        </div>
        <pre className="h-[92px] overflow-hidden px-4 py-3 font-mono text-[12.5px] leading-[22px] text-cream sm:text-[13px]">
          {lines.map((line, i) => {
            const before = left;
            const shown = line.slice(0, Math.max(0, left));
            left -= line.length;
            const cursor = phase === 'typing' && before >= 0 && before < line.length;
            return (
              <div key={i} className="whitespace-pre">
                <span className="mr-3 select-none text-cream/25">{i + 1}</span>
                <span className="text-orange-soft">{shown.split('(')[0]}</span>
                {shown.includes('(') && <span className="text-cream/85">{shown.slice(shown.indexOf('('))}</span>}
                {cursor && <span className="ml-px inline-block h-[14px] w-[7px] translate-y-0.5 animate-blink bg-orange" />}
              </div>
            );
          })}
        </pre>
      </div>
    </div>
  );
}
