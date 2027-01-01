import Link from 'next/link'
import { rp, STOCK_LABEL } from '@/lib/format'
import type { Product } from '@/lib/types'
import { ProductImage } from './ProductImage'
import { RentButton } from './RentButton'

export function ProductCard({ p, categoryName }: { p: Product; categoryName: string }) {
  return (
    <article className="pc">
      <Link className="pc-img" href={`/peralatan/${p.id}`} tabIndex={-1} aria-hidden="true">
        <ProductImage p={p} />
        <span className="code">{p.code}</span>
        <span className={`st ${p.status}`}>{STOCK_LABEL[p.status]}</span>
      </Link>
      <div className="pc-b">
        <span className="pc-cat">{categoryName}</span>
        <h3><Link href={`/peralatan/${p.id}`}>{p.name}</Link></h3>
        <p className="price"><b>{rp(p.price)}</b> / {p.unit} / hari</p>
        <div className="pc-act">
          <Link className="btn o sm" href={`/peralatan/${p.id}`}>Detail Produk</Link>
          <RentButton id={p.id} name={p.name} min={p.min_order} unit={p.unit} />
        </div>
      </div>
    </article>
  )
}
