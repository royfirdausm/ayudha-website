export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

/** true bila website sudah tersambung ke Supabase. Tanpa ini website memakai data contoh dari data/seed.json. */
export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY)
