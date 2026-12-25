import type { SVGProps } from 'react'

export type IconName =
  | 'arrow-right'
  | 'bolt'
  | 'building'
  | 'check'
  | 'check-circle'
  | 'code'
  | 'code-branch'
  | 'copy'
  | 'database'
  | 'docker'
  | 'download'
  | 'envelope'
  | 'exclamation-circle'
  | 'expand-alt'
  | 'github'
  | 'graduation-cap'
  | 'java'
  | 'leaf'
  | 'linkedin'
  | 'lock'
  | 'map-marker-alt'
  | 'network-wired'
  | 'paper-plane'
  | 'phone'
  | 'project-diagram'
  | 'react'
  | 'robot'
  | 'server'
  | 'shield-alt'
  | 'sitemap'
  | 'spinner'
  | 'stream'
  | 'sync-alt'
  | 'tools'
  | 'university'
  | 'vials'

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName
  size?: number | string
}

export function Icon({ name, size = '1em', className, ...props }: IconProps) {
  const base: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    className: className ? `svg-icon ${className}` : 'svg-icon',
    ...props,
  }

  switch (name) {
    case 'arrow-right':
      return (
        <svg {...base}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      )
    case 'bolt':
      return (
        <svg {...base}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
    case 'building':
      return (
        <svg {...base}>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
        </svg>
      )
    case 'check':
      return (
        <svg {...base}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )
    case 'check-circle':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    case 'code':
      return (
        <svg {...base}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 'code-branch':
      return (
        <svg {...base}>
          <line x1="6" y1="3" x2="6" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
        </svg>
      )
    case 'copy':
      return (
        <svg {...base}>
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )
    case 'database':
      return (
        <svg {...base}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      )
    case 'docker':
      return (
        <svg {...base} fill="currentColor" stroke="none">
          <path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zM7 7h2v2H7V7zm-3 3h2v2H4v-2zm3 0h2v2H7v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-3-6h2v2h-2V4zm12.4 7.5c-.5-.4-1.5-.5-2.3-.3-.2-.8-.7-1.5-1.5-2l-.4-.3-.3.4c-.4.6-.6 1.6-.2 2.4-.3.2-.8.4-1.5.4H2.1l-.1.6c-.2 1.8.2 3.8 1.3 5.2C4.5 19.6 6.5 20.4 9.2 20.4c4.9 0 8.6-2.2 10.4-6.3.7 0 2.2 0 3-1.4l.1-.3-.3-.2z" />
        </svg>
      )
    case 'download':
      return (
        <svg {...base}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      )
    case 'envelope':
      return (
        <svg {...base}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      )
    case 'exclamation-circle':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      )
    case 'expand-alt':
      return (
        <svg {...base}>
          <polyline points="15 3 21 3 21 9" />
          <polyline points="9 21 3 21 3 15" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      )
    case 'github':
      return (
        <svg {...base} fill="currentColor" stroke="none">
          <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .5Z" />
        </svg>
      )
    case 'graduation-cap':
      return (
        <svg {...base}>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
          <path d="M22 10v6" />
        </svg>
      )
    case 'java':
      return (
        <svg {...base}>
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <path d="M6 2v3M10 2v3M14 2v3" />
        </svg>
      )
    case 'leaf':
      return (
        <svg {...base}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...base} fill="currentColor" stroke="none">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21h-4V9Z" />
        </svg>
      )
    case 'lock':
      return (
        <svg {...base}>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      )
    case 'map-marker-alt':
      return (
        <svg {...base}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    case 'network-wired':
      return (
        <svg {...base}>
          <rect x="16" y="16" width="6" height="6" rx="1" />
          <rect x="2" y="16" width="6" height="6" rx="1" />
          <rect x="9" y="2" width="6" height="6" rx="1" />
          <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
          <path d="M12 12V8" />
        </svg>
      )
    case 'paper-plane':
      return (
        <svg {...base}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...base}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    case 'project-diagram':
      return (
        <svg {...base}>
          <rect x="3" y="3" width="6" height="6" rx="1" />
          <rect x="15" y="9" width="6" height="6" rx="1" />
          <rect x="3" y="15" width="6" height="6" rx="1" />
          <path d="M9 6h3v12H9M12 12h3" />
        </svg>
      )
    case 'react':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'robot':
      return (
        <svg {...base}>
          <rect x="3" y="11" width="18" height="10" rx="2" />
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v4" />
          <line x1="8" y1="16" x2="8.01" y2="16" />
          <line x1="16" y1="16" x2="16.01" y2="16" />
        </svg>
      )
    case 'server':
      return (
        <svg {...base}>
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      )
    case 'shield-alt':
      return (
        <svg {...base}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    case 'sitemap':
      return (
        <svg {...base}>
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <rect x="2" y="17" width="6" height="4" rx="1" />
          <rect x="9" y="17" width="6" height="4" rx="1" />
          <rect x="16" y="17" width="6" height="4" rx="1" />
          <path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M12 12v5" />
        </svg>
      )
    case 'spinner':
      return (
        <svg
          {...base}
          className={className ? `svg-icon svg-spin ${className}` : 'svg-icon svg-spin'}
        >
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
      )
    case 'stream':
      return (
        <svg {...base}>
          <path d="M3 6h14l-3-3M21 12H7l3-3M3 18h14l-3-3" />
        </svg>
      )
    case 'sync-alt':
      return (
        <svg {...base}>
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      )
    case 'tools':
      return (
        <svg {...base}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      )
    case 'university':
      return (
        <svg {...base}>
          <path d="M3 21h18M4 18h16M12 3 2 8h20L12 3Z" />
          <path d="M6 8v10M10 8v10M14 8v10M18 8v10" />
        </svg>
      )
    case 'vials':
      return (
        <svg {...base}>
          <path d="M9 2v6l-4.5 9a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L15 8V2" />
          <path d="M8 2h8M7 15h10" />
        </svg>
      )
  }
}
