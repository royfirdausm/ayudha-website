'use server'
import { redirect } from 'next/navigation'
import { hasSupabase } from '@/lib/supabase/env'
import { createClient } from '@/lib/supabase/server'

export type LoginState = { error?: string }

const safeNext = (next: string, role: 'admin' | 'karyawan') => {
  const home = role === 'admin' ? '/admin' : '/karyawan'
  if (next.startsWith('/admin')) return role === 'admin' ? next : home
  if (next.startsWith('/karyawan')) return next
  return home
}

export async function signIn(_: LoginState, fd: FormData): Promise<LoginState> {
  if (!hasSupabase) return { error: 'Website belum tersambung ke Supabase. Isi file .env.local terlebih dahulu (lihat README).' }
  const email = String(fd.get('email') ?? '').trim()
  const password = String(fd.get('password') ?? '')
  if (!email || !password) return { error: 'Isi email dan kata sandi.' }
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error || !data.user) return { error: 'Email atau kata sandi salah.' }
  const { data: prof } = await supabase.from('profiles').select('role, active').eq('id', data.user.id).maybeSingle()
  if (!prof || !prof.active) {
    await supabase.auth.signOut()
    return { error: 'Akun ini belum aktif. Hubungi admin.' }
  }
  redirect(safeNext(String(fd.get('next') ?? ''), prof.role))
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/masuk')
}
