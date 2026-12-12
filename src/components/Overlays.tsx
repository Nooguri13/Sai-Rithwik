import { useEffect, useMemo, useRef, useState } from 'react'
import { ensureLocalEngine, hasWebGPU, progressPercent, selectedLocalModelId, stopLocalGeneration, streamCreativeAnswer } from '../localLlm'
import {
  credentialCount,
  degree,
  email,
  enquiryForm,
  honors,
  phoneDisplay,
  phoneHref,
  profiles,
  projects,
  publications,
  roleProofs,
  roles,
  skillGroups,
} from '../content'
import { answerQuestion, bookBrief, contactBrief, dssgBrief, experienceBrief, honorsBrief, papersBrief, projectBrief, skillBrief, whoami } from '../knowledge'
import { Icon, type IconName } from './Icons'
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
    const go = (hash: string) => () => {
      studio.setPalette(false)
      if (window.location.hash === hash) window.scrollTo({ top: 0, behavior: 'smooth' })
      else window.location.hash = hash
    }
    const list: { id: string; label: string; hint: string; icon?: IconName; run: () => void }[] = [
      { id: 'home', label: 'Go to home', hint: 'Page', run: go('#/') },
      { id: 'projects', label: 'Go to projects', hint: 'Page', run: go('#/projects') },
      { id: 'research', label: 'Go to research and book', hint: 'Page', run: go('#/research') },
      { id: 'experience', label: 'Go to experience and skills', hint: 'Page', run: go('#/experience') },
      { id: 'lab', label: 'Open the ML lab', hint: 'Page', run: go('#/lab') },
      { id: 'contact', label: 'Go to contact', hint: 'Page', run: go('#/contact') },
      {
        id: 'enquiry',
        label: 'Enquiry now',
        hint: 'Google Form',
        icon: 'form',
        run: () => window.open(enquiryForm, '_blank', 'noopener,noreferrer'),
      },
      { id: 'ask', label: 'Ask about Sai', hint: 'Assistant', run: () => { studio.setAssistant(true); studio.setPalette(false) } },
      {
        id: 'dssg',
        label: 'Open FL-DSSG with Dr. Karthikeyan Umapathy',
        hint: '#AI4DSSG-006',
        run: go('#/experience'),
      },
      ...projects.map((project) => ({
        id: project.id,
        label: `Open ${project.title.replaceAll('\n', ' ')}`,
        hint: 'Case study',
        run: () => {
          studio.setProjectId(project.id)
          studio.setPalette(false)
          if (window.location.hash !== '#/projects') window.location.hash = '#/projects'
        },
      })),
      { id: 'github', label: 'Open GitHub', hint: 'Profile', icon: 'github', run: () => window.open(profiles.github, '_blank', 'noopener,noreferrer') },
      { id: 'linkedin', label: 'Open LinkedIn', hint: 'Profile', icon: 'linkedin', run: () => window.open(profiles.linkedin, '_blank', 'noopener,noreferrer') },
      { id: 'mail', label: 'Email Sai', hint: email, icon: 'gmail', run: () => { window.location.href = `mailto:${email}` } },
      { id: 'tel', label: 'Call Sai', hint: phoneDisplay, icon: 'phone', run: () => { window.location.href = phoneHref } },
      { id: 'copy-mail', label: 'Copy email', hint: email, run: () => copyText(email, 'Email copied', studio.toast) },
      { id: 'copy-phone', label: 'Copy phone', hint: phoneDisplay, run: () => copyText(phoneDisplay, 'Phone copied', studio.toast) },
      ...sceneModes.map((item) => ({
        id: item.id,
        label: `3D · ${item.label}`,
        hint: 'Scene',
        run: () => studio.setMode(item.id),
      })),
      { id: 'motion', label: paused ? 'Play motion' : 'Pause motion', hint: 'Accessibility', run: () => { toggle(); studio.toast(paused ? 'Motion playing' : 'Motion paused') } },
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
                <span className="icon-label">
                  {command.icon && <Icon name={command.icon} />}
                  {command.label}
                </span>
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

type AnswerMode = 'instant' | 'creative'

type ChatEntry = {
  id: number
  q: string
  title: string
  body: string
}

export function AssistantDrawer() {
  const studio = useStudio()
  const [question, setQuestion] = useState('')
  const [log, setLog] = useState<ChatEntry[]>([])
  const [mode, setMode] = useState<AnswerMode>('instant')
  const [note, setNote] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(0)
  const [progressText, setProgressText] = useState('')
  const logRef = useRef<HTMLDivElement>(null)
  const generation = useRef(0)

  useEffect(() => {
    const node = logRef.current
    if (!node) return
    const last = node.querySelector('article:last-child')
    if (!last) return
    const streaming = busy && last.querySelector('h3')?.textContent === 'Creative AI'
    if (streaming) {
      node.scrollTop = node.scrollHeight
      return
    }
    const top = last.getBoundingClientRect().top - node.getBoundingClientRect().top + node.scrollTop
    node.scrollTop = Math.max(0, top)
  }, [log, busy, studio.assistant])

  useEffect(() => {
    if (!studio.assistant) void stopLocalGeneration()
  }, [studio.assistant])

  if (!studio.assistant) return null
  const chips = ['Published papers', 'The book', 'FL-DSSG', 'Honors', 'UNF degree', 'Work experience summary', 'How to contact Sai']
  const modelLabel = selectedLocalModelId()

  function writeInstant(id: number, text: string) {
    const result = answerQuestion(text)
    setLog((current) => {
      const exists = current.some((entry) => entry.id === id)
      const next = { id, q: text, title: result.title, body: result.body }
      return exists ? current.map((entry) => (entry.id === id ? next : entry)) : [...current, next]
    })
  }

  function chooseInstant() {
    generation.current += 1
    setMode('instant')
    setBusy(false)
    void stopLocalGeneration()
  }

  async function enableCreative() {
    if (!hasWebGPU()) {
      setMode('instant')
      setNote('This browser doesn’t have WebGPU, so Instant Mode is answering from Sai’s verified portfolio.')
      return
    }
    setMode('creative')
    setNote(null)
    if (ready || loading) return
    setLoading(true)
    setProgress(0)
    setProgressText('Preparing the local model…')
    try {
      await ensureLocalEngine((report) => {
        setProgress(progressPercent(report.progress))
        setProgressText(report.text)
      })
      setReady(true)
      setProgress(100)
      setProgressText('Ready. The model is cached in this browser.')
    } catch {
      setMode('instant')
      setReady(false)
      setNote('The local model couldn’t load in this browser, so Instant Mode is answering from Sai’s verified portfolio.')
    } finally {
      setLoading(false)
    }
  }

  async function ask(text: string) {
    const trimmed = text.trim()
    if (!trimmed || busy) return
    const id = generation.current + 1
    generation.current = id
    setQuestion('')
    if (mode !== 'creative') {
      writeInstant(id, trimmed)
      return
    }
    setBusy(true)
    setLog((current) => [...current, { id, q: trimmed, title: 'Creative AI', body: '' }])
    try {
      await streamCreativeAnswer(
        trimmed,
        (body) => {
          if (generation.current !== id) return
          setLog((current) => current.map((entry) => (entry.id === id ? { ...entry, body } : entry)))
        },
        (report) => {
          if (generation.current !== id) return
          setLoading(true)
          setProgress(progressPercent(report.progress))
          setProgressText(report.text)
        },
      )
      if (generation.current === id) {
        setReady(true)
        setLoading(false)
      }
    } catch {
      if (generation.current !== id) return
      setMode('instant')
      setLoading(false)
      setNote('The local model stopped, so this answer fell back to Instant Mode.')
      writeInstant(id, trimmed)
    } finally {
      if (generation.current === id) setBusy(false)
    }
  }

  return (
    <div className="overlay align-end" role="presentation" onClick={() => studio.setAssistant(false)}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Ask about Sai" onClick={(event) => event.stopPropagation()}>
        <header>
          <div className="drawer-title">
            <p className="eyebrow">PORTFOLIO ASSISTANT</p>
            <h2>Ask about Sai</h2>
          </div>
          <button type="button" className="icon-btn" onClick={() => studio.setAssistant(false)} aria-label="Close assistant">Close</button>
        </header>
        <div className="llm-switch" role="group" aria-label="Answer mode">
          <button type="button" aria-pressed={mode === 'instant'} onClick={chooseInstant}>Instant Mode</button>
          <button type="button" aria-pressed={mode === 'creative'} onClick={() => void enableCreative()}>Creative AI (Local LLM)</button>
        </div>
        {note && <p className="llm-note">{note}</p>}
        {mode === 'creative' && ready && !loading && (
          <p className="llm-note">Creative AI is running locally{modelLabel ? ` (${modelLabel})` : ''}. No API key, and the download stays cached in this browser.</p>
        )}
        {(loading || (mode === 'creative' && progress > 0 && !ready)) && (
          <div className="llm-progress">
            <div className="llm-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Local model download">
              <span style={{ width: `${progress}%` }} />
            </div>
            <p>{progress}% · {progressText || 'Downloading the local model…'}</p>
          </div>
        )}
        <div className="chips">
          {chips.map((chip) => (
            <button key={chip} type="button" onClick={() => void ask(chip)} disabled={busy}>{chip}</button>
          ))}
        </div>
        <div className="drawer-log" ref={logRef} aria-live="polite">
          {log.length === 0 && (
            <p className="drawer-intro">Instant Mode answers immediately from Sai’s verified portfolio. Creative AI (Local LLM) runs a small open model in this browser when WebGPU is available — no API key, no server.</p>
          )}
          {log.map((entry) => (
            <article key={entry.id}>
              <p className="ask-q">{entry.q}</p>
              <h3>{entry.title}</h3>
              <p>{entry.body || (entry.title === 'Creative AI' ? 'Writing…' : '')}</p>
            </article>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void ask(question)
          }}
        >
          <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about Sai…" aria-label="Your question" disabled={busy} />
          <button className="button lime" type="submit" disabled={busy}>{busy ? 'Writing' : 'Ask'}</button>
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
      help: 'help, whoami, projects, experience, dssg, skills, certs, papers, book, honors, contact, enquiry, 3d [globe|constellation|terrain], resume, clear',
      whoami: whoami(),
      projects: projectBrief(),
      experience: experienceBrief(),
      dssg: dssgBrief(),
      skills: skillBrief(),
      certs: `${credentialCount} credentials on file. Open the experience page to search them.`,
      papers: papersBrief(),
      book: bookBrief(),
      honors: honorsBrief(),
      contact: contactBrief(),
      enquiry: `Enquiry form: ${enquiryForm}`,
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
            <p key={`${role.company}-${role.when}`}>
              <strong>{role.title}</strong>, {role.company} · {role.when}
              <br />
              {role.body}
              {roleProofs(role).length > 0 && (
                <>
                  <br />
                  {roleProofs(role).map((proof) => (
                    <a key={proof.href} href={proof.href}>{proof.label}. </a>
                  ))}
                </>
              )}
            </p>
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
            {block.link && (
              <ExternalLink href={block.link.href}>
                {block.link.label} <Icon name="arrow-up-right" />
              </ExternalLink>
            )}
          </section>
        ))}
        {project.action && (
          <ExternalLink href={project.action.href}>
            {project.action.label} <Icon name="arrow-up-right" />
          </ExternalLink>
        )}
        <button type="button" className="icon-btn" onClick={() => studio.setProjectId(null)}>Close</button>
      </article>
    </div>
  )
}
