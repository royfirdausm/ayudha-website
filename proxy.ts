import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from '@/lib/supabase/env'

/**
 * Berjalan sebelum halaman /admin, /karyawan, dan /masuk.
 * 1. Memperbarui sesi login Supabase (cookie).
 * 2. Mengarahkan pengunjung yang belum login ke /masuk.
 * Pengecekan peran (admin atau karyawan) dilakukan lagi di layout masing-masing dan oleh RLS di database.
 */
export async function proxy(request: NextRequest) {
  if (!hasSupabase) return NextResponse.next()

  let response = NextResponse.next({ request })
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
        Object.entries(headers ?? {}).forEach(([k, v]) => response.headers.set(k, v))
      },
    },
  })

  const { data } = await supabase.auth.getClaims()
  const loggedIn = Boolean(data?.claims)
  const path = request.nextUrl.pathname

  if (!loggedIn && (path.startsWith('/admin') || path.startsWith('/karyawan'))) {
    const url = request.nextUrl.clone()
    url.pathname = '/masuk'
    url.search = `?next=${encodeURIComponent(path)}`
    return NextResponse.redirect(url)
  }
  return response
}

export const config = {
  matcher: ['/admin/:path*', '/karyawan/:path*', '/masuk'],
}
