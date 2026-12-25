import { useId } from 'react'

interface LogoMarkProps {
  size?: number
  className?: string
}

export function LogoMark({ size = 38, className }: LogoMarkProps) {
  const uid = useId().replace(/:/g, '')
  const accentGradId = `as-accent-${uid}`
  const frameGradId = `as-frame-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className ? `logo-mark ${className}` : 'logo-mark'}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={accentGradId} x1="8" y1="14" x2="40" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--logo-grad-start)" />
          <stop offset="100%" stopColor="var(--logo-grad-end)" />
        </linearGradient>
        <linearGradient id={frameGradId} x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--logo-grad-start)" stopOpacity="0.6" />
          <stop offset="55%" stopColor="var(--logo-grad-end)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--logo-grad-end)" stopOpacity="0.58" />
        </linearGradient>
      </defs>

      {/* Rounded architectural frame */}
      <rect
        x="1.75"
        y="1.75"
        width="44.5"
        height="44.5"
        rx="12"
        className="logo-mark-bg"
        stroke={`url(#${frameGradId})`}
        strokeWidth="1.5"
      />

      {/* Custom geometric A */}
      <path
        d="M10 32.5L16 15.5L22 32.5"
        stroke={`url(#${accentGradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.3 26.8H19.7"
        stroke={`url(#${accentGradId})`}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Custom balanced S */}
      <path
        d="M37.4 18.6C36.2 16.5 34.5 15.5 32.5 15.5C29.8 15.5 28 17.2 28 19.6C28 22.1 29.9 23.1 33 23.9C36.2 24.7 38 25.8 38 28.4C38 30.8 36 32.5 33 32.5C30.8 32.5 29 31.6 27.9 29.5"
        stroke={`url(#${accentGradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle status node dot */}
      <circle cx="38.2" cy="9.8" r="1.5" fill="var(--accent2)" className="logo-mark-dot" />
    </svg>
  )
}
