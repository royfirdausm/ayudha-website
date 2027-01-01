import type { RequestStatus, StockStatus, TaskKind, TaskStatus } from './types'

export const rp = (n: number | null | undefined) => 'Rp' + Math.round(n ?? 0).toLocaleString('id-ID')

/** Tanggal 'YYYY-MM-DD' dibaca sebagai tanggal lokal (bukan UTC). */
export const parseDate = (s: string) => {
  const [y, m, d] = s.slice(0, 10).split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const fmtDate = (s: string, weekday = false) =>
  parseDate(s).toLocaleDateString('id-ID', weekday
    ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
    : { day: 'numeric', month: 'long', year: 'numeric' })
export const fmtShort = (s: string) => parseDate(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
export const fmtDateTime = (s: string) =>
  new Date(s).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' })

/** Tanggal hari ini (zona Asia/Jakarta) sebagai 'YYYY-MM-DD'. */
export const todayISO = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
export const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const addDays = (iso: string, n: number) => {
  const d = parseDate(iso)
  d.setDate(d.getDate() + n)
  return toISO(d)
}
export const daysBetween = (a: string, b: string) => Math.round((parseDate(b).getTime() - parseDate(a).getTime()) / 864e5) + 1

export const STOCK_LABEL: Record<StockStatus, string> = { ok: 'Tersedia', low: 'Stok terbatas', out: 'Penuh minggu ini' }
export const REQUEST_LABEL: Record<RequestStatus, string> = {
  baru: 'Baru',
  dicek: 'Sedang dicek',
  quotation: 'Quotation dikirim',
  dikonfirmasi: 'Dikonfirmasi',
  selesai: 'Selesai',
  batal: 'Batal',
}
export const REQUEST_STATUSES = Object.keys(REQUEST_LABEL) as RequestStatus[]
export const TASK_KIND_LABEL: Record<TaskKind, string> = {
  kirim: 'Kirim barang',
  pasang: 'Pasang',
  bongkar: 'Bongkar',
  ambil: 'Ambil barang',
  qc: 'Cek gudang',
  lainnya: 'Lainnya',
}
export const TASK_STATUS_LABEL: Record<TaskStatus, string> = { dijadwalkan: 'Dijadwalkan', berjalan: 'Berjalan', selesai: 'Selesai' }

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
