import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createTask, deleteRequest, deleteTask, updateRequest, updateRequestItem } from '@/app/admin/actions'
import { Icon } from '@/components/Icon'
import { ConfirmSubmit, Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import { TaskForm } from '@/components/internal/TaskForm'
import { daysBetween, fmtDate, fmtDateTime, REQUEST_LABEL, REQUEST_STATUSES, rp, TASK_KIND_LABEL, TASK_STATUS_LABEL } from '@/lib/format'
import { SITE, toWaNumber, waUrl } from '@/lib/site'
import type { Profile, QuoteItem, QuoteRequest, Task } from '@/lib/types'

type Item = QuoteItem & { products: { name: string; code: string; unit: string; stock_total: number } | null }
type Overlap = { id: string; ref: string; status: string; quote_items: { product_id: string; qty: number }[] }

export default async function RequestDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { id } = await params
  const sp = await searchParams
  const supabase = await adminDb()
  const { data: r } = await supabase.from('quote_requests').select('*').eq('id', id).maybeSingle<QuoteRequest>()
  if (!r) notFound()
  const [itemsRes, overlapRes, tasksRes, staffRes] = await Promise.all([
    supabase.from('quote_items').select('*, products(name, code, unit, stock_total)').eq('request_id', id).order('id'),
    supabase.from('quote_requests').select('id, ref, status, quote_items(product_id, qty)').in('status', ['quotation', 'dikonfirmasi']).neq('id', id).lte('start_date', r.end_date).gte('end_date', r.start_date),
    supabase.from('tasks').select('*, profiles(full_name)').eq('request_id', id).order('task_date').order('start_time'),
    supabase.from('profiles').select('id, full_name, role').eq('active', true).order('full_name'),
  ])
  const items = (itemsRes.data ?? []) as Item[]
  const overlaps = (overlapRes.data ?? []) as Overlap[]
  const tasks = (tasksRes.data ?? []) as (Task & { profiles: { full_name: string } | null })[]
  const staff = (staffRes.data ?? []) as Pick<Profile, 'id' | 'full_name' | 'role'>[]
  const booked: Record<string, number> = {}
  overlaps.forEach((o) => o.quote_items.forEach((i) => (booked[i.product_id] = (booked[i.product_id] ?? 0) + i.qty)))
  const days = daysBetween(r.start_date, r.end_date)
  const perDay = items.reduce((t, i) => t + i.qty * i.unit_price, 0)
  const short = items.filter((i) => (i.products?.stock_total ?? 0) - (booked[i.product_id] ?? 0) < i.qty)
  const back = `/admin/permintaan/${id}`
  const waText = `Halo ${r.customer_name}, kami dari ${SITE.fullName} terkait permintaan ${r.ref} untuk tanggal ${fmtDate(r.start_date)}.`

  return (
    <>
      <div className="adm-head">
        <div>
          <p style={{ marginTop: 0 }}><Link className="link" href="/admin/permintaan">Semua permintaan</Link></p>
          <h1 style={{ marginTop: 10 }}>{r.ref}</h1>
          <p>Masuk {fmtDateTime(r.created_at)}. <span className={`badge ${r.status}`}>{REQUEST_LABEL[r.status]}</span></p>
        </div>
        <div className="row-actions">
          <a className="btn o" href={waUrl(waText, toWaNumber(r.whatsapp))} target="_blank" rel="noopener noreferrer"><Icon name="wa" />Hubungi pelanggan</a>
          <Link className="btn n" href={`/admin/cetak/${r.id}`} target="_blank">Cetak quotation</Link>
          <form action={deleteRequest.bind(null, r.id)}>
            <ConfirmSubmit className="btn danger" message={`Hapus permintaan ${r.ref}?`}>Hapus</ConfirmSubmit>
          </form>
        </div>
      </div>
      <Flash ok={sp.ok} err={sp.err} />
      <div className="grid32">
        <div>
          <div className="card">
            <h2>Peralatan dan ketersediaan</h2>
            <p className="fine" style={{ marginTop: -6, marginBottom: 14 }}>Sisa stok dihitung dari stok total dikurangi pesanan lain berstatus quotation atau dikonfirmasi pada tanggal yang beririsan ({overlaps.length} pesanan).</p>
            {short.length > 0 && <p className="notice err" style={{ marginBottom: 14 }}>Stok kurang untuk {short.map((i) => i.products?.name).join(', ')}. Tawarkan jumlah lain, tanggal lain, atau sewa silang dari mitra.</p>}
            <div className="tw"><table className="tbl"><thead><tr><th>Peralatan</th><th className="num">Jumlah</th><th className="num">Harga / hari</th><th className="num">Sisa stok</th><th>Ketersediaan</th><th /></tr></thead><tbody>
              {items.map((i) => {
                const left = (i.products?.stock_total ?? 0) - (booked[i.product_id] ?? 0)
                return (
                  <tr key={i.id}>
                    <td><b style={{ color: 'var(--navy)' }}>{i.products?.name ?? i.product_id}</b><small>{i.products?.code}</small></td>
                    <td className="num" colSpan={2}>
                      <form action={updateRequestItem.bind(null, id)} style={{ display: 'flex', gap: 6, justifyContent: 'flex-end', alignItems: 'center' }}>
                        <input type="hidden" name="item_id" value={i.id} />
                        <input name="qty" type="number" min={0} defaultValue={i.qty} aria-label="Jumlah" style={{ width: 82, minHeight: 40, padding: '0 8px', border: '1.5px solid var(--edge)', borderRadius: 8 }} />
                        <input name="unit_price" type="number" min={0} defaultValue={i.unit_price} aria-label="Harga per hari" style={{ width: 120, minHeight: 40, padding: '0 8px', border: '1.5px solid var(--edge)', borderRadius: 8 }} />
                        <Submit className="btn o sm" pendingText="…">Simpan</Submit>
                      </form>
                    </td>
                    <td className="num">{left} {i.products?.unit}<small>dari {i.products?.stock_total}</small></td>
                    <td><span className={`badge ${left >= i.qty ? 'cukup' : 'kurang'}`}>{left >= i.qty ? 'Cukup' : `Kurang ${i.qty - left}`}</span></td>
                    <td />
                  </tr>
                )
              })}
            </tbody></table></div>
            <p className="fine">Isi jumlah 0 lalu Simpan untuk menghapus barang dari permintaan.</p>
            <dl className="kv" style={{ marginTop: 18 }}>
              <dt>Biaya per hari</dt><dd>{rp(perDay)}</dd>
              <dt>Durasi</dt><dd>{days} hari</dd>
              <dt>Subtotal sewa</dt><dd>{rp(perDay * days)}</dd>
              <dt>Estimasi awal</dt><dd>{rp(r.estimate)} <small className="muted">(dari website)</small></dd>
            </dl>
          </div>
          <div className="card">
            <h2>Tugas untuk pesanan ini</h2>
            {tasks.length ? (
              <div className="tw"><table className="tbl"><thead><tr><th>Tanggal</th><th>Tugas</th><th>Petugas</th><th>Status</th><th /></tr></thead><tbody>
                {tasks.map((t) => (
                  <tr key={t.id}>
                    <td>{fmtDate(t.task_date)}<small>{t.start_time?.slice(0, 5)}</small></td>
                    <td>{t.title}<small>{TASK_KIND_LABEL[t.kind]}</small></td>
                    <td>{t.profiles?.full_name ?? 'Belum ditugaskan'}</td>
                    <td><span className={`badge ${t.status}`}>{TASK_STATUS_LABEL[t.status]}</span></td>
                    <td><form action={deleteTask.bind(null, t.id, back)}><ConfirmSubmit message="Hapus tugas ini?">Hapus</ConfirmSubmit></form></td>
                  </tr>
                ))}
              </tbody></table></div>
            ) : <p className="empty-s">Belum ada tugas. Buat tugas kirim, pasang, dan bongkar untuk tim lapangan.</p>}
            <h3 style={{ margin: '22px 0 12px', fontSize: 18 }}>Buat tugas</h3>
            <TaskForm action={createTask} staff={staff} back={back} requestId={r.id} defaultDate={r.start_date} defaultLocation={`${r.address}, ${r.city}`} defaultTitle={`Kirim peralatan ${r.ref}`} />
          </div>
        </div>
        <div>
          <div className="card">
            <h2>Pelanggan dan acara</h2>
            <dl className="kv">
              <dt>Nama</dt><dd>{r.customer_name}</dd>
              <dt>Instansi</dt><dd>{r.organization ?? '-'}</dd>
              <dt>WhatsApp</dt><dd>{r.whatsapp}</dd>
              <dt>Email</dt><dd>{r.email ?? '-'}</dd>
              <dt>Tanggal</dt><dd>{fmtDate(r.start_date, true)}{r.end_date !== r.start_date && <> sampai {fmtDate(r.end_date, true)}</>}</dd>
              <dt>Jenis acara</dt><dd>{r.event_type ?? '-'}</dd>
              <dt>Perkiraan tamu</dt><dd>{r.guests ?? '-'}</dd>
              <dt>Lokasi</dt><dd>{r.address}, {r.city}</dd>
              <dt>Jenis lokasi</dt><dd>{r.venue_type ?? '-'}</dd>
              <dt>Catatan</dt><dd style={{ whiteSpace: 'pre-wrap' }}>{r.note ?? '-'}</dd>
            </dl>
          </div>
          <form className="card" action={updateRequest.bind(null, id)}>
            <h2>Status dan quotation</h2>
            <div className="fld" style={{ marginBottom: 14 }}>
              <label htmlFor="status">Status</label>
              <select id="status" name="status" defaultValue={r.status}>{REQUEST_STATUSES.map((s) => <option key={s} value={s}>{REQUEST_LABEL[s]}</option>)}</select>
            </div>
            <div className="fld" style={{ marginBottom: 14 }}>
              <label htmlFor="quoted_total">Total quotation (Rp) <small>termasuk ongkir, instalasi, diskon</small></label>
              <input id="quoted_total" name="quoted_total" type="number" min={0} defaultValue={r.quoted_total ?? ''} placeholder={String(perDay * days)} />
            </div>
            <div className="fld" style={{ marginBottom: 14 }}>
              <label htmlFor="admin_note">Catatan untuk quotation</label>
              <textarea id="admin_note" name="admin_note" defaultValue={r.admin_note ?? ''} placeholder="Contoh: termasuk pengiriman dan pemasangan H-1. DP 50% paling lambat 3 hari setelah quotation." />
            </div>
            <Submit>Simpan perubahan</Submit>
            <p className="fine">Ubah ke Dikonfirmasi hanya setelah uang muka diterima. Stok pesanan berstatus Quotation dan Dikonfirmasi dihitung terpakai.</p>
          </form>
        </div>
      </div>
    </>
  )
}
