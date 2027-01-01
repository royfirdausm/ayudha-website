/** Pesan berhasil/gagal setelah aksi admin (dibawa lewat ?ok= atau ?err=). */
export function Flash({ ok, err }: { ok?: string; err?: string }) {
  if (err) return <p className="notice err" role="alert" style={{ marginBottom: 20 }}>{err}</p>
  if (ok) return <p className="notice ok" role="status" style={{ marginBottom: 20 }}>{ok}</p>
  return null
}
