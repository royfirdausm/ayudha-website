import { createStaff, updateStaff } from '@/app/admin/actions'
import { Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import { adminDb, getProfile } from '@/lib/auth'
import type { Profile } from '@/lib/types'

const inp = { minHeight: 40, padding: '0 10px', border: '1.5px solid var(--edge)', borderRadius: 8, width: '100%' }

export default async function StaffPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams
  const me = await getProfile()
  const supabase = await adminDb()
  const { data } = await supabase.from('profiles').select('*').order('role').order('full_name')
  const list = (data ?? []) as Profile[]
  const hasSecret = Boolean(process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)
  return (
    <>
      <div className="adm-head"><div><h1>Akun karyawan</h1><p>Karyawan masuk lewat /karyawan untuk melihat tugas. Admin masuk lewat /admin.</p></div></div>
      <Flash ok={sp.ok} err={sp.err} />
      {!hasSecret && <p className="notice" style={{ marginBottom: 20 }}>Isi SUPABASE_SECRET_KEY di pengaturan server supaya akun bisa dibuat dan kata sandi bisa diatur ulang dari halaman ini. Tanpa itu, buat akun lewat dasbor Supabase (Authentication, Add user).</p>}
      <div className="grid32">
        <div className="card">
          <h2>Daftar akun</h2>
          <div className="tw"><table className="tbl"><thead><tr><th>Nama dan kontak</th><th>Peran</th><th>Aktif</th><th>Kata sandi baru</th><th /></tr></thead><tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td colSpan={5} style={{ padding: 0 }}>
                  <form action={updateStaff.bind(null, p.id)} style={{ display: 'grid', gridTemplateColumns: 'minmax(180px,2fr) 120px 70px minmax(140px,1fr) auto', gap: 10, alignItems: 'center', padding: 12 }}>
                    <span><input name="full_name" defaultValue={p.full_name} aria-label="Nama" style={inp} /><small>{p.email}</small><input name="phone" defaultValue={p.phone ?? ''} placeholder="No. HP" aria-label="Nomor HP" style={{ ...inp, marginTop: 6 }} /></span>
                    <select name="role" defaultValue={p.role} aria-label="Peran" style={inp}><option value="karyawan">Karyawan</option><option value="admin">Admin</option></select>
                    <label className="chk" style={{ justifyContent: 'center' }}><input type="checkbox" name="active" defaultChecked={p.active} aria-label="Akun aktif" /></label>
                    <input name="password" type="password" autoComplete="new-password" placeholder={hasSecret ? 'Biarkan kosong' : 'Butuh secret key'} disabled={!hasSecret} aria-label="Kata sandi baru" style={inp} />
                    <Submit className="btn o sm" pendingText="…">{p.id === me?.id ? 'Simpan (Anda)' : 'Simpan'}</Submit>
                  </form>
                </td>
              </tr>
            ))}
          </tbody></table></div>
        </div>
        <form className="card" action={createStaff}>
          <h2>Buat akun</h2>
          <div className="fgrid">
            <div className="fld full"><label htmlFor="full_name">Nama lengkap <i>*</i></label><input id="full_name" name="full_name" required /></div>
            <div className="fld full"><label htmlFor="email">Email <i>*</i></label><input id="email" name="email" type="email" required autoComplete="off" /></div>
            <div className="fld"><label htmlFor="phone">No. HP</label><input id="phone" name="phone" type="tel" /></div>
            <div className="fld"><label htmlFor="role">Peran</label><select id="role" name="role" defaultValue="karyawan"><option value="karyawan">Karyawan</option><option value="admin">Admin</option></select></div>
            <div className="fld full"><label htmlFor="password">Kata sandi awal <i>*</i> <small>minimal 8 karakter, berikan ke karyawan</small></label><input id="password" name="password" type="text" required minLength={8} autoComplete="off" /></div>
          </div>
          <div style={{ marginTop: 16 }}><Submit pendingText="Membuat akun…">Buat akun</Submit></div>
        </form>
      </div>
    </>
  )
}
