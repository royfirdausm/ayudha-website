import Link from 'next/link'
import { SITE } from '@/lib/site'

/** Ikon ringkas Ayudha Event untuk cetak & badge kecil. */
export function LogoMark({ light = false, size = 32 }: { light?: boolean; size?: number }) {
  const bg = light ? '#fff' : '#141B26'
  const fg = light ? '#141B26' : '#fff'
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill={bg} />
      <polygon points="16,6 28,6 25,26 13,26" fill="#D91E1E" />
      <text
        x="8.5"
        y="21.5"
        textAnchor="middle"
        fontSize="15"
        fontWeight="900"
        fontStyle="italic"
        fill={fg}
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        A
      </text>
      <text
        x="20.5"
        y="21.5"
        textAnchor="middle"
        fontSize="15"
        fontWeight="900"
        fontStyle="italic"
        fill="#fff"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        E
      </text>
    </svg>
  )
}

/** Logo utama Ayudha Event Contractor. */
export function Logo({ light = false, href = '/' }: { light?: boolean; href?: string }) {
  const fg = light ? '#FFFFFF' : '#0B0D11'
  return (
    <Link
      className="brand"
      href={href}
      aria-label={`${SITE.fullName}, ke beranda`}
      style={light ? { color: '#fff' } : undefined}
    >
      <svg className="logo-wordmark" viewBox="0 0 236 52" height="36" aria-hidden="true">
        <text
          x="3"
          y="29"
          fontSize="28"
          fontWeight="900"
          fontStyle="italic"
          letterSpacing="-0.5"
          fill={fg}
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          AYUDHA
        </text>
        <polygon points="134,4 232,4 224,33 126,33" fill="#D91E1E" />
        <text
          x="179"
          y="27.5"
          textAnchor="middle"
          fontSize="24"
          fontWeight="900"
          fontStyle="italic"
          letterSpacing="-0.4"
          fill="#FFFFFF"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          EVENT
        </text>
        <rect x="4" y="35.5" width="116" height="2.2" fill={fg} />
        <text
          x="5"
          y="48"
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="3.4"
          fill={fg}
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          CONTRACTOR
        </text>
      </svg>
    </Link>
  )
}
