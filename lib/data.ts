import 'server-only'
import { cache } from 'react'
import seed from '@/data/seed.json'
import { hasSupabase } from './supabase/env'
import { createPublicClient } from './supabase/server'
import type { Category, Job, Post, Product, Project } from './types'

/**
 * Data untuk halaman publik.
 * Jika Supabase belum dihubungkan (.env.local kosong), website memakai data contoh dari data/seed.json
 * sehingga tetap bisa dicoba dengan `npm run dev`.
 */
const S = seed as unknown as {
  categories: Category[]
  products: Product[]
  projects: Project[]
  posts: Post[]
  jobs: Job[]
  generalTerms: string[]
  eventTypes: string[]
  blogCategories: string[]
}

export const GENERAL_TERMS = S.generalTerms
export const EVENT_TYPES = S.eventTypes
export const BLOG_CATEGORIES = S.blogCategories

function fail(what: string, error: { message: string }): never {
  throw new Error(`Gagal memuat ${what} dari Supabase: ${error.message}`)
}

export const getCategories = cache(async (): Promise<Category[]> => {
  if (!hasSupabase) return S.categories
  const { data, error } = await createPublicClient().from('categories').select('*').order('sort')
  if (error) fail('kategori', error)
  return data as Category[]
})

export const getProducts = cache(async (): Promise<Product[]> => {
  if (!hasSupabase) return S.products
  const { data, error } = await createPublicClient().from('products').select('*').eq('is_active', true).order('code')
  if (error) fail('peralatan', error)
  return data as Product[]
})

export const getProduct = cache(async (id: string) => (await getProducts()).find((p) => p.id === id) ?? null)

export const getProjects = cache(async (): Promise<Project[]> => {
  if (!hasSupabase) return S.projects
  const { data, error } = await createPublicClient()
    .from('projects')
    .select('*, items:project_items(product_id, qty_label)')
    .eq('published', true)
    .order('sort')
  if (error) fail('portofolio', error)
  return data as Project[]
})

export const getPosts = cache(async (): Promise<Post[]> => {
  if (!hasSupabase) return S.posts
  const { data, error } = await createPublicClient()
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })
  if (error) fail('artikel', error)
  return data as Post[]
})

export const getPost = cache(async (id: string) => (await getPosts()).find((p) => p.id === id) ?? null)

export const getJobs = cache(async (): Promise<Job[]> => {
  if (!hasSupabase) return S.jobs
  const { data, error } = await createPublicClient().from('jobs').select('*').eq('active', true).order('sort')
  if (error) fail('lowongan', error)
  return data as Job[]
})

export const getPricelistPdf = cache(async (): Promise<{ url: string; label: string } | null> => {
  if (!hasSupabase) return null
  const { data, error } = await createPublicClient()
    .from('site_settings')
    .select('key, value')
    .in('key', ['pricelist_pdf_url', 'pricelist_pdf_label'])
  if (error || !data) return null
  const map = Object.fromEntries(data.map((r: { key: string; value: string | null }) => [r.key, r.value ?? '']))
  const url = map.pricelist_pdf_url?.trim()
  if (!url) return null
  return { url, label: map.pricelist_pdf_label?.trim() || 'Download Pricelist PDF' }
})
