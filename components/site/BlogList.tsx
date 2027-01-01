'use client'
import { useState } from 'react'
import type { Post } from '@/lib/types'
import { BlogCard } from './BlogCard'

export function BlogList({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [cat, setCat] = useState('Semua')
  const list = posts.filter((b) => cat === 'Semua' || b.category === cat)
  return (
    <>
      <div className="chips" role="group" aria-label="Filter kategori artikel">
        {['Semua', ...categories].map((c) => (
          <button key={c} className="chip" type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="bgrid">
        {list.length ? list.map((b, i) => <BlogCard key={b.id} b={b} feat={i === 0 && cat === 'Semua'} />) : (
          <div className="empty"><b>Belum ada artikel di kategori ini</b><p>Pilih kategori lain.</p></div>
        )}
      </div>
    </>
  )
}
