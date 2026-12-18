import { useId } from 'react'

interface LogoProps {
  isNameVisible?: boolean
}

function Logo({ isNameVisible = true }: LogoProps) {
  const gradientId = `logo-gradient-${useId().replace(/:/g, '')}`
  const gradientFill = `url(#${gradientId})`

  return (
    <div className="logo">
      <svg
        className="logo-icon"
        viewBox="0 0 64 64"
        width="40"
        height="40"
        role="img"
        aria-label="Logo di MusicHaze"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--gradient-start)' }} />
            <stop offset="1" style={{ stopColor: 'var(--gradient-end)' }} />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill={gradientFill} className="logo-halo logo-halo-outer" />
        <circle cx="32" cy="32" r="24" fill={gradientFill} className="logo-halo logo-halo-inner" />
        <circle cx="32" cy="32" r="18" fill={gradientFill} className="logo-core" />
        <rect x="24.5" y="27" width="4" height="10" rx="2" className="logo-bar" />
        <rect x="30" y="22" width="4" height="20" rx="2" className="logo-bar" />
        <rect x="35.5" y="25" width="4" height="14" rx="2" className="logo-bar" />
      </svg>
      <span
        className={isNameVisible ? 'logo-name' : 'logo-name logo-name-collapsed'}
        aria-hidden={!isNameVisible}
      >
        Music<span className="logo-name-accent">Haze</span>
      </span>
    </div>
  )
}

export default Logo
