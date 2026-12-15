import type { Config } from 'tailwindcss';

// Brand tokens. Contrast ratios (WCAG AA needs 4.5:1 for body text):
//   orange #FF6B1A on ink 6.95   | orange-deep #B93A06 on cream 4.99
//   green  #22C55E on ink 8.69   | green-deep  #166534 on cream 6.22
//   ink on orange 6.95 (buttons) | cream on ink 17.26
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        ink: { DEFAULT: '#0A0A0A', 900: '#111111', 800: '#171717', 700: '#262626' },
        cream: { DEFAULT: '#F5EFE0', 200: '#EDE5D1', 300: '#E2D8C0' },
        orange: { DEFAULT: '#FF6B1A', deep: '#B93A06', soft: '#FF8A47' },
        live: { DEFAULT: '#22C55E', deep: '#166534' },
        muted: { ink: '#A3A3A3', cream: '#57534E' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1.04', letterSpacing: '-0.032em' }],
        h2: ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.028em' }],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
