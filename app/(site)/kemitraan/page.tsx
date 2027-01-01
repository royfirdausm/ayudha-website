import type { Metadata } from 'next'
import { Icon } from '@/components/Icon'
import { PartnerForm } from '@/components/site/PublicForms'
import { PageHead } from '../PageHead'

export const metadata: Metadata = {
  title: 'Kemitraan Vendor & Sewa Alat Pesta Bandung',
  description: 'Program kemitraan sewa alat pesta Bandung untuk EO, WO, vendor dekorasi, catering, production house, dan perusahaan.',
  alternates: { canonical: '/kemitraan' },
}

const TYPES = [
  ['Event Organizer', 'Harga khusus proyek dan prioritas stok di musim ramai.'],
  ['Wedding Organizer', 'Paket peralatan resepsi untuk dimasukkan ke paket WO Anda.'],
  ['Vendor Dekorasi', 'Rangka tenda, panggung, dan backdrop untuk konsep dekorasi.'],
  ['Catering', 'Tableware, chafing dish, dan meja prasmanan dalam satu pengiriman.'],
  ['Production House', 'Truss, lighting, LED, dan genset untuk syuting dan acara.'],
  ['Corporate Partner', 'Kontrak tahunan untuk acara internal dan aktivasi brand.'],
  ['Reseller dan Rental Partner', 'Sewa silang stok saat inventaris Anda penuh.'],
]
const PERKS = [['tag', 'Harga mitra bertingkat sesuai volume pesanan'], ['cal', 'Prioritas jadwal dan stok di tanggal ramai'], ['layers', 'Termin pembayaran untuk mitra tetap'], ['team', 'Satu admin khusus sebagai kontak utama']]

export default function PartnershipPage() {
  return (
    <>
      <PageHead crumb="Kemitraan" title="Kemitraan bisnis">Kerja sama jangka panjang untuk pelaku industri event yang butuh peralatan andal dan jadwal yang pasti.</PageHead>
      <section className="band" style={{ paddingTop: 48 }}><div className="wrap two" style={{ alignItems: 'start' }}>
        <div>
          <h2 style={{ fontSize: 30 }}>Siapa yang bisa bermitra</h2>
          <ul className="plist" style={{ marginTop: 20 }}>{TYPES.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
          <h3 style={{ marginTop: 40 }}>Yang Anda dapatkan</h3>
          <ul className="perks">{PERKS.map(([i, t]) => <li key={t}><Icon name={i} /><span>{t}</span></li>)}</ul>
        </div>
        <PartnerForm />
      </div></section>
    </>
  )
}
