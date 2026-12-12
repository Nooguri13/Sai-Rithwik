import { useEffect, useRef, useState } from 'react'
import { email, enquiryForm, phoneDisplay, phoneHref, profiles } from '../content'
import { RouteLink } from '../router'
import { useStudio } from '../studio'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icons'

export function Contact() {
  const studio = useStudio()
  const [status, setStatus] = useState('')
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('AI engineering')
  const [message, setMessage] = useState('')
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
      studio.toast('Email copied')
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
            <ExternalLink className="button enquiry-button magnetic" href={enquiryForm}>
              <Icon name="form" />
              Enquiry now
            </ExternalLink>
            <div className="contact-line">
              <a className="email icon-label" href={`mailto:${email}`}>
                <Icon name="gmail" />
                {email}
              </a>
              <button id="copy-email" className="copy" type="button" onClick={copyEmail} aria-label="Copy email address">
                <Icon name="copy" />
              </button>
              <span id="copy-status" role="status">
                {status}
              </span>
            </div>
            <div className="contact-line">
              <a className="phone icon-label" href={phoneHref}>
                <Icon name="phone" />
                {phoneDisplay}
              </a>
              <button
                type="button"
                className="copy"
                aria-label="Copy phone number"
                onClick={() => {
                  navigator.clipboard.writeText(phoneDisplay).then(
                    () => studio.toast('Phone copied'),
                    () => studio.toast('Use the phone link to call.'),
                  )
                }}
              >
                <Icon name="copy" />
              </button>
            </div>
            <form
              className="composer"
              onSubmit={(event) => {
                event.preventDefault()
                const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name || 'Hello'}`)
                const body = encodeURIComponent(`${message}\n\n— ${name || 'Visitor'}`)
                window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
              }}
            >
              <p className="eyebrow">QUICK NOTE</p>
              <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" aria-label="Your name" />
              <label>
                Topic
                <select value={topic} onChange={(event) => setTopic(event.target.value)}>
                  <option>AI engineering</option>
                  <option>Data science</option>
                  <option>Analytics</option>
                  <option>Research</option>
                </select>
              </label>
              <textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="What should we build?" aria-label="Message" rows={4} required />
              <button className="button lime magnetic" type="submit">Open email draft</button>
            </form>
            <div className="contact-links">
              <ExternalLink className="icon-label" href={profiles.linkedin}>
                <Icon name="linkedin" />
                LinkedIn
                <Icon name="arrow-up-right" />
              </ExternalLink>
              <ExternalLink className="icon-label" href={profiles.github}>
                <Icon name="github" />
                GitHub
                <Icon name="arrow-up-right" />
              </ExternalLink>
            </div>
          </div>
          <a
            className="contact-circle"
            href="mailto:rithwiknuguri13@gmail.com?subject=Let%E2%80%99s%20work%20together%2C%20Sai"
            aria-label="Email Sai to work together"
          >
            LET&apos;S TALK
            <span aria-hidden="true">
              <Icon name="arrow-up-right" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export function ContactBanner() {
  return (
    <section className="contact contact-banner" aria-label="Contact">
      <div className="section-inner">
        <div className="contact-top">
          <p className="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</p>
          <span>AI / DATA / RESEARCH</span>
        </div>
        <div className="banner-row">
          <h2>
            Let&apos;s build something <em>that matters.</em>
          </h2>
          <div>
            <ExternalLink className="button enquiry-button magnetic" href={enquiryForm}>
              <Icon name="form" />
              Enquiry now
            </ExternalLink>
            <div className="banner-links">
              <a className="icon-label" href={`mailto:${email}`}>
                <Icon name="gmail" />
                {email}
              </a>
              <a className="icon-label" href={phoneHref}>
                <Icon name="phone" />
                {phoneDisplay}
              </a>
              <ExternalLink className="icon-label" href={profiles.linkedin}>
                <Icon name="linkedin" />
                LinkedIn
                <Icon name="arrow-up-right" />
              </ExternalLink>
              <ExternalLink className="icon-label" href={profiles.github}>
                <Icon name="github" />
                GitHub
                <Icon name="arrow-up-right" />
              </ExternalLink>
            </div>
            <RouteLink className="banner-more icon-label" to="contact">
              Write a note
              <Icon name="arrow-right" />
            </RouteLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <RouteLink className="brand" to="home">
        sai
      </RouteLink>
      <span>© 2026 SAI RITHWIK NOOGURI</span>
      <div>
        <a className="icon-label" href={`mailto:${email}`}>
          <Icon name="gmail" />
          {email}
        </a>
        <a className="icon-label" href={phoneHref}>
          <Icon name="phone" />
          {phoneDisplay}
        </a>
        <ExternalLink className="icon-label" href={profiles.linkedin}>
          <Icon name="linkedin" />
          LinkedIn
          <Icon name="arrow-up-right" />
        </ExternalLink>
        <ExternalLink className="icon-label" href={profiles.github}>
          <Icon name="github" />
          GitHub
          <Icon name="arrow-up-right" />
        </ExternalLink>
        <a
          className="icon-label"
          href="#/"
          onClick={(event) => {
            event.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          Back to top
          <Icon name="arrow-up" />
        </a>
      </div>
    </footer>
  )
}
