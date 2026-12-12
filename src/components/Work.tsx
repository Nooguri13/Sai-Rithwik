import type { Project } from '../content'
import { impact, projects, repositories } from '../content'
import { ExternalLink } from './ExternalLink'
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

function Visual({ project }: { project: Project }) {
  if (project.visual === 'housing') {
    return (
      <div className="project-visual housing">
        <div className="viz-header">
          <span>JACKSONVILLE / RENTAL AFFORDABILITY</span>
          <span>DATA → CLARITY</span>
        </div>
        <div className="pipeline">
          <span>Raw data</span>
          <i>→</i>
          <span>Clean & validate</span>
          <i>→</i>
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
          <span>ML → BUSINESS</span>
        </div>
        <div className="churn-number">
          40<span>%</span>
        </div>
        <p className="churn-caption">less manual reporting</p>
        <div className="flow-labels">
          <span>SQL</span>
          <i>→</i>
          <span>Azure ML</span>
          <i>→</i>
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
          <i>→</i>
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
          <i>→</i>
          <span>Retrieve + rerank</span>
          <i>→</i>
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
  return (
    <section className="section work" id="work">
      <div className="section-heading">
        <p className="eyebrow">01 / SELECTED WORK</p>
        <h2>
          Built with curiosity.
          <br />
          <span>Backed by purpose.</span>
        </h2>
        <p>From housing affordability to adaptive fraud detection · work that connects technical depth with a practical problem.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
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
                        {block.link && <ExternalLink href={block.link.href}>{block.link.label}</ExternalLink>}
                      </div>
                    ))}
                  </div>
                </details>
              )}
              {project.action && (
                <ExternalLink className="project-link" href={project.action.href}>
                  {project.action.label} <span aria-hidden="true">↗</span>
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
          {repositories.map((repo, index) => (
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
                View repository <span aria-hidden="true">↗</span>
              </ExternalLink>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Impact() {
  return (
    <section className="impact" aria-label="Outcomes">
      <div className="section-inner">
        <p className="eyebrow">GOOD ENGINEERING SHOWS UP IN THE OUTCOME.</p>
        <div className="impact-grid">
          {impact.map((item) => (
            <div key={item.label}>
              <strong>
                {item.value}
                <span>%</span>
              </strong>
              <p>{item.label}</p>
              <small>{item.note}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
