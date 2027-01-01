import { adminDb } from '@/lib/auth'
import Link from 'next/link'
import { fmtDate } from '@/lib/format'
import type { Job, Post, Project } from '@/lib/types'

const TABS = [['blog', 'Blog'], ['portofolio', 'Portofolio'], ['lowongan', 'Lowongan karir']] as const

export default async function ContentPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab ?? 'blog'
  const supabase = await adminDb()
  const chip = { display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }
  let body: React.ReactNode = null
  let add = ''
  if (tab === 'portofolio') {
    add = '/admin/konten/portofolio/baru'
    const { data } = await supabase.from('projects').select('*').order('sort')
    const list = (data ?? []) as Project[]
    body = (
      <table className="tbl"><thead><tr><th>Proyek</th><th>Jenis</th><th>Lokasi</th><th>Foto</th><th>Tampil</th></tr></thead><tbody>
        {list.map((j) => <tr key={j.id}><td><Link href={`/admin/konten/portofolio/${j.id}`}>{j.name}</Link><small>Urutan {j.sort}</small></td><td>{j.event_type}</td><td>{j.location}, {j.year}</td><td>{j.image_url ? 'Foto asli' : 'Ilustrasi'}</td><td>{j.published ? 'Ya' : <span className="badge batal">Draf</span>}</td></tr>)}
      </tbody></table>
    )
  } else if (tab === 'lowongan') {
    add = '/admin/konten/lowongan/baru'
    const { data } = await supabase.from('jobs').select('*').order('sort')
    const list = (data ?? []) as Job[]
    body = (
      <table className="tbl"><thead><tr><th>Posisi</th><th>Divisi</th><th>Lokasi</th><th>Tampil</th></tr></thead><tbody>
        {list.map((j) => <tr key={j.id}><td><Link href={`/admin/konten/lowongan/${j.id}`}>{j.title}</Link><small>{j.job_type}</small></td><td>{j.division}</td><td>{j.location}</td><td>{j.active ? 'Ya' : <span className="badge batal">Ditutup</span>}</td></tr>)}
      </tbody></table>
    )
  } else {
    add = '/admin/konten/blog/baru'
    const { data } = await supabase.from('posts').select('*').order('published_at', { ascending: false })
    const list = (data ?? []) as Post[]
    body = (
      <table className="tbl"><thead><tr><th>Judul</th><th>Kategori</th><th>Tanggal</th><th>Tampil</th></tr></thead><tbody>
        {list.map((b) => <tr key={b.id}><td><Link href={`/admin/konten/blog/${b.id}`}>{b.title}</Link><small>/blog/{b.id}</small></td><td>{b.category}</td><td>{fmtDate(b.published_at)}</td><td>{b.published ? 'Ya' : <span className="badge batal">Draf</span>}</td></tr>)}
      </tbody></table>
    )
  }
  return (
    <>
      <div className="adm-head"><div><h1>Konten website</h1><p>Artikel blog, dokumentasi portofolio, dan lowongan karir. Perubahan tampil di website dalam 1 menit.</p></div><Link className="btn r" href={add}>Tambah {TABS.find((t) => t[0] === tab)?.[1].toLowerCase() ?? 'artikel'}</Link></div>
      <div className="chips">{TABS.map(([k, l]) => <Link key={k} className="chip" href={`/admin/konten?tab=${k}`} aria-pressed={tab === k} style={chip}>{l}</Link>)}</div>
      <div className="card"><div className="tw">{body}</div></div>
    </>
  )
}
