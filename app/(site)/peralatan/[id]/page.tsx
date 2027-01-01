import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon } from '@/components/Icon'
import { ProductCard } from '@/components/site/ProductCard'
import { Gallery, ProductBuy } from '@/components/site/ProductBuy'
import { GENERAL_TERMS, getCategories, getProduct, getProducts } from '@/lib/data'
import { rp, STOCK_LABEL } from '@/lib/format'
import { SITE, waUrl } from '@/lib/site'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = await getProduct((await params).id)
  if (!p) return { title: 'Peralatan tidak ditemukan' }
  const title = `Sewa ${p.name} Bandung`
  const description = `Sewa ${p.name} di Kota Bandung & Bandung Raya. ${p.description ?? ''} Harga sewa ${rp(p.price)} per ${p.unit} per hari.`
  return {
    title,
    description,
    alternates: { canonical: `/peralatan/${p.id}` },
    openGraph: {
      title,
      description,
      ...(p.image_url ? { images: [{ url: p.image_url, alt: p.name }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(p.image_url ? { images: [p.image_url] } : {}),
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [p, products, categories] = await Promise.all([getProduct(id), getProducts(), getCategories()])
  if (!p) notFound()
  const c = categories.find((x) => x.id === p.category_id)
  const catName = Object.fromEntries(categories.map((x) => [x.id, x.name]))
  const byPop = (a: { popularity: number }, b: { popularity: number }) => b.popularity - a.popularity
  const rel = [...products.filter((x) => x.category_id === p.category_id && x.id !== p.id).sort(byPop), ...products.filter((x) => x.category_id !== p.category_id).sort(byPop)].slice(0, 4)
  const terms = [c?.terms, ...GENERAL_TERMS].filter((t): t is string => Boolean(t))
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Sewa ${p.name}`,
    description: p.description ?? `${p.name} untuk acara di Kota Bandung dan sekitarnya.`,
    sku: p.code,
    category: c?.name,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      price: p.price,
      availability: p.status === 'out' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    },
  }

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <nav className="crumb" aria-label="Breadcrumb" style={{ paddingTop: 28 }}>
        <Link href="/">Beranda</Link><span>/</span><Link href="/peralatan">Peralatan</Link><span>/</span>
        {c && <><Link href={`/peralatan?kategori=${c.id}`}>{c.name}</Link><span>/</span></>}<span>{p.name}</span>
      </nav>
      <div className="pd">
        <Gallery p={p} />
        <div className="pi">
          {c && <Link className="link" href={`/peralatan?kategori=${c.id}`} style={{ fontSize: 15 }}>{c.name}</Link>}
          <h1 style={{ marginTop: 10 }}>{p.name}</h1>
          <div className="pmeta"><span>Kode {p.code}</span><span className={`st ${p.status}`}>{STOCK_LABEL[p.status]}</span></div>
          <div className="bigprice">{rp(p.price)} <small>/ {p.unit} / hari</small></div>
          <p className="minord">Minimum order {p.min_order} {p.unit}</p>
          <p className="desc">{p.description}</p>
          <ProductBuy p={p} />
          <p style={{ marginTop: 14 }}><a className="link" href={waUrl(`Halo ${SITE.name}, saya ingin bertanya tentang ${p.name} (${p.code}).`)} target="_blank" rel="noopener noreferrer">Tanya lewat WhatsApp</a></p>
          <div className="note"><Icon name="info" /><span>{p.status === 'out' ? 'Stok untuk minggu ini sudah penuh dipesan. Anda tetap bisa mengirim permintaan untuk tanggal lain. ' : ''}Ketersediaan final dicek admin sesuai tanggal acara Anda, lalu dikirim bersama quotation.</span></div>
        </div>
      </div>
      <div className="specs">
        <div>
          <h2>Spesifikasi</h2>
          <table className="sp"><tbody>
            {[['Kode barang', p.code], ['Kategori', c?.name], ['Dimensi', p.dimensions], ['Material', p.material], ['Keterangan', p.note], ['Harga sewa', `${rp(p.price)} / ${p.unit} / hari`], ['Minimum order', `${p.min_order} ${p.unit}`], ['Ketersediaan', STOCK_LABEL[p.status]]]
              .filter(([, v]) => v)
              .map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
          </tbody></table>
        </div>
        <div>
          <h2>Ketentuan penyewaan</h2>
          <ul className="terms">{terms.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
      <div className="rel">
        <h2>Peralatan terkait</h2>
        <div className="pgrid">{rel.map((x) => <ProductCard key={x.id} p={x} categoryName={catName[x.category_id] ?? ''} />)}</div>
      </div>
    </div>
  )
}
