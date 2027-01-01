import type { Metadata } from 'next'
import { RequestForm } from '@/components/site/RequestForm'
import { getCategories, getProducts } from '@/lib/data'

export const revalidate = 60
export const metadata: Metadata = { title: 'Permintaan sewa dan quotation', robots: { index: false } }

export default async function RequestPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  return <RequestForm products={products} categories={categories} />
}
