import Link from 'next/link'
import { SITE, waUrl } from '@/lib/site'
import type { Category } from '@/lib/types'
import { Icon } from '../Icon'
import { Logo } from '../Logo'
import { CtaBand } from './CtaBand'
import { VisitorCounter } from './VisitorCounter'

export function Footer({ categories }: { categories: Category[] }) {
  const wa = waUrl(`Halo ${SITE.name}, saya ingin konsultasi kebutuhan peralatan event.`)
  return (
    <footer className="site-foot">
      <CtaBand>
        <div className="cta-card">
          <svg viewBox="0 0 800 300" aria-hidden="true">
            <path d="M0 210C140 150 260 140 400 180S640 250 800 170V300H0Z" fill="rgba(255,255,255,.05)" />
            <path d="M0 250C180 200 330 205 470 240S690 290 800 250V300H0Z" fill="rgba(255,255,255,.06)" />
            <path d="M120 300V200M120 200L240 150L360 200V300" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1.5" />
            <path d="M360 200H560V300M240 150L440 150L560 200" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1.5" />
          </svg>
          <div>
            <h2>Siap Menyelenggarakan Event Berikutnya?</h2>
            <p>Konsultasikan kebutuhan peralatan event Anda bersama tim kami. Kami siap membantu menyediakan solusi terbaik untuk acara Anda.</p>
          </div>
          <div className="cta-b">
            <Link className="btn w" href="/kontak">Hubungi Kami</Link>
            <a className="btn o" href={wa} target="_blank" rel="noopener noreferrer" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}>
              <Icon name="wa" />Konsultasi via WhatsApp
            </a>
          </div>
        </div>
      </CtaBand>
      <div className="wrap foot">
        <div>
          <Logo />
          <p className="desc">{SITE.description}</p>
        </div>
        <div>
          <h4>Jelajahi</h4>
          <ul>
            {[['/peralatan', 'Katalog'], ['/area-layanan', 'Area layanan Bandung'], ['/blog', 'Panduan'], ['/portofolio', 'Portofolio'], ['/permintaan', 'Minta penawaran'], ['/tentang', 'Tentang kami'], ['/kemitraan', 'Kemitraan'], ['/karir', 'Karir'], ['/kontak', 'Kontak']].map(([h, l]) => (
              <li key={h}><Link href={h}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Kategori</h4>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0 16px' }}>
            {categories.slice(0, 12).map((c) => (
              <li key={c.id}><Link href={`/peralatan?kategori=${c.id}`}>{c.name}</Link></li>
            ))}
            <li style={{ gridColumn: '1 / -1' }}><Link href="/peralatan">Semua kategori →</Link></li>
          </ul>
        </div>
        <div>
          <h4>Kontak</h4>
          <ul>
            <li>{SITE.address}</li>
            <li>{SITE.email}</li>
            <li><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.whatsappDisplay}</a></li>
            <li><a href={`https://www.instagram.com/${SITE.instagram}`} target="_blank" rel="noopener noreferrer">Instagram @{SITE.instagram}</a></li>
            <li>{SITE.hours}</li>
          </ul>
        </div>
      </div>
      <div className="wrap copy">
        <span>© {new Date().getFullYear()} {SITE.fullName}</span>
        <VisitorCounter />
      </div>
    </footer>
  )
}
