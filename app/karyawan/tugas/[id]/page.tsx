import { staffDb } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon } from '@/components/Icon'
import { fmtDate, fmtDateTime, TASK_KIND_LABEL, TASK_STATUS_LABEL } from '@/lib/format'
import { SITE, toWaNumber, waUrl } from '@/lib/site'
import type { QuoteRequest, Task } from '@/lib/types'
import { TaskWork } from './TaskWork'

type Item = { product_id: string; qty: number; products: { name: string; code: string; unit: string } | null }

export default async function TaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { supabase } = await staffDb()
  const { data: t } = await supabase.from('tasks').select('*').eq('id', id).maybeSingle<Task>()
  if (!t) notFound()
  let req: QuoteRequest | null = null
  let items: Item[] = []
  if (t.request_id) {
    const [r, i] = await Promise.all([
      supabase.from('quote_requests').select('*').eq('id', t.request_id).maybeSingle<QuoteRequest>(),
      supabase.from('quote_items').select('product_id, qty, products(name, code, unit)').eq('request_id', t.request_id).order('id'),
    ])
    req = r.data
    items = (i.data ?? []) as unknown as Item[]
  }
  const photos = t.proof_paths.length ? (await supabase.storage.from('bukti').createSignedUrls(t.proof_paths, 3600)).data ?? [] : []
  const { data: reports } = await supabase.from('damage_reports').select('id, description, qty, created_at, products(name)').eq('task_id', id).order('created_at', { ascending: false })
  const loc = t.location ?? (req ? `${req.address}, ${req.city}` : '')
  return (
    <>
      <p><Link className="link" href="/karyawan">Semua tugas</Link></p>
      <h1 style={{ marginTop: 14 }}>{t.title}</h1>
      <p className="muted" style={{ marginTop: 6 }}>{TASK_KIND_LABEL[t.kind]}, {fmtDate(t.task_date, true)}{t.start_time && `, pukul ${t.start_time.slice(0, 5)}`} <span className={`badge ${t.status}`}>{TASK_STATUS_LABEL[t.status]}</span></p>

      <div className="card" style={{ marginTop: 20 }}>
        <dl className="kv">
          <dt>Lokasi</dt><dd>{loc || '-'}</dd>
          {req && (<><dt>Pelanggan</dt><dd>{req.customer_name}{req.organization && req.organization !== req.customer_name ? `, ${req.organization}` : ''}</dd><dt>Pesanan</dt><dd>{req.ref}</dd></>)}
          {t.notes && (<><dt>Instruksi</dt><dd style={{ whiteSpace: 'pre-wrap' }}>{t.notes}</dd></>)}
          {t.started_at && (<><dt>Mulai</dt><dd>{fmtDateTime(t.started_at)}</dd></>)}
          {t.completed_at && (<><dt>Selesai</dt><dd>{fmtDateTime(t.completed_at)}</dd></>)}
        </dl>
        <div className="row-actions" style={{ marginTop: 16 }}>
          {loc && <a className="btn o sm" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc)}`} target="_blank" rel="noopener noreferrer"><Icon name="pin" />Buka peta</a>}
          {req && <a className="btn o sm" href={waUrl(`Halo ${req.customer_name}, saya dari tim ${SITE.fullName} untuk pesanan ${req.ref}.`, toWaNumber(req.whatsapp))} target="_blank" rel="noopener noreferrer"><Icon name="wa" />Hubungi pelanggan</a>}
        </div>
      </div>

      <TaskWork
        task={{ id: t.id, status: t.status, checklist: t.checklist ?? {}, notes: t.notes ?? '' }}
        items={items.map((i) => ({ id: i.product_id, name: i.products?.name ?? i.product_id, code: i.products?.code ?? '', qty: i.qty, unit: i.products?.unit ?? '' }))}
        photos={photos.filter((p) => p.signedUrl).map((p) => p.signedUrl as string)}
        reports={((reports ?? []) as unknown as { id: number; description: string; qty: number; created_at: string; products: { name: string } | null }[]).map((r) => ({ id: r.id, text: `${r.products?.name ?? 'Peralatan'} (${r.qty}): ${r.description}`, at: fmtDateTime(r.created_at) }))}
      />
    </>
  )
}
