'use server'
import { hasSupabase } from '@/lib/supabase/env'
import { createPublicClient } from '@/lib/supabase/server'

export type ActionResult = { ok: true; ref?: string } | { ok: false; offline?: boolean; message?: string }

export type QuotePayload = {
  items: { product_id: string; qty: number }[]
  start_date: string
  end_date: string
  event_type: string
  guests: string
  address: string
  city: string
  venue_type: string
  customer_name: string
  organization: string
  whatsapp: string
  email: string
  note: string
}

const str = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max)
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s)
const digits = (s: string) => s.replace(/\D/g, '').length

/** Permintaan sewa dari website. Harga dan minimum order dihitung ulang oleh database. */
export async function submitQuote(p: QuotePayload): Promise<ActionResult> {
  if (!hasSupabase) return { ok: false, offline: true }
  if (!Array.isArray(p.items) || !p.items.length) return { ok: false, message: 'Tambahkan minimal satu peralatan.' }
  if (!isDate(p.start_date) || !isDate(p.end_date) || p.end_date < p.start_date) return { ok: false, message: 'Tanggal acara belum benar.' }
  if (!str(p.customer_name, 120) || digits(p.whatsapp) < 9 || !str(p.address, 300) || !str(p.city, 100)) {
    return { ok: false, message: 'Lengkapi nama, WhatsApp, alamat, dan kota.' }
  }
  const payload = {
    ...p,
    items: p.items.slice(0, 60).map((i) => ({ product_id: str(i.product_id, 60), qty: Math.max(1, Math.floor(Number(i.qty)) || 1) })),
  }
  const { data, error } = await createPublicClient().rpc('submit_quote_request', { payload })
  if (error) return { ok: false, message: error.message }
  return { ok: true, ref: data as string }
}

export async function submitPartner(form: Record<string, string>): Promise<ActionResult> {
  if (!hasSupabase) return { ok: false, offline: true }
  const row = {
    name: str(form.name, 120),
    company: str(form.company, 160),
    partner_type: str(form.partner_type, 80),
    city: str(form.city, 100),
    email: str(form.email, 160),
    whatsapp: str(form.whatsapp, 30),
    message: str(form.message, 2000) || null,
  }
  if (!row.name || !row.company || !row.partner_type || !row.city || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email) || digits(row.whatsapp) < 9) {
    return { ok: false, message: 'Lengkapi semua kolom wajib.' }
  }
  const { error } = await createPublicClient().from('partner_applications').insert(row)
  if (error) return { ok: false, message: error.message }
  return { ok: true }
}

export async function submitContact(form: Record<string, string>): Promise<ActionResult> {
  if (!hasSupabase) return { ok: false, offline: true }
  const row = { name: str(form.name, 120), whatsapp: str(form.whatsapp, 30), topic: str(form.topic, 80), message: str(form.message, 2000) }
  if (!row.name || digits(row.whatsapp) < 9 || !row.message) return { ok: false, message: 'Lengkapi semua kolom wajib.' }
  const { error } = await createPublicClient().from('contact_messages').insert(row)
  if (error) return { ok: false, message: error.message }
  return { ok: true }
}
