import type { MetadataRoute } from 'next'
import { AREAS } from '@/lib/areas'
import { getCategories, getPosts, getProducts } from '@/lib/data'

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ayudhaevent.com').replace(/\/$/, '')

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts, categories] = await Promise.all([getProducts(), getPosts(), getCategories()])
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/peralatan`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/area-layanan`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/permintaan`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/portofolio`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/tentang`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/kontak`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/kemitraan`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/karir`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ]

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE_URL}/peralatan/${p.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const postRoutes: MetadataRoute.Sitemap = posts.map((b) => ({
    url: `${BASE_URL}/blog/${b.id}`,
    lastModified: b.published_at ? new Date(b.published_at) : now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const areaRoutes: MetadataRoute.Sitemap = AREAS.map((a) => ({
    url: `${BASE_URL}/area-layanan/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${BASE_URL}/kategori/${c.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }))

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...postRoutes, ...areaRoutes]
}
