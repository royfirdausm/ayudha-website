import type { Metadata } from 'next'
import { RequestForm } from '@/components/site/RequestForm'
import { getCategories, getProducts } from '@/lib/data'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Permintaan Sewa Alat Pesta & Quotation Bandung',
  description: 'Ajukan permintaan sewa alat pesta dan peralatan event di Kota Bandung & Bandung Raya. Cek ketersediaan dan dapatkan quotation resmi dari Ayudha Event.',
  alternates: { canonical: '/permintaan' },
}

export default async function RequestPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  return <RequestForm products={products} categories={categories} />
}
