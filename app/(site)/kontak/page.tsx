import type { Metadata } from 'next'
import { Icon } from '@/components/Icon'
import { ContactForm } from '@/components/site/PublicForms'
import { SITE, waUrl } from '@/lib/site'
import { PageHead } from '../PageHead'

export const metadata: Metadata = {
  title: 'Kontak Sewa Alat Pesta Bandung (24 Jam)',
  description: 'Alamat gudang spesialis sewa alat pesta Bandung di Jl. Rancamalang No.31 Margaasih, WhatsApp +62 877-8633-6999, buka 24 jam.',
  alternates: { canonical: '/kontak' },
}

export default function ContactPage() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`
  return (
    <>
      <PageHead crumb="Kontak" title="Kontak Sewa Alat Pesta Bandung">Tanya harga sewa alat pesta Bandung, cek jadwal ketersediaan, atau kunjungi gudang kami di Margaasih, Bandung.</PageHead>
      <div className="wrap cgrid2">
        <div>
          <ul className="cinfo">
            <li><Icon name="pin" /><div><b>Alamat kantor dan gudang</b><span>{SITE.address}</span></div></li>
            <li><Icon name="wa" /><div><b>WhatsApp</b><a href={waUrl(`Halo ${SITE.name}, saya ingin bertanya.`)} target="_blank" rel="noopener noreferrer">{SITE.whatsappDisplay}</a></div></li>
            <li><Icon name="mail" /><div><b>Email</b><span>{SITE.email}</span></div></li>
            <li><Icon name="ig" /><div><b>Instagram</b><a href={`https://www.instagram.com/${SITE.instagram}`} target="_blank" rel="noopener noreferrer">@{SITE.instagram}</a></div></li>
            <li><Icon name="clock" /><div><b>Jam operasional</b><span>{SITE.hoursLong}</span></div></li>
          </ul>
          <div className="map">
            <iframe
              title={`Peta lokasi ${SITE.fullName}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="320"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p style={{ marginTop: 14 }}><a className="link" href={maps} target="_blank" rel="noopener noreferrer">Buka di Google Maps</a></p>

          <div
            style={{
              marginTop: 24,
              padding: '20px 22px',
              border: '1px solid var(--line)',
              borderRadius: 16,
              background: '#fff',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <span style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--mute)' }}>
                  Google Review
                </span>
                <h2 style={{ fontSize: 19, margin: '4px 0 0', color: 'var(--navy)' }}>{SITE.fullName}</h2>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--navy)', lineHeight: 1 }}>
                  4,4 <span style={{ color: '#F59E0B', fontSize: 20 }}>★★★★☆</span>
                </div>
                <span style={{ fontSize: 13, color: 'var(--mute)' }}>150 ulasan Google</span>
              </div>
            </div>
            <p style={{ marginTop: 12, fontSize: 14.5, color: 'var(--ink2)', lineHeight: 1.55 }}>
              Lihat testimoni dan pengalaman pelanggan sewa alat pesta, tenda, kursi, panggung, dan sound system bersama Ayudha Event di Bandung Raya.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
              <a className="btn n sm" href={maps} target="_blank" rel="noopener noreferrer">
                Lihat semua ulasan di Google Maps
              </a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </>
  )
}
