import { adminDb } from '@/lib/auth'
import { createTask, deleteTask } from '@/app/admin/actions'
import { ConfirmSubmit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import { TaskForm } from '@/components/internal/TaskForm'
import { addDays, fmtDate, TASK_KIND_LABEL, TASK_STATUS_LABEL, todayISO } from '@/lib/format'
import type { Profile, Task } from '@/lib/types'
import Link from 'next/link'

type Row = Task & { profiles: { full_name: string } | null; quote_requests: { ref: string } | null }

export default async function TasksPage({ searchParams }: { searchParams: Promise<{ dari?: string; ok?: string; err?: string }> }) {
  const sp = await searchParams
  const today = todayISO()
  const from = /^\d{4}-\d{2}-\d{2}$/.test(sp.dari ?? '') ? sp.dari! : addDays(today, -1)
  const to = addDays(from, 21)
  const supabase = await adminDb()
  const [taskRes, staffRes, reqRes] = await Promise.all([
    supabase.from('tasks').select('*, profiles(full_name), quote_requests(ref)').gte('task_date', from).lte('task_date', to).order('task_date').order('start_time'),
    supabase.from('profiles').select('id, full_name, role').eq('active', true).order('full_name'),
    supabase.from('quote_requests').select('id, ref, customer_name').in('status', ['dicek', 'quotation', 'dikonfirmasi']).gte('end_date', addDays(today, -3)).order('start_date'),
  ])
  const tasks = (taskRes.data ?? []) as Row[]
  const staff = (staffRes.data ?? []) as Pick<Profile, 'id' | 'full_name' | 'role'>[]
  const dates = [...new Set(tasks.map((t) => t.task_date))]
  const back = `/admin/tugas${sp.dari ? `?dari=${from}` : ''}`
  return (
    <>
      <div className="adm-head"><div><h1>Tugas karyawan</h1><p>Jadwal kirim, pasang, bongkar, dan pekerjaan gudang dari {fmtDate(from)} sampai {fmtDate(to)}.</p></div></div>
      <Flash ok={sp.ok} err={sp.err} />
      <div className="grid32">
        <div className="card">
          {dates.length ? dates.map((d) => (
            <div key={d} style={{ marginBottom: 22 }}>
              <h2 style={{ fontSize: 18, marginBottom: 8 }}>{fmtDate(d, true)}{d === today && <span className="badge baru" style={{ marginLeft: 10 }}>Hari ini</span>}</h2>
              <div className="tw"><table className="tbl"><tbody>
                {tasks.filter((t) => t.task_date === d).map((t) => (
                  <tr key={t.id}>
                    <td style={{ width: 70 }}><b>{t.start_time?.slice(0, 5) ?? '--:--'}</b></td>
                    <td>{t.title}<small>{TASK_KIND_LABEL[t.kind]}{t.quote_requests && <>, <Link href={`/admin/permintaan/${t.request_id}`}>{t.quote_requests.ref}</Link></>}{t.location && `, ${t.location}`}</small></td>
                    <td>{t.profiles?.full_name ?? <span className="badge baru">Belum ditugaskan</span>}</td>
                    <td><span className={`badge ${t.status}`}>{TASK_STATUS_LABEL[t.status]}</span>{t.proof_paths.length > 0 && <small>{t.proof_paths.length} foto bukti</small>}</td>
                    <td><form action={deleteTask.bind(null, t.id, back)}><ConfirmSubmit message="Hapus tugas ini?">Hapus</ConfirmSubmit></form></td>
                  </tr>
                ))}
              </tbody></table></div>
            </div>
          )) : <p className="empty-s">Belum ada tugas pada rentang tanggal ini.</p>}
        </div>
        <div className="card">
          <h2>Buat tugas baru</h2>
          <TaskForm action={createTask} staff={staff} back={back} requests={(reqRes.data ?? []) as { id: string; ref: string; customer_name: string }[]} defaultDate={today} />
        </div>
      </div>
    </>
  )
}
