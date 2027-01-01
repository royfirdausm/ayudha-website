import 'server-only'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import { hasSupabase } from './supabase/env'
import { createClient } from './supabase/server'
import type { Profile } from './types'

/** Profil pengguna yang sedang login, atau null. */
export const getProfile = cache(async (): Promise<Profile | null> => {
  if (!hasSupabase) return null
  const supabase = await createClient()
  const { data: claims } = await supabase.auth.getClaims()
  const uid = claims?.claims?.sub
  if (!uid) return null
  const { data } = await supabase.from('profiles').select('*').eq('id', uid).maybeSingle()
  return (data as Profile) ?? null
})

/** Untuk halaman dan aksi admin. Karyawan diarahkan ke portalnya. */
export async function requireAdmin() {
  if (!hasSupabase) redirect('/masuk?next=/admin')
  const profile = await getProfile()
  if (!profile || !profile.active) redirect('/masuk?next=/admin')
  if (profile.role !== 'admin') redirect('/karyawan')
  return profile
}

/** Untuk halaman dan aksi karyawan. Admin juga boleh masuk. */
export async function requireStaff() {
  if (!hasSupabase) redirect('/masuk?next=/karyawan')
  const profile = await getProfile()
  if (!profile || !profile.active) redirect('/masuk?next=/karyawan')
  return profile
}

/**
 * Klien database untuk halaman admin. Layout dan halaman di Next.js dirender bersamaan,
 * jadi setiap halaman memeriksa sendiri bahwa penggunanya admin sebelum membaca data.
 */
export async function adminDb() {
  await requireAdmin()
  return createClient()
}

/** Klien database untuk halaman karyawan, beserta profil pengguna. */
export async function staffDb() {
  const me = await requireStaff()
  return { me, supabase: await createClient() }
}
