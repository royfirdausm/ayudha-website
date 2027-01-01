import { ImageResponse } from 'next/og'
import { getPost } from '@/lib/data'

export const alt = 'Panduan Event Ayudha Event Bandung'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function BlogOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const b = await getPost(slug)
  const title = b?.title ?? 'Panduan Event & Perlengkapan Pesta'
  const category = b?.category ?? 'Panduan Ayudha Event'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              background: '#D91E1E',
              color: '#FFFFFF',
              padding: '8px 20px',
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {category}
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, fontStyle: 'italic', color: '#E2E8F0' }}>
            AYUDHA EVENT
          </div>
        </div>

        <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.025em', maxWidth: 1020 }}>
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.16)',
            paddingTop: 24,
            fontSize: 22,
            color: '#94A3B8',
          }}
        >
          <span>ayudhaevent.com/blog</span>
          <span>Sewa Alat Pesta &amp; Peralatan Event Bandung</span>
        </div>
      </div>
    ),
    size,
  )
}
