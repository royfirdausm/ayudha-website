import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { Svg } from '@/components/Svg'
import { sceneSvg } from '@/lib/art'
import { getProfile } from '@/lib/auth'
import { hasSupabase } from '@/lib/supabase/env'
import { LoginForm } from './LoginForm'

export const metadata: Metadata = { title: 'Masuk', robots: { index: false, follow: false } }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = (await searchParams).next ?? ''
  if (hasSupabase) {
    const me = await getProfile()
    if (me?.active) redirect(me.role === 'admin' && !next.startsWith('/karyawan') ? '/admin' : '/karyawan')
  }
  const forStaff = next.startsWith('/karyawan')
  return (
    <main className="auth">
      <div className="auth-art"><Svg html={sceneSvg({ sky: 'night', venue: 'roder', stage: { led: true, truss: true }, seating: 'round', lights: true, carpet: true, seed: 7 }, 'xMidYMax slice')} /></div>
      <div className="auth-form">
        <div className="auth-box">
          <Logo />
          <h1>{forStaff ? 'Portal Karyawan' : next.startsWith('/admin') ? 'Panel Admin' : 'Masuk'}</h1>
          <p className="sub">{forStaff ? 'Lihat jadwal tugas, surat jalan, dan unggah foto bukti pekerjaan.' : 'Kelola permintaan sewa, stok, jadwal, dan konten website.'}</p>
          {!hasSupabase && (
            <div className="notice" style={{ marginBottom: 20 }}>
              <b>Login belum aktif karena Supabase belum dihubungkan.</b> Website publik tetap berjalan dengan data contoh.
              <ol style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                <li>Buat proyek di supabase.com, lalu jalankan supabase/schema.sql dan supabase/seed.sql di SQL Editor.</li>
                <li>Salin .env.example menjadi .env.local dan isi URL serta kunci proyek.</li>
                <li>Buat akun admin pertama (README bagian Admin pertama), lalu jalankan ulang server.</li>
              </ol>
            </div>
          )}
          <LoginForm next={next} />
          <p className="fine" style={{ marginTop: 28 }}><Link className="link" href="/">Kembali ke website</Link></p>
        </div>
      </div>
    </main>
  )
}
