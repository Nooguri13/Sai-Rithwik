import type { ReactNode } from 'react'

type ExternalLinkProps = {
  href: string
  className?: string
  children: ReactNode
  ariaLabel?: string
}

export function ExternalLink({ href, className, children, ariaLabel }: ExternalLinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      className={className}
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
