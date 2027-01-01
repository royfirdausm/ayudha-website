'use client'
import { useRouter } from 'next/navigation'
import { useRequest } from './RequestProvider'

/** "Sewa Sekarang": masukkan jumlah minimum ke permintaan sewa lalu buka halaman permintaan. */
export function RentButton({ id, name, min, unit }: { id: string; name: string; min: number; unit: string }) {
  const { add, toast } = useRequest()
  const router = useRouter()
  return (
    <button
      className="btn r sm"
      type="button"
      onClick={() => {
        const n = add(id, min, min)
        toast(`${name} (${n} ${unit}) ditambahkan ke permintaan sewa.`)
        router.push('/permintaan')
      }}
    >
      Sewa Sekarang
    </button>
  )
}
