import { useEffect, useMemo, useRef, useState } from 'react'
import {
  credentialCount,
  degree,
  email,
  honors,
  phoneDisplay,
  phoneHref,
  profiles,
  projects,
  publications,
  roles,
  skillGroups,
} from '../content'
import { answerQuestion, bookBrief, contactBrief, experienceBrief, honorsBrief, papersBrief, projectBrief, skillBrief, whoami } from '../knowledge'
import { sceneModes, useStudio, type SceneMode } from '../studio'
import { useMotion } from '../motion'
import { ExternalLink } from './ExternalLink'

function copyText(value: string, ok: string, toast: (text: string) => void) {
  navigator.clipboard.writeText(value).then(
    () => toast(ok),
    () => toast('Copy failed. Use the link instead.'),
  )
}

export function CommandPalette() {
  const studio = useStudio()
  const { paused, toggle } = useMotion()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = useMemo(() => {
    const jump = (href: string) => () => {
      studio.setPalette(false)
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
    const list: { id: string; label: string; hint: string; run: () => void }[] = [
      { id: 'home', label: 'Go to home', hint: 'Section', run: jump('#home') },
      { id: 'work', label: 'Go to work', hint: 'Section', run: jump('#work') },
      { id: 'lab', label: 'Open the ML lab', hint: 'Playground', run: jump('#lab') },
      { id: 'writing', label: 'Go to publications', hint: 'Section', run: jump('#writing') },
      { id: 'honors', label: 'Go to honors', hint: 'Section', run: jump('#honors') },
      { id: 'experience', label: 'Go to experience', hint: 'Section', run: jump('#experience') },
      { id: 'about', label: 'Go to about', hint: 'Section', run: jump('#about') },
      { id: 'skills', label: 'Go to skills', hint: 'Section', run: jump('#skills') },
      { id: 'contact', label: 'Go to contact', hint: 'Section', run: jump('#contact') },
      ...projects.map((project) => ({
        id: project.id,
        label: `Open ${project.title.replaceAll('\n', ' ')}`,
        hint: 'Case study',
        run: () => {
          studio.setProjectId(project.id)
          studio.setPalette(false)
          document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
        },
      })),
      { id: 'github', label: 'Open GitHub', hint: 'Profile', run: () => window.open(profiles.github, '_blank', 'noopener') },
      { id: 'linkedin', label: 'Open LinkedIn', hint: 'Profile', run: () => window.open(profiles.linkedin, '_blank', 'noopener') },
      { id: 'mail', label: 'Email Sai', hint: email, run: () => { window.location.href = `mailto:${email}` } },
      { id: 'tel', label: 'Call Sai', hint: phoneDisplay, run: () => { window.location.href = phoneHref } },
      { id: 'copy-mail', label: 'Copy email', hint: email, run: () => copyText(email, 'Email copied', studio.toast) },
      { id: 'copy-phone', label: 'Copy phone', hint: phoneDisplay, run: () => copyText(phoneDisplay, 'Phone copied', studio.toast) },
      ...sceneModes.map((item) => ({
        id: item.id,
        label: `3D · ${item.label}`,
        hint: 'Scene',
        run: () => studio.setMode(item.id),
      })),
      { id: 'motion', label: paused ? 'Play motion' : 'Pause motion', hint: 'Accessibility', run: () => { toggle(); studio.toast(paused ? 'Motion playing' : 'Motion paused') } },
      { id: 'ask', label: 'Ask about Sai', hint: 'Assistant', run: () => { studio.setAssistant(true); studio.setPalette(false) } },
      { id: 'term', label: 'Open terminal', hint: 'CLI', run: () => { studio.setTerminal(true); studio.setPalette(false) } },
      { id: 'resume', label: 'Open resume', hint: 'Print', run: () => { studio.setResume(true); studio.setPalette(false) } },
    ]
    return list
  }, [paused, studio, toggle])

  const filtered = commands.filter((command) => `${command.label} ${command.hint}`.toLowerCase().includes(query.toLowerCase()))
  const active = filtered[Math.min(index, Math.max(0, filtered.length - 1))]

  useEffect(() => {
    if (studio.palette) inputRef.current?.focus()
  }, [studio.palette])

  useEffect(() => {
    setIndex(0)
  }, [query])

  if (!studio.palette) return null

  return (
    <div className="overlay" role="presentation" onClick={() => studio.setPalette(false)}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette" onClick={(event) => event.stopPropagation()}>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Jump, open, copy, switch 3D…"
          aria-label="Command search"
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setIndex((value) => Math.min(filtered.length - 1, value + 1))
            }
            if (event.key === 'ArrowUp') {
              event.preventDefault()
              setIndex((value) => Math.max(0, value - 1))
            }
            if (event.key === 'Enter' && active) {
              event.preventDefault()
              active.run()
              if (!active.id.startsWith('ask') && active.id !== 'term' && active.id !== 'resume') studio.setPalette(false)
            }
          }}
        />
        <ul>
          {filtered.slice(0, 8).map((command, itemIndex) => (
            <li key={command.id}>
              <button type="button" className={command === active ? 'is-active' : undefined} onMouseEnter={() => setIndex(itemIndex)} onClick={() => { command.run(); studio.setPalette(false) }}>
                <span>{command.label}</span>
                <small>{command.hint}</small>
              </button>
            </li>
          ))}
          {filtered.length === 0 && <li className="palette-empty">No matching commands</li>}
        </ul>
      </div>
    </div>
  )
}

export function AssistantDrawer() {
  const studio = useStudio()
  const [question, setQuestion] = useState('')
  const [log, setLog] = useState<{ q: string; title: string; body: string }[]>([])
  if (!studio.assistant) return null
  const chips = ['Published papers', 'The book', 'Honors', 'UNF degree', 'Work experience summary', 'How to contact Sai']
  function ask(text: string) {
    const result = answerQuestion(text)
    setLog((current) => [...current, { q: text, ...result }])
    setQuestion('')
  }
  return (
    <div className="overlay align-end" role="presentation" onClick={() => studio.setAssistant(false)}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Ask about Sai" onClick={(event) => event.stopPropagation()}>
        <header>
          <p className="eyebrow">PORTFOLIO ASSISTANT</p>
          <h2>Ask about Sai</h2>
          <button type="button" className="icon-btn" onClick={() => studio.setAssistant(false)} aria-label="Close assistant">Close</button>
        </header>
        <div className="chips">
          {chips.map((chip) => (
            <button key={chip} type="button" onClick={() => ask(chip)}>{chip}</button>
          ))}
        </div>
        <div className="drawer-log">
          {log.length === 0 && <p>Questions stay in the browser. Answers come from Sai’s portfolio, not an outside model.</p>}
          {log.map((entry) => (
            <article key={entry.q + entry.title}>
              <p className="ask-q">{entry.q}</p>
              <h3>{entry.title}</h3>
              <p>{entry.body}</p>
            </article>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (question.trim()) ask(question.trim())
          }}
        >
          <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about experience, projects, skills…" aria-label="Your question" />
          <button className="button lime" type="submit">Ask</button>
        </form>
      </aside>
    </div>
  )
}

export function TerminalModal() {
  const studio = useStudio()
  const { toggle, paused } = useMotion()
  const [lines, setLines] = useState<string[]>(['Sai OS · type help'])
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (studio.terminal) inputRef.current?.focus()
  }, [studio.terminal])
  if (!studio.terminal) return null

  function run(raw: string) {
    const [command, arg] = raw.trim().toLowerCase().split(/\s+/)
    const reply: Record<string, string> = {
      help: 'help, whoami, projects, experience, skills, certs, papers, book, honors, contact, 3d [globe|constellation|terrain], resume, clear',
      whoami: whoami(),
      projects: projectBrief(),
      experience: experienceBrief(),
      skills: skillBrief(),
      certs: `${credentialCount} credentials on file. Open the skills section to search them.`,
      papers: papersBrief(),
      book: bookBrief(),
      honors: honorsBrief(),
      contact: contactBrief(),
      resume: 'Opening the resume.',
      clear: '',
    }
    const next = [`› ${raw}`]
    if (command === 'clear') {
      setLines([])
      return
    }
    if (command === '3d') {
      const mode = (arg ?? 'globe') as SceneMode
      if (mode === 'globe' || mode === 'constellation' || mode === 'terrain') {
        studio.setMode(mode)
        next.push(`Scene set to ${mode}.`)
      } else next.push('Usage: 3d globe | constellation | terrain')
    } else if (command === 'resume') {
      studio.setResume(true)
      next.push(reply.resume)
    } else if (command && reply[command]) {
      next.push(reply[command])
    } else if (command === 'motion') {
      toggle()
      next.push(paused ? 'Motion on.' : 'Motion paused.')
    } else next.push('Unknown command. Type help.')
    setLines((current) => [...current, ...next].slice(-40))
  }

  return (
    <div className="overlay" role="presentation" onClick={() => studio.setTerminal(false)}>
      <div className="terminal" role="dialog" aria-modal="true" aria-label="Developer terminal" onClick={(event) => event.stopPropagation()}>
        <header>
          <span>sai@portfolio</span>
          <button type="button" onClick={() => studio.setTerminal(false)} aria-label="Close terminal">Close</button>
        </header>
        <pre>
          {lines.join('\n\n')}
        </pre>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (!value.trim()) return
            run(value)
            setValue('')
          }}
        >
          <span aria-hidden="true">›</span>
          <input ref={inputRef} value={value} onChange={(event) => setValue(event.target.value)} aria-label="Terminal command" spellCheck={false} autoCapitalize="off" />
        </form>
      </div>
    </div>
  )
}

export function ResumeModal() {
  const studio = useStudio()
  if (!studio.resume) return null
  return (
    <div className="overlay" role="presentation" onClick={() => studio.setResume(false)}>
      <div className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume" onClick={(event) => event.stopPropagation()}>
        <div className="resume-actions no-print">
          <button type="button" className="button lime" onClick={() => window.print()}>Print / Save as PDF</button>
          <button type="button" className="icon-btn" onClick={() => studio.setResume(false)}>Close</button>
        </div>
        <article className="resume-sheet">
          <h2>Sai Rithwik Nooguri</h2>
          <p>AI Engineer & Data Scientist · United States</p>
          <p>
            <a href={`mailto:${email}`}>{email}</a> · <a href={phoneHref}>{phoneDisplay}</a>
          </p>
          <p>{profiles.github} · {profiles.linkedin}</p>
          <h3>Education</h3>
          <p>{degree.title} · {degree.school}</p>
          <p><a href={degree.href}>{degree.label}</a></p>
          <h3>Publications</h3>
          {publications.map((item) => (
            <p key={item.id}>
              <strong>{item.title}</strong>
              {item.venue ? ` — ${item.venue}` : ''}
              <br />
              {item.links.map((link) => (
                <a key={link.href} href={link.href}>{link.label}. </a>
              ))}
            </p>
          ))}
          <h3>Honors</h3>
          {honors.map((item) => (
            <p key={item.href}><strong>{item.title}</strong> · {item.when}<br /><a href={item.href}>{item.label}</a></p>
          ))}
          <h3>Experience</h3>
          {roles.map((role) => (
            <p key={role.company}><strong>{role.title}</strong>, {role.company} · {role.when}<br />{role.body}</p>
          ))}
          <h3>Selected work</h3>
          {projects.map((project) => (
            <p key={project.id}><strong>{project.title.replaceAll('\n', ' ')}</strong> — {project.summary}</p>
          ))}
          <h3>Skills</h3>
          {skillGroups.map((group) => (
            <p key={group.number}><strong>{group.title}.</strong> {group.body}</p>
          ))}
          <h3>Credentials</h3>
          <p>{credentialCount} credentials, including Anthropic, MongoDB, AWS, Databricks, and CITI research ethics.</p>
        </article>
      </div>
    </div>
  )
}

export function Toasts() {
  const { toasts } = useStudio()
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((item) => (
        <p key={item.id}>{item.text}</p>
      ))}
    </div>
  )
}

export function AskButton() {
  const { setAssistant } = useStudio()
  return (
    <button type="button" className="ask-fab" onClick={() => setAssistant(true)}>
      Ask about Sai
    </button>
  )
}

export function CaseModal() {
  const studio = useStudio()
  const project = projects.find((item) => item.id === studio.projectId)
  if (!project) return null
  return (
    <div className="overlay" role="presentation" onClick={() => studio.setProjectId(null)}>
      <article className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={(event) => event.stopPropagation()}>
        <p className="eyebrow">{project.kicker}</p>
        <h2 id="case-title">{project.title.replaceAll('\n', ' ')}</h2>
        <p>{project.summary}</p>
        {project.blocks?.map((block) => (
          <section key={block.title ?? block.body}>
            {block.title && <h3>{block.title}</h3>}
            <p>{block.body}</p>
            {block.link && <ExternalLink href={block.link.href}>{block.link.label}</ExternalLink>}
          </section>
        ))}
        {project.action && <ExternalLink href={project.action.href}>{project.action.label} ↗</ExternalLink>}
        <button type="button" className="icon-btn" onClick={() => studio.setProjectId(null)}>Close</button>
      </article>
    </div>
  )
}
