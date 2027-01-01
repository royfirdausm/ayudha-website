import type { Metadata } from 'next'
import { Svg } from '@/components/Svg'
import { sceneSvg } from '@/lib/art'
import { SITE } from '@/lib/site'
import { PageHead } from '../PageHead'

export const metadata: Metadata = {
  title: 'Tentang Spesialis Sewa Alat Pesta Bandung',
  description: 'Ayudha Event adalah spesialis sewa alat pesta dan peralatan event terpercaya di Kota Bandung, Kabupaten Bandung, dan Cimahi. Buka 24 jam.',
  alternates: { canonical: '/tentang' },
}

const STEPS = [
  ['Survei dan denah', 'Kami bantu menghitung kebutuhan dan menyusun tata letak.'],
  ['Persiapan di gudang', 'Setiap barang dicuci, dicek, dan diberi label sesuai pesanan.'],
  ['Pengiriman', 'Armada kami mengantar sesuai jadwal yang disepakati.'],
  ['Instalasi dan gladi', 'Kru memasang tenda, panggung, dan sistem teknis, lalu mengecek bersama Anda.'],
  ['Pembongkaran', 'Peralatan dibongkar dan diangkut kembali setelah acara.'],
]
const TRAITS = [
  ['Profesional', 'Komunikasi jelas dan jadwal yang ditepati.'],
  ['Modern', 'Peralatan terkini dan pemesanan yang mudah dilacak.'],
  ['Terpercaya', 'Penawaran tertulis tanpa biaya tersembunyi.'],
  ['Premium', 'Peralatan bersih dan tampil rapi di setiap acara.'],
  ['Terorganisir', 'Setiap pesanan punya daftar barang dan penanggung jawab.'],
  ['Andal', 'Kru siaga dari pemasangan sampai pembongkaran.'],
]
const SERVE = ['Individu dan keluarga', 'Event Organizer', 'Wedding Organizer', 'Perusahaan dan instansi', 'Komunitas dan organisasi', 'Sekolah dan universitas', 'Vendor event dan production house']

export default function AboutPage() {
  return (
    <>
      <PageHead crumb="Tentang Kami" title={`Tentang ${SITE.name}`}>Spesialis sewa alat pesta dan peralatan event Kota Bandung &amp; Bandung Raya untuk individu, EO, WO, perusahaan, dan instansi.</PageHead>
      <section className="band"><div className="wrap two">
        <div>
          <h2>Dari gudang ke lokasi acara</h2>
          <p style={{ marginTop: 20 }}>Kami memulai dari penyewaan kursi dan tenda untuk acara di sekitar rumah. Seiring banyaknya permintaan dari event organizer dan perusahaan, inventaris kami berkembang menjadi peralatan produksi lengkap: panggung, sound system, lighting, hingga layar LED.</p>
          <p>Setiap pesanan ditangani dengan alur yang sama. Barang dicek di gudang, dikirim sesuai jadwal, dipasang oleh kru kami, lalu dibongkar setelah acara selesai.</p>
        </div>
        <div className="panel-art"><Svg html={sceneSvg({ sky: 'day', venue: 'roder', stage: { led: true, truss: true }, seating: 'round', trees: 'both', seed: 40 })} /></div>
      </div></section>
      <section className="band tint"><div className="wrap">
        <div className="head"><div><h2>Cara kami bekerja</h2><p>Lima tahap yang sama untuk setiap pesanan, dari pesta rumah sampai acara berskala besar.</p></div></div>
        <ol className="flow" style={{ ['--n' as string]: 5 }}>
          {STEPS.map(([t, d], i) => <li key={t} className={i === STEPS.length - 1 ? 'end' : undefined}><b>{t}</b><span>{d}</span></li>)}
        </ol>
      </div></section>
      <section className="band"><div className="wrap">
        <div className="head"><div><h2>Yang kami pegang</h2></div></div>
        <div className="traits">{TRAITS.map(([t, d]) => <div key={t}><b>{t}</b><p>{d}</p></div>)}</div>
        <h3 style={{ margin: '48px 0 16px' }}>Kami melayani</h3>
        <ul className="serve">{SERVE.map((s) => <li key={s}>{s}</li>)}</ul>
      </div></section>
    </>
  )
}
