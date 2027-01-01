'use client'
import { useState } from 'react'
import { art } from '@/lib/art'
import type { Product } from '@/lib/types'
import { Svg } from '../Svg'
import { useRequest } from './RequestProvider'

const VIEWS = ['Depan', 'Sisi lain', 'Detail', 'Penataan']
const view = (key: string, m: number) => {
  const a = art(key).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
  if (m === 1) return `<svg viewBox="0 0 240 180"><g transform="translate(240 0) scale(-1 1)">${a}</g></svg>`
  if (m === 2) return `<svg viewBox="62 34 116 87">${a}</svg>`
  if (m === 3) return `<svg viewBox="0 0 240 180"><g transform="translate(-8 52) scale(.5)">${a}</g><g transform="translate(128 52) scale(.5)">${a}</g><g transform="translate(54 66) scale(.55)">${a}</g></svg>`
  return `<svg viewBox="0 0 240 180">${a}</svg>`
}

/** Galeri: foto asli jika ada, jika belum memakai ilustrasi dari beberapa sudut. */
export function Gallery({ p }: { p: Product }) {
  const [m, setM] = useState(0)
  const key = p.art || p.id
  if (p.image_url) {
    return <div className="gal-main"><img className="ph-img" src={p.image_url} alt={p.name} /></div>
  }
  return (
    <div>
      <div className="gal-main" role="img" aria-label={`Ilustrasi ${p.name}, tampak ${VIEWS[m].toLowerCase()}`}><Svg html={view(key, m)} /></div>
      <div className="thumbs">
        {VIEWS.map((v, i) => (
          <button key={v} type="button" aria-pressed={i === m} onClick={() => setM(i)}>
            <Svg html={view(key, i)} /><span>{v}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function ProductBuy({ p }: { p: Product }) {
  const { add, toast } = useRequest()
  const [qty, setQty] = useState(p.min_order)
  const clamp = (n: number) => Math.max(p.min_order, Math.floor(n) || p.min_order)
  return (
    <div className="buy">
      <div className="qty">
        <button type="button" aria-label="Kurangi jumlah" onClick={() => setQty(clamp(qty - 1))}>−</button>
        <input type="number" min={p.min_order} value={qty} inputMode="numeric" aria-label={`Jumlah ${p.unit}`} onChange={(e) => setQty(Number(e.target.value))} onBlur={() => setQty(clamp(qty))} />
        <button type="button" aria-label="Tambah jumlah" onClick={() => setQty(clamp(qty + 1))}>+</button>
      </div>
      <span className="muted" style={{ fontSize: 15 }}>{p.unit}</span>
      <button className="btn r" type="button" onClick={() => { const n = add(p.id, clamp(qty), p.min_order); toast(`${p.name} (${n} ${p.unit}) ditambahkan ke permintaan sewa.`, true) }}>
        Tambah ke Permintaan Sewa
      </button>
    </div>
  )
}
