import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { deleteCategory, saveCategory } from '@/app/admin/actions'
import { ConfirmSubmit, Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import type { Category } from '@/lib/types'

export default async function AdminCategories({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  const sp = await searchParams
  const supabase = await adminDb()
  const [{ data: cats }, { data: prods }] = await Promise.all([
    supabase.from('categories').select('*').order('sort'),
    supabase.from('products').select('id, category_id'),
  ])
  const list = (cats ?? []) as Category[]
  const countByCat: Record<string, number> = {}
  ;(prods ?? []).forEach((p: { category_id: string }) => {
    countByCat[p.category_id] = (countByCat[p.category_id] ?? 0) + 1
  })

  return (
    <>
      <div className="adm-head">
        <div>
          <p style={{ marginTop: 0 }}><Link className="link" href="/admin/peralatan">Kembali ke Peralatan</Link></p>
          <h1 style={{ marginTop: 8 }}>Kategori peralatan</h1>
          <p>Tambah, ubah, atau hapus kategori dan ketentuan sewa per kategori.</p>
        </div>
      </div>

      <Flash ok={sp.ok} err={sp.err} />

      <div className="grid32">
        <div>
          {list.map((c) => (
            <div className="card" key={c.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h2 style={{ margin: 0 }}>{c.name} <span className="badge">{c.code}</span></h2>
                <span className="fine" style={{ margin: 0 }}>{countByCat[c.id] ?? 0} peralatan</span>
              </div>
              <form action={saveCategory.bind(null, c.id)}>
                <div className="fgrid">
                  <div className="fld"><label>Nama kategori <i>*</i></label><input name="name" required defaultValue={c.name} /></div>
                  <div className="fld"><label>Kode <i>*</i></label><input name="code" required defaultValue={c.code} maxLength={10} /></div>
                  <div className="fld"><label>Urutan tampil</label><input name="sort" type="number" defaultValue={c.sort} /></div>
                  <div className="fld full"><label>Deskripsi singkat</label><input name="description" defaultValue={c.description ?? ''} /></div>
                  <div className="fld full"><label>Ketentuan sewa kategori</label><textarea name="terms" defaultValue={c.terms ?? ''} /></div>
                </div>
                <div className="row-actions" style={{ marginTop: 14, justifyContent: 'space-between' }}>
                  <Submit className="btn r sm">Simpan perubahan</Submit>
                </div>
              </form>
              <form action={deleteCategory.bind(null, c.id)} style={{ marginTop: 10 }}>
                <ConfirmSubmit className="btn xs danger" message={`Hapus kategori "${c.name}"?`}>Hapus kategori</ConfirmSubmit>
              </form>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Tambah kategori baru</h2>
          <form action={saveCategory.bind(null, null)}>
            <div className="fgrid">
              <div className="fld full"><label htmlFor="cat-id">Slug ID <small>kosongkan untuk dibuat dari nama</small></label><input id="cat-id" name="id" placeholder="contoh: multimedia" /></div>
              <div className="fld full"><label htmlFor="cat-name">Nama kategori <i>*</i></label><input id="cat-name" name="name" required placeholder="Multimedia & Proyektor" /></div>
              <div className="fld"><label htmlFor="cat-code">Kode <i>*</i></label><input id="cat-code" name="code" required maxLength={10} placeholder="MP" /></div>
              <div className="fld"><label htmlFor="cat-sort">Urutan</label><input id="cat-sort" name="sort" type="number" defaultValue={list.length + 1} /></div>
              <div className="fld full"><label htmlFor="cat-desc">Deskripsi singkat</label><input id="cat-desc" name="description" /></div>
              <div className="fld full"><label htmlFor="cat-terms">Ketentuan sewa</label><textarea id="cat-terms" name="terms" /></div>
            </div>
            <div style={{ marginTop: 14 }}><Submit className="btn r full">Tambah kategori</Submit></div>
          </form>
        </div>
      </div>
    </>
  )
}
