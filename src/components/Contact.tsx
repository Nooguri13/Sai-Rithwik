import { useEffect, useRef, useState } from 'react'
import { email, phoneDisplay, phoneHref, profiles } from '../content'
import { ExternalLink } from './ExternalLink'

export function Contact() {
  const [status, setStatus] = useState('')
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied')
    } catch {
      setStatus('Use the email link above to contact Sai.')
    }
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus(''), 5000)
  }

  return (
    <section className="contact" id="contact">
      <div className="section-inner">
        <div className="contact-top">
          <p className="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</p>
          <span>AI / DATA / RESEARCH</span>
        </div>
        <h2>
          Let&apos;s build
          <br />
          something <em>that matters.</em>
        </h2>
        <div className="contact-bottom">
          <div>
            <p>
              Open to AI engineering, data science,
              <br />
              analytics, and research opportunities.
            </p>
            <div className="contact-line">
              <a className="email" href={`mailto:${email}`}>
                {email}
              </a>
              <button id="copy-email" className="copy" type="button" onClick={copyEmail} aria-label="Copy email address">
                <span aria-hidden="true">⧉</span>
              </button>
              <span id="copy-status" role="status">
                {status}
              </span>
            </div>
            <a className="phone" href={phoneHref}>
              {phoneDisplay}
            </a>
            <div className="contact-links">
              <ExternalLink href={profiles.linkedin}>LinkedIn ↗</ExternalLink>
              <ExternalLink href={profiles.github}>GitHub ↗</ExternalLink>
            </div>
          </div>
          <a
            className="contact-circle"
            href="mailto:rithwiknuguri13@gmail.com?subject=Let%E2%80%99s%20work%20together%2C%20Sai"
            aria-label="Email Sai to work together"
          >
            LET&apos;S TALK
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <a className="brand" href="#home">
        sai
      </a>
      <span>© 2026 SAI RITHWIK NOOGURI</span>
      <div>
        <a href={`mailto:${email}`}>{email}</a>
        <a href={phoneHref}>{phoneDisplay}</a>
        <ExternalLink href={profiles.linkedin}>LinkedIn ↗</ExternalLink>
        <ExternalLink href={profiles.github}>GitHub ↗</ExternalLink>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}
