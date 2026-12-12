import { cn } from '@/lib/utils';

export const LOGO_PATH =
  'M226 0 449 134v83L226 97 80 187v185l146 90 117-72-118-80v-83l222 130v67L226 558 0 424V137z';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 449 558" aria-hidden="true" className={cn('h-8 w-auto', className)}>
      <path fill="#FF6B1A" d={LOGO_PATH} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-8" />
      <span className="text-xl font-bold tracking-tight">Grittrix</span>
    </span>
  );
}
