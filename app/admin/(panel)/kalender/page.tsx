import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { REQUEST_LABEL, todayISO, toISO } from '@/lib/format'
import type { QuoteRequest } from '@/lib/types'

const DOW = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ bulan?: string }> }) {
  const sp = await searchParams
  const today = todayISO()
  const [y, m] = (/^\d{4}-\d{2}$/.test(sp.bulan ?? '') ? sp.bulan! : today.slice(0, 7)).split('-').map(Number)
  const first = new Date(y, m - 1, 1)
  const start = new Date(first)
  start.setDate(1 - ((first.getDay() + 6) % 7))
  const cells = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d })
  const from = toISO(cells[0])
  const to = toISO(cells[41])
  const supabase = await adminDb()
  const [reqRes, taskRes] = await Promise.all([
    supabase.from('quote_requests').select('id, ref, customer_name, status, start_date, end_date').neq('status', 'batal').lte('start_date', to).gte('end_date', from).order('start_date'),
    supabase.from('tasks').select('task_date').gte('task_date', from).lte('task_date', to),
  ])
  const reqs = (reqRes.data ?? []) as Pick<QuoteRequest, 'id' | 'ref' | 'customer_name' | 'status' | 'start_date' | 'end_date'>[]
  const taskCount: Record<string, number> = {}
  ;(taskRes.data ?? []).forEach((t: { task_date: string }) => (taskCount[t.task_date] = (taskCount[t.task_date] ?? 0) + 1))
  const prev = toISO(new Date(y, m - 2, 1)).slice(0, 7)
  const next = toISO(new Date(y, m, 1)).slice(0, 7)
  const title = first.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
  return (
    <>
      <div className="adm-head">
        <div><h1>Kalender {title}</h1><p>Pesanan per tanggal acara. Hijau: dikonfirmasi, biru: quotation dikirim, kuning: baru atau sedang dicek.</p></div>
        <div className="row-actions"><Link className="btn o sm" href={`/admin/kalender?bulan=${prev}`}>Bulan sebelumnya</Link><Link className="btn o sm" href="/admin/kalender">Bulan ini</Link><Link className="btn o sm" href={`/admin/kalender?bulan=${next}`}>Bulan berikutnya</Link></div>
      </div>
      <div className="tw">
        <div className="cal" style={{ minWidth: 640 }}>
          {DOW.map((d) => <div className="dh" key={d}>{d}</div>)}
          {cells.map((d) => {
            const iso = toISO(d)
            const ev = reqs.filter((r) => r.start_date <= iso && r.end_date >= iso)
            return (
              <div key={iso} className={`d${d.getMonth() !== m - 1 ? ' other' : ''}${iso === today ? ' today' : ''}`}>
                <span className="n">{d.getDate()}</span>
                {ev.slice(0, 3).map((r) => <Link key={r.id} className={`ev ${r.status}`} href={`/admin/permintaan/${r.id}`} title={`${r.ref}, ${REQUEST_LABEL[r.status]}`}>{r.customer_name}</Link>)}
                {ev.length > 3 && <span className="tk">+{ev.length - 3} lainnya</span>}
                {taskCount[iso] && <Link className="tk" href={`/admin/tugas?dari=${iso}`}>{taskCount[iso]} tugas</Link>}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
