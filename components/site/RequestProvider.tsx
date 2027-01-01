'use client'
import Link from 'next/link'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

export type ReqItem = { id: string; qty: number }
type Toast = { msg: string; link?: boolean } | null
type Ctx = {
  items: ReqItem[]
  ready: boolean
  add: (id: string, qty: number, min: number) => number
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  toast: (msg: string, link?: boolean) => void
}

const RequestCtx = createContext<Ctx | null>(null)
const KEY = 'rangka-req'

export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ReqItem[]>([])
  const [ready, setReady] = useState(false)
  const [t, setT] = useState<Toast>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
      if (Array.isArray(raw)) setItems(raw.filter((r) => r && typeof r.id === 'string' && r.qty > 0))
    } catch {}
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {}
  }, [items, ready])

  const add = useCallback((id: string, qty: number, min: number) => {
    const q = Math.max(min, Math.floor(qty) || min)
    setItems((prev) => (prev.some((x) => x.id === id) ? prev.map((x) => (x.id === id ? { ...x, qty: x.qty + q } : x)) : [...prev, { id, qty: q }]))
    return q
  }, [])
  const setQty = useCallback((id: string, qty: number) => setItems((prev) => prev.map((x) => (x.id === id ? { ...x, qty } : x))), [])
  const remove = useCallback((id: string) => setItems((prev) => prev.filter((x) => x.id !== id)), [])
  const clear = useCallback(() => setItems([]), [])
  const toast = useCallback((msg: string, link?: boolean) => {
    setT({ msg, link })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setT(null), 4200)
  }, [])

  const value = useMemo(() => ({ items, ready, add, setQty, remove, clear, toast }), [items, ready, add, setQty, remove, clear, toast])
  return (
    <RequestCtx.Provider value={value}>
      {children}
      <div className="toast" role="status" aria-live="polite" hidden={!t}>
        {t && <span>{t.msg}</span>}
        {t?.link && <Link href="/permintaan">Lihat permintaan</Link>}
      </div>
    </RequestCtx.Provider>
  )
}

export function useRequest() {
  const c = useContext(RequestCtx)
  if (!c) throw new Error('useRequest harus dipakai di dalam RequestProvider')
  return c
}
