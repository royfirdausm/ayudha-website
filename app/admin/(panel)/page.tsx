import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { resolveReport } from '@/app/admin/actions'
import { Submit } from '@/components/internal/Buttons'
import { addDays, fmtDate, fmtDateTime, REQUEST_LABEL, rp, TASK_KIND_LABEL, TASK_STATUS_LABEL, todayISO } from '@/lib/format'
import type { QuoteRequest, Task } from '@/lib/types'

type TaskRow = Task & { profiles: { full_name: string } | null }
type Report = { id: number; description: string; qty: number; created_at: string; products: { name: string } | null; profiles: { full_name: string } | null; tasks: { title: string } | null }

export default async function Dashboard() {
  const supabase = await adminDb()
  const today = todayISO()
  const head = { count: 'exact' as const, head: true }
  const [a, b, c, tasks, latest, reports] = await Promise.all([
    supabase.from('quote_requests').select('id', head).eq('status', 'baru'),
    supabase.from('quote_requests').select('id', head).eq('status', 'dicek'),
    supabase.from('quote_requests').select('id', head).eq('status', 'dikonfirmasi').gte('end_date', today).lte('start_date', addDays(today, 30)),
    supabase.from('tasks').select('*, profiles(full_name)').eq('task_date', today).order('start_time'),
    supabase.from('quote_requests').select('*').order('created_at', { ascending: false }).limit(8),
    supabase.from('damage_reports').select('id, description, qty, created_at, products(name), profiles(full_name), tasks(title)').eq('resolved', false).order('created_at', { ascending: false }).limit(10),
  ])
  const t = (tasks.data ?? []) as TaskRow[]
  const reqs = (latest.data ?? []) as QuoteRequest[]
  const reps = (reports.data ?? []) as unknown as Report[]
  return (
    <>
      <div className="adm-head"><div><h1>Dasbor</h1><p>{fmtDate(today, true)}</p></div><Link className="btn r" href="/admin/permintaan?status=baru">Cek permintaan baru</Link></div>
      <div className="stats">
        <Link className="stat hot" href="/admin/permintaan?status=baru"><span>Permintaan baru</span><b>{a.count ?? 0}</b></Link>
        <Link className="stat" href="/admin/permintaan?status=dicek"><span>Sedang dicek</span><b>{b.count ?? 0}</b></Link>
        <Link className="stat" href="/admin/kalender"><span>Booking 30 hari ke depan</span><b>{c.count ?? 0}</b></Link>
        <Link className="stat" href="/admin/tugas"><span>Tugas hari ini</span><b>{t.length}</b></Link>
      </div>
      <div className="grid32">
        <div className="card">
          <h2>Permintaan terbaru</h2>
          {reqs.length ? (
            <div className="tw"><table className="tbl"><thead><tr><th>Referensi</th><th>Pelanggan</th><th>Tanggal acara</th><th className="num">Estimasi</th><th>Status</th></tr></thead><tbody>
              {reqs.map((r) => (
                <tr key={r.id}>
                  <td><Link href={`/admin/permintaan/${r.id}`}>{r.ref}</Link><small>{fmtDateTime(r.created_at)}</small></td>
                  <td>{r.customer_name}<small>{r.city}</small></td>
                  <td>{fmtDate(r.start_date)}</td>
                  <td className="num">{rp(r.quoted_total ?? r.estimate)}</td>
                  <td><span className={`badge ${r.status}`}>{REQUEST_LABEL[r.status]}</span></td>
                </tr>
              ))}
            </tbody></table></div>
          ) : <p className="empty-s">Belum ada permintaan masuk. Permintaan dari halaman /permintaan akan muncul di sini.</p>}
        </div>
        <div>
          <div className="card">
            <h2>Tugas hari ini</h2>
            {t.length ? (
              <ul className="tasklist" style={{ margin: 0 }}>
                {t.map((x) => (
                  <li key={x.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, paddingBottom: 10, borderBottom: '1px solid var(--line)' }}>
                    <span><b style={{ color: 'var(--navy)' }}>{x.start_time?.slice(0, 5) ?? '--:--'} {x.title}</b><small style={{ display: 'block', color: 'var(--mute)' }}>{TASK_KIND_LABEL[x.kind]}, {x.profiles?.full_name ?? 'belum ditugaskan'}</small></span>
                    <span className={`badge ${x.status}`}>{TASK_STATUS_LABEL[x.status]}</span>
                  </li>
                ))}
              </ul>
            ) : <p className="empty-s">Tidak ada tugas hari ini.</p>}
          </div>
          <div className="card">
            <h2>Laporan kerusakan</h2>
            {reps.length ? reps.map((r) => (
              <form key={r.id} action={resolveReport.bind(null, r.id)} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                <b style={{ color: 'var(--navy)' }}>{r.products?.name ?? 'Peralatan'} ({r.qty})</b>
                <p style={{ fontSize: 15 }}>{r.description}</p>
                <p className="fine" style={{ marginTop: 2 }}>{r.profiles?.full_name}, {r.tasks?.title}, {fmtDateTime(r.created_at)}</p>
                <Submit className="btn o sm" pendingText="Menandai…">Tandai selesai</Submit>
              </form>
            )) : <p className="empty-s">Tidak ada laporan kerusakan terbuka.</p>}
          </div>
        </div>
      </div>
    </>
  )
}
