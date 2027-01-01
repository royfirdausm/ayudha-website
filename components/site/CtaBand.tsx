'use client'
import { usePathname } from 'next/navigation'

/** Ajakan penutup di atas footer; disembunyikan di halaman permintaan sewa. */
export function CtaBand({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  if (path.startsWith('/permintaan')) return null
  return <div className="wrap">{children}</div>
}
