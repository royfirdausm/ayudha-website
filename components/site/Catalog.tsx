'use client'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { rp, STOCK_LABEL } from '@/lib/format'
import type { Category, Product, StockStatus } from '@/lib/types'
import { Icon } from '../Icon'
import { ProductCard } from './ProductCard'

const PER = 200
const PRICES: [string, string, (p: Product) => boolean][] = [
  ['all', 'Semua harga', () => true],
  ['lt50', 'Di bawah Rp50.000', (p) => p.price < 50000],
  ['mid', 'Rp50.000 sampai Rp500.000', (p) => p.price >= 50000 && p.price <= 500000],
  ['gt', 'Di atas Rp500.000', (p) => p.price > 500000],
]
const SORTS: Record<string, (a: Product, b: Product) => number> = {
  pop: (a, b) => b.popularity - a.popularity,
  asc: (a, b) => a.price - b.price,
  desc: (a, b) => b.price - a.price,
  az: (a, b) => a.name.localeCompare(b.name, 'id'),
}

export function Catalog({
  products,
  categories,
  pricelist,
}: {
  products: Product[]
  categories: Category[]
  pricelist?: { url: string; label: string } | null
}) {
  const params = useSearchParams()
  const router = useRouter()
  const urlCat = params.get('kategori')
  const [q, setQ] = useState(params.get('q') ?? '')
  const [cats, setCats] = useState<Set<string>>(() => new Set(urlCat ? [urlCat] : []))
  const [avail, setAvail] = useState<Set<StockStatus>>(new Set())
  const [price, setPrice] = useState('all')
  const [sort, setSort] = useState('pop')
  const [page, setPage] = useState(1)
  const [showF, setShowF] = useState(false)
  const toolbar = useRef<HTMLDivElement>(null)
  const catName = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.name])), [categories])

  // tautan kategori di footer/beranda saat sudah berada di halaman katalog
  useEffect(() => {
    if (urlCat) {
      setCats(new Set([urlCat]))
      setPage(1)
    }
  }, [urlCat])

  const list = useMemo(() => {
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean)
    const pf = PRICES.find((x) => x[0] === price)![2]
    return products
      .filter((p) => {
        const hay = `${p.name} ${catName[p.category_id] ?? ''} ${p.code} ${p.description ?? ''}`.toLowerCase()
        return toks.every((t) => hay.includes(t)) && (!cats.size || cats.has(p.category_id)) && (!avail.size || avail.has(p.status)) && pf(p)
      })
      .sort(SORTS[sort])
  }, [products, q, cats, avail, price, sort, catName])

  const pages = Math.max(1, Math.ceil(list.length / PER))
  const cur = Math.min(page, pages)
  const slice = list.slice((cur - 1) * PER, cur * PER)
  const nf = cats.size + avail.size + (price !== 'all' ? 1 : 0) + (q ? 1 : 0)

  const toggle = <T,>(set: Set<T>, v: T, on: boolean) => {
    const n = new Set(set)
    if (on) n.add(v)
    else n.delete(v)
    return n
  }
  const reset = () => {
    setQ('')
    setCats(new Set())
    setAvail(new Set())
    setPrice('all')
    setPage(1)
    if (urlCat) router.replace('/peralatan', { scroll: false })
  }
  const go = (n: number) => {
    setPage(n)
    toolbar.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <div className="ph"><div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Beranda</Link><span>/</span><span>Peralatan</span></nav>
        <h1>Katalog Sewa Peralatan Event Bandung</h1>
        <p>Spesialis sewa alat pesta Kota Bandung &amp; Bandung Raya. Cari, bandingkan harga sewa per hari, lalu tambahkan ke permintaan penawaran.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 22 }}>
          <label className="search" style={{ marginTop: 0, flex: '1 1 320px' }}>
            <Icon name="search" />
            <span className="sr">Cari peralatan</span>
            <input type="search" value={q} placeholder="Cari kursi, tenda, sound system…" autoComplete="off" onChange={(e) => { setQ(e.target.value); setPage(1) }} />
          </label>
          <a className="btn r" href={pricelist?.url || '/api/pricelist-pdf'} target="_blank" rel="noopener noreferrer">
            <Icon name="plan" />
            {pricelist?.label || 'Download Pricelist PDF'}
          </a>
          <a className="btn o" href="#daftar-harga">
            Daftar Harga
          </a>
        </div>
      </div></div>
      <div className="wrap cat-layout">
        <aside className={`filters${showF ? ' open' : ''}`} id="filters" aria-label="Filter katalog">
          <fieldset>
            <legend>Kategori</legend>
            <div>
              {categories.map((c) => (
                <label className="ck" key={c.id}>
                  <input type="checkbox" checked={cats.has(c.id)} onChange={(e) => { setCats(toggle(cats, c.id, e.target.checked)); setPage(1) }} />
                  {c.name}<small>{products.filter((p) => p.category_id === c.id).length}</small>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Harga sewa per hari</legend>
            <div>
              {PRICES.map(([k, l]) => (
                <label className="ck" key={k}>
                  <input type="radio" name="fp" checked={price === k} onChange={() => { setPrice(k); setPage(1) }} />{l}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Ketersediaan</legend>
            <div>
              {(Object.keys(STOCK_LABEL) as StockStatus[]).map((k) => (
                <label className="ck" key={k}>
                  <input type="checkbox" checked={avail.has(k)} onChange={(e) => { setAvail(toggle(avail, k, e.target.checked)); setPage(1) }} />
                  <span className={`st ${k}`}>{STOCK_LABEL[k]}</span><small>{products.filter((p) => p.status === k).length}</small>
                </label>
              ))}
            </div>
          </fieldset>
          <button className="btn o sm" type="button" onClick={reset}>Hapus semua filter</button>
        </aside>
        <div>
          <div className="toolbar" ref={toolbar}>
            <p className="count2" aria-live="polite">{list.length} peralatan{nf ? ' sesuai filter' : ''}</p>
            <button className="btn o sm ftog" type="button" aria-expanded={showF} aria-controls="filters" onClick={() => setShowF(!showF)}>
              <Icon name="filter" />{nf ? `Filter (${nf})` : 'Filter'}
            </button>
            <label className="sortl">Urutkan
              <select className="sel" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1) }}>
                <option value="pop">Terpopuler</option><option value="asc">Harga terendah</option><option value="desc">Harga tertinggi</option><option value="az">Nama A–Z</option>
              </select>
            </label>
          </div>
          <div className="cgrid">
            {slice.length ? slice.map((p) => <ProductCard key={p.id} p={p} categoryName={catName[p.category_id] ?? ''} />) : (
              <div className="empty"><b>Tidak ada peralatan yang cocok</b><p>Coba kata lain atau hapus sebagian filter.</p><button className="btn o sm" type="button" onClick={reset}>Hapus semua filter</button></div>
            )}
          </div>
          {pages > 1 && (
            <nav className="pager" aria-label="Halaman katalog">
              <button type="button" disabled={cur === 1} aria-label="Halaman sebelumnya" onClick={() => go(cur - 1)}>‹</button>
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} type="button" aria-current={i + 1 === cur ? 'page' : undefined} aria-label={`Halaman ${i + 1}`} onClick={() => go(i + 1)}>{i + 1}</button>
              ))}
              <button type="button" disabled={cur === pages} aria-label="Halaman berikutnya" onClick={() => go(cur + 1)}>›</button>
            </nav>
          )}
        </div>
      </div>

      <section id="daftar-harga" className="band tint" aria-labelledby="h-pricelist">
        <div className="wrap">
          <div className="head">
            <div>
              <h2 id="h-pricelist">Daftar Harga Sewa Resmi</h2>
              <p>Harga referensi dalam Rupiah per hari. Otomatis mengikuti pembaruan harga dari panel admin.</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a className="btn r sm" href={pricelist?.url || '/api/pricelist-pdf'} target="_blank" rel="noopener noreferrer">
                <Icon name="plan" />
                {pricelist?.label || 'Download PDF Daftar Harga'}
              </a>
              <Link className="btn o sm" href="/permintaan">Minta penawaran</Link>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {categories
              .map((c, idx) => ({
                ...c,
                num: /^\d+$/.test(c.code) ? c.code.padStart(2, '0') : String(idx + 1).padStart(2, '0'),
                items: products.filter((p) => p.category_id === c.id),
              }))
              .filter((g) => g.items.length > 0)
              .map((g) => (
                <div
                  key={g.id}
                  style={{
                    background: '#fff',
                    border: '1px solid var(--line)',
                    borderRadius: 14,
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, paddingBottom: 10, borderBottom: '2px solid var(--navy)', marginBottom: 8 }}>
                    <span style={{ color: 'var(--red)', fontWeight: 800, fontSize: 16 }}>{g.num}</span>
                    <h3 style={{ margin: 0, fontSize: 18, color: 'var(--navy)' }}>{g.name}</h3>
                  </div>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {g.items.map((item) => (
                      <li
                        key={item.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 12,
                          padding: '8px 0',
                          borderBottom: '1px solid var(--line)',
                          fontSize: 14.5,
                        }}
                      >
                        <Link href={`/peralatan/${item.id}`} style={{ color: 'var(--ink)', textDecoration: 'none', fontWeight: 500 }}>
                          {item.name}
                        </Link>
                        <span style={{ fontWeight: 700, color: 'var(--navy)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                          {rp(item.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  )
}
