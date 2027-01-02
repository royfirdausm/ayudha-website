import Link from 'next/link'
import { Hero } from '@/components/site/Hero'
import { PortfolioGrid } from '@/components/site/PortfolioGrid'
import { ProductCard } from '@/components/site/ProductCard'
import { Icon } from '@/components/Icon'
import { Svg } from '@/components/Svg'
import { vig } from '@/lib/art'
import { EVENT_TYPES, getCategories, getProducts, getProjects } from '@/lib/data'
import { SITE } from '@/lib/site'

export const revalidate = 60
export const metadata = {
  alternates: { canonical: '/' },
}

const FEATURED = ['tiffany', 'round', 'roder', 'sound', 'panggung', 'chafing', 'led', 'genset']
const FLOW = [
  ['Pilih peralatan', 'Dari katalog atau langsung di formulir permintaan.'],
  ['Isi jumlah', 'Sesuai perkiraan tamu. Minimum order tertera di tiap barang.'],
  ['Pilih tanggal', 'Tanggal pemakaian, termasuk hari pemasangan.'],
  ['Lokasi acara', 'Alamat lengkap untuk menghitung pengiriman.'],
  ['Data kontak', 'Nama dan nomor WhatsApp yang aktif.'],
  ['Kirim permintaan', 'Ringkasan pesanan diteruskan ke admin.'],
  ['Konfirmasi admin', 'Ketersediaan dicek, lalu quotation resmi dikirim.'],
]
const WHY = [
  ['grid', 'Inventaris lengkap', 'Berbagai pilihan peralatan untuk kebutuhan event, cukup satu pesanan.'],
  ['shield', 'Kualitas terjamin', 'Peralatan bersih, terawat, dan siap digunakan.'],
  ['tag', 'Harga kompetitif', 'Penawaran harga transparan dan fleksibel sesuai jumlah dan durasi.'],
  ['truck', 'Pengiriman profesional', 'Mendukung proses pengiriman dan instalasi dengan armada sendiri.'],
  ['team', 'Tim berpengalaman', 'Didukung tim operasional dan teknisi yang profesional.'],
  ['layers', 'Solusi terintegrasi', 'Mendukung kebutuhan event dari perencanaan hingga pembongkaran.'],
]
const CLIENTS: [string, React.CSSProperties, string?][] = [
  ['arunika', { fontWeight: 800, letterSpacing: '-.04em' }, 'wedding organizer'],
  ['MATRA', { fontWeight: 600, letterSpacing: '.12em' }, 'event organizer'],
  ['Bentang Expo', { fontWeight: 800 }],
  ['Svarna', { fontWeight: 500, fontStyle: 'italic' }, 'catering'],
  ['sagara.prod', { fontWeight: 700, letterSpacing: '-.02em' }],
  ['SAKA GROUP', { fontWeight: 800, letterSpacing: '.06em' }],
  ['Lentera', { fontWeight: 600 }, 'komunitas kreatif'],
  ['Nirmala Institute', { fontWeight: 700 }],
]

const FAQS: [string, string][] = [
  [
    'Berapa harga sewa alat pesta di Ayudha Event Bandung?',
    'Harga sewa bervariasi tergantung jenis peralatan, mulai dari Rp10.000/unit untuk Kursi Susun, Rp50.000/unit untuk Kursi Tiffany, Rp75.000/m² untuk Tenda Roders, hingga paket Sound System, Panggung Rigging, dan Genset. Daftar harga lengkap dapat dilihat dan diunduh dalam format PDF di halaman Katalog Peralatan (/peralatan).',
  ],
  [
    'Apakah Ayudha Event melayani pengiriman ke seluruh Kota Bandung, Kab. Bandung, dan Cimahi?',
    'Ya. Gudang kami berlokasi di Jl. Rancamalang No.31, Margaasih, Kab. Bandung, dan melayani pengiriman serta pemasangan ke seluruh 30 kecamatan Kota Bandung, 31 kecamatan Kabupaten Bandung, Kota Cimahi, hingga Lembang dan Padalarang.',
  ],
  [
    'Apakah harga sewa tenda dan panggung sudah termasuk pemasangan?',
    'Ya, tim instalasi kami langsung mengantar, memasang, dan membongkar kembali peralatan sesuai jadwal acara Anda. Akses lokasi dan titik pemasangan akan dikonfirmasi terlebih dahulu oleh admin.',
  ],
  [
    'Bagaimana cara cek stok dan booking peralatan di Ayudha Event?',
    'Pilih peralatan melalui halaman Katalog (/peralatan) atau langsung ajukan lewat halaman Permintaan Sewa (/permintaan) dengan mengisi tanggal dan lokasi acara. Admin kami akan mengecek ketersediaan stok pada tanggal tersebut dan mengirimkan quotation resmi lewat WhatsApp.',
  ],
  [
    'Apakah layanan Ayudha Event tersedia untuk kebutuhan mendadak atau 24 jam?',
    'Ya, layanan konsultasi WhatsApp (+62 877-8633-6999), pengiriman, dan dukungan operasional kami tersedia 24 jam mengikuti jadwal acara Anda.',
  ],
]

const FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default async function HomePage() {
  const [categories, products, projects] = await Promise.all([getCategories(), getProducts(), getProjects()])
  const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]))
  const featured = FEATURED.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined)
  const shown = featured.length >= 4 ? featured : [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 8)
  const mini = Object.fromEntries(products.map((p) => [p.id, { name: p.name, min: p.min_order }]))

  return (
    <>
      <Hero products={products} />
      <div className="wrap facts">
        <div className="fact"><Icon name="grid" /><div><b>Pilihan peralatan lengkap</b><p>{products.length} jenis peralatan, dari kursi tamu sampai genset.</p></div></div>
        <div className="fact"><Icon name="shield" /><div><b>Kualitas terjamin</b><p>Dicuci dan dicek di gudang sebelum setiap pengiriman.</p></div></div>
        <div className="fact"><Icon name="truck" /><div><b>Pengiriman dan instalasi</b><p>Kru kami mengantar, memasang, dan membongkar.</p></div></div>
        <div className="fact"><Icon name="cal" /><div><b>Untuk berbagai kebutuhan event</b><p>Pesta rumah, pernikahan, kantor, sampai acara instansi.</p></div></div>
      </div>

      <section className="band" aria-labelledby="h-kat">
        <div className="wrap">
          <div className="head"><div><h2 id="h-kat">Kategori peralatan</h2><p>Berbagai kelompok peralatan yang bisa digabung dalam satu permintaan sewa.</p></div><Link className="link" href="/peralatan">Buka katalog lengkap</Link></div>
          <div className="cats">
            {categories.filter((c) => products.some((p) => p.category_id === c.id)).map((c) => {
              const catProducts = products.filter((p) => p.category_id === c.id)
              const photo = catProducts.find((p) => p.image_url)?.image_url
              return (
              <article className="cat" key={c.id}>
                <div className="art">{photo ? <img className="ph-img" src={photo} alt={c.name} width={400} height={300} loading="lazy" /> : <Svg html={vig(c.art ?? [])} />}</div>
                <div className="cat-b">
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                  <p className="items">{catProducts.map((p) => p.name).join(', ')}</p>
                  <Link className="btn o sm" href={`/kategori/${c.id}`}>Lihat {c.name}</Link>
                </div>
              </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="band tint" aria-labelledby="h-feat">
        <div className="wrap">
          <div className="head"><div><h2 id="h-feat">Peralatan unggulan</h2><p>Yang paling sering dipesan untuk resepsi dan acara perusahaan. Harga per hari, belum termasuk pengiriman.</p></div><Link className="link" href="/peralatan">Lihat semua peralatan</Link></div>
          <div className="pgrid">{shown.map((p) => <ProductCard key={p.id} p={p} categoryName={catName[p.category_id] ?? ''} />)}</div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-flow">
        <div className="wrap">
          <div className="head"><div><h2 id="h-flow">Cara memesan</h2><p>Kirim daftar kebutuhan sekaligus. Booking baru terkonfirmasi setelah admin mengecek ketersediaan dan Anda menyetujui quotation.</p></div><Link className="btn n" href="/permintaan">Mulai permintaan sewa</Link></div>
          <ol className="flow">
            {FLOW.map(([t, d], i) => <li key={t} className={i === FLOW.length - 1 ? 'end' : undefined}><b>{t}</b><span>{d}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="band tint" aria-labelledby="h-why">
        <div className="wrap why">
          <div>
            <h2 id="h-why">Mengapa memilih {SITE.name}</h2>
            <p className="muted" style={{ marginTop: 16, maxWidth: '40ch' }}>Kami mengurus peralatan dari gudang sampai lokasi acara, supaya Anda dan tim bisa fokus pada tamu.</p>
            <p style={{ marginTop: 24 }}><Link className="link" href="/tentang">Lihat cara kerja kami</Link></p>
          </div>
          <div className="why-list">
            {WHY.map(([i, t, d]) => <div className="wi" key={t}><Icon name={i} /><div><b>{t}</b><p>{d}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-pf">
        <div className="wrap">
          <div className="head"><div><h2 id="h-pf">Portofolio proyek</h2><p>Sebagian acara yang peralatannya kami siapkan, dari resepsi taman sampai festival musik.</p></div><Link className="link" href="/portofolio">Lihat semua proyek</Link></div>
          <PortfolioGrid projects={projects} types={EVENT_TYPES} products={mini} limit={6} />
        </div>
      </section>

      <section className="band tint" aria-labelledby="h-cl">
        <div className="wrap">
          <div className="head"><div><h2 id="h-cl">Klien dan mitra</h2><p>Perusahaan, instansi, EO, WO, dan brand yang bekerja sama dengan kami.</p></div></div>
          <div className="clients">
            {CLIENTS.map(([n, s, sub]) => <div className="cl" key={n}><span><b style={s}>{n}</b>{sub && <small>{sub}</small>}</span></div>)}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-area">
        <div className="wrap">
          <div className="head">
            <div>
              <h2 id="h-area">Area Layanan Sewa Alat Pesta Bandung Raya</h2>
              <p>Melayani sewa tenda, sewa kursi, sewa barikade Bandung, panggung, sound system, dan lighting di seluruh kecamatan dan kelurahan Kota Bandung, Kabupaten Bandung, Kota Cimahi, dan Bandung Barat.</p>
            </div>
            <Link className="link" href="/area-layanan">Lihat semua kecamatan</Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {[
              ['margaasih', 'Margaasih'],
              ['coblong', 'Coblong / Dago'],
              ['buahbatu', 'Buahbatu'],
              ['sukajadi', 'Sukajadi / Pasteur'],
              ['antapani', 'Antapani'],
              ['arcamanik', 'Arcamanik'],
              ['gedebage', 'Gedebage'],
              ['sumur-bandung', 'Sumur Bandung / Braga'],
              ['cimahi-tengah', 'Cimahi Tengah'],
              ['cimahi-selatan', 'Cimahi Selatan'],
              ['soreang', 'Soreang'],
              ['bojongsoang', 'Bojongsoang'],
              ['lembang', 'Lembang'],
              ['padalarang', 'Padalarang'],
            ].map(([slug, label]) => (
              <Link key={slug} className="btn o sm" href={`/area-layanan/${slug}`}>
                Sewa Alat Pesta {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint" aria-labelledby="h-faq">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }} />
        <div className="wrap">
          <div className="head">
            <div>
              <h2 id="h-faq">Pertanyaan yang sering diajukan</h2>
              <p>Informasi sewa alat pesta, pengiriman Bandung Raya, dan pemesanan di Ayudha Event.</p>
            </div>
            <Link className="link" href="/kontak">Tanya admin langsung</Link>
          </div>
          <div className="jobs">
            {FAQS.map(([q, a], i) => (
              <details className="job" key={q} open={i === 0}>
                <summary>
                  <span className="jt">{q}</span>
                  <Icon name="down" className="chev" />
                </summary>
                <div className="jb"><p>{a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
