import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Catalog } from '@/components/site/Catalog'
import { getCategories, getPricelistPdf, getProducts } from '@/lib/data'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Katalog Sewa Alat Pesta & Peralatan Event Bandung',
  description:
    'Spesialis sewa alat pesta Bandung: sewa kursi Tiffany & Futura, meja, tenda roder & sarnafil, panggung, sound system, lighting, LED screen, tableware, dan genset di Kota Bandung & Bandung Raya.',
  alternates: { canonical: '/peralatan' },
}

export default async function CatalogPage() {
  const [products, categories, pricelist] = await Promise.all([
    getProducts(),
    getCategories(),
    getPricelistPdf(),
  ])
  return (
    <Suspense>
      <Catalog products={products} categories={categories} pricelist={pricelist} />
    </Suspense>
  )
}
