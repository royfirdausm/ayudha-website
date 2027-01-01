'use client'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="wrap" style={{ padding: '96px 0', maxWidth: 640 }}>
      <h1>Halaman gagal dimuat</h1>
      <p className="muted" style={{ margin: '16px 0 24px' }}>{error.message || 'Terjadi kesalahan di server.'} Jika baru memasang website, pastikan schema.sql sudah dijalankan di Supabase.</p>
      <button className="btn r" type="button" onClick={reset}>Coba lagi</button>
    </main>
  )
}
