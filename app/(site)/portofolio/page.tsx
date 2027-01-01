import type { Metadata } from 'next'
import { PortfolioGrid } from '@/components/site/PortfolioGrid'
import { EVENT_TYPES, getProducts, getProjects } from '@/lib/data'
import { PageHead } from '../PageHead'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Portofolio Sewa Alat Pesta & Event Bandung',
  description: 'Dokumentasi sewa peralatan event untuk pernikahan, acara perusahaan, konser, pameran, dan acara instansi di Kota Bandung & Bandung Raya.',
  alternates: { canonical: '/portofolio' },
}

export default async function PortfolioPage() {
  const [projects, products] = await Promise.all([getProjects(), getProducts()])
  const mini = Object.fromEntries(products.map((p) => [p.id, { name: p.name, min: p.min_order }]))
  return (
    <>
      <PageHead crumb="Portofolio" title="Portofolio Sewa &amp; Event">Dokumentasi acara pernikahan, konser, pameran, dan corporate event di Bandung &amp; sekitarnya bersama spesialis sewa alat pesta Ayudha Event.</PageHead>
      <div className="wrap band" style={{ paddingTop: 40 }}>
        <PortfolioGrid projects={projects} types={EVENT_TYPES} products={mini} />
      </div>
    </>
  )
}
