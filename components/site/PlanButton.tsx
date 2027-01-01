'use client'
import { useRouter } from 'next/navigation'
import { useRequest } from './RequestProvider'

/** Masukkan daftar peralatan dari contoh denah ke permintaan sewa. */
export function PlanButton({ items }: { items: { id: string; qty: number; min: number }[] }) {
  const { add, toast } = useRequest()
  const router = useRouter()
  return (
    <button className="btn r sm full" type="button" onClick={() => {
      items.forEach((i) => add(i.id, i.qty, i.min))
      toast(`${items.length} jenis peralatan dari denah ini ditambahkan.`)
      router.push('/permintaan')
    }}>
      Minta penawaran serupa
    </button>
  )
}
