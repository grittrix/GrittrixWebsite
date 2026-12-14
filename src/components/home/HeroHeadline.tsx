'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

// The last line of the H1 rotates through what we build. All three words stay
// in the DOM, so search engines and screen readers get the full sentence:
// "Software company in Uganda building websites, mobile apps and AI products."
const WORDS = [
  { word: 'websites', before: '', after: ', ' },
  { word: 'mobile apps', before: '', after: ' ' },
  { word: 'AI products', before: 'and ', after: '.' },
];
const EVERY = 2600;

export function HeroHeadline({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (reduce) {
      setStill(true);
      return;
    }
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), EVERY);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <h1 className={cn('text-[clamp(2.3rem,9.4vw,3.6rem)] xl:text-[4.1rem] font-extrabold leading-[1.02] tracking-[-0.045em]', className)}>
      Software company in Uganda building{' '}
      {still ? (
        <span className="text-orange">websites, mobile apps and AI products.</span>
      ) : (
        <span className="mt-1 grid overflow-hidden pb-[0.1em] text-orange">
          {WORDS.map((w, k) => {
            const prev = (i - 1 + WORDS.length) % WORDS.length;
            return (
              <span
                key={w.word}
                className={cn(
                  'col-start-1 row-start-1 whitespace-nowrap transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                  k === i ? 'translate-y-0 opacity-100' : k === prev ? '-translate-y-[70%] opacity-0' : 'translate-y-[70%] opacity-0'
                )}
              >
                {w.before && <span className="sr-only">{w.before}</span>}
                {w.word}
                {w.after && <span className="sr-only">{w.after}</span>}
                {k === i && <span className="ml-1 inline-block h-[0.8em] w-[0.08em] translate-y-[0.08em] animate-blink bg-orange" aria-hidden="true" />}
              </span>
            );
          })}
        </span>
      )}
    </h1>
  );
}
