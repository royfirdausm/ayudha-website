import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { deleteJob, saveJob } from '@/app/admin/actions'
import { ConfirmSubmit, Submit } from '@/components/internal/Buttons'
import { Flash } from '@/components/internal/Flash'
import type { Job } from '@/lib/types'

export default async function EditJob({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { id } = await params
  const sp = await searchParams
  const isNew = id === 'baru'
  let j: Job | null = null
  if (!isNew) {
    const supabase = await adminDb()
    const { data } = await supabase.from('jobs').select('*').eq('id', Number(id)).maybeSingle<Job>()
    if (!data) notFound()
    j = data
  }
  return (
    <>
      <div className="adm-head"><div><p style={{ marginTop: 0 }}><Link className="link" href="/admin/konten?tab=lowongan">Semua lowongan</Link></p><h1 style={{ marginTop: 10 }}>{isNew ? 'Tambah lowongan' : j!.title}</h1></div></div>
      <Flash ok={sp.ok} err={sp.err} />
      <form className="card" action={saveJob.bind(null, isNew ? null : Number(id))} style={{ maxWidth: 820 }}>
        <div className="fgrid">
          <div className="fld full"><label htmlFor="title">Posisi <i>*</i></label><input id="title" name="title" required defaultValue={j?.title} /></div>
          <div className="fld"><label htmlFor="division">Divisi</label><input id="division" name="division" defaultValue={j?.division ?? ''} /></div>
          <div className="fld"><label htmlFor="location">Lokasi</label><input id="location" name="location" defaultValue={j?.location ?? ''} /></div>
          <div className="fld"><label htmlFor="job_type">Tipe</label><input id="job_type" name="job_type" defaultValue={j?.job_type ?? 'Penuh waktu'} /></div>
          <div className="fld"><label htmlFor="sort">Urutan</label><input id="sort" name="sort" type="number" defaultValue={j?.sort ?? 0} /></div>
          <div className="fld full"><label htmlFor="description">Tugas utama</label><textarea id="description" name="description" defaultValue={j?.description ?? ''} /></div>
          <div className="fld full"><label htmlFor="requirements">Persyaratan <small>satu per baris</small></label><textarea id="requirements" name="requirements" defaultValue={(j?.requirements ?? []).join('\n')} /></div>
        </div>
        <label className="chk" style={{ marginTop: 14 }}><input type="checkbox" name="active" defaultChecked={isNew || j!.active} />Tampilkan di halaman Karir</label>
        <div style={{ marginTop: 16 }}><Submit>{isNew ? 'Simpan lowongan' : 'Simpan perubahan'}</Submit></div>
      </form>
      {!isNew && <form action={deleteJob.bind(null, Number(id))} style={{ marginTop: 24 }}><ConfirmSubmit message="Hapus lowongan ini?">Hapus lowongan</ConfirmSubmit></form>}
    </>
  )
}
