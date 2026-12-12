import { useEffect, useRef, useState } from 'react'
import { useStudio } from '../studio'

const links = [
  { href: '#work', id: 'work', label: 'Work' },
  { href: '#lab', id: 'lab', label: 'Lab' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#skills', id: 'skills', label: 'Skills' },
]

export function Header() {
  const studio = useStudio()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menuRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const nodes = ['home', 'contact', ...links.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  function close() {
    setOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Sai Rithwik home" onClick={close}>
        sai
      </a>
      <nav id="site-nav" className={open ? 'open' : undefined} aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            aria-current={active === link.id ? 'true' : undefined}
            onClick={close}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="nav-tools">
        <button type="button" className="icon-btn" onClick={() => studio.setPalette(true)} aria-label="Open command palette">
          ⌘K
        </button>
        <button type="button" className="icon-btn" onClick={() => studio.setTerminal(true)} aria-label="Open terminal">
          &gt;_
        </button>
        <button type="button" className="icon-btn" onClick={() => studio.setResume(true)}>
          Resume
        </button>
      </div>
      <a className="nav-contact" href="#contact" onClick={close}>
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </a>
      <button
        ref={menuRef}
        className="menu-toggle"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close −' : 'Menu +'}
      </button>
    </header>
  )
}
