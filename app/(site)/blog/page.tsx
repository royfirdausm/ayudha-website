import type { Metadata } from 'next'
import { BlogList } from '@/components/site/BlogList'
import { BLOG_CATEGORIES, getPosts } from '@/lib/data'
import { PageHead } from '../PageHead'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Panduan & Tips Sewa Peralatan Event Bandung',
  description: 'Panduan sewa alat pesta Bandung: cara menghitung kursi, memilih tenda roder atau sarnafil, kebutuhan listrik genset, dan tips event.',
  alternates: { canonical: '/blog' },
}

export default async function BlogPage() {
  const posts = await getPosts()
  return (
    <>
      <PageHead crumb="Panduan" title="Panduan Sewa &amp; Menyiapkan Acara">Tips sewa alat pesta, panduan memilih peralatan event di Bandung, dan inspirasi dekorasi dari tim operasional Ayudha Event.</PageHead>
      <div className="wrap band" style={{ paddingTop: 40 }}>
        <BlogList posts={posts} categories={BLOG_CATEGORIES} />
      </div>
    </>
  )
}
