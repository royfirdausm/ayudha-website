'use client'
import { useFormStatus } from 'react-dom'

/** Tombol kirim yang menampilkan status saat server action berjalan. */
export function Submit({ children, className = 'btn r', pendingText = 'Menyimpan…' }: { children: React.ReactNode; className?: string; pendingText?: string }) {
  const { pending } = useFormStatus()
  return <button className={className} type="submit" disabled={pending}>{pending ? pendingText : children}</button>
}

/** Tombol untuk tindakan yang tidak bisa dibatalkan: meminta konfirmasi dulu. */
export function ConfirmSubmit({ children, message, className = 'btn o sm' }: { children: React.ReactNode; message: string; className?: string }) {
  const { pending } = useFormStatus()
  return (
    <button className={className} type="submit" disabled={pending} onClick={(e) => { if (!window.confirm(message)) e.preventDefault() }}>
      {pending ? 'Memproses…' : children}
    </button>
  )
}
