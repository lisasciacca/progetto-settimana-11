function Logo() {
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
        <circle cx="32" cy="32" r="30" className="logo-halo logo-halo-outer" />
        <circle cx="32" cy="32" r="24" className="logo-halo logo-halo-inner" />
        <circle cx="32" cy="32" r="18" className="logo-core" />
        <rect x="24.5" y="27" width="4" height="10" rx="2" className="logo-bar" />
        <rect x="30" y="22" width="4" height="20" rx="2" className="logo-bar" />
        <rect x="35.5" y="25" width="4" height="14" rx="2" className="logo-bar" />
      </svg>
      <span className="logo-name">
        Music<span className="logo-name-accent">Haze</span>
      </span>
    </div>
  )
}

export default Logo
