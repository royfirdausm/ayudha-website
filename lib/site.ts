/**
 * Data perusahaan. Ubah di sini dan seluruh website ikut berubah.
 * Semua isi di bawah masih contoh.
 */
export const SITE = {
  name: 'Ayudha Event',
  fullName: 'PT Ayudha Wahana Jasa (Ayudha Event)',
  tagline: 'Contractor',
  description:
    'Spesialis sewa alat pesta dan peralatan event Kota Bandung & Bandung Raya. Menyediakan sewa tenda, kursi, meja, panggung, sound system, dan lighting, dikirim dan dipasang tim sendiri 24 jam.',
  whatsapp: '6287786336999', // format internasional tanpa + dan spasi
  whatsappDisplay: '+62 877-8633-6999',
  email: 'ayudhaevent@gmail.com',
  careersEmail: 'ayudhaevent@gmail.com',
  instagram: 'ayudhagroup',
  address: 'Jl. Rancamalang No.31, Margaasih, Kec. Margaasih, Kabupaten Bandung, Jawa Barat 40215',
  mapsQuery: 'PT Ayudha Wahana Jasa (Ayudha Event), Jl. Rancamalang No.31, Margaasih, Kec. Margaasih, Kabupaten Bandung, Jawa Barat 40215',
  hours: 'Buka 24 jam',
  hoursLong:
    'Buka 24 jam. Konsultasi WhatsApp, pengiriman, dan pemasangan mengikuti jadwal acara.',
}

/** Bilah pengumuman di atas navbar. Isi `null` untuk menyembunyikannya. */
export const ANNOUNCEMENT: { text: string; link: string; href: string } | null = {
  text: 'Musim pernikahan dan akhir tahun sudah dekat. Tenda roder dan layar LED sebaiknya dipesan 1 sampai 2 bulan sebelumnya.',
  link: 'Cek ketersediaan',
  href: '/permintaan',
}

export const waUrl = (text: string, number: string = SITE.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`

/** Ubah nomor lokal (0812...) jadi format wa.me (62812...). */
export const toWaNumber = (raw: string) => {
  const d = raw.replace(/\D/g, '')
  return d.startsWith('0') ? '62' + d.slice(1) : d
}
