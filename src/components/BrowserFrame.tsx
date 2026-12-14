import Image from 'next/image';
import { cn } from '@/lib/utils';

// Screenshots are captured at 1440x900, so they fill this frame exactly:
// nothing is cropped and nothing is drawn over the site itself.
export function BrowserFrame({
  src,
  alt,
  address,
  priority,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  tone = 'dark',
  className,
}: {
  src: string;
  alt: string;
  address: string;
  priority?: boolean;
  sizes?: string;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    <figure
      className={cn(
        'overflow-hidden rounded-xl border shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]',
        dark ? 'border-cream/10 bg-ink-800' : 'border-ink/10 bg-white',
        className
      )}
    >
      <div className={cn('flex items-center gap-3 border-b px-3 py-2', dark ? 'border-cream/10' : 'border-ink/10 bg-cream-200/60')}>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span
          className={cn(
            'w-0 min-w-0 flex-1 truncate rounded-md px-3 py-1 text-center font-mono text-[11px]',
            dark ? 'bg-ink text-cream/60' : 'bg-white text-ink/60'
          )}
        >
          {address}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      <Image src={src} alt={alt} width={1440} height={900} priority={priority} sizes={sizes} className="block h-auto w-full" />
    </figure>
  );
}

export function hostOf(url: string | null) {
  if (!url) return 'coming soon';
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}
