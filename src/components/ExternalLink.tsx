import type { ReactNode } from 'react'

type ExternalLinkProps = {
  href: string
  className?: string
  children: ReactNode
  ariaLabel?: string
  onClick?: () => void
}

export function ExternalLink({ href, className, children, ariaLabel, onClick }: ExternalLinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      className={className}
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
