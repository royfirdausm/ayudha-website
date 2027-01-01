import { TASK_KIND_LABEL } from '@/lib/format'
import type { Profile, TaskKind } from '@/lib/types'
import { Submit } from './Buttons'

/** Formulir membuat tugas karyawan (server action). */
export function TaskForm({ action, staff, back, requestId, requests, defaultDate, defaultLocation = '', defaultTitle = '' }: {
  action: (fd: FormData) => Promise<void>
  staff: Pick<Profile, 'id' | 'full_name' | 'role'>[]
  back: string
  requestId?: string
  requests?: { id: string; ref: string; customer_name: string }[]
  defaultDate: string
  defaultLocation?: string
  defaultTitle?: string
}) {
  return (
    <form action={action}>
      <input type="hidden" name="back" value={back} />
      {requestId && <input type="hidden" name="request_id" value={requestId} />}
      <div className="fgrid">
        {requests && (
          <div className="fld full"><label htmlFor="tf-req">Pesanan terkait <small>(opsional)</small></label>
            <select id="tf-req" name="request_id" defaultValue=""><option value="">Tanpa pesanan (tugas gudang, servis, dll.)</option>{requests.map((r) => <option key={r.id} value={r.id}>{r.ref}, {r.customer_name}</option>)}</select>
          </div>
        )}
        <div className="fld"><label htmlFor="tf-kind">Jenis tugas</label>
          <select id="tf-kind" name="kind" defaultValue="kirim">{(Object.keys(TASK_KIND_LABEL) as TaskKind[]).map((k) => <option key={k} value={k}>{TASK_KIND_LABEL[k]}</option>)}</select>
        </div>
        <div className="fld"><label htmlFor="tf-assignee">Petugas</label>
          <select id="tf-assignee" name="assignee" defaultValue=""><option value="">Belum ditentukan</option>{staff.map((s) => <option key={s.id} value={s.id}>{s.full_name || 'Tanpa nama'}{s.role === 'admin' ? ' (admin)' : ''}</option>)}</select>
        </div>
        <div className="fld"><label htmlFor="tf-date">Tanggal <i>*</i></label><input id="tf-date" name="task_date" type="date" required defaultValue={defaultDate} /></div>
        <div className="fld"><label htmlFor="tf-time">Jam mulai</label><input id="tf-time" name="start_time" type="time" defaultValue="07:00" /></div>
        <div className="fld full"><label htmlFor="tf-title">Judul tugas <i>*</i></label><input id="tf-title" name="title" required defaultValue={defaultTitle} placeholder="Contoh: Pasang tenda roder 20 × 30 m" /></div>
        <div className="fld full"><label htmlFor="tf-loc">Lokasi</label><input id="tf-loc" name="location" defaultValue={defaultLocation} /></div>
        <div className="fld full"><label htmlFor="tf-notes">Instruksi</label><textarea id="tf-notes" name="notes" placeholder="Contoh: bawa 2 tangga, kontak di lokasi Pak Andi." /></div>
      </div>
      <div style={{ marginTop: 16 }}><Submit>Buat tugas</Submit></div>
    </form>
  )
}
