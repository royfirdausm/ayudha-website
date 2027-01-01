import Link from 'next/link'

export function PageHead({ crumb, title, children }: { crumb: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="ph"><div className="wrap">
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Beranda</Link><span>/</span><span>{crumb}</span></nav>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div></div>
  )
}
