import type { Metadata } from 'next'
import { Icon } from '@/components/Icon'
import { Logo } from '@/components/Logo'
import { SideNav } from '@/components/internal/SideNav'
import { signOut } from '@/app/masuk/actions'
import { adminDb, getProfile } from '@/lib/auth'

export const metadata: Metadata = { title: 'Panel Admin', robots: { index: false, follow: false } }

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const me = await getProfile()
  const supabase = await adminDb()
  const [{ count: newReq }, { count: newMsg }, { count: newPartner }] = await Promise.all([
    supabase.from('quote_requests').select('id', { count: 'exact', head: true }).eq('status', 'baru'),
    supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('handled', false),
    supabase.from('partner_applications').select('id', { count: 'exact', head: true }).eq('status', 'baru'),
  ])
  const items = [
    { href: '/admin', label: 'Dasbor', icon: 'grid' },
    { href: '/admin/permintaan', label: 'Permintaan sewa', icon: 'tag', badge: newReq ?? 0 },
    { href: '/admin/kalender', label: 'Kalender', icon: 'cal' },
    { href: '/admin/tugas', label: 'Tugas karyawan', icon: 'truck' },
    { href: '/admin/peralatan', label: 'Peralatan', icon: 'layers' },
    { href: '/admin/kategori', label: 'Kategori', icon: 'grid' },
    { href: '/admin/konten', label: 'Konten website', icon: 'info' },
    { href: '/admin/pesan', label: 'Pesan masuk', icon: 'mail', badge: (newMsg ?? 0) + (newPartner ?? 0) },
    { href: '/admin/karyawan', label: 'Akun karyawan', icon: 'team' },
  ]
  return (
    <div className="adm">
      <aside className="side">
        <Logo light href="/admin" />
        <SideNav items={items} />
        <span className="grow" />
        <a className="nl" href="/" target="_blank" rel="noopener noreferrer"><Icon name="search" />Lihat website</a>
        <div className="who"><b>{me?.full_name || me?.email}</b>Admin</div>
        <form action={signOut}><button className="nl" type="submit"><Icon name="close" />Keluar</button></form>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  )
}
