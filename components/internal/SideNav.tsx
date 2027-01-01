'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '../Icon'

export function SideNav({ items }: { items: { href: string; label: string; icon: string; badge?: number }[] }) {
  const path = usePathname()
  return (
    <>
      {items.map((i) => {
        const on = i.href === '/admin' ? path === '/admin' : path.startsWith(i.href)
        return (
          <Link key={i.href} className="nl" href={i.href} aria-current={on ? 'page' : undefined}>
            <Icon name={i.icon} />
            {i.label}
            {!!i.badge && <span className="count" data-n={i.badge} style={{ marginLeft: 'auto' }}>{i.badge}</span>}
          </Link>
        )
      })}
    </>
  )
}
