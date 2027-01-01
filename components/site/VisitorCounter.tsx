'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { hasSupabase } from '@/lib/supabase/env'

const KEY = 'ayudha_visited'

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    if (!hasSupabase) return
    let active = true
    const supabase = createClient()

    async function run() {
      try {
        const visited = sessionStorage.getItem(KEY)
        if (!visited) {
          const { data, error } = await supabase.rpc('increment_visitor')
          if (!error && data !== null && active) {
            sessionStorage.setItem(KEY, '1')
            setCount(Number(data))
            return
          }
        }
        const { data } = await supabase
          .from('site_settings')
          .select('value')
          .eq('key', 'visitor_count')
          .maybeSingle<{ value: string | null }>()
        if (active && data?.value) setCount(Number(data.value) || 0)
      } catch {
        // abaikan jika gagal memuat penghitung
      }
    }

    run()
    return () => {
      active = false
    }
  }, [])

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
      Bandung, Jawa Barat{count !== null && count > 0 ? ` • ${count.toLocaleString('id-ID')} kunjungan` : ''}
    </span>
  )
}
