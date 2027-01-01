'use client'
import { useState, useTransition } from 'react'
import { submitContact, submitPartner } from '@/app/(site)/actions'
import { SITE } from '@/lib/site'
import { Field, SendBox, validate } from './formkit'

const PARTNER_TYPES = ['Event Organizer', 'Wedding Organizer', 'Vendor Dekorasi', 'Catering', 'Production House', 'Corporate Partner', 'Reseller dan Rental Partner']

function useForm<T extends Record<string, string>>(init: T) {
  const [v, setV] = useState(init)
  const [errs, setErrs] = useState<Record<string, string>>({})
  const bind = (k: keyof T & string) => ({
    id: `f-${k}`,
    value: v[k],
    'aria-invalid': !!errs[k],
    'aria-describedby': `e-f-${k}`,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setV((o) => ({ ...o, [k]: e.target.value }))
      if (errs[k]) setErrs((o) => ({ ...o, [k]: '' }))
    },
  })
  const check = (rules: Record<string, ('required' | 'email' | 'tel')[]>) => {
    const e = validate(v, rules)
    setErrs(e)
    const first = Object.keys(e)[0]
    if (first) document.getElementById(`f-${first}`)?.focus()
    return !first
  }
  return { v, errs, bind, check, reset: () => setV(init) }
}

type State = { kind: 'idle' } | { kind: 'sent' } | { kind: 'offline'; text: string } | { kind: 'error'; message: string }

export function PartnerForm() {
  const f = useForm({ name: '', company: '', partner_type: '', city: '', email: '', whatsapp: '', message: '' })
  const [st, setSt] = useState<State>({ kind: 'idle' })
  const [pending, start] = useTransition()
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.check({ name: ['required'], company: ['required'], partner_type: ['required'], city: ['required'], email: ['required', 'email'], whatsapp: ['required', 'tel'] })) return
    start(async () => {
      const r = await submitPartner(f.v)
      if (r.ok) { setSt({ kind: 'sent' }); f.reset() }
      else if (r.offline) setSt({ kind: 'offline', text: ['Pengajuan Kemitraan', '', `Nama: ${f.v.name}`, `Perusahaan: ${f.v.company}`, `Jenis kemitraan: ${f.v.partner_type}`, `Kota: ${f.v.city}`, `Email: ${f.v.email}`, `WhatsApp: ${f.v.whatsapp}`, `Kebutuhan: ${f.v.message || '-'}`].join('\n') })
      else setSt({ kind: 'error', message: r.message ?? 'Pengajuan belum terkirim. Coba lagi.' })
    })
  }
  return (
    <form className="panel" noValidate onSubmit={submit}>
      <h2>Ajukan kemitraan</h2>
      <p className="sub">Isi data usaha Anda. Tim kemitraan menghubungi dalam 2 hari kerja.</p>
      <div className="fgrid">
        <Field id="f-name" label="Nama lengkap" required error={f.errs.name}><input {...f.bind('name')} autoComplete="name" /></Field>
        <Field id="f-company" label="Nama perusahaan" required error={f.errs.company}><input {...f.bind('company')} autoComplete="organization" /></Field>
        <Field id="f-partner_type" label="Jenis kemitraan" required error={f.errs.partner_type}>
          <select {...f.bind('partner_type')}><option value="">Pilih jenis</option>{PARTNER_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </Field>
        <Field id="f-city" label="Kota" required error={f.errs.city}><input {...f.bind('city')} /></Field>
        <Field id="f-email" label="Email" required error={f.errs.email}><input {...f.bind('email')} type="email" autoComplete="email" /></Field>
        <Field id="f-whatsapp" label="WhatsApp" required error={f.errs.whatsapp}><input {...f.bind('whatsapp')} type="tel" inputMode="tel" autoComplete="tel" placeholder="0812…" /></Field>
        <Field id="f-message" label="Ceritakan kebutuhan Anda" optional full><textarea {...f.bind('message')} placeholder="Contoh: rata-rata 4 acara per bulan, butuh tenda dan kursi Tiffany." /></Field>
      </div>
      <button className="btn r" type="submit" style={{ marginTop: 22 }} disabled={pending}>{pending ? 'Mengirim…' : 'Ajukan kemitraan'}</button>
      <div aria-live="polite">
        {st.kind === 'sent' && <p className="notice ok" style={{ marginTop: 20 }}>Pengajuan kemitraan terkirim. Tim kami akan menghubungi Anda lewat WhatsApp atau email.</p>}
        {st.kind === 'error' && <p className="notice err" style={{ marginTop: 20 }}>{st.message}</p>}
        {st.kind === 'offline' && <SendBox title="Pengajuan siap dikirim" note="Formulir belum tersambung ke database. Kirim pengajuan lewat WhatsApp." text={st.text} />}
      </div>
    </form>
  )
}

export function ContactForm() {
  const f = useForm({ name: '', whatsapp: '', topic: 'Tanya harga', message: '' })
  const [st, setSt] = useState<State>({ kind: 'idle' })
  const [pending, start] = useTransition()
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.check({ name: ['required'], whatsapp: ['required', 'tel'], message: ['required'] })) return
    start(async () => {
      const r = await submitContact(f.v)
      if (r.ok) { setSt({ kind: 'sent' }); f.reset() }
      else if (r.offline) setSt({ kind: 'offline', text: [`Halo ${SITE.name}, saya ${f.v.name}.`, `Perihal: ${f.v.topic}`, '', f.v.message, '', `WhatsApp: ${f.v.whatsapp}`].join('\n') })
      else setSt({ kind: 'error', message: r.message ?? 'Pesan belum terkirim. Coba lagi.' })
    })
  }
  return (
    <form className="panel" noValidate onSubmit={submit}>
      <h2>Kirim pesan</h2>
      <p className="sub">Untuk daftar peralatan lengkap, gunakan <a className="link" href="/permintaan">formulir permintaan sewa</a>.</p>
      <div className="fgrid">
        <Field id="f-name" label="Nama" required error={f.errs.name}><input {...f.bind('name')} autoComplete="name" /></Field>
        <Field id="f-whatsapp" label="WhatsApp" required error={f.errs.whatsapp}><input {...f.bind('whatsapp')} type="tel" inputMode="tel" autoComplete="tel" /></Field>
        <Field id="f-topic" label="Perihal" full>
          <select {...f.bind('topic')}>{['Tanya harga', 'Cek ketersediaan tanggal', 'Kunjungan ke gudang', 'Kemitraan', 'Lainnya'].map((t) => <option key={t}>{t}</option>)}</select>
        </Field>
        <Field id="f-message" label="Pesan" required full error={f.errs.message}><textarea {...f.bind('message')} /></Field>
      </div>
      <button className="btn r" type="submit" style={{ marginTop: 22 }} disabled={pending}>{pending ? 'Mengirim…' : 'Kirim pesan'}</button>
      <div aria-live="polite">
        {st.kind === 'sent' && <p className="notice ok" style={{ marginTop: 20 }}>Pesan terkirim. Kami membalas lewat WhatsApp pada jam operasional.</p>}
        {st.kind === 'error' && <p className="notice err" style={{ marginTop: 20 }}>{st.message}</p>}
        {st.kind === 'offline' && <SendBox title="Pesan siap dikirim" note="Formulir belum tersambung ke database. Kirim pesan lewat WhatsApp." text={st.text} />}
      </div>
    </form>
  )
}
