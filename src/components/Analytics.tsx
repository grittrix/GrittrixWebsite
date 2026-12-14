'use client';

// Captures UTM tags on landing and sends click events for WhatsApp, phone,
// email and product links from one listener, so no link needs wiring by hand.
import { useEffect } from 'react';
import { captureAttribution, track } from '@/lib/analytics';
import { products } from '@/lib/products';

const productHosts = new Map(
  products.filter((p) => p.url).map((p) => [new URL(p.url!).hostname.replace(/^www\./, ''), p.slug] as const)
);

function locationOf(el: Element) {
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  const section = el.closest('[data-track], section[id]');
  return section?.getAttribute('data-track') || section?.id || 'page';
}

export function Analytics() {
  useEffect(() => {
    captureAttribution();

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const link_location = locationOf(a);
      if (href.includes('wa.me/')) return track('whatsapp_click', { link_location });
      if (href.startsWith('tel:')) return track('phone_click', { link_location });
      if (href.startsWith('mailto:')) return track('email_click', { link_location });
      try {
        const host = new URL(href, window.location.href).hostname.replace(/^www\./, '');
        const product = productHosts.get(host);
        if (product) track('product_click', { product, link_location });
      } catch {
        // not a URL
      }
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
