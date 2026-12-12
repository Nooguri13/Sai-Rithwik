import type { ReactNode } from 'react'

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string
  title: ReactNode
  lede: string
}) {
  return (
    <header className="section page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{lede}</p>
    </header>
  )
}
