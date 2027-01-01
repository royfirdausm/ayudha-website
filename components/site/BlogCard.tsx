import Link from 'next/link'
import { thumb } from '@/lib/art'
import { fmtDate } from '@/lib/format'
import type { Post } from '@/lib/types'
import { Svg } from '../Svg'

export function PostImage({ b }: { b: Post }) {
  if (b.image_url) return <img className="ph-img" src={b.image_url} alt={b.title} loading="lazy" />
  return <Svg html={thumb(b.thumb ?? { v: [['box', 180, 50, 120]] })} />
}

export function BlogCard({ b, feat }: { b: Post; feat?: boolean }) {
  return (
    <Link className={`bc${feat ? ' feat' : ''}`} href={`/blog/${b.id}`}>
      <span className="art"><PostImage b={b} /></span>
      <span>
        <span className="bm"><b>{b.category}</b><span>{fmtDate(b.published_at)}</span><span>{b.read_minutes} menit baca</span></span>
        <h3>{b.title}</h3>
        <p>{b.excerpt}</p>
      </span>
    </Link>
  )
}
