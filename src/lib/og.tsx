import { ImageResponse } from 'next/og';
import { LOGO_PATH } from '@/components/Logo';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

// Branded social card: black base, cream type, orange mark and accent.
export function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A0A0A',
          color: '#F5EFE0',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
          backgroundImage:
            'linear-gradient(to bottom, rgba(245,239,224,0.06) 1px, transparent 1px), linear-gradient(to right, rgba(245,239,224,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="44" height="55" viewBox="0 0 449 558">
            <path fill="#FF6B1A" d={LOGO_PATH} />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>Grittrix</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 24, letterSpacing: 6, color: '#FF6B1A', textTransform: 'uppercase' }}>{eyebrow}</div>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, marginTop: 20, maxWidth: 1000 }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#A3A3A3' }}>
          <div>grittrix.com</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#22C55E' }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: '#22C55E' }} />
            Kampala, Uganda
          </div>
        </div>
      </div>
    ),
    ogSize
  );
}
