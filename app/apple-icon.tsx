import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#141B26',
          borderRadius: 36,
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontSize: 76,
          fontWeight: 900,
          fontStyle: 'italic',
        }}
      >
        <span>A</span>
        <span style={{ color: '#D91E1E', marginLeft: 2 }}>E</span>
      </div>
    ),
    size,
  )
}
