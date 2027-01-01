import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { signOut } from '@/app/masuk/actions'
import { Logo } from '@/components/Logo'
import { requireStaff } from '@/lib/auth'
import { hasSupabase } from '@/lib/supabase/env'

export const metadata: Metadata = { title: 'Portal Karyawan', robots: { index: false, follow: false } }

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  if (!hasSupabase) redirect('/masuk?next=/karyawan')
  const me = await requireStaff()
  return (
    <div className="kry">
      <header className="kry-top">
        <Logo light href="/karyawan" />
        <span className="sp" />
        {me.role === 'admin' && <Link href="/admin">Panel admin</Link>}
        <form action={signOut}><button type="submit">Keluar</button></form>
      </header>
      <main className="kry-main">{children}</main>
    </div>
  )
}
