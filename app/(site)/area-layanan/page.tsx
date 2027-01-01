import type { Metadata } from 'next'
import Link from 'next/link'
import { AREAS, EVENT_SERVICES } from '@/lib/areas'
import { SITE, waUrl } from '@/lib/site'
import { PageHead } from '../PageHead'

export const metadata: Metadata = {
  title: 'Area Layanan Sewa Alat Pesta Bandung Raya (Kota Bandung, Kab. Bandung, Cimahi)',
  description:
    'Layanan sewa alat pesta, sewa tenda, sewa kursi, sewa barikade, panggung, sound system, dan lighting untuk seluruh kecamatan dan kelurahan di Kota Bandung, Kabupaten Bandung, Kota Cimahi, dan Bandung Barat.',
  alternates: { canonical: '/area-layanan' },
}

const REGIONS = ['Kota Bandung', 'Kota Cimahi', 'Kabupaten Bandung', 'Bandung Barat'] as const

export default function AreaIndexPage() {
  return (
    <>
      <PageHead crumb="Area Layanan" title="Area Layanan Sewa Alat Pesta Bandung Raya">
        Ayudha Event melayani pengiriman dan instalasi 24 jam untuk sewa tenda, sewa kursi, sewa barikade, panggung, sound system, dan perlengkapan event di seluruh kecamatan dan kelurahan Kota Bandung, Kabupaten Bandung, Kota Cimahi, dan Bandung Barat.
      </PageHead>

      <section className="band" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Layanan Spesialis Alat Event Bandung</h2>
              <p>Pilih jenis perlengkapan yang dibutuhkan atau lihat katalog lengkap kami.</p>
            </div>
            <Link className="link" href="/peralatan">Lihat semua peralatan</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {EVENT_SERVICES.map(([title, desc]) => (
              <Link
                key={title}
                href="/peralatan"
                style={{
                  display: 'block',
                  padding: '18px 20px',
                  border: '1px solid var(--line)',
                  borderRadius: 14,
                  background: '#fff',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <b style={{ display: 'block', color: 'var(--navy)', fontSize: 16 }}>{title}</b>
                <span style={{ display: 'block', marginTop: 6, color: 'var(--mute)', fontSize: 14, lineHeight: 1.5 }}>{desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {REGIONS.map((region, idx) => {
        const list = AREAS.filter((a) => a.region === region)
        return (
          <section key={region} className={`band${idx % 2 === 0 ? ' tint' : ''}`}>
            <div className="wrap">
              <div className="head">
                <div>
                  <h2>Sewa Alat Pesta {region} ({list.length} Kecamatan)</h2>
                  <p>Klik kecamatan untuk melihat daftar kelurahan/desa dan estimasi layanan pengiriman dari gudang Margaasih.</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 14 }}>
                {list.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/area-layanan/${a.slug}`}
                    style={{
                      display: 'block',
                      padding: '16px 18px',
                      border: '1px solid var(--line)',
                      borderRadius: 12,
                      background: '#fff',
                      textDecoration: 'none',
                      color: 'inherit',
                    }}
                  >
                    <b style={{ display: 'block', color: 'var(--navy)', fontSize: 16 }}>Kecamatan {a.name}</b>
                    <span style={{ display: 'block', marginTop: 6, color: 'var(--mute)', fontSize: 13.5, lineHeight: 1.45 }}>
                      {a.subareas.join(', ')}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="band tint">
        <div className="wrap" style={{ textAlign: 'center', maxWidth: 680 }}>
          <h2>Butuh Pengiriman Cepat di Bandung Raya?</h2>
          <p className="muted" style={{ marginTop: 12 }}>
            Gudang {SITE.fullName} berlokasi di {SITE.address} dan melayani pemesanan 24 jam.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
            <Link className="btn r" href="/permintaan">Ajukan permintaan sewa</Link>
            <a className="btn o" href={waUrl('Halo Ayudha Event, saya ingin konsultasi sewa alat pesta di Bandung.')} target="_blank" rel="noopener noreferrer">
              Hubungi WhatsApp {SITE.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
