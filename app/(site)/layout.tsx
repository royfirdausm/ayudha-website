import Link from 'next/link'
import { Footer } from '@/components/site/Footer'
import { Navbar, type MenuData } from '@/components/site/Navbar'
import { RequestProvider } from '@/components/site/RequestProvider'
import { ShareBar } from '@/components/site/ShareBar'
import { BLOG_CATEGORIES, getCategories, getPosts, getProducts } from '@/lib/data'
import { ANNOUNCEMENT } from '@/lib/site'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [categories, products, posts] = await Promise.all([getCategories(), getProducts(), getPosts()])
  const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]))
  const menu: MenuData = {
    productCount: products.length,
    categories: categories.map((c) => ({ id: c.id, name: c.name, count: products.filter((p) => p.category_id === c.id).length })),
    topProducts: [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 3).map((p) => ({
      id: p.id, name: p.name, category: catName[p.category_id] ?? '', price: p.price, unit: p.unit, art: p.art || p.id, image_url: p.image_url,
    })),
    blogCategories: BLOG_CATEGORIES.map((name) => ({ name, count: posts.filter((b) => b.category === name).length })),
    latestPosts: posts.slice(0, 3).map((b) => ({ id: b.id, title: b.title, category: b.category, thumb: b.thumb, image_url: b.image_url })),
  }
  return (
    <RequestProvider>
      {ANNOUNCEMENT && (
        <div className="announce"><p>{ANNOUNCEMENT.text} <Link href={ANNOUNCEMENT.href}>{ANNOUNCEMENT.link}</Link>.</p></div>
      )}
      <Navbar menu={menu} />
      <main id="main">{children}</main>
      <ShareBar />
      <Footer categories={categories} />
    </RequestProvider>
  )
}
