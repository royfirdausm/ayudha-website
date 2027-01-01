'use client'
import { useEffect, useState } from 'react'
import { rp } from '@/lib/format'
import type { Product } from '@/lib/types'
import { Icon } from '../Icon'
import { PlanButton } from './PlanButton'
import { VenuePlan, type PlanVariant } from './VenuePlan'

export type HeroSlide = {
  id: PlanVariant
  tab: string
  title: string
  badge: string
  stats: [string, string][]
  items: [string, number, string][]
}

const SLIDES: HeroSlide[] = [
  {
    id: 'wedding',
    tab: 'Resepsi Taman',
    title: 'Resepsi taman',
    badge: '± 200 tamu',
    stats: [
      ['Tenda', '20 × 30 m'],
      ['Meja bundar', '24'],
    ],
    items: [
      ['roder', 600, 'Tenda roder'],
      ['round', 24, 'Meja round'],
      ['tiffany', 200, 'Kursi Tiffany'],
      ['panggung', 24, 'Panggung'],
      ['karpet', 60, 'Karpet'],
      ['buffet', 2, 'Meja prasmanan'],
      ['sound', 1, 'Sound system'],
    ],
  },
  {
    id: 'concert',
    tab: 'Konser & Festival',
    title: 'Konser musik',
    badge: '± 1.500 penonton',
    stats: [
      ['Panggung', '12 × 8 m'],
      ['LED Screen', '32 m²'],
    ],
    items: [
      ['panggung', 96, 'Panggung'],
      ['truss', 60, 'Truss rigging'],
      ['led', 32, 'LED Screen'],
      ['sound', 2, 'Sound system'],
      ['lighting', 3, 'Lighting'],
      ['genset', 3, 'Genset 20 kVA'],
      ['rope', 20, 'Rope barrier'],
    ],
  },
  {
    id: 'gala',
    tab: 'Gala Dinner',
    title: 'Gala dinner',
    badge: '± 300 tamu',
    stats: [
      ['LED Screen', '6 × 4 m'],
      ['Meja bundar', '38'],
    ],
    items: [
      ['led', 24, 'LED Screen'],
      ['truss', 30, 'Truss rigging'],
      ['lighting', 2, 'Lighting'],
      ['sound', 1, 'Sound system'],
      ['round', 38, 'Meja round'],
      ['tiffany', 300, 'Kursi Tiffany'],
      ['panggung', 32, 'Panggung'],
    ],
  },
  {
    id: 'bazaar',
    tab: 'Pameran & Bazar',
    title: 'Pameran UMKM',
    badge: '± 40 booth',
    stats: [
      ['Tenda bazar', '40 unit'],
      ['Karpet jalur', '200 m²'],
    ],
    items: [
      ['bazar', 40, 'Tenda bazar'],
      ['square', 40, 'Meja kotak'],
      ['futura', 80, 'Kursi Futura'],
      ['karpet', 200, 'Karpet'],
      ['genset', 1, 'Genset 20 kVA'],
      ['ht', 10, 'HT panitia'],
    ],
  },
]

export function HeroStage({ products }: { products: Product[] }) {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 6000)
    return () => clearInterval(timer)
  }, [paused])

  const slide = SLIDES[idx]
  const rows = slide.items
    .map(([id, qty, label]) => ({ p: products.find((x) => x.id === id), qty, label }))
    .filter((r) => r.p)
  const total = rows.reduce((t, r) => t + r.p!.price * r.qty, 0)

  return (
    <div
      className="wrap hero-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="plan-tabs" role="tablist" aria-label="Pilih konsep denah acara">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={`plan-tab${i === idx ? ' active' : ''}`}
            onClick={() => {
              setIdx(i)
              setPaused(true)
            }}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div className="canvas">
        <VenuePlan variant={slide.id} />
        <span className="plan-chip"><i />Ketersediaan dicek per tanggal acara</span>
        <div className="plan-nav">
          <button
            type="button"
            aria-label="Denah sebelumnya"
            onClick={() => {
              setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)
              setPaused(true)
            }}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Denah berikutnya"
            onClick={() => {
              setIdx((i) => (i + 1) % SLIDES.length)
              setPaused(true)
            }}
          >
            ›
          </button>
        </div>
      </div>

      {rows.length > 0 && (
        <aside className="plan-card" aria-label={`Contoh daftar peralatan untuk ${slide.title}`}>
          <div className="pc-top">
            <b><Icon name="plan" />{slide.title}</b>
            <span className="label">{slide.badge}</span>
          </div>
          <div className="pc-stats">
            {slide.stats.map(([k, v]) => (
              <div key={k}><small>{k}</small><b>{v}</b></div>
            ))}
          </div>
          <span className="label" style={{ display: 'block', marginTop: 12 }}>Peralatan di denah ini</span>
          <ul className="pc-lines">
            {rows.map((r) => (
              <li key={r.p!.id}>
                <span>{r.label}</span>
                <span>{r.qty} {r.p!.unit}</span>
                <span>{rp(r.p!.price * r.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="pc-total"><span>Estimasi per hari</span><span>{rp(total)}</span></div>
          <PlanButton items={rows.map((r) => ({ id: r.p!.id, qty: r.qty, min: r.p!.min_order }))} />
        </aside>
      )}
    </div>
  )
}
