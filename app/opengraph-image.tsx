import { ImageResponse } from 'next/og'

export const alt = 'Ayudha Event Contractor — Sewa Alat Pesta & Peralatan Event Kota Bandung'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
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
          background: 'linear-gradient(135deg, #090D16 0%, #111A2B 55%, #1F1220 100%)',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: 42, fontWeight: 900, fontStyle: 'italic', letterSpacing: '-0.03em' }}>
            AYUDHA
          </div>
          <div
            style={{
              background: '#D91E1E',
              color: '#FFFFFF',
              padding: '6px 20px',
              fontSize: 34,
              fontWeight: 900,
              fontStyle: 'italic',
              transform: 'skewX(-10deg)',
            }}
          >
            EVENT
          </div>
          <div style={{ marginLeft: 12, fontSize: 18, letterSpacing: '0.2em', color: '#CBD5E1', fontWeight: 700 }}>
            CONTRACTOR
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: 960 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            Sewa Alat Pesta &amp; Peralatan Event Kota Bandung
          </div>
          <div style={{ fontSize: 26, color: '#CBD5E1', lineHeight: 1.4 }}>
            Tenda Roder, Sarnafil, Kursi Tiffany, Futura, Meja, Panggung, Sound System, Lighting &amp; LED Screen.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.16)',
            paddingTop: 24,
            fontSize: 22,
            color: '#94A3B8',
          }}
        >
          <span>Jl. Rancamalang No.31, Margaasih, Kab. Bandung</span>
          <span style={{ color: '#FFFFFF', fontWeight: 700 }}>Buka 24 Jam • +62 877-8633-6999</span>
        </div>
      </div>
    ),
    size,
  )
}
