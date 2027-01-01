'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { art, thumb } from '@/lib/art'
import { rp } from '@/lib/format'
import { SITE, waUrl } from '@/lib/site'
import type { Thumb } from '@/lib/types'
import { Icon } from '../Icon'
import { Logo } from '../Logo'
import { Svg } from '../Svg'
import { useRequest } from './RequestProvider'

export type MenuData = {
  productCount: number
  categories: { id: string; name: string; count: number }[]
  topProducts: { id: string; name: string; category: string; price: number; unit: string; art: string; image_url: string | null }[]
  blogCategories: { name: string; count: number }[]
  latestPosts: { id: string; title: string; category: string; thumb: Thumb | null; image_url: string | null }[]
}

type Panel = 'katalog' | 'panduan' | 'perusahaan' | null

const COMPANY = [
  { href: '/tentang', icon: 'home', title: 'Tentang kami', text: 'Cara kerja tim, dari gudang sampai lokasi acara.' },
  { href: '/kemitraan', icon: 'team', title: 'Kemitraan', text: 'Harga khusus untuk EO, WO, vendor, dan perusahaan.' },
  { href: '/karir', icon: 'truck', title: 'Karir', text: 'Lowongan gudang, kru instalasi, dan teknisi.' },
]
const MOBILE = [
  ['/peralatan', 'Katalog peralatan'],
  ['/blog', 'Panduan'],
  ['/portofolio', 'Portofolio'],
  ['/tentang', 'Tentang kami'],
  ['/kemitraan', 'Kemitraan'],
  ['/karir', 'Karir'],
  ['/kontak', 'Kontak'],
] as const

export function Navbar({ menu }: { menu: MenuData }) {
  const path = usePathname()
  const { items } = useRequest()
  const [panel, setPanel] = useState<Panel>(null)
  const [mobile, setMobile] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const under = (...p: string[]) => p.some((x) => path === x || path.startsWith(x + '/'))

  useEffect(() => {
    setPanel(null)
    setMobile(false)
  }, [path])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPanel(null)
        setMobile(false)
      }
    }
    const click = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setPanel(null)
    }
    document.addEventListener('keydown', key)
    document.addEventListener('mousedown', click)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('mousedown', click)
    }
  }, [])
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobile])

  const trigger = (id: Exclude<Panel, null>, label: string, current: boolean) => (
    <button className={`mi${current ? ' cur' : ''}`} type="button" aria-expanded={panel === id} aria-controls={`mm-${id}`} onClick={() => setPanel(panel === id ? null : id)}>
      {label}
      <Icon name="down" className="chev" />
    </button>
  )

  return (
    <header className="nav" ref={ref}>
      <div className="wrap nav-in" style={{ position: 'relative' }}>
        <Logo />
        <nav className="menu" aria-label="Menu utama">
          {trigger('katalog', 'Katalog', under('/peralatan'))}
          {trigger('panduan', 'Panduan', under('/blog'))}
          <Link className={`mi${under('/portofolio') ? ' cur' : ''}`} href="/portofolio" aria-current={under('/portofolio') ? 'page' : undefined}>Portofolio</Link>
          {trigger('perusahaan', 'Perusahaan', under('/tentang', '/kemitraan', '/karir'))}
          <Link className={`mi${under('/kontak') ? ' cur' : ''}`} href="/kontak" aria-current={under('/kontak') ? 'page' : undefined}>Kontak</Link>
        </nav>
        <Link className="btn r sm book" href="/permintaan">
          <span className="bl">Minta penawaran</span>
          <span className="bs">Penawaran</span>
          <span className="count" data-n={items.length} aria-label={`${items.length} item di permintaan`}>{items.length}</span>
        </Link>
        <button className="burger" type="button" aria-expanded={mobile} aria-controls="mnav" aria-label={mobile ? 'Tutup menu' : 'Buka menu'} onClick={() => setMobile(!mobile)}>
          <Icon name={mobile ? 'close' : 'menu'} />
        </button>

        {panel === 'katalog' && (
          <div className="mega" id="mm-katalog">
            <div className="mega-in katalog">
              <div className="mega-side">
                <h3>Katalog</h3>
                <p>{menu.productCount} jenis peralatan untuk resepsi, acara kantor, dan pameran. Harga per hari, bisa dikirim dan dipasang.</p>
                <span className="label">Kategori</span>
                <ul className="mega-list cols2">
                  {menu.categories.filter((c) => c.count > 0).map((c) => (
                    <li key={c.id}><Link href={`/peralatan?kategori=${c.id}`}>{c.name}<span>{c.count}</span></Link></li>
                  ))}
                </ul>
                <Link className="btn r sm" href="/peralatan">Semua peralatan <Icon name="arrow" /></Link>
              </div>
              <div>
                <span className="label">Paling sering disewa</span>
                <div className="mega-cards">
                  {menu.topProducts.map((p) => (
                    <Link key={p.id} className="mcard" href={`/peralatan/${p.id}`}>
                      <span className="mthumb">{p.image_url ? <img className="ph-img" src={p.image_url} alt="" /> : <Svg html={art(p.art)} />}</span>
                      <span className="label">{p.category}</span>
                      <b>{p.name}</b>
                      <small>{rp(p.price)} / {p.unit} / hari</small>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {panel === 'panduan' && (
          <div className="mega" id="mm-panduan">
            <div className="mega-in">
              <div className="mega-side">
                <h3>Panduan</h3>
                <p>Cara menghitung kebutuhan kursi, tenda, dan listrik, lengkap dengan contoh dan kisaran harga.</p>
                <span className="label">Topik</span>
                <ul className="mega-list">
                  {menu.blogCategories.filter((c) => c.count).map((c) => (
                    <li key={c.name}><Link href="/blog">{c.name}<span>{c.count}</span></Link></li>
                  ))}
                </ul>
                <Link className="btn r sm" href="/blog">Semua panduan <Icon name="arrow" /></Link>
              </div>
              <div>
                <span className="label">Artikel terbaru</span>
                <div className="mega-cards">
                  {menu.latestPosts.map((b) => (
                    <Link key={b.id} className="mcard" href={`/blog/${b.id}`}>
                      <span className="mthumb">{b.image_url ? <img className="ph-img" src={b.image_url} alt="" /> : <Svg html={thumb(b.thumb ?? { v: [['box', 180, 50, 120]] })} />}</span>
                      <span className="label">{b.category}</span>
                      <b>{b.title}</b>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {panel === 'perusahaan' && (
          <div className="mega" id="mm-perusahaan">
            <div className="mega-in small">
              {COMPANY.map((c) => (
                <Link key={c.href} className="mrow" href={c.href}>
                  <Icon name={c.icon} />
                  <span><b>{c.title}</b><small>{c.text}</small></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {mobile && (
        <nav className="mnav" id="mnav" aria-label="Menu">
          <div className="mnav-card">
            {MOBILE.map(([href, label]) => (
              <Link key={href} className="ml" href={href} aria-current={under(href) ? 'page' : undefined}>{label}<Icon name="arrow" /></Link>
            ))}
            <div className="mnav-foot">
              <a className="btn o sm" href={waUrl(`Halo ${SITE.name}, saya ingin konsultasi kebutuhan peralatan event.`)} target="_blank" rel="noopener noreferrer"><Icon name="wa" />{SITE.whatsappDisplay}</a>
              <small>{SITE.hours}</small>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
