/** Menampilkan string SVG buatan lib/art.js atau lib/icons.js (bukan input pengguna). */
export function Svg({ html, className = 'svgbox' }: { html: string; className?: string }) {
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
}
