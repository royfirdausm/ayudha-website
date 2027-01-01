import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BlogCard, PostImage } from '@/components/site/BlogCard'
import { getPost, getPosts, getProducts } from '@/lib/data'
import { fmtDate } from '@/lib/format'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = await getPost((await params).slug)
  if (!b) return { title: 'Artikel tidak ditemukan' }
  const desc = b.excerpt ?? `Panduan ${b.category} dari Ayudha Event Bandung.`
  return {
    title: b.title,
    description: desc,
    alternates: { canonical: `/blog/${b.id}` },
    openGraph: {
      title: b.title,
      description: desc,
      type: 'article',
      publishedTime: b.published_at,
      ...(b.image_url ? { images: [{ url: b.image_url, alt: b.title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: b.title,
      description: desc,
      ...(b.image_url ? { images: [b.image_url] } : {}),
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [b, posts, products] = await Promise.all([getPost(slug), getPosts(), getProducts()])
  if (!b) notFound()
  const rel = b.related.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined)
  const more = posts.filter((x) => x.id !== b.id).slice(0, 3)
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: b.title,
    description: b.excerpt ?? undefined,
    datePublished: b.published_at,
  }
  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <article className="article">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Beranda</Link><span>/</span><Link href="/blog">Panduan</Link></nav>
        <div className="bm" style={{ marginTop: 0 }}><b>{b.category}</b><span>{fmtDate(b.published_at)}</span><span>{b.read_minutes} menit baca</span></div>
        <h1>{b.title}</h1>
        <div className="art"><PostImage b={b} /></div>
        <div className="body">{b.body.split(/\n\s*\n/).map((t, i) => <p key={i}>{t}</p>)}</div>
        {rel.length > 0 && (
          <div className="aside">
            <h2>Peralatan yang dibahas</h2>
            <ul>{rel.map((p) => <li key={p.id}><Link href={`/peralatan/${p.id}`}>{p.name}</Link></li>)}</ul>
            <Link className="btn r sm" href="/permintaan">Buat permintaan sewa</Link>
          </div>
        )}
      </article>
      <div className="rel">
        <h2>Panduan lainnya</h2>
        <div className="bgrid">{more.map((x) => <BlogCard key={x.id} b={x} />)}</div>
      </div>
    </div>
  )
}
