interface BrandMarkProps {
  className?: string
}

export default function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      width="40"
      height="40"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="12" fill="#0B1424" stroke="rgba(255,255,255,0.16)" />
      <path
        d="M12 12h16v10c0 4-3 6-8 6-4 0-7-2-8-5"
        fill="none"
        stroke="url(#brand-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="brand-gradient" x1="12" y1="12" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5B9CFF" />
          <stop offset="1" stopColor="#A37BFF" />
        </linearGradient>
      </defs>
    </svg>
  )
}
