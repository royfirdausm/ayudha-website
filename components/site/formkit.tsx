'use client'
import { useState } from 'react'
import { SITE, waUrl } from '@/lib/site'
import { Icon } from '../Icon'

/** Kolom formulir dengan label, tanda wajib, dan pesan galat. */
export function Field({ id, label, required, optional, error, full, children }: {
  id: string; label: string; required?: boolean; optional?: boolean; error?: string; full?: boolean; children: React.ReactNode
}) {
  return (
    <div className={`fld${full ? ' full' : ''}`}>
      <label htmlFor={id}>{label} {required && <i>*</i>}{optional && <small>(opsional)</small>}</label>
      {children}
      <small className="err" id={`e-${id}`}>{error}</small>
    </div>
  )
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Validasi sederhana: kembalikan pesan galat per kolom. */
export function validate(values: Record<string, string>, rules: Record<string, ('required' | 'email' | 'tel')[]>) {
  const errs: Record<string, string> = {}
  for (const [k, rs] of Object.entries(rules)) {
    const v = (values[k] ?? '').trim()
    if (rs.includes('required') && !v) errs[k] = 'Wajib diisi.'
    else if (v && rs.includes('email') && !EMAIL_RE.test(v)) errs[k] = 'Format email belum benar, contoh nama@domain.com.'
    else if (v && rs.includes('tel') && v.replace(/\D/g, '').length < 9) errs[k] = 'Nomor WhatsApp minimal 9 digit.'
  }
  return errs
}

/** Ringkasan teks + tombol kirim via WhatsApp dan salin (dipakai saat database belum tersambung atau sebagai konfirmasi). */
export function SendBox({ title, text, note }: { title: string; text: string; note?: string }) {
  const [copied, setCopied] = useState('Salin ringkasan')
  return (
    <div className="result">
      <h3>{title}</h3>
      {note && <p className="fine" style={{ marginTop: 6 }}>{note}</p>}
      <pre className="sumtxt">{text}</pre>
      <div className="acts">
        <a className="btn r" href={waUrl(text)} target="_blank" rel="noopener noreferrer"><Icon name="wa" />Kirim via WhatsApp</a>
        <button className="btn o" type="button" onClick={async () => {
          try { await navigator.clipboard.writeText(text); setCopied('Tersalin') } catch { setCopied('Salin manual dari kotak di atas') }
        }}>{copied}</button>
      </div>
      <p className="fine">Atau kirim ke {SITE.email}.</p>
    </div>
  )
}
