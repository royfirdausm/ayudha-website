import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/site/ProductCard'
import { AREAS, EVENT_SERVICES, getArea } from '@/lib/areas'
import { getCategories, getProducts } from '@/lib/data'
import { SITE, waUrl } from '@/lib/site'

export const revalidate = 60

export async function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const area = getArea((await params).slug)
  if (!area) return { title: 'Area tidak ditemukan' }
  const title = `Sewa Alat Pesta ${area.name}, ${area.region} — Tenda, Kursi & Barikade`
  const description = `Spesialis sewa alat pesta di Kecamatan ${area.name}, ${area.region} (${area.subareas.join(', ')}). Sewa tenda roder, sarnafil, kursi Tiffany, Futura, barikade, panggung, sound system & AC 24 jam.`
  return {
    title,
    description,
    alternates: { canonical: `/area-layanan/${area.slug}` },
    openGraph: { title, description },
  }
}

const FEATURED_IDS = ['tiffany', 'futura', 'roder', 'sarnafil', 'panggung', 'sound', 'rope', 'genset']

export default async function AreaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const area = getArea((await params).slug)
  if (!area) notFound()

  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]))
  const featured = FEATURED_IDS.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined)
  const nearby = AREAS.filter((a) => a.region === area.region && a.slug !== area.slug).slice(0, 8)

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Sewa Alat Pesta & Peralatan Event ${area.name}, ${area.region}`,
    serviceType: 'Sewa Alat Pesta, Sewa Tenda, Sewa Kursi, Sewa Barikade, Sound System & Panggung',
    provider: {
      '@type': 'LocalBusiness',
      name: SITE.fullName,
      telephone: '+62-877-8633-6999',
    },
    areaServed: [
      `${area.name}, ${area.region}`,
      ...area.subareas.map((s) => `${s}, ${area.name}, ${area.region}`),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <div className="ph">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link><span>/</span>
            <Link href="/area-layanan">Area Layanan</Link><span>/</span>
            <span>{area.name}</span>
          </nav>
          <h1>Sewa Alat Pesta {area.name}, {area.region}</h1>
          <p>
            {SITE.fullName} melayani sewa tenda, sewa kursi, sewa barikade, panggung, sound system, lighting, AC portable, dan genset untuk acara pernikahan, perusahaan, kampus, maupun warga di Kecamatan {area.name} dan sekitarnya.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            <Link className="btn r" href="/permintaan">Minta penawaran sewa</Link>
            <a
              className="btn o"
              href={waUrl(`Halo Ayudha Event, saya ingin sewa alat pesta untuk area ${area.name}, ${area.region}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tanya via WhatsApp
            </a>
          </div>
        </div>
      </div>

      <section className="band" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <h2>Kelurahan / Desa yang Dilayani di Kecamatan {area.name}</h2>
          <p className="muted" style={{ marginTop: 8 }}>
            Tim pengiriman dan instalasi kami menjangkau seluruh kelurahan/desa berikut di {area.name}, {area.region} dengan layanan 24 jam:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            {area.subareas.map((sub) => (
              <span
                key={sub}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: '#fff',
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                Sewa Alat Pesta {sub}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Peralatan Event Terlaris untuk Area {area.name}</h2>
              <p>Semua harga sewa per hari dan dicek ketersediaannya sesuai tanggal acara Anda.</p>
            </div>
            <Link className="link" href="/peralatan">Lihat semua 36 peralatan</Link>
          </div>
          <div className="pgrid">
            {featured.map((p) => (
              <ProductCard key={p.id} p={p} categoryName={catName[p.category_id] ?? ''} />
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Jenis Layanan di {area.name}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14, marginTop: 18 }}>
            {EVENT_SERVICES.map(([t, d]) => (
              <div key={t} style={{ padding: '16px 18px', border: '1px solid var(--line)', borderRadius: 12, background: '#fff' }}>
                <b style={{ color: 'var(--navy)' }}>{t}</b>
                <p className="muted" style={{ marginTop: 6, fontSize: 14 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {nearby.length > 0 && (
        <section className="band tint">
          <div className="wrap">
            <h2>Area Layanan Lainnya di {area.region}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
              {nearby.map((n) => (
                <Link key={n.slug} className="btn o sm" href={`/area-layanan/${n.slug}`}>
                  Kec. {n.name}
                </Link>
              ))}
              <Link className="btn n sm" href="/area-layanan">Semua Kecamatan Bandung Raya</Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
