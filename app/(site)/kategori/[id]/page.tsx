import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/site/ProductCard'
import { getCategories, getProducts } from '@/lib/data'
import { SITE, waUrl } from '@/lib/site'

export const revalidate = 60

export async function generateStaticParams() {
  const cats = await getCategories()
  return cats.map((c) => ({ id: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const cats = await getCategories()
  const c = cats.find((x) => x.id === id)
  if (!c) return { title: 'Kategori tidak ditemukan' }
  const title = `Sewa ${c.name} Bandung — Harga & Katalog`
  const description = `Spesialis sewa ${c.name.toLowerCase()} di Kota Bandung & Bandung Raya. ${c.description ?? ''} Siap kirim dan pasang 24 jam.`
  return {
    title,
    description,
    alternates: { canonical: `/kategori/${c.id}` },
    openGraph: { title, description, url: `/kategori/${c.id}` },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [categories, products] = await Promise.all([getCategories(), getProducts()])
  const c = categories.find((x) => x.id === id)
  if (!c) notFound()
  const list = products.filter((p) => p.category_id === c.id)

  return (
    <>
      <div className="ph">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link><span>/</span>
            <Link href="/peralatan">Peralatan</Link><span>/</span>
            <span>{c.name}</span>
          </nav>
          <h1>Sewa {c.name} Bandung</h1>
          <p>{c.description || `Pilihan sewa ${c.name.toLowerCase()} untuk acara di Kota Bandung & Bandung Raya.`}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            <Link className="btn r" href="/permintaan">Minta penawaran sewa</Link>
            <a className="btn o" href="/api/pricelist-pdf" target="_blank" rel="noopener noreferrer">Download Pricelist PDF</a>
            <a className="btn o" href={waUrl(`Halo ${SITE.name}, saya ingin tanya sewa ${c.name}.`)} target="_blank" rel="noopener noreferrer">Tanya WhatsApp</a>
          </div>
        </div>
      </div>

      <section className="band" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Daftar Peralatan {c.name} ({list.length})</h2>
              {c.terms && <p>{c.terms}</p>}
            </div>
            <Link className="link" href="/peralatan">Lihat semua kategori</Link>
          </div>
          {list.length ? (
            <div className="pgrid">
              {list.map((p) => <ProductCard key={p.id} p={p} categoryName={c.name} />)}
            </div>
          ) : (
            <p className="empty-s">Belum ada peralatan di kategori ini.</p>
          )}
        </div>
      </section>
    </>
  )
}
