'use client'
import Link from 'next/link'
import { useMemo, useRef, useState, useTransition } from 'react'
import { submitQuote } from '@/app/(site)/actions'
import { art } from '@/lib/art'
import { addDays, daysBetween, fmtDate, rp } from '@/lib/format'
import { SITE, waUrl } from '@/lib/site'
import type { Category, Product } from '@/lib/types'
import { Icon } from '../Icon'
import { Svg } from '../Svg'
import { Field, SendBox, validate } from './formkit'
import { useRequest } from './RequestProvider'

const EMPTY = { start: '', end: '', type: 'Pernikahan', guests: '', addr: '', city: '', venue: 'Outdoor (taman, lapangan, halaman)', name: '', org: '', wa: '', mail: '', note: '' }
const STEPS = ['Pilih peralatan', 'Isi jumlah', 'Pilih tanggal', 'Lokasi acara', 'Data kontak', 'Kirim permintaan', 'Admin konfirmasi dan quotation']

type Done = { kind: 'sent'; ref: string; text: string } | { kind: 'offline'; text: string }

export function RequestForm({ products, categories }: { products: Product[]; categories: Category[] }) {
  const { items, ready, add, setQty, remove, clear, toast } = useRequest()
  const [f, setF] = useState(EMPTY)
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [qa, setQa] = useState({ id: '', qty: 1 })
  const [done, setDone] = useState<Done | null>(null)
  const [serverErr, setServerErr] = useState('')
  const [pending, start] = useTransition()
  const doneRef = useRef<HTMLDivElement>(null)
  const today = useMemo(() => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }), [])

  const P = useMemo(() => Object.fromEntries(products.map((p) => [p.id, p])), [products])
  const rows = items.filter((r) => P[r.id]).map((r) => ({ ...r, p: P[r.id] }))
  const days = f.start ? Math.max(0, daysBetween(f.start, f.end || f.start)) : 0
  const perDay = rows.reduce((t, r) => t + r.p.price * r.qty, 0)
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const v = e.target.value
    setF((o) => ({ ...o, [k]: v, ...(k === 'start' && v && !o.end ? { end: v } : {}) }))
    if (errs[k]) setErrs((o) => ({ ...o, [k]: '' }))
  }
  const flags = [rows.length > 0, rows.length > 0 && rows.every((r) => r.qty >= r.p.min_order), Boolean(f.start && f.end && days), Boolean(f.addr && f.city), Boolean(f.name && f.wa), Boolean(done), false]

  const summary = (ref?: string) =>
    [
      `Permintaan Penawaran${ref ? ' ' + ref : ''}`,
      SITE.fullName,
      '',
      'Peralatan:',
      ...rows.map((r) => `- ${r.p.name} (${r.p.code}): ${r.qty} ${r.p.unit}`),
      '',
      `Tanggal: ${fmtDate(f.start, true)} sampai ${fmtDate(f.end, true)} (${days} hari)`,
      `Jenis acara: ${f.type}`,
      `Perkiraan tamu: ${f.guests || '-'}`,
      `Lokasi: ${f.addr}, ${f.city}`,
      `Jenis lokasi: ${f.venue}`,
      '',
      `Nama: ${f.name}`,
      `Instansi: ${f.org || '-'}`,
      `WhatsApp: ${f.wa}`,
      `Email: ${f.mail || '-'}`,
      `Catatan: ${f.note || '-'}`,
      '',
      `Estimasi sewa dari website: ${rp(perDay * days)} (belum final, belum termasuk pengiriman dan instalasi)`,
    ].join('\n')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setServerErr('')
    const v = validate(
      { start: f.start, end: f.end, addr: f.addr, city: f.city, name: f.name, wa: f.wa, mail: f.mail },
      { start: ['required'], end: ['required'], addr: ['required'], city: ['required'], name: ['required'], wa: ['required', 'tel'], mail: ['email'] },
    )
    if (f.start && f.start < today) v.start = 'Tanggal mulai sudah lewat.'
    if (f.start && f.end && f.end < f.start) v.end = 'Tanggal selesai tidak boleh sebelum tanggal mulai.'
    if (!rows.length) v.items = 'Tambahkan minimal satu peralatan.'
    setErrs(v)
    const first = Object.keys(v).find((k) => v[k])
    if (first) {
      document.getElementById(first === 'items' ? 'qaSel' : `rq-${first}`)?.focus()
      return
    }
    start(async () => {
      const res = await submitQuote({
        items: rows.map((r) => ({ product_id: r.id, qty: r.qty })),
        start_date: f.start, end_date: f.end, event_type: f.type, guests: f.guests, address: f.addr, city: f.city,
        venue_type: f.venue, customer_name: f.name, organization: f.org, whatsapp: f.wa, email: f.mail, note: f.note,
      })
      if (res.ok) {
        setDone({ kind: 'sent', ref: res.ref ?? '', text: summary(res.ref) })
        clear()
      } else if (res.offline) {
        setDone({ kind: 'offline', text: summary() })
      } else {
        setServerErr(res.message ?? 'Permintaan belum terkirim. Coba lagi beberapa saat lagi.')
        return
      }
      requestAnimationFrame(() => {
        doneRef.current?.focus()
        doneRef.current?.scrollIntoView({ block: 'start' })
      })
    })
  }

  const addQuick = () => {
    const p = P[qa.id]
    if (!p) {
      setErrs((o) => ({ ...o, items: 'Pilih peralatan terlebih dahulu.' }))
      document.getElementById('qaSel')?.focus()
      return
    }
    const n = add(p.id, qa.qty, p.min_order)
    setErrs((o) => ({ ...o, items: '' }))
    toast(`${p.name} (${n} ${p.unit}) ditambahkan.`)
    setQa({ id: '', qty: 1 })
  }

  return (
    <>
      <div className="ph"><div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Beranda</Link><span>/</span><span>Permintaan sewa</span></nav>
        <h1>Permintaan sewa dan quotation</h1>
        <p>Susun semua peralatan yang dibutuhkan, isi detail acara, lalu kirim ke admin. Booking belum terkonfirmasi sampai admin mengecek ketersediaan dan mengirim quotation.</p>
        <ol className="prog">
          {STEPS.map((s, i) => <li key={s} className={`${flags[i] ? 'done' : ''}${i === 6 ? ' adm' : ''}`}>{i + 1}. {s}</li>)}
        </ol>
      </div></div>
      <div className="wrap rq">
        <div>
          {done ? (
            <div className="panel" ref={doneRef} tabIndex={-1}>
              {done.kind === 'sent' ? (
                <>
                  <h2>Permintaan penawaran terkirim</h2>
                  <p className="sub">Nomor referensi <b>{done.ref}</b>. Admin akan mengecek ketersediaan untuk tanggal Anda lalu menghubungi lewat WhatsApp dengan quotation resmi.</p>
                  <ol className="status">
                    <li className="on">Permintaan diterima admin</li><li>Ketersediaan dicek admin</li><li>Quotation dikirim kepada Anda</li><li>Booking dikonfirmasi setelah uang muka</li>
                  </ol>
                  <pre className="sumtxt">{done.text}</pre>
                  <div className="acts">
                    <a className="btn o" href={waUrl(`Halo ${SITE.name}, saya baru mengirim permintaan penawaran ${done.ref}.`)} target="_blank" rel="noopener noreferrer"><Icon name="wa" />Konfirmasi lewat WhatsApp</a>
                    <Link className="btn o" href="/peralatan">Kembali ke katalog</Link>
                  </div>
                </>
              ) : (
                <>
                  <h2>Permintaan penawaran siap dikirim</h2>
                  <p className="sub">Formulir ini belum tersambung ke database, jadi kirim ringkasan berikut ke admin lewat WhatsApp. Booking belum terkonfirmasi sampai admin mengirim quotation.</p>
                  <SendBox title="Ringkasan permintaan" text={done.text} />
                  <p style={{ marginTop: 16 }}><button className="btn o" type="button" onClick={() => setDone(null)}>Ubah permintaan</button></p>
                </>
              )}
            </div>
          ) : (
            <form id="rqForm" noValidate onSubmit={submit}>
              <div className="panel">
                <h2>Daftar peralatan</h2>
                <p className="sub">Atur jumlah sesuai kebutuhan. Minimum order tertera di setiap barang.</p>
                {!ready ? null : rows.length ? (
                  <>
                    <div className="rr rh"><span>Peralatan</span><span>Jumlah</span><span className="num">Subtotal per hari</span><span /></div>
                    {rows.map(({ p, qty }) => (
                      <div className="rr" key={p.id}>
                        <div className="rn">
                          <span className="mt">{p.image_url ? <img className="ph-img" src={p.image_url} alt="" /> : <Svg html={art(p.art || p.id)} />}</span>
                          <span><small>{p.code}</small><Link href={`/peralatan/${p.id}`}>{p.name}</Link><small>{rp(p.price)} / {p.unit}, minimum {p.min_order}</small></span>
                        </div>
                        <div className="rq-q">
                          <div className="qty">
                            <button type="button" aria-label={`Kurangi ${p.name}`} onClick={() => setQty(p.id, Math.max(p.min_order, qty - 1))}>−</button>
                            <input type="number" inputMode="numeric" min={p.min_order} value={qty} aria-label={`Jumlah ${p.name}`}
                              onChange={(e) => setQty(p.id, Math.max(0, Math.floor(Number(e.target.value)) || 0))}
                              onBlur={() => qty < p.min_order && setQty(p.id, p.min_order)} />
                            <button type="button" aria-label={`Tambah ${p.name}`} onClick={() => setQty(p.id, qty + 1)}>+</button>
                          </div>
                          <span className="u">{p.unit}</span>
                        </div>
                        <span className="num rs">{rp(p.price * qty)}</span>
                        <button type="button" className="del" aria-label={`Hapus ${p.name}`} onClick={() => { remove(p.id); toast(`${p.name} dihapus dari permintaan.`) }}><Icon name="trash" /></button>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="empty sm"><b>Daftar permintaan masih kosong</b><p>Pilih peralatan dari <Link className="link" href="/peralatan">katalog</Link> atau tambahkan langsung di bawah.</p></div>
                )}
                <div className="qadd">
                  <div className="fld">
                    <label htmlFor="qaSel">Tambah peralatan lain</label>
                    <select id="qaSel" value={qa.id} onChange={(e) => setQa({ id: e.target.value, qty: P[e.target.value]?.min_order ?? 1 })}>
                      <option value="">Pilih peralatan</option>
                      {categories.map((c) => (
                        <optgroup key={c.id} label={c.name}>
                          {products.filter((p) => p.category_id === c.id).map((p) => <option key={p.id} value={p.id}>{p.name} ({p.code})</option>)}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <div className="fld">
                    <label htmlFor="qaQty">Jumlah</label>
                    <input id="qaQty" type="number" min={P[qa.id]?.min_order ?? 1} inputMode="numeric" value={qa.qty} onChange={(e) => setQa({ ...qa, qty: Number(e.target.value) })} />
                  </div>
                  <button className="btn n" type="button" onClick={addQuick}>Tambahkan</button>
                </div>
                <p className="err" style={{ marginTop: 12 }}>{errs.items}</p>
              </div>

              <div className="panel">
                <h2>Detail acara</h2>
                <p className="sub">Tanggal mulai adalah hari pemakaian pertama. Pemasangan H-1 dibicarakan bersama admin.</p>
                <div className="fgrid">
                  <Field id="rq-start" label="Tanggal mulai" required error={errs.start}><input id="rq-start" type="date" min={today} value={f.start} onChange={set('start')} aria-invalid={!!errs.start} aria-describedby="e-rq-start" /></Field>
                  <Field id="rq-end" label="Tanggal selesai" required error={errs.end}><input id="rq-end" type="date" min={f.start || today} max={f.start ? addDays(f.start, 59) : undefined} value={f.end} onChange={set('end')} aria-invalid={!!errs.end} aria-describedby="e-rq-end" /></Field>
                  <Field id="rq-type" label="Jenis acara">
                    <select id="rq-type" value={f.type} onChange={set('type')}>{['Pernikahan', 'Acara perusahaan', 'Ulang tahun', 'Pameran atau bazar', 'Acara instansi', 'Acara keluarga', 'Lainnya'].map((o) => <option key={o}>{o}</option>)}</select>
                  </Field>
                  <Field id="rq-guests" label="Perkiraan tamu" optional><input id="rq-guests" type="number" min={1} inputMode="numeric" value={f.guests} onChange={set('guests')} /></Field>
                  <Field id="rq-addr" label="Alamat lokasi acara" required full error={errs.addr}><input id="rq-addr" autoComplete="street-address" placeholder="Nama gedung atau jalan, nomor, RT/RW" value={f.addr} onChange={set('addr')} aria-invalid={!!errs.addr} aria-describedby="e-rq-addr" /></Field>
                  <Field id="rq-city" label="Kota atau kabupaten" required error={errs.city}><input id="rq-city" value={f.city} onChange={set('city')} aria-invalid={!!errs.city} aria-describedby="e-rq-city" /></Field>
                  <Field id="rq-venue" label="Jenis lokasi">
                    <select id="rq-venue" value={f.venue} onChange={set('venue')}>{['Outdoor (taman, lapangan, halaman)', 'Indoor (gedung, aula, ballroom)', 'Semi outdoor'].map((o) => <option key={o}>{o}</option>)}</select>
                  </Field>
                </div>
              </div>

              <div className="panel">
                <h2>Data kontak</h2>
                <p className="sub">Admin menghubungi nomor ini untuk konfirmasi dan quotation.</p>
                <div className="fgrid">
                  <Field id="rq-name" label="Nama lengkap" required error={errs.name}><input id="rq-name" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errs.name} aria-describedby="e-rq-name" /></Field>
                  <Field id="rq-org" label="Perusahaan atau instansi" optional><input id="rq-org" autoComplete="organization" value={f.org} onChange={set('org')} /></Field>
                  <Field id="rq-wa" label="WhatsApp" required error={errs.wa}><input id="rq-wa" type="tel" inputMode="tel" autoComplete="tel" placeholder="0812…" value={f.wa} onChange={set('wa')} aria-invalid={!!errs.wa} aria-describedby="e-rq-wa" /></Field>
                  <Field id="rq-mail" label="Email" optional error={errs.mail}><input id="rq-mail" type="email" autoComplete="email" value={f.mail} onChange={set('mail')} aria-invalid={!!errs.mail} aria-describedby="e-rq-mail" /></Field>
                  <Field id="rq-note" label="Catatan" optional full><textarea id="rq-note" placeholder="Contoh: akses truk hanya dari pintu belakang, pemasangan mulai pukul 07.00." value={f.note} onChange={set('note')} /></Field>
                </div>
              </div>
              {serverErr && <p className="notice err" role="alert" style={{ marginTop: 20 }}>{serverErr}</p>}
            </form>
          )}
        </div>
        <aside className="panel sum" aria-label="Ringkasan permintaan">
          <h2>Ringkasan</h2>
          <dl>
            <div><dt>Jenis peralatan</dt><dd>{rows.length}</dd></div>
            <div><dt>Biaya sewa per hari</dt><dd>{rp(perDay)}</dd></div>
            <div><dt>Durasi</dt><dd>{days ? `${days} hari` : 'Pilih tanggal'}</dd></div>
            <div className="tot"><dt>Estimasi sewa</dt><dd>{rp(perDay * (days || 1))}</dd></div>
          </dl>
          <p className="fine">Estimasi belum termasuk pengiriman, instalasi, dan pajak. Harga final tercantum di quotation dari admin.</p>
          {!done && <button className="btn r full" type="submit" form="rqForm" disabled={pending}>{pending ? 'Mengirim…' : 'Kirim permintaan penawaran'}</button>}
          <p className="fine">Booking belum terkonfirmasi sampai admin mengecek ketersediaan untuk tanggal Anda.</p>
        </aside>
      </div>
    </>
  )
}
