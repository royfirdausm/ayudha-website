import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { deleteProduct, saveProduct } from '@/app/admin/actions'
import { ConfirmSubmit, Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import { ImageUpload } from '@/components/internal/ImageUpload'
import { art, artKeys } from '@/lib/art'
import { STOCK_LABEL } from '@/lib/format'
import type { Category, Product, StockStatus } from '@/lib/types'

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { id } = await params
  const sp = await searchParams
  const isNew = id === 'baru'
  const supabase = await adminDb()
  const { data: cats } = await supabase.from('categories').select('*').order('sort')
  let p: Product | null = null
  if (!isNew) {
    const { data } = await supabase.from('products').select('*').eq('id', id).maybeSingle<Product>()
    if (!data) notFound()
    p = data
  }
  const v = (k: keyof Product) => (p?.[k] ?? '') as string | number
  return (
    <>
      <div className="adm-head"><div><p style={{ marginTop: 0 }}><Link className="link" href="/admin/peralatan">Semua peralatan</Link></p><h1 style={{ marginTop: 10 }}>{isNew ? 'Tambah peralatan' : p!.name}</h1></div>{!isNew && <div className="row-actions"><Link className="btn o" href={`/peralatan/${id}`} target="_blank">Lihat di website</Link><form action={deleteProduct.bind(null, id, `/admin/peralatan/${id}`)}><ConfirmSubmit className="btn danger" message={`Hapus peralatan "${p!.name}"?`}>Hapus</ConfirmSubmit></form></div>}</div>
      <Flash ok={sp.ok} err={sp.err} />
      <form action={saveProduct.bind(null, isNew ? null : id)} className="grid32">
        <div className="card">
          <div className="fgrid">
            {isNew && <div className="fld full"><label htmlFor="id">Alamat halaman (slug) <small>kosongkan untuk dibuat dari nama</small></label><input id="id" name="id" placeholder="contoh: kursi-tiffany-putih" /></div>}
            <div className="fld"><label htmlFor="code">Kode barang <i>*</i></label><input id="code" name="code" required defaultValue={v('code')} placeholder="FS-09" /></div>
            <div className="fld"><label htmlFor="name">Nama <i>*</i></label><input id="name" name="name" required defaultValue={v('name')} /></div>
            <div className="fld"><label htmlFor="category_id">Kategori <i>*</i></label><select id="category_id" name="category_id" defaultValue={v('category_id') || ((cats ?? [])[0] as Category | undefined)?.id}>{(cats as Category[] ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div className="fld"><label htmlFor="status">Status di katalog</label><select id="status" name="status" defaultValue={v('status') || 'ok'}>{(Object.keys(STOCK_LABEL) as StockStatus[]).map((k) => <option key={k} value={k}>{STOCK_LABEL[k]}</option>)}</select></div>
            <div className="fld"><label htmlFor="price">Harga sewa per hari (Rp) <i>*</i></label><input id="price" name="price" type="number" min={0} required defaultValue={v('price')} /></div>
            <div className="fld"><label htmlFor="unit">Satuan</label><input id="unit" name="unit" defaultValue={v('unit') || 'unit'} placeholder="unit, set, m², meter, paket, pcs" /></div>
            <div className="fld"><label htmlFor="min_order">Minimum order</label><input id="min_order" name="min_order" type="number" min={1} defaultValue={v('min_order') || 1} /></div>
            <div className="fld"><label htmlFor="stock_total">Stok total di gudang</label><input id="stock_total" name="stock_total" type="number" min={0} defaultValue={v('stock_total') || 0} /></div>
            <div className="fld"><label htmlFor="dimensions">Dimensi</label><input id="dimensions" name="dimensions" defaultValue={v('dimensions')} /></div>
            <div className="fld"><label htmlFor="material">Material</label><input id="material" name="material" defaultValue={v('material')} /></div>
            <div className="fld full"><label htmlFor="note">Keterangan singkat</label><input id="note" name="note" defaultValue={v('note')} /></div>
            <div className="fld full"><label htmlFor="description">Deskripsi</label><textarea id="description" name="description" defaultValue={v('description')} /></div>
            <div className="fld"><label htmlFor="popularity">Urutan populer <small>angka lebih besar tampil lebih dulu</small></label><input id="popularity" name="popularity" type="number" defaultValue={v('popularity') || 0} /></div>
            <div className="fld"><label htmlFor="art">Ilustrasi cadangan</label><select id="art" name="art" defaultValue={v('art') || 'box'}><option value="box">Kotak umum</option>{artKeys().map((k) => <option key={k} value={k}>{k}</option>)}</select></div>
          </div>
          <label className="chk" style={{ marginTop: 14 }}><input type="checkbox" name="is_active" defaultChecked={isNew || p!.is_active} />Tampilkan di katalog website</label>
          <div style={{ marginTop: 16 }}><Submit>{isNew ? 'Tambah peralatan' : 'Simpan perubahan'}</Submit></div>
        </div>
        <div className="card">
          <h2>Foto produk</h2>
          <ImageUpload name="image_url" folder="products" defaultValue={p?.image_url} fallback={art(p?.art || p?.id || 'box')} />
        </div>
      </form>
    </>
  )
}
