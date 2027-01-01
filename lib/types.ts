export type StockStatus = 'ok' | 'low' | 'out'
export type RequestStatus = 'baru' | 'dicek' | 'quotation' | 'dikonfirmasi' | 'selesai' | 'batal'
export type TaskKind = 'kirim' | 'pasang' | 'bongkar' | 'ambil' | 'qc' | 'lainnya'
export type TaskStatus = 'dijadwalkan' | 'berjalan' | 'selesai'
export type Role = 'admin' | 'karyawan'

/** [kunci ilustrasi, x, y, lebar] di kanvas 480 x 260 */
export type VignetteItem = [string, number, number, number]

export interface Category {
  id: string
  name: string
  code: string
  description: string | null
  terms: string | null
  art: VignetteItem[] | null
  sort: number
}

export interface Product {
  id: string
  code: string
  name: string
  category_id: string
  price: number
  unit: string
  min_order: number
  stock_total: number
  status: StockStatus
  popularity: number
  dimensions: string | null
  material: string | null
  note: string | null
  description: string | null
  art: string | null
  image_url: string | null
  is_active: boolean
}

export interface SceneConfig {
  sky?: 'day' | 'dusk' | 'night'
  venue?: 'roder' | 'deco' | 'ballroom' | 'sarnafil' | 'open'
  stage?: { led?: boolean; truss?: boolean; big?: boolean; bd?: 'flower' | 'redwhite'; podium?: boolean }
  seating?: 'round' | 'theater' | 'square' | 'long' | 'bazar' | 'none'
  [key: string]: unknown
}

export interface Project {
  id: string
  name: string
  event_type: string
  location: string | null
  year: number | null
  description: string | null
  scene: SceneConfig | null
  aspect: string
  image_url: string | null
  published: boolean
  sort: number
  items: { product_id: string; qty_label: string }[]
}

export type Thumb = { scene: SceneConfig } | { v: VignetteItem[] }

export interface Post {
  id: string
  title: string
  category: string
  published_at: string
  read_minutes: number
  excerpt: string | null
  body: string
  thumb: Thumb | null
  image_url: string | null
  related: string[]
  published: boolean
}

export interface Job {
  id: number
  title: string
  division: string | null
  location: string | null
  job_type: string | null
  description: string | null
  requirements: string[]
  active: boolean
  sort: number
}

export interface QuoteRequest {
  id: string
  ref: string
  status: RequestStatus
  start_date: string
  end_date: string
  event_type: string | null
  guests: number | null
  address: string
  city: string
  venue_type: string | null
  customer_name: string
  organization: string | null
  whatsapp: string
  email: string | null
  note: string | null
  estimate: number
  quoted_total: number | null
  admin_note: string | null
  created_at: string
}

export interface QuoteItem {
  id: number
  request_id: string
  product_id: string
  qty: number
  unit_price: number
}

export interface Profile {
  id: string
  full_name: string
  email: string | null
  phone: string | null
  role: Role
  active: boolean
  created_at: string
}

export interface Task {
  id: string
  request_id: string | null
  assignee: string | null
  task_date: string
  start_time: string | null
  kind: TaskKind
  title: string
  location: string | null
  notes: string | null
  status: TaskStatus
  checklist: Record<string, boolean>
  proof_paths: string[]
  created_at: string
  started_at: string | null
  completed_at: string | null
}
