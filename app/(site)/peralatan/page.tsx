import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Catalog } from '@/components/site/Catalog'
import { getCategories, getProducts } from '@/lib/data'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Katalog peralatan',
  description: 'Sewa kursi, meja, tenda, panggung, sound system, lighting, LED, tableware, dan genset. Cari, filter, dan susun permintaan sewa.',
}

export default async function CatalogPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  return (
    <Suspense>
      <Catalog products={products} categories={categories} />
    </Suspense>
  )
}
