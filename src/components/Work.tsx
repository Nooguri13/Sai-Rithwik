import { useEffect, useMemo, useRef, useState } from 'react'
import { atlasUrl } from './Playground'
import type { Project } from '../content'
import { categoryOf, credentialCount, impact, projectStack, projects, repositories, workCategories, type WorkCategory } from '../content'
import { useMotion } from '../motion'
import { useStudio } from '../studio'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icons'
import { Tilt } from './Tilt'

function Title({ text }: { text: string }) {
  const lines = text.split('\n')
  return (
    <h3>
      {lines.map((line, index) => (
        <span key={line}>
          {line}
          {index < lines.length - 1 && <br />}
        </span>
      ))}
    </h3>
  )
}

function FlowArrow() {
  return (
    <i aria-hidden="true">
      <Icon name="arrow-right" />
    </i>
  )
}

function Visual({ project }: { project: Project }) {
  if (project.visual === 'dssg') {
    return (
      <div className="project-visual dssg">
        <div className="viz-header">
          <span>FL-DSSG / ISO 37120</span>
          <span>#AI4DSSG-006</span>
        </div>
        <div className="pipeline">
          <span>Public data</span>
          <FlowArrow />
          <span>OSEMN</span>
          <FlowArrow />
          <span>Tableau</span>
        </div>
        <div className="big-number">
          13
          <small>peer U.S. metros</small>
        </div>
        <span className="visual-caption">PYTHON · SQL · TABLEAU · MYSIDEWALK</span>
      </div>
    )
  }

  if (project.visual === 'housing') {
    return (
      <div className="project-visual housing">
        <div className="viz-header">
          <span>JACKSONVILLE / RENTAL AFFORDABILITY</span>
          <span>
            DATA <Icon name="arrow-right" /> CLARITY
          </span>
        </div>
        <div className="pipeline">
          <span>Raw data</span>
          <FlowArrow />
          <span>Clean & validate</span>
          <FlowArrow />
          <span>Insights</span>
        </div>
        <div className="big-number">
          20<span>%</span>
          <small>less time preparing data</small>
        </div>
        <div className="data-lines" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <span className="visual-caption">PYTHON + ETL + TABLEAU</span>
      </div>
    )
  }

  if (project.visual === 'fraud') {
    return (
      <div className="project-visual fraud">
        <div className="viz-header">
          <span>ADAPTIVE FRAUD DETECTION</span>
          <span>RESEARCH / 2025</span>
        </div>
        <div className="decision">
          <div className="decision-node">TRANSACTION</div>
          <div className="decision-line" />
          <div className="decision-node accent">ML + REINFORCEMENT LEARNING</div>
          <div className="decision-line" />
          <div className="decision-row">
            <span>LEARN</span>
            <span>DECIDE</span>
            <span>ADAPT</span>
          </div>
        </div>
        <span className="visual-caption">CLASSICAL ML × DEEP REINFORCEMENT LEARNING</span>
      </div>
    )
  }

  if (project.visual === 'churn') {
    return (
      <div className="project-visual churn">
        <div className="viz-header">
          <span>GKB LAB / CUSTOMER INTELLIGENCE</span>
          <span>
            ML <Icon name="arrow-right" /> BUSINESS
          </span>
        </div>
        <div className="churn-number">
          40<span>%</span>
        </div>
        <p className="churn-caption">less manual reporting</p>
        <div className="flow-labels">
          <span>SQL</span>
          <FlowArrow />
          <span>Azure ML</span>
          <FlowArrow />
          <span>Power BI</span>
        </div>
      </div>
    )
  }

  if (project.visual === 'rolefit') {
    return (
      <div className="project-visual rolefit">
        <div className="viz-header">
          <span>ROLEFIT STUDIO</span>
          <span>IN DEVELOPMENT</span>
        </div>
        <div className="rolefit-type">
          A better fit.
          <br />
          <span>One page.</span>
        </div>
        <div className="flow-labels">
          <span>Resume</span>
          <i>+</i>
          <span>Job description</span>
          <FlowArrow />
          <span>Tailored draft</span>
        </div>
      </div>
    )
  }

  if (project.visual === 'rag') {
    return (
      <div className="project-visual rag">
        <div className="viz-header">
          <span>DOCUMENT INTELLIGENCE</span>
          <span>PERSONAL PLATFORM</span>
        </div>
        <div className="poster-title">
          Answers.
          <br />
          <em>With evidence.</em>
        </div>
        <div className="flow-labels">
          <span>Documents</span>
          <FlowArrow />
          <span>Retrieve + rerank</span>
          <FlowArrow />
          <span>Cited answers</span>
        </div>
      </div>
    )
  }

  return (
    <div className="project-visual writing">
      <div className="viz-header">
        <span>RESEARCH & WRITING</span>
        <span>AI IN PRACTICE</span>
      </div>
      <div className="poster-title">
        Build it.
        <br />
        Understand it.
      </div>
      <div className="flow-labels">
        <span>LLMs</span>
        <span>RAG</span>
        <span>Applied research</span>
      </div>
    </div>
  )
}

export function Work() {
  const studio = useStudio()
  const [category, setCategory] = useState<WorkCategory>('All')
  const [query, setQuery] = useState('')
  const [atlasOpen, setAtlasOpen] = useState(false)
  const [atlasReady, setAtlasReady] = useState(false)
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return projects.filter((project) => {
      const categoryOk = category === 'All' || categoryOf(project.id) === category
      const blob = `${project.title} ${project.summary} ${project.kicker} ${projectStack[project.id] ?? ''}`.toLowerCase()
      const queryOk = !needle || blob.includes(needle)
      const skill = studio.skill
      const skillOk = !skill || skill === 'Three.js' || blob.includes(skill.toLowerCase())
      return categoryOk && queryOk && skillOk
    })
  }, [category, query, studio.skill])
  useEffect(() => {
    if (!atlasOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [atlasOpen])

  const visibleRepos = repositories.filter((repo) => {
    const categoryOk = category === 'All' || categoryOf(repo.name) === category
    const blob = `${repo.name} ${repo.blurb} ${repo.tags.join(' ')}`.toLowerCase()
    const needle = query.trim().toLowerCase()
    const skill = studio.skill
    const skillOk = !skill || skill === 'Three.js' || blob.includes(skill.toLowerCase())
    return categoryOk && (!needle || blob.includes(needle)) && skillOk
  })

  return (
    <section className="section work" id="work">
      <div className="work-tools">
        <div className="pills" role="group" aria-label="Project categories">
          {workCategories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" aria-label="Search projects" />
        {studio.skill && (
          <button type="button" className="text-link" onClick={() => studio.setSkill(null)}>
            Clear {studio.skill}
          </button>
        )}
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <article className="project rise" key={project.id}>
            <Tilt className="tilt-frame">
              <Visual project={project} />
            </Tilt>
            <div className="project-body">
              <div className="project-label">
                <span>{project.kicker}</span>
                <span>{project.meta}</span>
              </div>
              <Title text={project.title} />
              <p>{project.summary}</p>
              <button type="button" className="project-link" onClick={() => studio.setProjectId(project.id)}>
                Open case study <Icon name="arrow-up-right" />
              </button>
              {project.blocks && (
                <details>
                  <summary>
                    {project.summaryLabel} <span className="plus">+</span>
                  </summary>
                  <div className="detail-body">
                    {project.blocks.map((block) => (
                      <div key={block.title ?? block.body}>
                        {block.title && <h4>{block.title}</h4>}
                        <p>{block.body}</p>
                        {block.link && (
                          <ExternalLink href={block.link.href}>
                            {block.link.label} <Icon name="arrow-up-right" />
                          </ExternalLink>
                        )}
                      </div>
                    ))}
                  </div>
                </details>
              )}
              {project.action && (
                <ExternalLink className="project-link" href={project.action.href}>
                  {project.action.label} <Icon name="arrow-up-right" />
                </ExternalLink>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="repos">
        <div className="repos-heading">
          <p className="eyebrow">PUBLIC CODE</p>
          <h3>Standout repositories.</h3>
        </div>
        <div className="repo-grid">
          {visibleRepos.map((repo, index) => (
            <Tilt className="repo-card rise" key={repo.name} maxX={4} maxY={5}>
              <span className="repo-index">0{index + 1}</span>
              <h3>{repo.name}</h3>
              <p>{repo.blurb}</p>
              <div className="tags">
                {repo.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <ExternalLink href={repo.href}>
                View repository <Icon name="arrow-up-right" />
              </ExternalLink>
              {repo.name === 'us-county-atlas' && (
                <button type="button" className="project-link" onClick={() => { setAtlasReady(false); setAtlasOpen(true) }}>
                  Launch live 3D atlas preview
                </button>
              )}
            </Tilt>
          ))}
        </div>
      </div>
      {atlasOpen && (
        <div className="overlay" role="presentation" onClick={() => setAtlasOpen(false)}>
          <div className="atlas-modal" role="dialog" aria-modal="true" aria-label="US County Atlas preview" onClick={(event) => event.stopPropagation()}>
            <header>
              <h2>US County Atlas</h2>
              <a href={atlasUrl} target="_blank" rel="noopener noreferrer">
                Open full screen <Icon name="arrow-up-right" />
              </a>
              <button type="button" className="icon-btn" onClick={() => setAtlasOpen(false)}>Close</button>
            </header>
            {!atlasReady && <p className="cite">Loading the live atlas…</p>}
            <iframe title="US County Atlas" src={atlasUrl} onLoad={() => setAtlasReady(true)} />
            <p className="cite">If the host blocks embedding, use Open full screen.</p>
          </div>
        </div>
      )}
    </section>
  )
}

function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const { paused } = useMotion()
  const [shown, setShown] = useState(0)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (paused) {
      setShown(value)
      return
    }
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      const start = performance.now()
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / 900)
        setShown(Math.round((1 - (1 - progress) ** 3) * value))
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
      observer.disconnect()
    }, { threshold: 0.4 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [paused, value])
  return (
    <strong ref={ref}>
      {shown}
      {suffix && <span>{suffix}</span>}
    </strong>
  )
}

export function Impact({ part = 'all' }: { part?: 'numbers' | 'github' | 'all' }) {
  const { github } = useStudio()
  return (
    <section className="impact" aria-label={part === 'github' ? 'GitHub' : 'Outcomes'}>
      <div className="section-inner">
        {part !== 'github' && <p className="eyebrow">GOOD ENGINEERING SHOWS UP IN THE OUTCOME.</p>}
        {part !== 'github' && <div className="impact-grid">
          {impact.map((item) => (
            <div key={item.label}>
              <CountUp value={Number(item.value)} suffix="%" />
              <p>{item.label}</p>
              <small>{item.note}</small>
            </div>
          ))}
          <div>
            <CountUp value={credentialCount} suffix="+" />
            <p>Credentials</p>
            <small>Courses and research ethics</small>
          </div>
          <div>
            <CountUp value={github.repos} suffix="+" />
            <p>Public repositories</p>
            <small>{github.live ? 'Live from GitHub' : 'Saved count if GitHub is busy'}</small>
          </div>
        </div>}
        {part !== 'numbers' && <div className="github-panel">
          <p>
            {github.live ? 'Live GitHub' : 'GitHub snapshot'} · {github.followers} followers · {github.languages.join(' · ') || 'Python · TypeScript'}
          </p>
          <ul>
            {github.top.map((repo) => (
              <li key={repo.name}>
                <a href={repo.url} target="_blank" rel="noopener noreferrer">
                  {repo.name}
                  {repo.stars > 0 ? ` · ${repo.stars}★` : ''}
                </a>
              </li>
            ))}
          </ul>
        </div>}
      </div>
    </section>
  )
}
