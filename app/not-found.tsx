import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap" style={{ padding: '96px 0', textAlign: 'center' }}>
      <h1>Halaman tidak ditemukan</h1>
      <p className="muted" style={{ margin: '16px auto 28px', maxWidth: '46ch' }}>Alamat yang Anda buka tidak ada atau sudah dipindahkan. Cek kembali alamatnya, atau buka katalog peralatan.</p>
      <div className="row-actions" style={{ justifyContent: 'center' }}><Link className="btn r" href="/peralatan">Buka katalog</Link><Link className="btn o" href="/">Ke beranda</Link></div>
    </main>
  )
}
