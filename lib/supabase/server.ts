import 'server-only'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'
import { createClient as createPlainClient } from '@supabase/supabase-js'
import { SUPABASE_KEY, SUPABASE_URL } from './env'

/** Klien dengan sesi login pengguna (dipakai di /admin, /karyawan, dan server action). Hak akses diatur RLS. */
export async function createClient() {
  const cookieStore = await cookies()
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch {
          // Dipanggil dari Server Component: cookie diperbarui oleh proxy.ts, jadi aman diabaikan.
        }
      },
    },
  })
}

/** Klien tanpa cookie untuk halaman publik, supaya halaman bisa di-cache (ISR). Hanya membaca data yang diizinkan RLS untuk publik. */
export function createPublicClient() {
  return createPlainClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

/** Klien dengan secret key. HANYA untuk aksi admin di server (membuat akun karyawan). Melewati RLS. */
export function createSecretClient() {
  const secret = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!secret) return null
  return createPlainClient(SUPABASE_URL, secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
