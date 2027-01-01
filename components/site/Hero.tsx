import Link from 'next/link'
import type { Product } from '@/lib/types'
import { HeroStage } from './HeroStage'
import { Landscape } from './Landscape'

export function Hero({ products }: { products: Product[] }) {
  return (
    <section className="hero">
      <div className="land"><Landscape /></div>
      <div className="wrap hero-copy">
        <h1>Sewa Alat Pesta &amp; Peralatan Event Kota Bandung</h1>
        <div>
          <p>Menyediakan perlengkapan pesta, tenda, kursi, panggung, sound system, dan lighting untuk pernikahan, acara perusahaan, dan instansi di Bandung Raya.</p>
          <div className="hero-cta">
            <Link className="btn r" href="/peralatan">Lihat katalog peralatan</Link>
            <Link className="btn o" href="/permintaan" style={{ background: 'rgba(255,255,255,.94)', color: '#141B26' }}>Konsultasi &amp; booking</Link>
          </div>
        </div>
      </div>
      <HeroStage products={products} />
    </section>
  )
}
