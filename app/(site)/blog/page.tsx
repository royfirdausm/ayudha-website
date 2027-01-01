import type { Metadata } from 'next'
import { BlogList } from '@/components/site/BlogList'
import { BLOG_CATEGORIES, getPosts } from '@/lib/data'
import { PageHead } from '../PageHead'

export const revalidate = 60
export const metadata: Metadata = { title: 'Panduan acara', description: 'Tips menyiapkan acara, memilih peralatan pesta, dan inspirasi dekorasi.' }

export default async function BlogPage() {
  const posts = await getPosts()
  return (
    <>
      <PageHead crumb="Panduan" title="Panduan menyiapkan acara">Tips menyiapkan acara, memilih peralatan, dan inspirasi dekorasi dari tim operasional kami.</PageHead>
      <div className="wrap band" style={{ paddingTop: 40 }}>
        <BlogList posts={posts} categories={BLOG_CATEGORIES} />
      </div>
    </>
  )
}
