'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

/** Unggah file PDF pricelist ke bucket 'media' (publik) di Supabase Storage. */
export function PdfUpload({ name, defaultValue }: { name: string; defaultValue?: string | null }) {
  const [url, setUrl] = useState(defaultValue ?? '')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErr('Pilih file berformat .pdf.')
      return
    }
    if (file.size > 20 * 1024 * 1024) {
      setErr('Ukuran file maksimal 20 MB.')
      return
    }
    setErr('')
    setBusy(true)
    try {
      const path = `pricelist/pricelist-${Date.now()}.pdf`
      const supabase = createClient()
      const { error } = await supabase.storage.from('media').upload(path, file, {
        contentType: 'application/pdf',
        upsert: false,
      })
      if (error) throw error
      setUrl(supabase.storage.from('media').getPublicUrl(path).data.publicUrl)
    } catch (x) {
      setErr(x instanceof Error ? x.message : 'File PDF gagal diunggah.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div className="row-actions">
        <input
          type="url"
          name={name}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://... atau klik Unggah PDF"
          style={{ flex: 1, minWidth: 220, minHeight: 42, padding: '0 12px', border: '1px solid #D8DEE6', borderRadius: 10, fontSize: 14 }}
        />
        <label className="btn o sm" style={{ cursor: 'pointer' }}>
          {busy ? 'Mengunggah…' : url ? 'Ganti PDF' : 'Unggah PDF'}
          <input type="file" accept="application/pdf,.pdf" onChange={pick} hidden disabled={busy} />
        </label>
        {url && (
          <>
            <a className="btn o sm" href={url} target="_blank" rel="noopener noreferrer">Lihat PDF</a>
            <button className="btn xs danger" type="button" onClick={() => setUrl('')}>Hapus</button>
          </>
        )}
      </div>
      {err && <p className="err" style={{ margin: 0 }}>{err}</p>}
    </div>
  )
}
