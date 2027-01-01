'use client'
import { useState } from 'react'
import { shrinkImage } from '@/lib/image'
import { createClient } from '@/lib/supabase/client'

/**
 * Unggah foto ke bucket 'media' (publik) di Supabase Storage.
 * Hasilnya URL publik yang disimpan di kolom image_url lewat input tersembunyi.
 */
export function ImageUpload({ name, folder, defaultValue, fallback }: { name: string; folder: string; defaultValue?: string | null; fallback?: string }) {
  const [url, setUrl] = useState(defaultValue ?? '')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setErr('')
    setBusy(true)
    try {
      const blob = await shrinkImage(file)
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`
      const supabase = createClient()
      const { error } = await supabase.storage.from('media').upload(path, blob, { contentType: 'image/jpeg', upsert: false })
      if (error) throw error
      setUrl(supabase.storage.from('media').getPublicUrl(path).data.publicUrl)
    } catch (x) {
      setErr(x instanceof Error ? x.message : 'Foto gagal diunggah.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="imgup">
      <input type="hidden" name={name} value={url} />
      <div className="pv">{url ? <img src={url} alt="Pratinjau foto" /> : fallback ? <span className="svgbox" dangerouslySetInnerHTML={{ __html: fallback }} /> : null}</div>
      <div className="row-actions">
        <label className="btn o sm" style={{ cursor: 'pointer' }}>
          {busy ? 'Mengunggah…' : url ? 'Ganti foto' : 'Unggah foto'}
          <input type="file" accept="image/*" onChange={pick} hidden disabled={busy} />
        </label>
        {url && <button className="btn o sm" type="button" onClick={() => setUrl('')}>Pakai ilustrasi</button>}
      </div>
      {err && <p className="err">{err}</p>}
      <p className="fine" style={{ marginTop: 0 }}>Foto otomatis diperkecil ke 1600 px. Tanpa foto, website memakai ilustrasi.</p>
    </div>
  )
}
