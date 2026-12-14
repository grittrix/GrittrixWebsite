import { ImageResponse } from 'next/og';
import { LOGO_PATH } from '@/components/Logo';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

// Branded social card. Everything is centred so the logo still shows when
// WhatsApp, iMessage or LinkedIn crop the preview to a square.
export function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  const long = title.length > 48;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
          background: '#0A0A0A',
          color: '#F5EFE0',
          padding: '64px 90px 56px',
          fontFamily: 'sans-serif',
          backgroundImage:
            'radial-gradient(circle at 50% 120%, rgba(255,107,26,0.28), transparent 60%), linear-gradient(to bottom, rgba(245,239,224,0.05) 1px, transparent 1px), linear-gradient(to right, rgba(245,239,224,0.05) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 56px 56px, 56px 56px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="64" height="80" viewBox="0 0 449 558">
            <path fill="#FF6B1A" d={LOGO_PATH} />
          </svg>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -1.5 }}>Grittrix</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: 24, letterSpacing: 6, color: '#FF6B1A', textTransform: 'uppercase' }}>{eyebrow}</div>
          <div
            style={{
              fontSize: long ? 54 : 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
              marginTop: 18,
              maxWidth: 1000,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 24, color: '#A3A3A3' }}>
          <div>grittrix.com</div>
          <div style={{ width: 6, height: 6, borderRadius: 3, background: '#FF6B1A' }} />
          <div>Software company in Kampala, Uganda</div>
        </div>
      </div>
    ),
    ogSize
  );
}
