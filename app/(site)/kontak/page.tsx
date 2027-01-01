import type { Metadata } from 'next'
import { Icon } from '@/components/Icon'
import { ContactForm } from '@/components/site/PublicForms'
import { SITE, waUrl } from '@/lib/site'
import { PageHead } from '../PageHead'

export const metadata: Metadata = { title: 'Kontak', description: 'Alamat kantor dan gudang, WhatsApp, email, Instagram, dan jam operasional.' }

export default function ContactPage() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`
  return (
    <>
      <PageHead crumb="Kontak" title="Kontak">Tanya harga, cek jadwal, atau kunjungi gudang kami untuk melihat langsung peralatan.</PageHead>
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
        </div>
        <ContactForm />
      </div>
    </>
  )
}
