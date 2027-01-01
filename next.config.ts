import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Foto bukti dan gambar produk diunggah langsung dari browser ke Supabase Storage,
  // jadi Server Actions cukup memakai batas ukuran bawaan.
  poweredByHeader: false,
  // Izinkan membuka server pengembangan dari HP/laptop lain di jaringan rumah (mis. http://192.168.1.10:3000).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*'],
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ]
  },
}

export default nextConfig
