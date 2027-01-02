import { art } from '@/lib/art'
import type { Product } from '@/lib/types'
import { Svg } from '../Svg'

/** Foto produk jika sudah diunggah admin, jika belum memakai ilustrasi. */
export function ProductImage({ p }: { p: Pick<Product, 'name' | 'image_url' | 'art' | 'id'> }) {
  if (p.image_url) {
    return <img className="ph-img" src={p.image_url} alt={p.name} width={400} height={300} loading="lazy" />
  }
  return <Svg html={art(p.art || p.id)} />
}
