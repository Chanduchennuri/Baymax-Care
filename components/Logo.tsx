import React from 'react'

interface LogoProps {
  className?: string
}

export default function Logo({ className }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-label="BaymaxCare Logo"
    >
      {/* Rounded square background */}
      <rect x="4" y="4" width="56" height="56" rx="12" fill="#2563EB" />
      {/* Medical cross */}
      <path d="M30 18h4v10h10v4H34v10h-4V32H20v-4h10V18z" fill="#ffffff" opacity="0.9" />
      {/* Heart overlay */}
      <path
        d="M32 44c-6-4.8-10-8.3-10-12.2C22 28.6 24.7 26 28 26c2 0 3.6 1 4 2.6C32.4 27 34 26 36 26c3.3 0 6 2.6 6 5.8C42 35.7 38 39.2 32 44z"
        fill="#FDE68A"
      />
    </svg>
  )
}


