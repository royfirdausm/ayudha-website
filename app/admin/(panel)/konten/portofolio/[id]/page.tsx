import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { deleteProject, saveProject } from '@/app/admin/actions'
import { ConfirmSubmit, Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import { ImageUpload } from '@/components/internal/ImageUpload'
import { sceneSvg } from '@/lib/art'
import { EVENT_TYPES } from '@/lib/data'
import type { Category, Product, Project } from '@/lib/types'

export default async function EditProject({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { id } = await params
  const sp = await searchParams
  const isNew = id === 'baru'
  const supabase = await adminDb()
  let j: Project | null = null
  if (!isNew) {
    const { data } = await supabase.from('projects').select('*, items:project_items(product_id, qty_label)').eq('id', id).maybeSingle<Project>()
    if (!data) notFound()
    j = data
  }
  const [{ data: prods }, { data: cats }] = await Promise.all([supabase.from('products').select('id, name, category_id').order('code'), supabase.from('categories').select('*').order('sort')])
  const qty = Object.fromEntries((j?.items ?? []).map((i) => [i.product_id, i.qty_label]))
  const products = (prods ?? []) as Pick<Product, 'id' | 'name' | 'category_id'>[]
  return (
    <>
      <div className="adm-head"><div><p style={{ marginTop: 0 }}><Link className="link" href="/admin/konten?tab=portofolio">Semua proyek</Link></p><h1 style={{ marginTop: 10 }}>{isNew ? 'Tambah proyek' : j!.name}</h1></div></div>
      <Flash ok={sp.ok} err={sp.err} />
      <form action={saveProject.bind(null, isNew ? null : id)} className="grid32">
        <div>
          <div className="card">
            <div className="fgrid">
              <div className="fld full"><label htmlFor="name">Nama proyek <i>*</i></label><input id="name" name="name" required defaultValue={j?.name} /></div>
              {isNew && <div className="fld full"><label htmlFor="id">ID (slug) <small>kosongkan untuk dibuat dari nama</small></label><input id="id" name="id" /></div>}
              <div className="fld"><label htmlFor="event_type">Jenis event <i>*</i></label><select id="event_type" name="event_type" defaultValue={j?.event_type ?? EVENT_TYPES[0]}>{EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
              <div className="fld"><label htmlFor="location">Lokasi</label><input id="location" name="location" defaultValue={j?.location ?? ''} /></div>
              <div className="fld"><label htmlFor="year">Tahun</label><input id="year" name="year" type="number" defaultValue={j?.year ?? new Date().getFullYear()} /></div>
              <div className="fld"><label htmlFor="aspect">Bentuk foto di galeri</label><select id="aspect" name="aspect" defaultValue={j?.aspect ?? '4/3'}><option value="4/3">Melebar 4:3</option><option value="16/11">Lebar 16:11</option><option value="1/1">Persegi</option><option value="4/5">Tegak 4:5</option><option value="3/4">Tegak 3:4</option></select></div>
              <div className="fld"><label htmlFor="sort">Urutan</label><input id="sort" name="sort" type="number" defaultValue={j?.sort ?? 0} /></div>
              <div className="fld full"><label htmlFor="description">Deskripsi pekerjaan</label><textarea id="description" name="description" defaultValue={j?.description ?? ''} /></div>
            </div>
            <label className="chk" style={{ marginTop: 14 }}><input type="checkbox" name="published" defaultChecked={isNew || j!.published} />Tampilkan di website</label>
            <div style={{ marginTop: 16 }}><Submit>{isNew ? 'Simpan proyek' : 'Simpan perubahan'}</Submit></div>
          </div>
          <div className="card">
            <h2>Peralatan yang digunakan</h2>
            <p className="fine" style={{ marginTop: -6, marginBottom: 12 }}>Isi jumlah untuk barang yang dipakai, misalnya &quot;400 unit&quot; atau &quot;600 m²&quot;. Kosongkan yang tidak dipakai.</p>
            {(cats as Category[] ?? []).map((c) => (
              <details key={c.id} open={products.some((p) => p.category_id === c.id && qty[p.id])} style={{ borderTop: '1px solid var(--line)', padding: '8px 0' }}>
                <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--navy)', minHeight: 36 }}>{c.name}</summary>
                {products.filter((p) => p.category_id === c.id).map((p) => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '4px 0' }}>
                    <label htmlFor={`item_${p.id}`} style={{ fontSize: 15 }}>{p.name}</label>
                    <input id={`item_${p.id}`} name={`item_${p.id}`} defaultValue={qty[p.id] ?? ''} style={{ width: 140, minHeight: 40, padding: '0 10px', border: '1.5px solid var(--edge)', borderRadius: 8 }} />
                  </div>
                ))}
              </details>
            ))}
          </div>
        </div>
        <div className="card"><h2>Foto dokumentasi</h2><ImageUpload name="image_url" folder="projects" defaultValue={j?.image_url} fallback={j?.scene ? sceneSvg(j.scene) : undefined} /></div>
      </form>
      {!isNew && <form action={deleteProject.bind(null, id)} style={{ marginTop: 24 }}><ConfirmSubmit message="Hapus proyek ini secara permanen?">Hapus proyek</ConfirmSubmit></form>}
    </>
  )
}
