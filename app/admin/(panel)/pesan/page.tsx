import { adminDb } from '@/lib/auth'
import { setPartnerStatus, toggleMessage } from '@/app/admin/actions'
import { Icon } from '@/components/Icon'
import { Submit } from '@/components/internal/Buttons'
import { fmtDateTime } from '@/lib/format'
import { SITE, toWaNumber, waUrl } from '@/lib/site'

type Partner = { id: number; name: string; company: string; partner_type: string; city: string; email: string; whatsapp: string; message: string | null; status: string; created_at: string }
type Msg = { id: number; name: string; whatsapp: string; topic: string | null; message: string; handled: boolean; created_at: string }
const PSTAT = ['baru', 'dihubungi', 'diterima', 'ditolak']

export default async function InboxPage() {
  const supabase = await adminDb()
  const [pRes, mRes] = await Promise.all([
    supabase.from('partner_applications').select('*').order('created_at', { ascending: false }).limit(100),
    supabase.from('contact_messages').select('*').order('handled').order('created_at', { ascending: false }).limit(100),
  ])
  const partners = (pRes.data ?? []) as Partner[]
  const msgs = (mRes.data ?? []) as Msg[]
  return (
    <>
      <div className="adm-head"><div><h1>Pesan masuk</h1><p>Pesan dari halaman Kontak dan pengajuan dari halaman Kemitraan.</p></div></div>
      <div className="grid2">
        <div className="card">
          <h2>Pesan kontak</h2>
          {msgs.length ? msgs.map((m) => (
            <div key={m.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--line)', opacity: m.handled ? 0.6 : 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><b style={{ color: 'var(--navy)' }}>{m.name}</b><span className="fine" style={{ marginTop: 0 }}>{fmtDateTime(m.created_at)}</span></div>
              <p className="fine" style={{ marginTop: 2 }}>{m.topic}, {m.whatsapp}</p>
              <p style={{ whiteSpace: 'pre-wrap', margin: '6px 0 10px', fontSize: 15 }}>{m.message}</p>
              <div className="row-actions">
                <a className="btn o sm" href={waUrl(`Halo ${m.name}, terima kasih sudah menghubungi ${SITE.fullName}.`, toWaNumber(m.whatsapp))} target="_blank" rel="noopener noreferrer"><Icon name="wa" />Balas</a>
                <form action={toggleMessage.bind(null, m.id, !m.handled)}><Submit className="btn o sm" pendingText="…">{m.handled ? 'Tandai belum dibalas' : 'Tandai sudah dibalas'}</Submit></form>
              </div>
            </div>
          )) : <p className="empty-s">Belum ada pesan.</p>}
        </div>
        <div className="card">
          <h2>Pengajuan kemitraan</h2>
          {partners.length ? partners.map((p) => (
            <div key={p.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><b style={{ color: 'var(--navy)' }}>{p.company}</b><span className={`badge ${p.status === 'baru' ? 'baru' : p.status === 'diterima' ? 'dikonfirmasi' : p.status === 'ditolak' ? 'batal' : 'quotation'}`}>{p.status}</span></div>
              <p className="fine" style={{ marginTop: 2 }}>{p.partner_type}, {p.city}. {p.name}, {p.email}, {p.whatsapp}. {fmtDateTime(p.created_at)}</p>
              {p.message && <p style={{ whiteSpace: 'pre-wrap', margin: '6px 0 10px', fontSize: 15 }}>{p.message}</p>}
              <div className="row-actions">
                <a className="btn o sm" href={waUrl(`Halo ${p.name}, terima kasih atas pengajuan kemitraan ${p.company} dengan ${SITE.fullName}.`, toWaNumber(p.whatsapp))} target="_blank" rel="noopener noreferrer"><Icon name="wa" />Hubungi</a>
                <form action={setPartnerStatus.bind(null, p.id)} className="row-actions">
                  <select name="status" defaultValue={p.status} aria-label="Status pengajuan" style={{ minHeight: 44, padding: '0 10px', border: '1.5px solid var(--edge)', borderRadius: 8 }}>{PSTAT.map((s) => <option key={s}>{s}</option>)}</select>
                  <Submit className="btn o sm" pendingText="…">Simpan</Submit>
                </form>
              </div>
            </div>
          )) : <p className="empty-s">Belum ada pengajuan kemitraan.</p>}
        </div>
      </div>
    </>
  )
}
