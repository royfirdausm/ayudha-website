import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { requireAdmin } from '@/lib/auth'
import { hasSupabase } from '@/lib/supabase/env'

export const metadata: Metadata = { title: 'Panel Admin', robots: { index: false, follow: false } }

export default async function AdminRoot({ children }: { children: React.ReactNode }) {
  if (!hasSupabase) redirect('/masuk?next=/admin')
  await requireAdmin()
  return children
}
