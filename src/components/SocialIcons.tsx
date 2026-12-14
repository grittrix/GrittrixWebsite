import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

// Official brand marks in their own colours.
function Icon({ name }: { name: string }) {
  switch (name) {
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#0A66C2" />
          <path
            fill="#fff"
            d="M7.1 9.6H4.6V19h2.5V9.6ZM5.85 5a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM19.4 13.8c0-2.6-.56-4.4-3.55-4.4-1.44 0-2.4.79-2.8 1.54h-.04V9.6h-2.4V19h2.5v-4.66c0-1.23.23-2.42 1.76-2.42 1.5 0 1.52 1.4 1.52 2.5V19h2.5v-5.2Z"
          />
        </svg>
      );
    case 'X':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#000" />
          <rect x=".5" y=".5" width="23" height="23" rx="4.5" fill="none" stroke="#fff" strokeOpacity=".25" />
          <path fill="#fff" d="M16.3 5h2.2l-4.8 5.5L19.4 19h-4.4l-3.5-4.5-4 4.5H5.3l5.1-5.9L5 5h4.5l3.1 4.1L16.3 5Zm-.8 12.6h1.2L8.6 6.3H7.3l8.2 11.3Z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#1877F2" />
          <path fill="#fff" d="M15.7 24v-8.9h3l.45-3.5H15.7V9.4c0-1 .28-1.7 1.73-1.7h1.85V4.6c-.32-.05-1.42-.14-2.7-.14-2.67 0-4.5 1.63-4.5 4.62v2.56H9.07v3.5h3.01V24h3.62Z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
              <stop offset="0" stopColor="#FDF497" />
              <stop offset=".05" stopColor="#FDF497" />
              <stop offset=".45" stopColor="#FD5949" />
              <stop offset=".6" stopColor="#D6249F" />
              <stop offset=".9" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect width="24" height="24" rx="5" fill="url(#ig-grad)" />
          <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.7" />
          <circle cx="16.2" cy="7.8" r="1" fill="#fff" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#FF0000" />
          <path fill="#fff" d="M9.8 8.2v7.6l6.4-3.8-6.4-3.8Z" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#000" />
          <rect x=".5" y=".5" width="23" height="23" rx="4.5" fill="none" stroke="#fff" strokeOpacity=".25" />
          {[
            ['#25F4EE', -0.6, -0.6],
            ['#FE2C55', 0.6, 0.6],
            ['#fff', 0, 0],
          ].map(([c, dx, dy]) => (
            <path
              key={c as string}
              transform={`translate(${dx} ${dy})`}
              fill={c as string}
              d="M15.9 4.5h-2.4v10.1a2.2 2.2 0 1 1-1.9-2.2V9.9a4.7 4.7 0 1 0 4.3 4.7V9.5a5.9 5.9 0 0 0 3.4 1.1V8.2a3.4 3.4 0 0 1-3.4-3.4v-.3Z"
            />
          ))}
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcons({ className, size = 'h-9 w-9' }: { className?: string; size?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)} aria-label="Grittrix on social media">
      {site.socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Grittrix on ${s.label}`}
            title={s.label}
            className={cn('block overflow-hidden rounded-[22%] transition-transform duration-200 hover:-translate-y-0.5', size)}
          >
            <Icon name={s.label} />
          </a>
        </li>
      ))}
    </ul>
  );
}
