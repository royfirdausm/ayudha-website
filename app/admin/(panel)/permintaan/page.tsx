import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { fmtDate, fmtDateTime, REQUEST_LABEL, REQUEST_STATUSES, rp } from '@/lib/format'
import type { QuoteRequest, RequestStatus } from '@/lib/types'

export default async function RequestsPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const sp = await searchParams
  const status = REQUEST_STATUSES.includes(sp.status as RequestStatus) ? (sp.status as RequestStatus) : null
  const q = (sp.q ?? '').replace(/[^\p{L}\p{N} -]/gu, '').trim().slice(0, 40)
  const supabase = await adminDb()
  let query = supabase.from('quote_requests').select('*').order('created_at', { ascending: false }).limit(300)
  if (status) query = query.eq('status', status)
  if (q) query = query.or(`ref.ilike.%${q}%,customer_name.ilike.%${q}%,city.ilike.%${q}%,organization.ilike.%${q}%`)
  const { data, error } = await query
  const list = (data ?? []) as QuoteRequest[]
  return (
    <>
      <div className="adm-head"><div><h1>Permintaan sewa</h1><p>Semua permintaan quotation dari website. Ubah status setelah mengecek ketersediaan.</p></div></div>
      <div className="chips">
        <Link className="chip" href={`/admin/permintaan${q ? `?q=${q}` : ''}`} aria-pressed={!status} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Semua</Link>
        {REQUEST_STATUSES.map((s) => (
          <Link key={s} className="chip" href={`/admin/permintaan?status=${s}${q ? `&q=${q}` : ''}`} aria-pressed={status === s} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>{REQUEST_LABEL[s]}</Link>
        ))}
      </div>
      <form className="filterbar" action="/admin/permintaan">
        {status && <input type="hidden" name="status" value={status} />}
        <label className="sr" htmlFor="q">Cari</label>
        <input id="q" name="q" defaultValue={q} placeholder="Cari referensi, nama, kota" />
        <button className="btn n sm" type="submit">Cari</button>
      </form>
      {error && <p className="notice err">{error.message}</p>}
      <div className="card">
        {list.length ? (
          <div className="tw"><table className="tbl"><thead><tr><th>Referensi</th><th>Pelanggan</th><th>Acara</th><th>Lokasi</th><th className="num">Nilai</th><th>Status</th></tr></thead><tbody>
            {list.map((r) => (
              <tr key={r.id}>
                <td><Link href={`/admin/permintaan/${r.id}`}>{r.ref}</Link><small>Masuk {fmtDateTime(r.created_at)}</small></td>
                <td>{r.customer_name}<small>{r.organization ?? r.whatsapp}</small></td>
                <td>{fmtDate(r.start_date)}{r.end_date !== r.start_date && <small>sampai {fmtDate(r.end_date)}</small>}<small>{r.event_type}</small></td>
                <td>{r.city}</td>
                <td className="num">{rp(r.quoted_total ?? r.estimate)}<small>{r.quoted_total ? 'quotation' : 'estimasi'}</small></td>
                <td><span className={`badge ${r.status}`}>{REQUEST_LABEL[r.status]}</span></td>
              </tr>
            ))}
          </tbody></table></div>
        ) : <p className="empty-s">Tidak ada permintaan yang cocok.</p>}
      </div>
    </>
  )
}
