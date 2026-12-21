export function EyeGlyph({ color = '#FFFFFF', size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.5 18C7.6 12.2 12.4 9.2 18 9.2C23.6 9.2 28.4 12.2 31.5 18C28.4 23.8 23.6 26.8 18 26.8C12.4 26.8 7.6 23.8 4.5 18Z"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="4.8" fill={color} />
    </svg>
  )
}

export function BadgeGlyph({ config, size = 'large' }) {
  if (config.customLogoUrl) {
    return (
      <img
        src={config.customLogoUrl}
        alt="Brand logo"
        draggable={false}
        style={{
          width: size === 'large' ? '64%' : '72%',
          height: size === 'large' ? '64%' : '72%',
          objectFit: 'contain',
          pointerEvents: 'none',
        }}
      />
    )
  }

  if (config.badgeType === 'eye') {
    return <EyeGlyph color={config.badgeTextColor} size={size === 'large' ? 36 : 15} />
  }

  return (
    <span
      className={size === 'large' ? 'pendulum-badge-text' : ''}
      style={{
        color: config.badgeTextColor,
        fontSize: size === 'large' ? (config.badgeText.length > 2 ? '20px' : '27px') : '10px',
      }}
    >
      {config.badgeText || 'A'}
    </span>
  )
}
