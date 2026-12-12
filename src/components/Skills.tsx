import { useMemo, useState } from 'react'
import { flatCredentials, profiles, skillGroups } from '../content'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icons'
import { SkillSphere } from './SkillSphere'

function CredentialCard({
  issuer,
  title,
  when,
  href,
  linkLabel,
}: {
  issuer: string
  title: string
  when: string
  href: string
  linkLabel: string
}) {
  return (
    <article className="credential">
      <span className="credential-issuer">{issuer}</span>
      <h4>{title}</h4>
      <p>{when}</p>
      <ExternalLink href={href}>
        {linkLabel} <Icon name="arrow-up-right" />
      </ExternalLink>
    </article>
  )
}

export function Skills() {
  const [tab, setTab] = useState(0)
  const [certQuery, setCertQuery] = useState('')
  const [issuer, setIssuer] = useState('All')
  const issuers = useMemo(() => ['All', ...new Set(flatCredentials().map((item) => item.issuer))], [])
  const certs = flatCredentials().filter((item) => {
    const issuerOk = issuer === 'All' || item.issuer === issuer
    const needle = certQuery.trim().toLowerCase()
    const blob = `${item.title} ${item.issuer} ${item.group} ${item.when}`.toLowerCase()
    return issuerOk && (!needle || blob.includes(needle))
  })
  const active = skillGroups[tab] ?? skillGroups[0]

  return (
    <section className="section skills" id="skills">
      <div className="section-heading">
        <p className="eyebrow">04 / THE TOOLKIT</p>
        <h2>
          From raw data
          <br />
          <span>to real-world systems.</span>
        </h2>
      </div>
      <SkillSphere />
      <div className="skill-tabs" role="tablist" aria-label="Skill groups">
        {skillGroups.map((group, index) => (
          <button key={group.number} type="button" role="tab" aria-selected={tab === index} onClick={() => setTab(index)}>
            {group.title}
          </button>
        ))}
      </div>
      <article className="skill-panel" role="tabpanel">
        <span className="skill-number">{active.number}</span>
        <h3>{active.title}</h3>
        <p>{active.body}</p>
      </article>
      <div className="certification-section" id="certifications">
        <div className="cert-heading">
          <div>
            <p className="eyebrow">ALWAYS LEARNING</p>
            <h3>Credentials that keep me building.</h3>
          </div>
          <ExternalLink className="text-link icon-label" href={profiles.credentials}>
            <Icon name="linkedin" />
            LinkedIn credentials
            <Icon name="arrow-up-right" />
          </ExternalLink>
        </div>
        <div className="work-tools">
          <input value={certQuery} onChange={(event) => setCertQuery(event.target.value)} placeholder="Search credentials" aria-label="Search credentials" />
          <div className="pills" role="group" aria-label="Credential issuers">
            {issuers.map((name) => (
              <button key={name} type="button" aria-pressed={issuer === name} onClick={() => setIssuer(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <p className="cert-count">{certs.length} shown</p>
        <div className="credential-grid">
          {certs.map((item) => (
            <CredentialCard key={`${item.issuer}-${item.title}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
