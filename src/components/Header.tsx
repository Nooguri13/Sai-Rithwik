import { useEffect, useRef, useState } from 'react'
import { enquiryForm } from '../content'
import { RouteLink, type Route } from '../router'
import { useStudio } from '../studio'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icons'

const links: { to: Route; label: string }[] = [
  { to: 'projects', label: 'Projects' },
  { to: 'research', label: 'Research' },
  { to: 'experience', label: 'Experience' },
  { to: 'lab', label: 'Lab' },
  { to: 'contact', label: 'Contact' },
]

export function Header() {
  const studio = useStudio()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLButtonElement>(null)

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
      <RouteLink className="brand" to="home" onClick={close}>
        sai
      </RouteLink>
      <nav id="site-nav" className={open ? 'open' : undefined} aria-label="Main navigation">
        {links.map((link) => (
          <RouteLink key={link.to} to={link.to} onClick={close}>
            {link.label}
          </RouteLink>
        ))}
        <div className="nav-menu-tools">
          <ExternalLink className="menu-enquiry icon-label" href={enquiryForm} onClick={close}>
            <Icon name="form" />
            Enquiry now
          </ExternalLink>
          <button type="button" onClick={() => { studio.setPalette(true); close() }}>
            Command palette
          </button>
          <button type="button" onClick={() => { studio.setTerminal(true); close() }}>
            Terminal
          </button>
          <button type="button" onClick={() => { studio.setResume(true); close() }}>
            Resume
          </button>
          <button type="button" onClick={() => { studio.setAssistant(true); close() }}>
            Ask about Sai
          </button>
        </div>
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
      <RouteLink className="nav-contact" to="contact" onClick={close}>
        Let&apos;s talk <Icon name="arrow-up-right" />
      </RouteLink>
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
