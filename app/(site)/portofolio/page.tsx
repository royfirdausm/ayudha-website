import type { Metadata } from 'next'
import { PortfolioGrid } from '@/components/site/PortfolioGrid'
import { EVENT_TYPES, getProducts, getProjects } from '@/lib/data'
import { PageHead } from '../PageHead'

export const revalidate = 60
export const metadata: Metadata = { title: 'Portofolio proyek', description: 'Dokumentasi pernikahan, acara perusahaan, pameran, dan acara instansi yang peralatannya kami siapkan.' }

export default async function PortfolioPage() {
  const [projects, products] = await Promise.all([getProjects(), getProducts()])
  const mini = Object.fromEntries(products.map((p) => [p.id, { name: p.name, min: p.min_order }]))
  return (
    <>
      <PageHead crumb="Portofolio" title="Portofolio proyek">Dokumentasi acara yang peralatannya kami siapkan. Pilih proyek untuk melihat deskripsi pekerjaan dan daftar peralatan yang digunakan.</PageHead>
      <div className="wrap band" style={{ paddingTop: 40 }}>
        <PortfolioGrid projects={projects} types={EVENT_TYPES} products={mini} />
      </div>
    </>
  )
}
