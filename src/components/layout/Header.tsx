'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { Magnetic } from '@/components/motion';
import { nav } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation.
  React.useEffect(() => setOpen(false), [pathname]);

  // Lock scroll, close on Escape, keep focus inside while open.
  React.useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const first = menuRef.current?.querySelector<HTMLElement>('a');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab' && menuRef.current) {
        const items = menuRef.current.querySelectorAll<HTMLElement>('a, button');
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          toggleRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          toggleRef.current?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-orange focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div
        className={cn(
          'border-b transition-[background-color,border-color] duration-300',
          scrolled || open ? 'border-cream/10 bg-ink/90 backdrop-blur-md' : 'border-transparent bg-transparent'
        )}
      >
        <div
          className={cn(
            'container flex items-center justify-between transition-[height] duration-300',
            scrolled ? 'h-16' : 'h-20'
          )}
        >
          <Link href="/" aria-label="Grittrix home" className="text-cream">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-orange',
                      isActive(item.href) ? 'text-orange' : 'text-cream/80'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Magnetic>
                <Link href="/estimate" className="btn-primary min-h-[44px] px-5 py-2 text-sm">
                  Start a project
                </Link>
              </Magnetic>
            </div>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-cream lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <span className={cn('absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform', open && 'translate-y-[6px] rotate-45')} />
                <span className={cn('absolute left-0 top-[6px] h-0.5 w-5 bg-current transition-opacity', open && 'opacity-0')} />
                <span className={cn('absolute left-0 top-3 h-0.5 w-5 bg-current transition-transform', open && '-translate-y-[6px] -rotate-45')} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container py-8">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg py-3 text-2xl font-semibold',
                    isActive(item.href) ? 'text-orange' : 'text-cream'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/estimate" className="btn-primary mt-8 w-full">
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
