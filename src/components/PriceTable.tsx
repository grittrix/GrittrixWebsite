'use client';

import * as React from 'react';
import Link from 'next/link';
import { websitePackages, toUGX, formatUGX, formatUSD, USD_TO_UGX } from '@/lib/pricing';
import { cn } from '@/lib/utils';

export function PriceTable() {
  const [cur, setCur] = React.useState<'UGX' | 'USD'>('UGX');

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="radiogroup" aria-label="Currency" className="inline-flex rounded-xl border border-ink/15 bg-white p-1">
          {(['UGX', 'USD'] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={cur === c}
              onClick={() => setCur(c)}
              className={cn(
                'min-h-[40px] rounded-lg px-5 font-mono text-sm font-medium transition-colors',
                cur === c ? 'bg-ink text-cream' : 'text-ink/70 hover:text-ink'
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="font-mono text-xs text-muted-cream">Rate used: 1 USD = {USD_TO_UGX.toLocaleString('en-US')} UGX</p>
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {websitePackages.map((p) => {
          const price = cur === 'UGX' ? formatUGX(toUGX(p.usd)) : formatUSD(p.usd);
          const alt = cur === 'UGX' ? formatUSD(p.usd) : formatUGX(toUGX(p.usd));
          return (
            <li
              key={p.name}
              className={cn(
                'relative flex flex-col rounded-2xl border p-7',
                p.featured ? 'border-ink bg-ink text-cream' : 'border-ink/10 bg-white/70'
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-orange px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink">
                  Recommended
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className={cn('mt-1 text-sm', p.featured ? 'text-muted-ink' : 'text-muted-cream')}>{p.summary}</p>
              <p className="mt-6 text-3xl font-bold tracking-tight">
                {price}
                {p.plus && '+'}
              </p>
              <p className={cn('mt-1 font-mono text-xs', p.featured ? 'text-muted-ink' : 'text-muted-cream')}>
                about {alt}
                {p.plus && '+'}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span className={cn('font-mono', p.featured ? 'text-orange' : 'text-orange-deep')} aria-hidden="true">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href={`/estimate?service=website-development&package=${p.name.toLowerCase()}`}
                  className={cn('w-full', p.featured ? 'btn-primary' : 'btn bg-ink text-cream hover:bg-ink-800')}
                >
                  Choose {p.name}
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
