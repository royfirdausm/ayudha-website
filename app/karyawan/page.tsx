import Link from 'next/link'
import { staffDb } from '@/lib/auth'
import { addDays, fmtDate, TASK_KIND_LABEL, TASK_STATUS_LABEL, todayISO } from '@/lib/format'
import type { Task } from '@/lib/types'

function TaskCard({ t }: { t: Task }) {
  return (
    <li>
      <Link className="taskc" href={`/karyawan/tugas/${t.id}`}>
        <span className="tm">{t.start_time?.slice(0, 5) ?? '--:--'}<small>{fmtDate(t.task_date).replace(/ \d{4}$/, '')}</small></span>
        <span><b>{t.title}</b><span className="l">{TASK_KIND_LABEL[t.kind]}{t.location ? `, ${t.location}` : ''}</span></span>
        <span className={`badge ${t.status}`}>{TASK_STATUS_LABEL[t.status]}</span>
      </Link>
    </li>
  )
}

export default async function StaffHome() {
  const { me, supabase } = await staffDb()
  const today = todayISO()
  const { data } = await supabase.from('tasks').select('*').eq('assignee', me.id).gte('task_date', addDays(today, -7)).lte('task_date', addDays(today, 21)).order('task_date').order('start_time')
  const tasks = (data ?? []) as Task[]
  const todays = tasks.filter((t) => t.task_date === today)
  const late = tasks.filter((t) => t.task_date < today && t.status !== 'selesai')
  const next = tasks.filter((t) => t.task_date > today)
  const done = tasks.filter((t) => t.task_date < today && t.status === 'selesai').reverse()
  return (
    <>
      <h1>Halo, {me.full_name?.split(' ')[0] || 'tim'}</h1>
      <p className="muted" style={{ marginTop: 6 }}>{fmtDate(today, true)}</p>
      {late.length > 0 && (<><h2 style={{ fontSize: 20, marginTop: 28 }}>Belum selesai dari hari sebelumnya</h2><ul className="tasklist">{late.map((t) => <TaskCard key={t.id} t={t} />)}</ul></>)}
      <h2 style={{ fontSize: 20, marginTop: 28 }}>Tugas hari ini</h2>
      {todays.length ? <ul className="tasklist">{todays.map((t) => <TaskCard key={t.id} t={t} />)}</ul> : <p className="empty-s" style={{ margin: '14px 0 32px' }}>Tidak ada tugas hari ini.</p>}
      <h2 style={{ fontSize: 20 }}>Jadwal berikutnya</h2>
      {next.length ? <ul className="tasklist">{next.map((t) => <TaskCard key={t.id} t={t} />)}</ul> : <p className="empty-s" style={{ margin: '14px 0 32px' }}>Belum ada jadwal 3 minggu ke depan.</p>}
      {done.length > 0 && (<><h2 style={{ fontSize: 20 }}>Selesai minggu ini</h2><ul className="tasklist">{done.map((t) => <TaskCard key={t.id} t={t} />)}</ul></>)}
    </>
  )
}
