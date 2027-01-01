import { adminDb } from '@/lib/auth'
import { notFound } from 'next/navigation'
import { LogoMark } from '@/components/Logo'
import { GENERAL_TERMS } from '@/lib/data'
import { daysBetween, fmtDate, rp, todayISO } from '@/lib/format'
import { SITE } from '@/lib/site'
import type { QuoteItem, QuoteRequest } from '@/lib/types'
import { PrintButton } from './PrintButton'

type Item = QuoteItem & { products: { name: string; code: string; unit: string } | null }

/** Quotation siap cetak. Simpan sebagai PDF lewat dialog cetak browser. */
export default async function QuotationPrint({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await adminDb()
  const { data: r } = await supabase.from('quote_requests').select('*').eq('id', id).maybeSingle<QuoteRequest>()
  if (!r) notFound()
  const { data } = await supabase.from('quote_items').select('*, products(name, code, unit)').eq('request_id', id).order('id')
  const items = (data ?? []) as Item[]
  const days = daysBetween(r.start_date, r.end_date)
  const perDay = items.reduce((t, i) => t + i.qty * i.unit_price, 0)
  const sub = perDay * days
  return (
    <div style={{ background: 'var(--gray)', minHeight: '100svh' }}>
      <div className="qbar"><PrintButton /><a className="btn o" href={`/admin/permintaan/${id}`}>Kembali</a></div>
      <article className="qdoc">
        <header style={{ display: 'flex', justifyContent: 'space-between', gap: 24, alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><LogoMark size={48} /><div><b style={{ fontSize: 20, color: 'var(--navy)' }}>{SITE.fullName}</b><div style={{ color: '#5B6573' }}>{SITE.address}</div><div style={{ color: '#5B6573' }}>{SITE.whatsappDisplay}, {SITE.email}</div></div></div>
          <div style={{ textAlign: 'right' }}><h1>Penawaran Harga</h1><div>No. {r.ref}</div><div>Tanggal {fmtDate(todayISO())}</div></div>
        </header>
        <hr style={{ border: 0, borderTop: '2px solid var(--navy)', margin: '20px 0' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div><b>Kepada</b><div>{r.customer_name}</div>{r.organization && r.organization !== r.customer_name && <div>{r.organization}</div>}<div>{r.whatsapp}</div>{r.email && <div>{r.email}</div>}</div>
          <div><b>Acara</b><div>{r.event_type}</div><div>{fmtDate(r.start_date)}{r.end_date !== r.start_date && ` sampai ${fmtDate(r.end_date)}`} ({days} hari)</div><div>{r.address}, {r.city}</div></div>
        </div>
        <table>
          <thead><tr><th>No.</th><th>Peralatan</th><th>Kode</th><th className="num">Jumlah</th><th className="num">Harga / hari</th><th className="num">Subtotal / hari</th></tr></thead>
          <tbody>
            {items.map((i, k) => (
              <tr key={i.id}><td>{k + 1}</td><td>{i.products?.name}</td><td>{i.products?.code}</td><td className="num">{i.qty} {i.products?.unit}</td><td className="num">{rp(i.unit_price)}</td><td className="num">{rp(i.qty * i.unit_price)}</td></tr>
            ))}
            <tr><td colSpan={5} className="num">Biaya sewa per hari</td><td className="num">{rp(perDay)}</td></tr>
            <tr><td colSpan={5} className="num">Subtotal sewa ({days} hari)</td><td className="num">{rp(sub)}</td></tr>
            <tr className="tot"><td colSpan={5} className="num">{r.quoted_total ? 'Total penawaran' : 'Total (belum termasuk pengiriman dan instalasi)'}</td><td className="num">{rp(r.quoted_total ?? sub)}</td></tr>
          </tbody>
        </table>
        {r.admin_note && <p style={{ whiteSpace: 'pre-wrap', marginBottom: 14 }}><b>Catatan:</b> {r.admin_note}</p>}
        <b>Ketentuan</b>
        <ol style={{ margin: '6px 0 28px', paddingLeft: 18 }}>{GENERAL_TERMS.map((t) => <li key={t}>{t}</li>)}</ol>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, marginTop: 40 }}>
          <div>Hormat kami,<div style={{ height: 70 }} /><b>{SITE.fullName}</b></div>
          <div style={{ textAlign: 'right' }}>Disetujui oleh,<div style={{ height: 70 }} /><b>{r.customer_name}</b></div>
        </div>
      </article>
    </div>
  )
}
