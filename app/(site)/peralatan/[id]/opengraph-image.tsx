import { ImageResponse } from 'next/og'
import { getProduct } from '@/lib/data'
import { rp } from '@/lib/format'

export const alt = 'Sewa Alat Pesta & Peralatan Event Bandung — Ayudha Event'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ayudhaevent.com').replace(/\/$/, '')

export default async function ProductOpenGraphImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const p = await getProduct(id)
  const name = p?.name ?? 'Peralatan Event'
  const price = p ? `${rp(p.price)} / ${p.unit} / hari` : 'Bandung Raya'
  const imgUrl = p?.image_url
    ? p.image_url.startsWith('http')
      ? p.image_url
      : `${SITE_URL}${p.image_url}`
    : null

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#0F172A',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {imgUrl && (
          <div
            style={{
              width: 520,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#F4F3EF',
              padding: 32,
            }}
          >
            <img
              src={imgUrl}
              alt={name}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        )}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '56px 56px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 26, fontWeight: 900, fontStyle: 'italic' }}>AYUDHA</div>
            <div
              style={{
                background: '#D91E1E',
                color: '#fff',
                padding: '4px 12px',
                fontSize: 22,
                fontWeight: 900,
                fontStyle: 'italic',
              }}
            >
              EVENT
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 22, color: '#94A3B8', fontWeight: 600 }}>
              Sewa Alat Pesta Bandung
            </div>
            <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1 }}>{name}</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#FCA5A5' }}>{price}</div>
          </div>

          <div style={{ fontSize: 20, color: '#CBD5E1' }}>
            ayudhaevent.com • +62 877-8633-6999
          </div>
        </div>
      </div>
    ),
    size,
  )
}
