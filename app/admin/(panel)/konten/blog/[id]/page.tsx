import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { deletePost, savePost } from '@/app/admin/actions'
import { ConfirmSubmit, Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import { ImageUpload } from '@/components/internal/ImageUpload'
import { thumb } from '@/lib/art'
import { BLOG_CATEGORIES } from '@/lib/data'
import { todayISO } from '@/lib/format'
import type { Post, Product } from '@/lib/types'

export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { id } = await params
  const sp = await searchParams
  const isNew = id === 'baru'
  const supabase = await adminDb()
  let b: Post | null = null
  if (!isNew) {
    const { data } = await supabase.from('posts').select('*').eq('id', id).maybeSingle<Post>()
    if (!data) notFound()
    b = data
  }
  const { data: prods } = await supabase.from('products').select('id, name').order('name')
  return (
    <>
      <div className="adm-head"><div><p style={{ marginTop: 0 }}><Link className="link" href="/admin/konten?tab=blog">Semua artikel</Link></p><h1 style={{ marginTop: 10 }}>{isNew ? 'Tulis artikel' : 'Ubah artikel'}</h1></div>{!isNew && <Link className="btn o" href={`/blog/${id}`} target="_blank">Lihat di website</Link>}</div>
      <Flash ok={sp.ok} err={sp.err} />
      <form action={savePost.bind(null, isNew ? null : id)} className="grid32">
        <div className="card">
          <div className="fgrid">
            <div className="fld full"><label htmlFor="title">Judul <i>*</i></label><input id="title" name="title" required defaultValue={b?.title} /></div>
            {isNew && <div className="fld full"><label htmlFor="id">Alamat (slug) <small>kosongkan untuk dibuat dari judul</small></label><input id="id" name="id" /></div>}
            <div className="fld"><label htmlFor="category">Kategori <i>*</i></label><select id="category" name="category" defaultValue={b?.category ?? BLOG_CATEGORIES[0]}>{BLOG_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="fld"><label htmlFor="published_at">Tanggal terbit</label><input id="published_at" name="published_at" type="date" defaultValue={b?.published_at ?? todayISO()} /></div>
            <div className="fld"><label htmlFor="read_minutes">Waktu baca (menit)</label><input id="read_minutes" name="read_minutes" type="number" min={1} defaultValue={b?.read_minutes ?? 3} /></div>
            <div className="fld full"><label htmlFor="excerpt">Ringkasan singkat</label><textarea id="excerpt" name="excerpt" defaultValue={b?.excerpt ?? ''} style={{ minHeight: 80 }} /></div>
            <div className="fld full"><label htmlFor="body">Isi artikel <i>*</i> <small>pisahkan paragraf dengan satu baris kosong</small></label><textarea id="body" name="body" required defaultValue={b?.body} style={{ minHeight: 320 }} /></div>
          </div>
          <label className="chk" style={{ marginTop: 14 }}><input type="checkbox" name="published" defaultChecked={isNew || b!.published} />Terbitkan di website</label>
          <div className="row-actions" style={{ marginTop: 16 }}><Submit>{isNew ? 'Simpan artikel' : 'Simpan perubahan'}</Submit></div>
        </div>
        <div>
          <div className="card"><h2>Gambar utama</h2><ImageUpload name="image_url" folder="posts" defaultValue={b?.image_url} fallback={b?.thumb ? thumb(b.thumb) : undefined} /></div>
          <div className="card">
            <h2>Peralatan terkait</h2>
            <div style={{ maxHeight: 320, overflowY: 'auto' }}>
              {((prods ?? []) as Pick<Product, 'id' | 'name'>[]).map((p) => <label key={p.id} className="chk"><input type="checkbox" name="related" value={p.id} defaultChecked={b?.related.includes(p.id)} />{p.name}</label>)}
            </div>
          </div>
        </div>
      </form>
      {!isNew && <form action={deletePost.bind(null, id)} style={{ marginTop: 24 }}><ConfirmSubmit message="Hapus artikel ini secara permanen?">Hapus artikel</ConfirmSubmit></form>}
    </>
  )
}
