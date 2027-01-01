import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { deleteProduct, savePricelistPdf, toggleProductActive } from '@/app/admin/actions'
import { ConfirmSubmit, Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import { PdfUpload } from '@/components/internal/PdfUpload'
import { ProductImage } from '@/components/site/ProductImage'
import { rp, STOCK_LABEL } from '@/lib/format'
import type { Category, Product } from '@/lib/types'

export default async function AdminProducts({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; q?: string; ok?: string; err?: string }>
}) {
  const sp = await searchParams
  const q = (sp.q ?? '').trim().toLowerCase()
  const supabase = await adminDb()
  const [pRes, cRes, sRes] = await Promise.all([
    supabase.from('products').select('*').order('code'),
    supabase.from('categories').select('*').order('sort'),
    supabase.from('site_settings').select('key, value').in('key', ['pricelist_pdf_url', 'pricelist_pdf_label']),
  ])
  const settingsMap = Object.fromEntries((sRes.data ?? []).map((r: { key: string; value: string | null }) => [r.key, r.value ?? '']))
  const cats = (cRes.data ?? []) as Category[]
  const all = (pRes.data ?? []) as Product[]
  const list = all.filter((p) => {
    if (sp.kategori && p.category_id !== sp.kategori) return false
    if (q && !p.name.toLowerCase().includes(q) && !p.code.toLowerCase().includes(q)) return false
    return true
  })
  const catName = Object.fromEntries(cats.map((c) => [c.id, c.name]))
  const activeCount = all.filter((p) => p.is_active).length
  const lowOrOut = all.filter((p) => p.status !== 'ok').length

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Peralatan</h1>
          <p>Kelola katalog, harga sewa, stok total, foto, dan status tampil di website.</p>
        </div>
        <div className="row-actions">
          <Link className="btn o" href="/admin/kategori">Kelola kategori</Link>
          <Link className="btn r" href="/admin/peralatan/baru">Tambah peralatan</Link>
        </div>
      </div>

      <Flash ok={sp.ok} err={sp.err} />

      <div className="stats">
        <div className="stat"><span>Total peralatan</span><b>{all.length}</b></div>
        <div className="stat"><span>Tampil di katalog</span><b>{activeCount}</b></div>
        <div className="stat hot"><span>Terbatas / habis</span><b>{lowOrOut}</b></div>
        <div className="stat"><span>Kategori</span><b>{cats.length}</b></div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ marginBottom: 6 }}>Pricelist PDF di Halaman Katalog</h2>
        <p className="fine" style={{ marginTop: 0, marginBottom: 14 }}>Secara otomatis, tombol Download PDF di <b>/peralatan</b> selalu menghasilkan PDF terbaru dari daftar harga di bawah. Isi kolom ini hanya jika Anda ingin menggantinya dengan file PDF buatan sendiri.</p>
        <form action={savePricelistPdf} style={{ display: 'grid', gap: 12 }}>
          <div className="fgrid">
            <div className="fld">
              <label htmlFor="pl-label">Teks tombol unduh</label>
              <input id="pl-label" name="pricelist_pdf_label" defaultValue={settingsMap.pricelist_pdf_label || 'Download Pricelist PDF'} placeholder="Download Pricelist PDF" />
            </div>
            <div className="fld full">
              <label>File PDF Pricelist</label>
              <PdfUpload name="pricelist_pdf_url" defaultValue={settingsMap.pricelist_pdf_url} />
            </div>
          </div>
          <div><Submit className="btn r sm">Simpan Pricelist</Submit></div>
        </form>
      </div>

      <div className="adm-toolbar">
        <div className="chips" style={{ marginBottom: 0 }}>
          <Link className="chip" href={q ? `/admin/peralatan?q=${encodeURIComponent(q)}` : '/admin/peralatan'} aria-pressed={!sp.kategori} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
            Semua ({all.length})
          </Link>
          {cats.map((c) => (
            <Link
              key={c.id}
              className="chip"
              href={`/admin/peralatan?kategori=${c.id}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
              aria-pressed={sp.kategori === c.id}
              style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <form className="adm-search" action="/admin/peralatan" method="get">
          {sp.kategori && <input type="hidden" name="kategori" value={sp.kategori} />}
          <input type="search" name="q" defaultValue={sp.q ?? ''} placeholder="Cari nama atau kode (mis. FS-01)…" aria-label="Cari peralatan" />
          <button className="btn o sm" type="submit">Cari</button>
          {q && <Link className="btn o sm" href={sp.kategori ? `/admin/peralatan?kategori=${sp.kategori}` : '/admin/peralatan'}>Reset</Link>}
        </form>
      </div>

      <div className="card">
        {list.length ? (
          <div className="tw">
            <table className="tbl">
              <thead>
                <tr>
                  <th />
                  <th>Kode</th>
                  <th>Peralatan</th>
                  <th className="num">Harga / hari</th>
                  <th className="num">Min.</th>
                  <th className="num">Stok</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.id} style={p.is_active ? undefined : { opacity: 0.65 }}>
                    <td style={{ width: 64 }}>
                      <span className="mt" style={{ display: 'block' }}><ProductImage p={p} /></span>
                    </td>
                    <td>{p.code}</td>
                    <td>
                      <Link href={`/admin/peralatan/${p.id}`}>{p.name}</Link>
                      <small>{catName[p.category_id]}{!p.is_active && ' • Disembunyikan'}</small>
                    </td>
                    <td className="num">{rp(p.price)}<small>per {p.unit}</small></td>
                    <td className="num">{p.min_order}</td>
                    <td className="num">{p.stock_total}</td>
                    <td><span className={`st ${p.status}`}>{STOCK_LABEL[p.status]}</span></td>
                    <td>
                      <div className="row-actions" style={{ gap: 6 }}>
                        <Link className="btn o xs" href={`/admin/peralatan/${p.id}`}>Edit</Link>
                        <form action={toggleProductActive.bind(null, p.id, !p.is_active)}>
                          <Submit className="btn o xs" pendingText="…">{p.is_active ? 'Sembunyikan' : 'Tampilkan'}</Submit>
                        </form>
                        <form action={deleteProduct.bind(null, p.id, '/admin/peralatan')}>
                          <ConfirmSubmit className="btn xs danger" message={`Hapus peralatan "${p.name}"?`}>Hapus</ConfirmSubmit>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-s">Tidak ada peralatan yang cocok dengan filter atau pencarian.</p>
        )}
      </div>
    </>
  )
}
