'use client';

import * as React from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

// Code types into the editor, then the finished UI it describes appears
// and a green "deployed" line confirms it is live. Loops quietly.
const CODE = [
  { t: 'export default function Checkout() {', c: 'text-cream' },
  { t: '  const order = useOrder("#1042");', c: 'text-cream/80' },
  { t: '  return (', c: 'text-cream' },
  { t: '    <Receipt total={order.total}', c: 'text-orange-soft' },
  { t: '      pay="Mobile Money"', c: 'text-orange-soft' },
  { t: '      sendTo="WhatsApp" />', c: 'text-orange-soft' },
  { t: '  );', c: 'text-cream' },
  { t: '}', c: 'text-cream' },
];
const TOTAL = CODE.reduce((n, l) => n + l.t.length, 0);

export function HeroPanel() {
  const reduce = useReducedMotion();
  const [chars, setChars] = React.useState(0);
  const [phase, setPhase] = React.useState<'typing' | 'built' | 'live'>('typing');

  React.useEffect(() => {
    if (reduce) {
      setChars(TOTAL);
      setPhase('live');
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    if (phase === 'typing') {
      if (chars < TOTAL) timer = setTimeout(() => setChars((c) => c + 2), 28);
      else timer = setTimeout(() => setPhase('built'), 300);
    } else if (phase === 'built') {
      timer = setTimeout(() => setPhase('live'), 900);
    } else {
      timer = setTimeout(() => {
        setChars(0);
        setPhase('typing');
      }, 5200);
    }
    return () => clearTimeout(timer);
  }, [chars, phase, reduce]);

  let remaining = chars; // characters left to reveal, line by line
  const built = phase !== 'typing';

  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-8 rounded-[2rem] bg-orange/10 blur-3xl" />
      <div className="relative grid gap-4">
        {/* Editor */}
        <div className="overflow-hidden rounded-2xl border border-cream/10 bg-ink-900 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-cream/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-cream/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-cream/20" />
            <span className="ml-3 font-mono text-xs text-muted-ink">checkout.tsx</span>
          </div>
          <pre className="h-[228px] overflow-hidden p-5 font-mono text-[13px] leading-6 sm:text-sm">
            {CODE.map((line, i) => {
              const shown = line.t.slice(0, Math.max(0, remaining));
              const before = remaining;
              remaining -= line.t.length;
              // The cursor sits on the line currently being typed.
              const typingHere = phase === 'typing' && before >= 0 && before < line.t.length;
              return (
                <div key={i} className={cn('whitespace-pre', line.c)}>
                  <span className="mr-4 inline-block w-4 select-none text-right text-cream/25">{i + 1}</span>
                  {shown}
                  {typingHere && <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-blink bg-orange" />}
                </div>
              );
            })}
          </pre>
          <div className="flex h-10 items-center border-t border-cream/10 px-5 font-mono text-xs">
            <span className={cn('transition-opacity duration-300', phase === 'live' ? 'text-live opacity-100' : 'opacity-0')}>
              ✓ deployed to production
            </span>
          </div>
        </div>

        {/* Finished UI */}
        <div
          className={cn(
            'rounded-2xl bg-cream p-5 text-ink shadow-2xl transition-[opacity,transform] duration-500 sm:ml-16',
            built ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-cream">Order #1042</p>
              <p className="mt-1 text-2xl font-bold tracking-tight">UGX 185,000</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-live-deep/10 px-2.5 py-1 font-mono text-[11px] font-medium text-live-deep">
              <span className="h-1.5 w-1.5 rounded-full bg-live-deep" />
              Paid
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-ink/5 px-3 py-2">
              <p className="text-[11px] text-muted-cream">Paid with</p>
              <p className="font-semibold">Mobile Money</p>
            </div>
            <div className="rounded-xl bg-ink/5 px-3 py-2">
              <p className="text-[11px] text-muted-cream">Receipt sent</p>
              <p className="font-semibold">WhatsApp</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
