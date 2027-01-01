'use client'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { addProof, reportDamage, saveChecklist, setStatus } from '@/app/karyawan/actions'
import { shrinkImage } from '@/lib/image'
import { createClient } from '@/lib/supabase/client'
import type { TaskStatus } from '@/lib/types'

type Props = {
  task: { id: string; status: TaskStatus; checklist: Record<string, boolean>; notes: string }
  items: { id: string; name: string; code: string; qty: number; unit: string }[]
  photos: string[]
  reports: { id: number; text: string; at: string }[]
}

async function upload(taskId: string, file: File, prefix: string) {
  const blob = await shrinkImage(file)
  const path = `${taskId}/${prefix}-${Date.now()}.jpg`
  const { error } = await createClient().storage.from('bukti').upload(path, blob, { contentType: 'image/jpeg' })
  if (error) throw new Error(error.message)
  return path
}

/** Bagian kerja karyawan: status, checklist surat jalan, foto bukti, dan laporan kerusakan. */
export function TaskWork({ task, items, photos, reports }: Props) {
  const router = useRouter()
  const [check, setCheck] = useState(task.checklist)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [pending, start] = useTransition()
  const [dmg, setDmg] = useState({ product_id: '', qty: 1, description: '' })
  const [dmgFile, setDmgFile] = useState<File | null>(null)
  const checked = items.filter((i) => check[i.id]).length

  const run = (fn: () => Promise<{ ok: boolean; message?: string }>, okText: string) =>
    start(async () => {
      const r = await fn()
      setMsg(r.ok ? { ok: true, text: okText } : { ok: false, text: r.message ?? 'Gagal menyimpan.' })
      if (r.ok) router.refresh()
    })

  const toggle = (id: string, on: boolean) => {
    const next = { ...check, [id]: on }
    setCheck(next)
    run(() => saveChecklist(task.id, next), 'Checklist tersimpan.')
  }

  const onPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    e.target.value = ''
    if (!files.length) return
    setBusy(true)
    setMsg(null)
    try {
      for (const f of files.slice(0, 6)) {
        const path = await upload(task.id, f, 'bukti')
        const r = await addProof(task.id, path)
        if (!r.ok) throw new Error(r.message)
      }
      setMsg({ ok: true, text: 'Foto bukti terunggah.' })
      router.refresh()
    } catch (x) {
      setMsg({ ok: false, text: x instanceof Error ? x.message : 'Foto gagal diunggah.' })
    } finally {
      setBusy(false)
    }
  }

  const sendReport = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!dmg.description.trim()) return setMsg({ ok: false, text: 'Jelaskan kerusakannya terlebih dahulu.' })
    setBusy(true)
    try {
      const photo_path = dmgFile ? await upload(task.id, dmgFile, 'rusak') : undefined
      const r = await reportDamage(task.id, { ...dmg, photo_path })
      if (!r.ok) throw new Error(r.message)
      setDmg({ product_id: '', qty: 1, description: '' })
      setDmgFile(null)
      setMsg({ ok: true, text: 'Laporan kerusakan terkirim ke admin.' })
      router.refresh()
    } catch (x) {
      setMsg({ ok: false, text: x instanceof Error ? x.message : 'Laporan gagal dikirim.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <div className="card">
        <h2>Status tugas</h2>
        <div className="big-actions">
          {task.status === 'dijadwalkan' && <button className="btn n" type="button" disabled={pending} onClick={() => run(() => setStatus(task.id, 'berjalan'), 'Tugas dimulai.')}>Mulai tugas</button>}
          {task.status !== 'selesai' && (
            <button className="btn r" type="button" disabled={pending} onClick={() => {
              if (items.length && checked < items.length && !window.confirm(`Baru ${checked} dari ${items.length} barang dicentang. Tetap tandai selesai?`)) return
              run(() => setStatus(task.id, 'selesai'), 'Tugas ditandai selesai.')
            }}>Tandai selesai</button>
          )}
          {task.status === 'selesai' && <button className="btn o" type="button" disabled={pending} onClick={() => run(() => setStatus(task.id, 'berjalan'), 'Tugas dibuka kembali.')}>Buka kembali</button>}
        </div>
        <div aria-live="polite">{msg && <p className={`notice ${msg.ok ? 'ok' : 'err'}`} style={{ marginTop: 14 }}>{msg.text}</p>}</div>
      </div>

      {items.length > 0 && (
        <div className="card">
          <h2>Surat jalan</h2>
          <p className="fine" style={{ marginTop: -6, marginBottom: 10 }}>Centang setiap barang setelah dihitung. {checked} dari {items.length} sudah dicek.</p>
          {items.map((i) => (
            <label key={i.id} className="chk" style={{ borderBottom: '1px solid var(--line)', padding: '6px 0' }}>
              <input type="checkbox" checked={!!check[i.id]} onChange={(e) => toggle(i.id, e.target.checked)} />
              <span style={{ flex: 1 }}><b style={{ color: 'var(--navy)' }}>{i.name}</b> <small className="muted">{i.code}</small></span>
              <b style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{i.qty} {i.unit}</b>
            </label>
          ))}
        </div>
      )}

      <div className="card">
        <h2>Foto bukti</h2>
        <p className="fine" style={{ marginTop: -6, marginBottom: 12 }}>Foto barang saat dimuat, setelah dipasang, dan saat dibongkar.</p>
        {photos.length > 0 && <div className="photos" style={{ marginBottom: 14 }}>{photos.map((u) => <a key={u} href={u} target="_blank" rel="noopener noreferrer"><img src={u} alt="Foto bukti" loading="lazy" /></a>)}</div>}
        <label className="btn n" style={{ cursor: 'pointer' }}>
          {busy ? 'Mengunggah…' : 'Ambil atau pilih foto'}
          <input type="file" accept="image/*" capture="environment" multiple hidden disabled={busy} onChange={onPhoto} />
        </label>
      </div>

      <form className="card" onSubmit={sendReport}>
        <h2>Laporkan kerusakan atau kehilangan</h2>
        <div className="fgrid">
          <div className="fld"><label htmlFor="d-prod">Peralatan</label>
            <select id="d-prod" value={dmg.product_id} onChange={(e) => setDmg({ ...dmg, product_id: e.target.value })}><option value="">Lainnya</option>{items.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</select>
          </div>
          <div className="fld"><label htmlFor="d-qty">Jumlah</label><input id="d-qty" type="number" min={1} value={dmg.qty} onChange={(e) => setDmg({ ...dmg, qty: Number(e.target.value) })} /></div>
          <div className="fld full"><label htmlFor="d-desc">Keterangan <i>*</i></label><textarea id="d-desc" value={dmg.description} onChange={(e) => setDmg({ ...dmg, description: e.target.value })} placeholder="Contoh: 2 kursi Tiffany kaki patah saat dibongkar." /></div>
          <div className="fld full"><label htmlFor="d-photo">Foto <small>(opsional)</small></label><input id="d-photo" type="file" accept="image/*" capture="environment" onChange={(e) => setDmgFile(e.target.files?.[0] ?? null)} /></div>
        </div>
        <button className="btn r" type="submit" style={{ marginTop: 16 }} disabled={busy}>{busy ? 'Mengirim…' : 'Kirim laporan'}</button>
        {reports.length > 0 && (
          <ul style={{ margin: '20px 0 0', paddingLeft: 18 }}>{reports.map((r) => <li key={r.id} style={{ fontSize: 15 }}>{r.text} <small className="muted">({r.at})</small></li>)}</ul>
        )}
      </form>
    </>
  )
}
