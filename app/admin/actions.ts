'use server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/auth'
import { slugify } from '@/lib/format'
import { createClient, createSecretClient } from '@/lib/supabase/server'
import type { RequestStatus, StockStatus, TaskKind } from '@/lib/types'

const s = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? '').trim().slice(0, max)
const n = (fd: FormData, k: string) => {
  const v = String(fd.get(k) ?? '').replace(/[^\d-]/g, '')
  return v === '' ? null : Number(v)
}
const b = (fd: FormData, k: string) => fd.get(k) === 'on'
const fail = (path: string, msg: string): never => redirect(`${path}${path.includes('?') ? '&' : '?'}err=${encodeURIComponent(msg)}`)
/** Halaman publik memakai cache 60 detik; setelah konten diubah, segarkan semuanya. */
const refreshSite = () => revalidatePath('/', 'layout')

// ---------- Permintaan sewa ----------
export async function updateRequest(id: string, fd: FormData) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase
    .from('quote_requests')
    .update({ status: s(fd, 'status') as RequestStatus, quoted_total: n(fd, 'quoted_total'), admin_note: s(fd, 'admin_note', 2000) || null })
    .eq('id', id)
  if (error) fail(`/admin/permintaan/${id}`, error.message)
  revalidatePath('/admin', 'layout')
  redirect(`/admin/permintaan/${id}?ok=Perubahan+disimpan`)
}

export async function updateRequestItem(requestId: string, fd: FormData) {
  await requireAdmin()
  const supabase = await createClient()
  const itemId = n(fd, 'item_id')
  const qty = n(fd, 'qty')
  const price = n(fd, 'unit_price')
  if (!itemId) return
  const { error } =
    qty === 0
      ? await supabase.from('quote_items').delete().eq('id', itemId)
      : await supabase.from('quote_items').update({ qty: Math.max(1, qty ?? 1), unit_price: Math.max(0, price ?? 0) }).eq('id', itemId)
  if (error) fail(`/admin/permintaan/${requestId}`, error.message)
  revalidatePath(`/admin/permintaan/${requestId}`)
}

export async function deleteRequest(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from('quote_requests').delete().eq('id', id)
  if (error) fail(`/admin/permintaan/${id}`, error.message)
  revalidatePath('/admin', 'layout')
  redirect('/admin/permintaan?ok=Permintaan+dihapus')
}

// ---------- Tugas karyawan ----------
export async function createTask(fd: FormData) {
  await requireAdmin()
  const back = s(fd, 'back') || '/admin/tugas'
  const row = {
    request_id: s(fd, 'request_id') || null,
    assignee: s(fd, 'assignee') || null,
    task_date: s(fd, 'task_date'),
    start_time: s(fd, 'start_time') || null,
    kind: (s(fd, 'kind') || 'kirim') as TaskKind,
    title: s(fd, 'title', 160),
    location: s(fd, 'location', 300) || null,
    notes: s(fd, 'notes', 2000) || null,
  }
  if (!row.task_date || !row.title) fail(back, 'Isi tanggal dan judul tugas.')
  const supabase = await createClient()
  const { error } = await supabase.from('tasks').insert(row)
  if (error) fail(back, error.message)
  revalidatePath('/admin', 'layout')
  redirect(`${back}${back.includes('?') ? '&' : '?'}ok=Tugas+dibuat`)
}

export async function deleteTask(id: string, back: string) {
  await requireAdmin()
  const supabase = await createClient()
  await supabase.from('tasks').delete().eq('id', id)
  revalidatePath('/admin', 'layout')
  redirect(back)
}

export async function resolveReport(id: number) {
  await requireAdmin()
  const supabase = await createClient()
  await supabase.from('damage_reports').update({ resolved: true }).eq('id', id)
  revalidatePath('/admin')
}

// ---------- Peralatan ----------
export async function saveProduct(originalId: string | null, fd: FormData) {
  await requireAdmin()
  const id = originalId ?? (slugify(s(fd, 'id') || s(fd, 'name')) || `produk-${Date.now()}`)
  const path = `/admin/peralatan/${originalId ?? 'baru'}`
  const row = {
    id,
    code: s(fd, 'code', 20).toUpperCase(),
    name: s(fd, 'name', 120),
    category_id: s(fd, 'category_id'),
    price: Math.max(0, n(fd, 'price') ?? 0),
    unit: s(fd, 'unit', 20) || 'unit',
    min_order: Math.max(1, n(fd, 'min_order') ?? 1),
    stock_total: Math.max(0, n(fd, 'stock_total') ?? 0),
    status: (s(fd, 'status') || 'ok') as StockStatus,
    popularity: n(fd, 'popularity') ?? 0,
    dimensions: s(fd, 'dimensions', 160) || null,
    material: s(fd, 'material', 160) || null,
    note: s(fd, 'note', 300) || null,
    description: s(fd, 'description', 2000) || null,
    art: s(fd, 'art', 40) || null,
    image_url: s(fd, 'image_url', 600) || null,
    is_active: b(fd, 'is_active'),
  }
  if (!row.code || !row.name || !row.category_id) fail(path, 'Kode, nama, dan kategori wajib diisi.')
  const supabase = await createClient()
  const { error } = originalId
    ? await supabase.from('products').update(row).eq('id', originalId)
    : await supabase.from('products').insert(row)
  if (error) fail(path, error.code === '23505' ? 'Kode atau ID peralatan sudah dipakai.' : error.message)
  refreshSite()
  redirect(`/admin/peralatan/${id}?ok=Peralatan+disimpan`)
}

export async function toggleProductActive(id: string, nextActive: boolean) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from('products').update({ is_active: nextActive }).eq('id', id)
  if (error) fail('/admin/peralatan', error.message)
  refreshSite()
  redirect(`/admin/peralatan?ok=${encodeURIComponent(nextActive ? 'Peralatan ditampilkan' : 'Peralatan disembunyikan')}`)
}

export async function deleteProduct(id: string, back = '/admin/peralatan') {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) {
    const msg = error.code === '23503'
      ? 'Peralatan tidak bisa dihapus karena masih terhubung ke permintaan sewa atau portofolio. Sembunyikan saja dari katalog.'
      : error.message
    fail(back, msg)
  }
  refreshSite()
  redirect('/admin/peralatan?ok=Peralatan+dihapus')
}

// ---------- Kategori ----------
export async function saveCategory(originalId: string | null, fd: FormData) {
  await requireAdmin()
  const id = originalId ?? (slugify(s(fd, 'id') || s(fd, 'name')) || `kategori-${Date.now()}`)
  const back = '/admin/kategori'
  const row = {
    id,
    name: s(fd, 'name', 100),
    code: s(fd, 'code', 10).toUpperCase(),
    description: s(fd, 'description', 400) || null,
    terms: s(fd, 'terms', 600) || null,
    sort: n(fd, 'sort') ?? 0,
  }
  if (!row.name || !row.code) fail(back, 'Nama dan kode kategori wajib diisi.')
  const supabase = await createClient()
  const { error } = originalId
    ? await supabase.from('categories').update(row).eq('id', originalId)
    : await supabase.from('categories').insert(row)
  if (error) fail(back, error.code === '23505' ? 'ID kategori sudah dipakai.' : error.message)
  refreshSite()
  redirect(`${back}?ok=${encodeURIComponent('Kategori disimpan')}`)
}

export async function deleteCategory(id: string) {
  await requireAdmin()
  const back = '/admin/kategori'
  const supabase = await createClient()
  const { error } = await supabase.from('categories').delete().eq('id', id)
  if (error) {
    const msg = error.code === '23503'
      ? 'Kategori tidak bisa dihapus karena masih memiliki peralatan. Pindahkan atau hapus peralatannya dulu.'
      : error.message
    fail(back, msg)
  }
  refreshSite()
  redirect(`${back}?ok=${encodeURIComponent('Kategori dihapus')}`)
}

export async function savePricelistPdf(fd: FormData) {
  await requireAdmin()
  const back = '/admin/peralatan'
  const url = s(fd, 'pricelist_pdf_url', 800)
  const label = s(fd, 'pricelist_pdf_label', 80) || 'Download Pricelist PDF'
  const supabase = await createClient()
  const { error } = await supabase.from('site_settings').upsert([
    { key: 'pricelist_pdf_url', value: url || null },
    { key: 'pricelist_pdf_label', value: label },
  ])
  if (error) fail(back, error.message)
  refreshSite()
  redirect(`${back}?ok=${encodeURIComponent(url ? 'Pricelist PDF disimpan' : 'Pricelist PDF dihapus')}`)
}

// ---------- Konten ----------
export async function savePost(originalId: string | null, fd: FormData) {
  await requireAdmin()
  const id = originalId ?? (slugify(s(fd, 'id') || s(fd, 'title')) || `artikel-${Date.now()}`)
  const path = `/admin/konten/blog/${originalId ?? 'baru'}`
  const row = {
    id,
    title: s(fd, 'title', 200),
    category: s(fd, 'category', 80),
    published_at: s(fd, 'published_at') || new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }),
    read_minutes: Math.max(1, n(fd, 'read_minutes') ?? 3),
    excerpt: s(fd, 'excerpt', 400) || null,
    body: s(fd, 'body', 20000),
    image_url: s(fd, 'image_url', 600) || null,
    related: fd.getAll('related').map(String).slice(0, 10),
    published: b(fd, 'published'),
  }
  if (!row.title || !row.category || !row.body) fail(path, 'Judul, kategori, dan isi artikel wajib diisi.')
  const supabase = await createClient()
  const { error } = originalId ? await supabase.from('posts').update(row).eq('id', originalId) : await supabase.from('posts').insert(row)
  if (error) fail(path, error.code === '23505' ? 'Alamat (slug) artikel sudah dipakai.' : error.message)
  refreshSite()
  redirect(`/admin/konten/blog/${id}?ok=Artikel+disimpan`)
}

export async function deletePost(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  await supabase.from('posts').delete().eq('id', id)
  refreshSite()
  redirect('/admin/konten?tab=blog')
}

export async function saveProject(originalId: string | null, fd: FormData) {
  await requireAdmin()
  const id = originalId ?? (slugify(s(fd, 'id') || s(fd, 'name')) || `proyek-${Date.now()}`)
  const path = `/admin/konten/portofolio/${originalId ?? 'baru'}`
  const row = {
    id,
    name: s(fd, 'name', 160),
    event_type: s(fd, 'event_type', 60),
    location: s(fd, 'location', 120) || null,
    year: n(fd, 'year'),
    description: s(fd, 'description', 3000) || null,
    aspect: s(fd, 'aspect', 10) || '4/3',
    image_url: s(fd, 'image_url', 600) || null,
    published: b(fd, 'published'),
    sort: n(fd, 'sort') ?? 0,
  }
  if (!row.name || !row.event_type) fail(path, 'Nama proyek dan jenis event wajib diisi.')
  const supabase = await createClient()
  const { error } = originalId ? await supabase.from('projects').update(row).eq('id', originalId) : await supabase.from('projects').insert({ ...row, scene: { sky: 'day', venue: 'roder', seating: 'round' } })
  if (error) fail(path, error.code === '23505' ? 'ID proyek sudah dipakai.' : error.message)
  const items = [...fd.entries()]
    .filter(([k, v]) => k.startsWith('item_') && String(v).trim())
    .map(([k, v]) => ({ project_id: id, product_id: k.slice(5), qty_label: String(v).trim().slice(0, 40) }))
  await supabase.from('project_items').delete().eq('project_id', id)
  if (items.length) {
    const { error: e2 } = await supabase.from('project_items').insert(items)
    if (e2) fail(path, e2.message)
  }
  refreshSite()
  redirect(`/admin/konten/portofolio/${id}?ok=Proyek+disimpan`)
}

export async function deleteProject(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  await supabase.from('projects').delete().eq('id', id)
  refreshSite()
  redirect('/admin/konten?tab=portofolio')
}

export async function saveJob(originalId: number | null, fd: FormData) {
  await requireAdmin()
  const path = `/admin/konten/lowongan/${originalId ?? 'baru'}`
  const row = {
    title: s(fd, 'title', 160),
    division: s(fd, 'division', 80) || null,
    location: s(fd, 'location', 80) || null,
    job_type: s(fd, 'job_type', 40) || null,
    description: s(fd, 'description', 2000) || null,
    requirements: s(fd, 'requirements', 3000).split('\n').map((x) => x.trim()).filter(Boolean),
    active: b(fd, 'active'),
    sort: n(fd, 'sort') ?? 0,
  }
  if (!row.title) fail(path, 'Judul lowongan wajib diisi.')
  const supabase = await createClient()
  const { data, error } = originalId
    ? await supabase.from('jobs').update(row).eq('id', originalId).select('id').single()
    : await supabase.from('jobs').insert(row).select('id').single()
  if (error) fail(path, error.message)
  refreshSite()
  redirect(`/admin/konten/lowongan/${data!.id}?ok=Lowongan+disimpan`)
}

export async function deleteJob(id: number) {
  await requireAdmin()
  const supabase = await createClient()
  await supabase.from('jobs').delete().eq('id', id)
  refreshSite()
  redirect('/admin/konten?tab=lowongan')
}

// ---------- Pesan masuk ----------
export async function setPartnerStatus(id: number, fd: FormData) {
  await requireAdmin()
  const supabase = await createClient()
  await supabase.from('partner_applications').update({ status: s(fd, 'status', 20) }).eq('id', id)
  revalidatePath('/admin', 'layout')
}

export async function toggleMessage(id: number, handled: boolean) {
  await requireAdmin()
  const supabase = await createClient()
  await supabase.from('contact_messages').update({ handled }).eq('id', id)
  revalidatePath('/admin', 'layout')
}

// ---------- Akun karyawan ----------
export async function createStaff(fd: FormData) {
  await requireAdmin()
  const back = '/admin/karyawan'
  const secret = createSecretClient()
  if (!secret) fail(back, 'SUPABASE_SECRET_KEY belum diisi di .env.local, jadi akun belum bisa dibuat dari website.')
  const email = s(fd, 'email', 160).toLowerCase()
  const password = String(fd.get('password') ?? '')
  const full_name = s(fd, 'full_name', 120)
  if (!email || !full_name || password.length < 8) fail(back, 'Isi nama, email, dan kata sandi minimal 8 karakter.')
  const { data, error } = await secret!.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name } })
  if (error || !data.user) fail(back, error?.message ?? 'Akun gagal dibuat.')
  const role = s(fd, 'role') === 'admin' ? 'admin' : 'karyawan'
  await secret!.from('profiles').upsert({ id: data.user!.id, email, full_name, phone: s(fd, 'phone', 30) || null, role, active: true })
  revalidatePath(back)
  redirect(`${back}?ok=Akun+${encodeURIComponent(email)}+dibuat`)
}

export async function updateStaff(id: string, fd: FormData) {
  const me = await requireAdmin()
  const back = '/admin/karyawan'
  const role = s(fd, 'role') === 'admin' ? 'admin' : 'karyawan'
  const active = b(fd, 'active')
  if (id === me.id && (role !== 'admin' || !active)) fail(back, 'Anda tidak bisa menonaktifkan atau menurunkan peran akun sendiri.')
  const supabase = await createClient()
  const { error } = await supabase.from('profiles').update({ role, active, full_name: s(fd, 'full_name', 120), phone: s(fd, 'phone', 30) || null }).eq('id', id)
  if (error) fail(back, error.message)
  const password = String(fd.get('password') ?? '')
  if (password) {
    const secret = createSecretClient()
    if (!secret) fail(back, 'SUPABASE_SECRET_KEY belum diisi, kata sandi tidak diubah.')
    if (password.length < 8) fail(back, 'Kata sandi baru minimal 8 karakter.')
    const { error: e2 } = await secret!.auth.admin.updateUserById(id, { password })
    if (e2) fail(back, e2.message)
  }
  revalidatePath(back)
  redirect(`${back}?ok=Akun+diperbarui`)
}
