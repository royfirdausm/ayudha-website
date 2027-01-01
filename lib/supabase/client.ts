'use client'
import { createBrowserClient } from '@supabase/ssr'
import { SUPABASE_KEY, SUPABASE_URL } from './env'

/** Klien browser untuk unggah foto langsung ke Supabase Storage. */
export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_KEY)
}
