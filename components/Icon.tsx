import { ic } from '@/lib/icons'

export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return <span className={`ic ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ic(name) }} />
}
